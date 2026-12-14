"use strict";

(() => {
  const { $, esc, data } = N5;
  const key = "n5-lecciones-consultadas";
  const lessons = data.grammar.map(l => l.leccion);
  let history = [];
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) history = saved.filter(n => lessons.includes(n));
  } catch { /* La guía también funciona sin almacenamiento. */ }

  function remember(n) {
    if (!lessons.includes(n)) return;
    history = [...history.filter(id => id !== n), n];
    try { localStorage.setItem(key, JSON.stringify(history)); } catch { /* Solo esta sesión */ }
  }

  function showLessons(current) {
    $("#visited").textContent = history.length + " de " + lessons.length + " consultadas";
    $("#lessons").innerHTML = data.grammar.map(({leccion: n, titulo}) =>
      `<a href="#/gramatica/l${n}" class="${history.includes(n) ? "seen" : ""} ${current === n ? "last" : ""}"
         title="${esc(N5.sinFurigana(titulo))}" aria-label="Lección ${n}. ${esc(titulo)}${history.includes(n) ? ". Consultada" : ""}">${n}</a>`
    ).join("");
    const today = new Date();
    const day = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000;
    const pool = data.kanji.filter(k => k.n5 === "seguro");
    const k = pool[day % pool.length];
    $("#daily").href = "#/kanji?q=" + encodeURIComponent(k.kanji);
    $("#daily").innerHTML = `<span class="eyebrow">Kanji del día ↗</span>
      <span class="character" lang="ja">${esc(k.kanji)}</span>
      <span><strong>${esc(k.significado)}</strong><br><span lang="ja">${esc([k.on,k.kun].filter(Boolean).join(" · "))}</span></span>`;
  }

  N5.registerSection({
    id: "inicio", titulo: "Inicio",
    init() {
      $("#gList").addEventListener("toggle", e => {
        if (!document.activeElement?.matches("#gOpenAll") && e.target.open && e.target.matches("details.lesson-block")) remember(+e.target.id.slice(2));
      }, true);
      const cards = [
        ["vocabulario", "語", "Vocabulario", data.vocab.length.toLocaleString("es-ES") + " palabras"],
        ["gramatica", "文", "Gramática", data.grammar.reduce((a,l) => a+l.puntos.length,0) + " puntos"],
        ["verbos", "動", "Verbos", data.verbs.length + " verbos"],
        ["adjetivos", "形", "Adjetivos", data.adjectives.length + " adjetivos"],
        ["kanji", "漢", "Kanji", data.kanji.length + " caracteres"],
        ["referencia", "参", "Referencia", "Kana, partículas y más"],
        ["ejercicios", "練", "Ejercicios", data.drills.length + " preguntas explicadas"],
        ["test", "試", "Test", "De 5 a 20 preguntas"],
        ["examenes", "験", "Exámenes", "Simulacros y repaso"]
      ];
      for (const [i,[id,k,title,desc]] of cards.entries()) {
        $(i < 6 ? "#quickGrid" : "#practice").insertAdjacentHTML("beforeend", `
          <a class="qcard" href="#/${id}">
            <span class="qk" lang="ja">${k}</span>
            <span><b>${title}</b><small>${desc}</small></span>
          </a>`);
      }
    },
    onRoute() {
      const current = history.at(-1);
      const lesson = data.grammar.find(l => l.leccion === current) || data.grammar[0];
      $("#resume").href = "#/gramatica/l" + lesson.leccion;
      $("#resume").textContent = current ? "Continuar lección" : "Empezar lección";
      $("#resumeTitle").textContent = "Lección " + lesson.leccion + " · " + N5.sinFurigana(lesson.titulo);
      if ($("#lessons")) showLessons(current);
    }
  });
})();
