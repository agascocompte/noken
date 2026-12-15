// Diccionario, lectura, grupo y partícula del ejemplo, glosa, complemento.
{
  const corpus = `
26
見る みる 2を observar 様子を
紹介する しょうかいする 3を presentar 友人を
手伝う てつだう 1を echar_una_mano 引っ越しを
間に合う まにあう 1に llegar_a_tiempo 授業に
診る みる 2を examinar_a_un_paciente 患者を
探す さがす 1を buscar 鍵を
捜す さがす 1を buscar_a_un_desaparecido 迷子を
遅れる おくれる 2に llegar_tarde 授業に
間に合う まにあう 1に llegar_a_tiempo 電車に
やる やる 1を hacer 宿題を
参加する さんかする 3に participar 大会に
申し込む もうしこむ 1に inscribirse 講座に
片付く かたづく 1が quedar_ordenado 部屋が
出す だす 1を sacar_la_basura ごみを
連絡する れんらくする 3に contactar 先生に
27
作る つくる 1を fabricar 家具を
泳ぐ およぐ 1— nadar ゆっくり
飼う かう 1を criar_un_animal 犬を
建てる たてる 2を construir 家を
走る はしる 1を recorrer_corriendo 公園を
取る とる 1を tomarse_un_descanso 休みを
見える みえる 2が verse 山が
聞こえる きこえる 2が oírse 音が
できる できる 2が construirse 駅が
開く ひらく 1を organizar_un_evento 教室を
28
売れる うれる 2が venderse パンが
踊る おどる 1を bailar ダンスを
噛む かむ 1を masticar ガムを
選ぶ えらぶ 1を elegir 服を
通う かよう 1に acudir_regularmente 学校に
メモする めもする 3を tomar_nota 住所を
誘う さそう 1を invitar 友達を
29
開く あく 1が abrirse ドアが
閉まる しまる 1が cerrarse 窓が
付く つく 1が encenderse 電気が
消える きえる 2が apagarse 火が
壊れる こわれる 2が averiarse 時計が
割れる われる 2が romperse_en_pedazos 皿が
折れる おれる 2が partirse 枝が
破れる やぶれる 2が rasgarse 紙が
汚れる よごれる 2が ensuciarse 靴が
付く つく 1が quedar_adherido 泥が
外れる はずれる 2が soltarse ボタンが
止まる とまる 1が pararse 車が
間違える まちがえる 2を equivocarse_de 道を
落とす おとす 1を dejar_caer 財布を
掛かる かかる 1が estar_echado_el_cerrojo 鍵が
拭く ふく 1を limpiar_con_un_paño 机を
取り替える とりかえる 2を reemplazar 電池を
30
貼る はる 1を pegar 切手を
掛ける かける 2を colgar コートを
飾る かざる 1を decorar 部屋を
並べる ならべる 2を alinear 椅子を
植える うえる 2を plantar 木を
戻す もどす 1を devolver_a_su_sitio 本を
まとめる まとめる 2を reunir 意見を
しまう しまう 1を guardar 服を
決める きめる 2を decidir 日を
予習する よしゅうする 3を preparar_la_lección 漢字を
復習する ふくしゅうする 3を repasar 文法を
生活する せいかつする 3で vivir_en 日本で
31
始まる はじまる 1が comenzar 式が
続ける つづける 2を continuar 勉強を
見つける みつける 2を encontrar 仕事を
受ける うける 2を presentarse_a_un_examen 試験を
入学する にゅうがくする 3に ingresar_en_un_centro 大学に
卒業する そつぎょうする 3を graduarse 高校を
出席する しゅっせきする 3に asistir 会議に
休憩する きゅうけいする 3で hacer_una_pausa ここで
残る のこる 1に quedarse 会社に
32
休む やすむ 1を faltar_a 会社を
受ける うける 2を someterse_a 検査を
運動する うんどうする 3で hacer_ejercicio 公園で
成功する せいこうする 3に tener_éxito 実験に
失敗する しっぱいする 3に fracasar 試験に
合格する ごうかくする 3に aprobar 試験に
戻る もどる 1に regresar 家に
晴れる はれる 2が despejarse 空が
曇る くもる 1が nublarse 空が
吹く ふく 1が soplar 風が
治る なおる 1が curarse 風邪が
直る なおる 1が volver_a_funcionar 時計が
続く つづく 1が prolongarse 雨が
引く ひく 1を resfriarse 風邪を
冷やす ひやす 1を enfriar 水を
込む こむ 1が congestionarse 道が
無理する むりする 3で esforzarse_demasiado 仕事で
困る こまる 1に tener_problemas_con 生活に
33
頑張る がんばる 1— esforzarse もっと
騒ぐ さわぐ 1で alborotar 教室で
逃げる にげる 2から huir 火事から
騒ぐ さわぐ 1で hacer_ruido 廊下で
諦める あきらめる 2を renunciar_a 夢を
投げる なげる 2を lanzar ボールを
守る まもる 1を respetar 約束を
上げる あげる 2を levantar 手を
下げる さげる 2を bajar_el_nivel_de 音量を
伝える つたえる 2を transmitir 伝言を
注意する ちゅういする 3に prestar_atención 車に
外す はずす 1を ausentarse_del_puesto 席を
34
する する 3を realizar 運動を
立てる たてる 2を preparar_té_ceremonial お茶を
磨く みがく 1を cepillar 歯を
組み立てる くみたてる 2を montar 家具を
折る おる 1を doblar 紙を
気が付く きがつく 1に darse_cuenta 間違いに
つける つける 2を mojar_en_salsa しょうゆを
見つかる みつかる 1が aparecer_algo_perdido 鍵が
質問する しつもんする 3に preguntar 先生に
さす さす 1を abrir_un_paraguas 傘を
煮る にる 2を cocer 野菜を
35
治る なおる 1が curarse 病気が
押す おす 1を pulsar ボタンを
咲く さく 1が florecer 花が
変わる かわる 1が cambiar 色が
困る こまる 1に estar_en_apuros お金に
付ける つける 2を marcar 丸を
拾う ひろう 1を recoger_del_suelo ごみを
掛かる かかる 1が recibir_una_llamada 電話が
36
利用する りようする 3を utilizar バスを
届く とどく 1が llegar_un_envío 荷物が
出る でる 2に participar_en_una_prueba 試合に
打つ うつ 1を teclear 文字を
貯金する ちょきんする 3を ahorrar お金を
太る ふとる 1— engordar 少し
痩せる やせる 2— adelgazar 少し
過ぎる すぎる 2を sobrepasar 九時を
慣れる なれる 2に acostumbrarse 日本の生活に
腐る くさる 1が pudrirse 肉が
37
褒める ほめる 2を elogiar 子供を
叱る しかる 1を regañar 息子を
誘う さそう 1を invitar 同僚を
招待する しょうたいする 3を invitar_formalmente 先生を
頼む たのむ 1を encargar 仕事を
起こす おこす 1を despertar_a_alguien 弟を
壊す こわす 1を romper おもちゃを
汚す よごす 1を manchar 服を
踏む ふむ 1を pisar 足を
盗む ぬすむ 1を robar お金を
輸出する ゆしゅつする 3を exportar 車を
輸入する ゆにゅうする 3を importar 石油を
翻訳する ほんやくする 3を traducir 小説を
発明する はつめいする 3を inventar 機械を
発見する はっけんする 3を descubrir 星を
建てる たてる 2を edificar ビルを
行う おこなう 1を llevar_a_cabo 式を
38
育てる そだてる 2を criar 子供を
運ぶ はこぶ 1を transportar 荷物を
亡くなる なくなる 1が fallecer 祖父が
入院する にゅういんする 3に ingresar_en_un_hospital 病院に
退院する たいいんする 3を salir_del_hospital 病院を
入れる いれる 2を encender_un_aparato 電源を
切る きる 1を desconectar 電源を
掛ける かける 2を cerrar_con_llave 鍵を
整理する せいりする 3を ordenar 書類を
押す おす 1を estampar 判子を
似る にる 2に parecerse 父に
39
ぶつかる ぶつかる 1に chocar 車に
遅刻する ちこくする 3に llegar_con_retraso 授業に
答える こたえる 2に responder 質問に
倒れる たおれる 2が desplomarse 木が
焼ける やける 2が quemarse 家が
通る とおる 1を pasar_por 橋を
死ぬ しぬ 1が morir 魚が
びっくりする びっくりする 3に sorprenderse 音に
がっかりする がっかりする 3に decepcionarse 結果に
安心する あんしんする 3— tranquilizarse やっと
けんかする けんかする 3と pelearse 兄と
離婚する りこんする 3と divorciarse 夫と
太る ふとる 1— ganar_peso 少し
40
調べる しらべる 2を averiguar 時間を
試す ためす 1を probar_un_método 方法を
数える かぞえる 2を contar 人数を
測る はかる 1を medir 長さを
量る はかる 1を pesar 重さを
確かめる たしかめる 2を comprobar 住所を
合う あう 1が ser_de_la_talla_correcta サイズが
出発する しゅっぱつする 3を partir 空港を
到着する とうちゃくする 3に llegar_a_destino 駅に
酔う よう 1に marearse 車に
41
いただく いただく 1を recibir_con_humildad 花を
くださる くださる 1を darme_con_respeto 本を
やる やる 1を dar_a_un_animal 餌を
上げる あげる 2を subir_el_nivel_de 音を
下げる さげる 2を bajar 温度を
親切にする しんせつにする 3に tratar_con_amabilidad 友達に
いじめる いじめる 2を acosar 弟を
助ける たすける 2を ayudar 人を
暮らす くらす 1で vivir_en_un_lugar 村で
42
並べる ならべる 2を disponer_en_fila 皿を
混ぜる まぜる 2を mezclar 材料を
包む つつむ 1を envolver 贈り物を
沸かす わかす 1を hervir_agua 湯を
混ぜる まぜる 2を mezclar 卵を
計算する けいさんする 3を calcular 費用を
並ぶ ならぶ 1に hacer_cola 列に
役に立つ やくにたつ 1に ser_útil 勉強に
飼う かう 1を tener_una_mascota 猫を
43
上がる あがる 1が subir 気温が
増える ふえる 2が aumentar 人口が
減る へる 1が disminuir 仕事が
上がる あがる 1が subir_el_precio 値段が
下がる さがる 1が descender 気温が
切れる きれる 2が romperse_un_hilo 糸が
取れる とれる 2が desprenderse ボタンが
落ちる おちる 2が caerse 財布が
なくなる なくなる 1が acabarse お金が
笑う わらう 1— reír 声を出して
泣く なく 1— llorar 大きな声で
44
泣く なく 1— llorar 一人で
笑う わらう 1— reír みんなで
乾く かわく 1が secarse 洗濯物が
濡れる ぬれる 2が mojarse 髪が
滑る すべる 1で resbalar 氷の上で
起きる おきる 2が suceder 事故が
調節する ちょうせつする 3を regular 温度を
45
信じる しんじる 2を creer 話を
キャンセルする きゃんせるする 3を cancelar 予約を
知らせる しらせる 2を avisar 日時を
優勝する ゆうしょうする 3で ganar_un_campeonato 大会で
始まる はじまる 1が iniciarse 会議が
46
出かける でかける 2に salir_a 買い物に
渡す わたす 1を entregar 書類を
帰ってくる かえってくる 3に volver_a_casa 家に
出る でる 2が salir_un_autobús バスが
届く とどく 1が llegar_una_carta 手紙が
入学する にゅうがくする 3に empezar_los_estudios 大学に
卒業する そつぎょうする 3を terminar_los_estudios 大学を
焼く やく 1を hornear パンを
焼ける やける 2が quedar_hecho パンが
向かう むかう 1に dirigirse 駅に
付く つく 1が encenderse 火が
47
集まる あつまる 1が reunirse 人が
別れる わかれる 2と separarse 友達と
鳴る なる 1が sonar ベルが
聞こえる きこえる 2が oírse 声が
する する 3が percibirse_un_olor 匂いが
婚約する こんやくする 3と comprometerse 彼と
知り合う しりあう 1と conocerse 彼女と
亡くなる なくなる 1が fallecer 祖母が
燃える もえる 2が arder 紙が
48
下ろす おろす 1を bajar_un_objeto 荷物を
届ける とどける 2を hacer_llegar 手紙を
世話をする せわをする 3の cuidar 犬の
録音する ろくおんする 3を grabar_audio 会話を
楽しむ たのしむ 1を disfrutar 旅行を
49
出張する しゅっちょうする 3に viajar_por_trabajo 海外に
利用する りようする 3を utilizar 図書館を
勤める つとめる 2に trabajar_para 銀行に
掛ける かける 2に sentarse 椅子に
過ごす すごす 1を pasar_el_tiempo 休日を
いらっしゃる いらっしゃる 1に ir_venir_o_estar_con_respeto こちらに
召し上がる めしあがる 1を comer_o_beber_con_respeto お茶を
おっしゃる おっしゃる 1を decir_con_respeto ご意見を
なさる なさる 1を hacer_con_respeto 何を
ご覧になる ごらんになる 1を ver_con_respeto 映画を
挨拶する あいさつする 3に saludar 先生に
50
案内する あんないする 3を guiar 町を
参る まいる 1に ir_o_venir_con_humildad 明日そちらに
おる おる 1に estar_con_humildad 事務所に
いただく いただく 1を comer_o_beber_con_humildad お茶を
申す もうす 1と llamarse_con_humildad 山田と
いたす いたす 1を hacer_con_humildad 準備を
拝見する はいけんする 3を ver_con_humildad 資料を
存じる ぞんじる 2を saber_con_humildad お名前を
伺う うかがう 1に visitar_con_humildad 先生のお宅に
お目にかかる おめにかかる 1に encontrarse_con_respeto 先生に
入れる いれる 2を preparar_una_bebida コーヒーを
用意する よういする 3を preparar 会場を
感謝する かんしゃする 3に agradecer 皆様に
`;
  const forms = (kana, grupo) => {
    const base = kana.slice(0,-1);
    if (grupo === 3) {
      const prefix = kana.slice(0,-2);
      return (kana.endsWith("くる")
        ? ["きます","きて","きた","こない","こられる","こよう","くれば","こられる","こさせる"]
        : ["します","して","した","しない","できる","しよう","すれば","される","させる"]).map(s => prefix+s);
    }
    if (grupo === 2) return ["ます","て","た","ない","られる","よう","れば","られる","させる"].map(s=>base+s);
    const i = "うくぐすつぬぶむる".indexOf(kana.at(-1));
    if(i < 0) throw Error(kana);
    const a=base+"わかがさたなばまら"[i], e=base+"えけげせてねべめれ"[i];
    const te=base+["って","いて","いで","して","って","んで","んで","んで","って"][i];
    const honorific = ["くださる","なさる","おっしゃる","いらっしゃる"].includes(kana);
    return [base+(honorific?"い":"いきぎしちにびみり"[i])+"ます",te,te.replace(/て$/,"た").replace(/で$/,"だ"),
      a+"ない",e+"る",base+"おこごそとのぼもろ"[i]+"う",e+"ば",a+"れる",a+"せる"];
  };
  const verbs = new Map();
  let lesson;
  for (const row of corpus.trim().split("\n")) {
    if (/^\d+$/.test(row)) { lesson=+row; continue; }
    const [kanji,kana,code,meaning,context] = row.split(" ");
    const id = kanji+"|"+kana, grupo=+code[0], es=meaning.replaceAll("_"," ");
    const part=code.slice(1), particula=part==="—"?part:"〜"+part;
    const [masu,te,ta,nai,potencial,volitivo,condicional,pasiva,causativa]=forms(kana,grupo);
    const ejemplo = context+(kanji==="似る"?"にています":masu)+(context==="何を"?"か。":"。");
    if (verbs.has(id)) {
      const v=verbs.get(id);
      if (!v.lecciones.includes(lesson)) v.lecciones.push(lesson);
      if (!v.es.includes(es)) v.es+=" / "+es;
      if (!v.particula.includes(particula)) v.particula+="／"+particula;
      if(!v.ejemplo.includes(ejemplo)) v.ejemplo+=" "+ejemplo;
      continue;
    }
    verbs.set(id,{kanji,kana,grupo,es,particula,ejemplo,masu,te,ta,nai,potencial,volitivo,condicional,pasiva,causativa,
      lecciones:[lesson], irregularEn:grupo===1 && masu.endsWith("います") && kana.endsWith("る")?["masu"]:[]});
  }
  N5.conjugate = forms;
  N5.catalog.n4.verbs=[...verbs.values()];
  for (const v of N5.catalog.n4.verbs) {
    if(["できる","見える","聞こえる","分かる","似る","亡くなる"].includes(v.kanji)) {
      v.potencial="—";
      v.pasiva="—";
    }
  }
}
