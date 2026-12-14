"use strict";
(() => {
 const { $, $$, esc, normQuery, rankea } = N5;
 const data=N5.data.adjectives, by=new Map(data.map(w=>[w.kanji,w]));
 let view="listado", tipo="all";
 const word=w=>'<span class="jp"><b>'+esc(w.kanji)+'</b> · '+esc(w.kana)+'</span><br>'+esc(w.romaji)+' · '+esc(w.es)+' <span class="muted">('+ (w.tipo==="i"?"い":"な") +')</span>';
 const cell=(v,cls="")=>'<td class="'+cls+'">'+esc(v)+'</td>';
 function render(){
  const conj=view==="conjugaciones";
  $("#adjFilters").hidden=conj; $("#adjTableWrap").hidden=conj; $("#adjConjugation").hidden=!conj;
  $$("#adjViews button").forEach(b=>{b.classList.toggle("on",b.dataset.view===view);b.setAttribute("aria-pressed",String(b.dataset.view===view));});
  if(conj)return;
  const cat=$("#adjCategory").value,q=normQuery($("#adjSearch").value);
  const candidates=data.filter(w=>(tipo==="all"||w.tipo===tipo)&&(!cat||w.categoria===cat));
  const matches=rankea(candidates,q,w=>[w.kana,w.kanji,w.romaji],w=>w.es);
  const ids=new Set(matches.map(w=>w.kanji));
  let rows,head,n;
  if(view==="listado"){
   head='<th class="selcell"></th><th>Kanji</th><th>Hiragana</th><th>Romaji</th><th>Español</th><th>Categoría</th><th>Tipo</th>';
   rows=matches.map(w=>'<tr><td class="selcell">'+N5.selBox(N5.selId.adjetivo(w))+'</td>'+cell(w.kanji,"jpcell jp")+cell(w.kana,"jpcell jp")+cell(w.romaji)+cell(w.es)+cell(w.categoria,"muted")+cell(w.tipo==="i"?"い":"な","jp type-"+w.tipo)+'</tr>');
   n=rows.length+" adjetivos";
  }else{
   head='<th>Adjetivo</th><th>'+ (view==="sinonimos"?"Sinónimo o afín":"Antónimo") +'</th><th>Matiz / contexto</th>';
   rows=N5.data.adjectiveRelations[view].filter(([a,b])=>ids.has(a)||ids.has(b)).map(([a,b,note])=>'<tr><td>'+word(by.get(a))+'</td><td>'+word(by.get(b))+'</td>'+cell(note||"—")+'</tr>');
   n=rows.length+" parejas";
  }
  $("#adjTable").classList.toggle("pairs",view!=="listado");
  $("#adjTable thead").innerHTML="<tr>"+head+"</tr>";
  $("#adjTable tbody").innerHTML=rows.join("")||'<tr><td colspan="7" class="muted">Sin resultados</td></tr>';
  $("#adjCount").textContent=n;
 }
 N5.registerSection({id:"adjetivos",titulo:"Adjetivos",seleccionable:true,init(){
  $("#adjCategory").innerHTML='<option value="">Todas las categorías</option>'+[...new Set(data.map(w=>w.categoria))].sort().map(c=>'<option>'+esc(c)+'</option>').join("");
  $("#adjSearch").addEventListener("input",render);
  $("#adjCategory").addEventListener("change",render);
  $("#adjViews").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;view=b.dataset.view;render();});
  $("#adjTypes").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;tipo=b.dataset.type;$$("#adjTypes button").forEach(x=>x.classList.toggle("on",x===b));render();});
  render();
 },onRoute({params}){if(params.has("q")){view="listado";tipo="all";$("#adjCategory").value="";$("#adjSearch").value=params.get("q");$$("#adjTypes button").forEach(x=>x.classList.toggle("on",x.dataset.type==="all"));render();}}});
})();