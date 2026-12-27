const test = require('node:test'), assert = require('node:assert');
const T = require('../kit/tato.js');
const N = 1000;

test('no ar o objeto não empurra; encostou, a força cresce', () => {
  assert.equal(T.forca('pena', 59), 0);
  assert.ok(T.forca('pena', 65) > 0 && T.forca('pena', 70) > T.forca('pena', 65));
});
test('o mesmo aperto aparece 10 vezes menos no motor da mão dura', () => {
  const sobe = m => T.corrente(m, 100) - T.corrente(m, 0);
  assert.ok(Math.abs(sobe('leve') / sobe('dura') - 10) < 1e-9);
});
test('quem decide recebe só mão, corrente e limite, nunca o objeto', () => {
  assert.equal(T.sentiu.length, 3);
  assert.equal(T.sentiu('leve', T.MAOS.leve.base + 11, 10), true);
  assert.equal(T.sentiu('leve', T.MAOS.leve.base + 9, 10), false);
});
test('a mesma semente repete a mesma tentativa', () => {
  const op = { mao: 'leve', objeto: 'pena', limite: 10, semente: 7 };
  assert.deepEqual(T.fechar(op), T.fechar(op));
});
test('limite 10: a mão leve para na pena sem dobrar, 1.000 de 1.000', () => {
  assert.equal(T.placar('leve', 'pena', 10, N).sentiu, N);
});
test('limite 3: a mão leve para no ar, 1.000 de 1.000', () => {
  assert.equal(T.placar('leve', 'pena', 3, N).noAr, N);
});
test('limite 30: a mão leve dobra a pena, 1.000 de 1.000', () => {
  assert.equal(T.placar('leve', 'pena', 30, N).estragou, N);
});
test('nenhum limite de 1 a 60 faz a mão dura acertar a pena em 2 de cada 10', () => {
  let melhor = 0;
  for (let l = 1; l <= 60; l++) melhor = Math.max(melhor, T.placar('dura', 'pena', l, N).sentiu);
  assert.ok(melhor < 200, 'melhor: ' + melhor);
});
test('com o limite 35, a mão dura sente a porca sempre e salva o copo em mais de 900 de 1.000', () => {
  assert.equal(T.placar('dura', 'porca', 35, N).sentiu, N);
  assert.ok(T.placar('dura', 'copo', 35, N).sentiu > 900);
});
test('o limite escolhido pelo programa salva a pena em pelo menos 990 de 1.000 com a mão leve', () => {
  let ok = 0;
  for (let s = 1; s <= N; s++) if (T.fechar({ mao: 'leve', objeto: 'pena', limite: T.ensaiar('leve', s), semente: s }).fim === 'sentiu') ok++;
  assert.ok(ok >= 990, 'deu ' + ok);
});
test('os três idiomas têm as mesmas chaves', () => {
  const X = require('../kit/textos.js'), k = o => Object.keys(o).sort();
  assert.deepEqual(k(X.en), k(X.pt)); assert.deepEqual(k(X.es), k(X.pt));
});
