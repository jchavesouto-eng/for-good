import type { Habito } from "../types";
import Icon from "./Icon";

import {
  adicionarDias,
  calcularSequencia,
  feitoNoPeriodo,
  formatarData,
} from "../utils";

interface HabitoItemProps {
  habito: Habito;
  hoje: string;
  onToggle: (id: number) => void;
  onRemover: (id: number) => void;
}

function HabitoItem({
  habito,
  hoje,
  onToggle,
  onRemover,
}: HabitoItemProps) {
  const feito = feitoNoPeriodo(habito, hoje);

  const sequencia = calcularSequencia(
    habito,
    hoje
  );

  const ultimosDias = Array.from(
    { length: 7 },
    (_, i) => adicionarDias(hoje, i - 6)
  );

  const datasConcluidas = ultimosDias
    .filter((dia) =>
      habito.concluidoEm.includes(dia)
    )
    .map(formatarData)
    .join(", ");

  return (
    <li
      className={
        feito ? "habito feito" : "habito"
      }
    >
      <button
        className="marcar"
        aria-pressed={feito}
        aria-label={`Conclusão de ${habito.nome}`}
        onClick={() => onToggle(habito.id)}
      >
        {feito ? "✓" : ""}
      </button>

      <div className="habito-info">
        <strong>{habito.nome}</strong>

        {habito.descricao && (
          <span>{habito.descricao}</span>
        )}

        <div className="habito-meta">
          <span className="etiqueta">
            {habito.frequencia === "diario"
              ? "Diário"
              : "Semanal"}
          </span>

          {sequencia >= 2 && (
            <span className="sequencia">
              {sequencia} dias seguidos
            </span>
          )}

          <span
            className="pontos"
            role="img"
            aria-label={`Últimos 7 dias. Conclusões: ${
              datasConcluidas || "nenhuma"
            }`}
          >
            {ultimosDias.map((dia) => (
              <span
                key={dia}
                title={formatarData(dia)}
                className={
                  habito.concluidoEm.includes(dia)
                    ? "ponto cheio"
                    : "ponto"
                }
              />
            ))}
          </span>
        </div>
      </div>

      <button
        className="remover"
        onClick={() => onRemover(habito.id)}
        aria-label={`Remover ${habito.nome}`}
      >
        <Icon name="trash" size={15} />
      </button>
    </li>
  );
}

export default HabitoItem;
