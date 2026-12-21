import { useEffect, useRef, useState } from "react";
import type { Filtro, Habito, NovoHabito } from "./types";
import Cabecalho from "./components/Cabecalho";
import Filtros from "./components/Filtros";
import HabitoForm from "./components/HabitoForm";
import HabitoItem from "./components/HabitoItem";
import AguaPage from "./components/AguaPage";
import DiarioPage from "./components/DiarioPage";
import WelcomeArt from "./components/WelcomeArt";
import Icon, { Blossom } from "./components/Icon";
import { feitoNoPeriodo, hojeISO, inicioDaSemana } from "./utils";
import { carregarHabitos, salvarHabitos } from "./storage.ts";
import "./App.css";

type Pagina = "inicio" | "habitos" | "agua" | "diario";
const PAGINAS: { id: Pagina; nome: string; icone: "sun" | "leaf" | "drop" | "journal" }[] = [
  { id: "inicio", nome: "Boas-vindas", icone: "sun" },
  { id: "habitos", nome: "Meus hábitos", icone: "leaf" },
  { id: "agua", nome: "Minha água", icone: "drop" },
  { id: "diario", nome: "Meu diário", icone: "journal" },
];
function paginaAtual(): Pagina {
  const hash = window.location.hash.slice(1);
  return hash === "habitos" || hash === "agua" || hash === "diario" ? hash : "inicio";
}

function App() {
  const [pagina, setPagina] = useState(paginaAtual);
  const [inicial] = useState(carregarHabitos);
  const [habitos, setHabitos] = useState<Habito[]>(inicial ?? []);
  const [falha, setFalha] = useState(false);
  const [hoje, setHoje] = useState(hojeISO);
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const mainRef = useRef<HTMLElement>(null);
  const paginaAnterior = useRef(pagina);

  useEffect(() => {
    const navegar = () => {
      if (["#inicio", "#habitos", "#agua", "#diario", ""].includes(window.location.hash)) {
        setPagina(paginaAtual());
      }
    };
    window.addEventListener("hashchange", navegar);
    return () => window.removeEventListener("hashchange", navegar);
  }, []);

  useEffect(() => {
    document.title = `${PAGINAS.find((p) => p.id === pagina)?.nome} | For Good`;
    if (paginaAnterior.current !== pagina) {
      mainRef.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
      paginaAnterior.current = pagina;
    }
  }, [pagina]);

  useEffect(() => {
    let timer: number;
    function atualizar() {
      window.clearTimeout(timer);
      const agora = new Date();
      setHoje(hojeISO());
      const amanha = new Date(agora);
      amanha.setHours(24, 0, 0, 0);
      timer = window.setTimeout(atualizar, amanha.getTime() - agora.getTime());
    }
    atualizar();
    window.addEventListener("focus", atualizar);
    document.addEventListener("visibilitychange", atualizar);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", atualizar);
      document.removeEventListener("visibilitychange", atualizar);
    };
  }, []);

  function atualizarLista(lista: Habito[]) {
    setHabitos(lista);
    if (inicial !== null) setFalha(!salvarHabitos(lista));
  }
  const feitos = habitos.filter((h) => feitoNoPeriodo(h, hoje)).length;
  const visiveis = habitos.filter((h) => filtro === "todos" || (filtro === "feitos") === feitoNoPeriodo(h, hoje));

  function handleAdd(novo: NovoHabito) {
    const id = Math.max(Date.now(), ...habitos.map((h) => h.id + 1));
    atualizarLista([...habitos, { id, concluidoEm: [], ...novo }]);
    if (filtro === "feitos") setFiltro("todos");
  }
  function handleToggle(id: number) {
    atualizarLista(habitos.map((h) => {
      if (h.id !== id) return h;
      if (feitoNoPeriodo(h, hoje)) {
        const inicio = h.frequencia === "diario" ? hoje : inicioDaSemana(hoje);
        return { ...h, concluidoEm: h.concluidoEm.filter((d) => d < inicio || d > hoje) };
      }
      return { ...h, concluidoEm: [...h.concluidoEm, hoje] };
    }));
  }
  function handleRemover(id: number) {
    if (window.confirm("Excluir este hábito e todo o seu histórico?")) {
      atualizarLista(habitos.filter((h) => h.id !== id));
    }
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo" onClick={(event) => { event.preventDefault(); mainRef.current?.focus(); }}>Ir para o conteúdo</a>
      <header className="site-header">
        <a href="#inicio" className="brand" aria-label="For Good, início">
          <Blossom /><span>for <span>good</span><i>.</i></span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          {PAGINAS.map((p, i) => (
            <a key={p.id} href={`#${p.id}`} className={pagina === p.id ? "nav-link active" : "nav-link"} aria-current={pagina === p.id ? "page" : undefined}>
              <span className="nav-number">0{i + 1}</span><Icon name={p.icone} size={17} /><span>{p.nome}</span>
            </a>
          ))}
        </nav>
        <span className="header-note"><span />No seu ritmo.</span>
      </header>

      <main id="conteudo" className={`app page-${pagina}`} ref={mainRef} tabIndex={-1}>
        {pagina === "inicio" && (
          <>
            <section className="welcome-hero" aria-labelledby="welcome-title">
              <div className="welcome-copy">
                <p className="eyebrow"><span /> SEU ESPAÇO PARA CULTIVAR O BEM</p>
                <h1 id="welcome-title">Seja bem-vindo.<br />Floresça no<br /><em>seu tempo.</em><span className="title-sparkle"><Icon name="sparkle" size={32} /></span></h1>
                <p className="hero-description">Pequenos hábitos, mais cuidado com você.<br className="desktop-break" /> Um novo começo, todos os dias.</p>
                <a className="button-primary start-button" href="#habitos">Começar minha jornada <Icon name="arrow" size={19} /></a>
                <p className="hero-footnote"><Icon name="heart" size={14} />Sem pressa. Sem cobrança. Só você e seu progresso.</p>
              </div>
              <WelcomeArt />
            </section>

            <section className="welcome-path" aria-labelledby="path-title">
              <div className="section-heading"><h2 id="path-title">Cuidar de você pode ser simples.</h2><span>UM PASSO DE CADA VEZ</span></div>
              <div className="path-cards">
                <a className="path-card habits-card" href="#habitos">
                  <span className="feature-icon green"><Icon name="leaf" size={24} /></span>
                  <span className="path-card-number">01</span>
                  <h3>Cultive seus hábitos</h3>
                  <p>Abra espaço para o que faz bem.<br />Pequenas ações, na sua rotina.</p>
                  <span className="card-link">Meus hábitos <Icon name="arrow" size={17} /></span>
                </a>
                <a className="path-card hydration-card" href="#agua">
                  <span className="feature-icon lavender"><Icon name="drop" size={24} /></span>
                  <span className="path-card-number">02</span>
                  <h3>Uma pausa para se hidratar</h3>
                  <p>Defina sua meta e acompanhe<br />cada gole ao longo do dia.</p>
                  <span className="card-link">Minha água <Icon name="arrow" size={17} /></span>
                </a>
                <a className="path-card reminder-card" href="#diario">
                  <span className="feature-icon neutral"><Icon name="sparkle" size={24} /></span>
                  <span className="path-card-number">03</span>
                  <h3>Celebre seu processo</h3>
                  <p>Escreva sobre o que sente e descubra<br />a beleza dos seus pequenos passos.</p>
                  <span className="card-link">Meu diário <Icon name="arrow" size={17} /></span>
                </a>
              </div>
            </section>
            <div className="welcome-quote"><Blossom size={22} /><p>Coisas boas levam tempo. <em>Você também pode levar.</em></p></div>
          </>
        )}

        {pagina === "habitos" && (
          <>
            <div className="page-heading">
              <div><p className="eyebrow">PEQUENAS AÇÕES, NOVOS COMEÇOS</p><h1>Um dia de <em>cada vez.</em></h1><p>Crie sua rotina e celebre cada hábito que floresce.</p></div>
              <span className="page-heading-icon"><Icon name="leaf" size={30} /></span>
            </div>
            {(inicial === null || falha) && <p role="alert" className="erro storage-error">{inicial === null ? "Não foi possível ler os hábitos. Os dados originais foram preservados." : "Não foi possível salvar."} As mudanças podem se perder ao fechar esta página.</p>}
            <Cabecalho feitos={feitos} total={habitos.length} hoje={hoje} />
            <div className="habits-layout">
              <section className="habits-list-section" aria-labelledby="habits-title">
                <div className="list-title"><h2 id="habits-title">Meus hábitos</h2><span>{habitos.length} {habitos.length === 1 ? "hábito" : "hábitos"}</span></div>
                {habitos.length > 0 && <Filtros total={habitos.length} feitos={feitos} filtro={filtro} onChange={setFiltro} />}
                {habitos.length === 0 && <div className="empty-habits"><span className="empty-flower"><Blossom size={64} /></span><h3>Toda mudança começa pequena.</h3><p>Que tal alguns minutos de leitura ou uma caminhada?<br />Adicione seu primeiro hábito para começar.</p><button type="button" className="text-link" onClick={() => document.getElementById("novo-habito")?.focus()}>Cultivar meu primeiro hábito <Icon name="plus" size={16} /></button></div>}
                {habitos.length > 0 && visiveis.length === 0 && <p className="vazio">Nenhum hábito por aqui neste filtro.</p>}
                <ul className="lista">{visiveis.map((h) => <HabitoItem key={h.id} habito={h} hoje={hoje} onToggle={handleToggle} onRemover={handleRemover} />)}</ul>
                {habitos.length > 0 && <p className="list-caption">Os pontinhos mostram suas conclusões nos últimos 7 dias.</p>}
              </section>
              <aside className="habit-sidebar">
                <section className="new-habit-panel" aria-labelledby="novo-habito">
                  <span className="feature-icon green"><Icon name="plus" size={21} /></span><h2 id="novo-habito" tabIndex={-1}>Plante um novo hábito</h2><p>Escolha algo que faça sentido para você.</p><HabitoForm onAdd={handleAdd} />
                </section>
                <a href="#agua" className="water-invitation"><span className="feature-icon lavender"><Icon name="drop" size={23} /></span><span><strong>Já bebeu água hoje?</strong><small>Um gole de cuidado com você.</small></span><Icon name="arrow" size={19} /></a>
              </aside>
            </div>
          </>
        )}
        {pagina === "agua" && <AguaPage hoje={hoje} />}
        <DiarioPage hoje={hoje} ativo={pagina === "diario"} />
      </main>
      <footer className="site-footer"><span className="footer-brand">for <span>good</span>.</span><p>Pequenos cuidados. Todos os dias.</p><span>feito para o seu tempo <Icon name="heart" size={13} /></span></footer>
    </div>
  );
}
export default App;
