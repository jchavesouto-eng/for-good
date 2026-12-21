import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Icon, { Blossom } from "./Icon";
import { adicionarDias } from "../utils";
import {
  atualizarRascunho, carregarDiario, dataDiarioValida, descartarRascunho,
  guardarRegistro, LIMITE_DIARIO, novoDiario, salvarDiario,
} from "../diary";
import type { Diario, Humor, RegistroDiario } from "../diary";
import "./DiarioPage.css";

const HUMORES: { valor: Humor; nome: string }[] = [
  { valor: "leve", nome: "Leve" },
  { valor: "bem", nome: "Bem" },
  { valor: "neutro", nome: "Mais ou menos" },
  { valor: "dificil", nome: "Difícil" },
];
const EM_BRANCO: RegistroDiario = { texto: "", humor: null };
const numeros = new Intl.NumberFormat("pt-BR");

function dataLocal(data: string) {
  const [ano, mes, dia] = data.split("-").map(Number);
  return new Date(ano, mes - 1, dia);
}

function Rosto({ humor }: { humor: Humor }) {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      {humor === "leve" ? <path d="m7 10 1.5-1 1.5 1m4 0 1.5-1 1.5 1" /> : <><path d="M8.5 9.5v1M15.5 9.5v1" /></>}
      <path d={humor === "dificil" ? "M8 16q4-4 8 0" : humor === "neutro" ? "M9 15h6" : "M8 14q4 5 8 0"} />
    </svg>
  );
}

export default function DiarioPage({ hoje, ativo }: { hoje: string; ativo: boolean }) {
  const [inicial] = useState(carregarDiario);
  const [diario, setDiario] = useState<Diario>(inicial ?? novoDiario());
  const [dataEscolhida, setDataEscolhida] = useState<string | null>(null);
  const [falha, setFalha] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const tituloEditor = useRef<HTMLHeadingElement>(null);
  const selecionado = dataEscolhida ?? hoje;
  const salvo = diario.registros[selecionado];
  const rascunho = diario.rascunhos[selecionado];
  const registro = rascunho ?? salvo ?? EM_BRANCO;
  const bloqueado = inicial === null;
  const dias = [...new Set([...Object.keys(diario.registros), ...Object.keys(diario.rascunhos)])].sort().reverse();
  const diasSalvos = Object.keys(diario.registros).length;
  const dataFormatada = dataLocal(selecionado).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  const estado = falha ? "Alterações nesta sessão" : rascunho ? "Rascunho salvo no navegador" : salvo ? "Anotação salva" : "Uma página em branco";

  useEffect(() => {
    if (!falha) return;
    function avisar(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", avisar);
    return () => window.removeEventListener("beforeunload", avisar);
  }, [falha]);

  function atualizar(proximo: Diario) {
    if (bloqueado) return false;
    setDiario(proximo);
    const persistiu = salvarDiario(proximo);
    setFalha(!persistiu);
    return persistiu;
  }

  function editar(alteracao: Partial<RegistroDiario>) {
    setDataEscolhida(selecionado);
    atualizar(atualizarRascunho(diario, selecionado, { ...registro, ...alteracao }));
    setErro("");
    setMensagem("");
  }

  function mudarDia(data: string, mostrarEditor = false) {
    if (!dataDiarioValida(data) || data > hoje) return;
    setDataEscolhida(data === hoje ? null : data);
    setErro("");
    setMensagem("");
    if (mostrarEditor) {
      tituloEditor.current?.focus();
      tituloEditor.current?.scrollIntoView({ block: "start" });
    }
  }

  function guardar(event: FormEvent) {
    event.preventDefault();
    if (bloqueado) return;
    if (!registro.texto.trim()) {
      setErro("Escreva um pouquinho sobre o seu dia antes de guardar.");
      return;
    }
    if (!rascunho) {
      setMensagem("Esta anotação já está salva.");
      return;
    }
    const proximo = guardarRegistro(diario, selecionado, hoje);
    if (proximo === diario) {
      setErro("Não foi possível guardar esta anotação. Confira a data e o texto.");
      return;
    }
    const persistiu = atualizar(proximo);
    setErro("");
    setMensagem(persistiu ? `Anotação de ${dataFormatada} salva. Cada passo merece ser lembrado.` : "Anotação guardada nesta sessão. Tente salvar no navegador novamente antes de fechar.");
  }

  function descartar() {
    if (!window.confirm(`Descartar o rascunho de ${dataFormatada}?${salvo ? " A anotação já salva será mantida." : " O texto do rascunho será removido."}`)) return;
    atualizar(descartarRascunho(diario, selecionado));
    setErro("");
    setMensagem(salvo ? "Sua anotação salva foi restaurada." : "Rascunho descartado.");
  }

  return (
    <div className="diary-page" hidden={!ativo}>
      <header className="page-heading diary-heading">
        <div>
          <p className="eyebrow">CADA DIA TEM UMA HISTÓRIA</p>
          <h1>Celebre seu <em>processo.</em></h1>
          <p>Um espaço para suas opiniões, sentimentos e pequenas descobertas.</p>
        </div>
        <span className="page-heading-icon"><Icon name="journal" size={29} /></span>
      </header>

      {(bloqueado || falha) && <div className="storage-error diary-storage-error" role="alert"><p>{bloqueado ? "Não foi possível ler seu diário. Os dados originais foram preservados e a edição está pausada." : "Não foi possível salvar no navegador. Suas alterações continuam nesta sessão, mas podem se perder ao fechar ou recarregar a página."}</p>{falha && <button type="button" onClick={() => { if (atualizar(diario)) setMensagem("Seu diário foi salvo no navegador."); }}>Tentar salvar novamente</button>}</div>}

      <div className="diary-layout">
        <section className="diary-writing" aria-labelledby="diary-editor-title">
          <div className="diary-date-bar">
            <div><label htmlFor="diary-date">Dia da anotação</label><input id="diary-date" type="date" value={selecionado} max={hoje} onChange={(event) => mudarDia(event.target.value)} /></div>
            <div className="diary-day-navigation" aria-label="Escolher dia">
              <button type="button" className="diary-day-arrow" onClick={() => mudarDia(adicionarDias(selecionado, -1))} aria-label="Dia anterior">‹</button>
              <button type="button" className="diary-today-button" onClick={() => mudarDia(hoje)} disabled={selecionado === hoje}>Hoje</button>
              <button type="button" className="diary-day-arrow" onClick={() => mudarDia(adicionarDias(selecionado, 1))} disabled={selecionado >= hoje} aria-label="Próximo dia">›</button>
            </div>
          </div>

          <form className="diary-editor" onSubmit={guardar} noValidate>
            <div className="diary-paper-heading"><span className="diary-day-stamp"><strong>{selecionado.slice(8)}</strong><span>{dataLocal(selecionado).toLocaleDateString("pt-BR", { month: "short" }).replace(".", "")}</span></span><div><p>{dataLocal(selecionado).toLocaleDateString("pt-BR", { weekday: "long" })}</p><span>{dataFormatada}</span></div><Icon name="journal" size={25} /></div>
            <h2 id="diary-editor-title" ref={tituloEditor} tabIndex={-1}>Como foi o seu dia?</h2>
            <p className="diary-editor-intro">Vale falar das conquistas, dos desafios ou simplesmente de você.</p>

            <fieldset className="diary-moods" disabled={bloqueado}>
              <legend>Como você está se sentindo? <span>(opcional)</span></legend>
              <div>{HUMORES.map((humor) => <button key={humor.valor} type="button" className={`diary-mood${registro.humor === humor.valor ? " selected" : ""}`} aria-pressed={registro.humor === humor.valor} onClick={() => editar({ humor: registro.humor === humor.valor ? null : humor.valor })}><Rosto humor={humor.valor} /><span>{humor.nome}</span></button>)}</div>
            </fieldset>

            <label className="diary-text-label" htmlFor="diary-reflection">Sua reflexão</label>
            <textarea
              id="diary-reflection"
              value={registro.texto}
              maxLength={LIMITE_DIARIO}
              rows={8}
              disabled={bloqueado}
              onChange={(event) => editar({ texto: event.target.value })}
              aria-invalid={Boolean(erro)}
              aria-describedby={erro ? "diary-text-error diary-text-hint" : "diary-text-hint"}
              placeholder={"O que você está achando da sua rotina? O que fez bem hoje? O que foi difícil?\n\nEscreva do seu jeito. Este espaço é seu."}
            />
            <div className="diary-text-meta"><p id="diary-text-hint">Não precisa ser perfeito. Só precisa ser seu.</p><span>{numeros.format(registro.texto.length)} / {numeros.format(LIMITE_DIARIO)}</span></div>
            {erro && <p id="diary-text-error" className="erro diary-validation" role="alert">{erro}</p>}
            <div className="diary-editor-actions"><button type="submit" className="button-primary" disabled={bloqueado}><Icon name="check" size={17} />{salvo ? "Salvar alterações" : "Guardar este dia"}</button>{rascunho && <button type="button" className="diary-discard" onClick={descartar} disabled={bloqueado}>Descartar rascunho</button>}</div>
            <div className="diary-save-state"><span className={falha ? "unsaved" : ""} />{estado}</div>
            <p className="diary-message" role="status" aria-live="polite">{mensagem}</p>
          </form>
          <p className="diary-local-note"><Icon name="heart" size={13} />Suas anotações e rascunhos ficam salvos neste navegador.</p>
        </section>

        <aside className="diary-sidebar">
          <section className="diary-history" aria-labelledby="diary-history-title">
            <div className="diary-history-heading"><span className="feature-icon lavender"><Icon name="journal" size={21} /></span><div><h2 id="diary-history-title">Seu diário, dia a dia</h2><p>{diasSalvos} {diasSalvos === 1 ? "dia guardado" : "dias guardados"} com carinho</p></div></div>
            {dias.length === 0 ? <div className="diary-empty"><Blossom size={49} /><h3>Toda história começa<br />com uma primeira página.</h3><p>Suas reflexões vão aparecer aqui,<br />uma data de cada vez.</p></div> : <ul className="diary-entries">{dias.map((data) => {
              const draft = diario.rascunhos[data];
              const entry = draft ?? diario.registros[data];
              const humor = HUMORES.find((opcao) => opcao.valor === entry.humor);
              return <li key={data}><button type="button" className={`diary-entry${data === selecionado ? " selected" : ""}`} onClick={() => mudarDia(data, true)} aria-pressed={data === selecionado} aria-label={`Abrir ${draft ? "rascunho" : "anotação"} de ${dataLocal(data).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" })}`}>
                <span className="diary-entry-date"><time dateTime={data}>{dataLocal(data).toLocaleDateString("pt-BR", { day: "numeric", month: "short", year: "numeric" })}</time>{draft ? <span className="diary-draft-badge">Rascunho</span> : <Icon name="check" size={13} />}</span>
                <span className="diary-entry-excerpt">{entry.texto.trim() || "Seu dia ainda está sendo escrito…"}</span>
                <span className="diary-entry-bottom">{humor ? <><Rosto humor={humor.valor} />{humor.nome}</> : "Um pouquinho de você"}<Icon name="arrow" size={15} /></span>
              </button></li>;
            })}</ul>}
          </section>

          <section className="diary-inspiration" aria-labelledby="diary-inspiration-title"><Icon name="sparkle" size={24} /><p className="eyebrow">SE FALTAREM AS PALAVRAS</p><h2 id="diary-inspiration-title">Comece por um detalhe.</h2><ul><li>O que fez você sorrir hoje?</li><li>Como está sendo cuidar de você?</li><li>Qual pequeno passo merece ser celebrado?</li></ul><p className="diary-inspiration-note">Você não precisa ter todas as respostas.</p></section>
        </aside>
      </div>
    </div>
  );
}
