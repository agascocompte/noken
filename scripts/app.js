// Arranque de la aplicación: tema, furigana, pestañas, secciones y router.
// Debe cargarse el último.
"use strict";

(() => {
  const { $ } = N5;

  function initTema() {
    const saved = localStorage.getItem("n5-theme");
    if (saved) document.documentElement.dataset.theme = saved;
    $("#themeBtn").addEventListener("click", () => {
      const r = document.documentElement;
      const dark = r.dataset.theme ? r.dataset.theme === "dark"
        : matchMedia("(prefers-color-scheme: dark)").matches;
      r.dataset.theme = dark ? "light" : "dark";
      localStorage.setItem("n5-theme", r.dataset.theme);
    });
  }

  function initFurigana() {
    const btn = $("#furiBtn");
    // Apagado tiene que verse a la primera: si no, parece que la guía no trae
    // furigana, cuando lo que pasa es que está oculta (y se recuerda por navegador).
    const apply = on => {
      document.body.classList.toggle("no-furigana", !on);
      btn.classList.toggle("on", on);
      btn.classList.toggle("off", !on);
      btn.textContent = on ? "ふりがな" : "ふりがな オフ";
      btn.title = on ? "Ocultar furigana" : "La furigana está oculta: pulsa para mostrarla";
    };
    let on = localStorage.getItem("n5-furigana") !== "off";
    apply(on);
    btn.addEventListener("click", () => {
      on = !on;
      localStorage.setItem("n5-furigana", on ? "on" : "off");
      apply(on);
    });
  }

  function initTabs() {
    const menu = $("#menuToggle");
    const toggle = open => {
      $("#tabs").classList.toggle("open", open);
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Cerrar navegación" : "Abrir navegación");
    };
    menu.addEventListener("click", () => {
      toggle(!$("#tabs").classList.contains("open"));
      if ($("#tabs").classList.contains("open")) $("#tabs button").focus();
    });
    document.addEventListener("focusin", e => {
      if (!e.target.closest("#tabs, #menuToggle")) toggle(false);
    });
    document.addEventListener("click", e => {
      if (!menu.contains(e.target)) toggle(false);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && $("#tabs").classList.contains("open")) {
        toggle(false);
        menu.focus();
      }
    });
    window.addEventListener("hashchange", () => toggle(false));
    $("#tabs").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      N5.go("#/" + b.dataset.t);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTema();
    initFurigana();
    initTabs();
    // Inicio registra el historial incluso cuando se abre un enlace a gramática.
    N5.sections.get("inicio").init();
    N5.initSearch();
    N5.startRouter();
    N5.initExport();   // después del router: necesita saber qué panel está activo
    N5.initAudio();
    const top = $("#backTop");
    const updateTop = () => { top.hidden = scrollY < 600; };
    addEventListener("scroll", updateTop, { passive: true });
    top.onclick = () => window.scrollTo(0, 0);
    new ResizeObserver(() => {
      document.documentElement.style.setProperty("--header-height", $("header.site").offsetHeight + "px");
    }).observe($("header.site"));
  });
})();
