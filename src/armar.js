// Arma el pedido final a partir de lo que la persona escribió y respondió.

export const CIERRE_PLAN =
  'Antes de escribir código, muéstrame en 3 a 5 líneas tu plan y espera mi OK. Cuando termines, dime cómo lo probaste.';

/**
 * @param {string} original  lo que la persona escribió primero
 * @param {Record<string,string>} respuestas  id de revisión -> respuesta
 * @param {Array<{id:string, etiqueta:string|null}>} revisiones
 */
export function limpiarInicio(texto) {
  const base = String(texto).trim().replace(/\s+/g, ' ');
  const sinVerbo = base.replace(
    /^(por favor,?\s*)?(hazme|haz|házme|creame|créame|crea|crear|quiero|necesito|me puedes hacer|puedes hacer|hacer)\s+/i,
    '',
  );
  return sinVerbo || base;
}

export function quitarPalabras(texto, palabras) {
  let salida = texto;
  for (const p of palabras) {
    salida = salida.replace(new RegExp(`(^|\\s)${p}(?=[\\s,.;:!?]|$)`, 'giu'), '');
  }
  return salida.replace(/\s+/g, ' ').replace(/\s+([,.;:])/g, '$1').trim();
}

export function armarPedido(original, respuestas, revisiones, { vagas = [] } = {}) {
  const lineas = [];
  let base = limpiarInicio(original);
  if ((respuestas.concreto || '').trim() && vagas.length) base = quitarPalabras(base, vagas) || base;
  if (respuestas.que) {
    lineas.push(`Quiero: ${respuestas.que}`);
    lineas.push(`(Idea original: ${base})`);
  } else {
    lineas.push(`Quiero: ${base}`);
  }
  for (const r of revisiones) {
    if (!r.etiqueta || r.id === 'que') continue;
    const valor = (respuestas[r.id] || '').trim();
    if (valor) lineas.push(`${r.etiqueta}: ${valor}`);
  }
  if ((respuestas.concreto || '').trim()) lineas.push(`En concreto: ${respuestas.concreto.trim()}`);
  lineas.push('');
  lineas.push(CIERRE_PLAN);
  return lineas.join('\n');
}
