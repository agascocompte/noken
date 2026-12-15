if(N5.level==="n4"){
  function table(rows){
    const headers=rows[0].includes("Grupo I") || rows[0].startsWith("Neutro|") || rows[0].startsWith("Cambio de estado") ? rows.shift().split("|") : [];
    const head=headers.length?"<thead><tr>"+headers.map(x=>"<th>"+x+"</th>").join("")+"</tr></thead>":"";
    const body=rows.map(row=>"<tr>"+row.split("|").map((x,i)=>
      `<td data-label="${headers[i]||""}">${x}</td>`).join("")+"</tr>").join("");
    return `<div class="tablewrap"><table class="${headers.length?"labelled":""}">${head}<tbody>${body}</tbody></table></div>`;
  }
  const ref = (icono,titulo,rows) => ({
    icono,titulo,group:"N4",
    html:table(rows)
  });
  N5.data.reference.unshift(
    ref("動","Formas del verbo",[
      "Forma|Grupo I|Grupo II|Irregulares","Diccionario|書く|見る|する・来る","Potencial|書ける|見られる|できる・来られる",
      "Volitiva|書こう|見よう|しよう・来よう","Condicional|書けば|見れば|すれば・来れば","Pasiva|書かれる|見られる|される・来られる",
      "Causativa|書かせる|見させる|させる・来させる","Imperativo|書け|見ろ|しろ・来い","Prohibición|書くな|見るな|するな・来るな"]),
    ref("対","Transitivos e intransitivos",[
      "Cambio de estado|Acción de una persona","ドアが開く|ドアを開ける","窓が閉まる|窓を閉める","電気が消える|電気を消す",
      "皿が割れる|皿を割る","服が汚れる|服を汚す","時計が壊れる|時計を壊す","木が倒れる|木を倒す","鍵が見つかる|鍵を見つける"]),
    ref("時","Fases de la acción",[
      "するところ|A punto de hacerlo","しているところ|En plena acción","したところ|Recién terminado","したばかり|Reciente según el hablante",
      "しておく|Prepararlo de antemano","してある|Resultado de una acción intencional","してしまう|Terminarlo o lamentar haberlo hecho","まだしていない|Sigue pendiente"]),
    ref("仮","Cuatro condicionales",[
      "と|Consecuencia regular|春になると暖かくなる。","ば|Condición suficiente|安ければ買います。","たら|Una vez que ocurra|着いたら電話して。","なら|Retomar un supuesto|旅行なら京都がいい。"]),
    ref("伝","Impresión, noticia y certeza",[
      "雨が降りそうだ|Parece inminente por lo que veo.","雨が降るそうだ|Me han dicho que lloverá.","雨が降るようだ|Lo deduzco de varios indicios.","雨が降るはずだ|Es lo lógico según mi información.",
      "雨が降るかもしれない|Es una posibilidad.","雨が降るでしょう|Pronóstico probable."]),
    ref("敬","Respeto y humildad",[
      "Neutro|Respeto por otro|Humildad propia","行く・来る|いらっしゃる|参る・伺う","いる|いらっしゃる|おる","見る|ご覧になる|拝見する",
      "食べる・飲む|召し上がる|いただく","する|なさる|いたす","言う|おっしゃる|申す","知っている|ご存じです|存じております"]),
    ref("礼","Favores y peticiones",[
      "〜てあげる|Hago un favor a otra persona.","〜てくれる|Alguien me hace un favor.","〜てもらう|Recibo la ayuda de alguien.","〜てくださる|Elevo a quien me ayuda.",
      "〜ていただく|Me sitúo como receptor humilde.","〜ていただけませんか|Pido un favor con cortesía.","〜させていただけませんか|Pido permiso para hacer algo."]),
    ref("因","Causas, fines y contraste",[
      "〜から|Justificación directa","〜ので|Causa explicativa","〜て・〜なくて|Causa de un sentimiento o incapacidad","〜ために|Objetivo voluntario",
      "〜ように|Resultado buscado o capacidad","辞書形＋のに使う|Uso de una herramienta","普通形＋のに|Contraste inesperado","〜場合は|Instrucciones para un supuesto"]));
}
