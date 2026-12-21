// Revisa un pedido escrito en lenguaje natural y dice qué le falta para que un
// agente de código (Claude Code, Codex, OpenCode) lo entienda a la primera.
// No usa ningún modelo de IA: son reglas simples y explicables.

const quitarTildes = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function normalizar(texto) {
  return ` ${quitarTildes(String(texto).toLowerCase()).replace(/\s+/g, ' ').trim()} `;
}

const contiene = (t, patrones) => patrones.some((p) => (p instanceof RegExp ? p.test(t) : t.includes(p)));

// Palabras que suenan a algo pero no le dicen nada concreto al agente.
export const PALABRAS_VAGAS = [
  'algo',
  'bonito',
  'bonita',
  'lindo',
  'linda',
  'moderno',
  'moderna',
  'mejor',
  'profesional',
  'intuitivo',
  'intuitiva',
  'etc',
  'lo que sea',
  'cualquier cosa',
  'como quieras',
  'lo necesario',
  'cosas',
  'bacan',
  'chevere',
  'genial',
  'increible',
  'perfecto',
  'perfecta',
];

/**
 * Cada revisión responde una pregunta que el agente se haría.
 * `cumple` decide si el pedido ya la responde.
 */
export const REVISIONES = [
  {
    id: 'que',
    nombre: 'Qué quieres que exista',
    peso: 20,
    explicacion:
      'El agente necesita saber qué cosa concreta tiene que existir al final: una página, un script, una planilla, un botón.',
    pregunta: '¿Qué cosa concreta quieres que exista al final? (por ejemplo: "una página con un formulario para anotar gastos")',
    etiqueta: 'Quiero',
    cumple: (t) =>
      contiene(t, [
        /\b(pagina|web|sitio|app|aplicacion|script|programa|bot|planilla|formulario|boton|juego|calculadora|lista|tabla|funcion|api|landing|tienda|blog|portafolio|extension|comando|herramienta|archivo|informe|grafico|dashboard|panel)\b/,
      ]) && t.trim().split(' ').length >= 4,
  },
  {
    id: 'para',
    nombre: 'Para quién y para qué',
    peso: 15,
    explicacion:
      'Saber quién lo va a usar cambia todo: no es lo mismo algo para ti que para tus clientes o para tu abuela.',
    pregunta: '¿Quién lo va a usar y para qué? (por ejemplo: "yo, para saber cuánto gasto al mes")',
    etiqueta: 'Para',
    cumple: (t) =>
      contiene(t, [
        /\bpara (mi|mis|el|la|los|las|un|una|que|saber|poder|ver|llevar|controlar|ayudar|vender|mostrar|compartir|registrar|aprender|ordenar|organizar)\b/,
        /\b(usuario|usuarios|cliente|clientes|alumno|alumnos|estudiante|estudiantes|equipo|familia|negocio|empresa|profesor|paciente|pacientes|vecinos|personas)\b/,
      ]),
  },
  {
    id: 'datos',
    nombre: 'Qué datos entran y salen',
    peso: 15,
    explicacion:
      'Di qué información se escribe, se guarda o se muestra. Sin eso el agente inventa campos que no necesitas.',
    pregunta: '¿Qué datos se escriben o se muestran? (por ejemplo: "monto, categoría y fecha; muestra el total por categoría")',
    etiqueta: 'Datos',
    cumple: (t) =>
      contiene(t, [
        /\b(campo|campos|columna|columnas|nombre|monto|precio|fecha|correo|email|telefono|cantidad|total|categoria|categorias|titulo|descripcion|foto|fotos|stock|direccion|nota|notas|lista de|csv|excel|json|numero|numeros|intentos|puntaje|puntos|comando|comandos|mensaje|mensajes|dia|hora|horario|funcion|funciones)\b/,
        /:\s*\w+\s*,\s*\w+/,
      ]),
  },
  {
    id: 'donde',
    nombre: 'Dónde corre y con qué',
    peso: 15,
    explicacion:
      'Di dónde se usa (navegador, celular, terminal, Excel) y, si te importa, con qué tecnología. Si no sabes, pide "lo más simple posible".',
    pregunta: '¿Dónde se va a usar? (por ejemplo: "en el navegador, un solo archivo HTML sin instalar nada")',
    etiqueta: 'Dónde corre',
    cumple: (t) =>
      contiene(t, [
        /\b(navegador|celular|movil|terminal|consola|escritorio|windows|mac|linux|android|iphone|servidor|excel|google sheets|whatsapp|telegram|discord)\b/,
        /\b(html|css|javascript|js|typescript|python|node|react|vue|astro|next|django|flask|sql|sqlite|supabase|firebase|php|java|kotlin|swift|go|rust)\b/,
        /\b(mas simple posible|sin instalar|un solo archivo)\b/,
      ]),
  },
  {
    id: 'listo',
    nombre: 'Cuándo está listo',
    peso: 20,
    explicacion:
      'Es la parte que más se olvida. Si dices cómo vas a comprobar que funciona, el agente lo prueba antes de decirte "listo".',
    pregunta:
      '¿Cómo sabrás que funciona? (por ejemplo: "puedo agregar 3 gastos, recargar la página y siguen ahí")',
    etiqueta: 'Está listo cuando',
    cumple: (t) =>
      contiene(t, [
        /\b(listo cuando|esta listo|funciona si|funciona cuando|debe poder|debe mostrar|debe guardar|tiene que|se pueda|pueda|al abrir|al recargar|al hacer clic|al presionar|prueba|pruebas|test|tests|verifica|comprueba)\b/,
      ]),
  },
  {
    id: 'limites',
    nombre: 'Qué no hacer',
    peso: 10,
    explicacion:
      'Los límites ahorran sorpresas: "no instales nada", "no toques la carpeta fotos", "sin cuentas ni contraseñas".',
    pregunta: '¿Hay algo que el agente NO deba hacer? (por ejemplo: "no instales librerías, no uses internet")',
    etiqueta: 'No hagas',
    cumple: (t) =>
      contiene(t, [
        /\bno [a-z]+(es|as)\b/,
        /\b(sin [a-z]+|solo (usa|con|en|un|una|el|la)|nada mas|no quiero|nunca)\b/,
      ]),
  },
  {
    id: 'paso',
    nombre: 'Un paso a la vez',
    peso: 5,
    explicacion:
      'Pedir que primero te muestre un plan corto evita que el agente avance mucho en la dirección equivocada.',
    pregunta: null,
    etiqueta: null,
    cumple: (t) => contiene(t, [/\b(plan|primero|antes de|paso a paso|espera mi|pregunta(me)? antes|muestrame)\b/]),
  },
];

/**
 * Cuenta cuántas funciones grandes distintas pide ("y que", "también", "con login"...),
 * para avisar cuando conviene dividir el pedido en varios.
 */
export function contarPedidos(texto) {
  const t = normalizar(texto);
  const extras = t.match(
    /\b(tambien|ademas|y que|con (login|registro|usuarios|pagos|chat|carrito|notificaciones|mapa|panel|ranking|perfiles|comentarios|ia|inteligencia artificial))\b/g,
  );
  return (extras || []).length + 1;
}

export function vagas(texto) {
  const t = normalizar(texto);
  return PALABRAS_VAGAS.filter((p) => new RegExp(`(^|[^a-z])${p}([^a-z]|$)`).test(t));
}

/**
 * Devuelve { puntaje, cumplidas, faltantes, vagas, demasiado, nivel }.
 * puntaje va de 0 a 100.
 */
export function analizar(texto) {
  const t = normalizar(texto);
  const cumplidas = [];
  const faltantes = [];
  for (const r of REVISIONES) (r.cumple(t) ? cumplidas : faltantes).push(r);
  const palabrasVagas = vagas(texto);
  let puntaje = cumplidas.reduce((s, r) => s + r.peso, 0);
  puntaje -= Math.min(15, palabrasVagas.length * 5);
  const demasiado = contarPedidos(texto) >= 4;
  if (demasiado) puntaje -= 10;
  puntaje = Math.max(0, Math.min(100, puntaje));
  const nivel = puntaje >= 80 ? 'directo' : puntaje >= 50 ? 'casi' : 'vago';
  return { puntaje, cumplidas, faltantes, vagas: palabrasVagas, demasiado, nivel };
}
