// Pares de pedidos: cómo lo escribe casi todo el mundo y cómo conviene escribirlo.
// La prueba test/ejemplos.test.js revisa que cada "antes" salga vago y cada
// "despues" salga directo, así los ejemplos no se contradicen con las reglas.

export const EJEMPLOS = [
  {
    titulo: 'Control de gastos',
    antes: 'hazme una app de gastos bonita',
    despues:
      'Quiero una página web de un solo archivo HTML para anotar mis gastos del mes, para mí, para saber en qué se me va la plata. Campos: monto, categoría y fecha; abajo, el total por categoría. Corre en el navegador, sin instalar nada. Está listo cuando puedo agregar 3 gastos, recargar la página y siguen ahí. No uses librerías externas. Primero muéstrame tu plan.',
    leccion: '"Bonita" no le dice nada al agente. Los campos y la prueba de recargar sí.',
  },
  {
    titulo: 'Arreglar un error',
    antes: 'no funciona, arréglalo',
    despues:
      'Quiero arreglar el error del botón "Guardar" de mi formulario de contacto: al hacer clic no pasa nada. Es para los clientes de mi tienda, para que me dejen su correo. Corre en el navegador (index.html y app.js). Debe guardar nombre y correo en la lista de abajo; está listo cuando al presionar Guardar aparece el contacto. No cambies el diseño ni otros archivos. Primero dime qué crees que falla.',
    leccion: 'Di qué esperabas que pasara, qué pasa en cambio y dónde está el problema.',
  },
  {
    titulo: 'Página para un negocio',
    antes: 'haz una página web profesional para mi negocio',
    despues:
      'Quiero una página web de una sola sección para mi peluquería, para que los vecinos vean horarios y precios y me escriban por WhatsApp. Datos: nombre del local, dirección, horario de lunes a sábado, 5 servicios con precio y un botón de WhatsApp. Corre en el navegador, HTML y CSS sin frameworks. Está listo cuando se ve bien en el celular y el botón abre WhatsApp con un mensaje. No agregues login ni formulario. Muéstrame el plan antes.',
    leccion: '"Profesional" es una sensación. Las secciones y el botón de WhatsApp son instrucciones.',
  },
  {
    titulo: 'Ordenar archivos',
    antes: 'ordena mis archivos',
    despues:
      'Quiero un script en Python que ordene la carpeta Descargas, para mí, para encontrar mis archivos rápido. Debe mover cada archivo a una subcarpeta según su tipo: imágenes, PDF, documentos y otros. Corre en la terminal de mi Mac. Está listo cuando lo corro con --prueba y solo muestra lo que movería, sin mover nada. No borres ningún archivo. Primero muéstrame el plan.',
    leccion: 'Cuando algo toca tus archivos, pide un modo de prueba y prohíbe borrar.',
  },
  {
    titulo: 'Planilla de notas',
    antes: 'hazme algo para las notas del curso',
    despues:
      'Quiero una planilla de Excel para los alumnos de mi curso, para calcular su promedio y ver quién aprueba. Columnas: nombre, nota 1, nota 2, nota 3 y promedio; aprueba con 4,0 o más y se marca en verde. Está listo cuando cambio una nota y el promedio se actualiza solo. No uses macros. Primero dime qué fórmulas vas a usar.',
    leccion: '"Algo" obliga al agente a adivinar. Excel, las columnas y la regla de aprobación no.',
  },
  {
    titulo: 'Bot para un grupo',
    antes: 'quiero un bot de discord',
    despues:
      'Quiero un bot de Discord en Python para el servidor de mi equipo, para recordarnos la reunión. Comando !reunion que responde con el día y la hora guardados; !reunion fijar jueves 18:00 los cambia. Está listo cuando pruebo los dos comandos en un canal de prueba. No guardes el token en el código: léelo de una variable de entorno. Antes de programar, muéstrame el plan.',
    leccion: 'Escribe los comandos exactos y cómo debe responder cada uno.',
  },
  {
    titulo: 'Mejorar código',
    antes: 'mejora este código',
    despues:
      'Quiero ordenar el archivo calcular.js para mi equipo, para que sea más fácil de leer: separa la función de 200 líneas en funciones cortas con nombres claros. Corre con Node. Está listo cuando npm test sigue pasando igual que antes. No cambies lo que hace el programa ni agregues dependencias. Primero dime cómo lo vas a dividir.',
    leccion: '"Mejor" puede significar más rápido, más corto o más claro. Elige uno y di cómo comprobarlo.',
  },
  {
    titulo: 'Juego simple',
    antes: 'hazme un juego',
    despues:
      'Quiero un juego de adivinar el número para mi hijo de 8 años, para practicar. El juego piensa un número del 1 al 100 y dice "más alto" o "más bajo"; muestra cuántos intentos llevas. Corre en el navegador, un solo archivo HTML. Está listo cuando puedo ganar y volver a jugar con un botón. Sin sonidos ni anuncios. Muéstrame el plan antes de empezar.',
    leccion: 'Describe una partida de principio a fin: eso son las reglas del juego.',
  },
  {
    titulo: 'Conectar con datos',
    antes: 'conecta mi página a una base de datos',
    despues:
      'Quiero que el formulario de reservas de mi página guarde cada reserva en una base de datos SQLite, para que mis clientes reserven y yo vea la lista. Datos: nombre, teléfono, fecha y hora. Corre con Node en mi computador por ahora. Está listo cuando hago una reserva, reinicio el servidor y la reserva sigue en la lista. No subas nada a internet ni crees cuentas. Primero muéstrame el plan y qué vas a instalar.',
    leccion: 'Pide que te diga qué va a instalar antes de hacerlo.',
  },
  {
    titulo: 'Resumir un archivo',
    antes: 'analiza este excel',
    despues:
      'Quiero un script en Python que lea ventas.xlsx, para mi negocio, para saber qué producto vendo más. Columnas: fecha, producto, cantidad y precio; muestra el total vendido por producto, de mayor a menor. Corre en la terminal. Está listo cuando la suma de la tabla coincide con el total de la hoja. No modifiques el archivo original. Primero dime qué columnas encontraste.',
    leccion: '"Analiza" no dice qué pregunta quieres responder. Escribe la pregunta.',
  },
];
