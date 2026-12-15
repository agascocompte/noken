// Sección Referencia: tablas de kana (generadas desde data/kana.js)
// + chuletas (data/reference.js).
"use strict";

(() => {
  const { $, ruby, romaji } = N5;

  const toKata = s => [...s].map(c => String.fromCodePoint(c.codePointAt(0) + 0x60)).join("");

  function kanaTable(rows, kata) {
    return `<div class="tablewrap" style="box-shadow:none;border:none"><table class="kanatable"><tbody>` +
      rows.map(r => `<tr>` + r.map(c => {
        if (!c) return `<td class="kanacell"></td>`;
        const k = kata ? toKata(c) : c;
        return `<td class="kanacell"><span class="jp">${k}</span><span class="r">${romaji(c)}</span></td>`;
      }).join("") + `</tr>`).join("") + `</tbody></table></div>`;
  }

  function kanaCard(kata) {
    const K = N5.data.kana;
    const note = kata
      ? `<p class="muted" style="margin:8px 0 0">La vocal larga se escribe con ー: コーヒー (kōhī). Se usa para palabras extranjeras y nombres.</p>`
      : `<p class="muted" style="margin:8px 0 0">っ pequeño dobla la consonante siguiente: きって (kitte). Las partículas は・へ・を se leen wa・e・o.</p>`;
    return `<h4 style="margin:10px 0 4px">Básicos (五十音)</h4>${kanaTable(K.basicos, kata)}
    <h4 style="margin:14px 0 4px">Con ゛y ゜(dakuten)</h4>${kanaTable(K.dakuten, kata)}
    <h4 style="margin:14px 0 4px">Combinaciones (拗音[ようおん])</h4>${kanaTable(K.yoon, kata)}${note}`;
  }

  N5.registerSection({
    id: "referencia", titulo: "Referencia",
    init() {
      const cards = [
        ...N5.data.reference.filter(c=>c.group==="N4"),
        { icono: "あ", titulo: "Hiragana", html: kanaCard(false) },
        { icono: "ア", titulo: "Katakana", html: kanaCard(true) },
        ...N5.data.reference.filter(c=>c.group!=="N4")
      ];
      const grid = $("#refGrid"), input = $("#refFilter"), nav = $("#refIndex");
      const normalize = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
      for (const card of cards) {
        const tmp=document.createElement("div");
        tmp.innerHTML = ruby(card.html);
        card.search = normalize(card.titulo+" "+tmp.textContent);
      }
      let active=0;
      function render() {
        const q=normalize(input.value.trim());
        const ids=cards.map((_,i)=>i).filter(i=>cards[i].search.includes(q));
        if(!ids.includes(active)) active=ids[0];
        nav.replaceChildren();
        const mobile=$("#refMobile");
        mobile.replaceChildren();
        mobile.disabled=!ids.length;
        for (const i of ids) mobile.add(new Option(cards[i].titulo,i));
        mobile.value=String(active);
        const all=$("#refAll").checked;
        for(const i of ids){
          const button=document.createElement("button");
          button.textContent=cards[i].titulo;
          button.dataset.i=i;
          button.classList.toggle("on",!all && i===active);
          button.setAttribute("aria-pressed",String(!all && i===active));
          nav.append(button);
        }
        grid.innerHTML=ids.length ? (all?ids:[active]).map(i=>{
          const c=cards[i];
          return `<article data-group="${c.group||"base"}" class="refcard ${!all||c.ancha?"ancha":""}">
            <h3><span class="k jp">${c.icono}</span>${c.titulo}</h3>${ruby(c.html)}</article>`;
        }).join("") : "<p>Sin fichas para esta búsqueda.</p>";
        $("#refCount").textContent=ids.length+" de "+cards.length;
      }
      $("#refMobile").addEventListener("change",e=>{
        active=Number(e.target.value);
        $("#refAll").checked=false;
        render();
      });
      input.addEventListener("input",render);
      $("#refAll").addEventListener("change",render);
      nav.addEventListener("click",e=>{
        if(!e.target.matches("button"))return;
        active=+e.target.dataset.i;
        $("#refAll").checked=false;
        render();
        nav.querySelector(".on").focus({preventScroll:true});
        if(innerWidth<761)grid.scrollIntoView({block:"start"});
      });
      render();
    }
  });
})();
