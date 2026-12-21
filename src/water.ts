import { adicionarDias } from "./utils.ts";

export const CHAVE_AGUA = "for-good-agua";

export interface DiaAgua {
  meta: number;
  registros: number[];
}

export interface Agua {
  versao: 1;
  inicio: string | null;
  metaDiaria: number;
  metas: { data: string; meta: number }[];
  dias: Record<string, DiaAgua>;
}

export type StatusAgua = "alcancada" | "nao-alcancada" | "andamento" | "sem-registro" | "futuro";

export function novaAgua(): Agua {
  return { versao: 1, inicio: null, metaDiaria: 2000, metas: [], dias: {} };
}

function dataValida(data: unknown): data is string {
  return typeof data === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data) && adicionarDias(data, 0) === data;
}

export function metaValida(meta: number): boolean {
  return Number.isSafeInteger(meta) && meta >= 100 && meta <= 20000;
}

export function quantidadeValida(quantidade: number): boolean {
  return Number.isSafeInteger(quantidade) && quantidade > 0 && quantidade <= 10000;
}

export function carregarAgua(): Agua | null {
  try {
    const raw = localStorage.getItem(CHAVE_AGUA);
    if (raw === null) return novaAgua();
    const dado = JSON.parse(raw) as Partial<Agua> | null;
    if (!dado || dado.versao !== 1 || !metaValida(dado.metaDiaria!) ||
      !(dado.inicio === null || dataValida(dado.inicio)) ||
      !Array.isArray(dado.metas) || !dado.dias || typeof dado.dias !== "object" || Array.isArray(dado.dias)) return null;
    const inicio = dado.inicio;
    let anterior = "";
    for (const item of dado.metas) {
      if (!item || !dataValida(item.data) || !metaValida(item.meta) ||
        inicio === null || item.data < inicio || item.data <= anterior) return null;
      anterior = item.data;
    }
    if (inicio === null) {
      if (dado.metas.length || Object.keys(dado.dias).length) return null;
    } else if (dado.metas[0]?.data !== inicio || dado.metas.at(-1)?.meta !== dado.metaDiaria) return null;
    for (const [data, dia] of Object.entries(dado.dias)) {
      if (!dataValida(data) || inicio === null || data < inicio || !dia ||
        !metaValida(dia.meta) || !Array.isArray(dia.registros) ||
        !dia.registros.every(quantidadeValida) || !Number.isSafeInteger(totalAgua(dia))) return null;
    }
    return dado as Agua;
  } catch {
    return null;
  }
}

export function salvarAgua(agua: Agua): boolean {
  try {
    localStorage.setItem(CHAVE_AGUA, JSON.stringify(agua));
    return true;
  } catch {
    return false;
  }
}

export function totalAgua(dia: DiaAgua): number {
  return dia.registros.reduce((total, quantidade) => total + quantidade, 0);
}

export function obterDia(agua: Agua, data: string): DiaAgua {
  const meta = agua.metas.findLast((item) => item.data <= data)?.meta ?? agua.metaDiaria;
  return agua.dias[data] ?? { meta, registros: [] };
}

export function definirMeta(agua: Agua, hoje: string, meta: number): Agua {
  if (!dataValida(hoje) || !metaValida(meta)) return agua;
  const metas = [...agua.metas.filter((item) => item.data !== hoje), { data: hoje, meta }]
    .sort((a, b) => a.data.localeCompare(b.data));
  return {
    ...agua,
    inicio: agua.inicio === null || hoje < agua.inicio ? hoje : agua.inicio,
    metaDiaria: metas.at(-1)!.meta,
    metas,
    dias: { ...agua.dias, [hoje]: { ...obterDia(agua, hoje), meta } },
  };
}

export function adicionarAgua(agua: Agua, hoje: string, quantidade: number): Agua {
  if (!agua.inicio || hoje < agua.inicio || !dataValida(hoje) || !quantidadeValida(quantidade)) return agua;
  const dia = obterDia(agua, hoje);
  if (!Number.isSafeInteger(totalAgua(dia) + quantidade)) return agua;
  return { ...agua, dias: { ...agua.dias, [hoje]: { ...dia, registros: [...dia.registros, quantidade] } } };
}

export function desfazerAgua(agua: Agua, hoje: string): Agua {
  const dia = obterDia(agua, hoje);
  if (!dia.registros.length) return agua;
  return { ...agua, dias: { ...agua.dias, [hoje]: { ...dia, registros: dia.registros.slice(0, -1) } } };
}

export function statusDia(agua: Agua, data: string, hoje: string): StatusAgua {
  if (data > hoje) return "futuro";
  if (!agua.inicio || data < agua.inicio) return "sem-registro";
  const dia = obterDia(agua, data);
  if (totalAgua(dia) >= dia.meta) return "alcancada";
  return data === hoje ? "andamento" : "nao-alcancada";
}
