# directo

**Convierte un pedido vago en uno que un agente de código entiende a la primera.**

![demo de directo](docs/demo.gif)

Si sabes usar un chatbot, ya sabes pedir cosas. El problema es que un agente de código como **Claude Code**, **Codex** u **OpenCode** no te pregunta lo que le falta: adivina, construye algo que no querías y gastas tiempo y plata corrigiendo.

`directo` revisa tu pedido antes de que lo pegues, te dice qué le falta en español simple, te hace las preguntas que el agente no te va a hacer y arma el pedido final listo para copiar.

```text
Antes:   hazme una app de gastos bonita                       15/100
Después: Quiero: una app de gastos
         Para: yo, para saber cuánto gasto al mes
         Datos: monto, categoría y fecha; total por categoría
         Dónde corre: en el navegador, un solo archivo HTML
         Está listo cuando: agrego 3 gastos, recargo y siguen ahí
         No hagas: no instales librerías                     100/100
```

## Instalar

Necesitas [Node.js](https://nodejs.org) 20 o más nuevo. Si ya instalaste Claude Code, Codex u OpenCode con `npm`, ya lo tienes.

```bash
npx github:victorbarrera1/directo "hazme una página para mi negocio"
```

O instálalo para usarlo siempre:

```bash
npm install -g github:victorbarrera1/directo
directo --ayuda
```

## Uso

```bash
directo "hazme una app de gastos"          # revisa y te pregunta lo que falta
directo revisar "hazme una app de gastos"  # solo revisa, sin preguntas
directo ejemplos                           # 10 ejemplos de antes y después
directo ejemplos 4                         # uno completo, con la explicación
directo "hazme un juego" --guardar pedido.md
```

Puedes saltar cualquier pregunta con Enter. Al final verás tu pedido directo: cópialo y pégalo en el agente.

## Qué revisa

| Revisión | La pregunta que el agente se haría | Ejemplo de respuesta |
|---|---|---|
| Qué quieres que exista | ¿Qué cosa concreta construyo? | una página con un formulario de gastos |
| Para quién y para qué | ¿Quién lo usa? | yo, para saber cuánto gasto al mes |
| Qué datos entran y salen | ¿Qué información guardo o muestro? | monto, categoría y fecha |
| Dónde corre y con qué | ¿Navegador, celular, terminal, Excel? | un solo archivo HTML |
| Cuándo está listo | ¿Cómo sé que funciona? | agrego 3 gastos, recargo y siguen ahí |
| Qué no hacer | ¿Qué no debo tocar? | no instales librerías |
| Un paso a la vez | ¿Muestro un plan antes? | se agrega solo al final del pedido |

También avisa cuando usas **palabras vagas** ("bonita", "profesional", "mejor", "algo") y cuando pides **demasiadas funciones juntas** ("con login, con pagos, con chat y también con mapa"), que conviene pedir de a una.

Todas las reglas están en [`src/analizar.js`](src/analizar.js). No usa inteligencia artificial ni internet: tu pedido no sale de tu computador.

## Para qué sirve el puntaje

No es una nota. Es una forma rápida de ver si te falta algo. Un pedido de 100/100 no garantiza un buen resultado, pero uno de 15/100 casi garantiza que el agente adivine.

## Para quién es

Para quien está empezando con agentes de código y viene de usar chatbots. Si ya escribes pedidos largos y precisos, `directo ejemplos` igual sirve para enseñarle a tu equipo.

## Proyectos hermanos

Forma parte de una serie para aprender a desarrollar con agentes desde cero:

- [arranca](https://github.com/victorbarrera1/arranca): tutorial interactivo de chatbot a agente de código.
- [retoagente](https://github.com/victorbarrera1/retoagente): retos guiados con corrección automática.
- [instructivo](https://github.com/victorbarrera1/instructivo): crea y revisa tu CLAUDE.md y AGENTS.md.
- [quehizo](https://github.com/victorbarrera1/quehizo): mira qué cambió el agente y vuelve atrás sin saber git.

## Contribuir

Lee [CONTRIBUTING.md](CONTRIBUTING.md). Lo más útil: un pedido real donde `directo` se equivocó.

## Licencia

[MIT](LICENSE)
