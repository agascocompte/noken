// El nivel forma parte de la URL. Los enlaces antiguos siguen apuntando a N5.
N5.level = N5.level || (() => {
  const requested = new URLSearchParams(location.search).get("nivel") || document.documentElement.dataset.defaultLevel;
  return requested === "n4" ? "n4" : "n5";
})();
// Las secciones usan un solo nivel. El buscador y los test pueden consultar ambos.
N5.catalog = { n5: N5.data, n4: { kana: N5.data.kana, reference: N5.data.reference } };
N5.data = N5.catalog[N5.level];
N5.openLevel = (level, hash) => {
  if (level === N5.level) return N5.go(hash);
  N5.sections.get(document.querySelector(".panel.active")?.id.slice(2))?.onLeave?.();
  const url = new URL(location.href);
  if (level === "n4" || document.documentElement.dataset.defaultLevel) url.searchParams.set("nivel",level);
  else url.searchParams.delete("nivel");
  url.hash = hash;
  location.assign(url);
};
N5.levelName = N5.level.toUpperCase();
N5.storageKey = suffix => N5.level + "-" + suffix;
N5.topic = n => Object.keys(N5.topics).find(k => N5.topics[k].lessons.includes(n));
N5.topics = {
  contexto:{label:"Explicar y transmitir",lessons:[26,33,39,47]},
  cambios:{label:"Capacidad, estados y hábitos",lessons:[27,28,29,30,36]},
  planes:{label:"Planes, consejos y condiciones",lessons:[31,32,35,45]},
  secuencia:{label:"Secuencia y finalidad",lessons:[34,42,46]},
  voz:{label:"Pasiva y causativa",lessons:[37,48]},
  estructuras:{label:"Nominalizar y preguntar",lessons:[38,40]},
  matices:{label:"Aspecto, grado y elección",lessons:[43,44]},
  cortesia:{label:"Favores y cortesía",lessons:[41,49,50]}
};

(() => {
  if (typeof document === "undefined") return;
  const { $ } = N5, advanced = N5.level === "n4";
  $("#level").value = N5.level;
  $("#level").onchange = e => N5.openLevel(e.target.value,"#/inicio");
  window.addEventListener("pageshow", () => { $("#level").value = N5.level; });
  if (!advanced) return;
  document.documentElement.dataset.level = "n4";
  $(".wordmark small").textContent = "N4";
  $(".cover .eyebrow").textContent = "Minna no Nihongo II · N4";
  $(".home-notes").innerHTML = `<summary>Sobre esta guía y la práctica N4</summary>
    <p>Guía independiente para las lecciones 26 a 50. Incluye una selección de vocabulario, repaso de palabras anteriores y ejemplos propios. Los kanji se han elegido para estudiar estas lecciones.</p>
    <p>Los simulacros usan preguntas originales y voz del navegador. La nota expresa aciertos directos. El JLPT utiliza puntuaciones escaladas.</p>`;
  $("#p-vocabulario .guide p").textContent = "Filtra por lección para ver palabras nuevas y de repaso. Los verbos aparecen en forma ます. Pulsa 動 para ver sus formas.";
  $("#p-gramatica .lead").textContent = "Lecciones 26 a 50 de Minna no Nihongo II. Elige una lección o reúne los patrones de un mismo tema.";
  $("#p-verbos .guide p").textContent = "Pulsa Más formas para consultar potencial, volitivo, condicional, pasiva y causativa. Son formas de referencia y su uso depende del sentido del verbo. La estrella señala excepciones.";
  $("#p-adjetivos .lead").textContent = "Adjetivos del segundo volumen y de repaso, agrupados por significado.";
  $("#p-kanji .guide").innerHTML = "<summary>Cómo estudiar estas fichas</summary><p>Selección de kanji con lecturas frecuentes y ejemplos, agrupados por tema. Toca una ficha para abrirla.</p>";
  $("#p-inicio .landscape circle").setAttribute("fill","#ffb298");
})();
