/* =========================================================
   THE JOSHI TIMES — LÓGICA DE INTERACCIÓN
   Caja de cuatro toques, puertas de tres toques, regalos y música.
   ========================================================= */

(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const giftScene = $("#gift-scene");
  const bookScene = $("#book-scene");
  const giftBox = $("#gift-box");
  const giftHint = $("#gift-hint");
  const progressDots = [...document.querySelectorAll(".progress-dot")];
  const modal = $("#gift-modal");
  const modalTitle = $("#inner-gift-title");
  const modalDay = $("#gift-day-label");
  const modalBody = $("#gift-content-body");
  const closeGiftButton = $("#close-gift");
  const toast = $("#toast");
  const musicStatus = $("#music-status");
  const musicToggle = $("#music-toggle");
  const musicMute = $("#music-mute");

  let giftClicks = 0;
  let youtubePlayer = null;
  let youtubeReady = false;
  let musicHasStarted = false;
  let lastFocusedElement = null;
  const doorStates = new Map();

  const today = new Date();
  const localYear = today.getFullYear();
  const localMonth = today.getMonth() + 1;
  const localDay = today.getDate();

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function isDayAvailable(day) {
    if (CALENDAR_CONFIG.testMode) return true;
    if (localYear > CALENDAR_CONFIG.year) return true;
    if (localYear < CALENDAR_CONFIG.year) return false;
    if (localMonth > 12) return true;
    if (localMonth < 12) return false;
    return day <= localDay;
  }

  function setGiftProgress(count) {
    progressDots.forEach((dot, index) => dot.classList.toggle("is-active", index < count));
  }

  function replayClass(element, className) {
    element.classList.remove(className);
    // Forzar reflow para que la misma animación pueda reproducirse en cada toque.
    void element.offsetWidth;
    element.classList.add(className);
    window.setTimeout(() => element.classList.remove(className), 850);
  }

  function startMusicFromGesture() {
    if (!youtubePlayer || !youtubeReady) {
      musicStatus.textContent = "Preparando la música…";
      return;
    }
    try {
      youtubePlayer.playVideo();
      musicHasStarted = true;
      musicStatus.textContent = "Reproduciendo la canción navideña.";
      musicToggle.textContent = "Pausar";
    } catch (error) {
      musicStatus.textContent = "Tocá reproducir en el reproductor para iniciar la música.";
    }
  }

  function openGiftBox() {
    if (giftClicks >= 4) return;
    giftClicks += 1;
    setGiftProgress(giftClicks);

    if (giftClicks === 1) {
      replayClass(giftBox, "shake-one");
      giftHint.textContent = "La caja se mueve…";
    } else if (giftClicks === 2) {
      replayClass(giftBox, "shake-two");
      giftHint.textContent = "Parece que hay algo dentro…";
    } else if (giftClicks === 3) {
      replayClass(giftBox, "shake-three");
      giftHint.textContent = "La cinta está empezando a soltarse…";
    } else if (giftClicks === 4) {
      giftHint.textContent = "¡El regalo se está abriendo!";
      startMusicFromGesture();
      giftBox.classList.add("is-opening");
      giftBox.setAttribute("aria-label", "Regalo abierto");
      window.setTimeout(() => {
        giftScene.hidden = true;
        bookScene.hidden = false;
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (musicHasStarted) startMusicFromGesture();
      }, 1050);
    }
  }

  giftBox.addEventListener("click", openGiftBox);

  function createSparkles(container, amount = 7) {
    const rect = container.getBoundingClientRect();
    for (let i = 0; i < amount; i += 1) {
      const spark = document.createElement("span");
      spark.className = "door-spark";
      spark.style.left = `${15 + Math.random() * 70}%`;
      spark.style.top = `${15 + Math.random() * 70}%`;
      spark.style.setProperty("--spark-x", `${(Math.random() - .5) * 75}px`);
      spark.style.setProperty("--spark-y", `${(Math.random() - .5) * 75}px`);
      container.appendChild(spark);
      window.setTimeout(() => spark.remove(), 900);
    }
  }

  function addTearFragments(door) {
    ["a", "b", "c", "d"].forEach((part) => {
      const fragment = document.createElement("span");
      fragment.className = `door-fragment door-fragment--${part}`;
      door.appendChild(fragment);
    });
  }

  function renderDoor(layout) {
    const door = document.createElement("button");
    door.type = "button";
    door.className = "door";
    door.dataset.day = String(layout.day);
    door.style.left = `${layout.x}%`;
    door.style.top = `${layout.y}%`;
    door.style.setProperty("--door-w", `${layout.w}%`);
    door.style.setProperty("--door-h", `${layout.h}%`);
    door.style.setProperty("--door-rotation", `${layout.rotate || 0}deg`);
    door.setAttribute("aria-label", `Día ${layout.day}`);
    door.innerHTML = `<span class="door-number">${layout.day}</span><span class="door-crack"></span>`;

    if (layout.special || CALENDAR_CONFIG.specialDays.includes(layout.day)) {
      door.classList.add("special");
      door.setAttribute("aria-label", `Día especial ${layout.day}`);
    }

    if (!isDayAvailable(layout.day)) {
      door.classList.add("is-locked");
      door.setAttribute("aria-label", `Día ${layout.day}, todavía cerrado`);
      door.title = "Este día todavía no está disponible";
    }

    door.addEventListener("click", () => handleDoorClick(door, layout.day));
    return door;
  }

  function buildDoors() {
    const left = $("#doors-left");
    const right = $("#doors-right");
    left.replaceChildren();
    right.replaceChildren();

    DOOR_LAYOUT.forEach((layout) => {
      const door = renderDoor(layout);
      (layout.page === "left" ? left : right).appendChild(door);
      doorStates.set(layout.day, { clicks: 0, opened: false });
    });
  }

  function handleDoorClick(door, day) {
    if (!isDayAvailable(day)) {
      showToast("Todavía no llegó ese día. 🎄");
      return;
    }

    const state = doorStates.get(day);
    if (!state || state.opened) return;

    state.clicks += 1;
    replayClass(door, "is-tearing");
    createSparkles(door, state.clicks === 1 ? 4 : state.clicks === 2 ? 7 : 12);

    if (state.clicks === 1) {
      showToast("La ventanita se mueve…");
      return;
    }

    if (state.clicks === 2) {
      door.classList.add("tearing-2");
      showToast("El papel está empezando a rasgarse…");
      return;
    }

    if (state.clicks >= 3) {
      state.opened = true;
      door.classList.add("is-open");
      addTearFragments(door);
      window.setTimeout(() => {
        openDayGift(day);
        door.setAttribute("aria-label", `Día ${day}, regalo abierto`);
      }, 420);
    }
  }

  function safeExternalUrl(url) {
    try {
      const parsed = new URL(url, window.location.href);
      return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : null;
    } catch {
      return null;
    }
  }

  function renderGiftContent(gift) {
    modalBody.replaceChildren();

    if (!gift) {
      modalBody.textContent = "Este regalo todavía no tiene contenido. Podés agregarlo en regalos.js.";
      return;
    }

    if (gift.type === "text") {
      const paragraph = document.createElement("p");
      paragraph.textContent = gift.content || "";
      modalBody.appendChild(paragraph);
      return;
    }

    if (gift.type === "image") {
      const image = document.createElement("img");
      image.src = gift.src;
      image.alt = gift.alt || "Fotografía del regalo";
      image.loading = "lazy";
      modalBody.appendChild(image);
      if (gift.caption) {
        const caption = document.createElement("p");
        caption.textContent = gift.caption;
        modalBody.appendChild(caption);
      }
      return;
    }

    if (gift.type === "video") {
      const video = document.createElement("video");
      video.src = gift.src;
      video.controls = true;
      video.playsInline = true;
      modalBody.appendChild(video);
      return;
    }

    if (gift.type === "link") {
      const linkUrl = safeExternalUrl(gift.url);
      if (!linkUrl) {
        modalBody.textContent = "El enlace de este regalo no es válido.";
        return;
      }
      const paragraph = document.createElement("p");
      paragraph.textContent = gift.content || "Hay un enlace preparado para este día.";
      const link = document.createElement("a");
      link.href = linkUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = gift.label || "Abrir regalo";
      paragraph.append(" ", link);
      modalBody.appendChild(paragraph);
      return;
    }

    modalBody.textContent = "Tipo de regalo no reconocido. Revisá regalos.js.";
  }

  function openDayGift(day) {
    const gift = REGALOS[day];
    lastFocusedElement = document.activeElement;
    modalDay.textContent = `A LITTLE GIFT · DAY ${day}`;
    modalTitle.textContent = gift?.title || `Día ${day}`;
    renderGiftContent(gift);
    modal.classList.add("is-visible");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeGiftButton.focus();
  }

  function closeDayGift() {
    modal.classList.remove("is-visible");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  closeGiftButton.addEventListener("click", closeDayGift);
  $(".gift-modal-backdrop").addEventListener("click", closeDayGift);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-visible")) closeDayGift();
  });

  // YouTube IFrame Player API: la reproducción se intenta iniciar desde el clic del usuario.
  function loadYouTubeApi() {
    if (window.YT && window.YT.Player) {
      createYouTubePlayer();
      return;
    }
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScript = document.getElementsByTagName("script")[0];
    firstScript.parentNode.insertBefore(tag, firstScript);
    window.onYouTubeIframeAPIReady = createYouTubePlayer;
  }

  function createYouTubePlayer() {
    if (youtubePlayer || !window.YT || !window.YT.Player) return;
    youtubePlayer = new YT.Player("youtube-player", {
      width: "200",
      height: "112",
      videoId: CALENDAR_CONFIG.youtubeVideoId,
      playerVars: {
        autoplay: 0,
        controls: 1,
        playsinline: 1,
        rel: 0,
        modestbranding: 1,
        loop: CALENDAR_CONFIG.youtubeLoop ? 1 : 0,
        playlist: CALENDAR_CONFIG.youtubeLoop ? CALENDAR_CONFIG.youtubeVideoId : undefined
      },
      events: {
        onReady: () => {
          youtubeReady = true;
          musicStatus.textContent = "Lista para reproducirse.";
        },
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.PLAYING) {
            musicHasStarted = true;
            musicToggle.textContent = "Pausar";
            musicStatus.textContent = "Reproduciendo la canción navideña.";
          } else if (event.data === YT.PlayerState.PAUSED) {
            musicToggle.textContent = "Reanudar";
            musicStatus.textContent = "Música pausada.";
          } else if (event.data === YT.PlayerState.ENDED && CALENDAR_CONFIG.youtubeLoop) {
            youtubePlayer.playVideo();
          }
        },
        onError: () => {
          musicStatus.textContent = "YouTube no pudo cargar la canción. Revisá la conexión o el enlace.";
        }
      }
    });
  }

  musicToggle.addEventListener("click", () => {
    if (!youtubePlayer || !youtubeReady) {
      musicStatus.textContent = "El reproductor todavía se está preparando.";
      return;
    }
    const state = youtubePlayer.getPlayerState();
    if (state === YT.PlayerState.PLAYING) {
      youtubePlayer.pauseVideo();
    } else {
      youtubePlayer.playVideo();
    }
  });

  musicMute.addEventListener("click", () => {
    if (!youtubePlayer || !youtubeReady) return;
    if (youtubePlayer.isMuted()) {
      youtubePlayer.unMute();
      musicMute.textContent = "Silenciar";
    } else {
      youtubePlayer.mute();
      musicMute.textContent = "Activar sonido";
    }
  });

  // No se guarda el estado de las puertas: al recargar, todas vuelven a cerrarse.
  buildDoors();
  loadYouTubeApi();

  // Si el usuario abandona la página, detener la reproducción cuando el navegador lo permita.
  window.addEventListener("pagehide", () => {
    try { if (youtubePlayer && youtubeReady) youtubePlayer.stopVideo(); } catch (_) {}
  });
})();
