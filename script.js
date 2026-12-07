const openGift = document.getElementById("openGift");
const giftCover = document.getElementById("giftCover");
const bookWrap = document.getElementById("bookWrap");
const left = document.getElementById("doorsLeft");
const right = document.getElementById("doorsRight");
const dialog = document.getElementById("giftDialog");
const giftContent = document.getElementById("giftContent");
const closeDialog = document.getElementById("closeDialog");

// Posiciones mezcladas: el día 8 aparece primero; 24 y 31 quedan cerca del centro.
const ORDEN = [8,17,21,14,11,27,19,23,29,13,9,18,24,25,10,12,20,16,28,22,15,31,26,30];
const abiertos = {};
const clics = {};

function fechaPermitida(dia) {
  if (CONFIG_CALENDARIO.MODO_PRUEBA) return true;
  const ahora = new Date();
  const hoyLocal = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  const fechaDia = new Date(CONFIG_CALENDARIO.ANIO, 11, dia);
  return hoyLocal >= fechaDia;
}
function crearPuerta(dia) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "door" + ([24,31].includes(dia) ? " special" : "");
  btn.dataset.day = dia;
  btn.innerHTML = `${dia}<span class="click-note">Tocá para abrir</span>`;
  if (!fechaPermitida(dia)) {
    btn.classList.add("locked");
    btn.querySelector(".click-note").textContent = "Todavía no";
    btn.disabled = true;
  }
  btn.addEventListener("click", () => tocarPuerta(dia, btn));
  return btn;
}
ORDEN.forEach((dia, index) => {
  (index < 12 ? left : right).appendChild(crearPuerta(dia));
});
function tocarPuerta(dia, btn) {
  if (abiertos[dia]) { mostrarRegalo(dia); return; }
  clics[dia] = (clics[dia] || 0) + 1;
  btn.classList.add("torn");
  btn.style.transform = `rotate(${clics[dia] % 2 ? -2 : 2}deg) scale(${1 - clics[dia]*0.025})`;
  const nota = btn.querySelector(".click-note");
  if (clics[dia] < 3) {
    nota.textContent = clics[dia] === 1 ? "Una vez más…" : "¡Casi!";
    return;
  }
  abiertos[dia] = true;
  btn.classList.add("torn");
  nota.textContent = "Abierto · volver a ver";
  btn.style.transform = "rotate(-3deg) scale(.96)";
  mostrarRegalo(dia);
}
function mostrarRegalo(dia) {
  const regalo = REGALOS[dia] || {tipo:"texto", titulo:`Día ${dia}`, contenido:"Pronto habrá una sorpresa acá."};
  giftContent.innerHTML = "";
  const h = document.createElement("h2");
  h.textContent = regalo.titulo || `Día ${dia}`;
  giftContent.appendChild(h);
  if (regalo.tipo === "imagen" && regalo.url) {
    const img = document.createElement("img"); img.src = regalo.url; img.alt = regalo.titulo || "Regalo"; giftContent.appendChild(img);
  } else if (regalo.tipo === "video" && regalo.url) {
    const video = document.createElement("video"); video.src = regalo.url; video.controls = true; giftContent.appendChild(video);
  } else {
    const p = document.createElement("p"); p.textContent = regalo.contenido || ""; giftContent.appendChild(p);
  }
  if (regalo.tipo === "enlace" && regalo.url) {
    const a = document.createElement("a"); a.href = regalo.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Abrir sorpresa"; giftContent.appendChild(a);
  }
  if (regalo.tipo === "imagen" || regalo.tipo === "video") {
    if (regalo.contenido) { const p = document.createElement("p"); p.textContent = regalo.contenido; giftContent.appendChild(p); }
  }
  dialog.showModal();
}
openGift.addEventListener("click", () => {
  giftCover.classList.add("opening");
  setTimeout(() => {
    giftCover.classList.add("hidden");
    bookWrap.classList.remove("hidden");
  }, 650);
});
closeDialog.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
