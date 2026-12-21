import { adicionarDias } from "./utils.ts";

export const CHAVE_DIARIO = "for-good-diario";
export const LIMITE_DIARIO = 10000;

export type Humor = "leve" | "bem" | "neutro" | "dificil";

export interface RegistroDiario {
  texto: string;
  humor: Humor | null;
}

export interface Diario {
  versao: 1;
  registros: Record<string, RegistroDiario>;
  rascunhos: Record<string, RegistroDiario>;
}

export function novoDiario(): Diario {
  return { versao: 1, registros: {}, rascunhos: {} };
}

export function dataDiarioValida(data: unknown): data is string {
  return typeof data === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data) && adicionarDias(data, 0) === data;
}

function objeto(valor: unknown): valor is Record<string, unknown> {
  return valor !== null && typeof valor === "object" && !Array.isArray(valor);
}

function registroValido(valor: unknown, rascunho: boolean): valor is RegistroDiario {
  if (!objeto(valor)) return false;
  return typeof valor.texto === "string" && valor.texto.length <= LIMITE_DIARIO &&
    (rascunho || valor.texto.trim().length > 0) &&
    (valor.humor === null || valor.humor === "leve" || valor.humor === "bem" || valor.humor === "neutro" || valor.humor === "dificil");
}

function mapaValido(valor: unknown, rascunho: boolean): boolean {
  return objeto(valor) && Object.entries(valor).every(([data, registro]) => dataDiarioValida(data) && registroValido(registro, rascunho));
}

function diarioValido(valor: unknown): valor is Diario {
  return objeto(valor) && valor.versao === 1 && mapaValido(valor.registros, false) && mapaValido(valor.rascunhos, true);
}

export function carregarDiario(): Diario | null {
  try {
    const texto = localStorage.getItem(CHAVE_DIARIO);
    if (texto === null) return novoDiario();
    const dados: unknown = JSON.parse(texto);
    return diarioValido(dados) ? dados : null;
  } catch {
    return null;
  }
}

export function salvarDiario(diario: Diario): boolean {
  if (!diarioValido(diario)) return false;
  try {
    localStorage.setItem(CHAVE_DIARIO, JSON.stringify(diario));
    return true;
  } catch {
    return false;
  }
}

export function atualizarRascunho(diario: Diario, data: string, registro: RegistroDiario): Diario {
  if (!dataDiarioValida(data) || !registroValido(registro, true)) return diario;
  const salvo = diario.registros[data];
  if (salvo?.texto === registro.texto && salvo.humor === registro.humor) {
    return descartarRascunho(diario, data);
  }
  return { ...diario, rascunhos: { ...diario.rascunhos, [data]: { ...registro } } };
}

export function guardarRegistro(diario: Diario, data: string, hoje: string): Diario {
  if (!dataDiarioValida(data) || !dataDiarioValida(hoje) || data > hoje) return diario;
  const rascunho = diario.rascunhos[data];
  if (!registroValido(rascunho, false)) return diario;
  const rascunhos = { ...diario.rascunhos };
  delete rascunhos[data];
  return {
    ...diario,
    registros: { ...diario.registros, [data]: { texto: rascunho.texto.trim(), humor: rascunho.humor } },
    rascunhos,
  };
}

export function descartarRascunho(diario: Diario, data: string): Diario {
  if (!dataDiarioValida(data) || !Object.hasOwn(diario.rascunhos, data)) return diario;
  const rascunhos = { ...diario.rascunhos };
  delete rascunhos[data];
  return { ...diario, rascunhos };
}
