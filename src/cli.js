import { writeFileSync } from 'node:fs';
import { analizar, REVISIONES } from './analizar.js';
import { armarPedido } from './armar.js';
import { EJEMPLOS } from './ejemplos.js';
import { c, escribir, preguntar } from './terminal.js';

export const VERSION = '0.0.0';

const AYUDA = `directo: convierte un pedido vago en uno que un agente de código entiende a la primera.

Uso:
  directo "hazme una app de gastos"     revisa el pedido y te pregunta lo que falta
  directo revisar "..."                 solo revisa, sin preguntas
  directo ejemplos                      lista ejemplos de antes y después
  directo ejemplos 3                    muestra el ejemplo 3 completo

Opciones:
  -g, --guardar ARCHIVO   guarda el pedido final en un archivo (por ejemplo pedido.md)
  --json                  con revisar: muestra el resultado en JSON
  -h, --ayuda             muestra esta ayuda
  -v, --version           muestra la versión

Sirve con Claude Code, Codex, OpenCode o cualquier chatbot.`;

function barra(puntaje) {
  const llenos = Math.round(puntaje / 10);
  const color = puntaje >= 80 ? c.verde : puntaje >= 50 ? c.amarillo : c.rojo;
  return color('█'.repeat(llenos)) + c.tenue('░'.repeat(10 - llenos));
}

const NIVEL = {
  directo: 'Directo: un agente lo entiende a la primera.',
  casi: 'Casi: le faltan algunos datos importantes.',
  vago: 'Vago: el agente tendría que adivinar casi todo.',
};

export function mostrarRevision(texto, resultado) {
  escribir(`${c.negrita('Pedido:')} ${texto}`);
  escribir(`${c.negrita('Claridad:')} ${barra(resultado.puntaje)} ${resultado.puntaje}/100  ${NIVEL[resultado.nivel]}`);
  escribir('');
  for (const r of resultado.cumplidas) escribir(`  ${c.verde('✓')} ${r.nombre}`);
  for (const r of resultado.faltantes) {
    escribir(`  ${c.rojo('✗')} ${r.nombre}`);
    escribir(c.tenue(`      ${r.explicacion}`));
  }
  if (resultado.vagas.length) {
    escribir('');
    escribir(
      `  ${c.amarillo('!')} Palabras vagas: ${resultado.vagas.map((p) => `"${p}"`).join(', ')}. Cámbialas por algo que se pueda comprobar.`,
    );
  }
  if (resultado.demasiado) {
    escribir(
      `  ${c.amarillo('!')} Pides muchas cosas juntas. Divide en pedidos más chicos y pide una cosa a la vez.`,
    );
  }
}

async function modoGuiado(texto, opciones) {
  const resultado = analizar(texto);
  mostrarRevision(texto, resultado);
  const porPreguntar = resultado.faltantes.filter((r) => r.pregunta);
  const respuestas = {};
  if (porPreguntar.length || resultado.vagas.length) {
    escribir('');
    escribir(c.negrita('Respondamos lo que falta (Enter para saltar una pregunta):'));
    for (const r of porPreguntar) respuestas[r.id] = await preguntar(r.pregunta);
  }
  if (resultado.vagas.length) {
    const lista = resultado.vagas.map((p) => `"${p}"`).join(', ');
    respuestas.concreto = await preguntar(`Dijiste ${lista}. ¿Qué quieres decir en concreto?`);
  }
  const final = armarPedido(texto, respuestas, REVISIONES, { vagas: resultado.vagas });
  const nuevo = analizar(final);
  escribir('');
  escribir(`${c.negrita('Tu pedido directo')} ${c.tenue(`(claridad ${resultado.puntaje} → ${nuevo.puntaje}/100)`)}`);
  escribir(c.tenue('─'.repeat(60)));
  escribir(final);
  escribir(c.tenue('─'.repeat(60)));
  if (opciones.guardar) {
    writeFileSync(opciones.guardar, `${final}\n`, 'utf8');
    escribir(c.verde(`Guardado en ${opciones.guardar}`));
  }
  escribir(c.tenue('Cópialo y pégalo en Claude Code, Codex u OpenCode.'));
  return 0;
}

function mostrarEjemplos(numero) {
  if (!numero) {
    escribir(c.negrita('Ejemplos de antes y después') + c.tenue('  (directo ejemplos N para ver uno)'));
    EJEMPLOS.forEach((e, i) => {
      const antes = analizar(e.antes).puntaje;
      const despues = analizar(e.despues).puntaje;
      escribir(`  ${String(i + 1).padStart(2)}. ${e.titulo.padEnd(22)} "${e.antes}"  ${c.rojo(antes)} → ${c.verde(despues)}`);
    });
    return 0;
  }
  const e = EJEMPLOS[numero - 1];
  if (!e) {
    escribir(c.rojo(`No existe el ejemplo ${numero}. Hay ${EJEMPLOS.length}.`));
    return 1;
  }
  escribir(c.negrita(`${numero}. ${e.titulo}`));
  escribir('');
  escribir(`${c.rojo('Antes')} (${analizar(e.antes).puntaje}/100): ${e.antes}`);
  escribir('');
  escribir(`${c.verde('Después')} (${analizar(e.despues).puntaje}/100): ${e.despues}`);
  escribir('');
  escribir(`${c.amarillo('Por qué:')} ${e.leccion}`);
  return 0;
}

export function leerArgumentos(argv) {
  const opciones = { guardar: null, json: false, resto: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '-g' || a === '--guardar') opciones.guardar = argv[++i];
    else if (a === '--json') opciones.json = true;
    else if (a === '-h' || a === '--ayuda' || a === '--help') opciones.ayuda = true;
    else if (a === '-v' || a === '--version') opciones.version = true;
    else opciones.resto.push(a);
  }
  return opciones;
}

export async function main(argv) {
  const op = leerArgumentos(argv);
  if (op.version) {
    escribir(VERSION);
    return 0;
  }
  const [primero, ...resto] = op.resto;
  if (op.ayuda || !primero) {
    escribir(AYUDA);
    return op.ayuda ? 0 : 1;
  }
  if (primero === 'ejemplos') return mostrarEjemplos(Number.parseInt(resto[0], 10) || 0);
  if (primero === 'revisar') {
    const texto = resto.join(' ').trim();
    if (!texto) {
      escribir(c.rojo('Escribe el pedido entre comillas: directo revisar "hazme una página"'));
      return 1;
    }
    const r = analizar(texto);
    if (op.json) {
      escribir(
        JSON.stringify(
          {
            puntaje: r.puntaje,
            nivel: r.nivel,
            cumplidas: r.cumplidas.map((x) => x.id),
            faltantes: r.faltantes.map((x) => x.id),
            vagas: r.vagas,
            demasiado: r.demasiado,
          },
          null,
          2,
        ),
      );
    } else mostrarRevision(texto, r);
    return 0;
  }
  return modoGuiado(op.resto.join(' '), op);
}
