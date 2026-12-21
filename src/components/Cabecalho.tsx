import type { CSSProperties } from "react";
import Icon from "./Icon";

interface CabecalhoProps { feitos: number; total: number; hoje: string }

export default function Cabecalho({ feitos, total, hoje }: CabecalhoProps) {
  const porcentagem = total === 0 ? 0 : Math.round((feitos / total) * 100);
  const [ano, mes, dia] = hoje.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  const mensagem = total === 0 ? "Seu primeiro passo começa aqui." : feitos === total ? "Tudo em dia. Aproveite essa pequena conquista!" : "Cada hábito concluído é um cuidado com você.";
  return (
    <section className="cabecalho" aria-label="Resumo dos hábitos">
      <span className="summary-sun"><Icon name="sun" size={27} /></span>
      <div className="summary-copy"><p className="data">{data}</p><h2>Hoje é um bom dia para recomeçar.</h2><p className="mensagem" aria-live="polite">{mensagem}</p></div>
      <div className="summary-count"><strong>{feitos}<span> / {total}</span></strong><span>hábitos concluídos</span></div>
      <div className="anel" style={{ "--pct": porcentagem } as CSSProperties} role="img" aria-label={`${porcentagem}% concluído`}><span className="anel-miolo">{porcentagem}%</span></div>
    </section>
  );
}
