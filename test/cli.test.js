import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BIN = fileURLToPath(new URL('../bin/directo.js', import.meta.url));

function correr(args, entrada = '') {
  const r = spawnSync(process.execPath, [BIN, ...args], {
    input: entrada,
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1' },
  });
  return { codigo: r.status, salida: r.stdout + r.stderr };
}

test('sin argumentos muestra la ayuda y sale con error', () => {
  const r = correr([]);
  assert.equal(r.codigo, 1);
  assert.match(r.salida, /Uso:/);
});

test('--ayuda sale bien y --version muestra la versión', () => {
  assert.equal(correr(['--ayuda']).codigo, 0);
  assert.match(correr(['--version']).salida, /^\d+\.\d+\.\d+/);
});

test('revisar muestra claridad y faltantes', () => {
  const r = correr(['revisar', 'hazme una app bonita']);
  assert.equal(r.codigo, 0);
  assert.match(r.salida, /Claridad: .* \d+\/100/);
  assert.match(r.salida, /✗ Cuándo está listo/);
  assert.match(r.salida, /"bonita"/);
});

test('revisar --json entrega datos para otras herramientas', () => {
  const r = correr(['revisar', '--json', 'hazme una app']);
  const datos = JSON.parse(r.salida);
  assert.equal(datos.nivel, 'vago');
  assert.ok(datos.faltantes.includes('listo'));
});

test('el modo guiado pregunta lo que falta y guarda el pedido', () => {
  const carpeta = mkdtempSync(join(tmpdir(), 'directo-'));
  const archivo = join(carpeta, 'pedido.md');
  const respuestas = [
    'yo, para saber cuánto gasto',
    'monto, categoría y fecha',
    'en el navegador, un solo archivo HTML',
    'agrego 3 gastos, recargo y siguen ahí',
    'no instales nada',
    'letra grande',
  ].join('\n');
  const r = correr(['hazme una app de gastos bonita', '--guardar', archivo], respuestas);
  assert.equal(r.codigo, 0);
  assert.match(r.salida, /claridad \d+ → 100\/100/);
  const guardado = readFileSync(archivo, 'utf8');
  assert.match(guardado, /^Quiero: una app de gastos$/m);
  assert.match(guardado, /^Dónde corre: en el navegador/m);
});

test('ejemplos lista todos y muestra uno', () => {
  assert.match(correr(['ejemplos']).salida, /10\. /);
  assert.match(correr(['ejemplos', '2']).salida, /Por qué:/);
  assert.equal(correr(['ejemplos', '99']).codigo, 1);
});
