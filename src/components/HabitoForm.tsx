import { useState } from "react";
import type { FormEvent } from "react";
import type { Frequencia, NovoHabito } from "../types";

interface HabitoFormProps {
  onAdd: (novo: NovoHabito) => void;
}

function HabitoForm({ onAdd }: HabitoFormProps) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [frequencia, setFrequencia] = useState<Frequencia>("diario");
  const [erro, setErro] = useState(""); // mensagem de erro ("" = sem erro)

  function handleSubmit(e: FormEvent) {
    e.preventDefault(); // não recarrega a página

    if (nome.trim() === "") {
      setErro("Digite o nome do hábito antes de adicionar.");
      return;
    }

    onAdd({
      nome: nome.trim(),
      descricao: descricao.trim() === "" ? undefined : descricao.trim(),
      frequencia,
    });

    setNome("");
    setDescricao("");
    setFrequencia("diario");
    setErro("");
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <input
        className={erro ? "invalido" : ""}
        value={nome}
        onChange={(e) => {
          setNome(e.target.value);
          setErro(""); // some assim que a pessoa volta a digitar
        }}
        placeholder="Novo hábito (ex.: Beber 2L de água)"
        aria-label="Nome do hábito"
        aria-invalid={erro !== ""}
        aria-describedby={erro ? "erro-nome" : undefined}
      />
      {erro && (
        <p id="erro-nome" className="erro" role="alert">
          {erro}
        </p>
      )}
      <input
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        placeholder="Descrição (opcional)"
        aria-label="Descrição do hábito"
      />
      <select
        value={frequencia}
        onChange={(e) => setFrequencia(e.target.value as Frequencia)}
        aria-label="Frequência"
      >
        <option value="diario">Diário</option>
        <option value="semanal">Semanal</option>
      </select>
      <button type="submit">Adicionar hábito</button>
    </form>
  );
}

export default HabitoForm;