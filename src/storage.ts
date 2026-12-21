import type { Habito } from "./types";
import { adicionarDias } from "./utils";

const CHAVE = "for-good-habitos";

function valido(item: unknown): item is Habito {
    if (!item || typeof item !== "object") {
        return false;
    }

    const h = item as Partial<Habito>;

    return (
        Number.isSafeInteger(h.id) &&
        typeof h.nome === "string" &&
        h.nome.trim() !== "" &&
        (
            h.descricao === undefined ||
            typeof h.descricao === "string"
        ) &&
        (
            h.frequencia === "diario" ||
            h.frequencia === "semanal"
        ) &&
        Array.isArray(h.concluidoEm) &&
        h.concluidoEm.every(
            (d) =>
                typeof d === "string" &&
                /^\d{4}-\d{2}-\d{2}$/.test(d) &&
                adicionarDias(d, 0) === d
        )
    );
}

export function carregarHabitos(): Habito[] | null {
    try {
        const dados: unknown = JSON.parse(
            localStorage.getItem(CHAVE) ?? "[]"
        );

        if (!Array.isArray(dados) || !dados.every(valido)) {
            return null;
        }

        const ids = new Set(
            dados.map((h) => h.id)
        );

        return ids.size === dados.length
            ? dados
            : null;

    } catch {
        return null;
    }
}

export function salvarHabitos(lista: Habito[]): boolean {
    try {
        localStorage.setItem(
            CHAVE,
            JSON.stringify(lista)
        );

        return true;

    } catch {
        return false;
    }
}