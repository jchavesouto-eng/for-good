import { useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { paraISO } from "../utils";
import {
  adicionarAgua, carregarAgua, definirMeta, desfazerAgua, metaValida,
  novaAgua, obterDia, quantidadeValida, salvarAgua, statusDia, totalAgua,
} from "../water";
import type { Agua, StatusAgua } from "../water";
import "./AguaPage.css";

const numeros = new Intl.NumberFormat("pt-BR");
const nomesStatus: Record<StatusAgua, string> = {
  alcancada: "Meta alcançada", "nao-alcancada": "Meta não alcançada",
  andamento: "Em andamento", "sem-registro": "Sem registro", futuro: "Dia futuro",
};

function dataLocal(iso: string): Date {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return new Date(ano, mes - 1, dia);
}

function Gota({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 3s-7 7.4-7 12a7 7 0 0 0 14 0c0-4.6-7-12-7-12Z" /><path d="M8.5 15.5a3.5 3.5 0 0 0 3.5 3" strokeLinecap="round" /></svg>;
}

export default function AguaPage({ hoje }: { hoje: string }) {
  const [inicial] = useState(carregarAgua);
  const [agua, setAgua] = useState<Agua>(inicial ?? novaAgua());
  const [falha, setFalha] = useState(false);
  const [editandoMeta, setEditandoMeta] = useState(false);
  const [meta, setMeta] = useState(String(agua.metaDiaria));
  const [quantidade, setQuantidade] = useState("");
  const [erroMeta, setErroMeta] = useState("");
  const [erroQuantidade, setErroQuantidade] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [mes, setMes] = useState(hoje.slice(0, 7));
  const [selecionado, setSelecionado] = useState(hoje);
  const dia = obterDia(agua, hoje);
  const total = totalAgua(dia);
  const percentual = Math.min(100, Math.floor(total / dia.meta * 100));
  const alcançou = total >= dia.meta;
  const configurado = agua.inicio !== null;
  const bloqueado = inicial === null;
  const [ano, numeroMes] = mes.split("-").map(Number);
  const primeiroDia = new Date(ano, numeroMes - 1, 1).getDay();
  const diasNoMes = new Date(ano, numeroMes, 0).getDate();
  const diasDoMes = Array.from({ length: diasNoMes }, (_, i) => `${mes}-${String(i + 1).padStart(2, "0")}`);
  const diasAlcancados = diasDoMes.filter((data) => statusDia(agua, data, hoje) === "alcancada").length;
  const statusSelecionado = statusDia(agua, selecionado, hoje);
  const diaSelecionado = obterDia(agua, selecionado);

  function atualizar(proxima: Agua) {
    if (bloqueado) return;
    setAgua(proxima);
    setFalha(!salvarAgua(proxima));
  }

  function salvarMeta(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valor = Number(meta);
    if (!metaValida(valor)) {
      setErroMeta("Escolha uma meta inteira entre 100 e 20.000 ml.");
      return;
    }
    atualizar(definirMeta(agua, hoje, valor));
    setEditandoMeta(false);
    setErroMeta("");
    setMensagem(`Meta diária definida: ${numeros.format(valor)} ml.`);
  }

  function registrar(valor: number) {
    if (!quantidadeValida(valor)) {
      setErroQuantidade("Digite uma quantidade inteira de 1 a 10.000 ml.");
      return;
    }
    atualizar(adicionarAgua(agua, hoje, valor));
    setErroQuantidade("");
    setMensagem(`${numeros.format(valor)} ml adicionados. ${numeros.format(total + valor)} ml registrados hoje.`);
  }

  function registrarPersonalizado(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!quantidadeValida(Number(quantidade))) {
      setErroQuantidade("Digite uma quantidade inteira de 1 a 10.000 ml.");
      return;
    }
    registrar(Number(quantidade));
    setQuantidade("");
  }

  function mudarMes(direcao: number) {
    const proximo = paraISO(new Date(ano, numeroMes - 1 + direcao, 1)).slice(0, 7);
    setMes(proximo);
    setSelecionado(proximo === hoje.slice(0, 7) ? hoje : `${proximo}-01`);
  }

  return (
    <div className="water-page">
      <header className="water-heading">
        <div>
          <p className="water-eyebrow">UM GOLE DE CADA VEZ</p>
          <h1>Hidrate o seu <em>dia.</em></h1>
          <p>Uma pequena pausa. Um cuidado que faz bem.</p>
        </div>
        <span className="water-header-icon"><Gota /></span>
      </header>

      {(bloqueado || falha) && <p className="water-error" role="alert">{bloqueado ? "Não foi possível ler seu histórico de água. Os dados originais foram preservados; os controles estão pausados." : "Não foi possível salvar a água neste navegador. As mudanças podem se perder ao fechar esta página."}</p>}

      <div className="water-dashboard">
        <section className="water-progress-card" aria-labelledby="agua-hoje">
          <div className="water-card-top"><span id="agua-hoje" className="water-eyebrow">SUA ÁGUA DE HOJE</span><span className="water-today">{dataLocal(hoje).toLocaleDateString("pt-BR", { day: "numeric", month: "short" })}</span></div>
          <div className={`water-orb${alcançou ? " water-orb-complete" : ""}`} style={{ "--water-level": `${percentual}%` } as CSSProperties} role="progressbar" aria-label="Progresso da meta de água" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentual} aria-valuetext={configurado ? `${numeros.format(total)} de ${numeros.format(dia.meta)} ml, ${percentual}% da meta` : "Defina sua meta para começar"}>
            <div className="water-orb-liquid" />
            <div className="water-orb-content"><Gota /><strong>{numeros.format(total)}<span>ml</span></strong><span>{configurado ? `de ${numeros.format(dia.meta)} ml` : "cada gole conta"}</span><span className="water-percent">{percentual}%</span></div>
          </div>
          <p className="water-progress-message">{!configurado ? "O primeiro passo começa com você." : alcançou ? "Meta alcançada. Um cuidado para celebrar!" : <>Faltam <strong>{numeros.format(dia.meta - total)} ml</strong> para a sua meta.</>}</p>
          <p className="water-progress-caption">{alcançou ? "Seu progresso de hoje já está no histórico." : "No seu tempo, um pouquinho de cada vez."}</p>
        </section>

        <section className="water-actions-card" aria-labelledby="registrar-agua">
          <span className="water-section-icon"><Gota /></span>
          <h2 id="registrar-agua">{configurado ? "Uma pausa para beber água?" : "O seu ritmo, a sua meta."}</h2>
          <p>{configurado ? "Registre o quanto você bebeu e veja seu dia se preencher." : "Defina quanto você quer beber por dia. Você pode ajustar quando quiser."}</p>
          {(!configurado || editandoMeta) ? (
            <form className="water-goal-form" onSubmit={salvarMeta}>
              <label htmlFor="water-goal">Minha meta diária</label>
              <div className="water-input-unit"><input id="water-goal" type="number" inputMode="numeric" min="100" max="20000" step="1" value={meta} onChange={(event) => { setMeta(event.target.value); setErroMeta(""); }} aria-invalid={Boolean(erroMeta)} aria-describedby={erroMeta ? "water-goal-error" : "water-goal-note"} disabled={bloqueado} required /><span>ml</span></div>
              <p id="water-goal-note" className="water-field-note">Escolha uma quantidade que faça sentido para você.</p>
              {erroMeta && <p id="water-goal-error" className="water-error" role="alert">{erroMeta}</p>}
              <div className="water-goal-buttons"><button type="submit" className="water-primary" disabled={bloqueado}>{configurado ? "Salvar meta" : "Definir minha meta"}<span aria-hidden="true">↗</span></button>{configurado && <button type="button" className="water-text-button" onClick={() => { setEditandoMeta(false); setErroMeta(""); }}>Cancelar</button>}</div>
            </form>
          ) : (
            <>
              <div className="water-quick-add" aria-label="Adicionar água">
                {[150, 250, 500].map((valor) => <button key={valor} type="button" onClick={() => registrar(valor)} disabled={bloqueado} aria-label={`Adicionar ${valor} ml de água`}><Gota /><strong>+ {valor}</strong><span>ml</span></button>)}
              </div>
              <form onSubmit={registrarPersonalizado} className="water-custom-form">
                <label htmlFor="water-quantity">Outra quantidade</label>
                <div className="water-custom-row"><div className="water-input-unit"><input id="water-quantity" type="number" inputMode="numeric" min="1" max="10000" step="1" placeholder="Ex.: 300" value={quantidade} onChange={(event) => { setQuantidade(event.target.value); setErroQuantidade(""); }} aria-invalid={Boolean(erroQuantidade)} aria-describedby={erroQuantidade ? "water-quantity-error" : undefined} disabled={bloqueado} required /><span>ml</span></div><button className="water-primary" type="submit" disabled={bloqueado}>Adicionar <span aria-hidden="true">+</span></button></div>
                {erroQuantidade && <p id="water-quantity-error" className="water-error" role="alert">{erroQuantidade}</p>}
              </form>
              <div className="water-goal-summary"><span>Sua meta: <strong>{numeros.format(dia.meta)} ml / dia</strong></span><button type="button" className="water-text-button" onClick={() => { setMeta(String(dia.meta)); setEditandoMeta(true); }}>Alterar meta</button></div>
            </>
          )}
          {configurado && dia.registros.length > 0 && <button className="water-undo" type="button" onClick={() => { atualizar(desfazerAgua(agua, hoje)); setMensagem("Último registro de hoje desfeito."); }} disabled={bloqueado}>↶ Desfazer último registro ({numeros.format(dia.registros.at(-1)!)} ml)</button>}
          <p className="water-live-message" role="status" aria-live="polite">{mensagem}</p>
        </section>
      </div>

      <section className="water-history" aria-labelledby="water-history-title">
        <div className="water-history-heading"><div><p className="water-eyebrow">SEU CUIDADO, DIA APÓS DIA</p><h2 id="water-history-title">Um histórico de pequenos passos.</h2></div><span className="water-month-count"><strong>{diasAlcancados}</strong> {diasAlcancados === 1 ? "meta alcançada" : "metas alcançadas"} neste mês</span></div>
        <div className="water-history-grid">
          <div className="water-calendar">
            <div className="water-calendar-navigation"><button type="button" onClick={() => mudarMes(-1)} aria-label="Mês anterior">‹</button><h3 aria-live="polite">{new Date(ano, numeroMes - 1, 1).toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}</h3><button type="button" onClick={() => mudarMes(1)} disabled={mes >= hoje.slice(0, 7)} aria-label="Próximo mês">›</button></div>
            <div className="water-calendar-days">
              {["D", "S", "T", "Q", "Q", "S", "S"].map((nome, indice) => <span key={indice} className="water-weekday" aria-hidden="true">{nome}</span>)}
              {Array.from({ length: primeiroDia }, (_, indice) => <span key={`empty-${indice}`} aria-hidden="true" />)}
              {diasDoMes.map((data, indice) => {
                const status = statusDia(agua, data, hoje);
                return <button key={data} type="button" className={`water-calendar-day water-day-${status}${data === hoje ? " water-day-today" : ""}${data === selecionado ? " water-day-selected" : ""}`} onClick={() => setSelecionado(data)} aria-pressed={data === selecionado} aria-current={data === hoje ? "date" : undefined} aria-label={`${dataLocal(data).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" })}: ${nomesStatus[status]}`} disabled={status === "futuro"}><span>{indice + 1}</span><i aria-hidden="true" /></button>;
              })}
            </div>
            <div className="water-calendar-legend"><span><i className="water-legend-achieved" />Meta alcançada</span><span><i className="water-legend-missed" />Não alcançada</span><span><i className="water-legend-progress" />Em andamento</span><span><i className="water-legend-empty" />Sem registro</span></div>
          </div>
          <aside className="water-day-detail" aria-live="polite" aria-atomic="true">
            <span className="water-detail-icon"><Gota /></span>
            <p className="water-eyebrow">{selecionado === hoje ? "COMO ESTÁ O SEU DIA" : "UM OLHAR PARA ESSE DIA"}</p>
            <h3>{dataLocal(selecionado).toLocaleDateString("pt-BR", { day: "numeric", month: "long" })}</h3>
            <span className={`water-status-pill water-status-${statusSelecionado}`}>{nomesStatus[statusSelecionado]}</span>
            {statusSelecionado !== "sem-registro" && statusSelecionado !== "futuro" ? <><p className="water-detail-total"><strong>{numeros.format(totalAgua(diaSelecionado))}</strong> / {numeros.format(diaSelecionado.meta)} ml</p><p>{statusSelecionado === "alcancada" ? "Você reservou um momento para se cuidar. Cada conquista conta." : statusSelecionado === "andamento" ? "O dia ainda está acontecendo. Há tempo para mais um gole." : "Tudo bem ter dias diferentes. Um novo dia é um novo começo."}</p></> : <p>{configurado ? "Seu acompanhamento começou em " + dataLocal(agua.inicio!).toLocaleDateString("pt-BR") + ". Os dias anteriores ficam sem registro." : "Defina sua meta para começar a construir seu histórico de hidratação."}</p>}
            {mes !== hoje.slice(0, 7) && <button type="button" className="water-text-button" onClick={() => { setMes(hoje.slice(0, 7)); setSelecionado(hoje); }}>Voltar para hoje →</button>}
          </aside>
        </div>
      </section>
      <p className="water-storage-note"><span aria-hidden="true">⌁</span> Seu progresso fica salvo neste navegador.</p>
    </div>
  );
}
