// Simulacro independiente. Conserva el contrato del reloj, la corrección y el historial de N5.
if (N5.level==="n4"){
  const {data:d,examen:E}=N5;
  const block=(id,kanji,titulo,minutos,groups)=>({id,kanji,titulo,minutos,
    problemas:groups.map(([bank,cuantos,label,instruccion],i)=>({bank,n:i+1,cuantos,kanji:label,instruccion}))});
  E.PLAN=[
    block("vocabulario","文字・語彙","Vocabulario y escritura",25,[
      ["leer",9,"読み方","Elige la lectura de la palabra."],
      ["escribir",6,"表記","Elige la escritura que corresponde a la lectura."],
      ["contexto",9,"文脈","Completa el hueco según el contexto."],
      ["equivalencias",5,"言い換え","Elige la expresión de significado más próximo."],
      ["uso",5,"用法","Elige la oración que usa bien esta palabra."]]),
    block("gramatica","文法・読解","Gramática y lectura",55,[
      ["forma",15,"文法形式","Completa la oración según el sentido indicado."],
      ["orden",5,"文の組み立て","Ordena las cuatro piezas y elige la que ocupa ★."],
      ["enlaces",5,"文章の文法","Elige el enlace que completa el texto."],
      ["cortos",4,"短文","Lee y contesta."],["medios",3,"中文","Lee y elige la respuesta más adecuada."],
      ["avisos",2,"情報検索","Localiza la información necesaria en el aviso."]]),
    block("escucha","聴解","Audición",35,[
      ["tareas",6,"課題理解","Escucha y elige qué debe hacer la persona."],
      ["puntos",6,"ポイント理解","Escucha y responde a la pregunta."],
      ["situaciones",5,"発話表現","Elige la expresión adecuada a la situación."],
      ["respuestas",7,"即時応答","Elige la respuesta natural."]])
  ];
  const words=d.vocab.filter(w=>w.kanji && /^[一-鿿々]+$/.test(w.kanji));
  const banks={...d.examenes,leer:words,escribir:words,forma:d.drills};
  const key=(name,x)=>name+":"+(x.jp||x.kanji||x.join("|"));
  const say=(voz,texto)=>({voz,texto});
  E.genera=(semilla,opts={})=>{
    const r=E.azar(semilla), seen=opts.vistas instanceof Map? opts.vistas:new Map(Object.entries(opts.vistas||{}));
    const used=new Set();
    function options(right,pool){
      const other=[...new Set(pool)].filter(x=>x!==right);
      return [right,...r.muestra(other,3)];
    }
    function make(name,x){
      const it={tipo:name,modo:"simple",clave:key(name,x),frase:""};
      let choices;
      if(name==="leer"||name==="escribir"){
        const [q,a]=name==="leer"?["kanji","kana"]:["kana","kanji"];
        used.add(x.kana);
        it.frase=x[q];
        it.nota=x.kanji+"（"+x.kana+"） · "+x.es;
        const eligible=words.filter(w=>w.kana!==x.kana && w.kanji!==x.kanji);
        const similar=eligible.filter(w=>w[a].length===x[a].length);
        choices=options(x[a],(similar.length>10?similar:eligible).map(w=>w[a]));
      } else if(name==="forma"){
        it.frase=x.pregunta;
        it.nota=N5.sinFurigana(x.jp)+" · "+x.explicacion;
        choices=options(x.respuesta,d.drills.map(y=>y.respuesta));
      } else if(name==="orden"){
        it.modo="orden";
        it.antes=x[0]; it.despues=x[5];
        it.orden=x.slice(1,5);
        it.estrella=r.entero(4);
        const right=it.orden[it.estrella];
        choices=[right,...it.orden.filter(s=>s!==right)];
      } else if(["tareas","puntos"].includes(name)){
        it.guion=[say("F",x[0]),{pausa:600},say("M",x[1]),{pausa:900},say("N",x[2])];
        choices=x.slice(3);
      } else if(["situaciones","respuestas"].includes(name)){
        it.soloNumeros=true;
        it.guion=[say(name==="situaciones"?"N":"F",x[0]),{pausa:1000}];
        choices=x.slice(1);
      } else if(["cortos","medios","avisos"].includes(name)){
        it.texto=x[0]; it.frase=x[1]; choices=x.slice(2);
      } else { it.frase=x[0]; choices=x.slice(1); }
      it.opciones=r.baraja(choices);
      it.correcta=it.opciones.indexOf(choices[0]);
      if(it.soloNumeros)it.opciones.forEach((s,i)=>it.guion.push(say("M",(i+1)+"、"+s),{pausa:800}));
      return it;
    }
    const bloques=E.PLAN.filter(b=>!opts.bloques||opts.bloques.includes(b.id)).map(b=>{
      const problemas=b.problemas.map(({bank,...p})=>{
        const pool=r.baraja(banks[bank].filter(x=>!x.kana||!used.has(x.kana)));
        pool.sort((x,y)=>(seen.get(key(bank,x))||0)-(seen.get(key(bank,y))||0));
        const items=pool.slice(0,p.cuantos).map((x,i)=>({...make(bank,x),ref:b.id+"-"+p.n+"-"+(i+1)}));
        return {...p,pedidos:p.cuantos,items};
      });
      return {...b,problemas,total:problemas.reduce((n,p)=>n+p.items.length,0)};
    });
    return {semilla,bloques,total:bloques.reduce((n,b)=>n+b.total,0)};
  };
}
