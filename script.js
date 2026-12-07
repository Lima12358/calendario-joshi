(() => {
  "use strict";

  const START_DAY = 8;
  const END_DAY = 31;
  const MUSIC_VIDEO_ID = "aAkMkVFwAoo";
  const TEST_MODE = window.CALENDAR_TEST_MODE === true;

  const $ = (id) => document.getElementById(id);
  const giftScene = $("giftScene");
  const bookScene = $("bookScene");
  const giftBox = $("giftBox");
  const giftHint = $("giftHint");
  const doorLayer = $("doorLayer");
  const giftModal = $("giftModal");
  const giftTitle = $("giftTitle");
  const giftBody = $("giftBody");
  const musicStatus = $("musicStatus");

  let giftClicks = 0;
  let bookIsOpen = false;
  let activeGiftDay = null;
  const doorClicks = new Map();
  const openedDoors = new Set();

  // Distribución fija irregular: se evita una cuadrícula y se reservan
  // áreas visuales para el árbol, la estrella y la frase principal.
  const doorPositions = [
    [8,17,-4],[22,12,3],[38,22,-2],[10,39,2],[27,34,-3],[40,49,4],
    [7,65,3],[24,57,-2],[39,75,2],[17,82,-4],[33,9,2],[43,32,-3],
    [56,18,3],[73,12,-2],[88,25,4],[61,38,-3],[81,43,2],[94,57,-4],
    [58,65,2],[75,76,-3],[91,82,3],[64,87,-2],[82,58,4],[94,12,-3]
  ];

  function todayInArgentina() {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Argentina/Buenos_Aires",
      year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map(p => [p.type, p.value]));
    return { year: Number(values.year), month: Number(values.month), day: Number(values.day) };
  }

  function isDateAvailable(day) {
    if (TEST_MODE) return true;
    const now = todayInArgentina();
    if (now.year > 2026 || (now.year === 2026 && now.month > 12)) return true;
    if (now.year < 2026 || (now.year === 2026 && now.month < 12)) return false;
    return day <= now.day;
  }

  function createSparkles(container, amount = 34) {
    for (let i = 0; i < amount; i++) {
      const sparkle = document.createElement("i");
      sparkle.className = "sparkle";
      sparkle.style.left = `${Math.random() * 100}%`;
      sparkle.style.top = `${Math.random() * 100}%`;
      sparkle.style.setProperty("--duration", `${2.2 + Math.random() * 4.5}s`);
      sparkle.style.setProperty("--delay", `${Math.random() * 5}s`);
      container.appendChild(sparkle);
    }
  }

  function createTreeLights() {
    const tree = document.querySelector(".light-tree");
    if (!tree) return;
    // Una espiral continua de luces pequeñas, con densidad suficiente
    // para que el árbol se lea como una estructura y no como puntos sueltos.
    const count = 185;
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const y = 4 + t * 90;
      const halfWidth = 7 + t * 43;
      const angle = t * Math.PI * 10.5;
      const x = 50 + Math.sin(angle) * halfWidth;
      const light = document.createElement("i");
      light.className = "tree-light";
      light.style.left = `${x}%`;
      light.style.top = `${y}%`;
      light.style.setProperty("--twinkle", `${1.3 + Math.random() * 2.8}s`);
      light.style.setProperty("--delay", `${Math.random() * 3}s`);
      tree.appendChild(light);
    }
  }

  function makeDoor(day, index) {
    const [x, y, tilt] = doorPositions[index];
    const door = document.createElement("button");
    door.type = "button";
    door.className = `door${day === 24 || day === 31 ? " special" : ""}`;
    door.textContent = String(day);
    door.dataset.day = String(day);
    door.style.left = `${x}%`;
    door.style.top = `${y}%`;
    door.style.setProperty("--tilt", `${tilt}deg`);
    door.setAttribute("aria-label", `Compartimento del día ${day}`);
    if (!isDateAvailable(day)) {
      door.classList.add("locked");
      door.title = "Esta fecha todavía está bloqueada";
    } else {
      door.title = `Tocar tres veces para abrir el día ${day}`;
    }
    door.addEventListener("click", () => handleDoorClick(day, door));
    return door;
  }

  function buildDoors() {
    doorLayer.innerHTML = "";
    for (let day = START_DAY; day <= END_DAY; day++) {
      doorLayer.appendChild(makeDoor(day, day - START_DAY));
    }
    const hint = document.createElement("div");
    hint.className = "door-hint";
    hint.textContent = "TOCÁ CADA VENTANITA TRES VECES PARA DESCUBRIR SU REGALO";
    doorLayer.appendChild(hint);
  }

  function handleGiftBoxClick() {
    if (bookIsOpen) return;
    giftClicks++;
    giftBox.classList.remove("shake-one", "shake-two", "shake-three", "third");
    void giftBox.offsetWidth;
    if (giftClicks === 1) {
      giftBox.classList.add("shake-one");
      giftHint.textContent = "Algo se mueve dentro…";
    } else if (giftClicks === 2) {
      giftBox.classList.add("shake-two");
      giftHint.textContent = "Parece que quiere salir…";
    } else if (giftClicks === 3) {
      giftBox.classList.add("shake-three", "third");
      giftHint.textContent = "Un último toque…";
    } else {
      giftBox.classList.add("opened");
      giftHint.textContent = " ";
      startMusicFromGesture();
      window.setTimeout(() => {
        giftScene.hidden = true;
        bookScene.hidden = false;
        bookIsOpen = true;
        buildDoors();
        createTreeLights();
        bookScene.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 850);
    }
  }

  function spawnFragments(door) {
    const rect = door.getBoundingClientRect();
    const layerRect = doorLayer.getBoundingClientRect();
    const centerX = rect.left - layerRect.left + rect.width / 2;
    const centerY = rect.top - layerRect.top + rect.height / 2;
    for (let i = 0; i < 7; i++) {
      const piece = document.createElement("span");
      piece.className = "door-fragment";
      piece.style.left = `${centerX}px`;
      piece.style.top = `${centerY}px`;
      piece.style.setProperty("--dx", `${(Math.random() - .5) * 95}px`);
      piece.style.setProperty("--dy", `${-20 - Math.random() * 75}px`);
      piece.style.setProperty("--rot", `${Math.random() * 240 - 120}deg`);
      doorLayer.appendChild(piece);
      window.setTimeout(() => piece.remove(), 850);
    }
  }

  function handleDoorClick(day, door) {
    if (!isDateAvailable(day)) {
      door.animate(
        [{ transform: `rotate(${doorPositions[day - START_DAY][2]}deg)` },
         { transform: `translateY(2px) scale(.94)` },
         { transform: `rotate(${doorPositions[day - START_DAY][2]}deg)` }],
        { duration: 280 }
      );
      return;
    }
    if (openedDoors.has(day)) {
      showGift(day);
      return;
    }

    const count = (doorClicks.get(day) || 0) + 1;
    doorClicks.set(day, count);
    door.classList.remove("stage-one", "stage-two", "stage-three");
    void door.offsetWidth;

    if (count === 1) {
      door.classList.add("stage-one");
      sparkleAtDoor(door, 7);
    } else if (count === 2) {
      door.classList.add("stage-two");
      sparkleAtDoor(door, 12);
    } else {
      door.classList.add("stage-three");
      spawnFragments(door);
      sparkleAtDoor(door, 18);
      openedDoors.add(day);
      window.setTimeout(() => {
        door.classList.add("opened");
        door.classList.remove("stage-three");
        door.setAttribute("aria-label", `Día ${day}, regalo abierto. Tocar para volver a verlo`);
        showGift(day);
      }, 580);
    }
  }

  function sparkleAtDoor(door, amount) {
    const rect = door.getBoundingClientRect();
    const field = $("sparkleField");
    for (let i = 0; i < amount; i++) {
      const s = document.createElement("i");
      s.className = "sparkle";
      s.style.left = `${rect.left + Math.random() * rect.width}px`;
      s.style.top = `${rect.top + Math.random() * rect.height}px`;
      s.style.setProperty("--duration", `${.7 + Math.random() * 1.2}s`);
      field.appendChild(s);
      window.setTimeout(() => s.remove(), 1900);
    }
  }

  function showGift(day) {
    const data = (window.GIFTS && window.GIFTS[day]) || {
      title: `December ${day}`,
      content: "<p>Este regalo todavía no tiene contenido.</p>"
    };
    activeGiftDay = day;
    giftTitle.textContent = data.title || `December ${day}`;
    // El contenido es editable por el propietario en regalos.js.
    // Se permite HTML para incrustar imágenes, audio, video y enlaces.
    giftBody.innerHTML = data.content || "";
    giftModal.hidden = false;
    $("closeGift").focus();
    document.body.classList.add("modal-open");
  }

  function closeGift() {
    giftModal.hidden = true;
    document.body.classList.remove("modal-open");
    activeGiftDay = null;
  }

  // YouTube IFrame API: el primer inicio ocurre como consecuencia del
  // cuarto toque del usuario. Algunos navegadores pueden exigir activar
  // el sonido manualmente; los controles permanecen disponibles.
  let ytPlayer = null;
  let ytReady = false;
  let musicStarted = false;
  let isMuted = false;
  let currentVolume = 55;

  function loadYouTubeApi() {
    if (window.YT && window.YT.Player) {
      createYouTubePlayer();
      return;
    }
    if (document.querySelector('script[data-youtube-api="true"]')) return;
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.dataset.youtubeApi = "true";
    document.head.appendChild(tag);
    window.onYouTubeIframeAPIReady = createYouTubePlayer;
  }

  function createYouTubePlayer() {
    if (ytPlayer || !window.YT || !window.YT.Player) return;
    ytPlayer = new YT.Player("youtubePlayer", {
      height: "200",
      width: "200",
      videoId: MUSIC_VIDEO_ID,
      playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: MUSIC_VIDEO_ID, playsinline: 1, rel: 0 },
      events: {
        onReady: (event) => {
          ytReady = true;
          event.target.setVolume(currentVolume);
          if (musicStatus) musicStatus.textContent = "Música lista";
        },
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.PLAYING) {
            musicStarted = true;
            $("musicPlay").textContent = "Ⅱ";
            if (musicStatus) musicStatus.textContent = "Reproduciendo";
          } else if (event.data === YT.PlayerState.PAUSED) {
            $("musicPlay").textContent = "▶";
            if (musicStatus) musicStatus.textContent = "En pausa";
          } else if (event.data === YT.PlayerState.ENDED) {
            event.target.seekTo(0, true);
            event.target.playVideo();
          }
        }
      }
    });
  }

  function startMusicFromGesture() {
    loadYouTubeApi();
    const tryPlay = () => {
      if (ytReady && ytPlayer) {
        try {
          ytPlayer.setVolume(currentVolume);
          if (isMuted) ytPlayer.mute(); else ytPlayer.unMute();
          ytPlayer.playVideo();
          musicStarted = true;
          if (musicStatus) musicStatus.textContent = "Intentando reproducir";
        } catch (error) {
          if (musicStatus) musicStatus.textContent = "Tocá reproducir";
        }
      } else {
        window.setTimeout(tryPlay, 450);
      }
    };
    tryPlay();
  }

  $("musicPlay").addEventListener("click", () => {
    if (!ytReady || !ytPlayer) {
      startMusicFromGesture();
      return;
    }
    const state = ytPlayer.getPlayerState();
    if (state === YT.PlayerState.PLAYING) ytPlayer.pauseVideo();
    else ytPlayer.playVideo();
  });

  $("musicMute").addEventListener("click", () => {
    isMuted = !isMuted;
    if (ytReady && ytPlayer) {
      if (isMuted) ytPlayer.mute(); else ytPlayer.unMute();
    }
    $("musicMute").textContent = isMuted ? "×" : "♫";
    $("musicMute").setAttribute("aria-label", isMuted ? "Activar sonido" : "Silenciar música");
  });

  $("musicVolume").addEventListener("input", (event) => {
    currentVolume = Number(event.target.value);
    if (ytReady && ytPlayer) ytPlayer.setVolume(currentVolume);
  });

  // Al abandonar o recargar, se detiene el reproductor. Al entrar de nuevo,
  // la experiencia comienza desde la caja y el estado de las puertas se reinicia.
  window.addEventListener("pagehide", () => {
    try { if (ytReady && ytPlayer) ytPlayer.stopVideo(); } catch (_) {}
  });

  giftBox.addEventListener("click", handleGiftBoxClick);
  $("closeGift").addEventListener("click", closeGift);
  giftModal.addEventListener("click", (event) => {
    if (event.target && event.target.dataset.close === "true") closeGift();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !giftModal.hidden) closeGift();
  });

  createSparkles($("sparkleField"), 46);
  loadYouTubeApi();
})();
