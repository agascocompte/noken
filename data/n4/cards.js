if (N5.level==="n4"){
  const d=N5.data;
  const adjectives=`
感情
嬉しい うれしい contento|悲しい かなしい triste|寂しい さびしい solitario|恥ずかしい はずかしい avergonzado|怖い こわい aterrador|恐ろしい おそろしい espantoso|懐かしい なつかしい nostálgico|楽しい たのしい divertido|苦しい くるしい angustioso|つまらない つまらない aburrido|眠い ねむい soñoliento|痛い いたい doloroso|心配 しんぱい preocupado|安心 あんしん tranquilo|残念 ざんねん lamentable|幸せ しあわせ feliz|不安 ふあん inquieto|嫌 いや desagradable
性格
優しい やさしい amable|厳しい きびしい estricto|偉い えらい admirable|おとなしい おとなしい dócil|まじめ まじめ serio y aplicado|熱心 ねっしん entusiasta|親切 しんせつ atento|丁寧 ていねい cuidadoso|正直 しょうじき honrado|失礼 しつれい descortés|立派 りっぱ magnífico|変 へん extraño|上手 じょうず hábil|下手 へた torpe|苦手 にがて poco hábil|得意 とくい bueno en algo|元気 げんき enérgico|丈夫 じょうぶ robusto|一生懸命 いっしょうけんめい dedicado
物
硬い かたい duro|柔らかい やわらかい blando|厚い あつい grueso en espesor|薄い うすい fino o suave|濃い こい intenso|太い ふとい grueso de diámetro|細い ほそい delgado|軽い かるい ligero|重い おもい pesado|丸い まるい redondo|四角い しかくい cuadrado|深い ふかい profundo|浅い あさい poco profundo|細かい こまかい minucioso o menudo|汚い きたない sucio|美しい うつくしい hermoso|きれい きれい limpio o bonito|複雑 ふくざつ complejo|簡単 かんたん sencillo|珍しい めずらしい poco común|素晴らしい すばらしい excelente|美味しい おいしい delicioso|まずい まずい de mal sabor|うまい うまい sabroso o hábil|甘い あまい dulce|辛い からい picante|苦い にがい amargo|酸っぱい すっぱい ácido|涼しい すずしい fresco|暖かい あたたかい cálido
状況
危ない あぶない peligroso|危険 きけん arriesgado|安全 あんぜん seguro|必要 ひつよう necesario|十分 じゅうぶん suficiente|無理 むり imposible|不便 ふべん incómodo|便利 べんり práctico|自由 じゆう libre|不思議 ふしぎ misterioso|適当 てきとう apropiado|普通 ふつう corriente|特別 とくべつ especial|大切 たいせつ importante|大事 だいじ valioso|大変 たいへん duro de hacer|楽 らく cómodo|うるさい うるさい ruidoso|静か しずか silencioso|おかしい おかしい raro o gracioso|ひどい ひどい terrible|正しい ただしい correcto|難しい むずかしい difícil|易しい やさしい fácil|良い いい bueno|悪い わるい malo|忙しい いそがしい ocupado|暇 ひま desocupado
`;
  const categories={感情:"Emociones",性格:"Carácter",物:"Propiedades",状況:"Situaciones"};
  let categoria;
  d.adjectives=[];
  for(const row of adjectives.trim().split("\n")){
    if(categories[row]) {categoria=categories[row];continue;}
    for(const entry of row.split("|")){
      const [kanji,kana,...meaning]=entry.split(" ");
      const tipo=kanji.endsWith("い") && kanji!=="きれい" ? "i" : "na";
      d.adjectives.push({kanji,kana,tipo,categoria,es:meaning.join(" "),romaji:N5.romaji(kana)});
    }
  }
  d.adjectiveRelations={
    sinonimos:[
      ["怖い","恐ろしい","恐ろしい suele expresar un temor más intenso."],
      ["危ない","危険","危険 es frecuente en avisos y escritos."],
      ["親切","優しい","La ayuda concreta frente a la amabilidad de carácter."],
      ["大事","大切","Ambos expresan que algo importa o merece cuidado."],
      ["素晴らしい","立派","立派 también elogia una conducta ejemplar."],
      ["美しい","きれい","きれい también significa limpio."],
      ["美味しい","うまい","うまい es más coloquial y también significa hábil."],
      ["上手","得意","得意 se usa para los puntos fuertes propios."],
      ["下手","苦手","苦手 suaviza una valoración negativa."],
      ["簡単","易しい","簡単 también describe algo poco elaborado."],
      ["変","おかしい","おかしい puede indicar que algo hace gracia."],
      ["不安","心配","La inquietud puede carecer de un objeto concreto."],
      ["静か","おとなしい","Para una persona, おとなしい sugiere docilidad."],
      ["不思議","珍しい","Lo misterioso puede ser poco habitual."]
    ],
    antonimos:`嬉しい 悲しい|楽しい つまらない|安心 不安|優しい 厳しい|上手 下手|得意 苦手|硬い 柔らかい|厚い 薄い|濃い 薄い|太い 細い|軽い 重い|深い 浅い|きれい 汚い|複雑 簡単|美味しい まずい|危険 安全|便利 不便|普通 特別|大変 楽|うるさい 静か|難しい 易しい|良い 悪い|忙しい 暇`.split("|").map(x=>x.split(" "))
  };
  // Lecturas habituales. El ejemplo puede emplear otra lectura del mismo carácter.
  const cards=`
Vida cotidiana
家 カ いえ casa 家族 かぞく familia
族 ゾク - clan 家族 かぞく familia
親 シン おや progenitor 両親 りょうしん padres
兄 ケイ あに hermano_mayor 兄弟 きょうだい hermanos
弟 テイ おとうと hermano_menor 弟 おとうと hermano_menor
姉 シ あね hermana_mayor 姉妹 しまい hermanas
妹 マイ いもうと hermana_menor 妹 いもうと hermana_menor
私 シ わたし yo 私立 しりつ privado
自 ジ みずか・ら propio 自分 じぶん uno_mismo
主 シュ ぬし dueño 主人公 しゅじんこう protagonista
夫 フ おっと marido 夫婦 ふうふ matrimonio
妻 サイ つま esposa 妻 つま esposa
犬 ケン いぬ perro 子犬 こいぬ cachorro
鳥 チョウ とり ave 小鳥 ことり pajarito
魚 ギョ さかな pez 魚 さかな pescado
肉 ニク - carne 牛肉 ぎゅうにく ternera
牛 ギュウ うし vaca 牛乳 ぎゅうにゅう leche
米 ベイ こめ arroz 米 こめ arroz_sin_cocer
茶 チャ - té 紅茶 こうちゃ té_negro
飯 ハン めし comida ご飯 ごはん arroz_cocido
料 リョウ - tarifa 料理 りょうり cocina
理 リ - razón 理由 りゆう motivo
味 ミ あじ sabor 意味 いみ significado
服 フク - ropa 洋服 ようふく ropa_occidental
洋 ヨウ - occidental 洋室 ようしつ habitación_occidental
室 シツ むろ sala 教室 きょうしつ aula
屋 オク や tienda 本屋 ほんや librería
台 ダイ - base 台所 だいどころ cocina
所 ショ ところ lugar 住所 じゅうしょ dirección
住 ジュウ す・む residir 住む すむ vivir
場 ジョウ ば lugar 場所 ばしょ sitio
門 モン かど portal 専門 せんもん especialidad
紙 シ かみ papel 手紙 てがみ carta
字 ジ あざ carácter 漢字 かんじ carácter_chino
色 ショク いろ color 景色 けしき paisaje
赤 セキ あか rojo 赤ちゃん あかちゃん bebé
青 セイ あお azul 青空 あおぞら cielo_azul
黒 コク くろ negro 黒い くろい negro
Cuerpo y naturaleza
体 タイ からだ cuerpo 体育館 たいいくかん polideportivo
心 シン こころ corazón 安心 あんしん tranquilidad
頭 トウ あたま cabeza 頭 あたま cabeza
顔 ガン かお cara 笑顔 えがお sonrisa
目 モク め ojo 目的 もくてき objetivo
耳 ジ みみ oído 耳 みみ oreja
口 コウ くち boca 出口 でぐち salida
手 シュ て mano 手袋 てぶくろ guantes
足 ソク あし pie 足りる たりる bastar
力 リョク ちから fuerza 電力 でんりょく energía_eléctrica
病 ビョウ や・む enfermedad 病気 びょうき enfermedad
院 イン - institución 病院 びょういん hospital
医 イ - medicina 医者 いしゃ médico
者 シャ もの persona 医者 いしゃ médico
薬 ヤク くすり medicamento 薬局 やっきょく farmacia
死 シ し・ぬ muerte 死ぬ しぬ morir
海 カイ うみ mar 海外 かいがい extranjero
空 クウ そら cielo 空港 くうこう aeropuerto
風 フウ かぜ viento 台風 たいふう tifón
雪 セツ ゆき nieve 大雪 おおゆき nevada
春 シュン はる primavera 春休み はるやすみ vacaciones_de_primavera
夏 カ なつ verano 夏休み なつやすみ vacaciones_de_verano
秋 シュウ あき otoño 秋 あき otoño
冬 トウ ふゆ invierno 冬休み ふゆやすみ vacaciones_de_invierno
花 カ はな flor 花火 はなび fuegos_artificiales
林 リン はやし arboleda 林 はやし arboleda
森 シン もり bosque 森林 しんりん bosque
地 チ・ジ - tierra 地震 じしん terremoto
池 チ いけ estanque 池 いけ estanque
田 デン た arrozal 田んぼ たんぼ arrozal
野 ヤ の campo 野菜 やさい verdura
菜 サイ な verdura 野菜 やさい verdura
光 コウ ひかり luz 観光 かんこう turismo
星 セイ ほし estrella 星 ほし estrella
音 オン おと sonido 音楽 おんがく música
声 セイ こえ voz 大声 おおごえ voz_alta
朝 チョウ あさ mañana 今朝 けさ esta_mañana
昼 チュウ ひる mediodía 昼間 ひるま durante_el_día
夜 ヤ よる noche 今夜 こんや esta_noche
夕 セキ ゆう atardecer 夕方 ゆうがた tarde
晩 バン - noche 今晩 こんばん esta_noche
Estudio y trabajo
勉 ベン - esfuerzo 勉強 べんきょう estudio
強 キョウ つよ・い fuerte 強い つよい fuerte
弱 ジャク よわ・い débil 弱い よわい débil
教 キョウ おし・える enseñar 教室 きょうしつ aula
習 シュウ なら・う aprender 習慣 しゅうかん costumbre
練 レン ね・る practicar 練習 れんしゅう práctica
試 シ ため・す probar 試験 しけん examen
験 ケン - prueba 経験 けいけん experiencia
問 モン と・う preguntar 問題 もんだい problema
題 ダイ - tema 宿題 しゅくだい deberes
答 トウ こた・える responder 答え こたえ respuesta
文 ブン ふみ texto 作文 さくぶん redacción
漢 カン - chino 漢字 かんじ kanji
英 エイ - inglés 英語 えいご inglés
語 ゴ かた・る idioma 日本語 にほんご japonés
図 ズ・ト はか・る plano 地図 ちず mapa
館 カン やかた edificio 図書館 としょかん biblioteca
研 ケン と・ぐ estudiar 研究 けんきゅう investigación
究 キュウ きわ・める investigar 研究室 けんきゅうしつ despacho_de_investigación
計 ケイ はか・る calcular 時計 とけい reloj
画 ガ・カク - imagen 映画 えいが película
映 エイ うつ・る proyectar 映画館 えいがかん cine
楽 ガク・ラク たの・しい disfrute 音楽 おんがく música
歌 カ うた canción 歌手 かしゅ cantante
写 シャ うつ・す copiar 写真 しゃしん foto
真 シン ま verdadero 写真 しゃしん fotografía
意 イ - intención 意見 いけん opinión
思 シ おも・う pensar 思う おもう pensar
考 コウ かんが・える reflexionar 考える かんがえる considerar
知 チ し・る conocer 知らせ しらせ aviso
説 セツ と・く explicar 説明 せつめい explicación
明 メイ あか・るい claro 発明 はつめい invento
社 シャ やしろ sociedad 会社 かいしゃ empresa
会 カイ あ・う reunirse 会議 かいぎ reunión
員 イン - miembro 社員 しゃいん empleado
仕 シ つか・える servir 仕事 しごと trabajo
事 ジ こと asunto 事故 じこ accidente
工 コウ - industria 工場 こうじょう fábrica
業 ギョウ わざ ocupación 授業 じゅぎょう clase
作 サク つく・る crear 作品 さくひん obra
店 テン みせ comercio 店員 てんいん dependiente
売 バイ う・る vender 売り場 うりば sección_de_venta
買 バイ か・う comprar 買い物 かいもの compra
貸 タイ か・す prestar 貸す かす prestar
借 シャク か・りる pedir_prestado 借りる かりる tomar_prestado
銀 ギン - plata 銀行 ぎんこう banco
有 ユウ あ・る tener 有名 ゆうめい famoso
代 ダイ か・わる sustituir 時代 じだい época
用 ヨウ もち・いる uso 用事 ようじ asunto
便 ベン・ビン たよ・り conveniencia 便利 べんり práctico
利 リ き・く beneficio 利用 りよう uso
Acciones y viajes
動 ドウ うご・く moverse 動物 どうぶつ animal
物 ブツ もの cosa 荷物 にもつ equipaje
運 ウン はこ・ぶ transportar 運転 うんてん conducción
転 テン ころ・ぶ girar 自転車 じてんしゃ bicicleta
乗 ジョウ の・る subir 乗り物 のりもの vehículo
降 コウ お・りる bajar 降りる おりる bajarse
走 ソウ はし・る correr 走る はしる correr
歩 ホ ある・く andar 散歩 さんぽ paseo
泳 エイ およ・ぐ nadar 水泳 すいえい natación
旅 リョ たび viaje 旅館 りょかん posada
道 ドウ みち camino 水道 すいどう agua_corriente
駅 エキ - estación 駅員 えきいん empleado_de_estación
町 チョウ まち población 町 まち pueblo
村 ソン むら aldea 村 むら aldea
市 シ いち ciudad 市役所 しやくしょ ayuntamiento
都 ト みやこ capital 都会 とかい ciudad
京 キョウ - capital 京都 きょうと Kioto
県 ケン - prefectura 県庁 けんちょう gobierno_prefectural
世 セイ よ generación 世界 せかい mundo
界 カイ - mundo 世界 せかい mundo
近 キン ちか・い cerca 最近 さいきん recientemente
遠 エン とお・い lejos 遠足 えんそく excursión
通 ツウ とお・る pasar 通う かよう acudir_regularmente
送 ソウ おく・る enviar 放送 ほうそう emisión
持 ジ も・つ sostener 気持ち きもち sentimiento
待 タイ ま・つ esperar 待つ まつ esperar
着 チャク つ・く llegar 到着 とうちゃく llegada
帰 キ かえ・る regresar 帰国 きこく regreso_al_país
起 キ お・きる levantarse 起きる おきる levantarse
寝 シン ね・る dormir 寝室 しんしつ dormitorio
開 カイ あ・く abrir 開ける あける abrir
閉 ヘイ し・まる cerrar 閉じる とじる cerrar
始 シ はじ・まる comenzar 始める はじめる empezar
終 シュウ お・わる terminar 終わり おわり final
止 シ と・まる parar 中止 ちゅうし cancelación
切 セツ き・る cortar 切符 きっぷ billete
使 シ つか・う utilizar 使い方 つかいかた modo_de_uso
洗 セン あら・う lavar 洗濯 せんたく colada
引 イン ひ・く tirar 引き出し ひきだし cajón
押 オウ お・す pulsar 押す おす empujar
立 リツ た・つ levantarse 役に立つ やくにたつ ser_útil
座 ザ すわ・る sentarse 座る すわる sentarse
急 キュウ いそ・ぐ apresurarse 急行 きゅうこう tren_rápido
発 ハツ - salir 出発 しゅっぱつ salida
集 シュウ あつ・まる reunirse 集合 しゅうごう reunión
建 ケン た・てる construir 建物 たてもの edificio
住 ジュウ す・む habitar 住所 じゅうしょ domicilio
Cualidades y tiempo
正 セイ ただ・しい correcto 正月 しょうがつ Año_Nuevo
早 ソウ はや・い temprano 早朝 そうちょう madrugada
速 ソク はや・い rápido 速度 そくど velocidad
遅 チ おそ・い lento 遅れる おくれる retrasarse
広 コウ ひろ・い amplio 広い ひろい ancho
狭 キョウ せま・い estrecho 狭い せまい estrecho
重 ジュウ おも・い pesado 重さ おもさ peso
軽 ケイ かる・い ligero 軽い かるい ligero
安 アン やす・い barato 安全 あんぜん seguridad
悪 アク わる・い malo 悪い わるい malo
好 コウ す・き gusto 好き すき gustar
特 トク - especial 特に とくに especialmente
別 ベツ わか・れる separar 特別 とくべつ especial
不 フ - negación 不便 ふべん incómodo
同 ドウ おな・じ igual 同じ おなじ igual
少 ショウ すこ・し poco 少し すこし un_poco
多 タ おお・い mucho 多い おおい abundante
太 タイ ふと・い grueso 太陽 たいよう sol
細 サイ ほそ・い fino 細い ほそい delgado
暗 アン くら・い oscuro 暗い くらい oscuro
暑 ショ あつ・い caluroso 暑い あつい caluroso
寒 カン さむ・い frío 寒い さむい frío_ambiental
新 シン あたら・しい nuevo 新聞 しんぶん periódico
古 コ ふる・い antiguo 古い ふるい antiguo
短 タン みじか・い corto 短い みじかい corto
長 チョウ なが・い largo 社長 しゃちょう director
元 ゲン もと origen 元気 げんき energía
全 ゼン すべ・て todo 全部 ぜんぶ todo
毎 マイ - cada 毎週 まいしゅう cada_semana
週 シュウ - semana 来週 らいしゅう semana_próxima
曜 ヨウ - día_semanal 土曜日 どようび sábado
度 ド たび vez 今度 こんど próxima_vez
回 カイ まわ・る vuelta 一回 いっかい una_vez
次 ジ つぎ siguiente 次回 じかい próxima_ocasión
方 ホウ かた dirección 方法 ほうほう método
以 イ - desde 以上 いじょう como_mínimo
最 サイ もっと・も máximo 最近 さいきん recientemente
`;
  let tema;
  const index=new Map();
  for(const line of cards.trim().split("\n")){
    if(!/^[一-鿿]/.test(line)){tema=line;continue;}
    const [kanji,on,kun,significado,palabra,lectura,es]=line.split(" ");
    if(!index.has(kanji))index.set(kanji,{kanji,on,kun:kun==="-"?"":kun,tema,significado:significado.replaceAll("_"," "),ejemplos:[]});
    index.get(kanji).ejemplos.push({palabra,lectura,es:es.replaceAll("_"," ")});
  }
  d.kanji=[...index.values()];
}
