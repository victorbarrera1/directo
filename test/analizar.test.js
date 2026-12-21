import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analizar, contarPedidos, normalizar, vagas } from '../src/analizar.js';

test('un pedido de una línea sale vago', () => {
  const r = analizar('hazme una app');
  assert.equal(r.nivel, 'vago');
  assert.ok(r.puntaje < 50);
});

test('un pedido completo sale directo y sin faltantes', () => {
  const r = analizar(
    'Quiero una página web para mis clientes, para que reserven hora. Campos: nombre, teléfono y fecha. ' +
      'Corre en el navegador con HTML. Está listo cuando reservo y aparece en la lista. No instales nada. Primero muéstrame el plan.',
  );
  assert.equal(r.nivel, 'directo');
  assert.deepEqual(
    r.faltantes.map((x) => x.id),
    [],
  );
  assert.equal(r.puntaje, 100);
});

test('las palabras vagas restan puntos y se informan', () => {
  const limpio = analizar('una página web para mi negocio');
  const conVagas = analizar('una página web bonita y moderna para mi negocio');
  assert.deepEqual(conVagas.vagas, ['bonita', 'moderna']);
  assert.ok(conVagas.puntaje < limpio.puntaje);
});

test('no confunde palabras que contienen una palabra vaga', () => {
  assert.deepEqual(vagas('el algoritmo del todopoderoso'), []);
});

test('las tildes y mayúsculas no cambian el resultado', () => {
  assert.equal(normalizar('PÁGINA   Web'), ' pagina web ');
  assert.equal(analizar('Página web para MIS clientes').puntaje, analizar('pagina web para mis clientes').puntaje);
});

test('avisa cuando se piden demasiadas funciones juntas', () => {
  assert.ok(contarPedidos('una app con login, con pagos, con chat y también con mapa') >= 4);
  assert.equal(analizar('una app con login, con pagos, con chat y también con mapa').demasiado, true);
  assert.equal(analizar('una página con un formulario').demasiado, false);
});

test('reconoce límites escritos de varias formas', () => {
  for (const frase of ['no borres nada', 'sin librerías', 'no guardes el token', 'solo usa HTML']) {
    const r = analizar(frase);
    assert.ok(
      r.cumplidas.some((x) => x.id === 'limites'),
      frase,
    );
  }
});

test('el puntaje siempre queda entre 0 y 100', () => {
  for (const t of ['', 'algo bonito lindo moderno mejor etc genial', 'x'.repeat(500)]) {
    const { puntaje } = analizar(t);
    assert.ok(puntaje >= 0 && puntaje <= 100);
  }
});
