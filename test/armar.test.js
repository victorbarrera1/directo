import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analizar, REVISIONES } from '../src/analizar.js';
import { armarPedido, CIERRE_PLAN, limpiarInicio, quitarPalabras } from '../src/armar.js';

test('quita el verbo del comienzo', () => {
  assert.equal(limpiarInicio('hazme una página'), 'una página');
  assert.equal(limpiarInicio('Por favor, crea un bot'), 'un bot');
  assert.equal(limpiarInicio('una calculadora'), 'una calculadora');
});

test('quita palabras vagas sin romper el resto', () => {
  assert.equal(quitarPalabras('una app bonita, rápida', ['bonita']), 'una app, rápida');
});

test('arma un pedido con cada respuesta en su línea y el cierre del plan', () => {
  const pedido = armarPedido(
    'hazme una app de gastos bonita',
    {
      para: 'yo, para saber cuánto gasto',
      datos: 'monto y fecha',
      listo: 'agrego 3 gastos y siguen ahí al recargar',
      limites: '',
      concreto: 'letra grande',
    },
    REVISIONES,
    { vagas: ['bonita'] },
  );
  const lineas = pedido.split('\n');
  assert.equal(lineas[0], 'Quiero: una app de gastos');
  assert.ok(lineas.includes('Para: yo, para saber cuánto gasto'));
  assert.ok(lineas.includes('Datos: monto y fecha'));
  assert.ok(!pedido.includes('No hagas:'), 'las respuestas vacías no aparecen');
  assert.ok(lineas.includes('En concreto: letra grande'));
  assert.equal(lineas.at(-1), CIERRE_PLAN);
});

test('el pedido armado con respuestas completas sale directo', () => {
  const pedido = armarPedido(
    'hazme un juego',
    {
      que: 'un juego de adivinar el número del 1 al 100',
      para: 'mi hijo, para practicar',
      datos: 'número secreto e intentos',
      donde: 'en el navegador, un solo archivo HTML',
      listo: 'puedo ganar y volver a jugar',
      limites: 'sin sonidos',
    },
    REVISIONES,
  );
  assert.equal(analizar(pedido).nivel, 'directo');
  assert.ok(pedido.includes('(Idea original: un juego)'));
});
