export type Frequencia = "diario" | "semanal";

export type Filtro = "todos" | "pendentes" | "feitos";

export interface Habito {
  id: number;
  nome: string;
  descricao?: string;
  frequencia: Frequencia;
  concluidoEm: string[];
}

export interface NovoHabito {
  nome: string;
  descricao?: string;
  frequencia: Frequencia;
}