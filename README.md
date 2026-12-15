# Nōken — Guía de estudio

Guía de estudio para N5 (lecciones 1–25) y N4 (26–50). Abre `index.html`
y cambia de nivel en la cabecera. Los enlaces anteriores conservan N5.
El parámetro `?nivel=n4` va antes de la ruta, por ejemplo
`index.html?nivel=n4#/gramatica/l36`. El progreso se guarda por nivel en el navegador.

### Contenido de N4

La secuencia sigue el índice de Minna no Nihongo 初級 II, segunda edición.
Es una guía independiente en español con ejemplos propios, selección de léxico
y material de repaso. La correspondencia de todas las palabras con su lección
de primera aparición está pendiente de cotejo con el volumen de traducción.
Los simulacros tienen 92 preguntas originales por intento con tiempos de
25, 55 y 35 minutos. Las lecturas, la selección de kanji y el porcentaje
de aciertos son orientativos. La audición usa la voz japonesa del navegador.

- `data/n4/` contiene las fichas y los bancos de preguntas.
- `scripts/level.js` configura el nivel y las claves de almacenamiento.
- `scripts/examen-n4.js` construye los simulacros.
- Ejecuta `node tools/check.mjs` y `node tools/check-n4.mjs` para validar ambos niveles.
- `node tools/build-single.mjs` genera también `dist/noken4.html` para probar N4 sin servidor.

**Web**: https://agascocompte.github.io/noken/

## Estructura

```
index.html            esqueleto (estructura y contenido fijo de secciones)
styles/main.css       tema claro/oscuro y componentes
scripts/
  dom.js              helpers ($, esc, ruby, shuffle)
  romaji.js           motor de romaji por moras (búsqueda)
  examen.js           genera exámenes tipo JLPT a partir de una semilla
  escucha.js          la voz del 聴解 (SpeechSynthesis)
  router.js           rutas por hash (#/gramatica/l13, #/verbos?q=…)
  search.js           búsqueda global (tecla /)
  app.js              arranque (tema, furigana, pestañas)
  sections/*.js       una sección por archivo
data/                 TODO el contenido vive aquí (JSON puro + 1 línea de envoltura)
tools/
  check.mjs           valida los datos      → node tools/check.mjs
  examen.mjs          imprime un examen     → node tools/examen.mjs 7
  build-single.mjs    genera dist/noken5.html autocontenido
```

## Editar contenido

Cada archivo de `data/` es JSON puro asignado a `N5.data.*` (la envoltura de una
línea existe para que la web funcione también abierta como archivo local, donde
los navegadores bloquean `fetch` de JSON). Añadir contenido = añadir un objeto:

```js
// data/vocab.js
{"kana":"ねこ","kanji":"猫","es":"gato","leccion":10}

// data/verbs.js  (grupo 1=godan, 2=ichidan, 3=irregular)
{"kana":"のむ","kanji":"飲む","grupo":1,"masu":"のみます","te":"のんで",
 "ta":"のんだ","nai":"のまない","es":"beber","particula":"〜を",
 "ejemplo":"水[みず]を飲[の]みます"}

// data/grammar.js — cada punto lleva "temas" (alimenta la vista «Por tema»;
// etiquetas válidas en scripts/sections/grammar.js)
```

**Furigana**: escribe `漢字[かんじ]` y el renderizador lo convierte en `<ruby>`.

Tras editar, ejecuta `node tools/check.mjs` (esquemas, duplicados, furigana).

## Exámenes

Cada «Nuevo examen» se genera en el momento (`scripts/examen.js`) con el
reparto de もんだい del formato vigente desde diciembre de 2020, y las preguntas
salen del vocabulario, los kanji, los verbos y las frases de ejemplo que ya hay
en `data/`. Cada pregunta tiene una clave; el generador recibe las que ya has
visto y elige primero entre las que no, así que no se repite nada hasta que se
gasta la bolsa de ese もんだい. Lo visto, los fallos (para el «Examen de fallos»)
y el historial se guardan en el navegador.
No son exámenes oficiales: son del mismo formato, generados con este contenido.

Los exámenes se escriben con los **103 kanji del N5** (`n5` en `data/kanji.js`),
no con los 167 del libro: como `data/` anota con furigana los kanji difíciles, el
generador deja en kanji los del nivel y pasa el resto a kana, igual que el examen
de verdad (新幹線 → しんかんせん). Preguntar por la lectura o la escritura se hace
solo con palabras del nivel.

`data/examenes.js` es lo que hay escrito a mano, porque no se puede sacar de
ninguna tabla: las frases equivalentes de もんだい４, los textos de 読解 y los textos con
huecos de 文法 もんだい３, y frases
portadoras para los kanji que el libro no usa en sus ejemplos (los números,
東西南北, 口目耳…). Los guiones de 聴解 también están ahí y los lee la voz japonesa del navegador
(`scripts/escucha.js`), con voz distinta para narrador, hombre y mujer. 

Para ver qué preguntas salen sin abrir el navegador:
`node tools/examen.mjs 7` (uno, con la semilla 7) o `node tools/examen.mjs 1 50` (valida 50).

## Rutas

`#/vocabulario?q=neko&leccion=6` · `#/gramatica/l13` · `#/gramatica/tema/forma-te`
· `#/verbos?q=nonde` · `#/kanji?q=agua` · `#/examenes` — todas enlazables y con
historial.

## Ampliar a otros niveles (N4…)

El contenido está desacoplado del código: un N4 sería otro juego de archivos de
datos (p. ej. `data/n4/…`) y un selector de nivel que decida qué juego cargar.
Las secciones no cambiarían.

## Publicar

- **GitHub Pages**: servir el repo tal cual (rama `main`, raíz).
- **Archivo único** (Artifact, compartir por correo…): `node tools/build-single.mjs`
  → `dist/noken5.html`.
