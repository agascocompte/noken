"use strict";

(() => {
  const { $, esc, normQuery, relevancia, lectura, aHiragana, sinFurigana } = N5;
  const levels = [N5.level, N5.level === "n5" ? "n4" : "n5"];
  const encode = encodeURIComponent;
  const glosa = s => {
    const t = sinFurigana(s).split(/(?<=\.)\s+/)[0].trim();
    return t.length > 68 ? t.slice(0,67) + "…" : t;
  };

  // La raíz escrita permite buscar tanto 食べます como たべます y tabemasu.
  const cache = new WeakMap();
  function forms(v) {
    if (cache.has(v)) return cache.get(v);
    const stem = v.kanji?.match(/^(.*?[一-鿿々])([ぁ-ん]*)$/);
    const cut = stem ? v.kana.length - stem[2].length : 0;
    const spell = kana => {
      if (!stem) return kana;
      if (v.kanji.endsWith("来る")) return stem[1]+kana.slice(cut);
      if (v.grupo===3 && v.kanji.endsWith("する")) return stem[1]+kana.slice(cut);
      return kana.startsWith(v.kana.slice(0,cut)) ? stem[1]+kana.slice(cut) : kana;
    };
    const extra = N5.conjugate(v.kana,v.grupo).slice(4);
    // Evita presentar como productivas formas mecánicas de verbos de estado.
    const limited = ["ある","わかる","できる","みえる","きこえる"].includes(v.kana) || ["似る","亡くなる"].includes(v.kanji);
    const forms = [
      ["ます",v.masu],["て",v.te],["た",v.ta],["ない",v.nai],
      ["Deseo",v.masu.slice(0,-2)+"たい",13, "n5"],
      ["Potencial",v.potencial || extra[0],27],
      ["Volitiva",v.volitivo || extra[1],31],
      ["Condicional",v.condicional || extra[2],35],
      ["Pasiva",v.pasiva || extra[3],37],
      ["Exceso",v.masu.slice(0,-2)+"すぎる",44],
      ["Causativa",v.causativa || extra[4],48]
    ].filter(([,kana,lesson])=>{
      if (!kana || kana==="—") return false;
      if (limited && [27,37].includes(lesson)) return false;
      if (["ある","できる"].includes(v.kana) && [13,31,48].includes(lesson)) return false;
      return true;
    }).map(([label,kana,lesson,level="n4"])=>({
      label,kana,lesson,level,written:spell(kana),roman:N5.romaji(kana)
    }));
    cache.set(v,forms);
    return forms;
  }
  N5.verbTerms = v => [v.kana,v.kanji,...forms(v)
    .filter(f=>!f.lesson || f.level===N5.level).flatMap(f=>[f.kana,f.written])];

  function search(raw,scope) {
    const q=normQuery(raw);
    const ja=aHiragana(q.replace(/\s+/g,""));
    const groups=new Map();
    function add(group,key,level,score,title,description,route) {
      if (!score || (scope!=="all" && scope!==level)) return;
      if(!groups.has(group)) groups.set(group,new Map());
      const rows=groups.get(group);
      const old=rows.get(key);
      const tags=old?.tags || new Set();
      tags.add(level);
      if(!old || score>old.score || (score===old.score && level===N5.level && old.level!==level))
        rows.set(key,{level,score,title,description,route,tags});
    }
    const route=(section,id)=>"#/"+section+"?q="+encode(raw.trim())+"&item="+encode(id);
    for(const level of levels) {
      const d=N5.catalog[level];
      if(scope==="all" || scope===level) {
        for(const [key,group,section,id] of [
          ["vocab","Vocabulario","vocabulario","vocab"],
          ["adjectives","Adjetivos","adjetivos","adjetivo"],
          ["kanji","Kanji","kanji","kanji"]
        ]) for(const w of d[key]) {
          const fields=key==="kanji"?[w.kanji,w.on,w.kun]:[w.kana,w.kanji];
          const meaning=w.es || w.significado;
          const score=relevancia(q,fields,meaning);
          if(!score)continue;
          const title=[...new Set([w.kana,w.kanji].filter(Boolean))].join(" ");
          const source=N5.fuenteDe(w)?.nombre || (w.leccion?"L"+w.leccion:"");
          add(group,title,level,score,title,meaning+(source?" · "+source:""),route(section,N5.selId[id](w)));
        }
        for(const L of d.grammar) L.puntos.forEach((p,i)=>{
          const pattern=sinFurigana(p.patron), text=p.patron+" "+p.explicacion;
          const score=Math.max(relevancia(ja,[pattern],""),relevancia(q,[],p.explicacion)) ||
            ((aHiragana(lectura(text)).includes(ja)||N5.moraMatch(aHiragana(lectura(text)),ja))?10:0);
          add("Gramática",pattern+"|"+p.explicacion,level,score,pattern,glosa(p.explicacion)+" · L"+L.leccion,
            "#/gramatica/l"+L.leccion+"?p="+i);
        });
      }
      for(const v of d.verbs) {
        const base=v.kanji||v.kana;
        const direct=[v.kana,v.kanji,N5.romaji(v.kana)].includes(q);
        const title=[...new Set([v.kana,v.kanji].filter(Boolean))].join(" ");
        const basic=forms(v).filter(f=>!f.lesson || f.level===level);
        const score=relevancia(q,[v.kana,v.kanji,...basic.flatMap(f=>[f.kana,f.written])],v.es);
        const exact=basic.find(f=>[f.kana,f.written,f.roman].includes(q));
        add("Verbos",title+"|"+v.es,level,direct?120:score,exact?exact.written+" · "+base:title,v.es,route("verbos",N5.selId.verbo(v)));
        // Una forma avanzada de un verbo básico remite a la lección que la enseña.
        for(const f of forms(v)) {
          if(!f.lesson || (!direct && ![f.kana,f.written,f.roman].includes(q))) continue;
          if(f.level==="n5" && level!=="n5")continue;
          const key=f.written+"|"+f.label+"|"+v.kana;
          let hash="#/gramatica/l"+f.lesson;
          if(f.lesson===13) {
            const idx=N5.catalog.n5.grammar.find(l=>l.leccion===13)?.puntos.findIndex(p=>p.patron.includes("たい"));
            if(idx>=0)hash+="?p="+idx;
          }
          add("Conjugaciones",key,f.level,direct?80:105,f.written,f.label+" · "+base+" · L"+f.lesson,hash);
        }
      }
    }
    return [...groups].map(([label,rows])=>[label,[...rows.values()].sort((a,b)=>b.score-a.score).slice(0,label==="Conjugaciones"?7:5)])
      .sort((a,b)=>b[1][0].score-a[1][0].score);
  }

  N5.initSearch=()=>{
    const input=$("#gSearch"), box=$("#gResults");
    let timer,scope="all";
    function close(){
      clearTimeout(timer);
      box.classList.remove("open");
      input.setAttribute("aria-expanded","false");
    }
    function refresh(){
      clearTimeout(timer);
      if(!input.value.trim()) { close(); box.replaceChildren(); scope="all"; return; }
      const groups=search(input.value,scope);
      const filters=["all","n5","n4"].map(s=>`<button type="button" data-scope="${s}" aria-pressed="${s===scope}">${s==="all"?"Todos":s.toUpperCase()}</button>`).join("");
      const content=groups.map(([label,rows])=>`<div class="ggroup">${label}</div>`+rows.map(row=>
        `<button class="gitem" data-level="${row.level}" data-go="${esc(row.route)}">
          <span class="gtags-level">${["n5","n4"].filter(l=>row.tags.has(l)).map(l=>`<span class="${l}">${l.toUpperCase()}</span>`).join("")}</span>
          <span class="gja" lang="ja">${esc(row.title)}</span><span class="ges">${esc(row.description)}</span>
        </button>`).join("")).join("");
      box.innerHTML=`<div class="gfilter" role="group" aria-label="Nivel de búsqueda">${filters}</div>`+
        (content||`<div class="gnone">Sin resultados para «${esc(input.value)}»</div>`);
      box.scrollTop=0;
      box.classList.add("open");
      input.setAttribute("aria-expanded","true");
    }
    function keydown(e){
      if(e.isComposing)return;
      if(e.key==="Escape"){
        if(e.target===input) {input.value="";input.blur();scope="all";}
        else input.focus();
        close(); return;
      }
      if(e.key==="Enter" && e.target===input){
        refresh();box.querySelector(".gitem")?.click();return;
      }
      if(!["ArrowUp","ArrowDown"].includes(e.key))return;
      e.preventDefault();
      if(e.target===input)refresh();
      const items=[...box.querySelectorAll(".gitem")];
      const index=items.indexOf(e.target), down=e.key==="ArrowDown";
      const next=index<0?(down?0:items.length-1):index+(down?1:-1);
      (items[next]||input).focus();
    }
    input.addEventListener("keydown",keydown);
    box.addEventListener("keydown",keydown);
    input.addEventListener("input",()=>{
      close();
      if(!input.value.trim())scope="all";
      else timer=setTimeout(refresh,120);
    });
    input.addEventListener("click",()=>{if(input.value.trim())refresh();});
    box.addEventListener("click",e=>{
      const filter=e.target.closest("[data-scope]");
      if(filter){scope=filter.dataset.scope;refresh();input.focus();return;}
      const b=e.target.closest(".gitem");
      if(!b)return;
      close();input.value="";input.blur();scope="all";
      N5.openLevel(b.dataset.level,b.dataset.go);
    });
    for(const event of ["click","focusin"])document.addEventListener(event,e=>{
      if(!e.target.closest(".gsearch") && !e.composedPath().includes(box))close();
    });
    document.addEventListener("keydown",e=>{
      if(e.key==="/"&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)){
        e.preventDefault();input.focus();input.select();
      }
    });
  };
})();
