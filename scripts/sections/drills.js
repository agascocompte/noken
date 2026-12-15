// Sección Ejercicios: preguntas fijas resueltas, con la respuesta oculta.
"use strict";

(() => {
  const { $, $$, esc, ruby, rubyEsc } = N5;
  let tema = "all";

  function report() {
    const total = $("#dList").childElementCount;
    const seen = $$("#dList .open").length;
    $("#drillStatus").innerHTML = `<span>${seen} de ${total} respuestas visibles</span>
      <progress value="${seen}" max="${total}" aria-label="Respuestas visibles"></progress>`;
  }

  function render() {
    let n = 0;
    let html = "";
    for (const d of N5.data.drills) {
      if (tema !== "all" && d.tema !== tema) continue;
      html += `<div class="exercise">
        <span class="drill-num">${String(++n).padStart(2, "0")}</span><span class="etag">${esc(d.tema)}</span>
        <p class="eq jp">${ruby(d.pregunta)}</p>
        <button class="toggle" aria-expanded="false" type="button">Ver respuesta</button>
        <div class="ans"><div class="a jp">${rubyEsc(d.respuesta)}</div>${d.jp ? `<p lang="ja">${rubyEsc(d.jp)}</p>` : ""}<div class="why">${ruby(d.explicacion)}</div></div>
      </div>`;
    }
    $("#dList").innerHTML = html;
    report();
  }

  N5.registerSection({
    id: "ejercicios", titulo: "Ejercicios",
    onRoute({params}) {
      if(N5.level!=="n4")return;
      const n=Number(params.get("leccion"));
      const button=$("#dTags button[data-tema='L"+n+"']");
      if(button)button.click();
    },
    init() {
      const temas = [...new Set(N5.data.drills.map(d => d.tema))];
      $("#dTags").innerHTML = `<button data-tema="all" class="on">Todos</button>` +
        temas.map(t => `<button data-tema="${esc(t)}">${esc(t)}</button>`).join("");
      $("#dTags").addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        tema = b.dataset.tema;
        $$("#dTags button").forEach(x => x.classList.toggle("on", x === b));
        render();
      });
      $("#dList").addEventListener("click", e => {
        const b = e.target.closest(".toggle"); if (!b) return;
        const ex = b.closest(".exercise");
        b.setAttribute("aria-expanded", ex.classList.toggle("open"));
        report();
        b.textContent = ex.classList.contains("open") ? "Ocultar respuesta" : "Ver respuesta";
      });
      render();
    }
  });
})();
