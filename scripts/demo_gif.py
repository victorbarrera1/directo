"""Genera docs/demo.gif ejecutando comandos reales de directo.

Uso:  pip install pillow && python scripts/demo_gif.py
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from gif import grabar  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent
BIN = ["node", str(RAIZ / "bin" / "directo.js")]

RESPUESTAS = "\n".join(
    [
        "yo, para saber cuánto gasto al mes",
        "monto, categoría y fecha; total por categoría",
        "en el navegador, un solo archivo HTML",
        "agrego 3 gastos, recargo y siguen ahí",
        "no instales librerías",
        "letra grande y colores suaves",
    ]
)

ESCENAS = [
    {
        "cmd": 'directo revisar "hazme una app de gastos bonita"',
        "argv": [*BIN, "revisar", "hazme una app de gastos bonita"],
        "pausa": 4500,
    },
    {
        "cmd": 'directo "hazme una app de gastos bonita"',
        "argv": [*BIN, "hazme una app de gastos bonita"],
        "input": RESPUESTAS,
        "ultimas": 22,
        "pausa": 7000,
    },
    {"cmd": "directo ejemplos", "argv": [*BIN, "ejemplos"], "pausa": 3500},
]

if __name__ == "__main__":
    grabar(ESCENAS, RAIZ / "docs" / "demo.gif", titulo="directo")
