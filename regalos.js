/*
 * THE JOSHI TIMES — CONTENIDO EDITABLE
 * Modificá los regalos de cada fecha en este archivo.
 * No hace falta cambiar estilos.css ni script.js para editar textos o medios.
 *
 * Formatos:
 * { title: "Título", content: "<p>Texto...</p>" }
 * Para imágenes: <img src="URL o nombre-de-archivo.jpg" alt="Descripción">
 * Para audio: <audio controls src="archivo.mp3"></audio>
 * Para video: <video controls src="archivo.mp4"></video>
 * Para enlaces: <a href="https://..." target="_blank" rel="noopener">Abrir enlace</a>
 *
 * Si agregás archivos propios al repositorio, subilos junto a estos archivos
 * en la raíz y escribí su nombre exacto en el atributo src.
 */

window.GIFTS = {
  8:  { title: "A little beginning", content: "<p>Acá empieza nuestro pequeño calendario de Adviento.</p><p>Un detalle por día, preparado con mucho cariño.</p>" },
  9:  { title: "A little note", content: "<p>Escribí acá el mensaje que quieras regalarle para este día.</p>" },
  10: { title: "A memory", content: "<p>Podés contar acá un recuerdo especial y agregar una fotografía.</p>" },
  11: { title: "Something for you", content: "<p>Este espacio está listo para tu sorpresa del día.</p>" },
  12: { title: "A little soundtrack", content: "<p>Podés agregar una canción o un audio especial:</p><div class='media-placeholder'>Reemplazá este recuadro por un reproductor de audio cuando tengas el archivo.</div>" },
  13: { title: "A photograph", content: "<p>Un recuerdo en imágenes.</p><div class='media-placeholder'>Agregá una imagen con una etiqueta &lt;img&gt;.</div>" },
  14: { title: "A tiny surprise", content: "<p>Escribí acá el contenido del regalo.</p>" },
  15: { title: "The little things", content: "<p>Un espacio para esas pequeñas cosas que también merecen quedarse guardadas.</p>" },
  16: { title: "A memory worth keeping", content: "<p>Agregá acá una anécdota, una foto o un enlace.</p>" },
  17: { title: "A special day", content: "<p>Tu sorpresa del día puede ir acá.</p>" },
  18: { title: "A message for you", content: "<p>Escribí acá el mensaje que quieras que encuentre.</p>" },
  19: { title: "One more little thing", content: "<p>Este regalo puede contener texto, imágenes, audio, video o enlaces.</p>" },
  20: { title: "A Christmas detail", content: "<p>Agregá acá tu sorpresa.</p>" },
  21: { title: "A little story", content: "<p>Podés contar una historia o recordar un momento compartido.</p>" },
  22: { title: "A day to remember", content: "<p>Este espacio está reservado para el regalo del día.</p>" },
  23: { title: "Almost Christmas", content: "<p>Una pequeña sorpresa antes de Navidad.</p>" },
  24: { title: "Merry Christmas", content: "<p>¡Feliz Navidad! Que este día esté lleno de cosas bonitas.</p>" },
  25: { title: "A little afterglow", content: "<p>La magia también se queda después de Navidad.</p>" },
  26: { title: "A new memory", content: "<p>Agregá acá una foto, un texto o cualquier detalle.</p>" },
  27: { title: "A little reminder", content: "<p>Un recordatorio bonito para este día.</p>" },
  28: { title: "Something to smile about", content: "<p>Tu sorpresa del día va acá.</p>" },
  29: { title: "A page just for you", content: "<p>Escribí acá lo que quieras que encuentre.</p>" },
  30: { title: "One more day", content: "<p>Ya casi llegamos al final de este pequeño recorrido.</p>" },
  31: { title: "The last page", content: "<p>El último regalo del calendario. Gracias por llegar hasta acá.</p>" }
};

/* true = durante las pruebas se pueden abrir todos los días.
   Antes de compartir el calendario, cambiá true por false. */
window.CALENDAR_TEST_MODE = true;
