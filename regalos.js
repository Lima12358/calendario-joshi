/*
  CONTENIDO Y CONFIGURACIÓN DEL CALENDARIO
  ----------------------------------------
  Modificá los textos y medios de cada día aquí.
  No hace falta tocar script.js para cambiar el contenido.

  IMPORTANTE:
  - MODO_PRUEBA = true permite abrir todos los días durante las pruebas.
  - Antes de compartir el enlace definitivo, cambiarlo a false.
  - En modo real, se permiten el día actual y todos los anteriores
    desde el 8 hasta el 31 de diciembre de 2026.
*/

const CALENDAR_CONFIG = {
  year: 2026,
  firstDay: 8,
  lastDay: 31,
  testMode: true,

  // Video de YouTube proporcionado por la usuaria.
  youtubeVideoId: "aAkMkVFwAoo",
  youtubeLoop: true,

  // La orientación principal es horizontal. En teléfonos se adapta
  // automáticamente; no se obliga al usuario a girar el dispositivo.
  preferredLayout: "landscape",

  // Las puertas especiales son 24 y 31.
  specialDays: [24, 31]
};

/*
  POSICIONES MANUALES DE LAS 24 CASILLAS
  -------------------------------------
  Cada objeto especifica:
  - day: número del día.
  - x / y: posición en porcentaje dentro de su página.
  - w / h: ancho y alto en porcentaje.
  - rotate: inclinación muy leve.
  - special: borde dorado para 24 y 31.

  Las posiciones son deliberadamente irregulares; no se usa grid.
  En móviles se conservan las mismas coordenadas relativas.
*/
const DOOR_LAYOUT = [
  // Página izquierda: días 8 al 19.
  { day: 8,  page: "left",  x: 5,  y: 12, w: 14, h: 9, rotate: -3 },
  { day: 9,  page: "left",  x: 78, y: 10, w: 13, h: 9, rotate: 2 },
  { day: 10, page: "left",  x: 3,  y: 35, w: 13, h: 9, rotate: 2 },
  { day: 11, page: "left",  x: 82, y: 31, w: 13, h: 9, rotate: -2 },
  { day: 12, page: "left",  x: 8,  y: 70, w: 14, h: 9, rotate: -2 },
  { day: 13, page: "left",  x: 79, y: 76, w: 13, h: 9, rotate: 3 },
  { day: 14, page: "left",  x: 24, y: 20, w: 12, h: 8, rotate: 3 },
  { day: 15, page: "left",  x: 66, y: 20, w: 12, h: 8, rotate: -2 },
  { day: 16, page: "left",  x: 19, y: 84, w: 13, h: 8, rotate: 2 },
  { day: 17, page: "left",  x: 64, y: 87, w: 13, h: 8, rotate: -3 },
  { day: 18, page: "left",  x: 4,  y: 53, w: 12, h: 8, rotate: 3 },
  { day: 19, page: "left",  x: 85, y: 54, w: 12, h: 8, rotate: -2 },

  // Página derecha: días 20 al 31. Los días 24 y 31 son especiales.
  { day: 20, page: "right", x: 6,  y: 17, w: 13, h: 9, rotate: -2 },
  { day: 21, page: "right", x: 80, y: 12, w: 13, h: 9, rotate: 3 },
  { day: 22, page: "right", x: 4,  y: 43, w: 12, h: 8, rotate: 2 },
  { day: 23, page: "right", x: 84, y: 38, w: 12, h: 8, rotate: -3 },
  { day: 24, page: "right", x: 37, y: 42, w: 17, h: 11, rotate: -1, special: true },
  { day: 25, page: "right", x: 19, y: 68, w: 13, h: 9, rotate: 3 },
  { day: 26, page: "right", x: 70, y: 68, w: 13, h: 9, rotate: -2 },
  { day: 27, page: "right", x: 5,  y: 83, w: 12, h: 8, rotate: -2 },
  { day: 28, page: "right", x: 85, y: 82, w: 12, h: 8, rotate: 2 },
  { day: 29, page: "right", x: 30, y: 22, w: 12, h: 8, rotate: 2 },
  { day: 30, page: "right", x: 61, y: 23, w: 12, h: 8, rotate: -2 },
  { day: 31, page: "right", x: 46, y: 57, w: 17, h: 11, rotate: 1, special: true }
];

/*
  CONTENIDO DE EJEMPLO
  --------------------
  Reemplazá estos ejemplos por los regalos reales.
  Tipos admitidos:
  - text: texto normal.
  - image: imagen con ruta o URL.
  - video: video HTML5 mediante URL directa.
  - link: enlace externo.

  Para imágenes propias, subilas a la carpeta assets y escribí:
  src: "assets/mi-foto.jpg"
*/
const REGALOS = {
  8:  { title: "Un pequeño comienzo", type: "text", content: "Acá va el primer regalo. Podés reemplazar este texto por el mensaje que quieras." },
  9:  { title: "Un recuerdo", type: "text", content: "Este espacio está preparado para otro recuerdo especial." },
  10: { title: "Una sorpresa", type: "text", content: "Escribí aquí el contenido del día 10." },
  11: { title: "Para vos", type: "text", content: "Un pequeño mensaje para este día." },
  12: { title: "Un detalle", type: "text", content: "Podés cambiar este contenido cuando quieras." },
  13: { title: "Un momento", type: "text", content: "Aquí puede ir una foto, un mensaje o un enlace." },
  14: { title: "Una memoria", type: "text", content: "Contenido editable del día 14." },
  15: { title: "Un regalo", type: "text", content: "Contenido editable del día 15." },
  16: { title: "Una sorpresa más", type: "text", content: "Contenido editable del día 16." },
  17: { title: "Un instante", type: "text", content: "Contenido editable del día 17." },
  18: { title: "Un pensamiento", type: "text", content: "Contenido editable del día 18." },
  19: { title: "Un detalle especial", type: "text", content: "Contenido editable del día 19." },
  20: { title: "Seguimos", type: "text", content: "Contenido editable del día 20." },
  21: { title: "Un recuerdo bonito", type: "text", content: "Contenido editable del día 21." },
  22: { title: "Para sonreír", type: "text", content: "Contenido editable del día 22." },
  23: { title: "Casi Navidad", type: "text", content: "Contenido editable del día 23." },
  24: { title: "Christmas Eve", type: "text", content: "Este es uno de los días especiales. Reemplazá este texto por el regalo de Nochebuena." },
  25: { title: "Merry Christmas", type: "text", content: "Contenido editable del día 25." },
  26: { title: "Un poquito más", type: "text", content: "Contenido editable del día 26." },
  27: { title: "Un recuerdo más", type: "text", content: "Contenido editable del día 27." },
  28: { title: "Un detalle", type: "text", content: "Contenido editable del día 28." },
  29: { title: "Ya casi", type: "text", content: "Contenido editable del día 29." },
  30: { title: "Últimos días", type: "text", content: "Contenido editable del día 30." },
  31: { title: "The last little gift", type: "text", content: "Este es el segundo día especial. Reemplazá este texto por el regalo final." }
};
