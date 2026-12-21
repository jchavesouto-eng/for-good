import test from "node:test";
import assert from "node:assert/strict";
import {
  adicionarAgua, carregarAgua, CHAVE_AGUA, definirMeta, desfazerAgua,
  novaAgua, obterDia, salvarAgua, statusDia, totalAgua,
} from "../src/water.ts";

test("A meta é definida pela pessoa; o progresso e desfazer respeitam cada registro", () => {
  let agua = novaAgua();
  assert.equal(adicionarAgua(agua, "2026-12-21", 250), agua);
  agua = definirMeta(agua, "2026-12-21", 750);
  agua = adicionarAgua(agua, "2026-12-21", 250);
  agua = adicionarAgua(agua, "2026-12-21", 500);
  assert.equal(statusDia(agua, "2026-12-21", "2026-12-21"), "alcancada");
  assert.equal(totalAgua(obterDia(agua, "2026-12-21")), 750);
  agua = desfazerAgua(agua, "2026-12-21");
  assert.equal(totalAgua(obterDia(agua, "2026-12-21")), 250);
  assert.equal(statusDia(agua, "2026-12-21", "2026-12-21"), "andamento");
});

test("Mudar a meta mantém o histórico e as metas dos dias sem registro", () => {
  let agua = definirMeta(novaAgua(), "2026-12-20", 2000);
  agua = adicionarAgua(agua, "2026-12-20", 2000);
  agua = definirMeta(agua, "2026-12-23", 2500);
  assert.equal(obterDia(agua, "2026-12-20").meta, 2000);
  assert.equal(obterDia(agua, "2026-12-21").meta, 2000);
  assert.equal(obterDia(agua, "2026-12-22").meta, 2000);
  assert.equal(obterDia(agua, "2026-12-23").meta, 2500);
  assert.equal(statusDia(agua, "2026-12-20", "2026-12-23"), "alcancada");
  assert.equal(statusDia(agua, "2026-12-21", "2026-12-23"), "nao-alcancada");
  assert.equal(statusDia(agua, "2026-12-23", "2026-12-23"), "andamento");
  assert.equal(statusDia(agua, "2026-12-19", "2026-12-23"), "sem-registro");
  assert.equal(statusDia(agua, "2026-12-24", "2026-12-23"), "futuro");
});

test("A virada do dia zera apenas o consumo atual, inclusive ao mudar de ano", () => {
  let agua = definirMeta(novaAgua(), "2026-12-31", 1000);
  agua = adicionarAgua(agua, "2026-12-31", 1000);
  assert.equal(totalAgua(obterDia(agua, "2027-01-01")), 0);
  assert.equal(statusDia(agua, "2026-12-31", "2027-01-01"), "alcancada");
  assert.equal(obterDia(agua, "2027-01-01").meta, 1000);
});

test("Rejeita valores inválidos e preserva os registros quando a meta muda no mesmo dia", () => {
  let agua = definirMeta(novaAgua(), "2026-12-21", 1000);
  agua = adicionarAgua(agua, "2026-12-21", 500);
  for (const valor of [0, -100, 1.5, NaN, Infinity, 25000]) {
    assert.equal(definirMeta(agua, "2026-12-21", valor), agua);
  }
  for (const valor of [0, -100, 1.5, NaN, Infinity, 10001]) {
    assert.equal(adicionarAgua(agua, "2026-12-21", valor), agua);
  }
  agua = definirMeta(agua, "2026-12-21", 500);
  assert.equal(agua.metas.length, 1);
  assert.equal(totalAgua(obterDia(agua, "2026-12-21")), 500);
  assert.equal(statusDia(agua, "2026-12-21", "2026-12-21"), "alcancada");
});

test("Persistência recupera dados válidos e preserva dados corrompidos ou armazenamento indisponível", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  const values = new Map();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true, value: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    }
  });
  try {
    assert.deepEqual(carregarAgua(), novaAgua());
    const agua = adicionarAgua(definirMeta(novaAgua(), "2026-12-21", 1500), "2026-12-21", 250);
    assert.equal(salvarAgua(agua), true);
    assert.deepEqual(carregarAgua(), agua);
    for (const corrupto of ["{invalid", "null", "[]", JSON.stringify({ ...agua, inicio: "2026-02-30" }), JSON.stringify({ ...agua, dias: { "2026-12-21": { meta: 1500, registros: [-250] } } })]) {
      values.set(CHAVE_AGUA, corrupto);
      assert.equal(carregarAgua(), null);
      assert.equal(values.get(CHAVE_AGUA), corrupto);
    }
    Object.defineProperty(globalThis, "localStorage", { configurable: true, get() { throw new Error("Bloqueado"); } });
    assert.equal(carregarAgua(), null);
    assert.equal(salvarAgua(agua), false);
  } finally {
    if (original) Object.defineProperty(globalThis, "localStorage", original);
    else delete globalThis.localStorage;
  }
});
