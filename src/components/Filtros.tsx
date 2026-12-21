import type { Filtro } from "../types";

interface FiltrosProps {
  total: number;
  feitos: number;
  filtro: Filtro;
  onChange: (filtro: Filtro) => void;
}

const OPCOES: {
  valor: Filtro;
  rotulo: string;
}[] = [
    {
      valor: "todos",
      rotulo: "Todos",
    },
    {
      valor: "pendentes",
      rotulo: "Pendentes",
    },
    {
      valor: "feitos",
      rotulo: "Concluídos",
    },
  ];

function Filtros({
  filtro,
  onChange,
  total,
  feitos,
}: FiltrosProps) {
  const contagem = {
    todos: total,
    feitos: feitos,
    pendentes: total - feitos,
  };

  return (
    <div
      className="filtros"
      role="group"
      aria-label="Filtrar hábitos"
    >
      {OPCOES.map((o) => (
        <button
          key={o.valor}
          className={
            filtro === o.valor
              ? "filtro ativo"
              : "filtro"
          }
          aria-pressed={filtro === o.valor}
          onClick={() => onChange(o.valor)}
        >
          {o.rotulo} ({contagem[o.valor]})
        </button>
      ))}
    </div>
  );
}

export default Filtros;