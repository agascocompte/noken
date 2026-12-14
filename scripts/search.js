// Búsqueda global: un solo campo que consulta vocabulario, verbos, kanji y
// gramática, agrupa los resultados y navega a la sección correspondiente.
// Atajo: «/» enfoca; Esc cierra; Enter abre el primer resultado.
"use strict";

(() => {
  const { $, esc, moraMatch, normQuery, relevancia, rankea, lectura, aHiragana, sinFurigana } = N5;
  const LIMIT = 5;
  // Suelo: aparece en el texto de la explicación pero no en el patrón ni como palabra.
  const COINCIDENCIA_DEBIL = 10;

  function buscar(qRaw) {
    const q = normQuery(qRaw);
    if (!q) return null;
    const tope = lista => lista.slice(0, LIMIT);
    const qJa = aHiragana(q.replace(/\s+/g, ""));  // «と おもいます» → «とおもいます»

    const gramatica = [];
    for (const L of N5.data.grammar) {
      for (let i = 0; i < L.puntos.length; i++) {
        const p = L.puntos[i];
        let pts = Math.max(relevancia(qJa, [sinFurigana(p.patron)], ""), relevancia(q, [], p.explicacion));
        if (!pts) {   // último recurso: buscar en el texto corrido de la explicación
          const texto = p.patron + " " + p.explicacion;
          const plano = sinFurigana(texto), kana = aHiragana(lectura(texto));
          if (plano.toLowerCase().includes(q) || plano.includes(qRaw.trim()) ||
              kana.includes(qJa) || moraMatch(kana, qJa)) pts = COINCIDENCIA_DEBIL;
        }
        if (pts) gramatica.push({ pts, item: { leccion: L.leccion, idx: i, p } });
      }
    }
    return {
      vocab:  tope(rankea(N5.data.vocab, q, w => [w.kana, w.kanji], w => w.es)),
      verbos: tope(rankea(N5.data.verbs, q, v => [v.kana, v.kanji, v.masu, v.te, v.ta, v.nai], v => v.es)),
      adjetivos: tope(rankea(N5.data.adjectives, q, w => [w.kana, w.kanji], w => w.es)),
      kanji:  tope(rankea(N5.data.kanji, q, k => [k.kanji, k.on, k.kun], k => k.significado)),
      gramatica: tope(gramatica.sort((a, b) => b.pts - a.pts).map(x => x.item))
    };
  }

  // Primera frase de la explicación: el patrón por sí solo (「V てあげます」) no
  // dice qué significa, así que en los resultados va acompañado de su glosa.
  const glosa = s => {
    const t = sinFurigana(s).split(/(?<=\.)\s+/)[0].replace(/\s+$/, "");
    return t.length > 68 ? t.slice(0, 67).trimEnd() + "…" : t;
  };

  function pintar(r, q) {
    const box = $("#gResults");
    if (!r) { box.classList.remove("open"); box.innerHTML = ""; return; }
    const qs = encodeURIComponent(q.trim());
    const grupos = [];
    if (r.vocab.length) grupos.push(`<div class="ggroup">Vocabulario</div>` + r.vocab.map(w =>
      `<button class="gitem" data-go="#/vocabulario?q=${qs}&item=${encodeURIComponent(N5.selId.vocab(w))}"><span class="gja">${esc(w.kana)}${w.kanji ? " " + esc(w.kanji) : ""}</span><span class="ges">${esc(w.es)} · ${N5.fuenteDe(w)?.nombre || "L" + w.leccion}</span></button>`).join(""));
    if (r.verbos.length) grupos.push(`<div class="ggroup">Verbos</div>` + r.verbos.map(v =>
      `<button class="gitem" data-go="#/verbos?q=${qs}&item=${encodeURIComponent(N5.selId.verbo(v))}"><span class="gja">${esc(v.kana)}${v.kanji ? " " + esc(v.kanji) : ""}</span><span class="ges">${esc(v.es)}</span></button>`).join(""));
    if (r.adjetivos.length) grupos.push(`<div class="ggroup">Adjetivos</div>` + r.adjetivos.map(w => `<button class="gitem" data-go="#/adjetivos?q=${qs}&item=${encodeURIComponent(N5.selId.adjetivo(w))}"><span class="gja">${esc(w.kana)} ${esc(w.kanji)}</span><span class="ges">${esc(w.es)}</span></button>`).join(""));
    if (r.kanji.length) grupos.push(`<div class="ggroup">Kanji</div>` + r.kanji.map(k =>
      `<button class="gitem" data-go="#/kanji?q=${qs}&item=${encodeURIComponent(N5.selId.kanji(k))}"><span class="gja">${k.kanji}</span><span class="ges">${esc(k.significado)}</span></button>`).join(""));
    if (r.gramatica.length) grupos.push(`<div class="ggroup">Gramática</div>` + r.gramatica.map(g =>
      `<button class="gitem" data-go="#/gramatica/l${g.leccion}?p=${g.idx}"><span class="gja">${esc(sinFurigana(g.p.patron))}</span><span class="ges">${esc(glosa(g.p.explicacion))} · 第${g.leccion}課</span></button>`).join(""));
    box.innerHTML = grupos.length ? grupos.join("") : `<div class="gnone">Sin resultados para «${esc(q)}»</div>`;
    box.classList.add("open");
  }

  function cerrar() { $("#gResults").classList.remove("open"); }

  N5.initSearch = () => {
    const input = $("#gSearch");
    let t;
    const results = $("#gResults");
    function refresh() {
      clearTimeout(t);
      pintar(buscar(input.value), input.value);
    }
    results.addEventListener("keydown", e => {
      const buttons = [...results.querySelectorAll("button")];
      if (e.key === "Escape") { cerrar(); input.focus(); }
      if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
      e.preventDefault();
      const next = buttons.indexOf(e.target) + (e.key === "ArrowDown" ? 1 : -1);
      (buttons[next] || input).focus();
    });
    input.addEventListener("input", () => {
      clearTimeout(t);
      cerrar();
      t = setTimeout(refresh, 120);
    });
    input.addEventListener("keydown", e => {
      if (e.isComposing) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        refresh();
        const items = results.querySelectorAll("button");
        items[e.key === "ArrowDown" ? 0 : items.length - 1]?.focus();
      }
      if (e.key === "Escape") { clearTimeout(t); input.value = ""; cerrar(); input.blur(); }
      if (e.key === "Enter") {
        refresh();
        const first = $("#gResults .gitem");
        if (first) { first.click(); input.blur(); }
      }
    });
    $("#gResults").addEventListener("click", e => {
      const b = e.target.closest(".gitem"); if (!b) return;
      N5.go(b.dataset.go); cerrar(); input.value = "";
    });
    document.addEventListener("focusin", e => {
      if (!e.target.closest(".gsearch")) { clearTimeout(t); cerrar(); }
    });
    document.addEventListener("click", e => {
      if (!e.target.closest(".gsearch")) { clearTimeout(t); cerrar(); }
    });
    // atajo «/»: enfoca la búsqueda desde cualquier sitio (salvo si ya escribes en un campo)
    document.addEventListener("keydown", e => {
      if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        e.preventDefault(); input.focus(); input.select();
      }
    });
  };
})();
