import test from "node:test";
import assert from "node:assert/strict";
import {
  atualizarRascunho, carregarDiario, CHAVE_DIARIO, descartarRascunho,
  guardarRegistro, LIMITE_DIARIO, novoDiario, salvarDiario,
} from "../src/diary.ts";

const hoje = "2026-12-21";
const ontem = "2026-12-20";
const anotacao = (texto, humor = null) => ({ texto, humor });

function comArmazenamento(tarefa) {
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  const valores = new Map();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true, value: {
      getItem: (chave) => valores.get(chave) ?? null,
      setItem: (chave, valor) => valores.set(chave, valor),
    }
  });
  try {
    tarefa(valores);
  } finally {
    if (original) Object.defineProperty(globalThis, "localStorage", original);
    else delete globalThis.localStorage;
  }
}

test("Salva uma reflexão por dia e permite editar sem alterar outras datas", () => {
  let diario = atualizarRascunho(novoDiario(), ontem, anotacao("Hoje fiz uma pausa.", "leve"));
  diario = guardarRegistro(diario, ontem, hoje);
  diario = atualizarRascunho(diario, hoje, anotacao("  Estou aprendendo.\n\nUma coisa de cada vez.  ", "bem"));
  diario = guardarRegistro(diario, hoje, hoje);
  assert.deepEqual(diario.registros[hoje], anotacao("Estou aprendendo.\n\nUma coisa de cada vez.", "bem"));
  assert.deepEqual(diario.rascunhos, {});
  const original = diario;
  diario = atualizarRascunho(diario, ontem, anotacao("Uma pausa fez bem, mesmo em um dia difícil.", "dificil"));
  diario = guardarRegistro(diario, ontem, hoje);
  assert.equal(Object.keys(diario.registros).length, 2);
  assert.equal(diario.registros[ontem].humor, "dificil");
  assert.deepEqual(diario.registros[hoje], original.registros[hoje]);
  assert.equal(original.registros[ontem].texto, "Hoje fiz uma pausa.");
});

test("Rascunhos de dias diferentes e edições vazias sobrevivem à reabertura", () => comArmazenamento(() => {
  let diario = atualizarRascunho(novoDiario(), ontem, anotacao("Texto já salvo", "neutro"));
  diario = guardarRegistro(diario, ontem, hoje);
  diario = atualizarRascunho(diario, ontem, anotacao("", "leve"));
  diario = atualizarRascunho(diario, hoje, anotacao("Ainda estou escrevendo..."));
  assert.equal(salvarDiario(diario), true);
  const recuperado = carregarDiario();
  assert.deepEqual(recuperado, diario);
  assert.equal(recuperado.rascunhos[ontem].texto, "");
  assert.equal(recuperado.registros[ontem].texto, "Texto já salvo");
  assert.equal(guardarRegistro(recuperado, ontem, hoje), recuperado);
  const salvo = guardarRegistro(recuperado, hoje, hoje);
  assert.equal(salvo.registros[hoje].texto, "Ainda estou escrevendo...");
  assert.deepEqual(salvo.rascunhos[ontem], anotacao("", "leve"));
  assert.equal(salvo.rascunhos[hoje], undefined);
}));

test("Descartar uma edição restaura o registro salvo e preserva os demais rascunhos", () => {
  let diario = atualizarRascunho(novoDiario(), ontem, anotacao("Primeiro texto", "bem"));
  diario = guardarRegistro(diario, ontem, hoje);
  diario = atualizarRascunho(diario, ontem, anotacao("Alteração ainda não salva", "dificil"));
  diario = atualizarRascunho(diario, hoje, anotacao("Reflexão de hoje"));
  const descartado = descartarRascunho(diario, ontem);
  assert.equal(descartado.rascunhos[ontem], undefined);
  assert.deepEqual(descartado.registros, diario.registros);
  assert.deepEqual(descartado.rascunhos[hoje], diario.rascunhos[hoje]);
  assert.equal(descartarRascunho(descartado, ontem), descartado);
  assert.deepEqual(atualizarRascunho(diario, ontem, diario.registros[ontem]), descartado);
});

test("Datas impossíveis e futuras não viram registros, e fevereiro bissexto funciona", () => {
  const vazio = novoDiario();
  for (const data of ["2026-02-29", "2026-02-30", "2026-13-01", "2026-12-32", "2026-1-01", "texto", "2026-12-21T12:00:00Z"]) {
    assert.equal(atualizarRascunho(vazio, data, anotacao("Meu dia")), vazio);
    assert.equal(guardarRegistro(vazio, data, hoje), vazio);
  }
  const futuro = atualizarRascunho(vazio, "2026-12-22", anotacao("Ainda é futuro"));
  assert.equal(guardarRegistro(futuro, "2026-12-22", hoje), futuro);
  assert.equal(guardarRegistro(futuro, "2026-12-22", "2026-02-30"), futuro);
  const bissexto = atualizarRascunho(vazio, "2024-02-29", anotacao("Dia bissexto"));
  assert.equal(guardarRegistro(bissexto, "2024-02-29", hoje).registros["2024-02-29"].texto, "Dia bissexto");
  const fimAno = atualizarRascunho(vazio, "2026-12-31", anotacao("Encerrando o ano"));
  assert.equal(guardarRegistro(fimAno, "2026-12-31", "2027-01-01").registros["2026-12-31"].texto, "Encerrando o ano");
});

test("Rejeita tipos, humores e tamanhos inválidos, sem salvar apenas espaços", () => {
  const vazio = novoDiario();
  for (const registro of [null, [], "texto", {}, { texto: 1, humor: null }, { texto: "Texto", humor: "invalido" }, { texto: "Texto" }, anotacao("a".repeat(LIMITE_DIARIO + 1))]) {
    assert.equal(atualizarRascunho(vazio, hoje, registro), vazio);
  }
  const branco = atualizarRascunho(vazio, hoje, anotacao(" \n\t "));
  assert.equal(guardarRegistro(branco, hoje, hoje), branco);
  const limite = atualizarRascunho(vazio, hoje, anotacao("a".repeat(LIMITE_DIARIO)));
  assert.equal(guardarRegistro(limite, hoje, hoje).registros[hoje].texto.length, LIMITE_DIARIO);
  const entrada = anotacao("Texto independente");
  const rascunho = atualizarRascunho(vazio, hoje, entrada);
  entrada.texto = "Alteração externa";
  assert.equal(rascunho.rascunhos[hoje].texto, "Texto independente");
});

test("Dados ausentes iniciam vazios; dados corrompidos são preservados", () => comArmazenamento((valores) => {
  assert.deepEqual(carregarDiario(), novoDiario());
  const invalidos = [
    "{invalid", "null", "[]", "{}",
    JSON.stringify({ ...novoDiario(), versao: 2 }),
    JSON.stringify({ ...novoDiario(), registros: [] }),
    JSON.stringify({ ...novoDiario(), rascunhos: null }),
    JSON.stringify({ ...novoDiario(), registros: { "2026-02-30": anotacao("Data impossível") } }),
    JSON.stringify({ ...novoDiario(), registros: { [hoje]: anotacao(" ") } }),
    JSON.stringify({ ...novoDiario(), rascunhos: { [hoje]: anotacao("Texto", "invalido") } }),
    JSON.stringify({ ...novoDiario(), rascunhos: { [hoje]: anotacao("a".repeat(LIMITE_DIARIO + 1)) } }),
  ];
  for (const corrompido of invalidos) {
    valores.set(CHAVE_DIARIO, corrompido);
    assert.equal(carregarDiario(), null);
    assert.equal(valores.get(CHAVE_DIARIO), corrompido);
  }
  const anterior = valores.get(CHAVE_DIARIO);
  assert.equal(salvarDiario({ ...novoDiario(), registros: { [hoje]: anotacao(10) } }), false);
  assert.equal(valores.get(CHAVE_DIARIO), anterior);
}));

test("Falhas de acesso ou gravação não substituem o diário existente", () => comArmazenamento((valores) => {
  const diario = atualizarRascunho(novoDiario(), hoje, anotacao("Quero guardar esta reflexão"));
  salvarDiario(diario);
  const anterior = valores.get(CHAVE_DIARIO);
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true, value: {
      getItem: (chave) => valores.get(chave) ?? null,
      setItem: () => { throw new Error("Sem espaço"); },
    }
  });
  assert.equal(salvarDiario(novoDiario()), false);
  assert.equal(valores.get(CHAVE_DIARIO), anterior);
  assert.deepEqual(carregarDiario(), diario);
  Object.defineProperty(globalThis, "localStorage", { configurable: true, get() { throw new Error("Bloqueado"); } });
  assert.equal(carregarDiario(), null);
  assert.equal(salvarDiario(diario), false);
}));
