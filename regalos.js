/*
  EDITÁ ESTE ARCHIVO PARA PERSONALIZAR LOS REGALOS.
  Tipos disponibles:
  - texto: escribí el mensaje en "contenido".
  - imagen: pegá el enlace de una imagen en "url".
  - video: pegá el enlace de un video en "url".
  - enlace: pegá una dirección web en "url" y completá "contenido".
  Dejá los días vacíos hasta que decidas qué regalo poner.
*/
const CONFIG_CALENDARIO = {
  ANIO: 2026,
  // Dejalo en true mientras probás. Antes de compartir el enlace, cambialo a false.
  MODO_PRUEBA: true
};

const REGALOS = {
  8:  { tipo: "texto", titulo: "Día 8", contenido: "Acá va tu primer mensajito. Reemplazá este texto por el regalo que quieras." },
  9:  { tipo: "texto", titulo: "Día 9", contenido: "Escribí acá tu sorpresa." },
  10: { tipo: "texto", titulo: "Día 10", contenido: "Escribí acá tu sorpresa." },
  11: { tipo: "texto", titulo: "Día 11", contenido: "Escribí acá tu sorpresa." },
  12: { tipo: "texto", titulo: "Día 12", contenido: "Escribí acá tu sorpresa." },
  13: { tipo: "texto", titulo: "Día 13", contenido: "Escribí acá tu sorpresa." },
  14: { tipo: "texto", titulo: "Día 14", contenido: "Escribí acá tu sorpresa." },
  15: { tipo: "texto", titulo: "Día 15", contenido: "Escribí acá tu sorpresa." },
  16: { tipo: "texto", titulo: "Día 16", contenido: "Escribí acá tu sorpresa." },
  17: { tipo: "texto", titulo: "Día 17", contenido: "Escribí acá tu sorpresa." },
  18: { tipo: "texto", titulo: "Día 18", contenido: "Escribí acá tu sorpresa." },
  19: { tipo: "texto", titulo: "Día 19", contenido: "Escribí acá tu sorpresa." },
  20: { tipo: "texto", titulo: "Día 20", contenido: "Escribí acá tu sorpresa." },
  21: { tipo: "texto", titulo: "Día 21", contenido: "Escribí acá tu sorpresa." },
  22: { tipo: "texto", titulo: "Día 22", contenido: "Escribí acá tu sorpresa." },
  23: { tipo: "texto", titulo: "Día 23", contenido: "Escribí acá tu sorpresa." },
  24: { tipo: "texto", titulo: "Día 24", contenido: "Tu sorpresa especial de Nochebuena va acá." },
  25: { tipo: "texto", titulo: "Día 25", contenido: "Escribí acá tu sorpresa." },
  26: { tipo: "texto", titulo: "Día 26", contenido: "Escribí acá tu sorpresa." },
  27: { tipo: "texto", titulo: "Día 27", contenido: "Escribí acá tu sorpresa." },
  28: { tipo: "texto", titulo: "Día 28", contenido: "Escribí acá tu sorpresa." },
  29: { tipo: "texto", titulo: "Día 29", contenido: "Escribí acá tu sorpresa." },
  30: { tipo: "texto", titulo: "Día 30", contenido: "Escribí acá tu sorpresa." },
  31: { tipo: "texto", titulo: "Día 31", contenido: "Tu sorpresa final va acá." }
};
