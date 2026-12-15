'use strict';
/* KanjiVG stroke paths: © Ulrich Apel. CC BY-SA 3.0. https://kanjivg.tagaini.net/ — derived stroke diagrams/animations under the same license. */
const KANJIVG_STROKES={"一":{"paths":["M11,54.25c3.19,0.62,6.25,0.75,9.73,0.5c20.64-1.5,50.39-5.12,68.58-5.24c3.6-0.02,5.77,0.24,7.57,0.49"],"sha":"770539a103488d9220f731cc574224063705fd63","source":"kanji/04e00.svg"},"二":{"paths":["M25.25,32.4c1.77,0.37,4.78,0.56,6.55,0.37c10.82-1.15,28.82-3.4,41.24-3.76c2.95-0.09,4.73,0.18,6.21,0.36","M12,80.75c2.37,0.5,6.73,0.67,9.09,0.5c23.79-1.75,45.04-4.12,67.49-4.74c3.95-0.11,6.32,0.24,8.3,0.49"],"sha":"43e450ed931a43ed0876d511eec969532e464ba0","source":"kanji/04e8c.svg"},"三":{"paths":["M27.5,23.65c3.09,0.73,6.29,0.36,9.4,0.06c10.2-1,27-2.94,38.97-3.57c3.06-0.16,6.09-0.2,9.14,0.23","M28.75,55.14c3.13,0.76,6.46,0.43,9.64,0.2c10.03-0.72,23.97-2.63,34.73-3.12c2.7-0.12,5.45-0.16,8.13,0.3","M13,87.83c3.94,1.01,7.72,0.96,11.75,0.72c18.41-1.07,41.27-3.39,61.12-4.07c3.63-0.13,7.2-0.1,10.75,0.78"],"sha":"36e748ad3e5faa0d58efc8b7f1f025369bb1ee18","source":"kanji/04e09.svg"},"四":{"paths":["M14.5,31.48c1.51,1.51,2.25,3.27,2.53,5.2c1.14,7.9,2.61,25.18,4.39,40.83c0.29,2.55,0.34,3.81,0.64,6.24","M17.85,34.04c21.65-1.92,51.52-3.92,67.82-4.3c4.85-0.11,6.31,2.62,6.04,5.38c-0.9,9.02-4.17,28.29-6.41,39.62c-0.49,2.49-0.94,4.6-1.3,6.13","M40.5,36c0.08,0.64,0.12,1.65-0.16,2.57c-2.22,7.3-5.1,14.55-13.35,22.68","M59.75,34.25c0.8,1.05,1.44,2.29,1.49,3.92c0.11,3.62,0.05,7.05,0.05,9.89c0,6.94,0.71,7.54,9.47,7.54c4.99,0,8.86-0.72,10.25-1.72","M22.73,79.32c13.77-0.57,43.64-1.8,61.18-2.08"],"sha":"f90641b3e2a001af53171a232941f2e1907c343c","source":"kanji/056db.svg"},"五":{"paths":["M31.75,23.15c2.8,0.67,5.54,0.42,8.36,0.12c9.3-0.99,22.18-2.4,34.14-3.21c2.49-0.17,5.04-0.33,7.5,0.2","M55.75,25.25c0.62,1.25,1.02,3.01,0.5,5c-3.12,11.88-14,44.12-19.75,59","M25.5,55.25c2.07,1.24,4.73,1.03,7,0.81c15.49-1.45,29.89-3.03,42.25-4.06c3-0.25,4.25,1.75,3.5,3.75c-2.24,5.96-6,20.75-7.75,31.5","M11.25,90.5c3.04,0.81,6.52,0.63,9.63,0.41c15.71-1.1,43.9-2.8,67.75-3.8c3.41-0.14,6.9-0.4,10.25,0.39"],"sha":"32d3257a46e9d241563cbb8454f9d30240bbb2a2","source":"kanji/04e94.svg"},"六":{"paths":["M51.87,17.5c1.78,1.78,2.71,3.48,2.71,6.5c0,6.46,0.12,9.16,0.12,14.35","M13.5,42.13c3.27,0.74,7.11,0.89,9.93,0.64c21.56-1.9,41.78-5.02,61.41-5.47c4.8-0.11,7.49,0.31,11.06,1.07","M38.11,58.6c0.51,1.37,0.42,3.67-0.49,5.29C33.38,71.38,24,82.38,15.41,88.75","M70.16,59.92c9.96,8.61,18.18,18.54,23.16,28.99"],"sha":"b71c08b283fd6364c2cc7f40248ae7ba9ffe23e7","source":"kanji/0516d.svg"},"七":{"paths":["M15.5,51.75c1.82,0.5,4.38,0.88,6.96,0.5c16.91-2.45,50.92-8.12,64.44-8.74c3.02-0.14,4.84,0.24,6.35,0.49","M43,20c1.38,1.38,2.15,3.25,2.15,5.26C45.15,29.5,45,71.84,45,76c0,10.5,2.25,12.25,20.25,12.25c18.75,0,20-3.75,20-2.75"],"sha":"350660e3763fcf26d8ec4ccf36828f0b0b7159c7","source":"kanji/04e03.svg"},"八":{"paths":["M37.22,45c0.28,1.5,0.2,3.21-0.86,5.48c-4.23,9.02-11.48,20.4-24.1,32.02","M48,27.25c9.38,0.25,21.12,30,37.27,45.72c3.79,3.69,6.73,5.66,9.98,7.03"],"sha":"12bc633c2cd43cd6a974756c284cbbcecbc7f35f","source":"kanji/0516b.svg"},"九":{"paths":["M41.88,14.38c1,1.38,1.5,3.25,1.5,5.12c0,40.13-9.12,57.5-28.5,68.75","M13.5,45.75c2.88,0.85,5.78,0.05,8.58-0.66c8.47-2.14,39.88-9.79,40.92-9.84c2.5-0.12,4.75,0.5,4.25,4.75c-0.5,4.25-5.5,20.75-7,32.5c-2.23,17.46,2,19.37,18.21,19.37c13.79,0,19.01-1.07,19.27-10.12"],"sha":"b674c23469ccc9921edf286ecd5b86be5245fd5a","source":"kanji/04e5d.svg"},"十":{"paths":["M11.88,50.98c3.18,0.89,6.62,0.61,9.87,0.35c19.92-1.58,45.23-4.76,63.38-5.82c3.85-0.23,7.23-0.07,11,0.56","M52.22,11.63c1.4,1.4,2.2,3.96,2.2,6.26c0,1.13-0.03,51.22-0.19,73.41c-0.03,3.96-0.06,6.83-0.08,8.08"],"sha":"317104a3dd2295c306b4e4d4322ea57c87c76b03","source":"kanji/05341.svg"}};
const KANJI_DETAILS={
  "一": {
    "parts": [
      [
        "一",
        "Línea horizontal"
      ]
    ],
    "primary": "いち",
    "on": "いち",
    "kun": "ひと（つ）",
    "usage": "Número aislado y muchos compuestos. ひとつ es una unidad de cosas; 一人 (ひとり) es una persona.",
    "meaningMemo": "Una sola raya: imagina un único palillo sobre la mesa.",
    "readingMemo": "Un gato, un solo michi. Quita la m de «michi» para recordar いち.",
    "hint": "Recuerda el sonido de «michi» sin su primera consonante.",
    "examples": [
      [
        "一月",
        "いちがつ",
        "Enero"
      ],
      [
        "一時",
        "いちじ",
        "La una"
      ],
      [
        "一人",
        "ひとり",
        "Una persona"
      ],
      [
        "一日",
        "ついたち",
        "Primer día del mes"
      ],
      [
        "一日",
        "いちにち",
        "Un día de duración"
      ]
    ]
  },
  "二": {
    "parts": [
      [
        "一",
        "Trazo superior corto"
      ],
      [
        "一",
        "Trazo inferior largo"
      ]
    ],
    "primary": "に",
    "on": "に",
    "kun": "ふた（つ）",
    "usage": "に para el número y los compuestos regulares; ふたつ y ふたり son formas nativas.",
    "meaningMemo": "Dos palillos horizontales, uno corto y otro largo. Cuéntalos: dos.",
    "readingMemo": "«Ni uno ni dos»: la palabra ni aparece dos veces. Relaciónala con に.",
    "hint": "La conjunción que se repite en «__ uno __ dos».",
    "examples": [
      [
        "二月",
        "にがつ",
        "Febrero"
      ],
      [
        "二時",
        "にじ",
        "Las dos"
      ],
      [
        "二人",
        "ふたり",
        "Dos personas"
      ],
      [
        "二日",
        "ふつか",
        "Día dos / dos días"
      ]
    ]
  },
  "三": {
    "parts": [
      [
        "一",
        "Trazo superior"
      ],
      [
        "一",
        "Trazo central corto"
      ],
      [
        "一",
        "Base más larga"
      ]
    ],
    "primary": "さん",
    "on": "さん",
    "kun": "み（っつ）",
    "usage": "さん al contar y en compuestos. みっつ es el contador tradicional.",
    "meaningMemo": "Tres pisos de un edificio: el piso intermedio es más corto y el inferior sostiene a los demás.",
    "readingMemo": "Imagina a un santo con tres velas. El título «San» te recuerda さん.",
    "hint": "Título de un santo con tres velas.",
    "examples": [
      [
        "三月",
        "さんがつ",
        "Marzo"
      ],
      [
        "三時",
        "さんじ",
        "Las tres"
      ],
      [
        "三日",
        "みっか",
        "Día tres / tres días"
      ],
      [
        "三人",
        "さんにん",
        "Tres personas"
      ]
    ]
  },
  "四": {
    "parts": [
      [
        "囗",
        "Recinto exterior"
      ],
      [
        "儿",
        "Forma interior de dos piernas"
      ]
    ],
    "primary": "よん",
    "other": [
      [
        "し",
        "On’yomi · 四月 (しがつ), abril"
      ],
      [
        "よ",
        "Kun’yomi · 四時 (よじ), las cuatro"
      ]
    ],
    "on": "し",
    "kun": "よん・よ・よ（っつ）",
    "usage": "よん es una opción habitual al contar y decir precios; し también es válida como número aislado. En las horas se usa よ: 四時 (よじ). En abril se usa し.",
    "meaningMemo": "Imagina una caja cuadrada: tiene cuatro lados. Dentro hay dos pequeñas formas, como unas piernas.",
    "readingMemo": "Imagina cuatro personas diciendo «yo» a la vez; añade una n al sonido para recordar よん. Para し, imagina que las cuatro piden silencio: «sh».",
    "hint": "Recuerda el pronombre «yo» con una nasal al final, o el sonido de pedir silencio.",
    "examples": [
      [
        "四十",
        "よんじゅう",
        "Cuarenta"
      ],
      [
        "四月",
        "しがつ",
        "Abril"
      ],
      [
        "四時",
        "よじ",
        "Las cuatro"
      ],
      [
        "四日",
        "よっか",
        "Día cuatro / cuatro días"
      ]
    ]
  },
  "五": {
    "parts": [
      [
        "一",
        "Línea superior"
      ],
      [
        "五",
        "Estructura angular y base"
      ]
    ],
    "primary": "ご",
    "on": "ご",
    "kun": "いつ（つ）",
    "usage": "ご para el número y compuestos; いつつ para cinco cosas y いつか para el quinto día.",
    "meaningMemo": "Sigue el recorrido angular de 五 entre la línea superior y la base. Imagina un 5 cuadrado, como hecho de piezas de madera.",
    "readingMemo": "Un tablero de Go con cinco piedras: asocia el juego ご con cinco.",
    "hint": "Piensa en el juego japonés de piedras negras y blancas.",
    "examples": [
      [
        "五月",
        "ごがつ",
        "Mayo"
      ],
      [
        "五時",
        "ごじ",
        "Las cinco"
      ],
      [
        "五日",
        "いつか",
        "Día cinco / cinco días"
      ],
      [
        "五人",
        "ごにん",
        "Cinco personas"
      ]
    ]
  },
  "六": {
    "parts": [
      [
        "亠",
        "Tapa"
      ],
      [
        "八",
        "Dos trazos abiertos, como piernas"
      ]
    ],
    "primary": "ろく",
    "on": "ろく",
    "kun": "む（っつ）・むい",
    "usage": "ろく para contar; むっつ y むいか aparecen en el contador tradicional y las fechas.",
    "meaningMemo": "Imagina una tapa que protege una roca de seis caras, sostenida por dos patas.",
    "readingMemo": "Una roca con seis caras. Di «ro-ku» al imaginarla; el sonido de roca es solo una aproximación.",
    "hint": "Recuerda una roca de seis caras y su asociación sonora.",
    "examples": [
      [
        "六月",
        "ろくがつ",
        "Junio"
      ],
      [
        "六時",
        "ろくじ",
        "Las seis"
      ],
      [
        "六日",
        "むいか",
        "Día seis / seis días"
      ],
      [
        "六分",
        "ろっぷん",
        "Seis minutos"
      ]
    ]
  },
  "七": {
    "parts": [
      [
        "一",
        "Línea que cruza"
      ],
      [
        "乚",
        "Trazo descendente con giro"
      ]
    ],
    "primary": "なな",
    "other": [
      [
        "しち",
        "On’yomi · 七月 (しちがつ), julio; 七時 (しちじ), las siete"
      ]
    ],
    "on": "しち",
    "kun": "なな・なな（つ）",
    "usage": "なな y しち son válidas al contar; なな es especialmente útil para cantidades, mientras しち se usa habitualmente para horas y julio.",
    "meaningMemo": "Gira mentalmente un 7 y curva su punta hacia la derecha: la línea que lo atraviesa te recuerda 七.",
    "readingMemo": "Una nana de siete notas. Para しち, imagina dos sílabas: shi-chi, como el eco de un tren que llega a las siete.",
    "hint": "Recuerda una canción de cuna de siete notas.",
    "examples": [
      [
        "七十",
        "ななじゅう",
        "Setenta"
      ],
      [
        "七月",
        "しちがつ",
        "Julio"
      ],
      [
        "七時",
        "しちじ",
        "Las siete"
      ],
      [
        "七日",
        "なのか",
        "Día siete / siete días"
      ]
    ]
  },
  "八": {
    "parts": [
      [
        "丿",
        "Trazo que baja a la izquierda"
      ],
      [
        "㇏",
        "Trazo que se abre a la derecha"
      ]
    ],
    "primary": "はち",
    "on": "はち",
    "kun": "や（っつ）・よう",
    "usage": "はち al contar; やっつ para ocho cosas y ようか para el octavo día.",
    "meaningMemo": "Dos caminos que se abren como una montaña. Imagina ocho personas bajando por los caminos.",
    "readingMemo": "Hachikō, el perro famoso, tiene el sonido はち al comienzo de su nombre. Imagínalo con ocho huellas.",
    "hint": "El nombre del perro famoso de Shibuya empieza con esta lectura.",
    "examples": [
      [
        "八月",
        "はちがつ",
        "Agosto"
      ],
      [
        "八時",
        "はちじ",
        "Las ocho"
      ],
      [
        "八日",
        "ようか",
        "Día ocho / ocho días"
      ],
      [
        "八分",
        "はっぷん",
        "Ocho minutos"
      ]
    ]
  },
  "九": {
    "parts": [
      [
        "丿",
        "Trazo descendente a la izquierda"
      ],
      [
        "九",
        "Trazo curvo que termina a la derecha"
      ]
    ],
    "primary": "きゅう",
    "other": [
      [
        "く",
        "On’yomi · 九月 (くがつ), septiembre; 九時 (くじ), las nueve"
      ]
    ],
    "on": "きゅう・く",
    "kun": "ここの（つ）",
    "usage": "きゅう es la lectura general más útil para cantidades. く también es válida como lectura numérica y se conserva en septiembre y las nueve.",
    "meaningMemo": "Imagina el 9 desenrollado, con un gancho largo que gira hacia la derecha. No lo confundas con 七.",
    "readingMemo": "Imagina nueve letras Q en fila. Su nombre en inglés se aproxima a きゅう: mantén la u larga. Para く, usa el sonido corto «cu».",
    "hint": "Recuerda el nombre inglés de la letra Q, o una sílaba «cu» corta.",
    "examples": [
      [
        "九十",
        "きゅうじゅう",
        "Noventa"
      ],
      [
        "九月",
        "くがつ",
        "Septiembre"
      ],
      [
        "九時",
        "くじ",
        "Las nueve"
      ],
      [
        "九日",
        "ここのか",
        "Día nueve / nueve días"
      ]
    ]
  },
  "十": {
    "parts": [
      [
        "一",
        "Horizontal"
      ],
      [
        "丨",
        "Vertical"
      ]
    ],
    "primary": "じゅう",
    "on": "じゅう",
    "kun": "とお",
    "usage": "じゅう para el número y compuestos. とお es el contador tradicional de diez cosas (sin つ).",
    "meaningMemo": "Dos trazos forman una cruz: marca con ella que ya has completado la primera decena.",
    "readingMemo": "Imagina diez judocas formando una cruz. La primera sílaba de jūdō (じゅうどう) es exactamente じゅう.",
    "hint": "Recuerda el inicio del nombre japonés del deporte judo.",
    "examples": [
      [
        "十月",
        "じゅうがつ",
        "Octubre"
      ],
      [
        "十時",
        "じゅうじ",
        "Las diez"
      ],
      [
        "十日",
        "とおか",
        "Día diez / diez días"
      ],
      [
        "十分",
        "じゅっぷん／じっぷん",
        "Diez minutos"
      ]
    ]
  }
};
let lessonTab='parts';
/* Diccionario de radicales clásicos: clasificación contrastada con Kanjipedia (日本漢字能力検定協会). Explicaciones propias. */
const DICTIONARY_RADICALS={
  "一": {
    "n": 1,
    "strokes": 1,
    "name": "いち",
    "roman": "ichi",
    "meaning": "Uno · línea horizontal",
    "description": "Como radical, sirve para clasificar caracteres por su forma horizontal. No implica necesariamente que todos signifiquen uno.",
    "examples": [
      [
        "三",
        "tres"
      ],
      [
        "七",
        "siete"
      ],
      [
        "上",
        "arriba"
      ],
      [
        "下",
        "abajo"
      ]
    ]
  },
  "二": {
    "n": 7,
    "strokes": 2,
    "name": "に",
    "roman": "ni",
    "meaning": "Dos · dos líneas horizontales",
    "description": "Se reconoce por dos líneas horizontales. En algunos kanji se usa como criterio de clasificación aunque el significado no tenga relación con el número dos.",
    "examples": [
      [
        "五",
        "cinco"
      ],
      [
        "井",
        "pozo"
      ]
    ]
  },
  "囗": {
    "n": 31,
    "strokes": 3,
    "name": "くにがまえ",
    "roman": "kunigamae",
    "meaning": "Recinto · cerco exterior",
    "description": "Rodea otros componentes por los cuatro lados. No lo confundas con 口 (くち), el radical de boca: 囗 funciona como marco exterior.",
    "examples": [
      [
        "四",
        "cuatro"
      ],
      [
        "国",
        "país"
      ],
      [
        "回",
        "vez; vuelta"
      ],
      [
        "図",
        "diagrama"
      ]
    ]
  },
  "八": {
    "n": 12,
    "strokes": 2,
    "name": "はち・は",
    "roman": "hachi / ha",
    "meaning": "Ocho · separación",
    "description": "Dos trazos se abren hacia lados opuestos. La forma puede cambiar ligeramente al integrarse en otro carácter; no siempre aporta el significado de ocho.",
    "examples": [
      [
        "六",
        "seis"
      ],
      [
        "公",
        "público"
      ],
      [
        "共",
        "junto; común"
      ],
      [
        "兵",
        "soldado"
      ]
    ]
  },
  "乙": {
    "n": 5,
    "strokes": 1,
    "name": "おつ",
    "roman": "otsu",
    "meaning": "Segundo · trazo curvo",
    "description": "Se usa para clasificar formas curvas o dobladas. Entre sus variantes gráficas se encuentra 乚; el parecido con el radical no siempre es una coincidencia exacta de trazos.",
    "examples": [
      [
        "九",
        "nueve"
      ],
      [
        "也",
        "también (uso clásico)"
      ],
      [
        "乳",
        "leche"
      ]
    ]
  },
  "十": {
    "n": 24,
    "strokes": 2,
    "name": "じゅう",
    "roman": "jū",
    "meaning": "Diez · cruz",
    "description": "Su forma básica es una cruz de un trazo horizontal y uno vertical. Se conserva como criterio de clasificación incluso en caracteres cuyo significado es distinto de diez.",
    "examples": [
      [
        "千",
        "mil"
      ],
      [
        "午",
        "mediodía"
      ],
      [
        "半",
        "mitad"
      ]
    ]
  }
};
const DICTIONARY_RADICAL_BY_KANJI={
  "一": {
    "rad": "一",
    "loc": "Todo el kanji es el radical: una sola línea horizontal."
  },
  "二": {
    "rad": "二",
    "loc": "El kanji completo es el radical: dos líneas horizontales."
  },
  "三": {
    "rad": "一",
    "loc": "Se clasifica por el radical 一, reconocible en sus líneas horizontales; las otras líneas forman el número tres."
  },
  "四": {
    "rad": "囗",
    "loc": "El marco que encierra los dos trazos interiores es el radical de diccionario.",
    "components": [
      [
        "囗",
        "Recinto exterior",
        "Radical de este kanji"
      ],
      [
        "儿",
        "Piernas · ひとあし / にんにょう",
        "También es el radical n.º 10 en otros kanji, como 先 y 兄. Aquí es un componente interior."
      ]
    ]
  },
  "五": {
    "rad": "二",
    "loc": "Las horizontales superior e inferior recuerdan 二. Aunque hay trazos entre ellas, 五 se busca en la sección de ese radical.",
    "components": [
      [
        "二",
        "Dos horizontales que enmarcan la figura",
        "Radical de este kanji"
      ],
      [
        "",
        "Recorrido angular interior",
        "Componente visual; no es un radical independiente."
      ]
    ]
  },
  "六": {
    "rad": "八",
    "loc": "Los dos trazos abiertos de la parte inferior corresponden a 八; la tapa superior no es el radical de clasificación.",
    "components": [
      [
        "亠",
        "Tapa · なべぶた",
        "Radical n.º 8 en otros caracteres, como 京 y 交. Aquí es un componente superior."
      ],
      [
        "八",
        "Dos trazos abiertos",
        "Radical de este kanji"
      ]
    ]
  },
  "七": {
    "rad": "一",
    "loc": "Se busca por 一, la línea que atraviesa el carácter. El trazo curvado es parte de su forma."
  },
  "八": {
    "rad": "八",
    "loc": "Todo el carácter corresponde al radical de dos trazos abiertos."
  },
  "九": {
    "rad": "乙",
    "loc": "Se clasifica bajo 乙 por su forma curva con gancho; 九 no contiene un 乙 completo escrito de manera independiente.",
    "components": [
      [
        "丿",
        "Trazo descendente a la izquierda",
        "Radical n.º 4 en otros caracteres; aquí es un componente visual."
      ],
      [
        "乚",
        "Forma curva con gancho (referencia visual)",
        "Variante de 乙; recuerda la terminación curva de 九."
      ]
    ]
  },
  "十": {
    "rad": "十",
    "loc": "El radical es el carácter completo, no solamente uno de sus trazos.",
    "components": [
      [
        "一",
        "Horizontal",
        "Puede ser radical en otros kanji."
      ],
      [
        "丨",
        "Vertical · ぼう",
        "Radical n.º 2 en otros caracteres, como 中. Aquí forma parte de 十."
      ]
    ]
  }
};
function dictionaryRadical(i){
 const entry=DICTIONARY_RADICAL_BY_KANJI[i.k],rad=entry&&DICTIONARY_RADICALS[entry.rad];
 if(!rad)return '<section class="dictionary-radical"><h3>Radical de diccionario · 部首</h3><p>Clasificación por verificar para este kanji.</p></section>';
 const link=entry.source||'https://www.kanjipedia.jp/sakuin/bushu/detail/'+rad.strokes+'/'+rad.n;
 return '<section class="dictionary-radical"><div class="eyebrow">Radical de diccionario · 部首 (ぶしゅ)</div><div class="radical-main"><div class="radical-glyph jp" lang="ja">'+esc(entry.rad)+'</div><div><h3>'+esc(rad.meaning)+'</h3><div class="radical-name"><b lang="ja">'+esc(rad.name)+'</b> · '+esc(rad.roman)+'</div><p class="small">Radical n.º '+rad.n+' de 214 · '+rad.strokes+' '+(rad.strokes===1?'trazo':'trazos')+'</p></div></div><p>'+esc(rad.description)+'</p><p class="radical-location"><b>En '+esc(i.k)+':</b> '+esc(entry.loc)+'</p><div class="small">Otros kanji de la misma familia</div><div class="radical-family">'+rad.examples.filter(([k])=>k!==i.k).map(([k,meaning])=>'<span><b lang="ja" class="jp">'+esc(k)+'</b> '+esc(meaning)+'</span>').join('')+'</div><a class="small" target="_blank" rel="noopener noreferrer" href="'+link+'">Consultar Kanjipedia ↗</a></section>';
}
function visualComponents(i,d){
 const entry=DICTIONARY_RADICAL_BY_KANJI[i.k],components=entry?.components||(d.parts||[]).map(([symbol,label])=>[symbol,label,symbol===entry?.rad?'Coincide con la forma del radical':'Componente visual']);
 return components.map(([symbol,label,note])=>'<div class="component-tile">'+(symbol?'<span class="jp" lang="ja">'+esc(symbol)+'</span>':'<span class="component-placeholder" aria-hidden="true">↳</span>')+'<strong>'+esc(label)+'</strong><span class="component-note">'+esc(note||'Componente visual')+'</span></div>').join('');
}
/* Lección 02: datos de KanjiVG (CC BY-SA 3.0); lecturas y radicales contrastados con Kanjipedia. Mnemotecnias propias. */
Object.assign(KANJIVG_STROKES,{"百":{"paths":["M16.13,20.23c2.22,0.54,6.29,0.75,8.51,0.54c21.49-2.02,41.86-4.39,59.22-4.98c3.7-0.12,5.92,0.26,7.77,0.53","M52.31,21.75c0.19,1.38,0.19,2.5-0.38,3.93c-1.65,4.19-4.81,9.19-8.66,14.68","M30.75,42.82c0.96,0.96,1.64,2.45,1.72,4.19c0.41,8.74,0.96,32.92,1.18,43.74c0.05,2.48,0.08,4.12,0.1,4.5","M33.55,44.8c10.35-1.37,35.73-4.38,38.78-4.59c3.15-0.22,4.92,1.17,4.92,4.24c0,4.48-0.68,32-0.92,44.06c-0.06,3.02-0.1,5.05-0.11,5.48","M34.14,66.95c10.24-1.08,32.11-3.2,41.44-3.57","M34.97,92.87c8.78-0.87,30.53-2.12,40.06-2.39"],"sha":"af1086deeb4b80a84c92d95c8e9bf3a812623952","source":"kanji/0767e.svg"},"千":{"paths":["M70.38,10.17c-0.13,1.58-0.83,2.64-2.17,3.67c-5.71,4.41-21.46,11.91-41.57,16.82","M12.13,50.83c3.36,0.94,7.21,0.75,10.63,0.49c17.76-1.34,37.63-4.16,66.24-4.94c3.08-0.08,6.08-0.14,9.13,0.38","M54.56,25.25c1.03,1.03,2.01,3,2.01,5.18c0,0.9-0.07,46.38-0.19,63.58c-0.02,2.93-0.04,5.04-0.06,5.99"],"sha":"0ab0580b4fb094fcc306abbbd88caf73e4676883","source":"kanji/05343.svg"},"万":{"paths":["M14.38,24.73c2.3,0.54,6.52,0.78,8.81,0.54c21.57-2.27,44.44-5.64,64.9-5.98c3.83-0.06,6.12,0.26,8.04,0.53","M51,41.5c1.45,0.7,3.19,1.43,5.19,1.74c7.31,1.14,17.05,1.94,22.64,1.5c4.64-0.37,6.38,1.08,5.17,4.73C77.88,68,72.75,78.75,63.87,90.4c-7.6,9.97-10.12,3.22-12.62,0.2","M51.75,25.5c0.5,2,0.22,3.78-0.21,5.89C48.95,43.8,34.75,73.38,13.56,87.97"],"sha":"3996b622751d8fcb7e7f6bbda4e4dd81a65377b9","source":"kanji/04e07.svg"},"円":{"paths":["M21.75,19.8c0.91,0.91,1.47,3.23,1.5,5.45c0.2,13.9,0.03,47.69,0.03,62.5c0,2-0.03,4.99-0.03,6","M24.06,21.56c15.07-1.68,49.46-5.58,57.92-6.31c2.9-0.25,4.78,1.88,4.78,4.27c0,13.48,0,53.21,0,67.48c0,9.75-4.25,6.5-8.5,1.5","M52.25,20.75c0.88,0.88,1.5,2,1.5,3.71c0,6.76,0,27.54,0,31.04","M24.75,59.75c14.62-1.75,43-4.25,60.5-5.25"],"sha":"c1a21328e3069942e2b30cb38e1559fe72125a88","source":"kanji/05186.svg"},"口":{"paths":["M22.25,33.25c1.25,1.25,2,2.88,2.26,4.43c1.16,7.03,3.15,23.61,4.68,37.85C29.46,78.09,29.73,80.6,30,83","M25.29,35.67c17.46-2.17,41.59-5.04,55.49-5.93c3.94-0.25,6.33,2.72,5.72,5.14c-2.25,8.87-6.62,26.5-9,38.87","M30.25,77.75c10.5-0.5,30.53-2.3,44.99-3.04c2.05-0.11,3.99-0.18,5.76-0.21"],"sha":"4eda232e905d54b407f45095b953918f544c3055","source":"kanji/053e3.svg"},"目":{"paths":["M29.75,19.05c1.35,1.35,1.86,3.21,1.86,5.47c0,1.77,0.19,42.37,0.06,60.23c-0.04,4.91-0.06,8.11-0.06,8.36","M32.54,21.39c10.92-1.23,38.33-4.11,41.42-4.38c3.25-0.28,5.54,1.25,5.54,4.18c0,8.95-0.26,39.93-0.26,64.82c0,3,0.01,3.75,0.01,6","M33.05,43.64c12.45-1.51,34.83-3.51,45.18-4.09","M32.9,65.95C44.25,65,66,62.88,77.72,62.56","M33,90.5c9.75-0.5,33.25-2.5,44.79-2.53"],"sha":"75c6ba84ac6a6f5022417a7afff42da58ec2e568","source":"kanji/076ee.svg"}});
Object.assign(KANJI_DETAILS,{
  "百": {
    "parts": [
      [
        "一",
        "Línea superior"
      ],
      [
        "白",
        "Blanco"
      ]
    ],
    "primary": "ひゃく",
    "other": [
      [
        "びゃく",
        "Variante sonora en 三百 (さんびゃく)"
      ],
      [
        "ぴゃく",
        "Variante en 六百 (ろっぴゃく) y 八百 (はっぴゃく)"
      ]
    ],
    "on": "ひゃく（はく, poco usual）",
    "kun": "もも（antiguo; no prioritario）",
    "usage": "Para cien y los precios, recuerda ひゃく. Hay tres cambios importantes al combinar centenas: 三百, 六百 y 八百. ひゃ se escribe con ゃ pequeña; no se lee como dos sílabas separadas.",
    "meaningMemo": "Reconoce 白 debajo de 一. Imagina una pila de cien hojas blancas con una raya en la etiqueta superior. La forma blanca y esa raya te ayudan a reconstruir 百.",
    "readingMemo": "Imagina cien yaks en una montaña y al cuidador llamándolos «hya-ku». Practica ひゃ junto y luego く; una sola imagen une la cantidad con el sonido.",
    "hint": "Recuerda la asociación de los yaks; la primera sílaba contiene una ゃ pequeña.",
    "examples": [
      [
        "百円",
        "ひゃくえん",
        "Cien yenes"
      ],
      [
        "二百",
        "にひゃく",
        "Doscientos"
      ],
      [
        "六百",
        "ろっぴゃく",
        "Seiscientos"
      ],
      [
        "八百",
        "はっぴゃく",
        "Ochocientos"
      ]
    ]
  },
  "千": {
    "parts": [
      [
        "十",
        "Diez"
      ],
      [
        "丿",
        "Trazo inclinado superior"
      ]
    ],
    "primary": "せん",
    "other": [
      [
        "ぜん",
        "Variante sonora en 三千 (さんぜん)"
      ],
      [
        "ち",
        "Kun’yomi en nombres y palabras como 千代 (ちよ); no prioritaria"
      ]
    ],
    "on": "せん",
    "kun": "ち",
    "usage": "千 significa mil. Se dice せん, no いちせん en el número simple. Recuerda las excepciones 三千 (さんぜん) y 八千 (はっせん).",
    "meaningMemo": "Ponle un sombrero inclinado a 十. El número crece: ahora son diez grupos de cien, es decir, mil. Esta asociación con una forma conocida reduce lo que tienes que memorizar.",
    "readingMemo": "Imagina mil personas sentadas en un estadio: la primera sílaba de «sentar» te recuerda せん.",
    "hint": "Piensa en mil personas sentadas; recuerda el comienzo de «sentar».",
    "examples": [
      [
        "千円",
        "せんえん",
        "Mil yenes"
      ],
      [
        "二千",
        "にせん",
        "Dos mil"
      ],
      [
        "八千",
        "はっせん",
        "Ocho mil"
      ],
      [
        "五千円",
        "ごせんえん",
        "Cinco mil yenes"
      ]
    ]
  },
  "万": {
    "parts": [
      [
        "一",
        "Horizontal superior"
      ],
      [
        "𠃌",
        "Trazo doblado"
      ],
      [
        "丿",
        "Trazo descendente"
      ]
    ],
    "primary": "まん",
    "other": [
      [
        "ばん",
        "En 万歳 (ばんざい), exclamación de celebración; no se usa para cantidades normales"
      ]
    ],
    "on": "まん・ばん",
    "kun": "よろず（literario; no prioritario）",
    "usage": "Los números grandes en japonés se agrupan por diez mil: 一万 = 10 000, 十万 = 100 000 y 百万 = 1 000 000. A diferencia de 百 y 千, se dice 一万 para exactamente diez mil.",
    "meaningMemo": "Imagina una etiqueta de precio de 10 000 yenes. La silueta de 万 recuerda a マ con un trazo añadido; ese es tu símbolo de una unidad de diez mil.",
    "readingMemo": "Los dos primeros trazos recuerdan el katakana マ. Añade el sonido nasal ん y tendrás la lectura para cantidades.",
    "hint": "Recuerda el katakana que se parece a su forma y añade el sonido nasal final.",
    "examples": [
      [
        "一万",
        "いちまん",
        "Diez mil"
      ],
      [
        "十万",
        "じゅうまん",
        "Cien mil"
      ],
      [
        "百万",
        "ひゃくまん",
        "Un millón"
      ],
      [
        "万年筆",
        "まんねんひつ",
        "Pluma estilográfica"
      ]
    ]
  },
  "円": {
    "parts": [
      [
        "冂",
        "Marco abierto por abajo"
      ],
      [
        "十",
        "Cruce interior (referencia visual)"
      ]
    ],
    "primary": "えん",
    "other": [
      [
        "まるい",
        "Redondo: lectura de 円い, menos frecuente en escritura cotidiana que 丸い"
      ]
    ],
    "on": "えん",
    "kun": "まる（い）",
    "usage": "えん sirve para la moneda japonesa y para un círculo como figura geométrica. El precio se escribe con la cantidad seguida de 円. No debes leer el kanji aislado como まるい en un precio.",
    "meaningMemo": "Mira 円 como una ventanilla de cambio: el marco y sus barras rodean una moneda redonda que vas a cambiar por yenes. La forma te recuerda dinero y círculo.",
    "readingMemo": "«En Japón pago en yenes». Repite ese en breve con la nasal final japonesa ん.",
    "hint": "Recuerda la preposición española que aparece dos veces en «__ Japón pago __ yenes».",
    "examples": [
      [
        "一円",
        "いちえん",
        "Un yen"
      ],
      [
        "百円",
        "ひゃくえん",
        "Cien yenes"
      ],
      [
        "千円",
        "せんえん",
        "Mil yenes"
      ],
      [
        "円",
        "えん",
        "Círculo (también yen)"
      ]
    ]
  },
  "口": {
    "parts": [
      [
        "口",
        "Contorno de una boca abierta"
      ]
    ],
    "primary": "くち",
    "other": [
      [
        "ぐち",
        "Variante sonora en 入口 (いりぐち) y 出口 (でぐち)"
      ],
      [
        "こう",
        "On’yomi en 人口 (じんこう), población"
      ],
      [
        "く",
        "On’yomi de otros compuestos, como 口調 (くちょう), tono de voz"
      ]
    ],
    "on": "こう・く",
    "kun": "くち",
    "usage": "Cuando aparece sola como boca, se lee くち. En palabras que indican accesos, suele aparecer ぐち. こう y く se estudian en sus compuestos, no como respuesta para la palabra boca.",
    "meaningMemo": "Una boca muy abierta se parece a un pequeño cuadrado vacío. A diferencia de 囗, este carácter puede representar la boca de una persona; como componente se relaciona a menudo con hablar o comer.",
    "readingMemo": "Imagina que acercas un cuchillo de plástico a una boca dibujada para cortar un pastel. El inicio «cuchi» de cuchillo se parece a くち.",
    "hint": "Recuerda la herramienta de cocina de la mnemotecnia y sus dos primeras sílabas.",
    "examples": [
      [
        "口",
        "くち",
        "Boca"
      ],
      [
        "出口",
        "でぐち",
        "Salida"
      ],
      [
        "北口",
        "きたぐち",
        "Salida o acceso norte"
      ],
      [
        "人口",
        "じんこう",
        "Población"
      ]
    ]
  },
  "目": {
    "parts": [
      [
        "目",
        "Contorno vertical y dos líneas internas"
      ]
    ],
    "primary": "め",
    "other": [
      [
        "め",
        "También como sufijo ordinal: 二つ目 (ふたつめ), el segundo"
      ],
      [
        "もく",
        "On’yomi en 目的 (もくてき), objetivo; vocabulario adicional"
      ],
      [
        "ぼく",
        "On’yomi poco frecuente, no prioritario"
      ]
    ],
    "on": "もく・ぼく",
    "kun": "め・ま（en ciertos compuestos）",
    "usage": "め es la palabra ojo y también el sufijo que indica orden, como 一つ目 y 二つ目. もく aparece en algunos compuestos. Distingue 目 de 日: el ojo tiene dos rayas interiores, el sol solo una.",
    "meaningMemo": "Visualiza un ojo y gíralo 90 grados: el contorno queda vertical. Las dos rayas internas te recuerdan que es un ojo, no el sol 日.",
    "readingMemo": "«Me entró polvo en el ojo». El pronombre me te recuerda directamente la lectura め.",
    "hint": "Recuerda el pronombre de la frase del polvo en el ojo.",
    "examples": [
      [
        "目",
        "め",
        "Ojo"
      ],
      [
        "一つ目",
        "ひとつめ",
        "Primero / primera cosa"
      ],
      [
        "三つ目",
        "みっつめ",
        "Tercero / tercera cosa"
      ],
      [
        "一日目",
        "いちにちめ",
        "Primer día"
      ],
      [
        "目的",
        "もくてき",
        "Objetivo (vocabulario adicional)"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "白": {
    "n": 106,
    "strokes": 5,
    "name": "しろ",
    "roman": "shiro",
    "meaning": "Blanco",
    "description": "Este radical tiene forma de 日 con un pequeño trazo añadido en la parte superior. Sirve como índice de diccionario; no obliga a que todos sus caracteres signifiquen blanco.",
    "examples": [
      [
        "白",
        "blanco"
      ],
      [
        "的",
        "blanco; objetivo"
      ],
      [
        "皆",
        "todos"
      ],
      [
        "皇",
        "emperador"
      ]
    ]
  },
  "冂": {
    "n": 13,
    "strokes": 2,
    "name": "けいがまえ・まきがまえ",
    "roman": "keigamae / makigamae",
    "meaning": "Marco abierto por abajo",
    "description": "Es un marco con techo y dos lados, pero sin línea inferior. Puede envolver otros trazos. No es el mismo radical que 囗, cerrado por los cuatro lados.",
    "examples": [
      [
        "円",
        "yen; círculo"
      ],
      [
        "内",
        "interior"
      ],
      [
        "再",
        "otra vez"
      ],
      [
        "冊",
        "volumen de libro"
      ]
    ]
  },
  "口": {
    "n": 30,
    "strokes": 3,
    "name": "くち・くちへん",
    "roman": "kuchi / kuchihen",
    "meaning": "Boca · abertura",
    "description": "Forma cuadrada que puede asociarse a hablar, comer, sonidos y aberturas. Cuando ocupa el lado izquierdo se llama くちへん. No debe confundirse con 囗, el marco exterior.",
    "examples": [
      [
        "口",
        "boca"
      ],
      [
        "名",
        "nombre"
      ],
      [
        "右",
        "derecha"
      ],
      [
        "味",
        "sabor"
      ],
      [
        "問",
        "preguntar"
      ]
    ]
  },
  "目": {
    "n": 109,
    "strokes": 5,
    "name": "め・めへん",
    "roman": "me / mehen",
    "meaning": "Ojo · visión",
    "description": "Tiene dos líneas dentro de un marco vertical. Puede asociarse a la visión y la observación. Como componente izquierdo se llama めへん.",
    "examples": [
      [
        "目",
        "ojo"
      ],
      [
        "眼",
        "ojo"
      ],
      [
        "眠",
        "dormir"
      ],
      [
        "相",
        "mutuo"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "百": {
    "rad": "白",
    "loc": "La parte inferior 白 es su radical de clasificación. 一 es un trazo superior, no el radical principal de 百.",
    "source": "https://www.kanjipedia.jp/kanji/0005920000/",
    "components": [
      [
        "一",
        "Línea superior",
        "Radical n.º 1 en otros caracteres; aquí es un componente."
      ],
      [
        "白",
        "Blanco",
        "Radical de diccionario de 百."
      ]
    ]
  },
  "千": {
    "rad": "十",
    "loc": "Los dos trazos de la cruz forman 十. El primer trazo inclinado se añade encima.",
    "source": "https://www.kanjipedia.jp/kanji/0004026200",
    "components": [
      [
        "丿",
        "Trazo inclinado",
        "Radical n.º 4 en otros caracteres."
      ],
      [
        "十",
        "Diez",
        "Radical de diccionario de 千."
      ]
    ]
  },
  "万": {
    "rad": "一",
    "loc": "La primera línea horizontal es el radical de clasificación; los trazos restantes completan el carácter.",
    "source": "https://www.kanjipedia.jp/kanji/0006573600"
  },
  "円": {
    "rad": "冂",
    "loc": "El marco exterior abierto por abajo es el radical. Los trazos interiores forman una cruz visual.",
    "source": "https://www.kanjipedia.jp/kanji/0000436000",
    "components": [
      [
        "冂",
        "Marco abierto",
        "Radical de diccionario de 円."
      ],
      [
        "十",
        "Cruce interior",
        "Referencia visual; no se clasifica bajo 十."
      ]
    ]
  },
  "口": {
    "rad": "口",
    "loc": "El kanji entero es su propio radical.",
    "source": "https://www.kanjipedia.jp/kanji/0002117900"
  },
  "目": {
    "rad": "目",
    "loc": "El kanji entero es su propio radical. Tiene cinco trazos, incluidos dos horizontales interiores.",
    "source": "https://www.kanjipedia.jp/kanji/0006740200"
  }
});
/* Lección 03: Kanjipedia; KanjiVG © Ulrich Apel, CC BY-SA 3.0. Mnemotecnias y oraciones propias. */
Object.assign(KANJIVG_STROKES,{"本":{"paths":["M20.5,33.5c1.93,0.62,4.91,1.07,8.1,0.75C42.43,32.88,66,30.75,79.64,30c3.2-0.18,7.22,0.25,9.23,0.5","M52.1,11.12c1.25,1.25,2.05,3.23,2.05,4.99c0,0.84,0,57.16-0.02,76.76c-0.01,3.96-0.01,6.42-0.02,6.62","M51.75,33.5c0,1-0.41,2.22-1.29,3.88C43.62,50.25,30.12,65.5,13.25,75.5","M54.75,35.5c4.92,5.74,23.48,23.33,32.85,31.27c2.58,2.18,5.16,4.41,8.52,5.23","M33.88,73.92c1.5,0.46,2.74,0.75,5.3,0.59c9.95-0.63,21.2-2.13,27.96-2.95c1.93-0.23,3.62-0.31,6-0.02"],"sha":"9117e5d0c9cbc020da927f90abdcff143fa31df7","source":"kanji/0672c.svg"},"人":{"paths":["M54.5,20c0.37,2.12,0.23,4.03-0.22,6.27C51.68,39.48,38.25,72.25,16.5,87.25","M46,54.25c6.12,6,25.51,22.24,35.52,29.72c3.66,2.73,6.94,4.64,11.48,5.53"],"sha":"ad07f02b12d421ad840be1b8d92c380895939bea","source":"kanji/04eba.svg"},"今":{"paths":["M49.42,14.25c0.1,1.11-0.11,2.93-0.71,4.47C44.5,29.5,32,47.25,11.5,61.75","M50.66,18.99c6.1,7.28,32.37,31.03,39.1,36.36c2.28,1.81,5.21,2.58,7.49,3.09","M39.23,50.26c1.27,0.24,2.64,0.37,4.13,0.18c5.39-0.68,11.02-1.69,15.86-2.31c1.8-0.23,3.66-0.38,4.8-0.08","M33.25,67.75c2.12,0.38,3.57,0.61,6,0.25c6.31-0.93,18.5-3.25,25.24-4.44C68.48,62.85,70,65,68,68.75C63.33,77.5,58.75,85,53,94.5"],"sha":"0071a01ba358c1c0ed3e3dd066db26039e845f5f","source":"kanji/04eca.svg"},"寺":{"paths":["M29.88,28.28c1.66,0.31,3.87,0.6,6.37,0.31c10.23-1.18,24.38-2.59,37.19-3.31c2.76-0.16,4.43,0.15,5.82,0.3","M52.55,10.37c1.2,1.13,1.82,2.62,1.82,4.6c0,8.45,0.13,26.9,0.13,27.79","M13.38,45.54c2.71,0.64,7.69,0.85,10.39,0.64c20.86-1.56,45.36-3.47,61.38-3.94c4.51-0.13,7.22,0.31,9.48,0.63","M21.13,64.99c1.9,0.46,5.39,0.54,7.3,0.46c16.2-0.7,40.2-3.2,55.42-3.64c3.17-0.09,5.07,0.22,6.66,0.44","M66.07,49.33c0.99,0.99,1.65,2.79,1.65,4.81c0,12.04-0.15,34.92-0.15,39.02c0,9.83-5.96,1.47-7.96,0.21","M36,74.25c3.18,1.9,8.21,7.8,9,10.75"],"sha":"449e7b5ee219028d6fd8acc216354b952e464fdb","source":"kanji/05bfa.svg"},"時":{"paths":["M16,29.84c0.75,0.66,1.21,1.62,1.21,3.07c0,1.18-0.16,30.08-0.21,40.85c-0.01,2.42-0.02,3.95-0.02,4.08","M17.78,30.74c4.65-0.63,16.12-2.07,17.6-2.25c1.52-0.18,3,1.5,2.88,2.57c-0.24,2.17-0.36,24.9-0.35,40.79c0,1.63-0.12,3.35-0.12,4.43","M18.75,52c4.5-0.75,13.5-2.12,18.22-2.35","M17.8,74.52c6.2-0.92,11.45-1.89,18.94-2.7","M51.44,29.03c1.37,0.44,3.63,0.34,5,0.19c9.79-1.09,16.34-2.34,25.62-3.08c2.27-0.18,3.9-0.04,5.04,0.18","M67.59,11.37c0.89,0.9,1.59,2.24,1.59,3.75c0,8.39,0.03,27.02,0.03,27.6","M45.38,45.35c1.49,0.44,4.21,0.59,5.71,0.44c11.29-1.16,25.66-3.29,39.2-3.99c2.48-0.13,3.97,0.21,5.21,0.43","M46,60.99c1.43,0.46,4.04,0.58,5.49,0.46c12.01-1.07,26.89-3.07,39.07-3.89c2.38-0.16,4.41,0.22,5.6,0.44","M78.07,46.08c1.11,1.11,1.66,2.56,1.71,5.06c0.23,12.03-0.09,34.43-0.09,38.52c0,9.83-5.42,2.19-7.66-0.04","M56.75,70.38c2.87,1.76,6.55,6.38,7.27,9.12"],"sha":"8a275c8007534ce799ab3316b9388a3ad4ce9455","source":"kanji/06642.svg"},"半":{"paths":["M26.02,22.58c3.9,2.41,10.07,9.89,11.04,13.63","M82.75,18.75c0.16,1.19-0.39,2.25-1.01,3.2c-2.57,3.96-7.16,8.76-12.62,12.92","M28.3,48.57c1.78,0.38,5.07,0.21,6.83,0.03c10.62-1.09,29.12-2.99,38.5-3.67c2.97-0.22,4.75-0.17,6.24,0.02","M13.5,67.22c2.25,0.91,6.85,1.03,9.22,0.78c18.28-1.87,40.4-3.58,62.61-4.38c4-0.14,6.41,0.25,8.42,0.52","M52.67,11.5c1.23,1.23,1.85,3.17,1.85,4.4c0,7.6,0.1,54.35,0.1,75.1c0,3.18-0.07,5.46-0.11,6.5"],"sha":"641fc9f9d464fda1dc3d1e0061e168c3e1bf4088","source":"kanji/0534a.svg"},"刀":{"paths":["M23.34,27.56c2.19,0.76,4.95,0.62,6.87,0.41c15.78-1.72,41.52-5.94,50.19-6.72c5.64-0.51,8.15,2.77,7.83,6.31c-0.83,9.35-7.98,45.4-15.67,56.15C67,91.5,63.75,89,59.54,83.94","M49.81,29.06c0.7,2.01,0.74,3.8,0.37,5.63C46.59,52,36.12,73,16.62,86.88"],"sha":"11dbe0f1974800e09fac68bd3543d2deba177bbe","source":"kanji/05200.svg"},"分":{"paths":["M41.12,19.38c0.25,1.24-0.44,3.01-1.1,4.08C34.31,32.72,27.13,40.62,13,51.25","M54.69,13.75c7.56-0.12,20.68,19.17,29.41,25.95c3.07,2.39,6.02,4.05,10.4,5.3","M29.35,55.37c2.42,0.83,4.97,0.75,7.42,0.37c11.06-1.7,28.87-5.3,34.1-5.76c3.69-0.33,5.08,1.48,4.88,3.77c-0.54,6.05-5.94,29.03-10.5,36.3c-4.99,7.96-5.74,4.21-9.84-0.49","M49.12,57.25c0.15,1.49,0.06,2.72-0.56,4.08C43.5,72.5,35.75,82,22.5,90.75"],"sha":"f09cc55e27e4fd03061021713beb892af8f3129f","source":"kanji/05206.svg"}});
Object.assign(KANJI_DETAILS,{
  "本": {
    "parts": [
      [
        "木",
        "Árbol"
      ],
      [
        "一",
        "Marca horizontal en la base"
      ]
    ],
    "primary": "ほん",
    "other": [
      [
        "もと",
        "Origen o base"
      ],
      [
        "ぽん・ぼん",
        "Cambios del contador de objetos alargados"
      ]
    ],
    "on": "ほん",
    "kun": "もと",
    "usage": "本 como libro se lee ほん; como origen, もと. También cuenta objetos largos como bolígrafos y botellas. Para contar libros se usa 冊, no 本. El contador cambia de sonido en 1, 3, 6, 8 y 10.",
    "meaningMemo": "Marca la base de un árbol con una raya. De la madera del árbol imagina que salen las hojas de un libro; así unes origen y libro.",
    "readingMemo": "Imagina un libro con la etiqueta HON. Relaciona el inicio de «honda» con ほん.",
    "hint": "Recuerda el inicio de «honda», con nasal final.",
    "examples": [
      [
        "本",
        "ほん",
        "Libro"
      ],
      [
        "日本",
        "にほん／にっぽん",
        "Japón"
      ],
      [
        "二本",
        "にほん",
        "Dos objetos largos"
      ],
      [
        "三本",
        "さんぼん",
        "Tres objetos largos"
      ],
      [
        "六本",
        "ろっぽん",
        "Seis objetos largos"
      ],
      [
        "八本",
        "はっぽん",
        "Ocho objetos largos"
      ],
      [
        "十本",
        "じゅっぽん／じっぽん",
        "Diez objetos largos"
      ],
      [
        "本屋",
        "ほんや",
        "Librería"
      ],
      [
        "本当",
        "ほんとう",
        "Verdad; de verdad"
      ]
    ]
  },
  "人": {
    "parts": [
      [
        "人",
        "Silueta de una persona"
      ]
    ],
    "primary": "ひと",
    "other": [
      [
        "にん",
        "Contador de personas: 三人, 何人"
      ],
      [
        "じん",
        "Nacionalidad: 日本人, 外国人"
      ]
    ],
    "on": "じん・にん",
    "kun": "ひと",
    "usage": "ひと es persona cuando aparece solo. Para contar personas se usa にん, con 一人 (ひとり) y 二人 (ふたり) como excepciones. En 四人 se dice よにん. Para nacionalidades suele usarse じん.",
    "meaningMemo": "Imagina una persona dando un gran paso: los dos trazos dibujan sus piernas.",
    "readingMemo": "Piensa en una persona famosa que es un HIT. Añade una o para recordar ひと.",
    "hint": "Recuerda una canción muy popular en inglés y añade una o.",
    "examples": [
      [
        "人",
        "ひと",
        "Persona"
      ],
      [
        "一人",
        "ひとり",
        "Una persona"
      ],
      [
        "二人",
        "ふたり",
        "Dos personas"
      ],
      [
        "四人",
        "よにん",
        "Cuatro personas"
      ],
      [
        "何人",
        "なんにん",
        "Cuántas personas"
      ],
      [
        "日本人",
        "にほんじん／にっぽんじん",
        "Persona japonesa"
      ],
      [
        "外国人",
        "がいこくじん",
        "Persona extranjera"
      ]
    ]
  },
  "今": {
    "parts": [
      [
        "𠆢",
        "Techo: variante superior de 人"
      ],
      [
        "",
        "Trazo corto y forma doblada inferior"
      ]
    ],
    "primary": "いま",
    "other": [
      [
        "こん",
        "今週, 今月, 今晩"
      ],
      [
        "きょう・けさ・ことし",
        "Lecturas de palabras completas: 今日, 今朝, 今年"
      ]
    ],
    "on": "こん・きん",
    "kun": "いま",
    "usage": "今 solo se lee いま. En varios compuestos se utiliza こん. 今日 (きょう), 今朝 (けさ) y 今年 (ことし) se memorizan como palabras completas, no como lecturas del kanji aislado.",
    "meaningMemo": "Bajo un techo hay un reloj que marca el instante presente. Solo importa el momento que estás viviendo ahora.",
    "readingMemo": "Imagina una imagen que aparece en este mismo instante. El inicio de «imagen» recuerda いま.",
    "hint": "Recuerda el inicio de la palabra española que designa una representación visual.",
    "examples": [
      [
        "今",
        "いま",
        "Ahora"
      ],
      [
        "今日",
        "きょう",
        "Hoy"
      ],
      [
        "今朝",
        "けさ",
        "Esta mañana"
      ],
      [
        "今月",
        "こんげつ",
        "Este mes"
      ],
      [
        "今年",
        "ことし",
        "Este año"
      ],
      [
        "今晩",
        "こんばん",
        "Esta noche"
      ],
      [
        "今度",
        "こんど",
        "Esta vez; la próxima vez"
      ]
    ]
  },
  "寺": {
    "parts": [
      [
        "土",
        "Tierra, suelo"
      ],
      [
        "寸",
        "Medida tradicional; forma asociada a la mano"
      ]
    ],
    "primary": "てら",
    "other": [
      [
        "じ",
        "寺院 (じいん) y nombres como 東大寺 (とうだいじ)"
      ]
    ],
    "on": "じ",
    "kun": "てら",
    "usage": "寺 (てら) y お寺 (おてら) significan templo budista. じ aparece en compuestos y nombres de templos. Un santuario sintoísta se llama 神社 (じんじゃ). Este carácter también ayuda a reconocer 時.",
    "meaningMemo": "Imagina el suelo de un templo y unas manos colocando una pequeña ofrenda. Relaciona las dos piezas con un templo budista.",
    "readingMemo": "Imagina un templo de terracota. Las sílabas te-ra de terracota recuerdan てら.",
    "hint": "Recuerda un material cerámico rojizo y el comienzo de su nombre.",
    "examples": [
      [
        "寺",
        "てら",
        "Templo budista"
      ],
      [
        "寺院",
        "じいん",
        "Templo budista (formal)"
      ],
      [
        "東大寺",
        "とうだいじ",
        "Tōdai-ji, templo de Nara"
      ]
    ]
  },
  "時": {
    "parts": [
      [
        "日",
        "Sol, día"
      ],
      [
        "寺",
        "Templo budista"
      ]
    ],
    "primary": "じ",
    "other": [
      [
        "とき",
        "Momento u ocasión: lectura de 時 aislado que se evalúa"
      ],
      [
        "とけい",
        "Lectura de la palabra completa 時計, reloj"
      ]
    ],
    "on": "じ",
    "kun": "とき",
    "usage": "じ es prioritario para decir las horas. 時 aislado como momento se lee とき. 時間 (じかん) expresa tiempo o duración. Las horas 四時, 七時 y 九時 tienen lecturas numéricas particulares. 時計 (とけい) se aprende como palabra completa.",
    "meaningMemo": "El sol se mueve junto al templo. Observa la sombra y escucha las campanas para saber qué hora es.",
    "readingMemo": "寺 y 時 comparten la lectura china じ: el templo te ayuda a recordar las horas. Para とき imagina el tic-toc de un reloj y asocia el sonido con el momento.",
    "hint": "Recuerda el sonido de un reloj y la lectura nativa de dos moras.",
    "examples": [
      [
        "時",
        "とき",
        "Momento u ocasión"
      ],
      [
        "一時",
        "いちじ",
        "La una"
      ],
      [
        "七時",
        "しちじ",
        "Las siete"
      ],
      [
        "九時",
        "くじ",
        "Las nueve"
      ],
      [
        "何時",
        "なんじ",
        "Qué hora"
      ],
      [
        "時間",
        "じかん",
        "Tiempo o duración"
      ],
      [
        "二時間",
        "にじかん",
        "Dos horas de duración"
      ],
      [
        "時計",
        "とけい",
        "Reloj"
      ]
    ]
  },
  "半": {
    "parts": [
      [
        "十",
        "Cruz central"
      ],
      [
        "",
        "Dos trazos superiores y otra horizontal"
      ]
    ],
    "primary": "はん",
    "other": [
      [
        "なかば",
        "Mitad o punto intermedio: 半ば, lectura menos prioritaria"
      ]
    ],
    "on": "はん",
    "kun": "なか（ば）",
    "usage": "半 indica la mitad. Para decir treinta minutos después de una hora, añade 半: 五時半. 半分 (はんぶん) es la mitad de algo; 半年 (はんとし) es medio año.",
    "meaningMemo": "Imagina un pastel cortado por la línea vertical en dos mitades iguales.",
    "readingMemo": "Parte una hamburguesa en dos mitades. El inicio de «hamburguesa» recuerda はん.",
    "hint": "Recuerda una comida redonda de la mnemotecnia y el inicio de su nombre.",
    "examples": [
      [
        "半分",
        "はんぶん",
        "La mitad"
      ],
      [
        "一時半",
        "いちじはん",
        "La una y media"
      ],
      [
        "四時半",
        "よじはん",
        "Las cuatro y media"
      ],
      [
        "半年",
        "はんとし",
        "Medio año"
      ]
    ]
  },
  "刀": {
    "parts": [
      [
        "刀",
        "Silueta de una espada o de su hoja"
      ]
    ],
    "primary": "かたな",
    "other": [
      [
        "とう",
        "日本刀 (にほんとう), 木刀 (ぼくとう)"
      ]
    ],
    "on": "とう",
    "kun": "かたな",
    "usage": "刀 aislado se lee かたな. とう aparece en nombres de tipos de espada. Se incluye por el orden de tu libro y porque ayuda a reconocer el componente de 分; este vocabulario es menos prioritario para N5 que la hora.",
    "meaningMemo": "Reconoce la silueta de la hoja de una espada japonesa.",
    "readingMemo": "Katana ya se utiliza en español para nombrar la espada japonesa. Relaciona esa palabra con かたな.",
    "hint": "Recuerda el nombre habitual de la espada japonesa en español.",
    "examples": [
      [
        "刀",
        "かたな",
        "Espada"
      ],
      [
        "木刀",
        "ぼくとう",
        "Espada de madera"
      ],
      [
        "竹刀",
        "しない",
        "Espada de bambú de kendō (lectura especial)"
      ]
    ]
  },
  "分": {
    "parts": [
      [
        "八",
        "Trazos que se separan"
      ],
      [
        "刀",
        "Hoja; cortar"
      ]
    ],
    "primary": "ふん",
    "other": [
      [
        "ぷん",
        "Minutos: 一分, 三分, 六分"
      ],
      [
        "ぶん",
        "Parte o porción: 半分, 自分"
      ],
      [
        "わ（かる）",
        "分かる = entender"
      ],
      [
        "わ（ける）",
        "分ける = dividir, repartir"
      ]
    ],
    "on": "ぶん・ふん・ぶ",
    "kun": "わ（ける）・わ（かれる）・わ（かる）・わ（かつ）",
    "usage": "Para los minutos se alternan ふん y ぷん. Los números 1, 3, 4, 6, 8 y 10 usan habitualmente ぷん, con variantes válidas en 4, 8 y 10. 2, 5, 7 y 9 usan ふん. En 半分 se usa ぶん. 分かる y 分ける tienen lectura nativa. Distingue 十分 (じゅっぷん, diez minutos) de 十分 (じゅうぶん, suficiente).",
    "meaningMemo": "Imagina dividir un pastel en porciones. La hoja separa dos partes. El reloj divide una hora en sesenta minutos.",
    "readingMemo": "Imagina un cronómetro que hace «pun» al finalizar un minuto. Recuerda ふん como base y ぷん como variante. Asocia ぶん a una porción de pastel.",
    "hint": "Recuerda el sonido base del contador y su variante con p.",
    "examples": [
      [
        "二分",
        "にふん",
        "Dos minutos"
      ],
      [
        "三分",
        "さんぷん",
        "Tres minutos"
      ],
      [
        "四分",
        "よんぷん／よんふん",
        "Cuatro minutos"
      ],
      [
        "五分",
        "ごふん",
        "Cinco minutos"
      ],
      [
        "六分",
        "ろっぷん",
        "Seis minutos"
      ],
      [
        "七分",
        "ななふん",
        "Siete minutos"
      ],
      [
        "八分",
        "はっぷん／はちふん",
        "Ocho minutos"
      ],
      [
        "九分",
        "きゅうふん",
        "Nueve minutos"
      ],
      [
        "十分",
        "じゅっぷん／じっぷん",
        "Diez minutos"
      ],
      [
        "何分",
        "なんぷん",
        "Cuántos minutos"
      ],
      [
        "半分",
        "はんぶん",
        "La mitad"
      ],
      [
        "十分",
        "じゅうぶん",
        "Suficiente"
      ],
      [
        "分かる",
        "わかる",
        "Entender"
      ],
      [
        "分ける",
        "わける",
        "Dividir, repartir"
      ],
      [
        "自分",
        "じぶん",
        "Uno mismo"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "木": {
    "n": 75,
    "strokes": 4,
    "name": "き・きへん",
    "roman": "ki / kihen",
    "meaning": "Árbol · madera",
    "description": "Un tronco con ramas y raíces. Se relaciona frecuentemente con árboles, madera y objetos fabricados con ella, aunque la clasificación no determina el significado.",
    "examples": [
      [
        "木",
        "árbol"
      ],
      [
        "本",
        "libro; origen"
      ],
      [
        "林",
        "arboleda"
      ],
      [
        "森",
        "bosque"
      ],
      [
        "机",
        "escritorio"
      ]
    ]
  },
  "人": {
    "n": 9,
    "strokes": 2,
    "name": "ひと・にんべん・ひとやね",
    "roman": "hito / ninben / hitoyane",
    "meaning": "Persona",
    "description": "Su forma independiente es 人. A la izquierda suele aparecer como 亻 (にんべん) y encima como 𠆢 (ひとやね).",
    "examples": [
      [
        "人",
        "persona"
      ],
      [
        "今",
        "ahora"
      ],
      [
        "休",
        "descansar"
      ],
      [
        "体",
        "cuerpo"
      ],
      [
        "何",
        "qué"
      ]
    ]
  },
  "寸": {
    "n": 41,
    "strokes": 3,
    "name": "すん",
    "roman": "sun",
    "meaning": "Medida tradicional · mano",
    "description": "Una antigua unidad de longitud de aproximadamente tres centímetros. La forma se asocia históricamente a la mano, pero no siempre expresa una medida.",
    "examples": [
      [
        "寸",
        "medida"
      ],
      [
        "寺",
        "templo"
      ],
      [
        "対",
        "opuesto"
      ],
      [
        "専",
        "especializado"
      ],
      [
        "尊",
        "respetar"
      ]
    ]
  },
  "日": {
    "n": 72,
    "strokes": 4,
    "name": "ひ・ひへん・にちへん",
    "roman": "hi / hihen / nichihen",
    "meaning": "Sol · día",
    "description": "Marco rectangular con una línea interior. Suele relacionarse con el sol, la luz, los días y el tiempo. 目 tiene dos líneas interiores.",
    "examples": [
      [
        "日",
        "sol; día"
      ],
      [
        "時",
        "hora"
      ],
      [
        "明",
        "brillante"
      ],
      [
        "早",
        "temprano"
      ],
      [
        "晴",
        "despejado"
      ]
    ]
  },
  "刀": {
    "n": 18,
    "strokes": 2,
    "name": "かたな・りっとう",
    "roman": "katana / rittou",
    "meaning": "Hoja · cuchillo · espada",
    "description": "Puede aparecer como 刀 o a la derecha como 刂 (りっとう). Se asocia frecuentemente con cortar o separar.",
    "examples": [
      [
        "刀",
        "espada"
      ],
      [
        "分",
        "dividir"
      ],
      [
        "切",
        "cortar"
      ],
      [
        "初",
        "primero"
      ],
      [
        "別",
        "separar"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "本": {
    "rad": "木",
    "loc": "La estructura principal es 木; la raya corta marca la parte baja del tronco.",
    "source": "https://www.kanjipedia.jp/kanji/0006505700",
    "components": [
      [
        "木",
        "Árbol",
        "Radical de diccionario de 本"
      ],
      [
        "一",
        "Marca horizontal en la base",
        "Componente visual de 本"
      ]
    ]
  },
  "人": {
    "rad": "人",
    "loc": "Todo el kanji es su propio radical.",
    "source": "https://www.kanjipedia.jp/kanji/0003678400",
    "components": [
      [
        "人",
        "Silueta de una persona",
        "Radical de diccionario de 人"
      ]
    ]
  },
  "今": {
    "rad": "人",
    "loc": "El techo 𠆢 es la variante superior de 人. Los trazos de debajo completan la forma.",
    "source": "https://www.kanjipedia.jp/kanji/0002417400",
    "components": [
      [
        "𠆢",
        "Techo: variante superior de 人",
        "Radical de diccionario de 今"
      ],
      [
        "",
        "Trazo corto y forma doblada inferior",
        "Componente visual de 今"
      ]
    ]
  },
  "寺": {
    "rad": "寸",
    "loc": "寸 es la parte inferior y el radical. 土, en la parte superior, es otro componente.",
    "source": "https://www.kanjipedia.jp/kanji/0002844800/",
    "components": [
      [
        "土",
        "Tierra, suelo",
        "Componente visual de 寺"
      ],
      [
        "寸",
        "Medida tradicional; forma asociada a la mano",
        "Radical de diccionario de 寺"
      ]
    ]
  },
  "時": {
    "rad": "日",
    "loc": "日 es el radical de clasificación a la izquierda; 寺 es el componente fonético que ayuda a recordar じ.",
    "source": "https://www.kanjipedia.jp/kanji/0002876900",
    "components": [
      [
        "日",
        "Sol, día",
        "Radical de diccionario de 時"
      ],
      [
        "寺",
        "Templo budista",
        "Componente fonético; comparte じ."
      ]
    ]
  },
  "半": {
    "rad": "十",
    "loc": "半 se clasifica bajo 十. La cruz central ayuda a identificar su forma; no es una explicación etimológica.",
    "source": "https://www.kanjipedia.jp/kanji/0005726200",
    "components": [
      [
        "十",
        "Cruz central",
        "Radical de diccionario de 半"
      ],
      [
        "",
        "Dos trazos superiores y otra horizontal",
        "Componente visual de 半"
      ]
    ]
  },
  "刀": {
    "rad": "刀",
    "loc": "El carácter entero es su propio radical. También existe la forma lateral 刂.",
    "source": "https://www.kanjipedia.jp/kanji/0005143800/",
    "components": [
      [
        "刀",
        "Silueta de una espada o de su hoja",
        "Radical de diccionario de 刀"
      ]
    ]
  },
  "分": {
    "rad": "刀",
    "loc": "刀 es el radical, debajo de 八. Los dos trazos superiores evocan separación.",
    "source": "https://www.kanjipedia.jp/kanji/0006175200",
    "components": [
      [
        "八",
        "Trazos que se separan",
        "Componente visual de 分"
      ],
      [
        "刀",
        "Hoja; cortar",
        "Radical de diccionario de 分"
      ]
    ]
  }
});
function detailData(i){return KANJI_DETAILS[i.k]||{parts:[[i.k,i.parts]],primary:i.read.split(" / ")[0],on:"",kun:"",usage:"Aprende la lectura en palabras reales.",meaningMemo:i.memo,readingMemo:READING_CUES[i.id]?.[0]||"",hint:READING_CUES[i.id]?.[1]||"",examples:i.extra?[i.extra]:[]};}

function strokeDiagram(paths, step, animated=false){
 const lines='<path d="M54.5 0V109M0 54.5H109" stroke="var(--line)" stroke-width=".7" stroke-dasharray="3 3" fill="none"/>';
 const base=paths.map(d=>'<path d="'+esc(d)+'" fill="none" stroke="currentColor" stroke-width="3.6" opacity=".16"/>').join("");
 const ink=paths.map((d,j)=>{if(!animated&&j>step)return ""; const current=!animated&&j===step;return '<path d="'+esc(d)+'" pathLength="1" fill="none" stroke="'+(current?'var(--primary)':'currentColor')+'" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" class="'+(animated?'stroke-ink':'')+'" '+(animated?'style="--stroke-delay:'+j*.72+'s"':'')+'/>';}).join("");
 let dot="";
 if(!animated&&step>=0){const m=paths[step].match(/^[Mm]\s*(-?[\d.]+)[,\s]+(-?[\d.]+)/);if(m)dot='<circle cx="'+m[1]+'" cy="'+m[2]+'" r="3" fill="var(--primary)" stroke="var(--paper)" stroke-width=".8"/>';}
 return '<svg viewBox="0 0 109 109" aria-hidden="true" class="stroke-svg">'+lines+base+ink+dot+'</svg>';
}

function strokePanel(i){
 const d=KANJIVG_STROKES[i.k];if(!d)return '<h3>Orden de trazos</h3><p class="muted">La animación de este carácter todavía no está disponible.</p>';
 const paths=d.paths;
 return '<div class="stroke-layout"><div class="stroke-player">'+strokeDiagram(paths,-1,true)+'<div class="actions" style="justify-content:center">'+btn('↻ Reproducir','strokeplay','secondary smallbtn')+'</div></div><div><h3>'+paths.length+' '+(paths.length===1?'trazo':'trazos')+'</h3><p class="muted">Mira el movimiento y repite cada trazo en el mismo orden. El punto señala dónde comienza el trazo destacado.</p><div class="stroke-strip">'+paths.map((_,j)=>'<figure class="stroke-step">'+strokeDiagram(paths,j)+'<figcaption>'+ (j+1) +'</figcaption></figure>').join('')+'</div><p class="small stroke-credit">Datos y diagramas adaptados de <a href="https://kanjivg.tagaini.net/" target="_blank" rel="noopener">KanjiVG · Ulrich Apel</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a> · <a href="https://github.com/KanjiVG/kanjivg/blob/master/'+esc(d.source)+'" target="_blank" rel="noopener">SVG original</a>. Animación y secuencia coloreada derivadas bajo la misma licencia.</p></div></div>';
}

function renderKanjiDetail(l,i,s){
 const d=detailData(i),tabs=[["parts","Componentes"],["meaning","Significado"],["reading","Lecturas"],["examples","Ejemplos"],["strokes","Trazos"]];
 const idx=tabs.findIndex(t=>t[0]===lessonTab),next=tabs[idx+1];
 const parts=visualComponents(i,d);
 const other=(d.other||[]).map(([reading,use])=>'<div class="readbox"><div class="small">Otra lectura útil</div><div class="jp" lang="ja">'+esc(reading)+'</div><p>'+esc(use)+'</p></div>').join("");
 const words=[[i.word,i.wordReadKana?.join('／')||i.wordRead,i.wordMeaning,"Se evalúa"],...(d.examples||[]).map(x=>[...x,"Ejemplo de contexto"])];
 let content="";
 if(lessonTab==="parts")content='<div class="eyebrow">Forma y componentes</div><h2>Reconoce la estructura</h2><p class="muted">Un kanji puede contener varias piezas, pero se clasifica bajo un radical principal en el índice clásico. Este radical no siempre explica su significado.</p>'+dictionaryRadical(i)+'<div class="detail-split"><div><h3>Otros componentes y forma</h3><p class="muted">'+esc(i.parts)+'</p><div class="component-row">'+parts+'</div><p class="small">Los componentes visuales pueden coincidir con otros radicales, sin ser el radical de clasificación de este carácter.</p></div><div class="hintbox"><h3>En qué fijarte</h3><p>'+esc(i.hint)+'</p></div></div>';
 if(lessonTab==="meaning")content='<div class="detail-split"><div><div class="eyebrow">Significado principal</div><h2>'+esc(i.meaning.charAt(0).toUpperCase()+i.meaning.slice(1))+'</h2><p class="muted">Respuestas admitidas: '+esc(i.mean.join(', '))+'</p></div><div class="hintbox"><h3>✧ Mnemotecnia de significado</h3><p>'+esc(d.meaningMemo)+'</p><p class="small" style="margin-top:8px">Visualiza la escena; es una asociación de memoria, no una explicación histórica.</p></div></div>';
 if(lessonTab==="reading")content='<div class="eyebrow">Lecturas de uso inicial · N5</div><div class="reading-grid"><div class="readbox primary-reading"><div class="small">Prioridad para recordar</div><div class="jp" lang="ja">'+esc(d.primary)+'</div><small>Lectura prioritaria para este uso</small></div>'+other+'<div class="readbox"><div class="small">'+(l.id==='l01'?'Contador tradicional':'Lectura en contexto')+'</div>'+(l.id==='l01'?'':'<strong lang="ja">'+esc(i.word)+'</strong>')+'<div class="jp" lang="ja">'+esc(i.wordReadKana?.join('／')||i.wordRead)+'</div><p>'+esc(i.wordMeaning)+'</p></div></div><p class="reading-context">'+esc(d.usage)+'</p><div class="reading-types"><span>On’yomi 音読み: <b lang="ja">'+esc(d.on||'—')+'</b></span><span>Kun’yomi 訓読み: <b lang="ja">'+esc(d.kun||'—')+'</b></span></div><div class="hintbox"><h3>✧ Mnemotecnia de lectura</h3><p>'+esc(d.readingMemo)+'</p></div><p class="small">La pregunta de lectura indica el uso que debes recordar. En una palabra concreta se exige la lectura que corresponde a esa palabra.</p>';
 if(lessonTab==="examples")content='<div class="eyebrow">Vocabulario en contexto</div><h2>Lee el kanji en palabras reales</h2><div class="context-words">'+words.map(([word,reading,meaning,label])=>'<div class="wordrow"><div class="example-japanese" lang="ja"><span class="example-kanji jp">'+esc(word)+'</span><span class="example-reading jp" aria-label="Lectura: '+esc(reading)+'">'+esc(reading)+'</span></div><div class="example-translation"><strong>'+esc(meaning)+'</strong><br><small>'+esc(label)+'</small></div></div>').join("")+'</div><section class="example-sentence" aria-label="Oración de ejemplo"><div class="eyebrow">Oración de ejemplo</div><p class="example-sentence-ja jp" lang="ja">'+esc(i.sentence).split(esc(i.word)).join('<strong class="example-sentence-target">'+esc(i.word)+'</strong>')+'</p><p class="example-sentence-es">'+esc(i.sentenceEs)+'</p></section>';
 if(lessonTab==="strokes")content='<div class="eyebrow">Escritura · 筆順</div><h2>Orden de los trazos</h2>'+strokePanel(i);
 return '<section class="card kanji-focus"><div class="focus-hero"><div class="focus-meta"><span>'+esc(STAGES[s.stage])+'</span><span>'+ (selected+1) +' / '+l.items.length+'</span></div><div class="focus-character">'+btn(icon('back'),'prev','focus-arrow',selected===0?'disabled aria-label="Kanji anterior"':'aria-label="Kanji anterior"')+'<div><div class="focus-glyph jp" lang="ja">'+esc(i.k)+'</div><div class="focus-meaning">'+esc(i.meaning.charAt(0).toUpperCase()+i.meaning.slice(1))+'</div></div>'+btn(icon('arrow'),'next','focus-arrow',selected===l.items.length-1?'disabled aria-label="Kanji siguiente"':'aria-label="Kanji siguiente"')+'</div><div class="focus-positions" aria-label="Seleccionar posición">'+l.items.map((k,j)=>'<button type="button" class="focus-dot '+(selected===j?'active':'')+'" data-action="select:'+j+'" aria-label="Kanji '+(j+1)+'" '+(selected===j?'aria-current="step"':'')+'></button>').join("")+'</div></div><div class="detail-tabs" role="tablist" aria-label="Categorías de aprendizaje">'+tabs.map(([key,label])=>'<button type="button" id="ktab-'+key+'" role="tab" aria-selected="'+(lessonTab===key)+'" aria-controls="kanji-tab-panel" class="'+(lessonTab===key?'active':'')+'" data-action="tab:'+key+'">'+label+'</button>').join("")+'</div><div class="detail-panel" id="kanji-tab-panel" role="tabpanel" aria-labelledby="ktab-'+lessonTab+'">'+content+'</div><div class="detail-footer"><span class="small">'+(idx+1)+' / '+tabs.length+' · '+esc(tabs[idx][1])+'</span>'+(next?btn('Siguiente: '+next[1]+' '+icon('arrow'),'tab:'+next[0],'secondary smallbtn'):selected<l.items.length-1?btn('Siguiente kanji '+icon('arrow'),'next','primary smallbtn'):btn('Practicar lección '+icon('arrow'),'start:practice','primary smallbtn'))+'</div></section><p class="small detail-sources">Método de asociación visual inspirado en <a href="https://knowledge.wanikani.com/getting-started/unlocking-kanji/" target="_blank" rel="noopener">WaniKani</a> y las <a href="https://lo.jpf.go.jp/japanese-language/for-teachers/teaching-resources/gcse-picture-kanji-cards/" target="_blank" rel="noopener">tarjetas de Japan Foundation</a>. Mnemotecnias originales en español; lecturas prioritarias seleccionadas para principiantes, no una lista oficial del JLPT.</p>';
}
