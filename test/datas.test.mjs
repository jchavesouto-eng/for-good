import test from "node:test";
import assert from "node:assert/strict";

import {
    feitoNoPeriodo,
    calcularSequencia,
    adicionarDias,
} from "../src/utils.ts";

const diario = {
    id: 1,
    nome: "Ler",
    frequencia: "diario",
    concluidoEm: [
        "2026-12-18",
        "2026-12-19",
    ],
};

const semanal = {
    ...diario,
    frequencia: "semanal",
};

test(
    "O hábito diário volta a ficar pendente no dia seguinte",
    () => {
        assert.equal(
            feitoNoPeriodo(diario, "2026-12-20"),
            false
        );

        assert.equal(
            calcularSequencia(diario, "2026-12-20"),
            2
        );

        assert.equal(
            calcularSequencia(diario, "2026-12-21"),
            0
        );
    }
);

test(
    "A semana reinicia no domingo",
    () => {
        assert.equal(
            feitoNoPeriodo(semanal, "2026-12-19"),
            true
        );

        assert.equal(
            feitoNoPeriodo(semanal, "2026-12-20"),
            false
        );
    }
);

test(
    "Datas mudam de ano e respeitam fevereiro bissexto",
    () => {
        assert.equal(
            adicionarDias("2026-12-31", 1),
            "2027-01-01"
        );

        assert.equal(
            adicionarDias("2024-03-01", -1),
            "2024-02-29"
        );
    }
);