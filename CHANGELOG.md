# Registro de cambios

Todos los cambios importantes de este proyecto se anotan aquí. El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [versionado semántico](https://semver.org/lang/es/).

## [Sin publicar]

## [0.1.1] - 2026-12-22

### Corregido

- Al cortar la salida (por ejemplo con `| head`) ya no aparece un error EPIPE.

## [0.1.0] - 2026-12-21

### Agregado

- Revisión de pedidos con 7 preguntas que un agente de código se haría, puntaje de claridad de 0 a 100 y explicación de cada faltante.
- Aviso de palabras vagas y de pedidos con demasiadas funciones juntas.
- Modo guiado que pregunta lo que falta y arma el pedido final, listo para copiar o guardar con `--guardar`.
- `directo revisar --json` para usarlo desde otras herramientas.
- 10 ejemplos de antes y después, revisados por las pruebas.

[Sin publicar]: https://github.com/victorbarrera1/directo/compare/v0.1.1...HEAD
[0.1.1]: https://github.com/victorbarrera1/directo/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/victorbarrera1/directo/releases/tag/v0.1.0
