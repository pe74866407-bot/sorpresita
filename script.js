(() => {
  "use strict";

  /*
    VIDEOBLOG: puedes dejar esta URL vacía y subir videos/nuestro-dia.mp4.
    Si el archivo pesa demasiado para GitHub, súbelo a YouTube como "No listado"
    y pega aquí el enlace completo del video.
  */
  const VLOG_YOUTUBE_URL = "";

  const entryScreen = document.getElementById("entryScreen");
  const openMemory = document.getElementById("openMemory");
  const entryInstruction = document.getElementById("entryInstruction");
  let entryIsOpening = false;

  // El corazón se hunde al tocarlo, completa el aro y después revela la página.
  openMemory?.addEventListener("click", () => {
    if (entryIsOpening) return;
    entryIsOpening = true;
    openMemory.classList.add("is-loading");
    openMemory.setAttribute("aria-busy", "true");
    openMemory.setAttribute("aria-label", "Preparando tu recuerdo");
    if (entryInstruction) entryInstruction.textContent = "PREPARANDO ESTE PEQUEÑO RECUERDO…";

    window.setTimeout(() => {
      entryScreen?.classList.add("is-hidden");
      document.body.classList.add("memory-open");
      window.setTimeout(() => entryScreen?.remove(), 850);
    }, 1450);
  });

  // Photo frames: if the file exists, reveal it; otherwise keep the elegant placeholder.
  document.querySelectorAll("[data-photo]").forEach((img) => {
    const frame = img.closest("[data-photo-frame]") || img.closest(".memory-image") || img.closest(".hero-photo-card");
    const reveal = () => frame?.classList.add("has-photo");
    const keepPlaceholder = () => frame?.classList.remove("has-photo");
    if (img.complete && img.naturalWidth > 0) reveal();
    img.addEventListener("load", reveal);
    img.addEventListener("error", keepPlaceholder);
  });

  // Videoblog: muestra automáticamente el MP4 local o un video de YouTube.
  const vlogVideo = document.getElementById("vlogVideo");
  const vlogEmbed = document.getElementById("vlogEmbed");
  const vlogPlaceholder = document.getElementById("vlogPlaceholder");

  const showVlogPlayer = (player) => {
    if (vlogPlaceholder) vlogPlaceholder.hidden = true;
    if (player) player.hidden = false;
  };

  const getYouTubeId = (rawUrl) => {
    try {
      const url = new URL(rawUrl);
      if (url.hostname === "youtu.be") return url.pathname.slice(1).split("/")[0];
      if (["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"].includes(url.hostname)) {
        if (url.pathname === "/watch") return url.searchParams.get("v");
        const parts = url.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live"].includes(parts[0])) return parts[1] || null;
      }
    } catch (error) {
      console.warn("Comprueba el enlace de YouTube del videoblog.", error);
    }
    return null;
  };

  if (VLOG_YOUTUBE_URL.trim() && vlogEmbed) {
    const videoId = getYouTubeId(VLOG_YOUTUBE_URL.trim());
    if (videoId) {
      vlogEmbed.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`;
      showVlogPlayer(vlogEmbed);
    }
  } else if (vlogVideo) {
    vlogVideo.addEventListener("loadedmetadata", () => showVlogPlayer(vlogVideo), { once: true });
    vlogVideo.addEventListener("error", () => {
      // Si el MP4 aún no existe, se conserva el mensaje de "en preparación".
      vlogVideo.hidden = true;
    });
    vlogVideo.load();
  }

  // La galería es una cuadrícula estática: las seis fotos se ven sin flechas.

  // Small date-plan choice. It stays local; it doesn't send anything to a server.
  const planResponse = document.getElementById("planResponse");
  document.querySelectorAll(".plan-option").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".plan-option").forEach((item) => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");
      const choice = button.dataset.plan || "Un plan bonito";
      if (planResponse) planResponse.textContent = `QUEDA ANOTADO: ${choice.toUpperCase()} ♡`;
    });
  });

  // Scroll reveal for selected sections.
  const revealTargets = document.querySelectorAll(".moments, .music-section, .letter-section, .first-plan, .closing-section, .vlog-section");
  if ("IntersectionObserver" in window) {
    revealTargets.forEach((element) => element.classList.add("reveal"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealTargets.forEach((element) => observer.observe(element));
  }

  // Reading progress line.
  const pageProgress = document.getElementById("pageProgress");
  const updatePageProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const percent = max <= 0 ? 0 : (window.scrollY / max) * 100;
    if (pageProgress) pageProgress.style.width = `${percent}%`;
  };
  window.addEventListener("scroll", updatePageProgress, { passive: true });
  window.addEventListener("resize", updatePageProgress);
  updatePageProgress();

  document.getElementById("backToTop")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // =========================================
  // CARTA INTERACTIVA: ABRIR Y CERRAR SOBRE
  // =========================================

  const letterModal = document.getElementById("letterModal");
  const openLetterButton = document.getElementById("openLetter");
  const closeLetterButton = document.getElementById("closeLetter");

  let letterScrollPosition = 0;
  let previousLetterFocus = null;
  let savedBodyStyles = null;

  // Abrir la carta
  function openInteractiveLetter() {
    if (!letterModal || letterModal.classList.contains("is-open")) return;

    previousLetterFocus = document.activeElement;
    letterScrollPosition = window.scrollY;

    // Guardar los estilos originales para restaurarlos al cerrar.
    savedBodyStyles = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow
    };

    // Congelar la página exactamente en su posición actual.
    document.body.style.position = "fixed";
    document.body.style.top = `-${letterScrollPosition}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    letterModal.classList.add("is-open");
    letterModal.setAttribute("aria-hidden", "false");

    requestAnimationFrame(() => {
      closeLetterButton?.focus({ preventScroll: true });
    });
  }

  // Cerrar la carta y recuperar la posición original.
  function closeInteractiveLetter() {
    if (!letterModal || !letterModal.classList.contains("is-open")) return;

    letterModal.classList.remove("is-open");
    letterModal.setAttribute("aria-hidden", "true");

    // Restaurar los estilos anteriores del body.
    if (savedBodyStyles) {
      Object.entries(savedBodyStyles).forEach(([property, value]) => {
        document.body.style[property] = value;
      });
    }

    // Evitar que el desplazamiento de regreso sea animado.
    const oldScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    window.scrollTo(0, letterScrollPosition);

    document.documentElement.style.scrollBehavior = oldScrollBehavior;

    // Devolver el foco al botón del sobre.
    if (previousLetterFocus) {
      previousLetterFocus.focus({ preventScroll: true });
    }
  }

  // Tocar el sobre.
  openLetterButton?.addEventListener("click", openInteractiveLetter);

  // Botón de cerrar.
  closeLetterButton?.addEventListener("click", closeInteractiveLetter);

  // Tocar fuera de la hoja cierra la carta.
  letterModal?.addEventListener("click", (event) => {
    if (
      event.target === letterModal ||
      event.target.hasAttribute("data-close-letter")
    ) {
      closeInteractiveLetter();
    }
  });

  // También se puede cerrar con ESC.
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      letterModal?.classList.contains("is-open")
    ) {
      closeInteractiveLetter();
    }
  });

})();
