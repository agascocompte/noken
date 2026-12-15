// Enrutado por hash. Cada sección, lección y búsqueda tiene URL propia:
//   #/vocabulario            #/vocabulario?q=neko&leccion=6
//   #/gramatica/l13          #/gramatica/tema/forma-te
//   #/verbos?q=noru          #/kanji?q=agua
"use strict";

(() => {
  const sections = new Map(); // id → definición

  N5.registerSection = def => sections.set(def.id, def);
  N5.sections = sections;

  function parse() {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, query = ""] = h.split("?");
    const [id = "inicio", ...rest] = path.split("/").filter(Boolean);
    return { id, sub: rest.join("/"), params: new URLSearchParams(query) };
  }

  const ready = new Set(["inicio"]);
  let anterior = null;

  function activate() {
    const route = parse();
    const def = sections.get(route.id) || sections.get("inicio");
    // Avisar a la sección que se abandona: el examen aprovecha para parar el
    // reloj y guardar por dónde iba en vez de perderlo.
    if (anterior && anterior !== def) anterior.onLeave?.();
    anterior = def;
    for (const [id, s] of sections) {
      const el = document.getElementById("p-" + id);
      if (el) el.classList.toggle("active", s === def);
    }
    for (const b of N5.$$("#tabs button")) {
      const current = b.dataset.t === def.id;
      b.classList.toggle("active", current);
      if (current) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    }
    if (!ready.has(def.id)) {
      def.init?.(route);
      ready.add(def.id);
    }
    def.onRoute?.(route);
    N5.afterRoute?.(route, def);
    if (!route.sub || route.sub.startsWith("tema/")) window.scrollTo(0, 0);
    const target = route.params.get("item");
    if (target && def.seleccionable) {
      const match = [...document.querySelectorAll(".panel.active .selbox")]
        .find(box => box.dataset.id === target)?.closest("tr, .kcard");
      if (match) {
        match.scrollIntoView({ block: "center" });
        match.classList.add("found");
        setTimeout(() => match.classList.remove("found"), 2400);
      }
    }
    document.title = (def.id === "inicio" ? "" : def.titulo + " · ") + "Nōken " + N5.level.slice(1) + " — Guía de estudio";
  }

  N5.go = hash => {
    if (location.hash === hash) activate();   // re-navegar a la misma ruta refresca
    else location.hash = hash;
  };

  N5.startRouter = () => {
    addEventListener("hashchange", activate);
    activate();
  };
})();
