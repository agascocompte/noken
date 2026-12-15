// Autoevaluación: test aleatorios generados desde los datos existentes.
// Sin progreso, sin almacenamiento: eliges tipos y nº de preguntas, respondes,
// ves tu nota y las falladas. Nada más.
//
// Se puede preguntar solo de lo que tengas marcado (la misma selección que
// exporta a CSV) y elegir la dirección.
//
// Los distractores salen del MISMO sitio que la pregunta. Si estás repasando
// solo los verbos del grupo III y las otras opciones son de otros grupos, se
// descartan de un vistazo sin saberte nada. Solo cuando lo marcado no da para
// tres opciones distintas se completa con el temario entero.
"use strict";

(() => {
  const { $, esc, rubyEsc, shuffle, sample } = N5;

  // ---- generadores ----
  // origen = de dónde sale la pregunta y, a ser posible, también los distractores.
  // todo = temario completo, solo como relleno si el origen se queda corto.
  function distractores(origen, todo, n, valor, correcta) {
    const vistos = new Set([correcta]);
    const saca = lista => {
      const out = [];
      for (const x of shuffle(lista)) {
        const v = valor(x);
        if (!v || vistos.has(v)) continue;
        vistos.add(v); out.push(v);
        if (out.length === n) break;
      }
      return out;
    };
    const d = saca(origen);
    return d.length === n ? d : d.concat(saca(todo)).slice(0, n);
  }


  function qVocab(origen, todo, dir) {
    const V = origen.filter(w => !w.kana.includes("〜"));
    if (!V.length) return null;
    const w = sample(V, 1)[0];
    const label = w.kana + (w.kanji ? "（" + w.kanji + "）" : "");
    const haciaEs = dir === "ja-es" || (dir === "azar" && Math.random() < 0.5);
    if (haciaEs) {
      const distr = distractores(origen, todo, 3, x => x.es, w.es);
      return { q: `¿Qué significa 「${esc(label)}」?`, opciones: shuffle([w.es, ...distr]), correcta: w.es };
    }
    const distr = distractores(origen, todo, 3, x => x.kana, w.kana);
    return { q: `¿Cómo se dice «${esc(w.es)}»?`, opciones: shuffle([w.kana, ...distr]), correcta: w.kana };
  }

  function qKanji(origen, todo, dir) {
    const k = sample(origen, 1)[0];
    if (dir === "es-ja") {
      const distr = distractores(origen.filter(x=>x.significado!==k.significado), todo.filter(x=>x.significado!==k.significado), 3, x => x.kanji, k.kanji);
      return { q: `¿Qué kanji es «${esc(k.significado)}»?`, opciones: shuffle([k.kanji, ...distr]), correcta: k.kanji };
    }
    // en «al azar» se cuelan también preguntas de lectura kun
    if (dir === "ja-es" || !k.kun || Math.random() < 0.5) {
      const distr = distractores(origen, todo, 3, x => x.significado, k.significado);
      return { q: `¿Qué significa 「${k.kanji}」?`, opciones: shuffle([k.significado, ...distr]), correcta: k.significado };
    }
    const distr = distractores(origen, todo, 3, x => x.kun, k.kun);
    return { q: `¿Cuál es la lectura kun de 「${k.kanji}」 (${esc(k.significado)})?`, opciones: shuffle([k.kun, ...distr]), correcta: k.kun };
  }

  const particleExample = x => x.particula.startsWith("〜") && !x.particula.includes("／") &&
    x.ejemplo && (!x.volitivo || x.ejemplo.split("。")[0].endsWith(x.particula.slice(1)+x.masu));

  function qVerbo(origen, todo, dir) {
    const v = sample(origen, 1)[0];
    if (dir === "ja-es") {
      const distr = distractores(origen.filter(x=>x.masu!==v.masu), todo.filter(x=>x.masu!==v.masu), 3, x => x.es, v.es);
      return { q: `¿Qué significa 「${esc(v.masu)}${v.volitivo && N5.masuKanji(v) ? "（"+esc(N5.masuKanji(v))+"）":""}」?`, opciones: shuffle([v.es, ...distr]), correcta: v.es };
    }
    if (dir === "es-ja") {
      const distr = distractores(origen, todo, 3, x => x.masu, v.masu);
      return { q: `¿Cómo se dice «${esc(v.es)}»?`, opciones: shuffle([v.masu, ...distr]), correcta: v.masu };
    }
    if (Math.random() < 0.6 || (v.volitivo && !origen.some(particleExample))) {   // conjugación
      const forms = ["te","ta","nai"];
      if (v.volitivo) forms.push("volitivo","condicional","causativa");
      if (v.potencial && v.potencial!=="—") forms.push("potencial","pasiva");
      const forma = sample(forms, 1)[0];
      const nombre = { te: "て", ta: "た", nai: "ない", volitivo:"volitiva", condicional:"condicional", potencial:"potencial", pasiva:"pasiva", causativa:"causativa" }[forma];
      const eligible = x => x[forma]!=="—";
      const distr = distractores(origen.filter(eligible), todo.filter(eligible), 3, o => o[forma], v[forma]);
      return { q: `¿Cuál es la forma ${nombre} de 「${esc(v.masu)}」 (${esc(v.es)})?`, opciones: shuffle([v[forma], ...distr]), correcta: v[forma] };
    }
    // partícula regida
    const con = origen.filter(particleExample);
    const v2 = sample(con, 1)[0] || v;
    const p = v2.particula.replace("〜", "");
    const distr = ["を", "に", "で", "が", "へ", "と"].filter(x => x !== p);
    return {
      q: v2.volitivo ? `Completa el ejemplo de «${esc(v2.es)}» · ${esc(v2.ejemplo.split("。")[0].replace(new RegExp(p+"(?="+v2.masu+"$)"),"（　）"))}` : `¿Qué partícula pide 「${esc(v2.kana)}${v2.kanji ? "（" + v2.kanji + "）" : ""}」 (${esc(v2.es)})?`,
      opciones: shuffle([p, ...sample(distr, 3)]), correcta: p
    };
  }

  // La gramática no se puede marcar, así que aquí origen y temario son lo mismo.
  function qGramatica(D) {
    const d = sample(D, 1)[0];
    const mismos = D.filter(x => x !== d && x.tema === d.tema).map(x => x.respuesta);
    const otros = D.filter(x => x !== d).map(x => x.respuesta);
    const distr = [];
    for (const r of shuffle(mismos).concat(shuffle(otros)))
      if (r !== d.respuesta && !distr.includes(r) && distr.length < 3) distr.push(r);
    return { q: rubyEsc(d.pregunta), opciones: shuffle([d.respuesta, ...distr]), correcta: d.respuesta, nota: d.explicacion };
  }

  function qAdjetivo(origen, todo, dir, data) {
    const mode = $("#quizAdjMode").value;
    const label = w => w.kanji + "（" + w.kana + "）";
    const modes = mode === "mixto" ? (dir === "azar" ? shuffle(["traduccion","sinonimos","antonimos","conjugaciones"]) : ["traduccion"]) : [mode];
    for (const m of modes) {
      if (m === "traduccion") return qVocab(origen, todo, dir);
      if (m === "conjugaciones") {
        const w = sample(origen.filter(x => !["一生懸命","真っ直ぐ","色々"].includes(x.kanji)),1)[0];
        if (!w) continue;
        const k = w.kana.split(" / ")[0], stem = w.kanji === "良い" ? "よ" : k.slice(0,-1);
        const forms = w.tipo === "i" ? [[stem+"くない",stem+"かった",stem+"くて"],["くない","かった","くて"]] : [[k+"じゃない",k+"だった",k+"で"],["じゃない","だった","で"]];
        const i = Math.floor(Math.random()*3), correct = forms[0][i];
        const wrong = w.tipo === "i" ? [k+"じゃない",k+"だった",k+"で"] : [k+"くない",k+"かった",k+"くて"];
        return {q: "¿Cuál es la forma "+["negativa informal","pasada afirmativa informal","て"][i]+" de 「"+esc(label(w))+"」?", correcta:correct, opciones:shuffle([correct,...sample([...new Set([...forms[0],...wrong])].filter(x=>x!==correct),3)])};
      }
      const rel = data.adjectiveRelations[m], by = new Map(todo.map(w=>[w.kanji,w])), ids = new Set(origen.map(w=>w.kanji));
      const eligible = rel.flatMap(([a,b,n])=>[[a,b,n],[b,a,n]]).filter(([a])=>ids.has(a));
      if (!eligible.length) continue;
      const [a,b,n] = sample(eligible,1)[0], w=by.get(a), target=by.get(b);
      const related = new Set(rel.flatMap(([x,y])=>x===a?[y]:y===a?[x]:[]));
      const distract = sample(todo.filter(x=>x.kanji!==a&&!related.has(x.kanji)&&x.kana!==target.kana),3).map(label);
      return {q:"¿Qué adjetivo tiene un significado "+(m==="antonimos"?"opuesto":"similar")+" a 「"+esc(label(w))+"」?"+(m==="antonimos"&&n?" ("+esc(n)+")":""),correcta:label(target),opciones:shuffle([label(target),...distract]),nota:n||""};
    }
    return null;
  }

  const GEN = { adjetivos:qAdjetivo, vocabulario: qVocab, kanji: qKanji, verbos: qVerbo, gramatica: qGramatica };
  const content = data => ({
    adjetivos: data.adjectives,
    vocabulario: data.vocab, kanji: data.kanji,
    verbos: data.verbs, gramatica: data.drills
  });

  // ---- estado del test ----
  let preguntas = [], idx = 0, aciertos = 0, falladas = [], respondida = false, faltan = 0;

  function empezar() {
    const soloSel = $("#quizSel").checked;
    const dir = $("#quizDir").value;
    const selected = $("#quizLevel").value;
    const levels = selected === "all" ? ["n5","n4"] : [selected];
    const sets = levels.map(level => {
      const data = N5.catalog[level], todo = content(data);
      // La gramática no se puede marcar, así que queda fuera al filtrar por selección.
      const lesson=Number($("#quizLesson").value);
      const origen = soloSel ? { ...N5.seleccion(), gramatica: [] } : lesson ? {
        vocabulario:todo.vocabulario.filter(w=>w.lecciones.includes(lesson)),
        verbos:todo.verbos.filter(v=>v.lecciones.includes(lesson)),
        gramatica:todo.gramatica.filter(g=>g.tema==="L"+lesson),kanji:[],adjetivos:[]
      } : todo;
      const tipos = [...N5.$$("#quizCfg input.qtipo:checked")]
        .filter(c=>!c.disabled).map(c => c.value)
        .filter(t => origen[t].length);
      return {level, data, todo, origen, tipos};
    }).filter(set => set.tipos.length);
    if (!sets.length) {
      $("#quizBox").innerHTML = `<p class="muted">${soloSel
        ? "No tienes nada marcado de ese contenido. Marca palabras, verbos o kanji con «Seleccionar» en la cabecera."
        : "Elige al menos un tipo de contenido."}</p>`;
      return;
    }
    const n = +$("#quizN").value;
    preguntas = [];
    for (let i = 0; preguntas.length < n && i < n * 6; i++) {
      const {level, data, todo, origen, tipos} = sets[i % sets.length];
      const t = tipos[Math.floor(i / sets.length) % tipos.length];
      const p = GEN[t](origen[t], todo[t], dir, data);
      if (p) preguntas.push({...p, level});
    }
    preguntas = shuffle(preguntas);
    idx = 0; aciertos = 0; falladas = []; respondida = false;
    // con una selección pequeña puede no haber material para las n pedidas
    faltan = n - preguntas.length;
    if (!preguntas.length) {
      $("#quizBox").textContent = "No hay preguntas para esta combinación. Prueba otro modo o amplía la selección.";
      return;
    }
    $("#quizCfg").hidden = true;
    window.scrollTo(0, 0);
    pinta();
  }

  function pinta() {
    const box = $("#quizBox");
    if (idx >= preguntas.length) return pintaResultado();
    const p = preguntas[idx];
    box.innerHTML = `<div class="quiz-card">
      <div class="quiz-progress">${p.level.toUpperCase()} · Pregunta ${idx + 1} de ${preguntas.length}${
        faltan > 0 ? ` · pediste ${preguntas.length + faltan}, pero con lo marcado no da para más` : ""}</div>
      <progress value="${idx}" max="${preguntas.length}" aria-label="Preguntas respondidas"></progress>
      <p class="quiz-q jp">${p.q}</p>
      <div class="qopts">${p.opciones.map(o => `<button class="qopt jp" data-v="${esc(o)}">${rubyEsc(o)}</button>`).join("")}</div>
      <button class="btn quiz-next" id="quizNext" hidden>${idx + 1 === preguntas.length ? "Ver resultado" : "Siguiente →"}</button>
      <button class="btn secondary" id="quizExit">Salir del test</button>
    </div>`;
    respondida = false;
  }

  function pintaResultado() {
    const box = $("#quizBox");
    box.innerHTML = `<div class="quiz-card quiz-result">
      <div class="eyebrow">Resultado · ${Math.round(100 * aciertos / preguntas.length)} % de aciertos</div>
      <progress value="${aciertos}" max="${preguntas.length}" aria-label="Aciertos"></progress>
      <div class="score">${aciertos} / ${preguntas.length}</div>
      <p class="muted">${aciertos === preguntas.length ? "Perfecto. 素晴らしい！" : "Las que fallaste, con su respuesta:"}</p>
      ${falladas.length ? `<div class="quiz-review">${falladas.map(f =>
        `<div class="item">${f.level.toUpperCase()} · <span class="jp">${f.q}</span><br>→ <span class="ok jp">${rubyEsc(f.correcta)}</span>${f.nota ? `<br><span class="muted">${N5.ruby(f.nota)}</span>` : ""}</div>`).join("")}</div>` : ""}
      <button class="btn" id="quizAgain" style="margin-top:14px">Otro test</button>
    </div>`;
  }

  // La etiqueta de «solo lo marcado» lleva la cuenta al día. La llama export.js
  // en cada cambio de selección, que es el único sitio donde puede cambiar.
  N5.onSelChange = () => {
    const n = N5.selTotal();
    const cb = $("#quizSel");
    $("#quizSelN").textContent = n ? `(${n})` : "(nada marcado)";
    cb.disabled = !n || $("#quizLevel").value !== N5.level;
    if (cb.disabled) cb.checked = false;
  };

  N5.registerSection({
    id: "test", titulo: "Test",
    onRoute({params}) {
      if (N5.level!=="n4" || !params.has("leccion") || $("#quizCfg").hidden) return;
      $("#quizLevel").value="n4";
      $("#quizLesson").value=params.get("leccion");
      $("#quizSel").checked=false;
      $("#quizLesson").dispatchEvent(new Event("change"));
      N5.$$("#quizCfg .qtipo").forEach(box=>box.checked=!box.disabled);
    },
    init() {
      {
        const level=$("#quizLevel");
        level.value=N5.level;
        const lesson=$("#quizLesson"), marked=$("#quizSel");
        for(const l of N5.catalog.n4.grammar) lesson.add(new Option(l.leccion+" · "+l.titulo,l.leccion));
        const update=()=>{
          N5.onSelChange();
          $("#lessonScope").hidden=level.value!=="n4";
          if(marked.checked || level.value!=="n4") lesson.value="";
          N5.$$("#quizCfg .qtipo").forEach(box=>{
            box.disabled=!!lesson.value && ["kanji","adjetivos"].includes(box.value);
            box.closest("label").style.display=box.disabled?"none":"";
          });
        };
        level.onchange=lesson.onchange=update;
        update();
        marked.addEventListener("change",update);
      }
      $("#quizStart").addEventListener("click", empezar);
      $("#quizBox").addEventListener("click", e => {
        if (["quizAgain", "quizExit"].includes(e.target.id)) {
          $("#quizBox").innerHTML = "";
          $("#quizCfg").hidden = false;
          window.scrollTo(0, 0);
          return;
        }
        if (e.target.id === "quizNext") { idx++; pinta(); window.scrollTo(0, 0); return; }
        const b = e.target.closest(".qopt");
        if (!b || respondida) return;
        respondida = true;
        $("#quizBox progress").value = idx + 1;
        const p = preguntas[idx];
        const ok = b.dataset.v === p.correcta;
        if (ok) aciertos++; else falladas.push(p);
        for (const o of $("#quizBox").querySelectorAll(".qopt")) {
          o.disabled = true;
          if (o.dataset.v === p.correcta) o.classList.add("correct");
          else if (o === b) o.classList.add("wrong");
        }
        if (p.nota) { const note=document.createElement("p"); note.className="muted"; note.textContent=p.nota; $("#quizNext").before(note); }
        $("#quizNext").hidden = false;
        $("#quizNext").focus({ preventScroll: true });
        $("#quizNext").scrollIntoView({ block: "nearest" });
      });
    }
  });
})();
