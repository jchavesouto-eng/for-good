import { useState } from "react";
import type { FormEvent } from "react";
import Icon from "./Icon";

import type {
  Frequencia,
  NovoHabito,
} from "../types";

interface HabitoFormProps {
  onAdd: (novo: NovoHabito) => void;
}

function HabitoForm({ onAdd }: HabitoFormProps) {
  const [nome, setNome] = useState("");

  const [descricao, setDescricao] = useState("");

  const [frequencia, setFrequencia] =
    useState<Frequencia>("diario");

  const [erro, setErro] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (nome.trim() === "") {
      setErro(
        "Digite o nome do hábito antes de adicionar."
      );

      return;
    }

    onAdd({
      nome: nome.trim(),

      descricao:
        descricao.trim() === ""
          ? undefined
          : descricao.trim(),

      frequencia,
    });

    setNome("");
    setDescricao("");
    setFrequencia("diario");
    setErro("");
  }

  return (
    <form
      className="form"
      onSubmit={handleSubmit}
      noValidate
    >
      <label>
        Nome do hábito

        <input
          maxLength={80}
          className={erro ? "invalido" : ""}
          value={nome}
          onChange={(e) => {
            setNome(e.target.value);
            setErro("");
          }}
          placeholder="Ex.: Ler algumas páginas"
          aria-label="Nome do hábito"
          aria-invalid={erro !== ""}
          aria-describedby={
            erro ? "erro-nome" : undefined
          }
        />
      </label>

      {erro && (
        <p
          id="erro-nome"
          className="erro"
          role="alert"
        >
          {erro}
        </p>
      )}

      <label>
        Descrição (opcional)

        <input
          maxLength={200}
          value={descricao}
          onChange={(e) =>
            setDescricao(e.target.value)
          }
          placeholder="Ex.: Depois do café"
          aria-label="Descrição do hábito"
        />
      </label>

      <label>
        Frequência

        <select
          value={frequencia}
          onChange={(e) =>
            setFrequencia(
              e.target.value as Frequencia
            )
          }
          aria-label="Frequência"
        >
          <option value="diario">
            Diário
          </option>

          <option value="semanal">
            Semanal
          </option>
        </select>
      </label>

      <button type="submit">
        <Icon name="plus" size={16} /> Adicionar hábito
      </button>
    </form>
  );
}

export default HabitoForm;
