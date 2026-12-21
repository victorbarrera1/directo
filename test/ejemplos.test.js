import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analizar } from '../src/analizar.js';
import { EJEMPLOS } from '../src/ejemplos.js';

test('hay al menos 10 ejemplos con todos sus campos', () => {
  assert.ok(EJEMPLOS.length >= 10);
  for (const e of EJEMPLOS) {
    for (const campo of ['titulo', 'antes', 'despues', 'leccion']) assert.ok(e[campo], `${e.titulo}: ${campo}`);
  }
});

for (const e of EJEMPLOS) {
  test(`ejemplo "${e.titulo}": el antes es vago y el después es directo`, () => {
    assert.equal(analizar(e.antes).nivel, 'vago', e.antes);
    assert.equal(analizar(e.despues).nivel, 'directo', e.despues);
  });
}
