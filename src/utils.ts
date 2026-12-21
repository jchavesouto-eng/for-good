import type { Habito } from "./types";

export function paraISO(data: Date): string {
  const ano = data.getFullYear();

  const mes = String(
    data.getMonth() + 1
  ).padStart(2, "0");

  const dia = String(
    data.getDate()
  ).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}

export function hojeISO(): string {
  return paraISO(new Date());
}

export function adicionarDias(
  iso: string,
  dias: number
): string {
  const [ano, mes, dia] = iso.split("-").map(Number);

  return paraISO(
    new Date(ano, mes - 1, dia + dias)
  );
}

export function inicioDaSemana(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);

  const diaDaSemana = new Date(
    ano,
    mes - 1,
    dia
  ).getDay();

  return adicionarDias(iso, -diaDaSemana);
}

export function feitoNoPeriodo(
  habito: Habito,
  hoje: string
): boolean {
  if (habito.frequencia === "diario") {
    return habito.concluidoEm.includes(hoje);
  }

  const inicio = inicioDaSemana(hoje);

  return habito.concluidoEm.some(
    (d) => d >= inicio && d <= hoje
  );
}

export function calcularSequencia(
  habito: Habito,
  hoje: string
): number {
  if (habito.frequencia !== "diario") {
    return 0;
  }

  const datas = new Set(habito.concluidoEm);

  let dia = datas.has(hoje)
    ? hoje
    : adicionarDias(hoje, -1);

  let total = 0;

  while (datas.has(dia)) {
    total++;
    dia = adicionarDias(dia, -1);
  }

  return total;
}

export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split("-");

  return `${dia}-${mes}-${ano}`;
}