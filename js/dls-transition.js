(function () {
  "use strict";

  const loader = document.getElementById("dlsLoader");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hideLoaderImmediately() {
    if (!loader) return;
    loader.classList.remove("is-active");
    loader.setAttribute("aria-hidden", "true");
  }

  function finishInitialLoad() {
    const delay = reducedMotion ? 120 : 620;
    window.setTimeout(hideLoaderImmediately, delay);
  }

  document.body.classList.add("page-ready");

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", finishInitialLoad, { once: true });
  } else {
    finishInitialLoad();
  }

  document.addEventListener("click", function (event) {
    const link = event.target.closest("a");
    if (!link || event.defaultPrevented) return;

    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target && link.target !== "_self") return;

    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (_) {
      return;
    }

    if (url.origin !== window.location.origin) return;

    const currentUrl = new URL(window.location.href);
    if (url.pathname === currentUrl.pathname && url.search === currentUrl.search && url.hash) return;

    event.preventDefault();

    if (loader) {
      loader.classList.add("is-active");
      loader.setAttribute("aria-hidden", "false");
    }
    document.body.classList.add("page-leaving");

    const delay = reducedMotion ? 120 : 650;
    window.setTimeout(function () {
      window.location.assign(url.href);
    }, delay);
  });

  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      hideLoaderImmediately();
      document.body.classList.remove("page-leaving");
      document.body.classList.add("page-ready");
    }
  });

  window.addEventListener("beforeunload", function () {
    document.body.classList.add("page-leaving");
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const mainMenu = document.getElementById("main-menu");

  function setMenu(open) {
    if (!menuToggle || !mainMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    document.body.classList.toggle("menu-open", open);
    mainMenu.classList.toggle("is-open", open);
  }

  if (menuToggle && mainMenu) {
    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    mainMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".site-header") && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  document.querySelectorAll("main img").forEach(function (image) {
    if (!image.closest(".hero") && !image.hasAttribute("loading")) {
      image.setAttribute("loading", "lazy");
      image.setAttribute("decoding", "async");
    }
  });

  const heroVideo = document.getElementById("dlsHeroVideo");
  const heroSoundToggle = document.getElementById("heroSoundToggle");
  const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = navigator.connection && navigator.connection.saveData;

  function sendYouTubeCommand(command, args) {
    if (!heroVideo || !heroVideo.contentWindow) return;
    heroVideo.contentWindow.postMessage(JSON.stringify({
      event: "command",
      func: command,
      args: args || []
    }), "https://www.youtube.com");
  }

  if (heroVideo && (motionReduced || saveData)) {
    heroVideo.removeAttribute("src");
  }

  if (heroVideo && heroSoundToggle) {
    heroSoundToggle.addEventListener("click", function () {
      const isOn = heroSoundToggle.getAttribute("aria-pressed") === "true";

      if (isOn) {
        sendYouTubeCommand("mute");
        heroSoundToggle.setAttribute("aria-pressed", "false");
        heroSoundToggle.setAttribute("aria-label", "Turn background video sound on");
        heroSoundToggle.querySelector(".sound-icon").innerHTML = "&#128263;";
        heroSoundToggle.querySelector(".sound-label").textContent = "Sound off";
      } else {
        sendYouTubeCommand("unMute");
        sendYouTubeCommand("setVolume", [70]);
        sendYouTubeCommand("playVideo");
        heroSoundToggle.setAttribute("aria-pressed", "true");
        heroSoundToggle.setAttribute("aria-label", "Turn background video sound off");
        heroSoundToggle.querySelector(".sound-icon").innerHTML = "&#128266;";
        heroSoundToggle.querySelector(".sound-label").textContent = "Sound on";
      }
    });

    heroVideo.addEventListener("load", function () {
      sendYouTubeCommand("mute");
      sendYouTubeCommand("playVideo");
    });
  }
})();
