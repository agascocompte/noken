import { readFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
import { cargaN5, root } from "./datos.mjs";

const N5=cargaN5();
N5.level="n4";
for(const path of ["scripts/romaji","scripts/level","data/n4/grammar","data/n4/vocab","data/n4/verbs",
  "data/n4/cards","data/n4/reference","scripts/examen","data/n4/exam","scripts/examen-n4"]){
  new Function("window","N5",readFileSync(join(root,path+".js"),"utf8"))({N5},N5);
}
const d=N5.data;
assert.deepEqual(d.grammar.map(l=>l.leccion),Array.from({length:25},(_,i)=>i+26));
for(const l of d.grammar){
  assert(l.puntos.length>=2);
  assert(d.vocab.some(w=>w.lecciones.includes(l.leccion)));
  assert(d.verbs.some(v=>v.lecciones.includes(l.leccion)));
  for(const p of l.puntos){
    assert(p.patron && p.explicacion && p.ejemplos[0].es && N5.topics[p.temas[0]]);
    assert(!/[\[\]{}]/.test(N5.sinFurigana(p.ejemplos[0].jp)),p.patron);
  }
}
for(const v of d.verbs){
  for(const f of ["masu","te","ta","nai","potencial","volitivo","condicional","pasiva","causativa"]){
    if(["potencial","pasiva"].includes(f)&&v[f]==="—")continue;
    assert(/^[ぁ-ゖー]+$/.test(v[f]),v.kana+" "+v[f]);
  }
}
for(const w of [...d.vocab,...d.verbs,...d.adjectives])assert(w.kana&&w.es&&!/[一-鿿]/.test(w.kana),w.kana);
for(const c of d.kanji) assert(c.ejemplos[0].palabra.includes(c.kanji),c.kanji);
for(const pairs of Object.values(d.adjectiveRelations)){
  for(const pair of pairs)for(const word of pair.slice(0,2))assert(d.adjectives.some(a=>a.kanji===word),word);
}
for(const k of ["vocab","verbs","grammar","kanji","adjectives","drills","reference"])console.log(k,d[k].length);
const generate=N5.examen.genera;
assert.deepEqual(generate("test"),generate("test"));
for(let i=0;i<100;i++){
  const exam=generate("test"+i);
  assert.deepEqual(exam.bloques.map(b=>b.minutos),[25,55,35]);
  const keys=new Set();
  for(const b of exam.bloques)for(const p of b.problemas){
    assert.equal(p.items.length,p.pedidos);
    for(const q of p.items){
      assert(!keys.has(q.clave),q.clave); keys.add(q.clave);
      assert(q.opciones[q.correcta] && q.opciones.every(Boolean));
      assert.equal(new Set(q.opciones).size,q.soloNumeros?3:4,q.clave);
      if(b.id==="escucha")assert(q.guion.some(x=>x.texto));
    }
  }
  assert.equal(keys.size,exam.total);
}
console.log("100 simulacros validados");
export {d};
