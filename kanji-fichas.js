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
 return '<section class="dictionary-radical"><div class="eyebrow">Radical de diccionario · 部首 (ぶしゅ)</div><div class="radical-main"><div class="radical-glyph jp" lang="ja">'+esc(entry.rad)+'</div><div><h3>'+esc(rad.meaning)+'</h3><div class="radical-name"><b lang="ja">'+esc(rad.name)+'</b> · '+esc(rad.roman)+'</div><p class="small">Radical n.º '+rad.n+' de 214 · '+rad.strokes+' '+(rad.strokes===1?'trazo':'trazos')+'</p></div></div><p>'+esc(rad.description)+'</p><p class="radical-location"><b>En '+esc(i.k)+':</b> '+esc(entry.loc)+'</p><div class="small">Otros kanji de la misma familia</div><div class="radical-family">'+rad.examples.filter(([k])=>k!==i.k).map(([k,meaning])=>'<span><b lang="ja" class="jp">'+esc(k)+'</b> '+esc(meaning)+'</span>').join('')+'</div><a class="small" target="_blank" rel="noopener noreferrer" href="'+link+'">'+(entry.source&&entry.source.includes('j-nihongo.com')?'Consultar J-nihongo':'Consultar Kanjipedia')+' ↗</a></section>';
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
/* Lección 04: lecturas y radicales consultados en Kanjipedia; KanjiVG © Ulrich Apel, CC BY-SA 3.0. Asociaciones mnemotécnicas y oraciones propias. */
Object.assign(KANJIVG_STROKES,{"上":{"paths":["M52.31,15.88c1.15,1.15,2.01,3.12,2.01,5.12c0,0.82-0.22,63.62-0.25,64.63","M58,44.75c7-0.62,14.25-2.5,17.75-3c1.38-0.2,3.5-0.38,4.75,0","M13.38,88.28c3.6,1.15,7.45,0.62,11.13,0.34c16.23-1.23,41.16-2.66,60.24-2.92c3.65-0.05,7.47-0.32,11,0.82"],"sha":"8362069bc382c3f919b66efdcb96911b76ac0525","source":"kanji/04e0a.svg"},"下":{"paths":["M13.25,22.5c0.94,0.23,5.18,0.96,7.74,0.75c17.87-1.5,46.54-4.75,66.38-4.75c2.92,0,6.42,0.75,7.88,1.25","M52.97,23.25c0.93,1.07,1.56,2.75,1.56,5.3c0,8.65-0.2,39.42-0.27,57.2c-0.02,3.86-0.02,5.89-0.02,8.25","M67.83,37.17C72.75,39.5,79.88,47.62,82,52.12"],"sha":"0993d3fa6a76a7e7dca52df11aa367057d4d4cd2","source":"kanji/04e0b.svg"},"中":{"paths":["M19.89,36.87c1,1,1.74,2.25,2.01,3.65c1.13,5.71,2.58,13.06,4.17,22.97c0.27,1.68,0.55,4.43,0.83,6.26","M23.33,39.51C37.12,37.62,70.88,34,84,33.24c4.38-0.25,6,1.14,5.12,4.42c-1.53,5.7-5.61,20.18-6.12,22.09","M27.74,64.84C40.12,63.62,61.86,62.2,79,60.77c2.36-0.2,5.75-0.27,7.25-0.27","M52.5,11.5c1.44,1.44,2.25,3.5,2.25,5.06c0,0.9,0.06,56.6-0.15,76.69c-0.03,3.3-0.07,5.6-0.1,6.5"],"sha":"de3e025fd40a4252a84ea7f8ace8f04195af41ce","source":"kanji/04e2d.svg"},"外":{"paths":["M35.44,15.75c0.53,1.77,0.62,3.56,0.13,5.33C33.25,29.5,26.75,44.75,16.5,55","M36.72,28.81c1.47,0.25,3.12,0.16,4.56-0.14c3.52-0.72,5.83-1.04,9.45-2.2c3.61-1.17,4.39,1.7,3.77,3.54c-5.46,16.06-22.18,50.32-39.75,58.5","M27.5,47c3.71,1.68,9.57,6.89,10.5,9.5","M65.56,12.13c1.09,1.09,1.76,2.87,1.76,5.25c0,0.78-0.07,54.62-0.19,73.62c-0.02,3.16-0.04,5.33-0.06,6.13","M71.5,42.5c7.85,3.75,20.29,15.42,22.25,21.25"],"sha":"3b0f2ab23fea6ef6c78c97c2725e725159beb710","source":"kanji/05916.svg"},"右":{"paths":["M53.5,21.5c0.62,1.12,0.69,2.23,0.25,4C49.62,42,39.5,61,25.25,74.25","M13,42.15c1.9,0.56,5.9,0.52,7.79,0.34c23.41-2.24,49.76-5.74,67.67-6.3c3.24-0.1,6.45,0.31,9.17,0.81","M41.75,66.5c0.75,0.75,1.35,1.93,1.54,2.95c0.94,5,2.38,16.66,3.07,22.76c0.24,2.15,0.39,2.8,0.39,3.54","M43.25,68c5.25-0.5,29.75-3.25,37-3.75c1.75-0.12,3.24,1.52,3,2.75c-1,5.12-3.38,18-4.5,23.25","M47,93.25c5.79-0.2,19.51-1.58,28.25-2.23c2.21-0.17,4.18-0.27,5.75-0.27"],"sha":"318314933a8a6f092f2656edfe28b347af6af221","source":"kanji/053f3.svg"},"工":{"paths":["M28.25,31.97c2.28,0.53,4.93,0.8,7.34,0.53c12.41-1.38,27.81-4,41.59-4.54c2.4-0.09,4.58,0.1,6.56,0.54","M52.87,32.75c1.25,1.25,1.77,3.03,1.77,5.3c0,7.2-0.07,32.83-0.07,41.45","M15.5,83.05c2.26,0.33,5.6,0.75,8.84,0.51c17.03-1.3,43.16-4.3,60.65-5.03c3.84-0.16,8.46,0.53,10.38,1.03"],"sha":"6c31b073d5d3296d5928bfec93fef15a810ae89f","source":"kanji/05de5.svg"},"左":{"paths":["M20.75,40.17c2.95,0.49,5.68,0.29,8.64-0.05c14.5-1.68,29.75-4.47,47.22-5.96c2.83-0.24,5.87-0.58,8.64,0.26","M55.48,12.5c0.27,1.57,0.21,4.18-0.29,5.93C46.59,48.64,32.07,74.14,11.25,91","M43.25,64.59c1.25,0.29,2.38,0.29,3.86,0.17c4.86-0.37,17.91-2.17,26.92-3.77c1.88-0.33,3.97-0.5,5.97-0.11","M58.54,66.75c1.04,1.04,1.91,2.62,1.91,4.03c0,6.84,0.04,13.22,0.04,18.72","M28.5,92.25c2.76,0.84,5.92,0.51,8.75,0.34c14.54-0.9,32.08-2.65,48.13-3.26c3.25-0.12,6.38-0.17,9.49,0.93"],"sha":"f86bd4c21c16182dfb89dc778c683ccbec829d47","source":"kanji/05de6.svg"},"前":{"paths":["M33.5,14.5c3.34,2.07,8.64,8.5,9.48,11.72","M72.67,12c0.26,1.14,0.07,2.23-0.52,3.19c-2.12,3.41-6.02,8.65-8.6,11.31","M13.38,33.24c2.63,0.72,7.46,0.94,10.08,0.72c21.67-1.83,39.8-3.58,62.68-4.61c4.37-0.2,7.01,0.34,9.2,0.7","M24.65,45.46c1.1,1.29,1.63,2.92,1.63,4.17c0,3.05,0.1,28.65,0.08,40.62c0,3.23-0.03,5.46-0.1,6","M27.01,46.8c2.3-0.41,13.37-2.3,17.2-2.9c2.2-0.34,3.51,1.1,3.51,3.24c0,1.02-0.16,30.82-0.16,44.63c0,5.48-3.79,2.98-5.93,0.53","M27.65,60.01c5.72-0.76,13.63-1.81,18.59-2.32","M27.57,73.47c4.41-0.51,13.3-1.54,18.4-1.89","M62.27,47.58c1.2,1.2,1.76,2.67,1.76,4.58c0,8.93-0.01,15.1-0.09,18.59c-0.04,1.49-0.09,2.76-0.16,4.05","M78.85,39.25c1.26,1.26,2.01,2.88,2.01,5.02c0,14.56-0.01,42.91-0.01,47.87c0,8.62-5.96,1-7.46-0.25"],"sha":"d97359754f3d5ceae4202d7b4fa24c23d55c27c4","source":"kanji/0524d.svg"},"後":{"paths":["M34.25,18.38c0,1.3-0.24,2.26-0.93,3.05c-3.57,4.07-8.94,8.7-15.91,13.39","M38.75,36.62c0.14,1.32-0.42,2.67-1.13,3.79c-3.45,5.4-11.43,14.17-22.37,22.71","M28.4,54.36c0.81,0.81,1.38,2.02,1.38,3.28c0,0.68,0.03,25.57-0.07,35.86c-0.02,1.74-0.04,3.05-0.05,3.75","M61.16,12.62c0.29,1.07,0.21,2.43-0.39,3.54c-2.52,4.6-6.1,9.01-9.88,12.93c-1.01,1.05-1.26,2.17,0,2.68c2.96,1.19,6.3,3.11,8.88,5.07","M76.35,20.12c0.27,1.25-0.3,2.56-1,3.31c-7.6,8.19-16.6,16.57-26.61,25.32c-1.25,1.1-0.74,1.76,0.74,1.41C55.72,48.69,74.5,44.4,82.5,43","M77.88,36.25c3.66,2.21,9.46,9.07,10.38,12.5","M57.75,53c0.09,1.13,0.02,2.27-0.4,3.33c-2.2,5.51-7.08,13.22-15.6,20.92","M59.31,59.82c1.17,0.13,2.31,0.02,3.29-0.09c2.65-0.29,9.84-1.39,13.62-2.29c2.59-0.62,3.24,0.68,2.67,2.4C75.25,70.75,59.25,88.88,43.02,96.5","M54.75,67.5c2.52,0,19.5,15.75,31.17,24.23c2.31,1.68,4.74,3.38,7.58,4.01"],"sha":"17969c5d02ad4b49d93d5eb188e81c7f01116fc8","source":"kanji/05f8c.svg"}});
Object.assign(KANJI_DETAILS,{
  "上": {
    "parts": [
      [
        "一",
        "Línea horizontal de referencia"
      ],
      [
        "丨",
        "Trazo vertical hacia arriba"
      ],
      [
        "一",
        "Marca corta por encima"
      ]
    ],
    "primary": "うえ",
    "other": [
      [
        "じょう",
        "Compuestos como 上手 (じょうず), hábil"
      ],
      [
        "あ（がる）・あ（げる）",
        "上がる = subir; 上げる = elevar algo"
      ],
      [
        "のぼ（る）",
        "上る = subir o ascender"
      ]
    ],
    "on": "じょう・しょう",
    "kun": "うえ・うわ・かみ・あ（げる）・あ（がる）・のぼ（る）",
    "usage": "Para la posición física, usa うえ: つくえの上 = encima del escritorio. じょう se usa en compuestos, como 上手 (じょうず). 上がる es subir y 上げる es elevar algo. Aprende cada verbo con su terminación; じょう no sustituye a うえ en una expresión de posición.",
    "meaningMemo": "Imagina una mesa vista de lado: la horizontal larga es su superficie y la marca pequeña queda por encima. Si la marca está arriba, es 上; si queda debajo, es 下.",
    "readingMemo": "Imagina un ascensor que sube y alguien que exclama «¡u, eh!» al llegar arriba. Une las dos vocales う・え, sin añadir consonantes.",
    "hint": "Recuerda las dos vocales de la exclamación del ascensor.",
    "examples": [
      [
        "上",
        "うえ",
        "Arriba; encima"
      ],
      [
        "上の階",
        "うえのかい",
        "Piso de arriba"
      ],
      [
        "上がる",
        "あがる",
        "Subir"
      ],
      [
        "上げる",
        "あげる",
        "Elevar algo"
      ],
      [
        "上着",
        "うわぎ",
        "Chaqueta; prenda exterior"
      ],
      [
        "以上",
        "いじょう",
        "Como mínimo; o más"
      ]
    ]
  },
  "下": {
    "parts": [
      [
        "一",
        "Línea horizontal superior"
      ],
      [
        "丨",
        "Trazo vertical hacia abajo"
      ],
      [
        "",
        "Marca corta debajo de la línea"
      ]
    ],
    "primary": "した",
    "other": [
      [
        "か",
        "地下 (ちか), subterráneo"
      ],
      [
        "げ",
        "上下 (じょうげ), arriba y abajo"
      ],
      [
        "さ（がる）・さ（げる）",
        "下がる = bajar; 下げる = bajar algo"
      ],
      [
        "へた",
        "Lectura de la palabra completa 下手, poco hábil"
      ]
    ],
    "on": "か・げ",
    "kun": "した・しも・もと・さ（げる）・さ（がる）・くだ（る）・くだ（す）・くだ（さる）・お（ろす）・お（りる）",
    "usage": "した se usa para ubicar algo debajo: いすの下. En 地下 se lee か y en 上下, げ. 下手 (へた) es una lectura propia de la palabra completa. En 下さい (ください) y 下がる (さがる), aprende la lectura con la terminación correspondiente.",
    "meaningMemo": "Imagina un techo del que cuelga una pequeña lámpara. La lámpara está debajo de la línea superior. Es la imagen inversa de 上.",
    "readingMemo": "Imagina una SHIlla que baja hacia el sóTAno. Toma SHI y TA como pistas de sonido para した; son una aproximación, no una regla de pronunciación.",
    "hint": "Recuerda la silla que baja al sótano y las sílabas elegidas.",
    "examples": [
      [
        "下",
        "した",
        "Abajo; debajo"
      ],
      [
        "下の階",
        "したのかい",
        "Piso de abajo"
      ],
      [
        "地下",
        "ちか",
        "Subsuelo; subterráneo"
      ],
      [
        "地下鉄",
        "ちかてつ",
        "Metro"
      ],
      [
        "上下",
        "じょうげ",
        "Arriba y abajo"
      ],
      [
        "下がる",
        "さがる",
        "Bajar"
      ],
      [
        "下さい",
        "ください",
        "Por favor, deme"
      ]
    ]
  },
  "中": {
    "parts": [
      [
        "口",
        "Cuadro que delimita un espacio"
      ],
      [
        "丨",
        "Línea vertical que atraviesa su centro"
      ]
    ],
    "primary": "なか",
    "other": [
      [
        "ちゅう",
        "中国 (ちゅうごく), China; 勉強中 (べんきょうちゅう), estudiando"
      ],
      [
        "じゅう",
        "一日中 (いちにちじゅう), durante todo el día"
      ]
    ],
    "on": "ちゅう・じゅう",
    "kun": "なか",
    "usage": "なか significa dentro o centro. ちゅう aparece en 中国 y en actividades en curso, como 勉強中. じゅう expresa que algo abarca todo un periodo o espacio, como 一日中 o 世界中. No uses estas lecturas de compuesto como sustituto de なか cuando indica una posición.",
    "meaningMemo": "Dibuja una caja y atraviesa exactamente su centro con una varilla. La varilla señala dónde está el medio o interior.",
    "readingMemo": "Imagina una caja llena: «NAda CAbe» fuera de ella. Las sílabas NA y CA recuerdan なか.",
    "hint": "Recuerda las primeras sílabas de la frase sobre la caja llena.",
    "examples": [
      [
        "中",
        "なか",
        "Dentro; centro"
      ],
      [
        "箱の中",
        "はこのなか",
        "Dentro de la caja"
      ],
      [
        "中学校",
        "ちゅうがっこう",
        "Escuela secundaria"
      ],
      [
        "中国人",
        "ちゅうごくじん",
        "Persona china"
      ],
      [
        "勉強中",
        "べんきょうちゅう",
        "Estudiando; en proceso de estudiar"
      ],
      [
        "一日中",
        "いちにちじゅう",
        "Todo el día"
      ]
    ]
  },
  "外": {
    "parts": [
      [
        "夕",
        "Atardecer"
      ],
      [
        "卜",
        "Forma de adivinación"
      ]
    ],
    "primary": "そと",
    "other": [
      [
        "がい",
        "外国 (がいこく), país extranjero"
      ],
      [
        "ほか",
        "Otros; fuera de un conjunto"
      ],
      [
        "はず（す）・はず（れる）",
        "Quitar algo; salirse o desprenderse"
      ]
    ],
    "on": "がい・げ",
    "kun": "そと・ほか・はず（す）・はず（れる）",
    "usage": "そと es la lectura de fuera como lugar. がい aparece en 外国, 外国人 y 海外. ほか expresa otros o aparte; はずす es quitar o retirar algo. La lectura げ es menos prioritaria para esta etapa.",
    "meaningMemo": "Imagina que al caer la tarde sales de casa. El componente 夕 recuerda el atardecer; la pequeña marca a la derecha parece señalar hacia fuera.",
    "readingMemo": "Al salir, el SOl TOca tu cara. Toma SO y TO para recordar そと.",
    "hint": "Recuerda las primeras sílabas de las dos palabras de la escena con el sol.",
    "examples": [
      [
        "外",
        "そと",
        "Fuera"
      ],
      [
        "外に出る",
        "そとにでる",
        "Salir afuera"
      ],
      [
        "外国",
        "がいこく",
        "País extranjero"
      ],
      [
        "海外",
        "かいがい",
        "Extranjero; ultramar"
      ],
      [
        "外す",
        "はずす",
        "Quitar; retirar"
      ]
    ]
  },
  "右": {
    "parts": [
      [
        "𠂇",
        "Forma superior parecida a una mano"
      ],
      [
        "口",
        "Boca"
      ]
    ],
    "primary": "みぎ",
    "other": [
      [
        "う",
        "右折 (うせつ), giro a la derecha; vocabulario adicional"
      ],
      [
        "ゆう",
        "左右 (さゆう), izquierda y derecha"
      ]
    ],
    "on": "う・ゆう",
    "kun": "みぎ",
    "usage": "みぎ es la lectura que más necesitas para direcciones: 右にまがる (girar a la derecha). En compuestos como 左右 se usa ゆう, y en 右折, う. En la escritura de 右, el primer trazo es el inclinado y el segundo la horizontal; compáralo con 左.",
    "meaningMemo": "Imagina que con la mano derecha acercas un alimento a tu boca. La boca 口 es la pieza que distingue 右 de 左, que tiene 工 debajo.",
    "readingMemo": "Imagina que sostienes MI GItarra con la mano derecha. MI y GI recuerdan みぎ.",
    "hint": "Recuerda el posesivo y el inicio del instrumento musical.",
    "examples": [
      [
        "右",
        "みぎ",
        "Derecha"
      ],
      [
        "右に曲がる",
        "みぎにまがる",
        "Girar a la derecha"
      ],
      [
        "右側",
        "みぎがわ",
        "Lado derecho"
      ],
      [
        "右折",
        "うせつ",
        "Giro a la derecha (señalización)"
      ],
      [
        "左右",
        "さゆう",
        "Izquierda y derecha"
      ]
    ]
  },
  "工": {
    "parts": [
      [
        "工",
        "Herramienta con dos horizontales unidas por una vertical"
      ]
    ],
    "primary": "こう",
    "other": [
      [
        "く",
        "大工 (だいく), carpintero"
      ],
      [
        "たくみ",
        "Artesano; lectura poco habitual del kanji aislado"
      ]
    ],
    "on": "こう・く",
    "kun": "たくみ（poco frecuente）",
    "usage": "工 se aprende sobre todo como radical y elemento de palabras compuestas. こう aparece en 工場 y 工事; く en 大工. No es una forma habitual de decir trabajo por sí sola: para trabajo cotidiano se usa 仕事 (しごと). El vocabulario industrial es complementario, no una prioridad específica oficial de N5.",
    "meaningMemo": "Visualiza una herramienta de carpintería o una viga de taller. Su forma sencilla te recuerda el trabajo de fabricar cosas. Es también la pieza inferior de 左.",
    "readingMemo": "Imagina una COOperativa de trabajadores. El inicio de cooperativa ayuda a recordar こう, que lleva vocal larga.",
    "hint": "Recuerda el inicio de la palabra cooperativa y la vocal larga.",
    "examples": [
      [
        "工事",
        "こうじ",
        "Obras; construcción"
      ],
      [
        "工作",
        "こうさく",
        "Manualidades; fabricación"
      ],
      [
        "工業",
        "こうぎょう",
        "Industria"
      ],
      [
        "大工",
        "だいく",
        "Carpintero"
      ],
      [
        "人工",
        "じんこう",
        "Artificial"
      ]
    ]
  },
  "左": {
    "parts": [
      [
        "𠂇",
        "Forma superior parecida a una mano"
      ],
      [
        "工",
        "Herramienta; trabajo"
      ]
    ],
    "primary": "ひだり",
    "other": [
      [
        "さ",
        "左折 (させつ), giro a la izquierda; 左右 (さゆう), izquierda y derecha"
      ]
    ],
    "on": "さ",
    "kun": "ひだり",
    "usage": "ひだり es la lectura cotidiana para direcciones: 左にまがる (girar a la izquierda). さ aparece en compuestos. Izquierda y derecha se distinguen también al escribir: 左 comienza con la horizontal y luego el trazo inclinado, mientras 右 empieza con el inclinado.",
    "meaningMemo": "Imagina que sujetas una herramienta 工 con la mano izquierda, mientras con la derecha llevas la comida a la boca 口. Así separas 左 y 右 por sus componentes inferiores.",
    "readingMemo": "Imagina tres objetos a la izquierda: un HIlo, un DAdo y una RIsa dibujada. Usa las sílabas HI-DA-RI como pista aproximada y practica el sonido japonés ひ.",
    "hint": "Recuerda los tres objetos de la escena y sus sílabas iniciales.",
    "examples": [
      [
        "左",
        "ひだり",
        "Izquierda"
      ],
      [
        "左に曲がる",
        "ひだりにまがる",
        "Girar a la izquierda"
      ],
      [
        "左側",
        "ひだりがわ",
        "Lado izquierdo"
      ],
      [
        "左折",
        "させつ",
        "Giro a la izquierda (señalización)"
      ],
      [
        "左右",
        "さゆう",
        "Izquierda y derecha"
      ]
    ]
  },
  "前": {
    "parts": [
      [
        "",
        "Dos marcas superiores y una horizontal"
      ],
      [
        "月",
        "Componente inferior izquierdo parecido a 月"
      ],
      [
        "刂",
        "Variante lateral de 刀"
      ]
    ],
    "primary": "まえ",
    "other": [
      [
        "ぜん",
        "午前 (ごぜん), antes del mediodía; 前半 (ぜんはん), primera mitad"
      ]
    ],
    "on": "ぜん（せん, menos frecuente）",
    "kun": "まえ",
    "usage": "まえ indica delante de un lugar y antes de una acción o momento: 駅の前, 寝る前. Con una cantidad de tiempo, 三年前 significa hace tres años. ぜん aparece en 午前, antes del mediodía. Distingue 前 de 後.",
    "meaningMemo": "Imagina una fila de personas: la cuchilla lateral marca el punto de partida de quien va delante. Piensa en una línea temporal: delante de un momento está lo que ocurrió antes. La imagen es una ayuda visual, no una etimología.",
    "readingMemo": "Imagina un MApa colocado Enfrente de ti. MA y E te recuerdan まえ.",
    "hint": "Recuerda el mapa situado enfrente y las dos sílabas seleccionadas.",
    "examples": [
      [
        "前",
        "まえ",
        "Delante; antes"
      ],
      [
        "駅の前",
        "えきのまえ",
        "Delante de la estación"
      ],
      [
        "名前",
        "なまえ",
        "Nombre"
      ],
      [
        "寝る前",
        "ねるまえ",
        "Antes de dormir"
      ],
      [
        "三年前",
        "さんねんまえ",
        "Hace tres años"
      ],
      [
        "前半",
        "ぜんはん",
        "Primera mitad"
      ]
    ]
  },
  "後": {
    "parts": [
      [
        "彳",
        "Pasos; caminar"
      ],
      [
        "幺",
        "Hilo pequeño"
      ],
      [
        "夂",
        "Forma asociada a un pie que desciende"
      ]
    ],
    "primary": "あと",
    "other": [
      [
        "うしろ",
        "Detrás: 後ろ (うしろ)"
      ],
      [
        "ご",
        "午後 (ごご), después del mediodía; 最後 (さいご), final"
      ],
      [
        "のち",
        "Después o más tarde, a menudo en un registro más formal"
      ],
      [
        "おく（れる）",
        "後れる = quedarse atrás"
      ]
    ],
    "on": "ご・こう",
    "kun": "あと・うし（ろ）・のち・おく（れる）",
    "usage": "あと indica después, tiempo restante o lo que queda: ごはんの後, あと五分. 後ろ (うしろ) indica detrás en el espacio. ご aparece en 午後; こう en compuestos como 後半 (こうはん). 後 de tiempo se evalúa como あと y la forma 後ろ se aprende como palabra independiente.",
    "meaningMemo": "Imagina que caminas y un hilo te enreda los pies. Los demás siguen andando y tú quedas detrás. Si llegas más tarde, llegas después.",
    "readingMemo": "«A TOmar el postre después de comer». A y TO recuerdan あと. Para la posición física, aprende la palabra completa 後ろ (うしろ).",
    "hint": "Recuerda el comienzo de la frase sobre el postre.",
    "examples": [
      [
        "後",
        "あと",
        "Después; lo que queda"
      ],
      [
        "後ろ",
        "うしろ",
        "Detrás"
      ],
      [
        "ごはんの後",
        "ごはんのあと",
        "Después de comer"
      ],
      [
        "あと五分",
        "あとごふん",
        "Cinco minutos más; faltan cinco minutos"
      ],
      [
        "最後",
        "さいご",
        "Último; final"
      ],
      [
        "後半",
        "こうはん",
        "Segunda mitad"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "丨": {
    "n": 2,
    "strokes": 1,
    "name": "ぼう・たてぼう",
    "roman": "bou / tatebou",
    "meaning": "Línea vertical",
    "description": "Un único trazo vertical que puede atravesar otras formas. Es un radical de clasificación, no necesariamente un elemento de significado.",
    "examples": [
      [
        "中",
        "centro"
      ],
      [
        "串",
        "brocheta"
      ]
    ]
  },
  "夕": {
    "n": 36,
    "strokes": 3,
    "name": "ゆうべ・た",
    "roman": "yuube / ta",
    "meaning": "Atardecer · noche",
    "description": "Forma asociada al comienzo de la noche. Se emplea como componente o criterio de clasificación, aunque no siempre indica una hora del día.",
    "examples": [
      [
        "夕",
        "atardecer"
      ],
      [
        "外",
        "exterior"
      ],
      [
        "多",
        "muchos"
      ]
    ]
  },
  "工": {
    "n": 48,
    "strokes": 3,
    "name": "たくみ・たくみへん・こう",
    "roman": "takumi / takumihen / kou",
    "meaning": "Trabajo · herramienta",
    "description": "Representa una herramienta o forma de trabajo. Aparece entero en 工 y como parte inferior de 左.",
    "examples": [
      [
        "工",
        "fabricación"
      ],
      [
        "左",
        "izquierda"
      ],
      [
        "巨",
        "enorme"
      ],
      [
        "差",
        "diferencia"
      ]
    ]
  },
  "彳": {
    "n": 60,
    "strokes": 3,
    "name": "ぎょうにんべん",
    "roman": "gyouninben",
    "meaning": "Pasos · caminar",
    "description": "Variante lateral asociada a pasos, movimiento o desplazamiento. Tiene tres trazos; se distingue de 亻 (にんべん), que tiene dos.",
    "examples": [
      [
        "後",
        "después; detrás"
      ],
      [
        "待",
        "esperar"
      ],
      [
        "彼",
        "él"
      ],
      [
        "得",
        "obtener"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "上": {
    "rad": "一",
    "loc": "La línea horizontal larga inferior es el radical de clasificación; la marca se sitúa por encima de ella.",
    "source": "https://www.kanjipedia.jp/kanji/0003478400",
    "components": [
      [
        "一",
        "Línea horizontal de referencia",
        "Radical de diccionario de 上"
      ],
      [
        "丨",
        "Trazo vertical hacia arriba",
        "Componente visual de 上"
      ],
      [
        "一",
        "Marca corta por encima",
        "Componente visual de 上"
      ]
    ]
  },
  "下": {
    "rad": "一",
    "loc": "La horizontal larga superior es el radical de clasificación. La marca aparece por debajo, a diferencia de 上.",
    "source": "https://www.kanjipedia.jp/kanji/0000609800/",
    "components": [
      [
        "一",
        "Línea horizontal superior",
        "Radical de diccionario de 下"
      ],
      [
        "丨",
        "Trazo vertical hacia abajo",
        "Componente visual de 下"
      ],
      [
        "",
        "Marca corta debajo de la línea",
        "Componente visual de 下"
      ]
    ]
  },
  "中": {
    "rad": "丨",
    "loc": "El radical de clasificación es la línea vertical 丨 que atraviesa el centro del rectángulo. 口 es otro componente.",
    "source": "https://www.kanjipedia.jp/kanji/0004721700",
    "components": [
      [
        "口",
        "Cuadro que delimita un espacio",
        "Componente visual de 中"
      ],
      [
        "丨",
        "Línea vertical que atraviesa su centro",
        "Radical de diccionario de 中"
      ]
    ]
  },
  "外": {
    "rad": "夕",
    "loc": "夕, el atardecer, es el radical de clasificación a la izquierda. 卜 es el componente derecho.",
    "source": "https://www.kanjipedia.jp/kanji/0000841200",
    "components": [
      [
        "夕",
        "Atardecer",
        "Radical de diccionario de 外"
      ],
      [
        "卜",
        "Forma de adivinación",
        "Radical n.º 25 en otros kanji; aquí es un componente."
      ]
    ]
  },
  "右": {
    "rad": "口",
    "loc": "口 es el radical inferior. La forma superior es una referencia a una mano; no es el radical de clasificación.",
    "source": "https://www.kanjipedia.jp/kanji/0000308000",
    "components": [
      [
        "𠂇",
        "Forma superior parecida a una mano",
        "Componente gráfico relacionado con una mano."
      ],
      [
        "口",
        "Boca",
        "Radical de diccionario de 右"
      ]
    ]
  },
  "工": {
    "rad": "工",
    "loc": "Todo el carácter es el radical de clasificación.",
    "source": "https://www.kanjipedia.jp/kanji/0002125500",
    "components": [
      [
        "工",
        "Herramienta con dos horizontales unidas por una vertical",
        "Radical de diccionario de 工"
      ]
    ]
  },
  "左": {
    "rad": "工",
    "loc": "工 es el radical inferior de 左. Compáralo con 右, que se clasifica bajo 口.",
    "source": "https://www.kanjipedia.jp/kanji/0002452500",
    "components": [
      [
        "𠂇",
        "Forma superior parecida a una mano",
        "Componente gráfico relacionado con una mano."
      ],
      [
        "工",
        "Herramienta; trabajo",
        "Radical de diccionario de 左"
      ]
    ]
  },
  "前": {
    "rad": "刀",
    "loc": "刂, la variante lateral del radical 刀, está a la derecha. La parte inferior izquierda se parece a 月, pero no es el radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0004135400/",
    "components": [
      [
        "",
        "Dos marcas superiores y una horizontal",
        "Componente visual de 前"
      ],
      [
        "月",
        "Componente inferior izquierdo parecido a 月",
        "Componente visual de 前"
      ],
      [
        "刂",
        "Variante lateral de 刀",
        "Radical de diccionario de 前"
      ]
    ]
  },
  "後": {
    "rad": "彳",
    "loc": "彳, la variante de pasos o caminar, se encuentra a la izquierda. 幺 y 夂 completan el lado derecho.",
    "source": "https://www.kanjipedia.jp/kanji/0002095500",
    "components": [
      [
        "彳",
        "Pasos; caminar",
        "Radical de diccionario de 後"
      ],
      [
        "幺",
        "Hilo pequeño",
        "Radical n.º 52 en otros kanji; aquí es un componente."
      ],
      [
        "夂",
        "Forma asociada a un pie que desciende",
        "Componente visual de 後"
      ]
    ]
  }
});
/* Lección 05: lecturas y radicales contrastados con Kanjipedia; trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. Mnemotecnias originales como apoyos visuales y sonoros, no etimologías. */
Object.assign(KANJIVG_STROKES,{"午":{"paths":["M37.5,9.14c0.06,0.7,0.22,1.85-0.11,2.83C35.25,18.25,27,29.62,17.5,39","M32.13,27.28c2.75,0.09,4.3-0.07,5.82-0.21c12.92-1.2,20.78-2.82,33.1-4.68c2.49-0.38,4.69-0.24,5.95,0.03","M13.88,54.53c3,0.72,7.23,0.71,9.74,0.46c19.64-1.99,42.64-4.99,63-6.16c4.22-0.24,6.77,0.22,8.89,0.45","M53.06,28.13c1.03,1.03,1.79,2.37,1.79,4.33c0,0.88-0.02,44.17-0.13,61.04c-0.02,2.88-0.03,4.96-0.05,5.88"],"sha":"a6a36433e039fa879e789bda14c61d236efd3bff","source":"kanji/05348.svg"},"門":{"paths":["M17.39,14.97c0.94,0.94,1.26,2.28,1.26,4c0,0.77-0.18,49.78-0.18,69.28c0,3.3-0.04,4.11-0.07,4.97","M19.77,17.18c6.04-0.81,20.02-2.86,21.83-2.97c1.91-0.12,2.9,1.04,3,1.96c0.11,1.07-1.17,15.69-1.78,22.84c-0.19,2.21-0.31,3.71-0.31,3.87","M20.06,30.18C27,29,36.5,27.75,42.46,27.02","M19.61,43.82c8.39-1.32,14.14-2.57,21.55-3.17","M61.96,13.47c0.89,1.19,0.92,2.64,0.91,4.04c-0.02,3.82-0.08,14.92-0.05,20.49c0.01,1.84,0.03,3.07,0.06,3.25","M63.98,15.09c6.63-0.9,21.65-3.51,23.46-3.6c1.96-0.1,3.82,1.63,3.82,2.98c0,18.78-0.52,61.53-0.51,75.14c0.01,11.13-5.24,3.63-9.49-0.12","M64.34,26.89c6.16-0.89,20.29-2.39,25.5-2.67","M64.13,39.63c8.99-1,15.87-1.63,25.9-2.47"],"sha":"1131bfab95530a477b6bf06a5b8178389849debb","source":"kanji/09580.svg"},"間":{"paths":["M18.64,15.3c0.71,0.71,1.18,1.82,1.18,3.43c0,3.89-0.05,56.65-0.19,72.77c-0.02,1.92-0.03,4.03-0.05,4.65","M21.01,16.81c5.75-0.6,18.73-2.74,20.5-2.84c1.85-0.1,2.86,0.28,2.9,2.02c0.06,2.75-0.5,16.1-0.85,20.76c-0.12,1.55-0.19,2.57-0.19,2.7","M20.95,27.27c5.99-0.61,14.92-2.02,21.88-2.6","M21.02,39.04c8.11-1.19,14.14-2.1,21.31-2.64","M63.19,13.1c0.98,0.98,1.34,2.15,1.34,2.97c0,5.8-0.08,12.65-0.06,18.93c0.01,2.01,0.02,3.4,0.06,3.58","M65.32,14.77c5.97-0.68,20.69-3.19,22.38-3.28c1.8-0.09,2.81,0.88,2.81,2.82c0,17-0.22,66.12-0.22,78.44c0,10.5-6.35,1.36-7.72,0.23","M65.63,24.79c4.49-0.42,19.73-1.99,23.35-1.99","M65.22,36.07c6.41-0.32,16.53-1.32,23.49-1.81","M40.56,50.95c0.74,0.74,1.04,1.93,1.04,2.99c0,0.83-0.08,20.84-0.05,29.06c0.01,2.25,0.02,2.77,0.05,3","M42.26,52.09c5.56-0.48,19.71-1.98,21.3-2.1c1.68-0.13,2.76,1.46,2.63,2.24c-0.21,1.24-0.41,20.66-0.48,29.02c-0.02,2.29-0.03,3.8-0.03,3.97","M42.64,66.6c5.11-0.48,17.36-1.73,21.88-2.07","M42.25,82.8c5.13-0.3,17-1.55,22.26-2.05"],"sha":"ef70602cbeff146acb469b9d7d22cf226254ac4a","source":"kanji/09593.svg"},"東":{"paths":["M30.63,25.23c2.36,0.62,4.86,0.47,7.25,0.22c8.24-0.86,22.7-2.7,32.4-3.57c2.38-0.21,4.51-0.14,6.85,0.22","M26.77,37.86c1.03,1.03,1.78,2.05,2.07,3.44c0.86,4.14,3.61,16.02,4.97,21.91c0.43,1.87,0.72,3.14,0.76,3.36","M29.55,39.31c14.7-2.12,34.45-4.37,48.18-5.5c2.89-0.24,4.02,2.01,3.49,4.2c-1.33,5.48-2.84,12.21-5.27,19.87c-0.52,1.65-1.08,3.3-1.7,4.94","M32.25,51.07c8.12-0.88,37.75-4.12,45.57-4.4","M35.76,63.99c8.99-1.05,28.37-2.68,38.3-3.23","M51.25,12.32c1.5,1.5,2.25,3.5,2.25,5.25c0,4.5,0.06,55.21-0.14,75.75c-0.04,3.7-0.07,5.29-0.11,6.25","M51.62,63.94c-0.24,1.91-0.81,2.76-1.27,3.45c-6.59,9.83-20.19,21.12-31.6,26.42","M55,64.44c7.5,7.2,21.77,17.49,29.78,22.16c2.81,1.64,6.1,3.51,9.34,4.09"],"sha":"944a010fb44b4e74034e896c25a21808b5e17e63","source":"kanji/06771.svg"},"西":{"paths":["M20.63,24.22c2.31,0.34,6.05,0.3,8.35,0.09c15.15-1.43,36.18-3.38,49.83-4.02c3.84-0.18,6.66-0.09,8.58,0.08","M18.25,48.63c1.25,1.25,2.14,3.42,2.33,4.49c1.25,6.77,3.24,20.18,5.12,33.35c0.27,1.87,0.53,3.72,0.77,5.53","M20.75,50.26c17.77-1.6,53.73-5.05,63.68-5.27c4.51-0.1,7.27,2.79,6.55,6.54c-1.6,8.35-4.1,21.97-6.49,32.97c-0.36,1.68-0.61,2.5-1.13,4.6","M42.75,26.75c0.5,1.25,0.81,3.99,0.85,5.73C43.98,48.84,42,64.5,30.64,73.77","M60.6,24.46c0.94,1.12,1.74,2.94,1.74,4.67c0,13.33-0.45,21.61-0.45,27.37c0,10.25,0.62,11.14,11.36,11.14c6.38,0,8.94-0.54,10.55-1.53","M27.34,88.55C40.75,88,66.69,86.2,83,85.97"],"sha":"07bba7042f4148cc257f5c44966a8c00facd61ac","source":"kanji/0897f.svg"},"南":{"paths":["M27.38,28.25c1.82,0.38,4.2,0.45,7.22,0.2c11.52-0.95,28.37-3.2,40.58-3.7c3.03-0.12,4.92-0.23,6.82,0","M52.35,10.75c0.95,0.95,1.55,2.86,1.55,3.96c0,7.3,0,19.47,0,28.54","M20.25,45.75c1.25,1.25,1.89,2.74,2,5c0.19,4.06,0.83,27.03,1.12,37.99c0.08,3.23,0.13,5.48,0.13,6.01","M22.78,47.6c16.31-1.76,59.32-6.35,60.97-6.35c5,0,6.25,1.62,6.25,6.75c0,5.25-0.25,37.3-0.25,43.05c0,7.7-3.5,6.45-9.5,0.95","M38.5,49.38c2.58,1.74,6.66,7.14,7.31,9.84","M66.25,45.5c0.05,0.89-0.07,1.75-0.37,2.59c-0.8,2.73-2.75,6.92-5.26,9.66","M34.78,61.67c1.81,0.39,4.55,0.55,6.36,0.39c9.11-0.8,18.63-1.54,27.63-2.39c2.99-0.28,4.83-0.32,6.33-0.12","M33.13,74.19c1.81,0.49,4.55,0.83,6.38,0.74c10.73-0.56,22.66-1.94,31.04-2.66c3-0.26,4.82-0.02,6.33,0.23","M53.5,62.5c0.75,0.75,1,2.14,0.99,3.5c-0.04,6.22-0.15,18.46-0.21,25.26c-0.02,2.19-0.03,3.81-0.03,4.49"],"sha":"374659fbeba5385c965205358637b84ad1192c48","source":"kanji/05357.svg"},"北":{"paths":["M13.25,48.75c2.61,0.5,3.52,0.51,6.12,0.25c3.76-0.38,14.13-3.38,17.63-3.75","M37.25,21.5c1.19,1.19,2,3.25,2,4.75c0,1,0.25,48,0.25,50.75","M12.75,88.75c1.88,1.12,4.29,0.87,6.5-0.25C32.5,81.75,36.5,80,43.5,76.25","M90.25,33c-0.25,1.75-1.13,3.26-2.19,4.07C82.12,41.62,73.75,46.5,65,49.75","M60.37,19.5c1.38,1.5,1.91,3.25,1.91,5.3c0,1.12-0.28,33.71-0.28,47.7c0,14,2,15.75,17.25,15.75c15.5,0,16.5-1.5,16.5-12.49"],"sha":"d35b273761063e485d162194697eb8cab5df6970","source":"kanji/05317.svg"}});
Object.assign(KANJI_DETAILS,{
  "午": {
    "parts": [
      [
        "十",
        "Cruz inferior"
      ],
      [
        "",
        "Trazo inclinado y horizontal superior"
      ]
    ],
    "primary": "ご",
    "other": [
      [
        "うま",
        "Caballo en los signos del zodiaco tradicional; no es la forma habitual de escribir caballo (馬)."
      ]
    ],
    "on": "ご",
    "kun": "うま・ひる（lecturas no habituales en este uso）",
    "usage": "午 se usa normalmente en compuestos. 午前 (ごぜん) indica a. m.; 午後 (ごご), p. m.; 正午 (しょうご) es exactamente mediodía. 午 también designa el signo del caballo del zodiaco tradicional, un uso menos prioritario. No se lee うま en expresiones de horas.",
    "meaningMemo": "Imagina un reloj de sol: una varilla proyecta una sombra sobre una línea horizontal. Al llegar el mediodía, haces una marca en el centro. La escena es una ayuda visual, no la etimología.",
    "readingMemo": "A las doce, suena un gong. Su comienzo, GO, te recuerda ご. Asocia esta lectura con 午前 y 午後.",
    "hint": "Recuerda el instrumento que suena en la escena del mediodía y su primera sílaba.",
    "examples": [
      [
        "午前",
        "ごぜん",
        "A. m.; antes del mediodía"
      ],
      [
        "午後",
        "ごご",
        "P. m.; después del mediodía"
      ],
      [
        "午前七時",
        "ごぜんしちじ",
        "Las siete de la mañana"
      ],
      [
        "午後三時",
        "ごごさんじ",
        "Las tres de la tarde"
      ],
      [
        "午前中",
        "ごぜんちゅう",
        "Durante la mañana"
      ]
    ]
  },
  "門": {
    "parts": [
      [
        "門",
        "Dos hojas de una puerta enfrentadas"
      ]
    ],
    "primary": "もん",
    "other": [
      [
        "かど",
        "Entrada de una casa; lectura nativa menos frecuente que もん en el vocabulario habitual de esta lección."
      ]
    ],
    "on": "もん",
    "kun": "かど",
    "usage": "もん se utiliza como sustantivo y en muchos compuestos: 校門, 正門, 専門. かど también es una lectura válida de 門 cuando se habla de la entrada de una casa. Para una puerta interior son habituales ドア o 戸 (と). No confundas 門 (portón) con 口 (boca o abertura).",
    "meaningMemo": "Visualiza un portón japonés de dos hojas abiertas. Cada mitad del carácter representa visualmente una de las hojas. Deja el hueco central libre para poder pasar.",
    "readingMemo": "Imagina un portón enorme en un MONasterio. El comienzo de monasterio te recuerda もん. Para かど, imagina una casa con un portón cerca de la esquina y recuerda el sonido KA-DO.",
    "hint": "Recuerda el comienzo de monasterio o la otra lectura nativa de dos moras.",
    "examples": [
      [
        "門",
        "もん／かど",
        "Portón; entrada"
      ],
      [
        "校門",
        "こうもん",
        "Entrada de la escuela"
      ],
      [
        "専門",
        "せんもん",
        "Especialidad"
      ],
      [
        "入門",
        "にゅうもん",
        "Introducción a una disciplina"
      ],
      [
        "門前",
        "もんぜん",
        "Delante de la puerta"
      ]
    ]
  },
  "間": {
    "parts": [
      [
        "門",
        "Portón; marco exterior"
      ],
      [
        "日",
        "Sol; luz en el interior"
      ]
    ],
    "primary": "あいだ",
    "other": [
      [
        "かん",
        "Duración: 時間 (じかん), 一週間 (いっしゅうかん)"
      ],
      [
        "ま",
        "Espacio o intervalo: 昼間 (ひるま), 居間 (いま)"
      ],
      [
        "けん",
        "En ciertos compuestos y como unidad tradicional de longitud. 人間 se lee にんげん, con una variante sonora."
      ]
    ],
    "on": "かん・けん",
    "kun": "あいだ・ま",
    "usage": "あいだ indica el espacio entre cosas o el periodo durante el que sucede algo: AとBの間. Para duración en horas y semanas se utiliza かん: 二時間, 一週間. En 二時間 se pronuncia にじかん y significa dos horas de duración, no las dos del reloj. ま aparece en 昼間 y 居間. La lectura de 人間 es にんげん.",
    "meaningMemo": "Imagina un rayo de sol que entra por el espacio entre las hojas de un portón. Ese hueco te recuerda la idea de intervalo. La forma moderna contiene 日; en una forma antigua aparecía 月.",
    "readingMemo": "Entre dos puertas alguien dice «¡AY, DA paso!». Une los sonidos AY y DA para recordar あいだ (tres moras: あ・い・だ). Para かん, piensa en el intervalo que se mide con un cronómetro.",
    "hint": "Recuerda la exclamación y el comienzo de «da paso» de la escena de las puertas.",
    "examples": [
      [
        "間",
        "あいだ",
        "Entre; durante"
      ],
      [
        "時間",
        "じかん",
        "Tiempo; duración"
      ],
      [
        "一時間",
        "いちじかん",
        "Una hora de duración"
      ],
      [
        "一週間",
        "いっしゅうかん",
        "Una semana de duración"
      ],
      [
        "三日間",
        "みっかかん",
        "Durante tres días"
      ],
      [
        "人間",
        "にんげん",
        "Ser humano"
      ],
      [
        "昼間",
        "ひるま",
        "Durante el día"
      ],
      [
        "居間",
        "いま",
        "Sala de estar"
      ]
    ]
  },
  "東": {
    "parts": [
      [
        "木",
        "Forma de árbol visible en el conjunto"
      ],
      [
        "日",
        "Forma rectangular atravesada por el tronco"
      ]
    ],
    "primary": "ひがし",
    "other": [
      [
        "とう",
        "Compuestos: 東京 (とうきょう), 関東 (かんとう)"
      ],
      [
        "あずま",
        "Lectura tradicional de nombres y expresiones; no prioritaria."
      ]
    ],
    "on": "とう",
    "kun": "ひがし",
    "usage": "ひがし es la dirección este; とう aparece en 東京 (Tokio) y otros compuestos. Para la salida este de una estación usa 東口 (ひがしぐち). 東西 (とうざい) expresa este y oeste.",
    "meaningMemo": "Imagina el sol naciente entre las ramas de un árbol. Su luz viene del este. Reconocer 木 y una forma de sol es una mnemotecnia visual; no es el origen histórico comprobado del carácter.",
    "readingMemo": "En el este, el sol calienta una HIguera y un GAto se sienta en la SHIlla. HI-GA-SHI te ayuda a recordar ひがし. Usa una única escena, no tres historias separadas.",
    "hint": "Recuerda la higuera, el gato y la silla de la escena del amanecer.",
    "examples": [
      [
        "東",
        "ひがし",
        "Este"
      ],
      [
        "東口",
        "ひがしぐち",
        "Salida este"
      ],
      [
        "東側",
        "ひがしがわ",
        "Lado este"
      ],
      [
        "東の方",
        "ひがしのほう",
        "Hacia el este"
      ],
      [
        "関東",
        "かんとう",
        "Región de Kantō"
      ],
      [
        "東西",
        "とうざい",
        "Este y oeste"
      ]
    ]
  },
  "西": {
    "parts": [
      [
        "一",
        "Horizontal superior"
      ],
      [
        "",
        "Recinto inferior con dos trazos internos"
      ]
    ],
    "primary": "にし",
    "other": [
      [
        "さい",
        "関西 (かんさい), región de Kansai"
      ],
      [
        "せい",
        "西洋 (せいよう), Occidente; 北西 (ほくせい), noroeste"
      ]
    ],
    "on": "せい・さい",
    "kun": "にし",
    "usage": "にし es el punto cardinal oeste. 西口 (にしぐち) es la salida oeste. En compuestos se utilizan さい o せい; 東西 (とうざい) presenta una variante sonora. Aprende 関西 (かんさい) como nombre de región.",
    "meaningMemo": "Al atardecer, imagina dos pájaros que regresan a un nido bajo su techo. Asocia la escena del regreso con el oeste, donde se pone el sol. No lo confundas con 四.",
    "readingMemo": "En el oeste, dos NIños miran el atardecer sentados en SHIllas. NI-SHI te recuerda にし.",
    "hint": "Recuerda las dos palabras clave de la escena del atardecer y sus sílabas iniciales.",
    "examples": [
      [
        "西",
        "にし",
        "Oeste"
      ],
      [
        "西口",
        "にしぐち",
        "Salida oeste"
      ],
      [
        "西側",
        "にしがわ",
        "Lado oeste"
      ],
      [
        "西の方",
        "にしのほう",
        "Hacia el oeste"
      ],
      [
        "西洋",
        "せいよう",
        "Occidente"
      ],
      [
        "北西",
        "ほくせい",
        "Noroeste"
      ]
    ]
  },
  "南": {
    "parts": [
      [
        "十",
        "Cruz superior"
      ],
      [
        "冂",
        "Marco abierto por abajo"
      ],
      [
        "",
        "Dos marcas interiores y líneas horizontales con vertical"
      ]
    ],
    "primary": "みなみ",
    "other": [
      [
        "なん",
        "南北 (なんぼく), norte y sur; 南極 (なんきょく), polo sur"
      ]
    ],
    "on": "なん・な",
    "kun": "みなみ",
    "usage": "みなみ es la lectura cotidiana de sur. 南口 (みなみぐち) indica la salida sur. En compuestos suele aparecer なん; 南北 (なんぼく) significa norte y sur. La lectura な queda en usos menos habituales y no se prioriza aquí.",
    "meaningMemo": "Imagina una brújula dentro de una caseta. La aguja apunta hacia el sur y el techo lleva una cruz. Usa el marco y la cruz para reconstruir 南; no atribuyas este relato a su origen histórico.",
    "readingMemo": "Imagina que dices «MI NAve MIra al sur». Las sílabas MI-NA-MI recuerdan みなみ.",
    "hint": "Recuerda el posesivo, el vehículo y la acción de la frase de la brújula.",
    "examples": [
      [
        "南",
        "みなみ",
        "Sur"
      ],
      [
        "南側",
        "みなみがわ",
        "Lado sur"
      ],
      [
        "南の方",
        "みなみのほう",
        "Hacia el sur"
      ],
      [
        "南北",
        "なんぼく",
        "Norte y sur"
      ],
      [
        "南極",
        "なんきょく",
        "Polo sur"
      ],
      [
        "東南",
        "とうなん",
        "Sureste"
      ]
    ]
  },
  "北": {
    "parts": [
      [
        "",
        "Forma izquierda semejante a una persona de espaldas"
      ],
      [
        "匕",
        "Forma derecha curva, como una cuchara"
      ]
    ],
    "primary": "きた",
    "other": [
      [
        "ほく・ぼく",
        "北極 (ほっきょく), polo norte; 北海道 (ほっかいどう), Hokkaidō; 南北 (なんぼく), variante sonora"
      ]
    ],
    "on": "ほく",
    "kun": "きた",
    "usage": "きた es norte en expresiones de dirección; 北口 (きたぐち) es la salida norte. ほく aparece en compuestos, con cambios de sonido en 北海道 y 北極; en 南北 se lee ぼく. El kanji también puede aparecer con otros sentidos en palabras más avanzadas, como 敗北 (derrota).",
    "meaningMemo": "Imagina dos personas espalda con espalda: una mira hacia el sur, la otra al norte. Usa esa imagen para reconocer la forma y recordar su dirección.",
    "readingMemo": "En el norte hace frío. Imagina un KIt de abrigo con una TArjeta del mapa. KI-TA te ayuda a recordar きた.",
    "hint": "Recuerda el kit de abrigo y la tarjeta del mapa.",
    "examples": [
      [
        "北",
        "きた",
        "Norte"
      ],
      [
        "北口",
        "きたぐち",
        "Salida norte"
      ],
      [
        "北側",
        "きたがわ",
        "Lado norte"
      ],
      [
        "北の方",
        "きたのほう",
        "Hacia el norte"
      ],
      [
        "北極",
        "ほっきょく",
        "Polo norte"
      ],
      [
        "北東",
        "ほくとう",
        "Noreste"
      ],
      [
        "南北",
        "なんぼく",
        "Norte y sur"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "門": {
    "n": 169,
    "strokes": 8,
    "name": "もん・もんがまえ",
    "roman": "mon / mongamae",
    "meaning": "Portón · puerta de entrada",
    "description": "Dos hojas de un portón. Cuando rodea otros trazos recibe el nombre もんがまえ. Se asocia frecuentemente a accesos, apertura, cierre o espacios delimitados.",
    "examples": [
      [
        "門",
        "portón"
      ],
      [
        "間",
        "intervalo"
      ],
      [
        "開",
        "abrir"
      ],
      [
        "閉",
        "cerrar"
      ],
      [
        "関",
        "barrera; relación"
      ]
    ]
  },
  "襾": {
    "n": 146,
    "strokes": 6,
    "name": "おおいかんむり・にし",
    "roman": "ooikanmuri / nishi",
    "meaning": "Cubierta · grupo de 西",
    "description": "Agrupa las formas 襾, 覀 y 西 por la semejanza gráfica. 西 tiene origen propio, pero se indexa en esta familia. No atribuyas el significado de oeste a todos los caracteres del grupo.",
    "examples": [
      [
        "西",
        "oeste"
      ],
      [
        "要",
        "necesitar; esencial"
      ],
      [
        "覆",
        "cubrir"
      ],
      [
        "覇",
        "hegemonía"
      ]
    ]
  },
  "匕": {
    "n": 21,
    "strokes": 2,
    "name": "ひ・さじ・さじのひ",
    "roman": "hi / saji / saji no hi",
    "meaning": "Cuchara · forma curva",
    "description": "Dos trazos que recuerdan una cuchara o una figura humana invertida según el carácter. Se utiliza como índice de diccionario; en 北 no significa literalmente cuchara.",
    "examples": [
      [
        "匕",
        "cuchara"
      ],
      [
        "化",
        "transformar"
      ],
      [
        "北",
        "norte"
      ],
      [
        "匙",
        "cuchara"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "午": {
    "rad": "十",
    "loc": "El radical de clasificación es 十. La vertical central no sobresale por encima de la horizontal superior, a diferencia de 牛. 午 tiene cuatro trazos; 千 tiene tres.",
    "source": "https://www.kanjipedia.jp/kanji/0002089200",
    "components": [
      [
        "十",
        "Cruz inferior",
        "Radical de diccionario de 午"
      ],
      [
        "",
        "Trazo inclinado y horizontal superior",
        "Componente visual de 午"
      ]
    ]
  },
  "門": {
    "rad": "門",
    "loc": "El carácter entero es su propio radical. Cuando encierra otra pieza se denomina もんがまえ, como en 間, 開 y 閉.",
    "source": "https://www.kanjipedia.jp/kanji/0006766200",
    "components": [
      [
        "門",
        "Dos hojas de una puerta enfrentadas",
        "Radical de diccionario de 門"
      ]
    ]
  },
  "間": {
    "rad": "門",
    "loc": "門 rodea el componente 日. Es el radical de diccionario. 日, dentro, es una pieza distinta, no el radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0001083500",
    "components": [
      [
        "門",
        "Portón; marco exterior",
        "Radical de diccionario de 間"
      ],
      [
        "日",
        "Sol; luz en el interior",
        "Componente visual; radical n.º 72 en otros caracteres."
      ]
    ]
  },
  "東": {
    "rad": "木",
    "loc": "Se clasifica bajo 木; la estructura visual del árbol se integra en la figura central. La asociación con un sol entre árboles sirve para memorizar, no para afirmar su etimología.",
    "source": "https://www.kanjipedia.jp/kanji/0005164200",
    "components": [
      [
        "木",
        "Forma de árbol visible en el conjunto",
        "Radical de diccionario de 東"
      ],
      [
        "日",
        "Forma rectangular atravesada por el tronco",
        "Componente visual; radical n.º 72 en otros caracteres."
      ]
    ]
  },
  "西": {
    "rad": "襾",
    "loc": "西 se clasifica en el radical n.º 146, 襾, junto con la forma 覀. En este carácter se escribe 西 completo; comparte la familia de clasificación por semejanza gráfica, no por un origen necesariamente común.",
    "source": "https://www.kanjipedia.jp/kanji/0003852100",
    "components": [
      [
        "一",
        "Horizontal superior",
        "Parte visual de 西; el índice clásico es 襾."
      ],
      [
        "",
        "Recinto inferior con dos trazos internos",
        "Parte visual de 西; el índice clásico es 襾."
      ]
    ]
  },
  "南": {
    "rad": "十",
    "loc": "十 es el radical de clasificación, en la parte superior. El marco inferior y los trazos interiores forman el resto del carácter.",
    "source": "https://www.kanjipedia.jp/kanji/0005406400",
    "components": [
      [
        "十",
        "Cruz superior",
        "Radical de diccionario de 南"
      ],
      [
        "冂",
        "Marco abierto por abajo",
        "Componente visual; radical n.º 13 en otros caracteres."
      ],
      [
        "",
        "Dos marcas interiores y líneas horizontales con vertical",
        "Componente visual de 南"
      ]
    ]
  },
  "北": {
    "rad": "匕",
    "loc": "La forma de la derecha corresponde a 匕, radical de clasificación. El carácter completo recuerda dos figuras que dan la espalda una a la otra.",
    "source": "https://www.kanjipedia.jp/kanji/0006467400/",
    "components": [
      [
        "",
        "Forma izquierda semejante a una persona de espaldas",
        "Componente visual de 北"
      ],
      [
        "匕",
        "Forma derecha curva, como una cuchara",
        "Radical de diccionario de 北"
      ]
    ]
  }
});
/* Unidad de calendario (lección 03): lecturas y radicales contrastados con Kanjipedia. KanjiVG © Ulrich Apel, CC BY-SA 3.0. Mnemotecnias y ejemplos propios. */
Object.assign(KANJIVG_STROKES,{"日":{"paths":["M31.5,24.5c1.12,1.12,1.74,2.75,1.74,4.75c0,1.6-0.16,38.11-0.09,53.5c0.02,3.82,0.05,6.35,0.09,6.75","M33.48,26c0.8-0.05,37.67-3.01,40.77-3.25c3.19-0.25,5,1.75,5,4.25c0,4-0.22,40.84-0.23,56c0,3.48,0,5.72,0,6","M34.22,55.25c7.78-0.5,35.9-2.5,44.06-2.75","M34.23,86.5c10.52-0.75,34.15-2.12,43.81-2.25"],"sha":"0b7e905d14b2fe078693947749a1ca84557b7f19","source":"kanji/065e5.svg"},"月":{"paths":["M34.25,16.25c1,1,1.48,2.38,1.5,4c0.38,33.62,2.38,59.38-11,73.25","M36.25,19c4.12-0.62,31.49-4.78,33.25-5c4-0.5,5.5,1.12,5.5,4.75c0,2.76-0.5,49.25-0.5,69.5c0,13-6.25,4-8.75,1.75","M37.25,38c10.25-1.5,27.25-3.75,36.25-4.5","M37,58.25c8.75-1.12,27-3.5,36.25-4"],"sha":"f8476e62755ce6348fb191d3f53ed6f24b717563","source":"kanji/06708.svg"},"火":{"paths":["M24.25,34c3.27,3.33,8.5,13,9.5,17.75","M83,27.25c0.5,1.38,0.22,2.74-0.5,4.25c-2.38,5-7.5,12.12-12.75,17.25","M52.5,14.25c1,1.25,1.5,3.12,1.5,5C54,69,39.62,80,21,91.5","M52.75,50c12.49,14.06,25.01,28.42,33.62,36.13c2.7,2.42,4.9,4.02,8.38,4.87"],"sha":"d1622ddcad8aa190b60ae87e4603515fbbae543a","source":"kanji/0706b.svg"},"水":{"paths":["M52.77,15.08c1.08,1.08,1.67,2.49,1.76,5.52c0.4,14.55-0.26,62.16-0.26,67.12c0,9.78-7.52,0.03-9.02-1.22","M17.5,45.75c1.75,0.62,3.73,0.43,5.25,0C25.88,44.88,36.09,41,38.59,40s4.47,1.24,3.75,3.5C39,54,28.25,69,19,74.75","M81.22,27.5c-0.22,1.25-0.72,2.25-1.52,2.97c-5.64,5.1-12.45,9.78-22.45,13.78","M57,46c8.82,10.73,19.23,21.46,28.42,27.42c2.16,1.4,4.52,3,7.08,3.58"],"sha":"106727018825bed7ff683a964c89ebd5b31fb9d9","source":"kanji/06c34.svg"},"木":{"paths":["M19.5,39.86c2.45,0.57,5.23,0.8,8.04,0.57C40.75,39.38,63,36.5,79.78,36.15c2.8-0.06,4.54,0.1,7.34,0.5","M51.75,10.5c1.19,1.19,2,3,2,5c0,8.65,0,55.15-0.14,74.75c-0.03,4.19-0.07,7.15-0.11,8.25","M50.75,39.5c0,1.12-0.61,2.44-1.42,3.95C41.75,57.5,26.7,73.93,15.75,80.25","M54.5,39c4.62,6,23,25.75,31.76,34.61c2.27,2.29,4.61,4.39,7.49,5.64"],"sha":"88915aea803fe18a1fced47ed419eaf925e16510","source":"kanji/06728.svg"},"金":{"paths":["M51.75,11.88c0.25,1.52-0.22,3.57-0.8,4.84C47.73,23.79,33.13,47.1,14.5,58","M52.25,18.25c9.5,7.5,34.14,30.88,37.21,32.67c3.12,1.82,4.14,2.66,5.54,2.83","M34.02,47.08c1.69,0.65,3.85,0.36,5.6,0.21c6.91-0.6,14.33-1.69,23.99-2.64c2.07-0.2,4.1-0.4,6.15,0.12","M30.18,64.96c1.95,0.67,4.47,0.31,6.47,0.12c9.24-0.87,17.42-1.58,31.35-2.53c2.3-0.16,4.68-0.36,6.96,0.08","M51.47,48.82c0.89,0.85,0.89,3.76,0.89,4.43c0,3.64,0.27,38.71,0.22,39.82","M31,74.75c3.25,3,7.48,9.27,8.5,12","M73.01,72.11c0.24,1.14,0.11,2.46-0.54,3.51C70.38,79,66.44,83.22,63,86","M18.5,94.86c2.88,1.01,6.41,0.4,9.37,0.15c16.55-1.42,32.95-2.12,51.51-3c3.13-0.15,6.32-0.27,9.38,0.59"],"sha":"1d94fe4f274dea8e0382d7acb53c481c246ec1e2","source":"kanji/091d1.svg"},"土":{"paths":["M26.63,50.89c1.63,0.4,4.64,0.6,6.26,0.4C43.5,50,62.12,48,75.66,46.92c2.71-0.22,4.36,0.19,5.72,0.39","M52.17,17.37c1.17,1.17,2.02,3.13,2.02,4.64c0,10.25,0.14,61.06,0.14,63.36","M15.38,87.73c2.12,0.54,6.01,0.73,8.12,0.54C46,86.25,69,84.62,90.34,83.79c3.53-0.14,5.65,0.26,7.41,0.53"],"sha":"829f511b024a68335b23eec1c4adf0e7398780c0","source":"kanji/0571f.svg"},"曜":{"paths":["M15.5,29.81c1,0.69,1.61,2.1,1.61,3.52c0,1.42-0.2,40.33-0.2,41.04c0,0.71-0.05,1.76-0.05,2.88","M18.06,31.1c4.41-0.66,14.19-2.61,15.41-2.61c1.78,0,2.54,1.75,2.54,3.02c0,2.14-0.31,25.27-0.3,40.9c0,1.61-0.1,2.31-0.1,3.38","M18.42,51.59c3.71-0.46,11.71-1.59,15.98-2.03","M18.12,74.29c4.38-0.42,10.63-1.67,16.08-2.17","M41.5,16.5c1.5,0.75,2.5,0.75,4.75,0.5S56.5,15.5,58,15.25s3.5,1.5,3.5,3c0,1.22-0.17,14.07-0.23,20c-0.01,1.35-0.02,2.33-0.02,2.75","M43.75,28.25c1.25,0.38,2.98,0.16,4,0c2.38-0.38,9.75-2,12-2.25","M45,38.75c1.25,0.38,2.5,0.25,3.5,0s9.25-2,11.5-2.25","M70.75,14.75c1.5,0.75,2.75,1,5,0.75s12.5-1.75,14-2s3.5,1.5,3.5,3c0,1.19-0.16,13.38-0.22,19.5C93.01,37.6,93,38.78,93,39.25","M74.25,24.5c1.25,0.5,2.99,0.45,4,0.25c2.5-0.5,11.25-2,13.5-2.25","M74,35.75c1.5,0.38,3,0.25,4,0s11.5-2,13.75-2.25","M54.25,45c0.15,1.27-0.04,2.93-0.52,4.02c-3.07,6.93-6.95,12.8-13.98,21.23","M50.55,57.79c0.45,0.96,0.65,1.7,0.7,2.95c0.24,7.07-0.2,22.81-0.27,31.26c-0.02,2.51-0.01,4.47,0.06,5.5","M74.25,42.75c0.05,0.54-0.01,1.25-0.17,1.72c-1,2.96-2.27,5.25-4.57,8.86","M50.98,56.53c5.87-0.68,25.46-2.41,34.02-3.27c1.92-0.19,3.25-0.26,4.86,0.08","M69.83,55.88c0.67,1.12,1.12,2.27,1.12,2.83c0,5.71,0.29,22.65,0.08,31.64","M52.51,68.36c5.25-0.53,21.05-2.1,29.5-2.84c2-0.17,3.25-0.02,4.91,0.03","M52.18,79.71c5.66-0.46,22.39-1.91,31.08-2.66c2.3-0.2,3.23-0.05,4.61,0.09","M52.11,93.02c5.61-0.65,26.25-2.06,36.63-2.86c2.93-0.23,4.26-0.16,5.7,0"],"sha":"b89047afe505856d123eb39307d994d5c21334fb","source":"kanji/066dc.svg"}});
Object.assign(KANJI_DETAILS,{
  "日": {
    "parts": [
      [
        "日",
        "Disco solar representado de forma rectangular"
      ]
    ],
    "primary": "ひ",
    "other": [
      [
        "にち",
        "日曜日 (にちようび), domingo; 毎日 (まいにち), todos los días; fechas regulares"
      ],
      [
        "じつ",
        "休日 (きゅうじつ), día de descanso"
      ],
      [
        "か",
        "二日 (ふつか), 三日 (みっか) y otras fechas con lecturas tradicionales"
      ],
      [
        "び",
        "Variante sonora en 誕生日 (たんじょうび) y 曜日 (ようび)"
      ]
    ],
    "on": "にち・じつ",
    "kun": "ひ・か",
    "usage": "ひ sirve para el sol y un día determinado. En las fechas regulares suele usarse にち, y en los primeros diez días hay formas especiales. 一日 se lee ついたち para el primer día del mes e いちにち para una duración de un día. 今日 (きょう), 昨日 (きのう) y 明日 (あした) son lecturas de palabras completas. Para las fechas, recuerda también 十四日 (じゅうよっか), 二十日 (はつか) y 二十四日 (にじゅうよっか).",
    "meaningMemo": "Imagina un sol dibujado dentro de un marco. En la escritura actual el círculo se volvió rectangular y la línea central ayuda a reconocerlo. Compáralo con 目, que tiene dos líneas interiores.",
    "readingMemo": "Imagina un sol que da calor y hace que exclames «hi». Relaciona la imagen con el sonido japonés ひ. Para にち, asocia el domingo y las fechas del calendario.",
    "hint": "Recuerda la exclamación breve del sol y la lectura nativa de una mora.",
    "examples": [
      [
        "日",
        "ひ",
        "Sol; día"
      ],
      [
        "毎日",
        "まいにち",
        "Todos los días"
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
      ],
      [
        "二日",
        "ふつか",
        "Día dos; dos días"
      ],
      [
        "三日",
        "みっか",
        "Día tres; tres días"
      ],
      [
        "四日",
        "よっか",
        "Día cuatro; cuatro días"
      ],
      [
        "五日",
        "いつか",
        "Día cinco; cinco días"
      ],
      [
        "六日",
        "むいか",
        "Día seis; seis días"
      ],
      [
        "七日",
        "なのか",
        "Día siete; siete días"
      ],
      [
        "八日",
        "ようか",
        "Día ocho; ocho días"
      ],
      [
        "九日",
        "ここのか",
        "Día nueve; nueve días"
      ],
      [
        "十日",
        "とおか",
        "Día diez; diez días"
      ],
      [
        "十一日",
        "じゅういちにち",
        "Día once"
      ],
      [
        "十四日",
        "じゅうよっか",
        "Día catorce"
      ],
      [
        "二十日",
        "はつか",
        "Día veinte; veinte días"
      ],
      [
        "二十四日",
        "にじゅうよっか",
        "Día veinticuatro"
      ],
      [
        "今日",
        "きょう",
        "Hoy"
      ],
      [
        "昨日",
        "きのう",
        "Ayer"
      ],
      [
        "明日",
        "あした／あす",
        "Mañana"
      ],
      [
        "誕生日",
        "たんじょうび",
        "Cumpleaños"
      ],
      [
        "休日",
        "きゅうじつ",
        "Día de descanso"
      ]
    ]
  },
  "月": {
    "parts": [
      [
        "月",
        "Silueta de la luna"
      ]
    ],
    "primary": "つき",
    "other": [
      [
        "がつ",
        "Nombre de un mes: 一月 (いちがつ), enero; 四月 (しがつ), abril"
      ],
      [
        "げつ",
        "月曜日 (げつようび), lunes; 今月 (こんげつ), este mes"
      ],
      [
        "かげつ",
        "En el contador か月／ヶ月: 一か月 (いっかげつ), un mes de duración"
      ]
    ],
    "on": "げつ・がつ",
    "kun": "つき",
    "usage": "つき significa luna como sustantivo. がつ nombra los meses del año (no la duración): 七月 se lee しちがつ y 九月, くがつ. げつ aparece en 月曜日, 先月, 今月 y 来月. Para duración se usa か月／ヶ月, por ejemplo 三か月 (さんかげつ). No confundas 月 con el componente de carne ⺼, que puede parecer idéntico en algunos kanji.",
    "meaningMemo": "Imagina una luna creciente que se dibuja con un contorno alargado. Las marcas internas te ayudan a reconstruir su forma. Relaciona el ciclo de la luna con los meses.",
    "readingMemo": "Imagina que la luna toca el cielo con dos pequeñas marcas. Recuerda la palabra japonesa つき como una sola unidad sonora; para げつ y がつ, memoriza las palabras del calendario.",
    "hint": "Recuerda la lectura nativa de dos moras; no uses la lectura de los meses del calendario.",
    "examples": [
      [
        "月",
        "つき",
        "Luna"
      ],
      [
        "一月",
        "いちがつ",
        "Enero"
      ],
      [
        "四月",
        "しがつ",
        "Abril"
      ],
      [
        "七月",
        "しちがつ",
        "Julio"
      ],
      [
        "九月",
        "くがつ",
        "Septiembre"
      ],
      [
        "何月",
        "なんがつ",
        "Qué mes"
      ],
      [
        "先月",
        "せんげつ",
        "El mes pasado"
      ],
      [
        "今月",
        "こんげつ",
        "Este mes"
      ],
      [
        "来月",
        "らいげつ",
        "El próximo mes"
      ],
      [
        "一か月",
        "いっかげつ",
        "Un mes de duración"
      ],
      [
        "三か月",
        "さんかげつ",
        "Tres meses de duración"
      ],
      [
        "満月",
        "まんげつ",
        "Luna llena"
      ]
    ]
  },
  "火": {
    "parts": [
      [
        "火",
        "Llamas que se elevan desde el centro"
      ]
    ],
    "primary": "ひ",
    "other": [
      [
        "か",
        "火曜日 (かようび), martes; 火山 (かざん), volcán"
      ],
      [
        "び",
        "Variante sonora: 花火 (はなび), fuegos artificiales"
      ],
      [
        "ほ",
        "En palabras como 火影 (ほかげ), luz o sombra del fuego; menos prioritaria"
      ]
    ],
    "on": "か",
    "kun": "ひ・ほ",
    "usage": "ひ es fuego como palabra independiente. か se usa en 火曜日, 火事 y 火山. En 花火 cambia a び. La forma 灬 suele aparecer debajo como variante del radical de fuego, por ejemplo en 熱. 日 y 火 se pronuncian ひ de forma aislada, pero tienen significados y grafías distintos.",
    "meaningMemo": "Visualiza una fogata: las llamas del centro son altas y las chispas pequeñas quedan a los lados. La silueta de las llamas te recuerda el fuego.",
    "readingMemo": "Piensa en la luz y el calor. 日 y 火 comparten ひ, pero sus formas distinguen el sol del fuego. Para か, relaciona 火 con el comienzo de 火曜日.",
    "hint": "Recuerda la lectura nativa que también comparte el kanji del sol.",
    "examples": [
      [
        "火",
        "ひ",
        "Fuego"
      ],
      [
        "火事",
        "かじ",
        "Incendio"
      ],
      [
        "火山",
        "かざん",
        "Volcán"
      ],
      [
        "花火",
        "はなび",
        "Fuegos artificiales"
      ],
      [
        "火をつける",
        "ひをつける",
        "Encender el fuego"
      ]
    ]
  },
  "水": {
    "parts": [
      [
        "水",
        "Corriente central con agua que se desvía a los lados"
      ]
    ],
    "primary": "みず",
    "other": [
      [
        "すい",
        "水曜日 (すいようび), miércoles; 水泳 (すいえい), natación"
      ]
    ],
    "on": "すい",
    "kun": "みず",
    "usage": "みず es agua como sustantivo. すい aparece en compuestos como 水曜日, 水道 y 水泳. Para pedir agua de manera cortés puedes usar お水 (おみず). La variante de radical 氵, de tres trazos, se encuentra a la izquierda de muchos kanji relacionados con agua.",
    "meaningMemo": "Imagina un arroyo que fluye por el centro y salpica hacia los lados. Las ramificaciones representan visualmente el movimiento del agua.",
    "readingMemo": "Imagina MI ZUmo servido con agua. MI y ZU recuerdan みず; la z japonesa no tiene exactamente el mismo sonido que en español. Para すい, piensa en 水曜日 y una piscina (水泳).",
    "hint": "Recuerda el posesivo y el inicio de la palabra de la bebida de la escena.",
    "examples": [
      [
        "水",
        "みず",
        "Agua"
      ],
      [
        "お水",
        "おみず",
        "Agua (forma cortés)"
      ],
      [
        "水道",
        "すいどう",
        "Suministro de agua"
      ],
      [
        "水泳",
        "すいえい",
        "Natación"
      ],
      [
        "水を飲む",
        "みずをのむ",
        "Beber agua"
      ]
    ]
  },
  "木": {
    "parts": [
      [
        "木",
        "Tronco, ramas y raíces"
      ]
    ],
    "primary": "き",
    "other": [
      [
        "もく",
        "木曜日 (もくようび), jueves; 木材 (もくざい), madera"
      ],
      [
        "ぼく",
        "木刀 (ぼくとう), espada de madera"
      ],
      [
        "こ",
        "En compuestos nativos como 木の葉 (このは), hoja de árbol"
      ]
    ],
    "on": "もく・ぼく",
    "kun": "き・こ",
    "usage": "き es árbol o madera cuando aparece solo. もく se usa en 木曜日 y 木材; ぼく aparece en 木刀. No confundas 木 con 本 (libro u origen): 本 añade una raya que señala la base.",
    "meaningMemo": "Dibuja un árbol sencillo: la vertical es el tronco y los trazos laterales son ramas o raíces. Dos 木 forman 林 y tres forman 森, una asociación visual que ayuda a reconocer familias.",
    "readingMemo": "Imagina que plantas un KIwi junto a un árbol. El inicio de kiwi recuerda き. Para もく, asocia 木曜日 con el árbol de la semana.",
    "hint": "Recuerda la fruta de dos sílabas de la escena y su primer sonido.",
    "examples": [
      [
        "木",
        "き",
        "Árbol; madera"
      ],
      [
        "木材",
        "もくざい",
        "Madera como material"
      ],
      [
        "木刀",
        "ぼくとう",
        "Espada de madera"
      ],
      [
        "木の葉",
        "このは",
        "Hoja de árbol"
      ],
      [
        "林",
        "はやし",
        "Arboleda"
      ],
      [
        "森",
        "もり",
        "Bosque"
      ]
    ]
  },
  "金": {
    "parts": [
      [
        "𠆢",
        "Forma superior de techo"
      ],
      [
        "",
        "Trazos centrales y dos pequeñas marcas inferiores"
      ]
    ],
    "primary": "かね",
    "other": [
      [
        "きん",
        "Oro: 金 (きん); viernes: 金曜日 (きんようび); 金色 (きんいろ), dorado"
      ],
      [
        "かな",
        "En compuestos como 金物 (かなもの), objetos de metal"
      ],
      [
        "こん",
        "En compuestos como 黄金 (おうごん), oro"
      ]
    ],
    "on": "きん・こん",
    "kun": "かね・かな（こがね, menos frecuente）",
    "usage": "かね es dinero; en conversación es frecuente お金 (おかね). きん es oro y aparece en 金曜日, 現金 y 貯金. Para oro aislado, きん es válido; la pregunta de lectura especifica dinero para evitar confundir los sentidos. かな aparece en ciertos compuestos.",
    "meaningMemo": "Imagina un cofre bajo un techo, lleno de pequeñas pepitas de oro que brillan entre los trazos. Asocia el metal con el dinero. Es una ayuda de memoria, no una explicación literal de cada trazo.",
    "readingMemo": "Imagina una CAja NEgra llena de dinero. CA-NE ayuda a recordar かね. Para きん, asocia el oro con 金曜日 y 金色.",
    "hint": "Recuerda las primeras sílabas del recipiente y su color.",
    "examples": [
      [
        "金",
        "かね",
        "Dinero"
      ],
      [
        "お金",
        "おかね",
        "Dinero (forma cortés)"
      ],
      [
        "金",
        "きん",
        "Oro"
      ],
      [
        "現金",
        "げんきん",
        "Efectivo"
      ],
      [
        "貯金",
        "ちょきん",
        "Ahorros"
      ],
      [
        "金色",
        "きんいろ",
        "Color dorado"
      ],
      [
        "金物",
        "かなもの",
        "Objetos metálicos"
      ]
    ]
  },
  "土": {
    "parts": [
      [
        "土",
        "Marca vertical sobre una base ancha"
      ]
    ],
    "primary": "つち",
    "other": [
      [
        "ど",
        "土曜日 (どようび), sábado; 粘土 (ねんど), arcilla"
      ],
      [
        "と",
        "土地 (とち), terreno; 土産 (みやげ) es lectura de palabra completa"
      ]
    ],
    "on": "ど・と",
    "kun": "つち",
    "usage": "つち es tierra o suelo. ど se usa en 土曜日 y 粘土 (ねんど), arcilla. と aparece en 土地. 土産 (みやげ), generalmente お土産, es una lectura especial de palabra completa. No lo confundas con 士.",
    "meaningMemo": "Imagina una pequeña planta que brota de una línea ancha de tierra. La horizontal de abajo es la base. Distingue 土 de 士: en 土 la línea inferior es más larga.",
    "readingMemo": "Imagina que una pequeña planta sale de la tierra y dices su nombre, つち, al tocar el suelo. Repite el contraste つ・ち con el sonido de dos moras, sin convertirlo en ちち. Para ど, piensa en 土曜日.",
    "hint": "Recuerda las dos moras distintas de la lectura nativa y la pequeña planta en la tierra.",
    "examples": [
      [
        "土",
        "つち",
        "Tierra; suelo"
      ],
      [
        "土地",
        "とち",
        "Terreno"
      ],
      [
        "粘土",
        "ねんど",
        "Arcilla"
      ],
      [
        "お土産",
        "おみやげ",
        "Recuerdo o regalo de viaje"
      ],
      [
        "土の中",
        "つちのなか",
        "Dentro de la tierra"
      ]
    ]
  },
  "曜": {
    "parts": [
      [
        "日",
        "Sol; día"
      ],
      [
        "羽",
        "Plumas; alas"
      ],
      [
        "隹",
        "Ave de cola corta"
      ]
    ],
    "primary": "よう",
    "other": [
      [
        "ようび",
        "曜日 es la palabra completa para día de la semana; 曜 solo aporta よう."
      ],
      [
        "かがやく",
        "Brillar; lectura rara en comparación con 輝く, no prioritaria"
      ]
    ],
    "on": "よう",
    "kun": "かがや（く）（lectura no prioritaria）",
    "usage": "曜 se utiliza sobre todo en 曜日 y en los siete nombres de los días. No suele decirse solo para nombrar un día. El patrón es el astro o elemento + ようび. 日曜日 corresponde al sol; 月曜日 a la luna; 火・水・木・金・土 se asocian tradicionalmente a los cinco planetas visibles. En calendarios es habitual abreviar cada día con su primer carácter.",
    "meaningMemo": "Imagina un ave con dos alas que brilla al sol cada día. 日 aporta la pista del sol y del día; las alas y el ave te permiten reconstruir la parte derecha sin memorizar dieciocho trazos sueltos.",
    "readingMemo": "Imagina que YO miro el calendario cada día. Alarga la o de YO para recordar よう. Aprende 曜日 (ようび) como una unidad: よう + び.",
    "hint": "Recuerda el pronombre español y la vocal japonesa larga.",
    "examples": [
      [
        "日曜日",
        "にちようび",
        "Domingo"
      ],
      [
        "月曜日",
        "げつようび",
        "Lunes"
      ],
      [
        "火曜日",
        "かようび",
        "Martes"
      ],
      [
        "水曜日",
        "すいようび",
        "Miércoles"
      ],
      [
        "木曜日",
        "もくようび",
        "Jueves"
      ],
      [
        "金曜日",
        "きんようび",
        "Viernes"
      ],
      [
        "土曜日",
        "どようび",
        "Sábado"
      ],
      [
        "何曜日",
        "なんようび",
        "Qué día de la semana"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "月": {
    "n": 74,
    "strokes": 4,
    "name": "つき・つきへん",
    "roman": "tsuki / tsukihen",
    "meaning": "Luna · mes",
    "description": "Representa la luna. En palabras relacionadas con periodos puede evocar el paso del tiempo. En ciertos caracteres una forma semejante corresponde al radical de carne 肉, no a la luna.",
    "examples": [
      [
        "月",
        "luna"
      ],
      [
        "期",
        "periodo"
      ],
      [
        "朝",
        "mañana"
      ],
      [
        "望",
        "esperar; luna llena"
      ],
      [
        "朗",
        "claro"
      ]
    ]
  },
  "火": {
    "n": 86,
    "strokes": 4,
    "name": "ひ・ひへん・れっか（れんが）",
    "roman": "hi / hihen / rekka (renga)",
    "meaning": "Fuego · calor",
    "description": "Forma de una llama. Como variante inferior puede escribirse 灬. Ayuda a reconocer kanji vinculados al fuego, calor o combustión.",
    "examples": [
      [
        "火",
        "fuego"
      ],
      [
        "炎",
        "llama"
      ],
      [
        "焼",
        "quemar; asar"
      ],
      [
        "熱",
        "calor"
      ],
      [
        "照",
        "iluminar"
      ]
    ]
  },
  "水": {
    "n": 85,
    "strokes": 4,
    "name": "みず・さんずい",
    "roman": "mizu / sanzui",
    "meaning": "Agua · líquido",
    "description": "La forma independiente tiene cuatro trazos; su variante izquierda 氵, llamada さんずい, tiene tres. Frecuentemente aparece en caracteres relacionados con agua, fluidos y lugares acuáticos.",
    "examples": [
      [
        "水",
        "agua"
      ],
      [
        "氷",
        "hielo"
      ],
      [
        "海",
        "mar"
      ],
      [
        "池",
        "estanque"
      ],
      [
        "泳",
        "nadar"
      ]
    ]
  },
  "金": {
    "n": 167,
    "strokes": 8,
    "name": "かね・かねへん",
    "roman": "kane / kanehen",
    "meaning": "Metal · oro · dinero",
    "description": "Agrupa kanji relacionados con metales y objetos metálicos. Se conserva como 金 en la escritura japonesa y aparece comprimido cuando ocupa el lado izquierdo.",
    "examples": [
      [
        "金",
        "oro; dinero"
      ],
      [
        "銀",
        "plata"
      ],
      [
        "鉄",
        "hierro"
      ],
      [
        "銅",
        "cobre"
      ],
      [
        "針",
        "aguja"
      ]
    ]
  },
  "土": {
    "n": 32,
    "strokes": 3,
    "name": "つち・つちへん",
    "roman": "tsuchi / tsuchihen",
    "meaning": "Tierra · suelo",
    "description": "Tiene una horizontal inferior larga. Se relaciona con terreno, construcciones y materiales de tierra. Se distingue de 士.",
    "examples": [
      [
        "土",
        "tierra"
      ],
      [
        "地",
        "suelo; tierra"
      ],
      [
        "坂",
        "cuesta"
      ],
      [
        "城",
        "castillo"
      ],
      [
        "場",
        "lugar"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "日": {
    "rad": "日",
    "loc": "Todo el carácter es el radical. Su forma se reconoce en 時, 間 (como componente interno) y 曜.",
    "source": "https://www.kanjipedia.jp/kanji/0005435400",
    "components": [
      [
        "日",
        "Disco solar representado de forma rectangular",
        "Radical de diccionario de 日"
      ]
    ]
  },
  "月": {
    "rad": "月",
    "loc": "El carácter completo es el radical 月. Distingue esta familia del componente de carne ⺼, parecido gráficamente.",
    "source": "https://www.kanjipedia.jp/kanji/0001884000",
    "components": [
      [
        "月",
        "Silueta de la luna",
        "Radical de diccionario de 月"
      ]
    ]
  },
  "火": {
    "rad": "火",
    "loc": "Todo el carácter es el radical; puede aparecer como 火 o 灬 en otros caracteres.",
    "source": "https://www.kanjipedia.jp/kanji/0000622700",
    "components": [
      [
        "火",
        "Llamas que se elevan desde el centro",
        "Radical de diccionario de 火"
      ]
    ]
  },
  "水": {
    "rad": "水",
    "loc": "El carácter entero es el radical; su variante lateral 氵 se llama さんずい.",
    "source": "https://www.kanjipedia.jp/kanji/0003723800/",
    "components": [
      [
        "水",
        "Corriente central con agua que se desvía a los lados",
        "Radical de diccionario de 水"
      ]
    ]
  },
  "木": {
    "rad": "木",
    "loc": "Todo el carácter es el radical. A la izquierda de otros kanji se llama きへん.",
    "source": "https://www.kanjipedia.jp/kanji/0006470400",
    "components": [
      [
        "木",
        "Tronco, ramas y raíces",
        "Radical de diccionario de 木"
      ]
    ]
  },
  "金": {
    "rad": "金",
    "loc": "El carácter entero es su radical. A la izquierda de otros caracteres aparece como 金, llamado かねへん.",
    "source": "https://www.kanjipedia.jp/kanji/0001604700",
    "components": [
      [
        "𠆢",
        "Forma superior de techo",
        "Componente visual de 金"
      ],
      [
        "",
        "Trazos centrales y dos pequeñas marcas inferiores",
        "Componente visual de 金"
      ]
    ]
  },
  "土": {
    "rad": "土",
    "loc": "Todo el kanji es el radical. Se distingue de 士 por la longitud de las horizontales.",
    "source": "https://www.kanjipedia.jp/kanji/0005127900",
    "components": [
      [
        "土",
        "Marca vertical sobre una base ancha",
        "Radical de diccionario de 土"
      ]
    ]
  },
  "曜": {
    "rad": "日",
    "loc": "日 es el radical a la izquierda. 翟, formado visualmente por 羽 y 隹, es el componente derecho; no se clasifica por 羽 ni 隹.",
    "source": "https://www.kanjipedia.jp/kanji/0006983200",
    "components": [
      [
        "日",
        "Sol; día",
        "Radical de diccionario de 曜"
      ],
      [
        "羽",
        "Plumas; alas",
        "Radical n.º 124 en otros caracteres; aquí forma parte de 翟."
      ],
      [
        "隹",
        "Ave de cola corta",
        "Radical n.º 172 en otros caracteres; aquí forma parte de 翟."
      ]
    ]
  }
});
/* Lección 07: lecturas y radicales consultados en Kanjipedia, EDRDG y J-nihongo; trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. Asociaciones mnemotécnicas y oraciones propias. */
Object.assign(KANJIVG_STROKES,{"田":{"paths":["M18.25,27.48c1.2,1.2,2.11,2.68,2.28,3.95C22,42.25,23.52,62.11,24.81,80c0.17,2.4,0.34,3.75,0.49,6","M20.85,29.29c8.52-0.54,50.04-3.17,61.58-4.05c4.84-0.37,7.32,2.01,7.04,5.63c-0.69,8.8-2.83,30.69-3.99,46.64c-0.18,2.44-0.34,4.75-0.47,6.86","M53.25,29c0.88,0.88,1.19,2.12,1.19,3.5c0,9.52,0.31,46.37,0.31,47.25","M24,55.5c5.75-0.5,55.12-3.25,62.5-3.5","M25.98,83.07c14.77-0.82,39.39-2.07,58.18-2.83"],"sha":"be0fce162ac593f6c22bb415f540449f15dc7ced","source":"kanji/07530.svg"},"力":{"paths":["M21.5,38.25c2.71,1.16,5.48,1.13,8.27,0.71c14.44-2.14,39.36-6.21,53.23-8.21c4.48-0.65,6.25,1.38,5.5,5.75c-2.81,16.37-9,38.75-20,53.25c-6.14,8.09-9.5,3-12.5-0.75","M56.88,13.68c0.62,2.57,0.56,4.63,0,7.19c-4.11,18.97-16.53,49.27-43.49,68.79"],"sha":"4d2a198c352226d09b67835322567a434c04ad9e","source":"kanji/0529b.svg"},"男":{"paths":["M26.5,14.25c0.88,0.88,1.56,1.99,1.73,2.98c0.84,4.77,2.47,16.75,3.34,26.04c0.18,1.95,0.37,2.37,0.55,4.23","M29,15.95c11.38-1.45,41.21-4.57,49.56-4.71c3.9-0.07,5.44,1.51,4.91,5.29c-0.45,3.21-3.15,15.19-4.94,22.23c-0.41,1.62-0.79,2.99-1.4,4.19","M54,15.97c0.77,0.77,1,1.91,1,2.79c0.02,6.32,0.2,22,0.2,22.75","M30.98,30.82C45,29.12,57.12,28,80.53,26.34","M32.87,44.74c11.38-1.24,28.38-2.99,44.14-3.7","M19.98,60.98c2.15,0.67,4.58,0.78,6.77,0.53c13.46-1.53,42.24-5.66,51.88-6.86c5.26-0.66,6.86,1.04,5.72,6.27c-1.92,8.83-9,27.39-15.66,33.19c-5.11,4.45-7.44,2.14-9.69-0.86","M53.22,46.43c0.28,1.32,0.29,3.04-0.2,4.57C49.12,63.12,38,81.25,17.14,92.06"],"sha":"a84819e41cced5769414ecaa6e6d61aeb4921f2e","source":"kanji/07537.svg"},"女":{"paths":["M53.21,18.37c0.54,2.13,0.26,3.41-0.25,5.25C50.38,33,42.62,52.75,35.75,64c-1.39,2.27-1,3.5,1,3.5c11.63,0,28.46,7.48,38.83,16.41c2.56,2.21,4.68,4.51,6.17,6.84","M69.62,42.18c0.5,1.7,0.63,3.57-0.01,5.93C65.93,61.8,54.61,81.6,27,91.75","M13.88,50.43c3.48,1.39,7.26,0.85,10.88,0.53c19.52-1.7,42.04-4.08,60.61-4.63c3.66-0.11,7.21-0.1,10.62,1.42"],"sha":"07b39ef000893f896d9d467facb0084f9a4bd1fd","source":"kanji/05973.svg"},"子":{"paths":["M33.28,19.04c1.84,0.71,3.7,0.86,5.4,0.63c4.95-0.67,27.95-4.58,29.86-4.92c3.46-0.62,4.06,1.36,2.11,3.58c-1.95,2.22-11.41,13.17-16.35,17.19","M52.48,37.74c6.42,2.97,11.75,30.73,5.24,52.57c-2.8,9.38-8.09,2.96-10.47,0.99","M12.25,51.48c3.75,1.14,8.79,1.03,12.48,0.49c16.77-2.47,42.86-5.84,58.53-6.75c4.26-0.25,9.11-0.34,13.11,0.57"],"sha":"cc0da9ab0d70b32c7b7876adf9554fb6e4595e3e","source":"kanji/05b50.svg"},"学":{"paths":["M29.5,17.25c3.5,3,6.5,7.25,7.75,9.75","M49,12c1.25,2,4.75,8.25,5.25,11.5","M75,11c0.25,1.75-0.12,2.75-0.75,4.25c-1.29,3.1-4.25,7.38-6.5,9.75","M21.25,33.75c-0.12,4.75-2,12.5-3.75,16.25","M23.5,36.5c17-1.62,42.38-5.5,60-5.75c9.5-0.13,4.12,5.12,0,9","M37.25,46.5c1,0.25,3.75,0.25,5.5-0.25s18.25-4,20-4s2.75,0.75,1,2.25S54.5,53.5,53,54.75","M50.75,55.75c4,8.75,7.18,24.67,1.75,38c-2.75,6.75-7.75,1.25-9.75-2","M15.75,67.75c1.75,1,4.64,1.36,7.5,1c15.88-2,44.43-6.25,61.37-5.5c2.5,0.11,4.72,0.25,6.39,1"],"sha":"bd1c212ad8e836c3cec5e43a5676a13243df17c5","source":"kanji/05b66.svg"},"生":{"paths":["M31.26,25.89c0.36,1.36,0.35,2.65-0.05,3.79c-2.34,6.69-7.24,17.22-14.96,24.19","M31.13,40.67c2.37,0.33,4.03,0.07,5.64-0.12c9.5-1.1,25.15-4.12,35.35-5.83c2.51-0.42,4.86-0.73,7.38-0.33","M52.31,12.63c1.28,1.28,2.01,3.12,2.01,5.23c0,4.01,0,65.14,0,69.77","M29.38,64.03c2.64,0.67,5.38,0.31,8.04-0.02C49.45,62.51,62.16,61,72.5,59.86c2.38-0.26,4.99-0.76,7.38-0.23","M15.75,90.25c3.04,0.75,6.21,0.94,8.4,0.8C40.62,90,68.12,86.5,83.3,85.75c3.63-0.18,7.68,0,10.07,0.73"],"sha":"9cd9cfad875f7aeafad02edc9433c248f6891f9b","source":"kanji/0751f.svg"},"先":{"paths":["M37.51,21c0.07,0.62,0.15,1.61-0.14,2.49C35.25,29.88,31.62,37.38,24.5,45","M38.13,32.04c1.5,0.09,3.95-0.16,4.64-0.22c6.48-0.57,20.36-1.82,27.82-2.94c1.65-0.25,3.66-0.13,5.16,0.27","M52.81,12.38c1.28,1.28,2.01,3.12,2.01,4.75c0,0.75-0.05,31.92-0.07,32.87","M15.88,53.26c3.42,0.98,7.15,0.5,10.62,0.22c15.99-1.3,38.99-3.55,59-4.4c2.94-0.13,5.84-0.03,8.75,0.47","M45.18,55.68c0.32,1.45,0.15,2.48-0.15,3.85C43.24,67.65,35,86.62,20,96.38","M60.49,53.62c1.07,1.07,1.38,2.71,1.38,4.98c0,7.78-0.22,14.88-0.22,21.89c0,15.14,1.1,16.04,15.85,16.04c14.62,0,15.64-1.78,15.64-11.29"],"sha":"f65ea3d9f80fd22d2d00312b910536a9aad24fba","source":"kanji/05148.svg"},"何":{"paths":["M32.5,13.75c0.23,2.1-0.19,3.81-0.8,5.66c-3.95,11.84-9.67,23.37-20.45,37.34","M26.76,36.5c1.24,1.5,1.54,3.04,1.54,5.5c0,9.46-0.13,30.79-0.17,44.62c-0.01,2.6-0.01,4.94-0.01,6.88","M38.88,26.64c1.74,0.5,4.68,0.67,6.41,0.5c13.21-1.27,33.84-4.77,46.26-5.86c2.88-0.25,4.63,0.24,6.08,0.49","M40.87,44c0.75,0.75,1.26,1.62,1.36,2.21c0.67,4.06,1.44,10.16,2.25,16.3c0.27,2.04,0.26,2.01,0.47,3.75","M43.27,45.6c6.28-1.17,15.14-2.97,19.73-3.72c3.13-0.51,4.4,0.31,3.68,3.51c-0.86,3.86-2.49,10.33-3.28,14.14","M45.59,63.17c3.71-0.39,9.45-1.24,14.45-1.85c1.89-0.23,3.82-0.47,5.75-0.69","M83.25,24.75c1,1,1.74,2.18,1.81,4.99c0.33,13.52-0.21,56.44-0.21,61.04c0,10.71-6.35,2.71-9.18-0.77"],"sha":"c0dad1c1c4f8a3ba08d5dba6dfa2b078c1fc74d1","source":"kanji/04f55.svg"}});
Object.assign(KANJI_DETAILS,{
  "田": {
    "parts": [
      [
        "囗",
        "Contorno del terreno"
      ],
      [
        "十",
        "Divisiones entre parcelas"
      ]
    ],
    "primary": "た",
    "other": [
      [
        "でん",
        "Compuestos como 水田 (すいでん), arrozal inundado"
      ],
      [
        "だ",
        "Variante sonora en apellidos como 山田 (やまだ)"
      ]
    ],
    "on": "でん",
    "kun": "た",
    "usage": "田 aislado se lee た; significa especialmente un campo de arroz. 田んぼ (たんぼ) es una forma muy habitual de hablar de un arrozal. En apellidos puede aparecer た o だ: 田中 (たなか), 山田 (やまだ). 田舎 (いなか), campo o zona rural, se aprende como palabra completa. No equivale a cualquier terreno: 畑 (はたけ) suele ser un campo de cultivo no inundado.",
    "meaningMemo": "Mira un arrozal desde arriba: los caminos lo dividen en cuatro parcelas cuadradas. El dibujo del terreno es 田. Compáralo con 日, que no tiene la división vertical.",
    "readingMemo": "Imagina una TAbla de cuatro parcelas en el mapa de un arrozal. El comienzo de «tabla» ayuda a recordar た. Para でん, relaciona el sonido con los compuestos que hablan de terrenos.",
    "hint": "Recuerda la primera sílaba de la palabra que describe el dibujo de las cuatro parcelas.",
    "examples": [
      [
        "田",
        "た",
        "Arrozal"
      ],
      [
        "田中",
        "たなか",
        "Tanaka (apellido)"
      ],
      [
        "山田",
        "やまだ",
        "Yamada (apellido)"
      ],
      [
        "水田",
        "すいでん",
        "Arrozal inundado"
      ],
      [
        "田舎",
        "いなか",
        "Campo; zona rural"
      ]
    ]
  },
  "力": {
    "parts": [
      [
        "力",
        "Silueta de una herramienta o de un brazo haciendo fuerza"
      ]
    ],
    "primary": "ちから",
    "other": [
      [
        "りょく",
        "体力 (たいりょく), resistencia física; 努力 (どりょく), esfuerzo"
      ],
      [
        "りき",
        "力士 (りきし), luchador de sumo"
      ]
    ],
    "on": "りょく・りき",
    "kun": "ちから",
    "usage": "ちから significa fuerza o capacidad cuando aparece solo. りょく es frecuente en compuestos que hablan de capacidades, como 体力 y 能力. りき aparece en otras palabras. La forma se distingue de 刀 por el inicio del trazo inclinado y su relación con la horizontal. Aprende cada compuesto como vocabulario.",
    "meaningMemo": "Imagina un brazo flexionado que levanta una bolsa pesada. El gancho y el trazo inclinado recuerdan ese esfuerzo. Es una asociación visual; históricamente también se ha interpretado como un instrumento de labranza.",
    "readingMemo": "Imagina a alguien levantando algo pesado y diciendo «CHI-CA-RA» mientras hace fuerza. La secuencia del esfuerzo te permite recordar ち・か・ら. Como apoyo adicional, «chica» + inicio de «rápida» se aproxima al sonido.",
    "hint": "Recuerda las tres moras de la exclamación del esfuerzo.",
    "examples": [
      [
        "力",
        "ちから",
        "Fuerza"
      ],
      [
        "力持ち",
        "ちからもち",
        "Persona fuerte"
      ],
      [
        "努力",
        "どりょく",
        "Esfuerzo"
      ],
      [
        "能力",
        "のうりょく",
        "Capacidad"
      ],
      [
        "力士",
        "りきし",
        "Luchador de sumo"
      ]
    ]
  },
  "男": {
    "parts": [
      [
        "田",
        "Arrozal"
      ],
      [
        "力",
        "Fuerza"
      ]
    ],
    "primary": "おとこ",
    "other": [
      [
        "だん",
        "男性 (だんせい), hombre o sexo masculino; 男子 (だんし), varones"
      ],
      [
        "なん",
        "長男 (ちょうなん), hijo mayor"
      ]
    ],
    "on": "だん・なん",
    "kun": "おとこ",
    "usage": "おとこ significa hombre. En conversación, 男の人 (おとこのひと) es una forma habitual y más neutral para referirse a un hombre. 男の子 (おとこのこ) significa niño. だん y なん aparecen en compuestos, como 男性 y 長男.",
    "meaningMemo": "Imagina a un hombre en una escena de trabajo agrícola antigua: ves el arrozal y la herramienta que utiliza. Une 田 y 力 para reconstruir 男. Es una imagen para memorizar una grafía, no una afirmación de que el trabajo o la fuerza pertenezcan a un género.",
    "readingMemo": "Imagina a un hombre con un cartel que dice O-TO-KO. Asocia las tres moras con la frase «O TOca COsechar» en la escena del campo.",
    "hint": "Recuerda la frase de la cosecha, en tres fragmentos sonoros.",
    "examples": [
      [
        "男",
        "おとこ",
        "Hombre"
      ],
      [
        "男の子",
        "おとこのこ",
        "Niño"
      ],
      [
        "男性",
        "だんせい",
        "Hombre; masculino"
      ],
      [
        "男子",
        "だんし",
        "Varón; chico"
      ],
      [
        "長男",
        "ちょうなん",
        "Hijo mayor"
      ]
    ]
  },
  "女": {
    "parts": [
      [
        "女",
        "Figura humana estilizada con trazos cruzados"
      ]
    ],
    "primary": "おんな",
    "other": [
      [
        "じょ",
        "女性 (じょせい), mujer o femenino; 女子 (じょし), chicas"
      ],
      [
        "にょ・にょう",
        "Lecturas menos frecuentes en compuestos; no son prioritarias"
      ],
      [
        "め",
        "Lectura de ciertos compuestos; no es la lectura habitual de mujer aislada"
      ]
    ],
    "on": "じょ・にょ・にょう",
    "kun": "おんな・め",
    "usage": "おんな es la lectura independiente. 女の人 (おんなのひと) es una expresión cotidiana y neutral para mujer; 女の子 (おんなのこ) significa niña. じょ aparece en 女性 y 女子. Recuerda que おんな tiene tres moras, no おな.",
    "meaningMemo": "Imagina una figura humana sentada con los brazos cruzados. Sus tres líneas dibujan 女. Fíjate en el cruce de los trazos; la imagen es una ayuda para la forma, no una descripción de cómo deben comportarse las mujeres.",
    "readingMemo": "Imagina que una mujer se presenta con un cartel ON-NA. La nasal ん antes de な es importante: pronuncia お・ん・な, tres moras. La palabra «donna» en italiano puede servir como pista aproximada sin su d inicial.",
    "hint": "Recuerda el sonido de «donna» sin la d inicial y conserva la nasal.",
    "examples": [
      [
        "女",
        "おんな",
        "Mujer"
      ],
      [
        "女の子",
        "おんなのこ",
        "Niña"
      ],
      [
        "女性",
        "じょせい",
        "Mujer; femenino"
      ],
      [
        "女子",
        "じょし",
        "Chica; femenino"
      ],
      [
        "長女",
        "ちょうじょ",
        "Hija mayor"
      ]
    ]
  },
  "子": {
    "parts": [
      [
        "子",
        "Silueta de un niño pequeño"
      ]
    ],
    "primary": "こ",
    "other": [
      [
        "し",
        "帽子 (ぼうし), sombrero; 女子 (じょし), chicas"
      ],
      [
        "す",
        "椅子 (いす), silla"
      ]
    ],
    "on": "し・す",
    "kun": "こ",
    "usage": "こ significa niño, hijo o hija. 子ども／子供 (こども) se usa habitualmente para niños. En 男の子 y 女の子 se mantiene こ. し y す aparecen en compuestos que no necesariamente significan niño, como 帽子 o 椅子.",
    "meaningMemo": "Imagina un bebé envuelto en una manta: la parte superior es la cabeza y la horizontal recuerda sus brazos abiertos. En 学 y 字 puedes reconocer este mismo componente.",
    "readingMemo": "Imagina a un niño abrazando un COjín. La primera sílaba de cojín recuerda こ, una sola mora.",
    "hint": "Recuerda el objeto blando que abraza el niño y su primera sílaba.",
    "examples": [
      [
        "子",
        "こ",
        "Niño; hijo"
      ],
      [
        "男の子",
        "おとこのこ",
        "Niño"
      ],
      [
        "女の子",
        "おんなのこ",
        "Niña"
      ],
      [
        "息子",
        "むすこ",
        "Hijo"
      ],
      [
        "帽子",
        "ぼうし",
        "Sombrero"
      ],
      [
        "椅子",
        "いす",
        "Silla"
      ]
    ]
  },
  "学": {
    "parts": [
      [
        "⺍",
        "Tres trazos superiores"
      ],
      [
        "冖",
        "Cubierta o techo"
      ],
      [
        "子",
        "Niño; hijo"
      ]
    ],
    "primary": "がく",
    "other": [
      [
        "がっ",
        "Contracción en 学校 (がっこう) y 学期 (がっき)"
      ],
      [
        "まな（ぶ）",
        "学ぶ (まなぶ), aprender o estudiar"
      ]
    ],
    "on": "がく",
    "kun": "まな（ぶ）",
    "usage": "がく es prioritario en 学生 (がくせい) y 大学 (だいがく). En 学校 (がっこう) el sonido se contrae y aparece una っ pequeña. 学ぶ (まなぶ) es un verbo que significa aprender. No se escribe がくぶ para leer 学ぶ. La palabra 勉強 (べんきょう) y el verbo 勉強する se usan muy habitualmente para estudiar.",
    "meaningMemo": "Imagina a un niño 子 bajo el techo de una escuela. Encima del tejado hay tres pequeñas marcas, como ideas que acaba de aprender. Así recuerdas el carácter moderno 学.",
    "readingMemo": "Imagina a un estudiante diciendo «GA-KU» en voz alta mientras repasa. Como pista aproximada, asocia el inicio de «gaceta» y «curso» con が・く. En 学校 se contrae a がっ antes de こう.",
    "hint": "Recuerda las primeras sílabas de gaceta y curso, con sonido g inicial.",
    "examples": [
      [
        "学生",
        "がくせい",
        "Estudiante"
      ],
      [
        "大学",
        "だいがく",
        "Universidad"
      ],
      [
        "大学生",
        "だいがくせい",
        "Estudiante universitario"
      ],
      [
        "中学校",
        "ちゅうがっこう",
        "Escuela secundaria"
      ],
      [
        "学ぶ",
        "まなぶ",
        "Aprender"
      ],
      [
        "学期",
        "がっき",
        "Periodo académico"
      ]
    ]
  },
  "生": {
    "parts": [
      [
        "",
        "Brotes que sobresalen de la línea del suelo"
      ],
      [
        "",
        "Vertical y horizontales de la base"
      ]
    ],
    "primary": "せい",
    "other": [
      [
        "しょう",
        "一生 (いっしょう), toda la vida"
      ],
      [
        "い（きる）",
        "生きる (いきる), vivir"
      ],
      [
        "う（まれる）・う（む）",
        "生まれる (うまれる), nacer; 生む (うむ), dar a luz"
      ],
      [
        "なま",
        "生 (なま), crudo o sin cocinar"
      ],
      [
        "は（える）",
        "生える (はえる), brotar o crecer (pelo, plantas)"
      ]
    ],
    "on": "せい・しょう",
    "kun": "い（きる）・い（かす）・い（ける）・う（まれる）・う（む）・お（う）・は（える）・は（やす）・き・なま",
    "usage": "せい es especialmente útil al principio: 学生 (がくせい), 先生 (せんせい), 生活 (せいかつ). しょう aparece en 誕生 (たんじょう) con sonorización y 一生. 生きる, 生まれる y 生える tienen lecturas nativas distintas: aprende la palabra con su terminación. なま significa crudo, fresco o sin procesar en varios contextos. No hay una lectura única para todos estos sentidos.",
    "meaningMemo": "Imagina una planta que emerge del suelo: la horizontal inferior es la tierra y las líneas de arriba son nuevos brotes. Relaciona esa imagen con nacer, crecer y estar vivo.",
    "readingMemo": "Imagina a un estudiante que SE INicia en sus estudios. Une SE con I para recordar せい; en habla natural えい suele sonar parecido a una e larga, pero se escribe せい. En 生きる y 生まれる recuerda los verbos completos.",
    "hint": "Recuerda el comienzo de la frase sobre iniciar los estudios; escribe la vocal final tal como se estudia.",
    "examples": [
      [
        "先生",
        "せんせい",
        "Profesor; maestro"
      ],
      [
        "生活",
        "せいかつ",
        "Vida cotidiana"
      ],
      [
        "生きる",
        "いきる",
        "Vivir"
      ],
      [
        "生まれる",
        "うまれる",
        "Nacer"
      ],
      [
        "生む",
        "うむ",
        "Dar a luz; producir"
      ],
      [
        "誕生日",
        "たんじょうび",
        "Cumpleaños"
      ],
      [
        "生",
        "なま",
        "Crudo; sin cocinar"
      ],
      [
        "一生",
        "いっしょう",
        "Toda la vida"
      ],
      [
        "生える",
        "はえる",
        "Brotar; crecer"
      ]
    ]
  },
  "先": {
    "parts": [
      [
        "",
        "Forma superior que recuerda una huella o dirección"
      ],
      [
        "儿",
        "Piernas; parte inferior de una persona"
      ]
    ],
    "primary": "さき",
    "other": [
      [
        "せん",
        "先週 (せんしゅう), semana pasada; 先月 (せんげつ), mes pasado; 先生 (せんせい), profesor"
      ]
    ],
    "on": "せん",
    "kun": "さき",
    "usage": "さき puede indicar una punta, lo que está más adelante o lo anterior, según el contexto. 先に (さきに) significa primero o antes. せん aparece en 先週, 先月 y 先生. No confundir 先週 (semana pasada) con 来週 (semana próxima); 先 puede referirse al futuro en otras expresiones, como この先.",
    "meaningMemo": "Imagina a una persona que camina delante de ti. Sus piernas 儿 están abajo y arriba hay una marca que señala el camino. La idea es adelantarse o haber llegado antes.",
    "readingMemo": "Imagina que quien va delante lleva un SAco de KIwis. SA-KI recuerda さき. Para せん, asocia el sonido con 先週 y 先生.",
    "hint": "Recuerda las primeras sílabas del saco y la fruta que lleva quien va delante.",
    "examples": [
      [
        "先",
        "さき",
        "Punta; lo que está por delante"
      ],
      [
        "先に",
        "さきに",
        "Primero; antes"
      ],
      [
        "先週",
        "せんしゅう",
        "La semana pasada"
      ],
      [
        "先月",
        "せんげつ",
        "El mes pasado"
      ],
      [
        "先輩",
        "せんぱい",
        "Compañero de mayor experiencia o antigüedad"
      ],
      [
        "この先",
        "このさき",
        "Más adelante; a partir de aquí"
      ]
    ]
  },
  "何": {
    "parts": [
      [
        "亻",
        "Persona, variante izquierda de 人"
      ],
      [
        "可",
        "Componente derecho; contiene 口"
      ]
    ],
    "primary": "なに・なん",
    "other": [
      [
        "なに",
        "何をたべますか (なにを…), ¿qué comes?; 何か (なにか), algo"
      ],
      [
        "なん",
        "何ですか (なんですか), ¿qué es?; 何時 (なんじ), qué hora; 何人 (なんにん), cuántas personas"
      ],
      [
        "か",
        "Lectura china en vocabulario avanzado como 幾何学 (きかがく), geometría; no prioritaria"
      ]
    ],
    "on": "か",
    "kun": "なに・なん",
    "usage": "Las dos lecturas なに y なん son correctas, pero su uso depende de la palabra y del contexto. Usa なに antes de を, が y normalmente か en 何か; usa なん en 何ですか, 何の y delante de muchos contadores: 何時, 何分, 何人. Aprende las expresiones completas; 何人 (なんにん) pregunta cuántas personas, mientras 何人 (なにじん) pregunta la nacionalidad. 何曜日 es なんようび y 何月 es なんがつ.",
    "meaningMemo": "Imagina a una persona que abre la boca para hacer una pregunta. La persona 亻 y la boca dentro de 可 te ayudan a reconstruir la figura de 何. No confundas esta asociación visual con su etimología.",
    "readingMemo": "Imagina a alguien que pregunta «¿NAda NI una pista?». NA-NI recuerda なに. Para なん, contrae mentalmente la segunda mora a una nasal final y practica en preguntas como las de hora y cantidades.",
    "hint": "Recuerda la frase interrogativa y las dos formas nativas enseñadas.",
    "examples": [
      [
        "何",
        "なに／なん",
        "Qué (según el contexto)"
      ],
      [
        "何を",
        "なにを",
        "Qué, como objeto de un verbo"
      ],
      [
        "何ですか",
        "なんですか",
        "¿Qué es?"
      ],
      [
        "何人",
        "なんにん",
        "Cuántas personas"
      ],
      [
        "何人",
        "なにじん",
        "De qué nacionalidad"
      ],
      [
        "何分",
        "なんぷん",
        "Cuántos minutos"
      ],
      [
        "何曜日",
        "なんようび",
        "Qué día de la semana"
      ],
      [
        "何月",
        "なんがつ",
        "Qué mes"
      ],
      [
        "何か",
        "なにか",
        "Algo"
      ],
      [
        "何も",
        "なにも",
        "Nada, con verbo negativo"
      ],
      [
        "何でも",
        "なんでも",
        "Cualquier cosa"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "田": {
    "n": 102,
    "strokes": 5,
    "name": "た・たへん",
    "roman": "ta / tahen",
    "meaning": "Arrozal · parcelas",
    "description": "Forma de terreno cultivado dividido en parcelas. En otros kanji funciona como componente o criterio de clasificación, sin exigir que todos signifiquen arrozal.",
    "examples": [
      [
        "田",
        "arrozal"
      ],
      [
        "男",
        "hombre"
      ],
      [
        "町",
        "pueblo; barrio"
      ],
      [
        "畑",
        "campo de cultivo"
      ],
      [
        "畔",
        "borde del campo"
      ]
    ]
  },
  "力": {
    "n": 19,
    "strokes": 2,
    "name": "ちから",
    "roman": "chikara",
    "meaning": "Fuerza · esfuerzo",
    "description": "Dos trazos que se asocian visualmente con una herramienta o un esfuerzo. Históricamente se ha interpretado como una herramienta de labranza. Aparece en palabras de acción o fuerza; en 男 es un componente, no el radical de índice.",
    "examples": [
      [
        "力",
        "fuerza"
      ],
      [
        "助",
        "ayudar"
      ],
      [
        "勉",
        "esforzarse"
      ],
      [
        "動",
        "mover"
      ],
      [
        "努",
        "esforzarse"
      ]
    ]
  },
  "女": {
    "n": 38,
    "strokes": 3,
    "name": "おんな・おんなへん",
    "roman": "onna / onnahen",
    "meaning": "Mujer",
    "description": "Figura humana estilizada. Como radical izquierdo se denomina おんなへん. Se emplea en varios kanji relacionados con parentesco o personas, aunque la clasificación no determina por sí sola el significado.",
    "examples": [
      [
        "女",
        "mujer"
      ],
      [
        "姉",
        "hermana mayor"
      ],
      [
        "妹",
        "hermana menor"
      ],
      [
        "好",
        "gustar"
      ],
      [
        "妻",
        "esposa"
      ]
    ]
  },
  "子": {
    "n": 39,
    "strokes": 3,
    "name": "こ・こへん",
    "roman": "ko / kohen",
    "meaning": "Niño · hijo",
    "description": "Figura estilizada de un niño. Puede aparecer a la izquierda o debajo de otros componentes. Es el radical de diccionario de 学 y 字; no siempre aporta literalmente el significado niño.",
    "examples": [
      [
        "子",
        "niño"
      ],
      [
        "学",
        "aprender"
      ],
      [
        "字",
        "carácter"
      ],
      [
        "孫",
        "nieto"
      ],
      [
        "季",
        "estación del año"
      ]
    ]
  },
  "生": {
    "n": 100,
    "strokes": 5,
    "name": "うまれる・いきる",
    "roman": "umareru / ikiru",
    "meaning": "Vida · brotar",
    "description": "Forma que evoca un brote que crece desde el suelo. Se usa como índice de un grupo pequeño de caracteres. No todas las palabras con 生 tienen el mismo sentido ni la misma lectura.",
    "examples": [
      [
        "生",
        "vida"
      ],
      [
        "産",
        "producir; dar a luz"
      ],
      [
        "甥",
        "sobrino"
      ]
    ]
  },
  "儿": {
    "n": 10,
    "strokes": 2,
    "name": "ひとあし・にんにょう",
    "roman": "hitoashi / ninnyou",
    "meaning": "Piernas humanas",
    "description": "Dos trazos abiertos que recuerdan las piernas de una persona. Suele aparecer abajo. Distingue su forma de 八 y de 人.",
    "examples": [
      [
        "先",
        "antes; adelante"
      ],
      [
        "元",
        "origen"
      ],
      [
        "兄",
        "hermano mayor"
      ],
      [
        "光",
        "luz"
      ],
      [
        "充",
        "llenar"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "田": {
    "rad": "田",
    "loc": "El carácter entero es el radical. Las formas visuales 囗 y 十 ayudan a reconocer sus cuatro parcelas, pero no son su radical de clasificación.",
    "source": "https://www.kanjipedia.jp/kanji/0005083100",
    "components": [
      [
        "囗",
        "Contorno del terreno",
        "Componente visual de 田"
      ],
      [
        "十",
        "Divisiones entre parcelas",
        "Componente visual de 田"
      ]
    ]
  },
  "力": {
    "rad": "力",
    "loc": "El carácter entero es su propio radical. En 男, 力 es un componente, no el radical de clasificación.",
    "source": "https://www.kanjipedia.jp/kanji/0007192800",
    "components": [
      [
        "力",
        "Silueta de una herramienta o de un brazo haciendo fuerza",
        "Radical de diccionario de 力"
      ]
    ]
  },
  "男": {
    "rad": "田",
    "loc": "田 es el radical de clasificación, situado arriba. 力 está debajo como componente y es el radical n.º 19 en otros caracteres.",
    "source": "https://www.kanjipedia.jp/kanji/0004638500",
    "components": [
      [
        "田",
        "Arrozal",
        "Radical de diccionario de 男"
      ],
      [
        "力",
        "Fuerza",
        "Radical n.º 19 en otros caracteres; aquí es un componente."
      ]
    ]
  },
  "女": {
    "rad": "女",
    "loc": "Todo el carácter es el radical. Cuando ocupa el lado izquierdo se llama おんなへん.",
    "source": "https://www.kanjipedia.jp/kanji/0003308600",
    "components": [
      [
        "女",
        "Figura humana estilizada con trazos cruzados",
        "Radical de diccionario de 女"
      ]
    ]
  },
  "子": {
    "rad": "子",
    "loc": "El carácter entero es su propio radical. También es el radical que se encuentra abajo en 学.",
    "source": "https://www.kanjipedia.jp/kanji/0002696200",
    "components": [
      [
        "子",
        "Silueta de un niño pequeño",
        "Radical de diccionario de 子"
      ]
    ]
  },
  "学": {
    "rad": "子",
    "loc": "子 es el radical de clasificación en la parte inferior. 冖 y los tres trazos superiores son componentes gráficos.",
    "source": "https://www.kanjipedia.jp/kanji/0000923700",
    "components": [
      [
        "⺍",
        "Tres trazos superiores",
        "Componente visual de 学"
      ],
      [
        "冖",
        "Cubierta o techo",
        "Radical n.º 14 en otros caracteres; aquí es un componente."
      ],
      [
        "子",
        "Niño; hijo",
        "Radical de diccionario de 学"
      ]
    ]
  },
  "生": {
    "rad": "生",
    "loc": "El kanji entero es su propio radical. La asociación con un brote es una ayuda visual; la figura no se clasifica bajo 土.",
    "source": "https://www.kanjipedia.jp/kanji/0003833400",
    "components": [
      [
        "",
        "Brotes que sobresalen de la línea del suelo",
        "Componente visual de 生"
      ],
      [
        "",
        "Vertical y horizontales de la base",
        "Componente visual de 生"
      ]
    ]
  },
  "先": {
    "rad": "儿",
    "loc": "儿 son las piernas inferiores y el radical de clasificación. La parte superior completa la forma.",
    "source": "https://www.kanjipedia.jp/kanji/0004040100",
    "components": [
      [
        "",
        "Forma superior que recuerda una huella o dirección",
        "Componente visual de 先"
      ],
      [
        "儿",
        "Piernas; parte inferior de una persona",
        "Radical de diccionario de 先"
      ]
    ]
  },
  "何": {
    "rad": "人",
    "loc": "亻 es la variante izquierda del radical 人, llamada にんべん. 可 es un componente distinto; 口 dentro de 可 no es el radical principal.",
    "source": "https://j-nihongo.com/en/kanji/%E4%BD%95/",
    "components": [
      [
        "亻",
        "Persona, variante izquierda de 人",
        "Radical de diccionario de 何"
      ],
      [
        "可",
        "Componente derecho; contiene 口",
        "Componente visual de 何"
      ]
    ]
  }
});
/* Lección 08: lecturas y radicales contrastados con Kanjipedia y clasificación Kangxi. KanjiVG © Ulrich Apel, CC BY-SA 3.0. Asociaciones mnemotécnicas originales, no etimologías. */
Object.assign(KANJIVG_STROKES,{"父":{"paths":["M38.49,18.25c0.39,1.38,0.07,2.89-0.59,4.16C32,33.91,26.32,39.13,18.75,45.62","M69.38,19.5c7.25,4,14.29,9.68,18.88,15.5","M67.7,39.68c0.55,1.57,0.31,3.8-0.42,5.92C60.63,64.87,48,80.25,23,90.25","M34.25,47c4.83,0,29,25.38,45.99,37.02c3.54,2.43,7.39,4.55,11.51,5.77"],"sha":"5542194c08a75028469a902deadf74963a955905","source":"kanji/07236.svg"},"母":{"paths":["M34.82,19.37c1.14,1.02,1.72,3.42,1.41,6.09c-1.46,12.62-8.22,32.3-13.04,44.1c-1.47,3.6-0.44,5.27,3.63,5.2c11.37-0.18,27.52,2.13,40.68,7.24c4.98,1.93,9.54,4.26,13.25,7.01","M37.32,22.07c4.81,0.56,13.81-1.32,39.18-6.07c4-0.75,5.92,0.77,5.5,4.25c-2.25,18.62-7,49-16.06,69.18c-3.36,7.49-9.86,1.68-11.42,0","M49,28.5c3.88,1.98,10.03,8.16,11,11.25","M45.25,57.62c3.79,1.96,9.8,8.07,10.75,11.12","M9.88,51.45c2.21,0.63,6.26,0.87,8.46,0.63C46.77,49,67.12,47,90.65,46.07c3.68-0.15,5.89,0.3,7.72,0.61"],"sha":"48e00ed9812f0d7332c7798df9dea1ec88ee6c75","source":"kanji/06bcd.svg"},"年":{"paths":["M40.01,11.89c0.24,1.61-0.01,2.86-0.84,4.46c-2.53,4.84-6.91,11.4-15.86,19.62","M39.13,23.62c2.25,0.38,4.4,0.18,5.79,0.03c11.7-1.27,21.33-2.9,33.22-4.07c2.3-0.23,4.2,0,5.35,0.26","M30.13,43.59c1.36,0.33,3.87,0.46,5.21,0.33c10.91-1.05,28.53-3.42,40.78-4.26c2.26-0.15,3.63,0.16,4.76,0.32","M33.75,44.5c1,1.25,1,1.97,1.01,3.5C34.8,52.33,35,65.29,35,66.25","M13.88,67.74c1.97,0.47,5.61,0.66,7.57,0.47c20.21-2.03,36.35-4.62,66.65-5.31c3.29-0.08,5.26,0.22,6.91,0.46","M56.56,25.46c1.12,1.12,1.79,3.54,1.79,4.94c0,0.89-0.05,44.26-0.13,61.6c-0.01,3.12-0.03,5.39-0.05,6.38"],"sha":"89537bde332ff6ef5d1eeff78a99170d024db3c2","source":"kanji/05e74.svg"},"去":{"paths":["M28.38,39c2.81,0.63,6.48,0.28,9.3,0c10.67-1.09,23.05-3.73,35.61-4.63c2.53-0.18,4.97-0.35,7.46,0.17","M52.65,13.75c1.36,1.36,1.81,3.09,1.81,5.04c0,11.96,0.14,33.68,0.14,36.86","M12.13,60.35c4.02,0.9,8.1,0.74,12.11,0.19c19.26-2.66,43.18-5.3,60.26-6.23c3.91-0.21,8.63-0.3,11.88,0.3","M50.6,61c0.28,1.25-0.31,3.07-0.85,3.75c-7.25,9.12-12.12,14.42-21.5,22.75c-2.82,2.5-2.39,5.11,2.1,4.19c11.9-2.44,29.15-6.19,46.4-9.94","M66.75,70.88c6.99,4.43,17,17.5,19.81,25.09"],"sha":"9186d85b7b96e7b6effbe1dfd6e4af8ac4105cd3","source":"kanji/053bb.svg"},"毎":{"paths":["M44.13,10.62c0.11,1.39-0.04,2.48-0.54,3.78c-2.23,5.81-9.37,16.73-16.84,22.34","M43.77,23.04c1.73,0.08,3.68,0.03,4.73-0.04c6.88-0.46,19.87-3.02,27.66-4.42c2.11-0.38,3.74-0.39,5.84-0.14","M41.55,34.87c1.1,0.91,1.96,3.97,1.36,6.3C40.25,51.5,33.25,67,29.45,72.74c-1.98,2.99-0.52,4.58,1.57,4.62c11.98,0.26,25.1,1.88,37.95,5.72c5.92,1.77,11.28,4.6,15.77,7.92","M44.26,37.32c9.17-1.07,22.11-2.57,28.58-3.32c3.9-0.45,6.36,2.01,6.1,5.12c-1.44,17.51-4.81,42.51-11.32,56.07c-2.99,6.22-6.5-1.15-7.52-2.27","M58.71,39.5c0.51,1,0.75,2.74,0.53,4c-1.53,8.5-7.11,27-9.92,35","M10.88,58.99c2.46,0.56,6.98,0.49,9.45,0.31c21.05-1.54,44.8-3.42,69.3-3.88c4.11-0.08,6.57,0.26,8.62,0.54"],"sha":"25ff5c65b9672c2f3ca90650764d3f45ce34c92a","source":"kanji/06bce.svg"},"王":{"paths":["M29.5,21.22c2.7,0.62,5.55,0.08,8.24-0.28c10.59-1.42,22.63-2.81,33.26-3.79c3.01-0.27,6.3-0.55,9.25,0.35","M52.4,22c1.92,2.4,1.92,3.83,1.92,5.75c0,12.13-0.02,57.7-0.02,59.75","M29.25,55c2.62,0.49,5.24,0.3,7.87,0.08c10.32-0.87,22.57-2.65,34.75-3.65c2.95-0.24,5.81-0.27,8.76,0.07","M13.75,90.99c4.12,0.7,8.14,0.15,12.25-0.29c17.42-1.86,39.2-3.8,59.5-4.61c3.47-0.14,6.86-0.25,10.25,0.65"],"sha":"0c66e2f9cd7c5304c3ccfc049de23a84488212f7","source":"kanji/0738b.svg"},"国":{"paths":["M19,16.82c1.09,1.09,1.61,2.51,1.61,4.41c0,14.65-0.22,44.9-0.22,71.53c0,1.95-0.06,3.86-0.09,5.75","M21.52,18.67C41.38,16.75,74.03,13.5,85,13.5c3.38,0,5,1.85,5,5.25c0,15.36-0.04,47.89-0.08,70.62c0,1.68,0,3.31,0,4.88","M35.12,33.88c1.32,0.28,4.2,0.44,5.51,0.28c10.47-1.29,20.62-2.54,28.62-3.13c2.02-0.15,3.88-0.19,5.56,0.04","M52.8,34.89c0.96,0.97,1.47,2.48,1.47,3.81c0,3.99-0.13,24.74-0.09,33.55","M37.58,52.16c1.79,0.22,3.41,0.14,5.36-0.08c7.56-0.83,17.56-1.99,25.38-2.8c1.25-0.13,4.02-0.15,5.89,0.17","M31.08,75.14c1.54,0.36,3.85,0.28,5.19,0.16c9.98-0.92,25.85-2.67,37.03-3.54c2.15-0.17,5.04-0.18,6.12,0.13","M67.75,56.62c3,1.75,6.12,5.12,8,8.38","M21.5,93.01c14.25-0.51,48.38-1.89,67-2.51"],"sha":"5414c62fee4f74386c1873d20487a0c828430f30","source":"kanji/056fd.svg"}});
Object.assign(KANJI_DETAILS,{
  "父": {
    "parts": [
      [
        "父",
        "Dos trazos cortos encima de dos trazos cruzados"
      ]
    ],
    "primary": "ちち",
    "other": [
      [
        "とう",
        "En la palabra お父さん (おとうさん), papá o padre de otra persona"
      ],
      [
        "ふ",
        "父母 (ふぼ), padre y madre; 祖父 (そふ), abuelo"
      ]
    ],
    "on": "ふ",
    "kun": "ちち",
    "usage": "Al hablar de tu propio padre ante otras personas es habitual 父 (ちち). Al dirigirte a él, o hablar cortésmente del padre de otra persona, se usa お父さん (おとうさん). 父さん (とうさん) es otra forma familiar. ふ aparece en compuestos, como 祖父. No leas お父さん como おちちさん.",
    "meaningMemo": "Imagina a un padre que cruza los brazos y sonríe: dos pequeñas marcas arriba y los brazos cruzados abajo. Usa esta imagen para reconocer 父, no como explicación histórica.",
    "readingMemo": "Imagina a tu padre diciendo «¡chi, chi!» dos veces para llamarte. Repite las dos moras iguales ち・ち. Asocia お父さん con la palabra completa, no con esta lectura aislada.",
    "hint": "Recuerda que la lectura de padre propio repite la misma mora dos veces.",
    "examples": [
      [
        "父",
        "ちち",
        "Mi padre (al hablar con otras personas)"
      ],
      [
        "父親",
        "ちちおや",
        "Padre"
      ],
      [
        "父さん",
        "とうさん",
        "Papá"
      ],
      [
        "祖父",
        "そふ",
        "Mi abuelo"
      ],
      [
        "父母",
        "ふぼ",
        "Padre y madre; progenitores"
      ]
    ]
  },
  "母": {
    "parts": [
      [
        "母",
        "Contorno cruzado con dos pequeñas marcas interiores"
      ]
    ],
    "primary": "はは",
    "other": [
      [
        "かあ",
        "En お母さん (おかあさん), mamá o madre de otra persona"
      ],
      [
        "ぼ",
        "祖母 (そぼ), abuela; 母国 (ぼこく), país natal"
      ]
    ],
    "on": "ぼ（も・ぼう, poco frecuentes）",
    "kun": "はは",
    "usage": "母 (はは) es habitual al hablar de tu propia madre con otras personas. お母さん (おかあさん) se usa para dirigirte a ella o hablar cortésmente de la madre de otra persona. 母さん (かあさん) es una forma familiar. En compuestos se usa a menudo ぼ: 祖母 y 母国.",
    "meaningMemo": "Imagina a una madre abrazando a su bebé. Las dos pequeñas marcas te ayudan a distinguir 母 de 毎, que lleva dos trazos adicionales arriba y una forma inferior modificada. Esta asociación es una pista gráfica.",
    "readingMemo": "Imagina a tu madre riéndose «ha, ha». El sonido de esa risa te recuerda は・は. Para お母さん memoriza la palabra completa con かあ.",
    "hint": "Recuerda una risa de dos sonidos iguales.",
    "examples": [
      [
        "母",
        "はは",
        "Mi madre (al hablar con otras personas)"
      ],
      [
        "母親",
        "ははおや",
        "Madre"
      ],
      [
        "母さん",
        "かあさん",
        "Mamá"
      ],
      [
        "祖母",
        "そぼ",
        "Mi abuela"
      ],
      [
        "母国",
        "ぼこく",
        "País natal"
      ],
      [
        "母語",
        "ぼご",
        "Lengua materna"
      ]
    ]
  },
  "年": {
    "parts": [
      [
        "干",
        "Estructura de horizontales y vertical, referencia al radical"
      ],
      [
        "",
        "Trazos adicionales en la parte superior y central"
      ]
    ],
    "primary": "ねん",
    "other": [
      [
        "とし",
        "Año como sustantivo: 年を取る (としをとる), envejecer"
      ],
      [
        "ねん",
        "Contador: 一年 (いちねん), un año; 三年 (さんねん), tres años"
      ],
      [
        "ことし",
        "今年 (ことし), este año: lectura de palabra completa"
      ]
    ],
    "on": "ねん",
    "kun": "とし（とせ, menos frecuente）",
    "usage": "ねん se usa al contar años o indicar un año del calendario: 一年, 三年間, 二〇二六年. とし aparece como sustantivo y en expresiones como 年を取る. Aprende por separado 去年 (きょねん), 今年 (ことし) y 来年 (らいねん). Para decir la edad en años se usa 歳／才 (さい): 二十歳 (はたち) es una excepción frecuente.",
    "meaningMemo": "Imagina las líneas de un calendario y una espiga que se levanta sobre ellas. Cada cosecha marca un año. Usa el calendario como asociación visual para reconstruir 年.",
    "readingMemo": "Para ねん, imagina una cuenta de años y repite la terminación de 一年 y 二年: ねん. Para とし, recuerda 年を取る (としをとる), envejecer. El contraste de palabras reales es más útil que una historia fonética forzada.",
    "hint": "Recuerda la lectura del contador de años o la lectura nativa del sustantivo año.",
    "examples": [
      [
        "年",
        "とし",
        "Año; edad"
      ],
      [
        "去年",
        "きょねん",
        "El año pasado"
      ],
      [
        "今年",
        "ことし",
        "Este año"
      ],
      [
        "来年",
        "らいねん",
        "El próximo año"
      ],
      [
        "三年間",
        "さんねんかん",
        "Durante tres años"
      ],
      [
        "半年",
        "はんとし",
        "Medio año"
      ],
      [
        "毎年",
        "まいとし／まいねん",
        "Cada año"
      ],
      [
        "何年",
        "なんねん",
        "Cuántos años; qué año (según contexto)"
      ],
      [
        "二〇二六年",
        "にせんにじゅうろくねん",
        "Año 2026"
      ]
    ]
  },
  "去": {
    "parts": [
      [
        "土",
        "Forma superior parecida a tierra"
      ],
      [
        "厶",
        "Forma angular inferior"
      ]
    ],
    "primary": "きょ",
    "other": [
      [
        "こ",
        "過去 (かこ), pasado"
      ],
      [
        "さ（る）",
        "去る (さる), marcharse; alejarse"
      ]
    ],
    "on": "きょ・こ",
    "kun": "さ（る）",
    "usage": "La lectura más útil aquí es きょ en 去年 (きょねん), el año pasado. こ aparece en 過去 (かこ). 去る (さる) significa marcharse o alejarse y puede aparecer en un registro más formal. Para decir simplemente ir a un lugar se usa 行く (いく). Este carácter está en tu libro aunque parte de su vocabulario es posterior al nivel inicial.",
    "meaningMemo": "Imagina una persona que abandona un lugar: queda la tierra 土 y una pequeña huella angular 厶 debajo. Relaciona esa escena con marcharse y con lo que ya quedó en el pasado.",
    "readingMemo": "Recuerda que el año pasado se fue: memoriza きょ・ねん como un bloque y reconoce el primer sonido きょ, con ょ pequeña. Para さる, recuerda el verbo 去る completo.",
    "hint": "Recuerda el comienzo de la expresión para el año pasado: lleva una ょ pequeña.",
    "examples": [
      [
        "去る",
        "さる",
        "Marcharse; irse"
      ],
      [
        "過去",
        "かこ",
        "Pasado"
      ],
      [
        "立ち去る",
        "たちさる",
        "Marcharse de un lugar"
      ],
      [
        "消去",
        "しょうきょ",
        "Borrado; eliminación"
      ]
    ]
  },
  "毎": {
    "parts": [
      [
        "",
        "Dos trazos superiores como una pequeña cubierta"
      ],
      [
        "母",
        "Forma inferior semejante a madre, con trazos modificados"
      ]
    ],
    "primary": "まい",
    "other": [
      [
        "ごと",
        "Cada; en el sufijo ごとに, normalmente escrito en kana"
      ],
      [
        "つね",
        "Habitualmente; lectura poco frecuente en esta grafía"
      ]
    ],
    "on": "まい（ばい, poco frecuente）",
    "kun": "ごと（に）・つね（menos frecuentes）",
    "usage": "まい se antepone a unidades de tiempo: 毎日 (まいにち), 毎週 (まいしゅう), 毎月 (まいつき／まいげつ), 毎年 (まいとし／まいねん), 毎朝 (まいあさ), 毎晩 (まいばん). Observa que en 毎月 y 毎年 existen dos lecturas habituales. El sufijo ごとに también expresa cada, por ejemplo 一時間ごとに, cada hora.",
    "meaningMemo": "Imagina a una madre que pone una marca en un calendario cada día. Su figura recuerda 母 y las dos marcas superiores te recuerdan que se trata de 毎. No es necesario que la escena sea histórica: sirve para distinguir los caracteres.",
    "readingMemo": "Imagina que repites tu rutina diaria mientras escuchas «mai» como estribillo. La palabra inglesa my suena de forma aproximada a まい; pronuncia dos moras, ま・い. Asocia el sonido con 毎日.",
    "hint": "Recuerda la marca diaria y las dos moras de la lectura.",
    "examples": [
      [
        "毎週",
        "まいしゅう",
        "Cada semana"
      ],
      [
        "毎月",
        "まいつき／まいげつ",
        "Cada mes"
      ],
      [
        "毎年",
        "まいとし／まいねん",
        "Cada año"
      ],
      [
        "毎朝",
        "まいあさ",
        "Cada mañana"
      ],
      [
        "毎晩",
        "まいばん",
        "Cada noche"
      ],
      [
        "毎回",
        "まいかい",
        "Cada vez"
      ],
      [
        "毎時",
        "まいじ",
        "Cada hora"
      ]
    ]
  },
  "王": {
    "parts": [
      [
        "王",
        "Tres horizontales unidas por una vertical"
      ]
    ],
    "primary": "おう",
    "other": [
      [
        "きみ",
        "Soberano; lectura literaria, no prioritaria para esta unidad"
      ]
    ],
    "on": "おう",
    "kun": "きみ（poco frecuente）",
    "usage": "おう es la lectura habitual. 王様 (おうさま) es una forma común en cuentos para decir rey; 国王 (こくおう) es el rey de un país y 女王 (じょおう) es reina. 王 pertenece al radical clásico n.º 96, junto con 玉 y su variante izquierda 王. El vocabulario de monarquía es complementario, no una lista oficial de N5.",
    "meaningMemo": "Imagina tres niveles de una corona atravesados por una columna central: el rey los une. La corona es una asociación visual; el carácter histórico se interpreta de otras maneras.",
    "readingMemo": "Imagina a todos exclamando «¡oh!» al ver al rey. Alarga la vocal o y recuerda que en kana se escribe おう, no おお.",
    "hint": "Recuerda una exclamación con o larga que se escribe con う final.",
    "examples": [
      [
        "王",
        "おう",
        "Rey"
      ],
      [
        "女王",
        "じょおう",
        "Reina"
      ],
      [
        "国王",
        "こくおう",
        "Rey de un país"
      ],
      [
        "王国",
        "おうこく",
        "Reino"
      ],
      [
        "王子",
        "おうじ",
        "Príncipe"
      ]
    ]
  },
  "国": {
    "parts": [
      [
        "囗",
        "Recinto; frontera exterior"
      ],
      [
        "玉",
        "Joya; piedra preciosa"
      ]
    ],
    "primary": "くに",
    "other": [
      [
        "こく",
        "Compuestos como 外国 (がいこく), país extranjero; 国王 (こくおう), rey."
      ],
      [
        "ごく",
        "Variante sonora en 中国 (ちゅうごく)"
      ]
    ],
    "on": "こく",
    "kun": "くに",
    "usage": "くに significa país cuando aparece solo: お国はどちらですか, ¿de qué país es usted? こく aparece en compuestos como 外国 y 母国; en 中国 se sonoriza a ごく. Recuerda que 日本 (にほん／にっぽん) es Japón y 日本人 una persona japonesa. 国 contiene 玉, no 王: comprueba el punto interior.",
    "meaningMemo": "Imagina las fronteras de un país protegiendo una joya en su interior. El marco 囗 y la joya 玉 forman visualmente 国. Esta escena ayuda a memorizar la grafía moderna; no es la explicación del origen del carácter antiguo 國.",
    "readingMemo": "Imagina un país cuyo lema es «CUida tu NIdo». CU-NI recuerda く・に. Para こく, repasa 中国 y 外国, que ya conoces.",
    "hint": "Recuerda el inicio de la frase sobre cuidar un nido.",
    "examples": [
      [
        "国",
        "くに",
        "País"
      ],
      [
        "お国",
        "おくに",
        "País (forma cortés)"
      ],
      [
        "中国",
        "ちゅうごく",
        "China"
      ],
      [
        "外国人",
        "がいこくじん",
        "Persona extranjera"
      ],
      [
        "母国",
        "ぼこく",
        "País natal"
      ],
      [
        "国王",
        "こくおう",
        "Rey"
      ],
      [
        "王国",
        "おうこく",
        "Reino"
      ],
      [
        "国際",
        "こくさい",
        "Internacional"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "父": {
    "n": 88,
    "strokes": 4,
    "name": "ちち",
    "roman": "chichi",
    "meaning": "Padre",
    "description": "Cuatro trazos, con dos diagonales cruzadas abajo. Se emplea como radical de un grupo pequeño de caracteres. La clasificación no determina automáticamente el significado.",
    "examples": [
      [
        "父",
        "padre"
      ],
      [
        "爺",
        "anciano; abuelo"
      ]
    ]
  },
  "毋": {
    "n": 80,
    "strokes": 4,
    "name": "なかれ・はは",
    "roman": "nakare / haha",
    "meaning": "Prohibición · familia de 母",
    "description": "El radical clásico es 毋, de cuatro trazos, y 母 es una variante gráfica de cinco trazos usada en la clasificación. El carácter independiente 毋 indica prohibición; 母 significa madre. No confundas el índice con el significado de sus integrantes.",
    "examples": [
      [
        "母",
        "madre"
      ],
      [
        "毎",
        "cada"
      ],
      [
        "毒",
        "veneno"
      ]
    ]
  },
  "干": {
    "n": 51,
    "strokes": 3,
    "name": "ほす・かん",
    "roman": "hosu / kan",
    "meaning": "Secar · interferir",
    "description": "Dos horizontales y una vertical. En algunos caracteres se integra en una figura mayor. Funciona como radical de índice, incluso cuando el sentido no tiene relación con secar.",
    "examples": [
      [
        "干",
        "secar"
      ],
      [
        "平",
        "plano; tranquilo"
      ],
      [
        "年",
        "año"
      ],
      [
        "幹",
        "tronco; estructura principal"
      ]
    ]
  },
  "厶": {
    "n": 28,
    "strokes": 2,
    "name": "む",
    "roman": "mu",
    "meaning": "Privado · forma angular",
    "description": "Dos trazos que forman una figura angular. Se usa como índice de caracteres y aparece en otras posiciones como componente visual. No se debe atribuir el sentido de privado a todos los kanji que lo incluyen.",
    "examples": [
      [
        "厶",
        "privado"
      ],
      [
        "去",
        "irse"
      ],
      [
        "参",
        "participar; visitar"
      ]
    ]
  },
  "玉": {
    "n": 96,
    "strokes": 5,
    "name": "たま・たまへん・おうへん",
    "roman": "tama / tamahen / ouhen",
    "meaning": "Jade · joya",
    "description": "La forma clásica 玉 tiene cinco trazos; la variante 王 tiene cuatro y se usa frecuentemente a la izquierda de otros kanji. Aunque 王 independiente significa rey, muchos caracteres de la familia evocan piedras preciosas u objetos redondos.",
    "examples": [
      [
        "玉",
        "joya; bola"
      ],
      [
        "王",
        "rey"
      ],
      [
        "球",
        "esfera"
      ],
      [
        "珠",
        "perla"
      ],
      [
        "珍",
        "raro"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "父": {
    "rad": "父",
    "loc": "El carácter entero corresponde al radical 父. La figura no se clasifica bajo 八 ni 乂; esas formas son referencias visuales.",
    "source": "https://www.kanjipedia.jp/kanji/0006017800",
    "components": [
      [
        "父",
        "Dos trazos cortos encima de dos trazos cruzados",
        "Radical de clasificación o su variante gráfica."
      ]
    ]
  },
  "母": {
    "rad": "毋",
    "loc": "Se clasifica en el radical n.º 80, 毋. 母 es una variante de cinco trazos en esta familia de índice. 母 y 毋 son caracteres distintos; el radical de clasificación no cambia el significado de madre.",
    "source": "https://www.kanjipedia.jp/kanji/0006317900",
    "components": [
      [
        "母",
        "Contorno cruzado con dos pequeñas marcas interiores",
        "Radical de clasificación o su variante gráfica."
      ]
    ]
  },
  "年": {
    "rad": "干",
    "loc": "年 se clasifica bajo 干 (radical n.º 51), aunque sus horizontales y verticales se integran en una figura más compleja. No contiene un 干 separado; la clasificación no explica literalmente su significado.",
    "source": "https://www.kanjipedia.jp/kanji/0005481100",
    "components": [
      [
        "干",
        "Estructura de horizontales y vertical, referencia al radical",
        "Radical de clasificación o su variante gráfica."
      ],
      [
        "",
        "Trazos adicionales en la parte superior y central",
        "Componente visual de 年"
      ]
    ]
  },
  "去": {
    "rad": "厶",
    "loc": "厶 es el radical de clasificación de dos trazos, situado abajo. La forma superior se parece a 土, pero no es el radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0001421000",
    "components": [
      [
        "土",
        "Forma superior parecida a tierra",
        "Radical n.º 32 en otros caracteres; aquí es un componente."
      ],
      [
        "厶",
        "Forma angular inferior",
        "Radical de clasificación o su variante gráfica."
      ]
    ]
  },
  "毎": {
    "rad": "毋",
    "loc": "Pertenece al mismo radical de diccionario que 母, n.º 80. La parte de abajo se parece a 母, aunque sus trazos interiores están modificados; arriba se añaden dos trazos.",
    "source": "https://www.kanjipedia.jp/kanji/0006531100",
    "components": [
      [
        "",
        "Dos trazos superiores como una pequeña cubierta",
        "Componente visual de 毎"
      ],
      [
        "母",
        "Forma inferior semejante a madre, con trazos modificados",
        "Radical de clasificación o su variante gráfica."
      ]
    ]
  },
  "王": {
    "rad": "玉",
    "loc": "Se clasifica bajo 玉 (radical n.º 96); 王 es su forma de cuatro trazos en el índice. Como carácter independiente significa rey, mientras 玉 significa joya o bola. La forma lateral 王 en 理 o 球 corresponde al radical de jade.",
    "source": "https://www.kanjipedia.jp/kanji/0000504100",
    "components": [
      [
        "王",
        "Tres horizontales unidas por una vertical",
        "Radical de clasificación o su variante gráfica."
      ]
    ]
  },
  "国": {
    "rad": "囗",
    "loc": "囗 es el radical exterior de tres trazos. En el interior hay 玉, con su punto. No confundas el recinto 囗 con la boca 口.",
    "source": "https://www.kanjipedia.jp/kanji/0002372600",
    "components": [
      [
        "囗",
        "Recinto; frontera exterior",
        "Radical de clasificación o su variante gráfica."
      ],
      [
        "玉",
        "Joya; piedra preciosa",
        "Radical n.º 96 en otros kanji; en 国 es el componente interior."
      ]
    ]
  }
});
/* Lección 09: lecturas y radicales contrastados con Kanjipedia y Jitenon; variantes de 良い consultadas en NINJAL. Trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. Mnemotecnias y ejemplos originales. */
Object.assign(KANJIVG_STROKES,{"見":{"paths":["M32.5,15.46c0.96,0.96,1.18,2.1,1.18,3.52c0,1.12,0.07,27.43-0.02,39.27c-0.02,3.12-0.02,5.21,0.02,5.5","M34.65,17.15c9.23-1.27,22.23-2.65,31.1-3.65c2.99-0.34,4.26,1.01,4.26,3.55c0,2.5-0.1,28.08-0.14,38.96c-0.01,2.91-0.02,4.75-0.02,4.79","M34.84,31.1c7.28-0.6,25.03-2.98,33.9-3.38","M34.86,44.63C43.38,44,59,42.12,68.6,41.51","M34.71,59.66C44.5,59,58.38,57.5,68.45,57.03","M41.99,66.75c0.26,1.5,0.01,2.99-0.41,4.04c-2.7,6.83-13.83,20.83-28.41,27.87","M54.49,61.37c1.07,1.07,1.33,2.59,1.38,4.43c0.2,8.19,0.04,6.2,0.04,18.2c0,10.12,1.23,11.53,18.54,11.53c18.81,0,19.81-1.53,19.81-10.12"],"sha":"e3bd2e0db35ece097ba8c62039e8a857ff1a408d","source":"kanji/0898b.svg"},"行":{"paths":["M32.49,12c-0.12,1-0.45,1.9-1.1,2.62C28.29,18.06,22.2,22.6,12.5,28","M36.5,31.75c0.07,0.73,0.08,2.28-0.39,3.18C32.12,42.5,23.83,52.5,11,62.75","M25.57,51.75c0.9,0.9,1.23,2.25,1.23,3.26c0,0.72,0.04,24.47-0.07,35.49c-0.02,2.19-0.04,3.87-0.07,4.75","M50.5,18.45c1.44,0.35,3.81,0.52,5.23,0.35c7.14-0.8,16.01-2.43,24.49-3.06c2.38-0.18,3.83-0.06,5.02,0.11","M43.13,41.42c1.5,0.38,4.27,0.58,5.76,0.38c12.86-1.67,28.86-4.05,41.85-5.38c2.49-0.26,4.01,0.18,5.26,0.37","M71.52,41.33c1.26,1.26,1.76,2.79,1.76,5.27c0,14.56-0.26,38.66-0.26,43.62c0,8.03-7.21-0.5-8.71-1.75"],"sha":"3bd16e3dce6f8ec2054900e46ebac44ad4e193ba","source":"kanji/0884c.svg"},"米":{"paths":["M26.64,25.46c4.03,2.47,10.1,9.45,11.11,13.29","M78.52,19.64c0.1,0.85-0.21,2.19-0.63,2.91C75.25,27,72.25,30.5,66.56,35.22","M18,49.25c2.25,0.62,4.8,0.83,8.24,0.5c19.67-1.88,38.77-4.5,52.75-5.25c3.46-0.19,6.13-0.12,8.51,0.5","M51.75,13.25C53.06,14.56,54,17,54,18.75c0,4.75,0.06,50.93-0.14,70.51c-0.04,3.54-0.07,5.54-0.11,6.49","M49.38,48.25c0,1.47-0.81,3.5-1.26,4.29C41,64.89,27.22,78.84,13.5,85.75","M55.75,48.25C60,53,75.38,68.74,83.7,76.96c2.8,2.77,5.74,5.16,9.43,6.79"],"sha":"325f0fee63d78567366ebda0f9bfccf128686ca0","source":"kanji/07c73.svg"},"来":{"paths":["M25.54,28.33c1.61,0.39,4.58,0.53,6.19,0.39c16.32-1.46,27.01-3.46,43.69-3.67c2.69-0.03,4.31,0.18,5.65,0.38","M30.12,37.62c2.85,2.07,7.16,7.91,7.88,11.12","M74.52,33c0.08,0.98-0.11,1.9-0.58,2.77c-1.33,3.04-4.7,7.77-9.06,10.86","M16.62,57c2.28,0.5,4.9,0.74,8.42,0.5c14.81-1,39.08-3.5,58.03-4.25c3.54-0.14,6.33,0.25,8.55,0.5","M51.67,10.75c1.33,1,2.18,2.75,2.18,4.5c0,0.9,0.06,58.96-0.17,78c-0.03,2.77-0.07,4.71-0.1,5.5","M49.75,56.5c0,1.5-0.44,2.48-0.82,3.11C42.37,70.49,29,83.75,15.75,90.5","M55,56.25c4.38,3.88,19.75,19,29.73,26.28c2.82,2.06,6.52,4.5,10.02,5.22"],"sha":"0fc19944fa9923243d625163bea8e515e387d107","source":"kanji/06765.svg"},"良":{"paths":["M51.34,9.75c0.89,0.89,1.28,2.5,1.28,3.78c0,1.99,0.06,7.1,0.06,10.09","M31.12,26.12c1.12,0.75,2.87,1.09,4.75,0.8c11.75-1.8,33.19-4.43,35.54-4.56c2.3-0.12,3.71,1.5,3.61,3.28c-0.25,4.37-1.94,14.62-3.6,22.76c-0.27,1.31-0.54,2.57-0.8,3.75","M35.19,39.95c10.56-1.58,29.98-3.58,37.32-4.04","M35.33,53.33c11.05-1.2,23.44-2.23,34.81-3.11","M32.51,27.24c1.12,1.12,1.61,2.71,1.61,3.88c0,4.63,0.1,54.75,0.1,59.57c0,2.54,1.03,4.81,3.62,2.95c4.96-3.57,8.91-6.64,14.91-11.39","M82.05,52.69c0.2,1.56-0.43,2.87-1.54,4.01c-1.75,1.8-8.5,7.92-14.87,12.49","M44.32,61.84c5.72,0,35.24,24.86,39.64,27.33c3.91,2.2,5.91,3.32,9.61,4.37"],"sha":"27f9f952cc70171f6d55fdbebbe348c06a210bfa","source":"kanji/0826f.svg"},"食":{"paths":["M52.75,10.5c0.11,0.98-0.19,2.67-0.97,3.93C45,25.34,31.75,41.19,14,51.5","M52.75,16.25c5.09,4.8,25.71,19.61,33.7,24.9c2.68,1.78,5.37,2.79,8.55,3.35","M52.25,29.25c1,1,1.5,2.25,1.5,3.5c0,2,0,3,0,5.5","M38,40c0.83,0.47,2.19,1,3.86,0.83c9.39-0.96,21.95-2.76,23.25-2.84c1.67-0.1,3.14,0.88,3.11,2.53C68.2,41.8,67,53.25,66.34,62.4c-0.07,0.94-0.13,1.36-0.13,1.99","M40.83,51.73C47.25,51.25,59.5,50,66,49.75","M40.69,63.9c7.04-0.52,16.55-1.62,24.6-2.04","M38.25,40.25c1.12,1.12,1.5,2.62,1.5,4c0,9.12,0,43.62,0,47.25c0,4,1,4.88,4.12,2.88c2.93-1.87,6.75-5.25,10.88-8.38","M74,64c0.25,1.25,0.09,2.57-0.75,3.5c-3.5,3.88-4.5,4.88-7.25,7.5","M51.5,71C55.75,71,77,90,81,92.75c2.49,1.71,4.62,2.62,7.5,3.5"],"sha":"29cca3922c11a374b39bc73501fc94b6763f00a4","source":"kanji/098df.svg"},"飲":{"paths":["M31.53,14.5c0.06,0.73,0.24,1.94-0.12,2.92c-2.96,8.1-11.79,20.97-21.04,27.95","M33.5,19.5c5.48,2.15,11.9,6.21,15,10.75","M32.79,32.26c0.85,0.85,1.28,2.38,1.28,3.32c0,3.54-0.08,5.92-0.08,8.2","M20.01,46.32c1.61,0.8,2.86,0.43,4.86,0.03c5.87-1.17,15.18-2.91,16.08-3.04c2.3-0.32,2.98,1.17,2.77,2.63c-0.71,4.9-2.07,13.76-2.78,18.54c-0.27,1.86-0.45,3.1-0.45,3.26","M22.71,57.53c4.17-0.91,13.42-2.41,18.53-3.16","M22.37,68.85c5.51-0.98,11.63-1.73,17.21-2.47","M20.37,47.01c0.69,0.69,1.03,1.8,1.03,2.74c0,5.75-0.29,36.68-0.33,38.97C21,92.75,21.5,93.75,26,90.5c2.1-1.52,7-5,12.5-8.25","M37.25,74.25c1.59,2.03,4.09,7.46,5,11.75","M61.5,14.25c0.25,1.12,0.42,2.14,0.18,3.31C60,25.75,55.82,40.12,49,49.5","M58.22,37.74c1.9,0.39,3.14,0.18,4.51-0.14c1.67-0.39,21.21-5.25,22.76-5.6c6.75-1.5,3.5,4.5-3,11.25","M64.85,47.5c0.78,1.5,0.86,2.88,0.62,4.52C63,68.62,57.25,84.5,42.25,95.75","M65.42,60.5c3.56,6.77,15.26,21.56,22.62,29.46c1.89,2.03,3.98,4.66,6.71,5.54"],"sha":"ec695c5afab06b9d993206c8878b204573af556e","source":"kanji/098f2.svg"},"会":{"paths":["M52.25,14c0.25,2.28-0.52,3.59-1.8,5.62c-5.76,9.14-17.9,27-39.2,39.88","M54.5,19.25c6.73,7.3,24.09,24.81,32.95,31.91c2.73,2.18,5.61,3.8,9.05,4.59","M37.36,50.16c1.64,0.34,4.04,0.36,4.98,0.25c6.79-0.79,14.29-1.91,19.66-2.4c1.56-0.14,3.25-0.39,4.66,0","M23,65.98c2.12,0.52,4.25,0.64,7.01,0.3c13.77-1.71,30.99-3.66,46.35-3.74c3.04-0.02,4.87,0.14,6.4,0.29","M47.16,66.38c0.62,1.65-0.03,2.93-0.92,4.28c-5.17,7.8-8.02,11.38-14.99,18.84c-2.11,2.25-1.5,4.18,2,3.75c7.35-0.91,28.19-5.83,40.16-7.95","M66.62,77.39c4.52,3.23,11,12.73,13.06,18.82"],"sha":"0cd629064645e13103aca1c964cab0b4ba80de78","source":"kanji/04f1a.svg"}});
Object.assign(KANJI_DETAILS,{
  "見": {
    "parts": [
      [
        "目",
        "Ojo"
      ],
      [
        "儿",
        "Piernas de una persona"
      ]
    ],
    "primary": "み（る）",
    "other": [
      [
        "み（える）",
        "見える (みえる): verse, ser visible, poder ver espontáneamente"
      ],
      [
        "み（せる）",
        "見せる (みせる): mostrar"
      ],
      [
        "けん",
        "意見 (いけん), opinión; 見学 (けんがく), visita de aprendizaje"
      ]
    ],
    "on": "けん",
    "kun": "み（る）・み（える）・み（せる）",
    "usage": "見る significa ver o mirar deliberadamente. 見える indica que algo es visible o que se alcanza a ver; 見せる es mostrar algo a alguien. Para la lectura del verbo se incluye る; el kanji aporta み. Es un verbo del grupo II: 見る → 見ます (みます), 見ない (みない), 見て (みて), 見た (みた). No confundas 見 con 目: el primero incluye piernas.",
    "meaningMemo": "Imagina un ojo enorme que camina con dos piernas para acercarse a lo que quiere ver. Ya conoces 目 y 儿, así que solo tienes que reunirlos.",
    "readingMemo": "Asocia el inicio de «mirar» con み. Imagina al ojo con piernas que mira a su alrededor y añade la terminación del verbo. Es una pista sonora, no una equivalencia exacta entre idiomas.",
    "hint": "Recuerda el verbo español mirar y la terminación del verbo japonés.",
    "examples": [
      [
        "見る",
        "みる",
        "Ver; mirar"
      ],
      [
        "見て",
        "みて",
        "Mira; forma て"
      ],
      [
        "見える",
        "みえる",
        "Ser visible; alcanzar a ver"
      ],
      [
        "見せる",
        "みせる",
        "Mostrar"
      ],
      [
        "花見",
        "はなみ",
        "Contemplación de los cerezos en flor"
      ],
      [
        "意見",
        "いけん",
        "Opinión"
      ],
      [
        "見学",
        "けんがく",
        "Visita de observación o estudio"
      ]
    ]
  },
  "行": {
    "parts": [
      [
        "彳",
        "Pasos; caminar"
      ],
      [
        "",
        "Parte derecha del carácter, continuación visual del camino"
      ]
    ],
    "primary": "い（く）",
    "other": [
      [
        "ゆ（く）",
        "Otra lectura válida de 行く, menos habitual que いく en conversación básica"
      ],
      [
        "こう",
        "旅行 (りょこう), viaje; 銀行 (ぎんこう), banco"
      ],
      [
        "ぎょう",
        "行 (ぎょう), renglón; 行事 (ぎょうじ), evento"
      ],
      [
        "おこな（う）",
        "行う (おこなう), realizar o llevar a cabo"
      ]
    ],
    "on": "こう・ぎょう・あん",
    "kun": "い（く）・ゆ（く）・おこな（う）",
    "usage": "行く (いく) es ir a otro lugar; ゆく también es válido. Aprende su excepción en la forma て: 行って (いって), no いいて. Formas: 行きます (いきます), 行かない (いかない), 行った (いった). Para llevar a cabo un evento se usa 行う (おこなう). Contrasta 行く, ir, con 来る, venir.",
    "meaningMemo": "Imagina dos calles que se cruzan, con una persona que avanza por ellas. Las dos mitades de 行 recuerdan un camino por el que puedes ir. Es un carácter históricamente asociado con caminos.",
    "readingMemo": "La palabra española «ir» comienza con i. Imagina que sales de casa y das dos pasos, い・く. Aprende la palabra como dos moras y asocia こう con 旅行.",
    "hint": "Recuerda el inicio del verbo español ir y la terminación japonesa.",
    "examples": [
      [
        "行く",
        "いく／ゆく",
        "Ir"
      ],
      [
        "行きます",
        "いきます",
        "Ir, forma cortés"
      ],
      [
        "行って",
        "いって",
        "Ir, forma て (irregular)"
      ],
      [
        "行かない",
        "いかない",
        "No ir"
      ],
      [
        "旅行",
        "りょこう",
        "Viaje"
      ],
      [
        "行う",
        "おこなう",
        "Realizar"
      ],
      [
        "一行",
        "いちぎょう",
        "Una línea de texto"
      ]
    ]
  },
  "米": {
    "parts": [
      [
        "木",
        "Silueta central semejante a un árbol"
      ],
      [
        "",
        "Dos pequeños trazos superiores que recuerdan granos"
      ]
    ],
    "primary": "こめ",
    "other": [
      [
        "まい",
        "玄米 (げんまい), arroz integral; 白米 (はくまい), arroz blanco"
      ],
      [
        "べい",
        "米国 (べいこく), Estados Unidos; no significa arroz en ese compuesto"
      ]
    ],
    "on": "べい・まい",
    "kun": "こめ（よね, menos frecuente）",
    "usage": "米 (こめ) es el arroz como grano, generalmente sin cocinar. ご飯 (ごはん) se usa para arroz cocido o una comida. お米 (おこめ) es una forma cortés de hablar del grano. まい aparece en 玄米; べい es frecuente en vocabulario de Estados Unidos como 米国. Este último sentido es secundario en la lección.",
    "meaningMemo": "Visualiza una espiga con granos que se dispersan en varias direcciones. Reconoce la cruz central y los cuatro trazos oblicuos, como arroz cayendo de una mano.",
    "readingMemo": "Recuerda «COmEr arroz»: CO y ME te acercan a こ・め. En una escena de cocina, imagina que compras arroz sin preparar y dices esas dos moras.",
    "hint": "Recuerda el verbo español asociado al arroz y sus sonidos seleccionados.",
    "examples": [
      [
        "米",
        "こめ",
        "Arroz en grano"
      ],
      [
        "ご飯",
        "ごはん",
        "Arroz cocido; comida"
      ],
      [
        "玄米",
        "げんまい",
        "Arroz integral"
      ],
      [
        "白米",
        "はくまい",
        "Arroz blanco"
      ],
      [
        "米国",
        "べいこく",
        "Estados Unidos (uso en compuestos)"
      ],
      [
        "日米",
        "にちべい",
        "Japón y Estados Unidos"
      ]
    ]
  },
  "来": {
    "parts": [
      [
        "木",
        "Estructura de árbol, radical de clasificación"
      ],
      [
        "",
        "Dos pequeñas marcas interiores y horizontal superior adicional"
      ]
    ],
    "primary": "く（る）",
    "other": [
      [
        "らい",
        "来週 (らいしゅう), próxima semana; 来月 (らいげつ), próximo mes; 来年 (らいねん), próximo año"
      ],
      [
        "き",
        "En 来ます (きます), 来て (きて), 来た (きた)"
      ],
      [
        "こ",
        "En 来ない (こない)"
      ],
      [
        "きた（る）",
        "来る (きたる), llegar; uso menos frecuente en registros formales"
      ]
    ],
    "on": "らい",
    "kun": "く（る）・きた（る）・きた（す）",
    "usage": "来る (くる) es venir hacia el punto de referencia. Es irregular, del grupo III: 来ます (きます), 来ない (こない), 来て (きて), 来た (きた). No se dice くます ni くない. Para próximos periodos se usa らい: 来週, 来月, 来年. Repasa 先週 / 今週 / 来週 y 去年 / 今年 / 来年. La lectura del kanji cambia con la conjugación.",
    "meaningMemo": "Imagina un campo de cereal visto desde lejos: alguien viene hacia ti llevando una espiga. Aprovecha que acabas de aprender 米 para recordar la horizontal extra de 来. Es una ayuda visual; el carácter antiguo se relaciona con el trigo.",
    "readingMemo": "Imagina que alguien viene hacia ti haciendo rodar un objeto: el sonido «ku-ru» acompaña su movimiento. Repite las dos moras く・る y aprende las formas きます y こない por contraste. Para らい, recuerda las palabras de la próxima semana y año.",
    "hint": "Recuerda el sonido de dos moras asociado a alguien que viene hacia ti.",
    "examples": [
      [
        "来る",
        "くる",
        "Venir"
      ],
      [
        "来ます",
        "きます",
        "Venir, forma cortés"
      ],
      [
        "来ない",
        "こない",
        "No venir"
      ],
      [
        "来て",
        "きて",
        "Ven; forma て"
      ],
      [
        "来た",
        "きた",
        "Vino"
      ],
      [
        "先週",
        "せんしゅう",
        "Semana pasada"
      ],
      [
        "今週",
        "こんしゅう",
        "Esta semana"
      ],
      [
        "来月",
        "らいげつ",
        "Próximo mes"
      ],
      [
        "来年",
        "らいねん",
        "Próximo año"
      ]
    ]
  },
  "良": {
    "parts": [
      [
        "丶",
        "Punto superior"
      ],
      [
        "艮",
        "Forma inferior; radical de clasificación"
      ]
    ],
    "primary": "よ（い）・いい",
    "other": [
      [
        "いい",
        "Variante habitual de よい; frecuentemente se escribe en hiragana"
      ],
      [
        "りょう",
        "良好 (りょうこう), favorable; 良心 (りょうしん), conciencia moral"
      ]
    ],
    "on": "りょう",
    "kun": "よ（い）",
    "usage": "よい y いい expresan bueno. いい es muy frecuente en la conversación, pero las conjugaciones usan la base よ: よくない, よかった, よくなかった. En compuestos se usa りょう. 良い puede leerse よい o いい. No confundas 良 con 食: 食 tiene una cubierta superior y un trazo adicional dentro de su forma.",
    "meaningMemo": "Imagina una pieza que pasó un control de calidad: una pequeña marca arriba indica que es buena. Reconoce 艮 en la estructura inferior y el punto que completa 良. La escena es una asociación gráfica, no una etimología.",
    "readingMemo": "Imagina que dices «YO elijo lo bueno» y alargas la expresión a よ・い. En conversación escucharás mucho いい. Para りょう, asocia la palabra 良好 con un resultado favorable.",
    "hint": "Recuerda el comienzo del pronombre yo y la variante conversacional que ya has estudiado.",
    "examples": [
      [
        "いい",
        "いい",
        "Bueno (forma conversacional frecuente)"
      ],
      [
        "良くない",
        "よくない",
        "No es bueno"
      ],
      [
        "良かった",
        "よかった",
        "Fue bueno; qué bien"
      ],
      [
        "良くなかった",
        "よくなかった",
        "No fue bueno"
      ],
      [
        "良好",
        "りょうこう",
        "Favorable; en buen estado"
      ],
      [
        "良心",
        "りょうしん",
        "Conciencia moral"
      ]
    ]
  },
  "食": {
    "parts": [
      [
        "𠆢",
        "Cubierta superior semejante a un techo"
      ],
      [
        "",
        "Forma inferior parecida a 良, con diferencias en los trazos"
      ]
    ],
    "primary": "た（べる）",
    "other": [
      [
        "しょく",
        "食事 (しょくじ), comida; 食堂 (しょくどう), comedor"
      ],
      [
        "く（う）",
        "食う (くう), comer en un registro más informal o brusco"
      ],
      [
        "じき",
        "断食 (だんじき), ayuno; vocabulario complementario"
      ]
    ],
    "on": "しょく・じき",
    "kun": "た（べる）・く（う）・く（らう）",
    "usage": "食べる es el verbo habitual y neutro para comer; 食う es más informal. 食べる es del grupo II: 食べます (たべます), 食べない (たべない), 食べて (たべて), 食べた (たべた). El kanji aporta た en 食べる; べる son okurigana. しょく aparece en 食事 y 食堂. No leas 食べる como しょくべる.",
    "meaningMemo": "Imagina un plato de comida protegido por una tapa. La cubierta superior te señala que hay algo para comer. Compara el carácter con 良 y con 飲, que contiene la variante lateral de 食.",
    "readingMemo": "Imagina una TAza y una BErengena en una mesa. Toma TA-BE y la terminación る para recordar たべる. Aprende el verbo como una unidad, no solo el sonido del carácter.",
    "hint": "Recuerda las primeras sílabas de los alimentos de la escena y la terminación verbal.",
    "examples": [
      [
        "食べる",
        "たべる",
        "Comer"
      ],
      [
        "食べます",
        "たべます",
        "Comer, forma cortés"
      ],
      [
        "食べて",
        "たべて",
        "Come; forma て"
      ],
      [
        "食べない",
        "たべない",
        "No comer"
      ],
      [
        "食事",
        "しょくじ",
        "Comida; acto de comer"
      ],
      [
        "食堂",
        "しょくどう",
        "Comedor"
      ],
      [
        "外食",
        "がいしょく",
        "Comer fuera de casa"
      ]
    ]
  },
  "飲": {
    "parts": [
      [
        "飠",
        "Variante lateral de 食; comida"
      ],
      [
        "欠",
        "Boca abierta / forma asociada a una persona que abre la boca"
      ]
    ],
    "primary": "の（む）",
    "other": [
      [
        "いん",
        "飲食 (いんしょく), comer y beber; 飲料 (いんりょう), bebida"
      ],
      [
        "の（み）",
        "Forma usada en 飲み物 (のみもの), bebida"
      ]
    ],
    "on": "いん",
    "kun": "の（む）",
    "usage": "飲む significa beber y también tomar medicamentos por vía oral. Es del grupo I: 飲みます (のみます), 飲まない (のまない), 飲んで (のんで), 飲んだ (のんだ). En 飲み物 se usa のみ; いん aparece en compuestos. Contrasta 飲む con 食べる.",
    "meaningMemo": "Imagina a una persona abriendo la boca para beber algo que acompaña a su comida. Une la pieza de alimentación con la boca abierta de 欠. La escena permite recordar los dos componentes.",
    "readingMemo": "Imagina que ante un vaso dices «NO MUcho, solo un sorbo». NO-MU te recuerda の・む. Vincula el sonido a la acción de beber.",
    "hint": "Recuerda las primeras sílabas de la frase del pequeño sorbo.",
    "examples": [
      [
        "飲む",
        "のむ",
        "Beber"
      ],
      [
        "飲みます",
        "のみます",
        "Beber, forma cortés"
      ],
      [
        "飲んで",
        "のんで",
        "Bebe; forma て"
      ],
      [
        "飲まない",
        "のまない",
        "No beber"
      ],
      [
        "水を飲む",
        "みずをのむ",
        "Beber agua"
      ],
      [
        "薬を飲む",
        "くすりをのむ",
        "Tomar medicina"
      ],
      [
        "飲食",
        "いんしょく",
        "Comer y beber"
      ],
      [
        "飲料",
        "いんりょう",
        "Bebida"
      ]
    ]
  },
  "会": {
    "parts": [
      [
        "𠆢",
        "Variante superior de 人; personas"
      ],
      [
        "云",
        "Forma inferior, dos horizontales sobre 厶"
      ]
    ],
    "primary": "あ（う）",
    "other": [
      [
        "かい",
        "会社 (かいしゃ), empresa; 会話 (かいわ), conversación; 会議 (かいぎ), reunión"
      ],
      [
        "え",
        "会釈 (えしゃく), saludo con inclinación; vocabulario complementario"
      ]
    ],
    "on": "かい・え",
    "kun": "あ（う）（あつまる・あつめる, menos frecuentes en esta grafía）",
    "usage": "会う es encontrarse con alguien. Usa と para un encuentro mutuo o に para la persona a la que ves: 友だちに会う. Es del grupo I: 会います (あいます), 会わない (あわない), 会って (あって), 会った (あった). No lo confundas con 合う (あう, encajar o combinar) ni con 見る, ver. かい se usa en muchas palabras de reuniones o grupos.",
    "meaningMemo": "Imagina a dos personas que se reúnen bajo un techo y conversan. Las dos partes te recuerdan un encuentro. La escena es una ayuda gráfica, no una explicación literal del origen de 会.",
    "readingMemo": "Imagina que al encontrarte con una amistad dices «¡AÚ!», separando claramente las dos vocales あ・う. Para かい, relaciona el sonido con 会社, compañía.",
    "hint": "Recuerda la exclamación del encuentro, con dos vocales separadas.",
    "examples": [
      [
        "会う",
        "あう",
        "Encontrarse con alguien"
      ],
      [
        "会います",
        "あいます",
        "Encontrarse, forma cortés"
      ],
      [
        "会って",
        "あって",
        "Encontrarse, forma て"
      ],
      [
        "会わない",
        "あわない",
        "No encontrarse"
      ],
      [
        "会社員",
        "かいしゃいん",
        "Empleado de una empresa"
      ],
      [
        "会話",
        "かいわ",
        "Conversación"
      ],
      [
        "会議",
        "かいぎ",
        "Reunión"
      ],
      [
        "友だちに会う",
        "ともだちにあう",
        "Encontrarse con un amigo"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "見": {
    "n": 147,
    "strokes": 7,
    "name": "みる",
    "roman": "miru",
    "meaning": "Ver · visión",
    "description": "La forma reúne visualmente un ojo y unas piernas. Sirve de radical de caracteres vinculados con ver, observar o conocer, aunque no todos tienen idéntico sentido.",
    "examples": [
      [
        "見",
        "ver"
      ],
      [
        "観",
        "observar"
      ],
      [
        "親",
        "progenitor; cercano"
      ],
      [
        "覚",
        "recordar; despertar"
      ],
      [
        "視",
        "mirar; observar"
      ]
    ]
  },
  "行": {
    "n": 144,
    "strokes": 6,
    "name": "ぎょう・ゆきがまえ",
    "roman": "gyou / yukigamae",
    "meaning": "Camino · desplazarse",
    "description": "Se asocia históricamente a caminos y cruces. El carácter completo forma el radical. No debe confundirse con 彳 (pasos), que es otro radical.",
    "examples": [
      [
        "行",
        "ir"
      ],
      [
        "街",
        "calle"
      ],
      [
        "術",
        "técnica"
      ],
      [
        "衛",
        "proteger"
      ],
      [
        "衝",
        "choque; punto estratégico"
      ]
    ]
  },
  "米": {
    "n": 119,
    "strokes": 6,
    "name": "こめ・こめへん",
    "roman": "kome / komehen",
    "meaning": "Arroz · grano",
    "description": "Se relaciona con granos y materiales finamente divididos. Cuando aparece a la izquierda recibe el nombre こめへん. No se clasifica bajo 木.",
    "examples": [
      [
        "米",
        "arroz"
      ],
      [
        "粉",
        "polvo; harina"
      ],
      [
        "粒",
        "grano; partícula"
      ],
      [
        "精",
        "refinado; esencia"
      ],
      [
        "糖",
        "azúcar"
      ]
    ]
  },
  "艮": {
    "n": 138,
    "strokes": 6,
    "name": "うしとら・ごんづくり",
    "roman": "ushitora / gonzukuri",
    "meaning": "Detenerse · noreste (sentido clásico)",
    "description": "Forma de seis trazos, utilizada como radical de un grupo pequeño de caracteres. 良 añade un punto. No se debe transferir el significado antiguo de 艮 a todos los kanji que se parecen a él.",
    "examples": [
      [
        "艮",
        "noreste (tradicional)"
      ],
      [
        "良",
        "bueno"
      ]
    ]
  },
  "食": {
    "n": 184,
    "strokes": 9,
    "name": "しょく・しょくへん",
    "roman": "shoku / shokuhen",
    "meaning": "Comer · alimento",
    "description": "La forma independiente 食 tiene nueve trazos. Su variante izquierda, 飠, suele tener ocho en la escritura japonesa de uso habitual. Se relaciona frecuentemente con comida, bebida y alimentación.",
    "examples": [
      [
        "食",
        "comer"
      ],
      [
        "飲",
        "beber"
      ],
      [
        "飯",
        "arroz cocido; comida"
      ],
      [
        "館",
        "edificio; establecimiento"
      ],
      [
        "餅",
        "pastel de arroz"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "見": {
    "rad": "見",
    "loc": "Todo el carácter es el radical n.º 147. 目 y 儿 son componentes gráficos; no son el radical de clasificación de 見.",
    "source": "https://www.kanjipedia.jp/kanji/0001896200",
    "components": [
      [
        "目",
        "Ojo",
        "Radical n.º 109 en otros kanji; aquí es un componente."
      ],
      [
        "儿",
        "Piernas de una persona",
        "Radical n.º 10 en otros kanji; aquí es un componente."
      ]
    ]
  },
  "行": {
    "rad": "行",
    "loc": "El carácter entero es el radical n.º 144. Aunque incluye visualmente 彳, no se clasifica bajo ese radical.",
    "source": "https://www.kanjipedia.jp/kanji/0002172500",
    "components": [
      [
        "彳",
        "Pasos; caminar",
        "Radical n.º 60 en otros kanji; aquí es un componente."
      ],
      [
        "",
        "Parte derecha del carácter, continuación visual del camino",
        "Componente visual de 行"
      ]
    ]
  },
  "米": {
    "rad": "米",
    "loc": "Todo el carácter es el radical n.º 119. La semejanza con 木 es una ayuda de reconocimiento, no su radical de diccionario.",
    "source": "https://www.kanjipedia.jp/kanji/0006227400",
    "components": [
      [
        "木",
        "Silueta central semejante a un árbol",
        "Componente visual de 米"
      ],
      [
        "",
        "Dos pequeños trazos superiores que recuerdan granos",
        "Componente visual de 米"
      ]
    ]
  },
  "来": {
    "rad": "木",
    "loc": "El japonés moderno 来 se clasifica bajo 木. La antigua forma 來 puede indexarse bajo 人; en esta lección se estudia la grafía moderna de siete trazos.",
    "source": "https://www.kanjipedia.jp/kanji/0007020500",
    "components": [
      [
        "木",
        "Estructura de árbol, radical de clasificación",
        "Radical de diccionario de 来"
      ],
      [
        "",
        "Dos pequeñas marcas interiores y horizontal superior adicional",
        "Componente visual de 来"
      ]
    ]
  },
  "良": {
    "rad": "艮",
    "loc": "La estructura de seis trazos bajo el punto superior corresponde a 艮, radical n.º 138. 良 es el carácter completo de siete trazos.",
    "source": "https://www.kanjipedia.jp/kanji/0007155800",
    "components": [
      [
        "丶",
        "Punto superior",
        "Componente visual de 良"
      ],
      [
        "艮",
        "Forma inferior; radical de clasificación",
        "Radical de diccionario de 良"
      ]
    ]
  },
  "食": {
    "rad": "食",
    "loc": "Todo el carácter es el radical n.º 184. Cuando se encuentra a la izquierda, como en 飲, adopta una forma lateral llamada しょくへん.",
    "source": "https://www.kanjipedia.jp/kanji/0003539700",
    "components": [
      [
        "𠆢",
        "Cubierta superior semejante a un techo",
        "Componente visual de 食"
      ],
      [
        "",
        "Forma inferior parecida a 良, con diferencias en los trazos",
        "Componente visual de 食"
      ]
    ]
  },
  "飲": {
    "rad": "食",
    "loc": "La forma lateral de 食 (飠, しょくへん) es el radical de clasificación. 欠 es un radical distinto de cuatro trazos en otros caracteres; aquí es el componente derecho.",
    "source": "https://www.kanjipedia.jp/kanji/0000297300",
    "components": [
      [
        "飠",
        "Variante lateral de 食; comida",
        "Radical de diccionario de 飲"
      ],
      [
        "欠",
        "Boca abierta / forma asociada a una persona que abre la boca",
        "Radical n.º 76 en otros kanji; aquí es un componente."
      ]
    ]
  },
  "会": {
    "rad": "人",
    "loc": "La cubierta superior 𠆢 es la variante de 人 llamada ひとやね o ひとがしら. Es el radical de clasificación de 会, aunque la antigua forma 會 se clasifica de otro modo.",
    "source": "https://www.kanjipedia.jp/kanji/0000756800",
    "components": [
      [
        "𠆢",
        "Variante superior de 人; personas",
        "Radical de diccionario de 会"
      ],
      [
        "云",
        "Forma inferior, dos horizontales sobre 厶",
        "Componente visual de 会"
      ]
    ]
  }
});
/* Lección 10: lecturas y radicales consultados en Kanjipedia y Jitenon. Datos de trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. Asociaciones mnemotécnicas y oraciones propias. */
Object.assign(KANJIVG_STROKES,{"耳":{"paths":["M20.25,20c3.03,0.85,6.17,0.58,9.24,0.21c14.62-1.76,31.45-3.95,48.12-5.06c3.33-0.22,6.59-0.2,9.89,0.35","M36.68,22.5c1.1,1.1,1.64,2.71,1.64,4.73c0,1.6-0.33,40.02-0.33,41.52","M39.5,35.5c6.75-0.88,24-2.75,32.25-3.25","M39.25,51.25c7-0.5,24.62-2.75,32.25-3","M17.25,71c0.75,1.12,2.01,1.81,3.75,1.5c7-1.25,48-8.75,58.75-10.75","M71,18.5c1,1,1.75,2.5,1.75,4.25c0,1.05,0.18,44.73,0.23,64.75c0.01,3.74,0.02,6.64,0.02,8.25"],"sha":"bf1b4abaf12a218aa9cb8b8773ec6bcdc78bf6c5","source":"kanji/08033.svg"},"聞":{"paths":["M16.14,17.97c0.94,0.94,1.51,2.16,1.51,3.25c0,0.77-0.03,48.45-0.18,66.29c-0.03,3.16-0.05,5.37-0.07,6.21","M19.01,19.6c6.86-1.22,18.49-3.1,21.08-3.39c1.9-0.21,3.03,0.79,3,2.46c-0.04,1.84-0.59,10.46-1.44,20.02c-0.09,1.04-0.15,2-0.15,2.69","M18.81,30.43c6.94-1.05,15.82-2.55,22.41-2.9","M17.86,42.57C26.25,41.25,33,40,40.42,39.4","M66.21,14.22c0.66,0.66,1.17,1.78,1.17,2.93c0,0.56,0.12,13.19,0.17,19.1c0.02,1.71,0.03,2.83,0.03,2.91","M68.51,16.1c6.89-1.1,19.28-3.26,21.17-3.36c1.96-0.1,3.57,1.38,3.57,2.98c0,18.78-0.26,60.28-0.26,73.89c0,11.13-6.37,2.13-8.21,0.25","M68.59,25.94c5.16-0.69,18.16-2.44,23-2.71","M69.13,36.75c6.37-0.75,15.12-2,22.15-2.53","M33.5,51.24c1.71,0.31,4.02,0.25,5.71,0.06c9.6-1.05,20.21-3.05,30.66-4.05c2.83-0.27,4.57-0.1,6,0.05","M42.71,53c0.89,0.89,1.3,2.26,1.3,3.51S44,79.31,44,83.84","M45.13,61.43c4.49-0.43,13.74-2.05,19.78-2.36","M44.81,71.67c5.72-0.67,12.31-1.92,20.12-2.95","M32.51,85.14c0.99,0.86,2.2,1.23,3.25,0.92c4.87-1.43,28.2-7.83,34.76-9.39","M64.84,49.66c0.62,0.63,1.05,1.71,1.05,2.99c0,0.66,0.12,27.55,0.15,39.1c0.01,1.88,0.01,3.36,0.01,4.25"],"sha":"a62f4a806cb61f5eee50a246eeb381ec776d0aa6","source":"kanji/0805e.svg"},"言":{"paths":["M48.38,11.25c4.38,2.5,8.88,7.75,10.38,11.5","M14.88,33.98c2.52,0.54,6.91,0.76,9.42,0.54c22.95-2.02,40.82-4.02,59.99-4.73c4.2-0.16,6.73,0.26,8.83,0.53","M38.63,46.65C40,47,41,47,42.45,46.88c7.06-0.6,18.6-2.27,22.81-2.6c1.86-0.15,3.36-0.15,4.74,0.22","M37.88,61.4c1.5,0.23,2.75,0.35,4.16,0.23c7.68-0.67,20.23-2.28,24.8-2.85c2.16-0.27,3.66-0.15,5.17,0.22","M37,74.75c0.81,0.81,1.4,1.76,1.53,2.77c0.85,6.73,1.9,11.43,2.89,18.45c0.18,1.24,0.35,2.43,0.54,3.53","M39.53,76.74c9.24-1.7,22.59-3.37,30.29-4.25c2.21-0.25,3.55,1.17,3.24,2.32c-0.69,2.52-3.74,12.7-4.94,16.98","M42.2,95.16c6.19-0.53,16.55-1.39,25.32-2.22c1.33-0.13,2.73-0.12,3.95-0.12"],"sha":"9ecc15acd2314405ceffdc5d3d475bc8a93f78b6","source":"kanji/08a00.svg"},"話":{"paths":["M24.99,14c2.36,1.5,6.1,6.17,6.7,8.5","M11.37,32.83c1.41,0.42,3.07,0.29,4.51,0.17c8.29-0.7,16.95-1.9,23.59-2.81c1.28-0.17,3.22,0.11,3.87,0.23","M17.78,47.06c1.05,0.32,2.15,0.35,3.23,0.29c4.11-0.23,10.69-1.59,14.43-1.97c1.31-0.13,2.68-0.13,4.04-0.13","M18.58,59.33c1.2,0.36,2.8,0.13,4.04,0.08c3.71-0.16,8.38-0.79,12.92-1.36c1.43-0.18,2.85-0.34,4.3-0.08","M17.4,71.9c0.81,0.68,1.33,1.82,1.49,2.87c0.73,4.61,1.4,8.31,2.2,13.18c0.22,1.33,0.43,2.62,0.63,3.8","M19.64,73.54c6.67-1.14,13.31-2.75,19.46-3.66c1.85-0.27,2.96,1.26,2.7,2.51c-0.89,4.19-2.46,8.16-4.05,14.07","M22.49,89.55c4.76-0.55,8.86-1.17,14.02-1.72c0.93-0.1,1.91,0.04,2.97-0.09","M81.75,13.75c-0.12,1.25-0.79,2.39-1.66,3.06c-4.84,3.69-15.34,9.94-29.34,14.94","M45.39,45.8c1.55,0.34,4.36,0.62,6.73,0.34C62.8,44.9,76.37,43.07,91,42.23c2.28-0.13,4.49-0.01,6.75,0.29","M68.87,27.19c1.4,1.4,1.85,3.06,1.85,4.88c0,1.44-0.21,28.18-0.21,35.16","M52.07,67.83c0.93,1.17,1.22,1.76,1.35,2.34c1.38,6.2,2.13,12.33,3.08,20.33c0.13,1.14,0.27,2.31,0.42,3.53","M54.62,69.29c12.9-1.37,25.41-2.73,32.68-3.31c2.94-0.24,3.79,2.4,3.37,3.8c-1.47,4.87-3.03,11.64-5.04,18.35","M56.64,91.74c7.5-0.57,16.99-1.13,27.14-1.93c1.37-0.11,2.75-0.22,4.13-0.34"],"sha":"17d35fa8bdc7d3110e392a04c9fb1d13ade7dd97","source":"kanji/08a71.svg"},"立":{"paths":["M51.51,15c1.43,1.43,2.24,3.25,2.24,5.81c0,4.06,0,9.56,0,13.69","M22,37.86c2.62,0.51,4.75,0.34,7,0.16c11.38-0.9,36.13-3.4,50.65-4.26c2.38-0.14,4.86-0.01,6.86,0.4","M32,49c4.75,9.75,8.25,22.5,9.5,31.5","M74,39c0.75,1.38,0.81,3.29,0.5,4.5c-2.88,11.12-8.5,30.38-12.75,42","M15.25,88.8c2.33,0.45,5.89,0.53,7.82,0.39c18.3-1.32,40.31-1.94,64.83-2.75c3.24-0.11,6.14,0.05,8.47,0.88"],"sha":"a60a7c6de825d27d0cc7a45c7d85dda656f0e475","source":"kanji/07acb.svg"},"待":{"paths":["M35.33,15.25c0.15,1.08-0.22,1.8-0.92,2.65c-3.3,4-9.9,10.35-18.79,15.35","M35.84,32.75c0.07,0.75-0.17,2.1-0.64,3.03c-3.32,6.54-11.54,17.41-23.7,28.47","M25.97,52c1.01,1.01,1.41,2.5,1.41,3.88c0,5.46,0,27.73-0.05,37.12c-0.01,2.05-0.02,3.49-0.03,4","M48.11,27.78c2.02,0.35,3.66,0.24,5.4,0.02c6.01-0.75,17.57-2.51,25.74-2.93c1.72-0.09,3.42-0.18,5.11,0.21","M64.35,11.87c1.14,1.14,1.51,2.32,1.51,4c0,8.76-0.06,22.88-0.06,25.35","M39.63,44.1c2.87,0.65,5.83,0.36,8.61,0.05c15.05-1.65,30.01-3.28,42.26-4.08c2.44-0.16,4.98-0.33,7.38,0.15","M40.03,60.99c2.22,0.51,4.77,0.43,6.99,0.25c10.69-0.9,30.7-3.37,41.36-4.03c2.47-0.15,4.91-0.3,7.34,0.29","M76.25,47.5c1,1.25,1.91,3,1.91,4.9c0,12.98-0.13,36.67-0.13,40.77c0,7.31-4.78,3.71-8.05-0.04","M54.03,70.38c2.91,1.83,7.51,7.53,8.24,10.38"],"sha":"4a50081b9cc948e3f32229f1ffba6f7face6676c","source":"kanji/05f85.svg"},"周":{"paths":["M25.25,16c1.12,1.12,1.46,2.74,1.5,5c0.5,32,0.5,59-13.5,73.75","M27.25,17.75c8.39-0.88,41.3-3.77,50.11-4.57c5.74-0.52,7.62-0.19,7.64,5.94c0.03,9.63,0,63.78,0,69.13c0,12.25-6.25,4-8.83,1.42","M37.72,33.48c1.42,0.45,4.02,0.38,5.44,0.27c4.6-0.35,18.83-2.53,24.51-2.75c2.36-0.09,3.78,0.08,4.96,0.28","M53.72,21.42c0.81,0.81,1.25,2.2,1.25,3.49c0,4.34,0.07,16.84,0.07,22.62","M35.32,49.5c2.06,0.38,4.63,0.25,6.7,0.07c8.03-0.69,15.82-1.8,26.86-2.48c2.32-0.14,4.74-0.22,7.05,0.13","M39.88,62.12c0.81,0.74,1.43,2.17,1.62,3.26c0.84,4.98,1.5,9.36,2.34,14.6c0.17,1.07,0.35,2.17,0.54,3.32","M42.35,64.25c5.96-0.92,15.55-2.27,20.89-2.82c3.28-0.34,4.88,1.2,4.39,3.86c-0.72,3.9-1.64,8.07-2.9,12.59","M45.15,80.68c3.46-0.46,11.71-1.14,17.85-1.52c1.35-0.08,2.57-0.14,3.58-0.16"],"sha":"c4abee3a76a1beca3936fd61d809ed09d718b88d","source":"kanji/05468.svg"},"週":{"paths":["M45.93,17.66c1.02,1.02,1.67,2.55,1.67,4.3c0,21.04,2.53,45.54-8.1,58.79","M48.49,18.95c9.79-1.25,32.29-4.39,33.41-4.45c4.34-0.24,5.42,1.26,5.42,5.64c0,1.93,0.17,52.16,0.17,56.6c0,9.53-5.28,4.86-8.4,1.69","M55.43,31.42c0.83,0.25,2.88,0.54,3.72,0.51c4.54-0.18,13.51-1.92,16.84-2.23c1.39-0.13,2.22-0.07,2.91,0.03","M65.84,22.3c0.99,0.99,1.51,2.32,1.51,3.39c0,3.19-0.07,10.44-0.07,16.81","M53.61,44.53c1,0.35,2.64,0.41,4.31,0.23C65,44,70.38,43.38,77.01,42.4c1.84-0.27,3.25-0.4,4.81-0.26","M56.17,53.75c1.08,0.75,1.6,2.01,1.71,2.97c0.5,4.53,1.05,6.63,1.48,10.27c0.17,1.46,0.3,2.58,0.34,2.94","M58.6,55.4c5.86-1.39,13.69-2.83,16.29-3.02c1.73-0.13,2.48,1,2.28,2.58c-0.38,2.92-1.34,5.94-2.12,9.61","M60.65,67.64c2.32-0.44,8.3-1.1,13.1-1.63c1.43-0.16,2.69-0.28,3.61-0.34","M20.71,19c3.1,1.41,8.02,5.8,8.79,8","M13.25,54.95c2.25,0.92,4.29,0.84,5.25,0.48c2.5-0.93,8.31-4.06,9.75-4.68c2.88-1.24,4.14,0.9,1.5,3.78c-6.38,6.98-6,8.23-0.75,14.1c1.83,2.04,2.03,3.44-1.5,6.12c-5.25,4-7.5,5.75-10.75,8.5","M13.75,85.75c4.12-0.88,10.41-0.97,15-0.5c7.25,0.75,29.97,5.13,34.5,6c13,2.5,21.25,4.5,30.25,2.75"],"sha":"6cb366273b80cc6e3074661f9aea67e7521ea464","source":"kanji/09031.svg"}});
Object.assign(KANJI_DETAILS,{
  "耳": {
    "parts": [
      [
        "耳",
        "Silueta estilizada de una oreja"
      ]
    ],
    "primary": "みみ",
    "other": [
      [
        "じ",
        "耳鼻科 (じびか), otorrinolaringología; 中耳 (ちゅうじ), oído medio"
      ]
    ],
    "on": "じ（に, poco frecuente）",
    "kun": "みみ",
    "usage": "みみ es oreja u oído como sustantivo. Puedes decir 耳が痛い (みみがいたい), me duele el oído. じ aparece en compuestos, especialmente de anatomía. El kanji completo es también la pieza semántica de 聞; así puedes vincular el órgano con escuchar.",
    "meaningMemo": "Imagina una oreja vista de perfil: el contorno alto y los pliegues horizontales se convierten en seis trazos. Compárala con 目: la oreja tiene trazos que sobresalen y no es un rectángulo cerrado.",
    "readingMemo": "Imagina dos auriculares que repiten la nota musical «mi», una en cada oreja. Las dos notas iguales te recuerdan み・み.",
    "hint": "Recuerda las dos notas musicales iguales de los auriculares.",
    "examples": [
      [
        "耳",
        "みみ",
        "Oreja; oído"
      ],
      [
        "左耳",
        "ひだりみみ",
        "Oreja izquierda"
      ],
      [
        "耳元",
        "みみもと",
        "Junto al oído"
      ],
      [
        "耳が痛い",
        "みみがいたい",
        "Me duele el oído (también expresión figurada)"
      ],
      [
        "耳鼻科",
        "じびか",
        "Otorrinolaringología (vocabulario complementario)"
      ]
    ]
  },
  "聞": {
    "parts": [
      [
        "門",
        "Portón; componente exterior"
      ],
      [
        "耳",
        "Oreja; oído"
      ]
    ],
    "primary": "き（く）",
    "other": [
      [
        "き（こえる）",
        "聞こえる (きこえる): oírse, ser audible, alcanzar a oír"
      ],
      [
        "ぶん",
        "新聞 (しんぶん), periódico; 見聞 (けんぶん), experiencias de lo visto y oído"
      ],
      [
        "もん",
        "聴聞 (ちょうもん), audiencia; vocabulario complementario"
      ]
    ],
    "on": "ぶん・もん",
    "kun": "き（く）・き（こえる）",
    "usage": "聞く (きく) sirve para escuchar, oír o preguntar. 音楽を聞く significa escuchar música; 先生に聞く, preguntarle al profesor. 聞こえる indica que un sonido se oye, sin exigir una acción deliberada. 聴く también se usa para escuchar atentamente, especialmente música. 聞く es del grupo I: 聞きます (ききます), 聞かない (きかない), 聞いて (きいて), 聞いた (きいた).",
    "meaningMemo": "Imagina una oreja pegada a un portón para escuchar lo que se dice al otro lado. Ya conoces 門 y 耳: solo debes colocar la oreja dentro. Es una asociación gráfica.",
    "readingMemo": "Imagina que escuchas un ruido en la puerta: dos golpecitos que suenan «ki-ku». Relaciona la oreja del dibujo con las dos moras き・く. Para ぶん, aprende 新聞 como palabra completa.",
    "hint": "Recuerda los dos sonidos breves de la escena del teclado y la terminación del verbo.",
    "examples": [
      [
        "聞く",
        "きく",
        "Escuchar; oír; preguntar"
      ],
      [
        "聞きます",
        "ききます",
        "Escuchar, forma cortés"
      ],
      [
        "聞いて",
        "きいて",
        "Escucha; forma て"
      ],
      [
        "聞かない",
        "きかない",
        "No escuchar"
      ],
      [
        "聞こえる",
        "きこえる",
        "Oírse; ser audible"
      ],
      [
        "音楽を聞く",
        "おんがくをきく",
        "Escuchar música"
      ],
      [
        "先生に聞く",
        "せんせいにきく",
        "Preguntarle al profesor"
      ]
    ]
  },
  "言": {
    "parts": [
      [
        "口",
        "Boca en la parte inferior"
      ],
      [
        "",
        "Trazos superiores que recuerdan palabras saliendo de la boca"
      ]
    ],
    "primary": "い（う）",
    "other": [
      [
        "こと",
        "言葉 (ことば), palabra; 一言 (ひとこと), una palabra o un breve comentario"
      ],
      [
        "げん",
        "発言 (はつげん), intervención verbal; 方言 (ほうげん), dialecto"
      ],
      [
        "ごん",
        "伝言 (でんごん), mensaje"
      ]
    ],
    "on": "げん・ごん",
    "kun": "い（う）・こと",
    "usage": "言う significa decir algo: 「ありがとう」と言う. 話す significa hablar o conversar. 言う es del grupo I: 言います (いいます), 言わない (いわない), 言って (いって), 言った (いった). La forma て suena igual que 行って (ir), pero se escribe distinto. こと aparece en 言葉; げん y ごん se usan en compuestos.",
    "meaningMemo": "Imagina palabras saliendo de una boca en forma de varias líneas de texto. La boca queda abajo y lo que dice se acumula encima. Usa esa imagen para reconstruir 言.",
    "readingMemo": "Imagina que una persona pronuncia dos sonidos escritos en globos de voz, I y U. Al decir algo, recuerda い・う. Aunque en conversación suele sonar cercano a ゆう, su escritura estándar es いう.",
    "hint": "Recuerda los dos globos de voz y escribe las vocales de la forma estándar.",
    "examples": [
      [
        "言う",
        "いう",
        "Decir"
      ],
      [
        "言います",
        "いいます",
        "Decir, forma cortés"
      ],
      [
        "言って",
        "いって",
        "Di; forma て"
      ],
      [
        "言わない",
        "いわない",
        "No decir"
      ],
      [
        "一言",
        "ひとこと",
        "Una palabra; breve comentario"
      ],
      [
        "伝言",
        "でんごん",
        "Mensaje"
      ],
      [
        "方言",
        "ほうげん",
        "Dialecto"
      ],
      [
        "何と言いますか",
        "なんといいますか",
        "¿Cómo se dice?"
      ]
    ]
  },
  "話": {
    "parts": [
      [
        "言",
        "Palabra; decir"
      ],
      [
        "舌",
        "Lengua"
      ]
    ],
    "primary": "はな（す）",
    "other": [
      [
        "はなし",
        "話 (はなし): historia, relato o conversación"
      ],
      [
        "わ",
        "電話 (でんわ), teléfono; 会話 (かいわ), conversación; 話題 (わだい), tema de conversación"
      ]
    ],
    "on": "わ",
    "kun": "はな（す）・はなし",
    "usage": "話す significa hablar o conversar: 日本語を話す, hablar japonés. 話 (はなし) es sustantivo, una historia o charla. 言う se centra más en el contenido que dices. 話す es del grupo I: 話します (はなします), 話さない (はなさない), 話して (はなして), 話した (はなした). No confundas con 離す (はなす), separar o soltar.",
    "meaningMemo": "Imagina que las palabras de 言 se encuentran con una lengua 舌 que las pronuncia. Juntas forman la idea de hablar. La lengua es una pista visual; la explicación histórica del carácter también reconoce un componente fonético a la derecha.",
    "readingMemo": "Imagina a una persona llamada Hana que no deja de conversar. Asocia Hana con はな y añade la terminación す. Para el sustantivo 話, cambia la última mora a し; para わ, recuerda 電話.",
    "hint": "Recuerda el nombre de la persona de la conversación y añade la terminación verbal.",
    "examples": [
      [
        "話す",
        "はなす",
        "Hablar"
      ],
      [
        "話",
        "はなし",
        "Historia; charla"
      ],
      [
        "話します",
        "はなします",
        "Hablar, forma cortés"
      ],
      [
        "話して",
        "はなして",
        "Habla; forma て"
      ],
      [
        "話さない",
        "はなさない",
        "No hablar"
      ],
      [
        "会話",
        "かいわ",
        "Conversación"
      ],
      [
        "日本語を話す",
        "にほんごをはなす",
        "Hablar japonés"
      ],
      [
        "電話をかける",
        "でんわをかける",
        "Hacer una llamada telefónica"
      ]
    ]
  },
  "立": {
    "parts": [
      [
        "立",
        "Persona de pie sobre el suelo, forma estilizada"
      ]
    ],
    "primary": "た（つ）",
    "other": [
      [
        "た（てる）",
        "立てる (たてる): levantar o colocar algo de pie"
      ],
      [
        "りつ",
        "国立 (こくりつ), nacional o estatal; 私立 (しりつ), privado"
      ],
      [
        "りゅう",
        "建立 (こんりゅう), construcción de un templo o monumento; vocabulario complementario"
      ]
    ],
    "on": "りつ・りゅう",
    "kun": "た（つ）・た（てる）",
    "usage": "立つ (たつ) es ponerse de pie o estar de pie. 立てる (たてる) es levantar o poner algo en posición vertical; también hacer planes en 計画を立てる. 立つ es del grupo I: 立ちます (たちます), 立たない (たたない), 立って (たって), 立った (たった). Contrástalo con 座る (すわる), sentarse.",
    "meaningMemo": "Visualiza a una persona de pie con los pies apoyados en una línea de suelo. La parte superior recuerda su cabeza y el cuerpo queda en el centro. Cuenta cinco trazos.",
    "readingMemo": "Imagina que te pones de pie sobre un tatami. Su primera sílaba recuerda た; termina el verbo con つ. Contrasta 立つ (ponerse de pie) con 待つ (esperar), que comparte la terminación.",
    "hint": "Recuerda el inicio de tatami y la terminación compartida con el verbo esperar.",
    "examples": [
      [
        "立つ",
        "たつ",
        "Ponerse de pie; estar de pie"
      ],
      [
        "立ちます",
        "たちます",
        "Ponerse de pie, forma cortés"
      ],
      [
        "立たない",
        "たたない",
        "No ponerse de pie"
      ],
      [
        "立てる",
        "たてる",
        "Levantar algo; ponerlo de pie"
      ],
      [
        "国立",
        "こくりつ",
        "Nacional; estatal"
      ],
      [
        "私立",
        "しりつ",
        "Privado"
      ],
      [
        "座る",
        "すわる",
        "Sentarse (contraste)"
      ]
    ]
  },
  "待": {
    "parts": [
      [
        "彳",
        "Pasos; caminar"
      ],
      [
        "寺",
        "Templo budista"
      ]
    ],
    "primary": "ま（つ）",
    "other": [
      [
        "たい",
        "期待 (きたい), expectativa; 招待 (しょうたい), invitación."
      ]
    ],
    "on": "たい",
    "kun": "ま（つ）",
    "usage": "待つ significa esperar a alguien o algo: 友だちを待つ, esperar a un amigo. Es del grupo I: 待ちます (まちます), 待たない (またない), 待って (まって), 待った (まった). La expresión ちょっと待ってください es muy útil: espere un momento, por favor. No confundas 待 (esperar) con 持 (sostener), que cambia 彳 por 扌.",
    "meaningMemo": "Imagina que vas caminando hacia un templo y te detienes en la entrada para esperar a una amistad. Los pasos 彳 se quedan junto al templo 寺. Ambos componentes ya aparecieron en las lecciones anteriores.",
    "readingMemo": "Imagina que dices «MAñana te espero» bajo un pino japonés (まつ, homófono de 待つ). Recuerda las dos moras ま・つ y la escena de la espera. Para たい, practica 招待.",
    "hint": "Recuerda el comienzo de mañana y la terminación del verbo que comparte con ponerse de pie.",
    "examples": [
      [
        "待つ",
        "まつ",
        "Esperar"
      ],
      [
        "待ちます",
        "まちます",
        "Esperar, forma cortés"
      ],
      [
        "待たない",
        "またない",
        "No esperar"
      ],
      [
        "待ち合わせ",
        "まちあわせ",
        "Cita; encuentro acordado"
      ],
      [
        "待合室",
        "まちあいしつ",
        "Sala de espera"
      ],
      [
        "期待",
        "きたい",
        "Expectativa"
      ],
      [
        "招待",
        "しょうたい",
        "Invitación"
      ]
    ]
  },
  "周": {
    "parts": [
      [
        "冂",
        "Marco exterior abierto por abajo"
      ],
      [
        "土",
        "Forma interior semejante a tierra"
      ],
      [
        "口",
        "Boca; figura rectangular inferior"
      ]
    ],
    "primary": "まわ（り）・しゅう",
    "other": [
      [
        "しゅう",
        "一周 (いっしゅう), una vuelta; 周囲 (しゅうい), alrededores; 周辺 (しゅうへん), zona circundante"
      ]
    ],
    "on": "しゅう（す, poco frecuente）",
    "kun": "まわ（り）・めぐ（る）・あまね（く）",
    "usage": "周り (まわり) es alrededor o el entorno. しゅう aparece en palabras de circunferencia o recorrido: 一周, 周囲, 周辺. 回り también puede escribirse まわり, especialmente en contextos de giro o movimiento. 周 es el componente fonético de 週; ambos comparten しゅう, pero 周 no significa semana en el japonés cotidiano.",
    "meaningMemo": "Imagina un recorrido que pasa alrededor de un terreno con una pequeña plaza. El marco rodea las piezas interiores y recuerda una vuelta completa. Esta es una asociación gráfica, no una etimología.",
    "readingMemo": "Relaciona 周り con 回る (まわる), dar vueltas: comparten la base sonora まわ. Para el sustantivo alrededor añade り. La lectura しゅう se aprende con 一周 y se reutiliza en 週.",
    "hint": "Recuerda el verbo de dar vueltas y cambia su terminación por la del sustantivo alrededor.",
    "examples": [
      [
        "周り",
        "まわり",
        "Alrededor; alrededores"
      ],
      [
        "家の周り",
        "いえのまわり",
        "Alrededor de la casa"
      ],
      [
        "周囲",
        "しゅうい",
        "Entorno; alrededores"
      ],
      [
        "周辺",
        "しゅうへん",
        "Zona cercana"
      ],
      [
        "円周",
        "えんしゅう",
        "Circunferencia"
      ],
      [
        "一周年",
        "いっしゅうねん",
        "Primer aniversario"
      ]
    ]
  },
  "週": {
    "parts": [
      [
        "辶",
        "Camino; movimiento, variante de 辵"
      ],
      [
        "周",
        "Vuelta; alrededor"
      ]
    ],
    "primary": "しゅう",
    "other": [
      [
        "しゅう",
        "Lectura en 先週, 今週, 来週 y 毎週"
      ],
      [
        "いっしゅうかん",
        "Lectura de 一週間, una semana de duración; no es una lectura de 週 aislado"
      ]
    ],
    "on": "しゅう",
    "kun": "めぐ（る）（no habitual en el sentido de semana）",
    "usage": "週 (しゅう) es semana. 先週 (せんしゅう) indica la semana pasada, 今週 (こんしゅう) esta semana y 来週 (らいしゅう) la próxima. 毎週 es cada semana. 一週間 (いっしゅうかん) expresa duración de una semana, con っ pequeña; 週末 (しゅうまつ) es fin de semana. 週に三回 significa tres veces por semana. Diferencia 周 (una vuelta) de 週 (semana).",
    "meaningMemo": "Imagina que recorres un camino alrededor de un calendario hasta completar los siete días. 周 es una vuelta y 辶 sugiere desplazamiento. Una vuelta completa del calendario es una semana.",
    "readingMemo": "No necesitas inventar otro sonido: 周 y 週 comparten しゅう. Asocia ambos al recorrido semanal y recuerda que しゅ se escribe con ゅ pequeña, seguida de う larga.",
    "hint": "Recuerda la lectura china de 周 y la vocal larga; es el mismo sonido en los dos caracteres.",
    "examples": [
      [
        "週",
        "しゅう",
        "Semana"
      ],
      [
        "先週",
        "せんしゅう",
        "Semana pasada"
      ],
      [
        "今週",
        "こんしゅう",
        "Esta semana"
      ],
      [
        "来週",
        "らいしゅう",
        "Próxima semana"
      ],
      [
        "毎週",
        "まいしゅう",
        "Cada semana"
      ],
      [
        "二週間",
        "にしゅうかん",
        "Dos semanas de duración"
      ],
      [
        "週末",
        "しゅうまつ",
        "Fin de semana"
      ],
      [
        "週に三回",
        "しゅうにさんかい",
        "Tres veces por semana"
      ],
      [
        "何週間",
        "なんしゅうかん",
        "Cuántas semanas"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "耳": {
    "n": 128,
    "strokes": 6,
    "name": "みみ・みみへん",
    "roman": "mimi / mimihen",
    "meaning": "Oreja · audición",
    "description": "Forma estilizada de la oreja. Se relaciona frecuentemente con el oído y escuchar. Cuando aparece a la izquierda se llama みみへん; también puede aparecer en el interior, como en 聞.",
    "examples": [
      [
        "耳",
        "oreja"
      ],
      [
        "聞",
        "escuchar"
      ],
      [
        "聴",
        "escuchar atentamente"
      ],
      [
        "聖",
        "sagrado"
      ],
      [
        "聾",
        "sordera"
      ]
    ]
  },
  "言": {
    "n": 149,
    "strokes": 7,
    "name": "ことば・げん・ごんべん",
    "roman": "kotoba / gen / gonben",
    "meaning": "Palabra · decir",
    "description": "Representa el habla o las palabras. A la izquierda se llama ごんべん. Es una familia frecuente en caracteres de comunicación, aunque el significado concreto depende de cada carácter.",
    "examples": [
      [
        "言",
        "decir"
      ],
      [
        "話",
        "hablar"
      ],
      [
        "語",
        "lengua; hablar"
      ],
      [
        "読",
        "leer"
      ],
      [
        "記",
        "registrar"
      ],
      [
        "説",
        "explicar"
      ]
    ]
  },
  "立": {
    "n": 117,
    "strokes": 5,
    "name": "たつ・たつへん",
    "roman": "tatsu / tatsuhen",
    "meaning": "Estar de pie · erguirse",
    "description": "Figura estilizada de una persona apoyada en el suelo. Como componente izquierdo se llama たつへん. No todos los caracteres de esta familia significan levantarse.",
    "examples": [
      [
        "立",
        "ponerse de pie"
      ],
      [
        "端",
        "extremo"
      ],
      [
        "童",
        "niño"
      ],
      [
        "競",
        "competir"
      ],
      [
        "竜",
        "dragón"
      ]
    ]
  },
  "辵": {
    "n": 162,
    "strokes": 7,
    "name": "ちゃく・しんにょう・しんにゅう",
    "roman": "chaku / shinnyou / shinnyuu",
    "meaning": "Camino · desplazamiento",
    "description": "El radical clásico 辵 tiene siete trazos. Su variante moderna 辶 rodea la parte inferior e izquierda de otros caracteres; en 週 se escribe en tres trazos. Se asocia con recorridos, movimiento o paso del tiempo.",
    "examples": [
      [
        "週",
        "semana"
      ],
      [
        "道",
        "camino"
      ],
      [
        "近",
        "cerca"
      ],
      [
        "遠",
        "lejos"
      ],
      [
        "進",
        "avanzar"
      ],
      [
        "通",
        "pasar; circular"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "耳": {
    "rad": "耳",
    "loc": "Todo el carácter es su propio radical. En 聞 aparece dentro de 門; sigue siendo el radical de clasificación.",
    "source": "https://www.kanjipedia.jp/kanji/0002848100",
    "components": [
      [
        "耳",
        "Silueta estilizada de una oreja",
        "Radical de diccionario de 耳."
      ]
    ]
  },
  "聞": {
    "rad": "耳",
    "loc": "耳 es el radical situado en el interior. Aunque 門 es el marco visible y otro radical, 聞 se clasifica bajo 耳.",
    "source": "https://www.kanjipedia.jp/kanji/0006190200",
    "components": [
      [
        "門",
        "Portón; componente exterior",
        "Radical n.º 169 en otros caracteres; aquí es un componente."
      ],
      [
        "耳",
        "Oreja; oído",
        "Radical de diccionario de 聞."
      ]
    ]
  },
  "言": {
    "rad": "言",
    "loc": "Todo el carácter es el radical. A la izquierda de otros caracteres, como 話, recibe el nombre ごんべん.",
    "source": "https://www.kanjipedia.jp/kanji/0001990500",
    "components": [
      [
        "口",
        "Boca en la parte inferior",
        "Componente visual de 言"
      ],
      [
        "",
        "Trazos superiores que recuerdan palabras saliendo de la boca",
        "Componente visual de 言"
      ]
    ]
  },
  "話": {
    "rad": "言",
    "loc": "言, el componente izquierdo de siete trazos, es el radical de diccionario. 舌 es un radical distinto en otros caracteres.",
    "source": "https://www.kanjipedia.jp/kanji/0007407700",
    "components": [
      [
        "言",
        "Palabra; decir",
        "Radical de diccionario de 話."
      ],
      [
        "舌",
        "Lengua",
        "Radical n.º 135 en otros caracteres; aquí es un componente."
      ]
    ]
  },
  "立": {
    "rad": "立",
    "loc": "Todo el carácter es su propio radical. En otros kanji, como 端 o 竜, se usa como componente o criterio de clasificación.",
    "source": "https://www.kanjipedia.jp/kanji/0007104000",
    "components": [
      [
        "立",
        "Persona de pie sobre el suelo, forma estilizada",
        "Radical de diccionario de 立."
      ]
    ]
  },
  "待": {
    "rad": "彳",
    "loc": "El radical 彳, de tres trazos, está a la izquierda. 寺 es el componente derecho; no es el radical de clasificación ni se lee じ en 待つ.",
    "source": "https://www.kanjipedia.jp/kanji/0004439400",
    "components": [
      [
        "彳",
        "Pasos; caminar",
        "Radical de diccionario de 待."
      ],
      [
        "寺",
        "Templo budista",
        "Componente visual de 待"
      ]
    ]
  },
  "周": {
    "rad": "口",
    "loc": "El radical de diccionario es 口, en la parte inferior interna, aunque visualmente destaque el marco 冂. No se clasifica bajo 冂 ni 囗.",
    "source": "https://www.kanjipedia.jp/kanji/0003102000",
    "components": [
      [
        "冂",
        "Marco exterior abierto por abajo",
        "Radical n.º 13 en otros caracteres; aquí es un componente."
      ],
      [
        "土",
        "Forma interior semejante a tierra",
        "Componente visual de 周"
      ],
      [
        "口",
        "Boca; figura rectangular inferior",
        "Radical de diccionario de 周."
      ]
    ]
  },
  "週": {
    "rad": "辵",
    "loc": "El radical clásico n.º 162 es 辵 (siete trazos). Aquí aparece en su variante 辶 (しんにょう), de tres trazos en 週. 周 aporta la pista de sonido しゅう y la idea de un ciclo.",
    "source": "https://www.kanjipedia.jp/kanji/0003129900",
    "components": [
      [
        "辶",
        "Camino; movimiento, variante de 辵",
        "Radical de diccionario de 週 (variante gráfica)."
      ],
      [
        "周",
        "Vuelta; alrededor",
        "Componente fonético; comparte la lectura しゅう."
      ]
    ]
  }
});
/* Lección 11: lecturas y radicales contrastados con Kanjipedia (enlaces individuales); trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. Mnemotecnias y oraciones originales en español. */
Object.assign(KANJIVG_STROKES,{"大":{"paths":["M19.38,48.25c1.49,0.51,5.03,0.89,7.6,0.49C41.12,46.5,63,43,77.19,42.44c2.7-0.11,4.87-0.06,7.31,0.33","M49.5,18c0.88,2.12,1.03,4.16,0.99,6.32C50,57,37.75,81.12,18,91.75","M49.5,46c9,10.5,28.5,36.25,37.49,43.28c3.06,2.39,5.62,3.75,7.01,3.97"],"sha":"e5eb5cd9e54d08d2f07f7dae4aeb19f463fcc2ee","source":"kanji/05927.svg"},"小":{"paths":["M54.71,18.37c1.4,1.4,2.26,3.13,2.26,5.77c0,14.56-0.26,54.91-0.26,59.87c0,11.25-7.21,1.5-8.71,0.25","M31.95,47.68c0.17,0.82,0.1,1.72-0.34,2.9C29.5,56.38,24.38,66.25,16.75,73","M80.96,47.12C86.62,52,95.25,64.62,97,72"],"sha":"d8fc75686c8084674f103472eb2592114e0a4770","source":"kanji/05c0f.svg"},"高":{"paths":["M52.47,11.75c1.08,1.08,1.48,2.25,1.48,4.22c0,1.53-0.12,4.28-0.12,5.45","M22.9,25.7c2.68,0.3,4.96,0.26,7.47-0.04c14.76-1.78,35.83-4.16,49.3-5.17c2.89-0.22,4.99-0.12,6.81,0.33","M36.25,34.75c1,0.63,1.5,1.5,1.78,2.89c0.72,3.59,1.36,7.37,2.05,11.85c0.2,1.3,0.17,1.82,0.44,3.01","M39.05,36.33c9.95-1.71,23.99-3.65,29.61-4.1c2.96-0.23,3.83,1.02,3.14,3.31c-0.88,2.93-2.17,7.01-3.32,10.2","M41.28,49.94c6.57-0.42,16.36-1.87,25.72-2.71c1.3-0.12,2.59-0.22,3.85-0.31","M21,60.25c1.31,1.31,1.9,2.76,2.21,5c0.79,5.62,2.21,18.19,3.16,26.99c0.15,1.39,0.28,2.67,0.38,3.76","M24.06,64c16.08-1.51,58.63-6.55,60.19-6.75c3.75-0.5,6,1.5,5.25,6.25c-1.49,9.45-2.62,19.62-5.25,28.25c-2.05,6.75-5.38,2.5-7.8,0","M41.5,71.68c0.66,0.66,1.16,1.63,1.31,2.47c0.89,2.82,1.58,7.24,2.39,11.81c0.21,1.16,0.4,1.78,0.56,2.79","M44.02,73.08c6.79-1.36,17.1-2.86,20.92-3.35c1.81-0.23,3.31,1.02,3.13,2.5c-0.35,2.92-1.96,8.31-3.12,11.75","M46.44,87.05c4.61-0.4,11.01-1.31,17.32-1.94c0.88-0.09,1.77-0.17,2.65-0.26"],"sha":"eea426a4c782feabb2b6510383c232347c49b372","source":"kanji/09ad8.svg"},"安":{"paths":["M53.06,13.73c0.92,0.92,1.63,2.6,1.6,3.75c-0.09,3.62-0.09,7.03-0.09,10.33","M26.67,28.85c0,3.6-3.32,13.5-4.83,15.9","M27.53,30.96c12.72-1.58,40.97-4.21,54.14-4.86c9.82-0.48,1.45,6.65-2.17,9.9","M49.87,36.87c0.51,1.45,0.52,3.55,0,5.32c-2.74,9.22-7.03,20.09-13.85,30.42c-1.43,2.17-0.76,2.95,1.26,3.14c8.23,0.75,21.61,4.5,33.74,11.77c4.36,2.61,8.24,5.98,10.24,9.48","M70,50c0.38,1.48,0.22,3.46-0.26,5.13c-3.88,13.52-17.45,34.6-43.24,42.49","M15.13,60.22c2.85,0.74,6.22,0.42,9.12,0.2c11.33-0.85,40.73-4.55,64.72-4.64c2.27-0.01,6.19,0.33,8.03,0.96"],"sha":"25a88029c8ca1fd1eb47608d0e8f34f0eca563ba","source":"kanji/05b89.svg"},"新":{"paths":["M33.72,12.76c0.88,0.88,1.53,2.49,1.53,4.35c0,2.63,0.01,1.9,0.02,9.04","M18.32,28.69c1.19,0.11,2.61,0.17,3.79,0.03c7.4-0.84,18.02-2.59,25.62-3.22c1.98-0.16,3.19-0.03,4.18,0.02","M23.62,34.38c3.39,4.82,4.03,8.08,4.34,11.36","M45.59,29.5c0.62,1.09,0.38,2.59-0.08,3.75c-1.65,4.12-4.74,10.59-5.88,12.61","M14.17,50.95c1.78,0.27,3.57,0.27,5.34,0.05c7.96-1.02,21.06-2.74,29.12-3.36c1.96-0.15,3.91-0.03,5.87,0.11","M16.76,63.42c0.83,0.22,3.05,0.44,5.23,0.18c8.88-1.09,17.01-2.34,26.08-3.01c2.2-0.16,2.76-0.23,4.13,0","M34.38,51c1.12,1.12,1.5,2.75,1.5,4.22c0,1.31-0.15,24.25-0.25,34.78c-0.02,2.8-0.05,4.69-0.06,5","M34.25,62.84c0,1.41-0.35,2.47-0.87,3.37c-4.25,7.45-12.94,17.12-19.63,21.04","M39.25,68.5c4.71,2.98,7.9,5.97,9.49,8.43","M82.74,17.44c-0.12,0.93-0.46,2.3-1.27,3.21C76.25,26.5,70.5,30.62,61.69,35.7","M59.2,35.14c0.83,0.83,1.53,2.28,1.53,3.96c0,29.15-2.36,38.52-8.98,48.4","M62.89,47.36c1.98-0.11,3.36-0.31,4.54-0.48c7.82-1.13,18.82-2.38,26.29-3.3c1.18-0.15,3.25-0.17,3.99,0","M80.32,48.54c0.95,0.95,1.59,2.21,1.59,3.8c0,0.93,0.24,27.72,0.16,40.16c-0.02,2.33-0.04,4.17-0.06,5.25"],"sha":"3d911a1a516584435960b48ca27d92b44b5616ba","source":"kanji/065b0.svg"},"古":{"paths":["M11.25,43.25c2.75,0.62,5.54,0.83,9.53,0.5c23.85-2,49.47-4.12,67.35-4.75c4.02-0.14,6.87,0,9.12,0.5","M52.41,12.5c1.42,1.42,2.13,3.25,2.13,5.06c0,17.05-0.14,39.31-0.14,48.94","M31,67.77c1.12,1.12,2,2.73,2.24,4.48c0.61,4.43,1.87,12.12,3.22,20.93c0.2,1.31,0.39,2.59,0.57,3.83","M33.77,69.3c11.97-1.17,36.4-3.39,42.99-3.81c3.74-0.24,5.11,1.39,4.26,4.71c-1.18,4.63-3.81,13.6-5.23,20.06","M37.88,94.42c7.81-0.36,23.99-1.88,35.14-2.65c1.87-0.13,3.61-0.24,5.18-0.32"],"sha":"121e5a4f7bee31c1e340298774d936d85d2c9c84","source":"kanji/053e4.svg"},"元":{"paths":["M28.59,21.36c1.78,0.33,5.04,0.48,6.82,0.33c10.84-0.94,21.52-2.57,32.08-3.03c2.96-0.13,4.75,0.16,6.23,0.32","M16.13,44.06c2.16,0.47,5.88,0.62,8.04,0.47c18.08-1.27,36.71-3.9,56.39-4.5c3.6-0.11,5.77,0.22,7.57,0.46","M41.29,46.69c0.59,1.18,0.74,2.97,0.36,4.44c-2.9,11.36-8.78,27.99-25.4,41.36","M56.7,44.12c1.53,1.53,2,3.11,2,5.66c0,9.59,0.01,19.49,0.01,27.97c0,14.38,1.03,15.62,18.28,15.62c14.88,0,16.14-1.12,16.14-12.69"],"sha":"b7e9a166e1e0b3a5a8eecc54472dc2313e4f8aac","source":"kanji/05143.svg"},"気":{"paths":["M37.75,9.25c0.25,1.62-0.25,2.75-1,4.25C35.63,15.74,28,25.25,24,29","M36.5,21.25c1.33-0.03,3.29-0.05,4.8-0.32c9.2-1.68,18.17-3.46,26.98-5.27c1.63-0.33,3.71-0.64,5.21-0.91","M31.25,32.75c1.5,0.38,3.3,0.26,4.96,0.08c7.67-0.83,19.54-2.58,29.14-4.39c1.94-0.37,3.64-0.41,4.91-0.45","M18.5,47c1.88,0.75,4,0.88,6.25,0.5c15.08-2.51,35-5.62,48.25-8c4.73-0.85,5.6,0.47,4.5,6.25c-4,21,0.71,40.32,11.5,50c7.25,6.5,6.5,0.75,6-5.25","M57,51.75c0.12,1.62-0.17,3.03-1,4.75C49.5,70,40.25,82.75,25.75,93.25","M30,63.75C41.5,68,54.5,78,62.25,90.5"],"sha":"7331bd2731c2c62886486c1e1a7da6622fb9379f","source":"kanji/06c17.svg"}});
Object.assign(KANJI_DETAILS,{
  "大": {
    "parts": [
      [
        "大",
        "Persona con brazos y piernas extendidos"
      ]
    ],
    "primary": "おお（きい）",
    "on": "だい・たい",
    "kun": "おお・おお（きい）・おお（いに）",
    "other": [
      [
        "だい",
        "大学 (だいがく), universidad; 大好き (だいすき), gustar mucho"
      ],
      [
        "たい",
        "大切 (たいせつ), importante; 大変 (たいへん), difícil o muy"
      ],
      [
        "おお",
        "大雨 (おおあめ), lluvia intensa"
      ],
      [
        "おとな",
        "大人 (おとな), adulto: lectura de palabra completa"
      ]
    ],
    "usage": "大きい significa grande y es un adjetivo en い: 大きくない (おおきくない), no grande; 大きかった (おおきかった), era grande; 大きくなかった (おおきくなかった), no era grande. 大きな también modifica sustantivos directamente: 大きな家. No se usa como predicado. だい y たい aparecen en compuestos; 大人 se aprende como palabra completa. No confundas 大 con 犬, que añade un punto.",
    "meaningMemo": "Abre los brazos y las piernas todo lo posible para mostrar algo grande. Esa silueta es 大. Contrástala con los tres trazos compactos de 小.",
    "readingMemo": "Imagina que exclamas «¡OOOh!» al ver algo enorme y que luego pronuncias KI-I. Recuerda las cuatro moras お・お・き・い, con dos o y una i final después de き. Es una asociación sonora original.",
    "hint": "Recuerda la exclamación de sorpresa ante algo enorme y las vocales largas del adjetivo.",
    "examples": [
      [
        "大きい",
        "おおきい",
        "Grande"
      ],
      [
        "大きくない",
        "おおきくない",
        "No es grande"
      ],
      [
        "大きかった",
        "おおきかった",
        "Era grande"
      ],
      [
        "大きな家",
        "おおきないえ",
        "Una casa grande"
      ],
      [
        "大学生",
        "だいがくせい",
        "Estudiante universitario"
      ],
      [
        "大人",
        "おとな",
        "Adulto"
      ],
      [
        "大好き",
        "だいすき",
        "Gustar mucho"
      ],
      [
        "大切",
        "たいせつ",
        "Importante; valioso"
      ],
      [
        "大丈夫",
        "だいじょうぶ",
        "Estar bien; no hay problema"
      ]
    ]
  },
  "小": {
    "parts": [
      [
        "小",
        "Tres pequeños trazos separados"
      ]
    ],
    "primary": "ちい（さい）",
    "on": "しょう",
    "kun": "ちい（さい）・こ・お",
    "other": [
      [
        "しょう",
        "小学校 (しょうがっこう), primaria; 小学生 (しょうがくせい), alumno de primaria"
      ],
      [
        "こ",
        "小犬 (こいぬ), cachorro; 小雨 (こさめ), llovizna"
      ],
      [
        "お",
        "小川 (おがわ), arroyo; también apellido"
      ]
    ],
    "usage": "小さい es pequeño. Se conjuga como adjetivo en い: 小さくない, 小さかった, 小さくなかった. 小さな modifica un sustantivo directamente: 小さな犬. しょう aparece en compuestos como 小学校, y こ u お funcionan como prefijos en otras palabras. No confundir 小 con 少 (poco), que tiene un trazo adicional.",
    "meaningMemo": "Imagina tres gotas diminutas sobre una mesa: los tres trazos separados recuerdan algo pequeño. Contrástalo con la silueta abierta de 大.",
    "readingMemo": "Usa «CHIquita» como pista para ちい y una imagen de algo tan pequeño que apenas se ve. Completa con さい. Practica ち・い・さ・い como cuatro moras, no ちさい.",
    "hint": "Recuerda la palabra chiquita y la primera vocal larga del adjetivo.",
    "examples": [
      [
        "小さい",
        "ちいさい",
        "Pequeño"
      ],
      [
        "小さくない",
        "ちいさくない",
        "No es pequeño"
      ],
      [
        "小さかった",
        "ちいさかった",
        "Era pequeño"
      ],
      [
        "小さな犬",
        "ちいさないぬ",
        "Un perro pequeño"
      ],
      [
        "小学生",
        "しょうがくせい",
        "Alumno de primaria"
      ],
      [
        "小雨",
        "こさめ",
        "Llovizna"
      ],
      [
        "小川",
        "おがわ",
        "Arroyo"
      ],
      [
        "小説",
        "しょうせつ",
        "Novela"
      ]
    ]
  },
  "高": {
    "parts": [
      [
        "亠",
        "Forma superior que recuerda un tejado"
      ],
      [
        "口",
        "Abertura rectangular superior"
      ],
      [
        "冂",
        "Marco de la parte inferior"
      ],
      [
        "口",
        "Abertura dentro del marco"
      ]
    ],
    "primary": "たか（い）",
    "on": "こう",
    "kun": "たか（い）・たか・たか（まる）・たか（める）",
    "other": [
      [
        "こう",
        "高校 (こうこう), bachillerato; 高校生 (こうこうせい), estudiante de bachillerato"
      ],
      [
        "たか（まる）・たか（める）",
        "高まる, elevarse o intensificarse; 高める, elevar o intensificar algo"
      ]
    ],
    "usage": "高い significa alto para alturas, niveles y cantidades, y caro para precios. 背が高い (せがたかい) significa ser alto de estatura. 値段が高い (ねだんがたかい) significa que el precio es alto. En el primer sentido su opuesto es 低い (ひくい), bajo; en precios, 安い (やすい), barato. Se conjuga 高くない (たかくない), 高かった (たかかった), 高くなかった (たかくなかった).",
    "meaningMemo": "Visualiza una torre alta con dos ventanas, una encima de otra. Si ves una etiqueta de precio en la torre, también está muy alto: así recuerdas tanto altura como precio elevado.",
    "readingMemo": "Piensa en una TArjeta de precio CAro colocada muy alto. TA-CA te aproxima a たか; añade い. Recuerda que こう se repite en 高校.",
    "hint": "Recuerda la tarjeta de precio elevado y las sílabas iniciales de las dos palabras.",
    "examples": [
      [
        "高い",
        "たかい",
        "Alto; caro"
      ],
      [
        "背が高い",
        "せがたかい",
        "Ser alto de estatura"
      ],
      [
        "値段が高い",
        "ねだんがたかい",
        "Tener un precio alto"
      ],
      [
        "高くない",
        "たかくない",
        "No es alto o caro"
      ],
      [
        "高かった",
        "たかかった",
        "Era alto o caro"
      ],
      [
        "高校生",
        "こうこうせい",
        "Estudiante de bachillerato"
      ],
      [
        "最高",
        "さいこう",
        "Lo mejor; máximo"
      ],
      [
        "高温",
        "こうおん",
        "Temperatura elevada"
      ]
    ]
  },
  "安": {
    "parts": [
      [
        "宀",
        "Techo; casa"
      ],
      [
        "女",
        "Mujer"
      ]
    ],
    "primary": "やす（い）",
    "on": "あん",
    "kun": "やす（い）",
    "other": [
      [
        "あん",
        "安心 (あんしん), tranquilidad; 安全 (あんぜん), seguridad; 不安 (ふあん), inquietud"
      ]
    ],
    "usage": "安い significa barato cuando hablamos de precios. Su opuesto es 高い, caro. 安 también expresa calma o seguridad en compuestos: 安心, 安全. No uses 安い como sustituto habitual de 安全な para decir que un lugar es seguro. Se conjuga 安くない (やすくない), 安かった (やすかった), 安くなかった (やすくなかった).",
    "meaningMemo": "Imagina a una mujer bajo un techo, descansando tranquila después de conseguir una compra barata. El techo y 女 te permiten reconstruir 安. Es una historia visual, no una regla sobre el papel de las mujeres.",
    "readingMemo": "Imagina que ves una oferta y dices «¡YA SUbe mi ánimo!». YA-SU recuerda やす; añade い. Para あん, relaciona el sonido con 安心 y 安全.",
    "hint": "Recuerda la exclamación al encontrar una oferta y las primeras sílabas de la frase.",
    "examples": [
      [
        "安い",
        "やすい",
        "Barato"
      ],
      [
        "安くない",
        "やすくない",
        "No es barato"
      ],
      [
        "安かった",
        "やすかった",
        "Era barato"
      ],
      [
        "安くなかった",
        "やすくなかった",
        "No era barato"
      ],
      [
        "安全",
        "あんぜん",
        "Seguridad; seguro"
      ],
      [
        "安心する",
        "あんしんする",
        "Sentirse tranquilo"
      ],
      [
        "不安",
        "ふあん",
        "Inquietud"
      ],
      [
        "安売り",
        "やすうり",
        "Venta a precio reducido"
      ]
    ]
  },
  "新": {
    "parts": [
      [
        "立",
        "Forma superior izquierda parecida a 立"
      ],
      [
        "木",
        "Árbol en la parte inferior izquierda"
      ],
      [
        "斤",
        "Hacha; herramienta de corte"
      ]
    ],
    "primary": "あたら（しい）",
    "on": "しん",
    "kun": "あたら（しい）・あら（た）・にい",
    "other": [
      [
        "しん",
        "新聞 (しんぶん), periódico; 新年 (しんねん), año nuevo; 新幹線 (しんかんせん), tren bala"
      ],
      [
        "あら（た）",
        "新たな (あらたな), nuevo o renovado"
      ],
      [
        "にい",
        "新潟 (にいがた), Niigata; prefijo en algunos nombres"
      ]
    ],
    "usage": "新しい significa nuevo para objetos, ideas o situaciones. Su opuesto es 古い, viejo o antiguo. Se conjuga 新しくない (あたらしくない), 新しかった (あたらしかった), 新しくなかった (あたらしくなかった). しん aparece en compuestos; 新しい y 新聞 no comparten la misma lectura de 新. En 新たな se utiliza あらた.",
    "meaningMemo": "Imagina un árbol recién cortado con un hacha: la madera es nueva. Reconstruye la izquierda como 立 sobre 木 y coloca el hacha a la derecha. Esta asociación aprovecha componentes conocidos; no identifica la izquierda como dos radicales independientes.",
    "readingMemo": "Imagina que estrenas una prenda y la ATAs con una cinta; el sonido A-TA te recuerda el comienzo de あたらしい. Practica la secuencia あ・た・ら・し・い junto a una imagen de algo nuevo, no como sílabas aisladas. しん se refuerza con 新聞, que ya estudiaste.",
    "hint": "Recuerda el paquete de estreno y las cinco moras del adjetivo.",
    "examples": [
      [
        "新しい",
        "あたらしい",
        "Nuevo"
      ],
      [
        "新しくない",
        "あたらしくない",
        "No es nuevo"
      ],
      [
        "新しかった",
        "あたらしかった",
        "Era nuevo"
      ],
      [
        "新年",
        "しんねん",
        "Año nuevo"
      ],
      [
        "新幹線",
        "しんかんせん",
        "Tren bala"
      ],
      [
        "新たな",
        "あらたな",
        "Nuevo; renovado"
      ],
      [
        "新しい本",
        "あたらしいほん",
        "Un libro nuevo"
      ]
    ]
  },
  "古": {
    "parts": [
      [
        "十",
        "Diez"
      ],
      [
        "口",
        "Boca"
      ]
    ],
    "primary": "ふる（い）",
    "on": "こ",
    "kun": "ふる（い）・ふる（す）",
    "other": [
      [
        "こ",
        "中古 (ちゅうこ), de segunda mano; 古代 (こだい), antigüedad"
      ],
      [
        "ふる（す）",
        "古す (ふるす), desgastar o hacer que algo se vuelva viejo por el uso"
      ],
      [
        "いにしえ",
        "Antigüedad; lectura literaria, menos prioritaria"
      ]
    ],
    "usage": "古い significa antiguo o viejo para objetos, edificios, ideas y costumbres. Para hablar de una persona mayor, usa 年を取った人 o 年配の人, no 古い人 como traducción directa de anciano. Su opuesto es 新しい. Se conjuga 古くない (ふるくない), 古かった (ふるかった), 古くなかった (ふるくなかった). こ aparece en 中古 y 古代.",
    "meaningMemo": "Imagina diez generaciones contando la misma historia de boca en boca. Una historia transmitida durante tanto tiempo se vuelve antigua. Usa 十 y 口 para reconstruir 古.",
    "readingMemo": "Imagina un libro viejo cubierto de polvo que alguien sopla: «FU». El sonido continúa con RU y la terminación い. Practica ふ・る・い al mirar un objeto antiguo.",
    "hint": "Recuerda el soplido para quitar polvo del libro y las tres moras del adjetivo.",
    "examples": [
      [
        "古い",
        "ふるい",
        "Viejo; antiguo"
      ],
      [
        "古くない",
        "ふるくない",
        "No es antiguo"
      ],
      [
        "古かった",
        "ふるかった",
        "Era antiguo"
      ],
      [
        "古い本",
        "ふるいほん",
        "Un libro viejo"
      ],
      [
        "古本",
        "ふるほん",
        "Libro usado"
      ],
      [
        "古代",
        "こだい",
        "Antigüedad"
      ],
      [
        "考古学",
        "こうこがく",
        "Arqueología (vocabulario adicional)"
      ]
    ]
  },
  "元": {
    "parts": [
      [
        "二",
        "Dos horizontales superiores"
      ],
      [
        "儿",
        "Piernas; figura humana inferior"
      ]
    ],
    "primary": "もと",
    "on": "げん・がん",
    "kun": "もと",
    "other": [
      [
        "げん",
        "元気 (げんき), estar bien; 元素 (げんそ), elemento"
      ],
      [
        "がん",
        "元日 (がんじつ), primer día del año; 元年 (がんねん), primer año de una era"
      ]
    ],
    "usage": "元 (もと) significa origen, base o estado anterior, como 元に戻る (もとにもどる), volver al estado original. げん aparece en 元気, palabra esencial para hablar de bienestar. がん se usa en 元日 y 元年. 本 (もと) también puede expresar origen o base; aprende las grafías en sus expresiones reales.",
    "meaningMemo": "Imagina una persona en la línea de partida de una carrera, con dos líneas encima que señalan el comienzo. Desde ese punto nace el recorrido. Compáralo con 先: ambos terminan en 儿.",
    "readingMemo": "Imagina el MOTOR de una máquina como el origen de su movimiento. Las dos primeras sílabas MO-TO te recuerdan もと. Para げん, aprende 元気 como una palabra completa.",
    "hint": "Recuerda la pieza que origina el movimiento de una máquina.",
    "examples": [
      [
        "元",
        "もと",
        "Origen; base"
      ],
      [
        "元に戻る",
        "もとにもどる",
        "Volver al estado original"
      ],
      [
        "元気な人",
        "げんきなひと",
        "Persona enérgica"
      ],
      [
        "元日",
        "がんじつ",
        "Primer día del año"
      ],
      [
        "元年",
        "がんねん",
        "Primer año de una era"
      ],
      [
        "元々",
        "もともと",
        "Originalmente"
      ],
      [
        "元気じゃない",
        "げんきじゃない",
        "No estar bien / no tener energía"
      ]
    ]
  },
  "気": {
    "parts": [
      [
        "气",
        "Vapor; aire, radical clásico"
      ],
      [
        "㐅",
        "Dos trazos cruzados en el interior"
      ]
    ],
    "primary": "き",
    "on": "き・け",
    "kun": "いき（lectura no habitual）",
    "other": [
      [
        "け",
        "気配 (けはい), indicio o presencia; 湿気 (しっけ), humedad"
      ],
      [
        "ぎ",
        "Variante sonora en algunas palabras, como 悪気 (わるぎ), mala intención"
      ]
    ],
    "usage": "気 (き) expresa ánimo, disposición, atención o fenómenos relacionados con aire y energía. En vez de asignarle una sola traducción, aprende 元気 (げんき), estar bien; 天気 (てんき), tiempo atmosférico; 電気 (でんき), electricidad; 病気 (びょうき), enfermedad. 気をつけて (きをつけて) significa ten cuidado. 元気 es un adjetivo en な cuando modifica sustantivos; 元気です, 元気じゃないです, 元気でした. No se conjuga como 高い.",
    "meaningMemo": "Imagina el vapor que sale de una taza y se curva alrededor de dos pequeñas corrientes cruzadas. El aire que no ves también te recuerda cómo te sientes. La forma antigua 氣 tenía 米 dentro; la grafía japonesa moderna simplifica ese interior.",
    "readingMemo": "Imagina una batería de energía KI que se recarga al respirar. Recuerda la mora き y úsala para enlazar 元気, 天気 y 電気. El sonido alternativo け se aprende con sus compuestos.",
    "hint": "Recuerda la lectura breve de una mora que comparten bienestar, tiempo atmosférico y electricidad.",
    "examples": [
      [
        "気",
        "き",
        "Ánimo; intención"
      ],
      [
        "元気",
        "げんき",
        "Estar bien; energía"
      ],
      [
        "電気",
        "でんき",
        "Electricidad; luz eléctrica"
      ],
      [
        "病気",
        "びょうき",
        "Enfermedad"
      ],
      [
        "気分",
        "きぶん",
        "Estado de ánimo; cómo se siente alguien"
      ],
      [
        "気をつけて",
        "きをつけて",
        "Ten cuidado"
      ],
      [
        "人気",
        "にんき",
        "Popularidad"
      ],
      [
        "空気",
        "くうき",
        "Aire; ambiente"
      ],
      [
        "気配",
        "けはい",
        "Indicio; presencia"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "大": {
    "n": 37,
    "strokes": 3,
    "name": "だい・おおがしら・だいかんむり",
    "roman": "dai / oogashira / daikanmuri",
    "meaning": "Grande",
    "description": "Figura de una persona que extiende brazos y piernas. En otros caracteres funciona como componente o índice; la familia no se limita a ideas de tamaño.",
    "examples": [
      [
        "大",
        "grande"
      ],
      [
        "天",
        "cielo"
      ],
      [
        "太",
        "grueso"
      ],
      [
        "夫",
        "esposo"
      ],
      [
        "央",
        "centro"
      ]
    ]
  },
  "小": {
    "n": 42,
    "strokes": 3,
    "name": "しょう・ちいさい",
    "roman": "shou / chiisai",
    "meaning": "Pequeño · poco",
    "description": "Tres marcas pequeñas que recuerdan gotas o partículas. No es el mismo carácter que 少, aunque pertenecen a la misma familia de clasificación.",
    "examples": [
      [
        "小",
        "pequeño"
      ],
      [
        "少",
        "poco"
      ],
      [
        "尖",
        "puntiagudo"
      ]
    ]
  },
  "高": {
    "n": 189,
    "strokes": 10,
    "name": "たかい",
    "roman": "takai",
    "meaning": "Alto",
    "description": "Silueta de una construcción elevada. Se usa como radical de un grupo reducido de caracteres; puede aparecer como componente sin ser el radical de clasificación.",
    "examples": [
      [
        "高",
        "alto; caro"
      ],
      [
        "髙",
        "variante de 高"
      ]
    ]
  },
  "宀": {
    "n": 40,
    "strokes": 3,
    "name": "うかんむり",
    "roman": "ukanmuri",
    "meaning": "Techo · casa",
    "description": "Cubierta que aparece sobre otros componentes. Se relaciona con casas, espacios interiores y edificios. No confundir con 冖, que tiene dos trazos.",
    "examples": [
      [
        "安",
        "barato; tranquilo"
      ],
      [
        "家",
        "casa"
      ],
      [
        "室",
        "habitación"
      ],
      [
        "字",
        "carácter"
      ],
      [
        "宿",
        "alojamiento"
      ]
    ]
  },
  "斤": {
    "n": 69,
    "strokes": 4,
    "name": "おの・おのづくり",
    "roman": "ono / onozukuri",
    "meaning": "Hacha · corte",
    "description": "Representación de una herramienta de corte. Se usa como índice de caracteres y puede tener distintas funciones gráficas y semánticas.",
    "examples": [
      [
        "斤",
        "hacha; unidad de peso"
      ],
      [
        "新",
        "nuevo"
      ],
      [
        "斧",
        "hacha"
      ],
      [
        "断",
        "cortar; interrumpir"
      ],
      [
        "斥",
        "rechazar"
      ]
    ]
  },
  "气": {
    "n": 84,
    "strokes": 4,
    "name": "きがまえ",
    "roman": "kigamae",
    "meaning": "Aire · vapor",
    "description": "Trazos que evocan una corriente de aire o vapor. En japonés moderno, 気 es el integrante más habitual de esta familia. La forma 氣 contiene 米 y conserva más trazos.",
    "examples": [
      [
        "气",
        "vapor (forma clásica)"
      ],
      [
        "気",
        "aire; ánimo"
      ],
      [
        "氣",
        "forma antigua de 気"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "大": {
    "rad": "大",
    "loc": "El carácter entero es su propio radical de tres trazos.",
    "source": "https://www.kanjipedia.jp/kanji/0004474400",
    "components": [
      [
        "大",
        "Persona con brazos y piernas extendidos",
        "Radical de diccionario de 大"
      ]
    ]
  },
  "小": {
    "rad": "小",
    "loc": "Todo el carácter es el radical. No se clasifica bajo 丨; 少 pertenece también a esta familia.",
    "source": "https://www.kanjipedia.jp/kanji/0003331300",
    "components": [
      [
        "小",
        "Tres pequeños trazos separados",
        "Radical de diccionario de 小"
      ]
    ]
  },
  "高": {
    "rad": "高",
    "loc": "Todo el carácter es el radical n.º 189. Las piezas que se parecen a 口, 冂 y 亠 sirven para reconocer su forma, pero no son el radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0002250300",
    "components": [
      [
        "亠",
        "Forma superior que recuerda un tejado",
        "Componente visual de 高"
      ],
      [
        "口",
        "Abertura rectangular superior",
        "Componente visual de 高"
      ],
      [
        "冂",
        "Marco de la parte inferior",
        "Componente visual de 高"
      ],
      [
        "口",
        "Abertura dentro del marco",
        "Componente visual de 高"
      ]
    ]
  },
  "安": {
    "rad": "宀",
    "loc": "宀 es el radical de clasificación, situado encima de 女. 女 es otro radical cuando clasifica otros caracteres.",
    "source": "https://www.kanjipedia.jp/kanji/0000097800",
    "components": [
      [
        "宀",
        "Techo; casa",
        "Radical de diccionario de 安"
      ],
      [
        "女",
        "Mujer",
        "Radical n.º 38 en otros caracteres; aquí es un componente."
      ]
    ]
  },
  "新": {
    "rad": "斤",
    "loc": "斤, el hacha de cuatro trazos situada a la derecha, es el radical de diccionario. La parte izquierda constituye una unidad gráfica y fonética; 立 y 木 son ayudas de reconocimiento.",
    "source": "https://www.kanjipedia.jp/kanji/0003650300",
    "components": [
      [
        "立",
        "Forma superior izquierda parecida a 立",
        "Referencia visual a 立; no es el radical de 新."
      ],
      [
        "木",
        "Árbol en la parte inferior izquierda",
        "Referencia visual a 木; no es el radical de 新."
      ],
      [
        "斤",
        "Hacha; herramienta de corte",
        "Radical de diccionario de 新"
      ]
    ]
  },
  "古": {
    "rad": "口",
    "loc": "El radical 口 se encuentra debajo de 十. 十 es el componente superior; no es el radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0002024400",
    "components": [
      [
        "十",
        "Diez",
        "Radical n.º 24 en otros caracteres; aquí es un componente."
      ],
      [
        "口",
        "Boca",
        "Radical de diccionario de 古"
      ]
    ]
  },
  "元": {
    "rad": "儿",
    "loc": "儿, las piernas inferiores, es el radical de clasificación; 二 es una referencia gráfica a las horizontales superiores.",
    "source": "https://www.kanjipedia.jp/kanji/0001982700",
    "components": [
      [
        "二",
        "Dos horizontales superiores",
        "Componente visual de 元"
      ],
      [
        "儿",
        "Piernas; figura humana inferior",
        "Radical de diccionario de 元"
      ]
    ]
  },
  "気": {
    "rad": "气",
    "loc": "El radical clásico 气, de cuatro trazos, forma la estructura superior y lateral. Los dos trazos interiores simplifican la forma antigua 氣; no constituyen el radical.",
    "source": "https://www.kanjipedia.jp/kanji/0001184900",
    "components": [
      [
        "气",
        "Vapor; aire, radical clásico",
        "Radical de diccionario de 気"
      ],
      [
        "㐅",
        "Dos trazos cruzados en el interior",
        "Componente visual de 気"
      ]
    ]
  }
});
/* Lección 12: referencias individuales de Kanjipedia; trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. Mnemotecnias y ejemplos originales en español, diferenciados de la etimología. */
Object.assign(KANJIVG_STROKES,{"多":{"paths":["M45.82,11.92c0.18,1.08-0.22,2.3-0.66,3.01C42.5,19.25,37,26.33,28.5,31.25","M48.24,16.65c1.38,0.22,3.15,0.08,4.79-0.12c5.59-0.66,9.72-1.28,14.9-2.3c3.15-0.62,4.07,1.15,3.01,3.46c-4.46,9.74-24.82,31.44-44.28,37.66","M40,28.25c2.67,1.56,7,6.5,7.75,9","M58.5,42.25c0.25,1.5-0.11,2.78-0.48,3.6C55.25,52,48.75,59.5,33.75,68.5","M60.42,48.62c1.58,0.13,3.01,0.09,4.6-0.09c5.86-0.66,9.23-1.16,13.48-2.03c3.13-0.64,4.62,1.62,3.48,4.09c-5,10.79-23.61,34.91-54.73,48.16","M48.25,63c2.93,1.73,7.67,7.22,8.5,10"],"sha":"71e9dbee1e425d601e653ba53e9534896999938b","source":"kanji/0591a.svg"},"少":{"paths":["M53.46,14c0.9,0.9,1.76,2.23,1.76,4.33c0,12.04-0.01,37.2-0.01,40.65c0,9.77-6.71,2.04-8.21,1.17","M36.65,29.04c0.12,1.26-0.02,2.17-0.58,3.32c-2.85,5.83-11.53,15.7-18.65,20.56","M77,30c7.23,2.73,16.13,9.04,19.25,14.5","M76.75,41c0.14,1.34,0.06,3.54-0.79,5.39C68.67,62.17,49.7,86.63,24,98"],"sha":"ab343e714b090249757a302fc167a5847145daa4","source":"kanji/05c11.svg"},"広":{"paths":["M55.1,15.28c1.12,1.12,1.58,2.47,1.58,4.14c0,2.46-0.07,5.21-0.07,9.28","M25.38,31.24c2.05,0.5,5.56,0.66,7.6,0.5c13.01-1,33.26-3.37,49.47-3.67c3.41-0.06,5.46,0.24,7.17,0.49","M27.64,32.32c0.48,1.18,0.54,2.27,0.41,4.09C27.25,47.62,24.12,71.5,12,87.25","M59.48,44.99c0.39,1.51,0.14,3.51-0.73,5.26c-6.05,12.1-14,25-22.17,38.22c-1.83,2.95-1.31,4.35,1.97,3.67c9.7-2.01,29.33-6.26,42.83-8.86","M72.56,69.34C77.75,74,85.25,85.5,88,93.75"],"sha":"4394f7883ab5214f9e961cc1e51b239a3677b942","source":"kanji/05e83.svg"},"早":{"paths":["M28,16c1.25,1.25,1.82,2.05,2.25,4c1,4.5,2.75,16.75,4.13,24.98c0.32,1.91,0.49,2.52,0.96,4.27","M30.51,17.25c0.94-0.05,42.78-4.51,46.27-4c1.72,0.25,3.37,2.22,2.71,4.75c-1.01,3.87-2.86,13.89-4.73,22.06c-0.42,1.86-0.89,3.07-1.51,5.44","M33.61,31.75c9.14-1,34.52-3.12,42.21-3.5","M36.01,46.5C47.88,45.5,67,44,73,44","M14.13,66.16c1.94,0.48,5.52,0.61,7.46,0.48c16.82-1.13,52.04-3.88,67.86-3.84c3.24,0.01,5.19,0.23,6.81,0.47","M53.23,47.75c1.13,1.13,1.47,2.88,1.47,4.49c0,0.91-0.01,26.62-0.09,39.51c-0.02,2.81-0.04,5.02-0.05,6.25"],"sha":"f1c9487ded518919c0fd964466a7017643f2d9c9","source":"kanji/065e9.svg"},"長":{"paths":["M34,14.75C35.25,16,36,18,36,19.5s0,33.5,0,35.75","M37.75,16c9.6-0.15,21.73-3.26,26.63-4.2c1.97-0.38,3.9-0.41,5.87,0.06","M37.25,29.5C48.12,28.25,57,27,64,25.72c1.96-0.36,3.76-0.25,5.25,0.06","M37.5,42.5c8.88-0.86,21.62-2.62,26.75-3.53c1.97-0.35,3.88-0.32,5.75,0","M10.88,58.23c3.14,0.86,6.44,0.68,9.62,0.29c19.73-2.35,44.86-6.1,65-7.61c2.97-0.22,5.7-0.08,8.63,0.4","M31.25,60.25c0.94,0.94,1.39,2.38,1.39,4c0,11.82-0.7,28.19-0.7,30.19s1.65,3.14,3.74,1.64c2.09-1.5,17.25-11.09,20.03-12.59","M76.52,55.25c0.23,1.25-0.33,2.45-1.05,3.41C73.5,61.25,69.62,65,64.62,68.75","M46.5,62.25c8.21,0,34.52,25.9,44.28,29.5C93.12,92.61,94.51,93,97,93.5"],"sha":"585b708e4034c1fc6e02f77e69f7a12ea6cabc5c","source":"kanji/09577.svg"},"明":{"paths":["M16.75,25.22c0.89,0.89,1.32,2.29,1.32,3.66c0,1.11,0.07,27.44,0,37.63c-0.02,2.32-0.02,3.78-0.02,3.91","M19.29,27.75c5.66-0.81,19.54-2.59,21.22-2.75c1.76-0.17,2.89,1.89,2.75,2.91c-0.23,1.7-0.45,27.34-0.52,36.6c-0.01,1.9-0.02,3.11-0.02,3.29","M19.16,46.97C23.5,46.5,37,45.12,41.77,44.76","M19,66.59c8.5-0.97,14.37-1.59,22.49-2.11","M57.55,16c0.95,1.25,1.09,2.48,1.11,3.5c1.09,49.25-4.41,64.75-17.41,75.75","M59.5,17.98c6.56-1.04,21.76-3.51,23.07-3.73c2.97-0.5,5.21,0.62,5.21,4.5c0,1.49,0.19,50.25,0.19,70.5c0,11.88-7.22,3.5-8.3,2.5","M59.77,39c7.85-1,19.73-2.25,26.95-2.75","M59.25,57.75c6.62-0.62,20-1.5,27.36-2"],"sha":"1378f4b8f3b8797b1585007e75c396f5dfc412fc","source":"kanji/0660e.svg"},"好":{"paths":["M29.33,14.12c0.79,1.38,1.04,3.35,0.85,5.06c-0.94,8.36-4.83,32.78-8.96,42.56c-0.85,2.01,0.39,2.79,0.85,2.97c5.7,2.28,11.04,5.41,15.17,9.43c2.52,2.46,4.59,5.26,6.02,8.4","M41.12,35.88c0.5,1.4,0.71,2.83,0.35,4.75c-3.22,17.12-10.1,38.5-24.72,50.12","M9.75,47.46c0.75,0.99,1.88,1.17,3.01,0.99c2.15-0.34,22.82-5.19,33.86-7.59","M52.68,20.3c1.69,0.45,3.74,0.51,5.21,0.34c4.48-0.52,17.48-3.27,23.34-4.89c1.62-0.45,3.4,0.98,1.82,3.14C80.5,22.38,76.25,28.25,70,35","M67.57,36.74c9.05,8.89,10.3,31.39,6.43,49.14c-1.67,7.64-6.12,7.75-10.09,2.55","M46.03,52.68c1.46,0.61,5.04,0.84,7.65,0.42c12.32-1.98,26.07-4.36,37.44-4.33c2.64,0.01,4.97,0.2,6.73,0.81"],"sha":"fe87bedeab1c9f32bb20e3a5553f21c24e7bf93a","source":"kanji/0597d.svg"},"友":{"paths":["M17.88,37.23c2.13,0.54,5.78,0.58,7.89,0.29c17.48-2.39,35.98-4.39,54.65-5.48c3.54-0.21,5.68,0.01,7.46,0.28","M48.22,14.14c0.53,2.11,0.53,4.3,0.31,6.73C47,38,33,72.5,15.5,85.25","M42.66,54.86c1.09,0.27,2.51,0.28,3.59,0.14c6.88-0.88,16.62-3.25,22.43-4.88c3.45-0.97,4.6,1.45,3.11,4.55C66.5,65.62,48.12,87.75,24,96.5","M41.25,63.5c5.15,0.45,27.5,18.62,40.93,26.36c3.2,1.84,6.65,3.76,10.32,4.39"],"sha":"14a6d77f715b2ab95247a1d42aacfb503e659d2e","source":"kanji/053cb.svg"}});
Object.assign(KANJI_DETAILS,{
  "多": {
    "parts": [
      [
        "夕",
        "Atardecer, pieza superior"
      ],
      [
        "夕",
        "Atardecer, pieza inferior"
      ]
    ],
    "primary": "おお（い）",
    "on": "た",
    "kun": "おお（い）",
    "other": [
      [
        "た",
        "多分 (たぶん), probablemente; 多数 (たすう), gran número; 多少 (たしょう), algo, cierta cantidad"
      ]
    ],
    "usage": "多い describe cantidad abundante: 人が多い (hay mucha gente). 大きい describe tamaño, no cantidad. Para decir muchos libros es natural たくさんの本 o 多くの本. También puedes usar 人が多い町 (ciudad con mucha gente). Es un adjetivo en い: 多くない (おおくない), 多かった (おおかった), 多くなかった (おおくなかった). Su opuesto es 少ない. 多分 expresa probabilidad.",
    "meaningMemo": "Imagina que acumulas tantos días de estudio que se apilan los atardeceres. Un 夕, otro 夕, cada vez hay más: 多. Es una asociación visual. Contrástala con 少.",
    "readingMemo": "Recupera el comienzo de 大きい (おおきい): ambos empiezan por おお. Para cantidad abundante elimina la mora き y conserva la terminación い. Imagina una mesa llena de libros.",
    "hint": "Compara el comienzo del adjetivo de gran tamaño con el de gran cantidad. Este último tiene tres moras.",
    "examples": [
      [
        "多い",
        "おおい",
        "Mucho; numeroso"
      ],
      [
        "人が多い",
        "ひとがおおい",
        "Hay mucha gente"
      ],
      [
        "多くない",
        "おおくない",
        "No hay mucho"
      ],
      [
        "多かった",
        "おおかった",
        "Había mucho"
      ],
      [
        "多くの本",
        "おおくのほん",
        "Muchos libros"
      ],
      [
        "多数",
        "たすう",
        "Gran número; mayoría"
      ],
      [
        "多少",
        "たしょう",
        "Algo; cierta cantidad"
      ],
      [
        "多様",
        "たよう",
        "Diverso (complementario)"
      ]
    ]
  },
  "少": {
    "parts": [
      [
        "小",
        "Forma de tres trazos semejante a pequeño"
      ],
      [
        "丿",
        "Trazo diagonal adicional"
      ]
    ],
    "primary": "すく（ない）",
    "on": "しょう",
    "kun": "すく（ない）・すこ（し）",
    "other": [
      [
        "すこ（し）",
        "少し (すこし), un poco; adverbio de cantidad"
      ],
      [
        "しょう",
        "少年 (しょうねん), muchacho; 少女 (しょうじょ), muchacha"
      ]
    ],
    "usage": "少ない indica cantidad escasa: 人が少ない. 少し significa un poco: 少し飲む. 小さい indica tamaño pequeño. 少ない es un adjetivo en い completo, no una negación verbal. Se conjuga 少なくない (すくなくない), 少なかった (すくなかった), 少なくなかった (すくなくなかった).",
    "meaningMemo": "Imagina unas pocas migas que barres con un movimiento diagonal. Las migas recuerdan 小 y el barrido añade el cuarto trazo. Queda muy poco.",
    "readingMemo": "Aprende juntos 少ない y 少し. Ambos empiezan por す, pero cambia la segunda mora. Imagina dos recipientes: uno con pocos objetos y otro con un poquito de agua. Practica す・く・な・い frente a す・こ・し.",
    "hint": "Recuerda el contraste entre escasez y un poco; la segunda mora cambia.",
    "examples": [
      [
        "少ない",
        "すくない",
        "Poco; escaso"
      ],
      [
        "人が少ない",
        "ひとがすくない",
        "Hay poca gente"
      ],
      [
        "少なくない",
        "すくなくない",
        "No es poco"
      ],
      [
        "少なかった",
        "すくなかった",
        "Había poco"
      ],
      [
        "少しずつ",
        "すこしずつ",
        "Poco a poco"
      ],
      [
        "少年",
        "しょうねん",
        "Muchacho"
      ],
      [
        "少女",
        "しょうじょ",
        "Muchacha"
      ],
      [
        "少々",
        "しょうしょう",
        "Un poco; un momento (cortés)"
      ]
    ]
  },
  "広": {
    "parts": [
      [
        "广",
        "Cubierta lateral; edificio"
      ],
      [
        "厶",
        "Forma angular inferior"
      ]
    ],
    "primary": "ひろ（い）",
    "on": "こう",
    "kun": "ひろ（い）・ひろ（まる）・ひろ（める）・ひろ（がる）・ひろ（げる）",
    "other": [
      [
        "こう",
        "広告 (こうこく), publicidad; 広大 (こうだい), vasto"
      ],
      [
        "ひろ（がる）・ひろ（げる）",
        "広がる, extenderse; 広げる, extender algo"
      ]
    ],
    "usage": "広い describe una habitación, calle o superficie amplia: 部屋が広い. Su opuesto es 狭い (せまい), estrecho. 大きい indica tamaño general; 広い destaca el espacio. Conjugaciones: 広くない (ひろくない), 広かった (ひろかった), 広くなかった (ひろくなかった). こう aparece en compuestos.",
    "meaningMemo": "Imagina un edificio con un techo enorme y un objeto pequeño dentro: sobra espacio. La cubierta 广 y la forma angular inferior te recuerdan un interior amplio.",
    "readingMemo": "Imagina a una amistad llamada Hiro que vive en una casa muy espaciosa. HI-RO aproxima ひろ; añade い. Vincula el sonido con una imagen de una habitación amplia.",
    "hint": "Recuerda el nombre de la persona de la casa espaciosa y la terminación del adjetivo.",
    "examples": [
      [
        "広い",
        "ひろい",
        "Amplio; espacioso"
      ],
      [
        "広い部屋",
        "ひろいへや",
        "Habitación espaciosa"
      ],
      [
        "広くない",
        "ひろくない",
        "No es amplio"
      ],
      [
        "広かった",
        "ひろかった",
        "Era amplio"
      ],
      [
        "広告",
        "こうこく",
        "Publicidad; anuncio"
      ],
      [
        "広大",
        "こうだい",
        "Vasto"
      ],
      [
        "広がる",
        "ひろがる",
        "Extenderse"
      ],
      [
        "広げる",
        "ひろげる",
        "Extender algo"
      ],
      [
        "狭い",
        "せまい",
        "Estrecho (contraste)"
      ]
    ]
  },
  "早": {
    "parts": [
      [
        "日",
        "Sol; día"
      ],
      [
        "十",
        "Forma inferior en cruz"
      ]
    ],
    "primary": "はや（い）",
    "on": "そう・さっ",
    "kun": "はや（い）・はや（まる）・はや（める）",
    "other": [
      [
        "そう",
        "早朝 (そうちょう), primera hora de la mañana; 早退 (そうたい), salir antes de tiempo"
      ],
      [
        "さっ",
        "早速 (さっそく), enseguida"
      ],
      [
        "はや（める）",
        "早める, adelantar una fecha o una hora"
      ]
    ],
    "usage": "早い indica que algo ocurre temprano, antes de lo previsto o en poco tiempo. 速い (はやい) destaca velocidad de movimiento o funcionamiento. Sus usos pueden acercarse cuando importa la rapidez temporal. 早く起きる es levantarse temprano; 早く来て es ven pronto o rápido. Su opuesto temporal es 遅い (おそい). Se conjuga 早くない (はやくない), 早かった (はやかった), 早くなかった (はやくなかった).",
    "meaningMemo": "Imagina el sol 日 saliendo encima de una señal 十 al amanecer. Llegaste tan temprano que apenas sale el sol. Es una asociación visual, no una explicación histórica.",
    "readingMemo": "Imagina a alguien que exclama «¡HA-YA!» para que llegues pronto. Une el sonido con el despertador que suena temprano y añade い.",
    "hint": "Recuerda la exclamación de prisa y la terminación del adjetivo.",
    "examples": [
      [
        "早い",
        "はやい",
        "Temprano; pronto"
      ],
      [
        "早く起きる",
        "はやくおきる",
        "Levantarse temprano"
      ],
      [
        "早く来て",
        "はやくきて",
        "Ven pronto"
      ],
      [
        "早かった",
        "はやかった",
        "Fue temprano"
      ],
      [
        "早朝",
        "そうちょう",
        "Primera hora de la mañana"
      ],
      [
        "早速",
        "さっそく",
        "Enseguida"
      ],
      [
        "速い",
        "はやい",
        "Rápido en velocidad (contraste)"
      ],
      [
        "遅い",
        "おそい",
        "Tarde; lento (opuesto)"
      ]
    ]
  },
  "長": {
    "parts": [
      [
        "長",
        "Figura estilizada de una persona de cabello largo"
      ]
    ],
    "primary": "なが（い）",
    "on": "ちょう",
    "kun": "なが（い）・おさ（menos frecuente）・た（ける）（menos frecuente）",
    "other": [
      [
        "ちょう",
        "社長 (しゃちょう), presidente o director de empresa; 長男 (ちょうなん), hijo mayor; 身長 (しんちょう), estatura"
      ],
      [
        "おさ",
        "Jefe o líder; lectura menos frecuente en el nivel inicial"
      ]
    ],
    "usage": "長い indica longitud o duración: 髪が長い, tener el cabello largo; 長い時間, un periodo largo. Para estatura se utiliza 背が高い. Su opuesto es 短い (みじかい). ちょう aparece en cargos como 社長, 校長 y 会長. Conjugaciones: 長くない (ながくない), 長かった (ながかった), 長くなかった (ながくなかった).",
    "meaningMemo": "Imagina a alguien con una cabellera muy larga que cae hacia abajo. Las líneas de arriba y el trazo que se prolonga abajo recuerdan longitud. Reconoce los ocho trazos como una unidad.",
    "readingMemo": "Imagina una NAGA, una serpiente mitológica de cuerpo muy largo. Su nombre aproxima なが; añade い. Para ちょう, asocia el sonido con cargos como 社長.",
    "hint": "Recuerda la serpiente de cuerpo largo y la terminación del adjetivo.",
    "examples": [
      [
        "長い",
        "ながい",
        "Largo"
      ],
      [
        "髪が長い",
        "かみがながい",
        "Tener el cabello largo"
      ],
      [
        "長い時間",
        "ながいじかん",
        "Un periodo largo"
      ],
      [
        "長くない",
        "ながくない",
        "No es largo"
      ],
      [
        "長かった",
        "ながかった",
        "Era largo"
      ],
      [
        "長男",
        "ちょうなん",
        "Hijo mayor"
      ],
      [
        "校長",
        "こうちょう",
        "Director de escuela"
      ],
      [
        "身長",
        "しんちょう",
        "Estatura"
      ],
      [
        "短い",
        "みじかい",
        "Corto (opuesto)"
      ]
    ]
  },
  "明": {
    "parts": [
      [
        "日",
        "Sol; día"
      ],
      [
        "月",
        "Luna; mes"
      ]
    ],
    "primary": "あか（るい）",
    "on": "めい・みょう",
    "kun": "あか（り）・あか（るい）・あか（るむ）・あか（らむ）・あき（らか）・あ（ける）・あ（く）・あ（くる）・あ（かす）",
    "other": [
      [
        "めい",
        "説明 (せつめい), explicación; 明確 (めいかく), claro o preciso"
      ],
      [
        "みょう",
        "明日 (みょうにち), mañana en registro formal"
      ],
      [
        "あか（り）",
        "明かり (あかり), luz; iluminación"
      ],
      [
        "あ（ける）",
        "夜が明ける (よがあける), amanecer"
      ]
    ],
    "usage": "明るい describe un lugar iluminado o una persona alegre: 部屋が明るい; 明るい人. Su opuesto es 暗い (くらい), oscuro. Conjugaciones: 明るくない (あかるくない), 明るかった (あかるかった), 明るくなかった (あかるくなかった). 明日 (あした／あす／みょうにち) significa mañana y se aprende como palabra completa; la primera lectura es cotidiana y la última formal.",
    "meaningMemo": "Imagina que el sol y la luna iluminan juntos una habitación oscura. 日 + 月 = 明. Los dos componentes ya los conoces de la lección 3.",
    "readingMemo": "Aprende la raíz あか con 明かり (あかり), luz, y añade るい para el adjetivo. Imagina que abres las cortinas y entra mucha luz. No confundas 明るい con 赤い (あかい), rojo.",
    "hint": "Recuerda la palabra japonesa para luz y la terminación del adjetivo.",
    "examples": [
      [
        "明るい",
        "あかるい",
        "Luminoso; alegre"
      ],
      [
        "明るい部屋",
        "あかるいへや",
        "Habitación luminosa"
      ],
      [
        "明るい人",
        "あかるいひと",
        "Persona alegre"
      ],
      [
        "明るくない",
        "あかるくない",
        "No es luminoso"
      ],
      [
        "明るかった",
        "あかるかった",
        "Era luminoso"
      ],
      [
        "明かり",
        "あかり",
        "Luz; iluminación"
      ],
      [
        "説明",
        "せつめい",
        "Explicación"
      ],
      [
        "明後日",
        "あさって／みょうごにち",
        "Pasado mañana"
      ],
      [
        "暗い",
        "くらい",
        "Oscuro (opuesto)"
      ]
    ]
  },
  "好": {
    "parts": [
      [
        "女",
        "Mujer"
      ],
      [
        "子",
        "Niño; hijo"
      ]
    ],
    "primary": "すき",
    "on": "こう",
    "kun": "す（く）・この（む）",
    "other": [
      [
        "この（む）",
        "好む (このむ), preferir; 好み (このみ), gusto o preferencia"
      ],
      [
        "こう",
        "好物 (こうぶつ), cosa favorita, especialmente comida; 友好 (ゆうこう), relaciones amistosas"
      ],
      [
        "よ（い）",
        "好い (よい), bueno o favorable; grafía menos habitual"
      ]
    ],
    "usage": "好き se traduce como gustar, pero funciona como adjetivo en な: 好きな本, un libro que te gusta; 日本語が好きです, me gusta el japonés. Negativo: 好きじゃない (すきじゃない); pasado: 好きだった (すきだった); pasado negativo: 好きじゃなかった. No se dice 好きくない. 大好き intensifica el gusto; 嫌い (きらい) expresa desagrado y también es adjetivo en な.",
    "meaningMemo": "Imagina una mujer y un niño compartiendo una actividad que les gusta, como dibujar. Sus dos formas juntas te recuerdan cariño o agrado. Es una pista visual, no una regla sobre mujeres o maternidad.",
    "readingMemo": "Imagina una comida que te encanta y una tarjeta con las dos moras す・き. Por ejemplo, el primer sonido de sushi ayuda a recordar す. Une el sonido completo a tu gusto real. 大好き reutiliza exactamente la misma lectura.",
    "hint": "Recuerda tu comida favorita y que la palabra tiene dos moras; no añadas una い.",
    "examples": [
      [
        "好き",
        "すき",
        "Gustar; tener afición"
      ],
      [
        "好きな本",
        "すきなほん",
        "Libro que te gusta"
      ],
      [
        "好きじゃない",
        "すきじゃない",
        "No gustar"
      ],
      [
        "好きだった",
        "すきだった",
        "Gustaba"
      ],
      [
        "好む",
        "このむ",
        "Preferir"
      ],
      [
        "好み",
        "このみ",
        "Gusto; preferencia"
      ],
      [
        "好物",
        "こうぶつ",
        "Comida o cosa favorita"
      ],
      [
        "嫌い",
        "きらい",
        "No gustar; desagradar (contraste)"
      ]
    ]
  },
  "友": {
    "parts": [
      [
        "𠂇",
        "Forma superior semejante a una mano"
      ],
      [
        "又",
        "Mano; otra vez como carácter independiente"
      ]
    ],
    "primary": "とも",
    "on": "ゆう",
    "kun": "とも",
    "other": [
      [
        "ゆう",
        "友人 (ゆうじん), amigo; 親友 (しんゆう), amigo íntimo; 友情 (ゆうじょう), amistad"
      ]
    ],
    "usage": "友 (とも) significa amigo o compañero, aunque en conversación es más frecuente 友だち／友達 (ともだち). 友人 puede sonar más formal. 親友 indica una amistad íntima. 友達 puede ser singular o plural según el contexto. Distingue 友 de 右: ambos tienen una forma superior parecida, pero 友 contiene 又 y 右 contiene 口.",
    "meaningMemo": "Imagina dos manos que se encuentran para ayudarse. Una baja y la otra la sostiene: dos amigos se apoyan. Esta asociación coincide con una explicación tradicional de la formación del carácter.",
    "readingMemo": "Imagina que TOMO un té con un amigo. Las dos sílabas de tomo coinciden aproximadamente con と・も. Para ゆう, recuerda 友人.",
    "hint": "Recuerda el verbo español de la escena de compartir un té con un amigo.",
    "examples": [
      [
        "友",
        "とも",
        "Amigo; compañero"
      ],
      [
        "友だち",
        "ともだち",
        "Amigo (grafía alternativa)"
      ],
      [
        "友人",
        "ゆうじん",
        "Amigo"
      ],
      [
        "親友",
        "しんゆう",
        "Amigo íntimo"
      ],
      [
        "友情",
        "ゆうじょう",
        "Amistad"
      ],
      [
        "友好",
        "ゆうこう",
        "Relaciones amistosas"
      ],
      [
        "友達に会う",
        "ともだちにあう",
        "Encontrarse con un amigo"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "广": {
    "n": 53,
    "strokes": 3,
    "name": "まだれ",
    "roman": "madare",
    "meaning": "Cubierta · edificio",
    "description": "Cubierta con pared lateral que rodea la parte superior e izquierda. Ayuda a reconocer lugares interiores y construcciones, aunque la clasificación no determina su sentido. Distingue 广 de 宀.",
    "examples": [
      [
        "広",
        "amplio"
      ],
      [
        "店",
        "tienda"
      ],
      [
        "度",
        "grado; vez"
      ],
      [
        "庭",
        "jardín"
      ],
      [
        "庫",
        "almacén"
      ],
      [
        "座",
        "asiento"
      ]
    ]
  },
  "長": {
    "n": 168,
    "strokes": 8,
    "name": "ながい",
    "roman": "nagai",
    "meaning": "Largo · longitud",
    "description": "Figura tradicionalmente relacionada con una persona de pelo largo. El carácter completo forma un radical de un grupo muy pequeño.",
    "examples": [
      [
        "長",
        "largo"
      ],
      [
        "镸",
        "variante de 長"
      ]
    ]
  },
  "又": {
    "n": 29,
    "strokes": 2,
    "name": "また",
    "roman": "mata",
    "meaning": "Mano · otra vez",
    "description": "Forma estilizada de una mano. Como carácter independiente suele leerse また, otra vez o además. En otros caracteres aparece como componente o índice, no siempre con el sentido de repetición.",
    "examples": [
      [
        "又",
        "otra vez"
      ],
      [
        "友",
        "amigo"
      ],
      [
        "双",
        "par; doble"
      ],
      [
        "反",
        "opuesto"
      ],
      [
        "取",
        "tomar"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "多": {
    "rad": "夕",
    "loc": "夕 es el radical de clasificación. Las dos piezas tienen la misma forma; el carácter completo tiene seis trazos.",
    "source": "https://www.kanjipedia.jp/kanji/0004396400",
    "components": [
      [
        "夕",
        "Atardecer, pieza superior",
        "Radical de diccionario de 多 (pieza repetida)."
      ],
      [
        "夕",
        "Atardecer, pieza inferior",
        "Radical de diccionario de 多 (pieza repetida)."
      ]
    ]
  },
  "少": {
    "rad": "小",
    "loc": "小 es el radical. La parte superior modifica ligeramente su forma; la diagonal extra distingue 少 de 小.",
    "source": "https://www.kanjipedia.jp/kanji/0003346200",
    "components": [
      [
        "小",
        "Forma de tres trazos semejante a pequeño",
        "Radical de diccionario de 少."
      ],
      [
        "丿",
        "Trazo diagonal adicional",
        "Componente visual de 少"
      ]
    ]
  },
  "広": {
    "rad": "广",
    "loc": "广 es el radical de tres trazos. 厶 es el componente inferior de la forma japonesa moderna; la grafía antigua 廣 tiene otra estructura interior.",
    "source": "https://www.kanjipedia.jp/kanji/0002143400/",
    "components": [
      [
        "广",
        "Cubierta lateral; edificio",
        "Radical de diccionario de 広."
      ],
      [
        "厶",
        "Forma angular inferior",
        "Radical n.º 28 en otros caracteres; aquí es un componente."
      ]
    ]
  },
  "早": {
    "rad": "日",
    "loc": "日 es el radical de clasificación. 十 es el componente visual inferior, no el radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0004205400",
    "components": [
      [
        "日",
        "Sol; día",
        "Radical de diccionario de 早."
      ],
      [
        "十",
        "Forma inferior en cruz",
        "Radical n.º 24 en otros caracteres; aquí es un componente."
      ]
    ]
  },
  "長": {
    "rad": "長",
    "loc": "Todo el carácter es su propio radical de ocho trazos.",
    "source": "https://www.kanjipedia.jp/kanji/0004783800",
    "components": [
      [
        "長",
        "Figura estilizada de una persona de cabello largo",
        "Radical de diccionario de 長."
      ]
    ]
  },
  "明": {
    "rad": "日",
    "loc": "日 es el radical de clasificación izquierdo. 月 es el componente derecho y también es radical en otros caracteres.",
    "source": "https://www.kanjipedia.jp/kanji/0006677500",
    "components": [
      [
        "日",
        "Sol; día",
        "Radical de diccionario de 明."
      ],
      [
        "月",
        "Luna; mes",
        "Radical n.º 74 en otros caracteres; aquí es un componente."
      ]
    ]
  },
  "好": {
    "rad": "女",
    "loc": "女 es el radical situado a la izquierda. 子 es un componente y otro radical cuando clasifica otros kanji.",
    "source": "https://www.kanjipedia.jp/kanji/0002163400",
    "components": [
      [
        "女",
        "Mujer",
        "Radical de diccionario de 好."
      ],
      [
        "子",
        "Niño; hijo",
        "Radical n.º 39 en otros caracteres; aquí es un componente."
      ]
    ]
  },
  "友": {
    "rad": "又",
    "loc": "又 es el radical inferior, de dos trazos. La parte superior representa otra forma de mano. 右, en cambio, se clasifica bajo 口.",
    "source": "https://www.kanjipedia.jp/kanji/0006843100",
    "components": [
      [
        "𠂇",
        "Forma superior semejante a una mano",
        "Componente visual de 友"
      ],
      [
        "又",
        "Mano; otra vez como carácter independiente",
        "Radical de diccionario de 友."
      ]
    ]
  }
});
/* Lección 13: lecturas, significados y radicales contrastados con Kanjipedia (enlaces individuales); variantes de 入口 contrastadas con diccionarios japoneses en Kotobank. Trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. Mnemotecnias y ejemplos originales en español, diferenciados de la etimología. */
Object.assign(KANJIVG_STROKES,{"入":{"paths":["M54.75,48.75c-0.5,2-1.1,3.2-2.07,4.62C44.22,65.8,27.98,81.44,14.5,88","M36.5,20c8.25,1.38,15.12,34,48.81,62.08c2.71,2.26,5.56,4.8,9.44,6.42"],"sha":"3402c5c64a82d31a6f0016fd4156529043fd9dea","source":"kanji/05165.svg"},"出":{"paths":["M52.76,13.38c1.42,1.42,1.86,2.91,1.86,5.31c0,3.18,0.19,61.81,0.19,68.31","M29.02,36.13c0.98,1.12,1.23,2.87,1.06,4.04c-0.4,2.82-1.02,7.67-2.78,13.4c-0.43,1.41,0.07,2.84,1.55,2.39c10.61-3.24,33.9-5.33,55.97-6.28","M86.31,30.63c0.94,1.37,1.17,3,0.94,4.87c-0.62,5.12-0.86,7.07-1.66,13.48c-0.15,1.19-0.34,1.9-0.51,3.4","M25.27,71.13c1.11,1.11,1.6,2.74,1.31,4.29c-0.53,2.8-1.27,8.92-3.03,14.65c-0.43,1.41,0.57,3.11,2.05,2.64c12.9-4.08,41.9-6.21,59.47-7.03","M85.06,66.88c1.06,1.49,1.56,3.12,1.44,5.37c-0.27,4.8-0.23,9.14-0.45,13.51c-0.08,1.54-0.17,3.17-0.3,4.99"],"sha":"ec9927fbfec33bc3e05da4c750ee12a72a4b6f6d","source":"kanji/051fa.svg"},"市":{"paths":["M52.86,12c1.26,1.26,1.48,2.5,1.48,4.66c0,4.84-0.15,6.46-0.15,8.9","M15.5,28.96c3.65,0.76,7.24,0.69,9.36,0.46c16.74-1.8,45.31-4.8,60.95-5.6c3.62-0.19,5.48,0.04,8.18,0.59","M27.31,46c1.22,1.22,1.6,2.75,1.6,4.61c0,3.34-0.06,19.8-0.16,28.65c-0.02,2.13-0.05,3.8-0.08,4.72","M30.28,48.5c12.28-1.24,45.6-4.38,48.37-4.38c3.6,0,5.35,0.87,5.35,5.09c0,9.3-0.25,21.16-1.4,29.97c-1.06,8.11-6.24,0.06-7.73-1.27","M53.53,32.88c1.17,1.17,1.85,2.87,1.85,4.36c0,5.51-0.27,35.65-0.32,54.26c-0.01,2.28-0.01,4.31-0.01,6"],"sha":"4956e9b9ecefd9e0c0670e1a5db4bf359b35b15b","source":"kanji/05e02.svg"},"町":{"paths":["M11.25,30.5c1.12,1.12,1.5,2.12,1.65,3.26C13.69,39.98,13.97,58,14.54,71c0.08,1.89,0.16,2.49,0.23,4.25","M13.75,32.29c7.37-0.79,21.04-2.87,25.07-3.05c2-0.09,3.01,1.91,2.9,3.93c-0.35,6.55-1.51,24.68-2.05,36.33c-0.07,1.5-0.18,2.62-0.43,3.75","M25.31,31.8c0.94,0.95,1.48,2.28,1.47,3.7c-0.02,6.52,0.13,33.79,0.13,34.55","M14.43,51.84c2.37-0.37,23.45-2.56,25.41-2.56","M15.15,71.79c6.98-0.42,15.85-1.42,24.06-1.88","M49,27.6c1.48,0.42,4.18,0.56,5.66,0.42c10.97-1.02,25.72-2.9,37.18-3.63c2.45-0.16,3.91-0.01,5.16,0.41","M71.77,29.08c1.2,1.2,2,2.75,2,5.81c0,17.98,0,51.3,0,56.3c0,11.06-6.02,2.81-9.21-0.25"],"sha":"7e185ee546cfbc0b24409fe3fcf53dd48e22b5a4","source":"kanji/0753a.svg"},"村":{"paths":["M12.78,39.23c1.97,0.4,3.24,0.35,4.68,0.23c6.92-0.58,18.93-1.85,28.85-2.73c1.44-0.13,1.8-0.18,2.71,0","M34.11,13.5c1.13,1.13,2.29,3,2.29,5.34c0,0.83-0.08,48.97-0.22,67.91c-0.03,3.54-0.05,6.55-0.08,7.5","M35.44,39.32c0,0.93-0.26,1.58-0.6,2.35C30.38,51.75,23,63.5,15.11,72.76","M40.72,48.97c2.53,1.53,6.78,7.28,8.66,11.26","M52.62,41.52c2.29,0.48,4.16,0.6,6.01,0.4c13.35-1.44,23.8-3.3,34.15-3.71c1.83-0.07,4.26-0.22,5.84,0.14","M79.89,13.25c1.49,1.49,2.26,3.12,2.26,5.52c0,14.56,0.32,65.91,0.24,70.87c-0.14,8.74-5.18,4.78-9.71,0.25","M59.58,56.78c2.74,2.07,7.07,8.52,7.75,11.75"],"sha":"4551e01e3a07059539a0f1e50ac844df9d0525d5","source":"kanji/06751.svg"},"雨":{"paths":["M25.75,22.37c1.87,0.4,4.47,0.62,6.32,0.4c11.68-1.39,28.28-3.77,41.25-4.64c2.49-0.17,4.37-0.12,7.18,0.28","M15.5,41.25c1.25,1.5,1.66,3.26,1.89,5.19c1.24,10.69,2.19,26.61,2.66,36.31c0.13,2.7,0.2,5,0.2,6","M18.25,44.25c1.42-0.09,62.76-5.33,69.5-6c2.5-0.25,4.61,1,4.5,3.75c-0.5,12.75-1.77,28.11-6,44.75c-1.88,7.38-5.38,1.88-8.5-1.25","M52.25,23.5C53.31,24.56,54,26.25,54,28c0,0.82-0.25,37.8-0.43,53c-0.04,3.43-0.07,5.74-0.07,6.25","M31,53.5c4.21,1.24,8.95,3.94,11.25,6","M30.5,68.75c3.8,1.26,9.68,5.89,11.75,8","M66.88,48.88c4.98,1.99,10.63,5.97,12.62,7.62","M67.25,66.5c2.75,1,9,5.5,11,7.75"],"sha":"3e6fa1ce273848669f0ea38514b6894ce2f16917","source":"kanji/096e8.svg"},"電":{"paths":["M34.66,16.19c2.31,0.7,4.78,0.25,7.11-0.04c6.03-0.75,16.15-1.97,23.49-2.76c2.19-0.23,4.03-0.14,6.05,0.1","M19.51,29.11c-0.2,5.55-1.93,11.7-3.21,17.3","M20.85,32.18C37.62,30.38,70,25.62,86.4,25.2c9.1-0.24,2.35,6.05-0.78,9.53","M50.92,17.26c1.1,1.1,1.83,2.49,1.83,3.76c0,3.98-0.16,17.08-0.23,23.73c-0.02,2.1-0.04,3.56-0.04,3.89","M32.75,36.46c3.42,0.53,8.09,2.12,9.96,3","M31.25,45c3.16,0.57,8.05,2.68,9.77,3.64","M65.5,33.47c3.66,0.79,7.81,2.37,9.28,3.03","M65.54,41.89c2.82,0.77,6.67,3.06,8.21,4.34","M25.86,55.87c0.89,1.04,1.07,1.52,1.21,2.88c0.47,4.62,2.55,21.84,2.55,22.22c0,0.43,0.19,1.93,0.37,2.79","M28.04,57.11c10.79-1,41.49-4.23,43.85-4.37c4.11-0.24,5.36,1.76,4.73,4.82c-0.27,1.31-2.37,9.94-4.05,17.74c-0.2,0.95-0.69,2.39-0.69,3.04","M29.46,68.34c7.42-0.97,36.17-3.47,44.14-3.8","M31.02,80.34C42.25,79,59.5,77.75,71.25,76.75","M48.42,57.62c1.08,1.13,1.45,2.8,1.45,4.78c0,4.85-0.1,12.75-0.1,18.85c0,12.75,1.48,14.5,20.5,14.5c19.23,0,20.18-2.75,20.18-10.82"],"sha":"76f51c42976c04a0d154e515dd1aca874938e285","source":"kanji/096fb.svg"},"車":{"paths":["M26,26c2.85,0.69,6.1,0.14,8.98-0.1c11.09-0.93,25.8-2.64,38.89-3.51c2.68-0.18,5.22-0.16,7.88,0.23","M27.5,37.92c0.81,0.5,1.83,2.39,1.98,3.05c0.85,3.73,1.83,11.31,2.95,18.54c0.32,2.09,0.41,3.2,0.75,5.24","M30.36,39.49c14.52-1.61,36.14-4.11,47.63-4.5c3.46-0.12,4.17,1.57,4.03,3.08c-0.42,4.32-2.01,13.81-3.5,20.19c-0.21,0.89-0.51,1.87-0.76,3","M32.5,51.25c13.75-1.5,34.25-3.75,47-4.25","M34.25,63.25C46,61.62,65,59.75,77,59.25","M16,77.86c3.62,0.89,7.38,0.77,10.63,0.39c18.51-2.14,39.85-4.55,57.12-5.45c3.05-0.16,6.5-0.05,9.5,0.63","M52.5,11.51c1.36,1.36,2.06,2.78,2.14,6.02c0.03,1.07-0.07,48.79-0.19,70.7c-0.02,4.27-0.05,7.36-0.07,8.65"],"sha":"95e821cbae2846ebaad376ecb14bc729de99683b","source":"kanji/08eca.svg"}});
Object.assign(KANJI_DETAILS,{
  "入": {
    "parts": [
      [
        "入",
        "Dos trazos convergentes que recuerdan una entrada"
      ]
    ],
    "primary": "はい（る）",
    "on": "にゅう",
    "kun": "い（る）・い（れる）・は（いる）",
    "other": [
      [
        "い（れる）",
        "入れる (いれる), meter o introducir algo"
      ],
      [
        "い（る）",
        "入る (いる), lectura válida en expresiones como 気に入る (きにいる), gustar algo"
      ],
      [
        "にゅう",
        "入学 (にゅうがく), ingreso en una escuela; 入場 (にゅうじょう), entrada a un recinto"
      ]
    ],
    "usage": "入る (はいる) es entrar; 入れる (いれる) es meter algo. Compara 部屋に入る (へやにはいる), entrar en una habitación, con かばんに本を入れる (かばんにほんをいれる), meter un libro en el bolso. 入る es del grupo I: 入ります (はいります), 入らない (はいらない), 入って (はいって), 入った (はいった). 入れる es del grupo II: 入れます (いれます), 入れない (いれない), 入れて (いれて). En 入口 se prioriza いりぐち; también existen いりくち, はいりぐち y はいりくち. 気に入る se lee きにいる. No confundas はいる con 要る (いる), necesitar, ni 居る (いる), estar o existir.",
    "meaningMemo": "Imagina el perfil de una tienda de campaña. El trazo de la derecha forma una abertura por la que puedes entrar. Distingue 入 de 人: los dos trazos se unen de otra manera; observa el comienzo y el orden de los trazos en la animación.",
    "readingMemo": "Aprende 入る junto a una escena real: dices はい (sí) y entras por una puerta. Une はい con る. Para 入れる, recuerda la acción de introducir algo: son verbos diferentes.",
    "hint": "Recuerda la respuesta afirmativa al pedir permiso para entrar, seguida de la terminación verbal.",
    "examples": [
      [
        "入る",
        "はいる",
        "Entrar"
      ],
      [
        "入れる",
        "いれる",
        "Meter; introducir"
      ],
      [
        "入ります",
        "はいります",
        "Entrar, forma cortés"
      ],
      [
        "入って",
        "はいって",
        "Entrar, forma て"
      ],
      [
        "入れて",
        "いれて",
        "Meter, forma て"
      ],
      [
        "部屋に入る",
        "へやにはいる",
        "Entrar en una habitación"
      ],
      [
        "入学",
        "にゅうがく",
        "Ingreso en una escuela"
      ],
      [
        "入場",
        "にゅうじょう",
        "Entrada a un recinto"
      ],
      [
        "気に入る",
        "きにいる",
        "Gustar; quedar satisfecho con algo"
      ]
    ]
  },
  "出": {
    "parts": [
      [
        "凵",
        "Recinto abierto por arriba"
      ],
      [
        "",
        "Trazos centrales y superiores que sobresalen del recinto"
      ]
    ],
    "primary": "で（る）",
    "on": "しゅつ・すい",
    "kun": "で（る）・だ（す）",
    "other": [
      [
        "だ（す）",
        "出す (だす), sacar, presentar o emitir algo"
      ],
      [
        "しゅつ",
        "外出 (がいしゅつ), salir de casa; 出発 (しゅっぱつ), partida (con contracción)"
      ],
      [
        "すい",
        "出納 (すいとう), ingresos y pagos; lectura complementaria"
      ]
    ],
    "usage": "出る es salir, aparecer o participar según el contexto; 出す significa sacar, presentar o emitir algo. 部屋を出る (へやをでる) es salir de una habitación; かばんから本を出す (かばんからほんをだす), sacar un libro del bolso. 出る es del grupo II: 出ます (でます), 出ない (でない), 出て (でて), 出た (でた). 出す es del grupo I: 出します (だします), 出さない (ださない), 出して (だして), 出した (だした). Con 出発 se contrae しゅつ a しゅっ. Recuerda la oposición 入口 / 出口.",
    "meaningMemo": "Imagina una segunda montaña que sale por encima de la primera. La figura sobresale del recinto inferior: algo ha salido. Es una asociación visual, no una descomposición literal en dos caracteres 山 ni una explicación de su origen.",
    "readingMemo": "Imagina que sales DE un lugar. El sonido de la preposición de te recuerda で; añade る. Contrasta con 出す (だす): si tú haces salir un objeto, cambia el sonido y la terminación.",
    "hint": "Recuerda la preposición española de en salir de un lugar y la terminación verbal.",
    "examples": [
      [
        "出る",
        "でる",
        "Salir"
      ],
      [
        "出す",
        "だす",
        "Sacar; entregar"
      ],
      [
        "出ます",
        "でます",
        "Salir, forma cortés"
      ],
      [
        "出て",
        "でて",
        "Salir, forma て"
      ],
      [
        "出して",
        "だして",
        "Sacar, forma て"
      ],
      [
        "部屋を出る",
        "へやをでる",
        "Salir de la habitación"
      ],
      [
        "外出",
        "がいしゅつ",
        "Salir de casa"
      ],
      [
        "出発",
        "しゅっぱつ",
        "Partida; salida"
      ],
      [
        "出かける",
        "でかける",
        "Salir de casa; ir a algún lugar"
      ],
      [
        "非常口",
        "ひじょうぐち",
        "Salida de emergencia"
      ]
    ]
  },
  "市": {
    "parts": [
      [
        "亠",
        "Cubierta superior"
      ],
      [
        "巾",
        "Tela; paño colgante"
      ]
    ],
    "primary": "し・いち",
    "on": "し",
    "kun": "いち",
    "other": [
      [
        "し",
        "Ciudad o municipio: 京都市 (きょうとし), ciudad de Kioto; 市役所 (しやくしょ), ayuntamiento"
      ],
      [
        "いち",
        "Mercado: 朝市 (あさいち), mercado matutino; 市場 (いちば), mercado de puestos"
      ]
    ],
    "usage": "市 se lee し cuando indica una ciudad como municipio: 横浜市 (よこはまし), ciudad de Yokohama. いち se refiere a un mercado. 市場 se lee normalmente いちば si hablamos de puestos o un lugar donde se compra; しじょう si se trata del mercado como ámbito económico, por ejemplo el mercado financiero. 町 (まち) se usa en el lenguaje cotidiano para pueblo, barrio o zona urbana, sin exigir que sea un municipio de tipo 市.",
    "meaningMemo": "Imagina una plaza de mercado con puestos cubiertos por telas. El techo de arriba y el paño de abajo te ayudan a reconocer 市. Los mercados reúnen a personas en un centro urbano. Esta es una ayuda visual, no su etimología.",
    "readingMemo": "Para ciudad, asocia し al comienzo de la palabra inglesa city; el sonido es aproximado. Para mercado, recuerda que 市場 (いちば) comienza con el mismo sonido que 一 (いち). Imagina un único puesto de mercado.",
    "hint": "Recuerda el sonido inicial de city o la lectura de 一, según el sentido.",
    "examples": [
      [
        "市",
        "し",
        "Ciudad; municipio"
      ],
      [
        "市",
        "いち",
        "Mercado"
      ],
      [
        "市役所",
        "しやくしょ",
        "Ayuntamiento"
      ],
      [
        "京都市",
        "きょうとし",
        "Ciudad de Kioto"
      ],
      [
        "市民",
        "しみん",
        "Ciudadano; residente de una ciudad"
      ],
      [
        "朝市",
        "あさいち",
        "Mercado matutino"
      ],
      [
        "市場",
        "しじょう",
        "Mercado en sentido económico"
      ],
      [
        "都市",
        "とし",
        "Ciudad; centro urbano"
      ],
      [
        "市内",
        "しない",
        "Dentro de la ciudad"
      ]
    ]
  },
  "町": {
    "parts": [
      [
        "田",
        "Arrozal; terreno dividido"
      ],
      [
        "丁",
        "Forma de clavo o marca de división"
      ]
    ],
    "primary": "まち",
    "on": "ちょう",
    "kun": "まち",
    "other": [
      [
        "ちょう",
        "En topónimos y vocabulario administrativo: 町内 (ちょうない), zona o comunidad local; 町長 (ちょうちょう), alcalde de un pueblo"
      ]
    ],
    "usage": "町 (まち) significa pueblo, barrio, localidad o zona de una ciudad. 街 (まち) se utiliza también para una zona urbana, especialmente cuando se enfatizan sus calles y edificios. En términos administrativos y nombres de lugares, 町 puede leerse ちょう o まち. No supongas una única lectura para todos los topónimos. Distingue 市 (し), municipio con categoría de ciudad, y 村 (むら), aldea o municipio rural.",
    "meaningMemo": "Imagina un arrozal dividido en parcelas, al lado de un poste que señala la primera calle de un pueblo. El terreno y la marca te ayudan a reconstruir 町. No hace falta que todos los pueblos tengan arrozales: es una asociación gráfica.",
    "readingMemo": "Imagina un pueblo donde te comes un MAíz CHIquito en la plaza. Las sílabas MA-CHI recuerdan まち. Para ちょう, asocia el sonido con 町内.",
    "hint": "Recuerda las primeras sílabas de las dos palabras que describen el maíz de la plaza.",
    "examples": [
      [
        "町",
        "まち",
        "Pueblo; barrio; localidad"
      ],
      [
        "この町",
        "このまち",
        "Este pueblo o barrio"
      ],
      [
        "町の中",
        "まちのなか",
        "Dentro de la localidad"
      ],
      [
        "下町",
        "したまち",
        "Barrio tradicional popular"
      ],
      [
        "町長",
        "ちょうちょう",
        "Alcalde de un pueblo"
      ],
      [
        "街",
        "まち",
        "Zona urbana; calles (grafía relacionada)"
      ],
      [
        "町内会",
        "ちょうないかい",
        "Asociación vecinal (complementario)"
      ]
    ]
  },
  "村": {
    "parts": [
      [
        "木",
        "Árbol; madera"
      ],
      [
        "寸",
        "Unidad tradicional de longitud; forma de medida"
      ]
    ],
    "primary": "むら",
    "on": "そん",
    "kun": "むら",
    "other": [
      [
        "そん",
        "農村 (のうそん), comunidad agrícola; 山村 (さんそん), aldea de montaña; 市町村 (しちょうそん), municipios"
      ]
    ],
    "usage": "村 (むら) es una aldea, pueblo rural o municipio de categoría de aldea. そん se utiliza en compuestos como 農村 y 市町村. La diferencia entre 市, 町 y 村 no se reduce al tamaño: en Japón también son categorías municipales. Para el nivel inicial basta distinguir sus significados y lecturas habituales. 村 puede aparecer en apellidos: 中村 (なかむら).",
    "meaningMemo": "Imagina una aldea rodeada de árboles donde los habitantes miden la madera para construir sus casas. El árbol 木 y la medida 寸 te ayudan a reconstruir 村. Es una historia visual, no una explicación de la etimología.",
    "readingMemo": "Imagina los MURAles pintados en las paredes de una aldea. Las dos primeras sílabas de murales se aproximan a む・ら. Relaciona el sonido con el lugar rural.",
    "hint": "Recuerda las primeras sílabas de las pinturas que adornan las paredes de la aldea.",
    "examples": [
      [
        "村",
        "むら",
        "Aldea; pueblo rural"
      ],
      [
        "村人",
        "むらびと",
        "Habitante de una aldea"
      ],
      [
        "山村",
        "さんそん",
        "Aldea de montaña"
      ],
      [
        "市町村",
        "しちょうそん",
        "Municipios: ciudades, pueblos y aldeas"
      ],
      [
        "中村",
        "なかむら",
        "Nakamura (apellido)"
      ],
      [
        "村の中",
        "むらのなか",
        "Dentro de la aldea"
      ]
    ]
  },
  "雨": {
    "parts": [
      [
        "雨",
        "Nube o cubierta superior, con gotas de lluvia en el interior"
      ]
    ],
    "primary": "あめ",
    "on": "う",
    "kun": "あめ・あま",
    "other": [
      [
        "あま",
        "雨雲 (あまぐも), nube de lluvia; 雨具 (あまぐ), artículos para la lluvia"
      ],
      [
        "う",
        "雨天 (うてん), tiempo lluvioso; 豪雨 (ごうう), lluvia intensa"
      ]
    ],
    "usage": "雨 (あめ) significa lluvia; 雨が降る (あめがふる) es llover. 雨です indica que llueve o hay tiempo lluvioso. あま aparece en compuestos como 雨雲; う en 雨天. 飴 también se lee あめ, pero significa caramelo y es otro carácter. La cubierta de lluvia forma el radical de 電, 雪 y otros caracteres relacionados originalmente con fenómenos atmosféricos.",
    "meaningMemo": "Imagina que miras por una ventana mientras caen cuatro gotas de lluvia. Las líneas forman la ventana y las cuatro marcas interiores son las gotas. Reconoce la misma cubierta con gotas arriba de 電.",
    "readingMemo": "Imagina que al comenzar la lluvia una amiga llamada Ame te presta un paraguas. Relaciona ese nombre con las dos moras あ・め. Repite 雨の日 y 大雨 en voz alta para consolidar el sonido en palabras reales.",
    "hint": "Recuerda la escena de las cuatro gotas y la lectura nativa de dos moras.",
    "examples": [
      [
        "雨",
        "あめ",
        "Lluvia"
      ],
      [
        "雨が降る",
        "あめがふる",
        "Llover"
      ],
      [
        "雨の日",
        "あめのひ",
        "Día lluvioso"
      ],
      [
        "雨雲",
        "あまぐも",
        "Nube de lluvia"
      ],
      [
        "雨具",
        "あまぐ",
        "Artículos para la lluvia"
      ],
      [
        "雨天",
        "うてん",
        "Tiempo lluvioso"
      ],
      [
        "小雨",
        "こさめ",
        "Llovizna"
      ],
      [
        "梅雨",
        "つゆ／ばいう",
        "Temporada de lluvias"
      ]
    ]
  },
  "電": {
    "parts": [
      [
        "雨",
        "Lluvia; cubierta superior"
      ],
      [
        "",
        "Forma inferior con un trazo curvo que sale hacia la derecha"
      ]
    ],
    "primary": "でん",
    "on": "でん",
    "kun": "いなずま（lectura fuera de las habituales）",
    "other": [
      [
        "でん",
        "電気 (でんき), electricidad; 電話 (でんわ), teléfono; 電車 (でんしゃ), tren eléctrico"
      ],
      [
        "いなずま",
        "Relámpago: lectura no habitual de 電, que en el japonés corriente suele escribirse 稲妻 (いなずま)."
      ]
    ],
    "usage": "でん es la lectura cotidiana del carácter en compuestos. 電気 es electricidad o luz eléctrica, 電話 es teléfono, 電車 es tren eléctrico. 電池 (でんち) es pila o batería y 電子 (でんし) significa electrón o electrónico según el compuesto. No se usa normalmente 電 solo para pedir electricidad. El radical 雨 se relaciona con el sentido antiguo de relámpago.",
    "meaningMemo": "Imagina una tormenta: arriba están la nube y las gotas, y abajo un relámpago recorre el cielo y se curva. De la imagen del rayo pasa a la electricidad de una lámpara. El kanji se reconoce por su cubierta de lluvia y su parte inferior.",
    "readingMemo": "Asocia でん con una lámpara encendida y repite tres palabras que comienzan igual: 電気, 電話 y 電車. La imagen común de la electricidad te ayuda a recuperar la lectura de dos moras sin una historia fonética artificial.",
    "hint": "Recuerda el comienzo compartido de las palabras de electricidad, teléfono y tren.",
    "examples": [
      [
        "電気",
        "でんき",
        "Electricidad; luz eléctrica"
      ],
      [
        "電話",
        "でんわ",
        "Teléfono"
      ],
      [
        "電車",
        "でんしゃ",
        "Tren eléctrico"
      ],
      [
        "電池",
        "でんち",
        "Pila; batería"
      ],
      [
        "電子",
        "でんし",
        "Electrón; electrónico en compuestos"
      ],
      [
        "充電",
        "じゅうでん",
        "Carga de una batería"
      ],
      [
        "電気を消す",
        "でんきをけす",
        "Apagar la luz"
      ],
      [
        "終電",
        "しゅうでん",
        "Último tren"
      ]
    ]
  },
  "車": {
    "parts": [
      [
        "車",
        "Forma estilizada de un vehículo y su eje"
      ]
    ],
    "primary": "くるま",
    "on": "しゃ",
    "kun": "くるま",
    "other": [
      [
        "しゃ",
        "電車 (でんしゃ), tren eléctrico; 自転車 (じてんしゃ), bicicleta; 自動車 (じどうしゃ), automóvil"
      ],
      [
        "ぐるま",
        "Variante sonora en compuestos nativos como 水車 (みずぐるま), rueda hidráulica (también すいしゃ)"
      ]
    ],
    "usage": "車 (くるま) significa vehículo o coche y es la palabra usual para automóvil en conversación. しゃ aparece en compuestos: 電車, 自転車 y 自動車. Para transporte usa 電車で行く (でんしゃでいく), ir en tren; 電車に乗る (でんしゃにのる), subir al tren; 電車を降りる (でんしゃをおりる), bajarse del tren. 列車 (れっしゃ) es tren en sentido más general; 地下鉄 (ちかてつ) es metro. Aprende la lectura completa de cada palabra.",
    "meaningMemo": "Imagina un carro visto desde arriba: la vertical central es su eje visual y las horizontales forman las partes que lo rodean. La figura rectangular central te ayuda a reconocerlo. Es una asociación gráfica; no identifiques cada trazo con una pieza mecánica histórica.",
    "readingMemo": "Imagina una carretilla que rueda: «KU-RU» recuerda el giro, y MA completa el nombre del vehículo. Practica く・る・ま mientras visualizas un coche. Distingue くるま de 来る (くる), venir, que solo tiene dos moras.",
    "hint": "Recuerda el sonido de la palabra venir y una mora adicional para el vehículo.",
    "examples": [
      [
        "車",
        "くるま",
        "Coche; vehículo"
      ],
      [
        "自動車",
        "じどうしゃ",
        "Automóvil"
      ],
      [
        "自転車",
        "じてんしゃ",
        "Bicicleta"
      ],
      [
        "電車に乗る",
        "でんしゃにのる",
        "Subir al tren"
      ],
      [
        "電車を降りる",
        "でんしゃをおりる",
        "Bajarse del tren"
      ],
      [
        "列車",
        "れっしゃ",
        "Tren"
      ],
      [
        "地下鉄",
        "ちかてつ",
        "Metro"
      ],
      [
        "駐車場",
        "ちゅうしゃじょう",
        "Estacionamiento"
      ],
      [
        "車で行く",
        "くるまでいく",
        "Ir en coche"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "入": {
    "n": 11,
    "strokes": 2,
    "name": "いる・いりがしら・いりやね",
    "roman": "iru / irigashira / iriyane",
    "meaning": "Entrar · introducir",
    "description": "Dos trazos que se juntan en la parte superior. Como índice de diccionario se distingue de 人 (persona) y 八 (ocho). Es una familia de pocos caracteres.",
    "examples": [
      [
        "入",
        "entrar"
      ],
      [
        "全",
        "total; entero"
      ],
      [
        "內",
        "forma antigua de 内"
      ]
    ]
  },
  "凵": {
    "n": 17,
    "strokes": 2,
    "name": "うけばこ・かんにょう",
    "roman": "ukebako / kannyou",
    "meaning": "Recinto abierto · recipiente",
    "description": "Una figura abierta por arriba, que se integra como índice de clasificación en varios caracteres. No siempre aporta el significado literal de recipiente.",
    "examples": [
      [
        "凵",
        "recinto"
      ],
      [
        "出",
        "salir"
      ],
      [
        "凹",
        "cóncavo"
      ],
      [
        "凸",
        "convexo"
      ],
      [
        "函",
        "caja"
      ]
    ]
  },
  "巾": {
    "n": 50,
    "strokes": 3,
    "name": "はば・はばへん・きんべん",
    "roman": "haba / habahen / kinben",
    "meaning": "Tela · paño",
    "description": "Forma de una tela colgante con un trazo vertical central. Aparece en kanji de tejidos y objetos, pero no todos los caracteres clasificados aquí conservan esa relación semántica.",
    "examples": [
      [
        "巾",
        "paño"
      ],
      [
        "市",
        "mercado; ciudad"
      ],
      [
        "布",
        "tela"
      ],
      [
        "帆",
        "vela de barco"
      ],
      [
        "帽",
        "sombrero"
      ],
      [
        "帯",
        "cinturón; banda"
      ]
    ]
  },
  "雨": {
    "n": 173,
    "strokes": 8,
    "name": "あめ・あめかんむり",
    "roman": "ame / amekanmuri",
    "meaning": "Lluvia · fenómenos atmosféricos",
    "description": "Forma estilizada de gotas que caen desde una cubierta. Como componente superior se llama あめかんむり. Se relaciona con fenómenos del cielo y del tiempo, aunque algunas palabras desarrollaron otros sentidos.",
    "examples": [
      [
        "雨",
        "lluvia"
      ],
      [
        "電",
        "electricidad"
      ],
      [
        "雪",
        "nieve"
      ],
      [
        "雲",
        "nube"
      ],
      [
        "雷",
        "trueno"
      ],
      [
        "霧",
        "niebla"
      ]
    ]
  },
  "車": {
    "n": 159,
    "strokes": 7,
    "name": "くるま・くるまへん",
    "roman": "kuruma / kurumahen",
    "meaning": "Vehículo · rueda",
    "description": "Representación estilizada de un carro o vehículo. Como radical izquierdo aparece comprimido en otros kanji. Frecuente en vocabulario de movimiento, ruedas y transporte.",
    "examples": [
      [
        "車",
        "vehículo"
      ],
      [
        "輪",
        "rueda; anillo"
      ],
      [
        "転",
        "girar"
      ],
      [
        "軽",
        "ligero"
      ],
      [
        "輸",
        "transportar"
      ],
      [
        "軸",
        "eje"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "入": {
    "rad": "入",
    "loc": "Todo el carácter es el radical n.º 11, de dos trazos. Aunque se parece a 人 y 八, son tres radicales distintos.",
    "source": "https://www.kanjipedia.jp/kanji/0005444700",
    "components": [
      [
        "入",
        "Dos trazos convergentes que recuerdan una entrada",
        "Radical de diccionario de 入."
      ]
    ]
  },
  "出": {
    "rad": "凵",
    "loc": "El radical clásico es 凵 (n.º 17, dos trazos). Su forma se integra en el contorno de 出; no lo confundas con 山.",
    "source": "https://www.kanjipedia.jp/kanji/0003214000",
    "components": [
      [
        "凵",
        "Recinto abierto por arriba",
        "Radical de diccionario de 出."
      ],
      [
        "",
        "Trazos centrales y superiores que sobresalen del recinto",
        "Componente visual de 出."
      ]
    ]
  },
  "市": {
    "rad": "巾",
    "loc": "巾, de tres trazos, es el radical inferior de diccionario. 亠 es la forma superior y no el radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0002721600",
    "components": [
      [
        "亠",
        "Cubierta superior",
        "Radical n.º 8 en otros caracteres; aquí es un componente."
      ],
      [
        "巾",
        "Tela; paño colgante",
        "Radical de diccionario de 市."
      ]
    ]
  },
  "町": {
    "rad": "田",
    "loc": "田 es el radical de clasificación a la izquierda. 丁 funciona históricamente como componente fonético y sirve de pista para la grafía.",
    "source": "https://www.kanjipedia.jp/kanji/0004781400",
    "components": [
      [
        "田",
        "Arrozal; terreno dividido",
        "Radical de diccionario de 町."
      ],
      [
        "丁",
        "Forma de clavo o marca de división",
        "Componente fonético histórico de 町."
      ]
    ]
  },
  "村": {
    "rad": "木",
    "loc": "木, a la izquierda, es el radical. 寸 está a la derecha y funciona como componente fonético histórico.",
    "source": "https://www.kanjipedia.jp/kanji/0004380300",
    "components": [
      [
        "木",
        "Árbol; madera",
        "Radical de diccionario de 村."
      ],
      [
        "寸",
        "Unidad tradicional de longitud; forma de medida",
        "Componente fonético histórico; radical n.º 41 en otros caracteres."
      ]
    ]
  },
  "雨": {
    "rad": "雨",
    "loc": "Todo el carácter es el radical n.º 173. En la parte superior de 電, 雪 y otros se llama あめかんむり y su forma se adapta al espacio.",
    "source": "https://www.kanjipedia.jp/kanji/0000315200",
    "components": [
      [
        "雨",
        "Nube o cubierta superior, con gotas de lluvia en el interior",
        "Radical de diccionario de 雨."
      ]
    ]
  },
  "電": {
    "rad": "雨",
    "loc": "雨 es el radical de ocho trazos que aparece arriba, en su forma de cubierta. 電 tiene trece trazos en total; la parte inferior no es el radical.",
    "source": "https://www.kanjipedia.jp/kanji/0005093700",
    "components": [
      [
        "雨",
        "Lluvia; cubierta superior",
        "Radical de diccionario de 電."
      ],
      [
        "",
        "Forma inferior con un trazo curvo que sale hacia la derecha",
        "Componente visual de 電."
      ]
    ]
  },
  "車": {
    "rad": "車",
    "loc": "Todo el carácter es el radical n.º 159, de siete trazos. A la izquierda de otros caracteres se llama くるまへん.",
    "source": "https://www.kanjipedia.jp/kanji/0002968300",
    "components": [
      [
        "車",
        "Forma estilizada de un vehículo y su eje",
        "Radical de diccionario de 車."
      ]
    ]
  }
});
/* Lección 14: lecturas, significados y radicales contrastados con las fichas individuales de Kanjipedia. Trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. Mnemotecnias en español y oraciones originales, diferenciadas de la etimología. */
Object.assign(KANJIVG_STROKES,{"馬":{"paths":["M28.5,17c0.75,1,1.2,2.25,1.2,3.62c0,5.72,0.04,26.84-0.13,39.38c-0.03,2-0.06,3.76-0.1,5.2","M31.03,19.3c11.22-1.3,37.4-4.84,42.22-5.55c1.68-0.25,4.53-0.53,5.38-0.35","M53.13,17.82c0.62,1.18,0.82,2.18,0.82,3.55c0,6.64-0.23,28.88-0.23,39.08","M30.78,33.8C42,32.5,66.44,29.71,71.25,29c1.68-0.25,4.53-0.53,5.38-0.35","M30.78,48.05C42,46.75,66.69,43.71,71.5,43c1.68-0.25,4.53-0.53,5.38-0.35","M30.73,63.53C44,62,78.04,57.88,85.9,57.01c5.12-0.57,7.34,2.58,6.82,6.53c-1.48,11.21-4.23,19.71-7.48,27.21c-4.45,10.27-6.5,5.5-11.7,0.2","M17.31,76.25c0.44,6-0.31,13.25-1.6,17","M33.75,74.25c2.55,2.65,4.98,9.93,5.62,14.05","M51,71c2.03,2.22,5.25,9.12,5.76,12.58","M68.25,67.75c2.74,2.14,7.07,8.78,7.75,12.1"],"sha":"b22f30dc7b78b72bb350586ee52f2e41b53a6969","source":"kanji/099ac.svg"},"駅":{"paths":["M16.24,17.12c0.76,0.63,1.5,1.69,1.49,2.88c-0.04,7.8-0.57,24.25-0.67,34.5c-0.02,2.35,0.09,3.32-0.31,5.75","M18.23,18.15c4.39-0.65,17.37-2.21,22.41-2.87c1.63-0.21,3.26-0.51,4.9-0.21","M30.31,17.82c0.49,0.49,0.95,1.46,0.95,2.49c0,6.17-0.25,26.44-0.25,35.66","M18.41,32.09c5.46-0.51,16.44-2.11,21.13-2.77c1.19-0.17,3.34-0.57,4.56-0.25","M18.51,44.88c5.61-0.52,16.7-1.95,21.02-2.57c1.15-0.17,3.05-0.71,4.17-0.2","M17.74,59.65c6.17-1.41,20.29-4.04,23.68-4.63c4.33-0.76,4.19,2.81,3.95,6.45C44.7,71.81,42.59,83.13,39.75,90c-3,7.25-5.62,1.62-7.21-0.86","M9.79,73.5c0.28,6.41-0.57,12.04-0.87,13.32","M17.5,71.5c1.08,2.1,2,4.75,2.25,8.5","M25.44,68.22C26,69.25,28,72.64,28.25,76","M32.75,65.25c1.25,2.01,3.3,4.09,3.75,6.75","M55.22,20.32c1.16,0.77,2.9,0.9,4.14,0.79c7.4-0.61,19.18-2.64,21.85-2.97c3.3-0.4,4.77,1.69,4.42,3.94C84.97,26.2,83.6,34.25,82,40.32","M58.61,44.25c3.51-0.38,13.46-1.53,20.43-2.42c2.36-0.3,3.58-0.33,5.1-0.09","M56.84,21.12c0.91,0.88,1.04,2.43,1.05,3.38c0.67,41.32-3.54,54.77-10.14,66.5","M64.28,44.75c5.1,9.38,16.09,30.23,25.17,40.55c2.13,2.42,4.99,5.29,8.05,6.45"],"sha":"e442de63eac59a9e01566e9c29700eeeadb1e80a","source":"kanji/099c5.svg"},"社":{"paths":["M29.5,15.25c3.41,2.06,6.75,4.75,10,8.75","M15.5,39c2,0.75,3.05,0.8,5.55,0.17c6.2-1.55,15.6-4.05,17.7-4.67c2.5-0.75,4.46,1.23,3,3.5c-4.75,7.38-13.88,18.62-25,28.75","M30.82,55.37C32,56.5,32.21,58,32.21,59.94c0,8.57-0.15,21.05-0.3,29.06c-0.06,3.28-0.12,5.81-0.12,7","M36.25,54.5c3.67,2.41,7.6,6.03,10.75,10.25","M52.13,52.03c1.49,0.39,4.23,0.31,5.71,0.14c7.92-0.91,19.17-2.04,28.02-2.68c2.48-0.18,3.97-0.07,5.22,0.13","M69.31,17.87c1.23,1.23,1.81,3.13,1.81,5.13c0,14.25,0.13,62.57,0.13,63.07","M42.25,88.97c1.92,0.55,5.44,0.76,7.36,0.55c12.39-1.39,28.51-3.64,41.04-4.03c3.2-0.1,6.09,0.14,7.72,0.79"],"sha":"f6b5f9a735686095d0fca513991d109874773e2e","source":"kanji/0793e.svg"},"校":{"paths":["M11.53,40.68c1.1,0.32,2.6,0.45,4.53,0.32c5.4-0.35,16.57-3,23.14-4.04c1.25-0.2,2.3-0.18,3.07,0","M28.99,17.25c1.07,1.07,1.76,3.25,1.76,5.25c0,0.77-0.03,48.09-0.18,65.25c-0.03,3.03-0.05,5.16-0.07,6","M30.25,40.75c0,1.25-0.49,2.66-0.96,3.77C25.28,53.91,20.88,62.25,15,70","M33.75,51.25c2.75,1.5,6,5.25,7.25,7.75","M66.39,15.5c0.99,0.99,1.38,1.88,1.38,3.62c0,4.25-0.02,7.62-0.08,10.41","M48.12,31.71c2.3,0.29,3.9,0.44,6.09,0.2c10.28-1.16,20.32-2.66,32.45-3.53c2.35-0.17,4.03-0.01,5.33,0.32","M59.24,38.93c0.2,0.53,0.06,2.27-0.4,3.14C57,45.5,53.75,49.5,50,52.5","M79.27,38.5c4.34,3.07,8.73,8.68,10.9,12.41","M79.15,49.18c0.35,1.32,0.17,2.62-0.54,4.18C72.25,67.25,58.75,83.25,44,91.25","M55.95,55.88c6.3,3.37,21.64,22.12,31.45,30.33c2.64,2.21,5.07,4.15,8.6,4.44"],"sha":"43cbbec6ca8493b512e859e6a5b4d6a343233fd3","source":"kanji/06821.svg"},"店":{"paths":["M56.81,11.13c1.28,1.28,2.01,2.74,2.01,4.15c0,0.79,0.08,4.65-0.07,9.46","M25.63,27.23c2.62,0.77,4.72,0.67,6.39,0.54C48,26.5,63.11,24.75,84.3,23.04c2.76-0.22,4.44,0.26,5.83,0.53","M28.99,28.5c0.88,0.88,1.18,2,1.16,3.38C29.88,54.88,27.25,78.75,14.5,91","M57.87,32.88c0.93,0.93,1.62,2.62,1.62,4.09c0,3.03-0.21,27.9-0.21,32.77","M60.28,50.84c8.22-0.96,16.22-1.96,22.11-2.82c1.04-0.15,2.96,0,3.8,0.21","M39.49,71.71c1,0.98,1.37,1.56,1.64,3c1.24,6.54,2.21,13.16,3.22,20.24c0.17,1.21,0.33,2.37,0.48,3.45","M41.78,73.18c12.31-1.73,32.97-3.68,39.91-4.33c3.3-0.31,4.47,2.39,4.16,3.79c-1.04,4.67-3.04,13.25-4.41,18.9","M45.8,95.62C51.66,95,67.7,93.74,78,92.83c1.96-0.17,3.7-0.32,5.11-0.44"],"sha":"adf9d56f1be29b835e52ec66380f1fbe6dae897c","source":"kanji/05e97.svg"},"銀":{"paths":["M31.88,16.62c0.09,1.21-0.06,2.37-0.46,3.49c-2.02,5.97-11.23,20.64-19.19,27.51","M33.89,22.96c4.29,1.91,9.77,6.98,11.86,11.79","M20.14,43.37c1.4,0.38,2.79,0.43,4.16,0.13c3.91-0.66,7.79-1.31,12.65-1.88c1.43-0.25,2.86-0.2,4.29,0.13","M13.59,59.06c1.86,0.37,3.71,0.38,5.53,0.01c6.83-1.12,13.65-2.24,21.31-3.13c1.81-0.26,3.64-0.25,5.47,0.04","M30.19,44.94c0.68,0.77,1.18,2.18,1.18,3.61c0,4.3-0.08,27.08-0.08,35.02","M15.25,68.88c4.01,3.78,5.97,7.87,6.79,10.07","M43.67,62.92c0.23,1.04,0.06,1.95-0.5,2.72c-1.63,2.68-3.53,5.9-5.25,7.89","M15,91c1.7,0.77,3.22,0.71,4.56-0.18c5.59-2.95,13.54-6.92,25.69-14.07","M53.19,21.84c1.81,0.79,4.98,0.86,6.42,0.59c5.21-0.99,12.18-2.18,16.36-2.88c2.8-0.47,4.28,0.83,4.15,3.21c-0.26,4.63-1.23,13.89-2.04,19.9c-0.09,0.67-0.68,4.48-0.83,5.11","M56.11,36c4.82-0.55,17.25-2.73,21.89-3.17","M56.26,48.89c7.36-1.52,12.97-2.15,20.15-3","M53.44,22.34c0.98,0.98,1.46,2.46,1.46,3.59c0,5.32-0.03,57.86-0.03,60.61c0,5.08,0.62,5.83,4.12,2.33c2.3-2.3,6.75-7.52,8.94-10","M85.1,49.19c0,1.13-0.53,2.62-1.56,3.54C81.12,54.88,72.75,61,70,62.5","M57.19,57.81c4.45,0,22.55,21.18,30.17,26.32c3.74,2.52,5.69,3.46,8.14,4.03"],"sha":"003a4392055ba5b4a9fcfaaa8c4ef57aaf373288","source":"kanji/09280.svg"},"病":{"paths":["M57.56,11.13c1.28,1.28,1.76,2.99,1.76,4.15c0,0.79,0.08,4.65-0.07,9.46","M29.13,27.23c3.83,0.64,7.8,0.45,11.64,0.03c13.61-1.5,29.11-3.25,41.36-3.85c3.58-0.17,7.23-0.35,10.75,0.41","M30.99,28c1.07,1.07,1.48,2.59,1.41,4.88c-0.78,27.99-0.66,44.74-16.1,61.59","M15,38c2.74,1.63,7.07,6.71,7.75,9.25","M10.27,68.03c1.32,0.65,2.68,0.82,3.7,0.27c4.6-2.48,9.4-5.79,13.91-9.42","M43,42.4c2.38,0.35,5.46,0.28,7.76,0.03c7.1-0.76,22.34-2.43,31.36-2.83c2.37-0.11,4.79-0.24,7.13,0.27","M41.11,60.47c0.96,0.96,1.45,2.53,1.45,3.89c0,4,0.1,19.87,0.15,28.51c0.02,3,0.03,5.13,0.03,5.59","M43.57,62.44c6.69-0.47,40.91-4.16,42.19-4.24c2.99-0.2,4.87,1.55,4.87,4.89c0,4.66-0.07,26.67-0.07,29.39c0,8.52-5.69,2.9-8.69,0.05","M63.19,44c0.91,0.91,1.28,2.24,1.27,3.64c-0.08,14.11-4.08,30.11-15.26,37.48","M65.62,69.12c4.73,2.4,12.22,9.88,13.4,13.61"],"sha":"1b2420bf150af1714c3f3e2f725f4d229bdd146e","source":"kanji/075c5.svg"},"院":{"paths":["M12.17,21.67c1.12,0.14,2.26,0.34,3.33,0.13c6.75-1.3,11.37-2.5,13.92-3.13c3.71-0.92,5.09,1.67,3.92,4.08C31.75,26,26.33,36.17,24,39.5","M24,39.5c13.33,8.33,12.25,36,1.67,28.5","M13.37,22c0.88,0.88,1.46,2.12,1.46,3.25c0,0.88,0.05,47.33-0.13,64.25c-0.03,2.83-0.06,4.86-0.09,5.75","M62.28,13.92c0.96,0.96,1.44,2.38,1.42,3.5c-0.06,3.51-0.06,5.73-0.06,8.93","M43.51,28.14c-0.01,4.65-1.62,10.71-3.13,14.23","M45,29.25C59,27,77.81,24.5,85.52,24.47c6.73-0.02-0.6,7.57-1.77,8.35","M51.98,41.59c1.09,0.2,3.09,0.3,4.19,0.2c5.67-0.54,10.33-1.54,14.08-1.89c1.79-0.17,2.92-0.16,3.83-0.06","M42.08,56.82c1.56,0.31,4.17,0.5,5.72,0.31c9.69-1.13,24.94-3.76,33.57-4.1c2.59-0.1,4.16,0.15,5.46,0.31","M57,59.5c0.62,1,0.64,2.54,0.38,3.67C55.38,72,51.38,85.12,37.67,94","M67.44,57.87c1.03,1.03,1.51,2.38,1.54,4.06c0.15,7.52-0.15,15.82-0.15,20.93c0,7.88,1.17,10.58,13.44,10.58c11.48,0,13.37-1.7,13.37-8.38"],"sha":"4949e62c41deb0029f29bbbf78bc7a530cc2db35","source":"kanji/09662.svg"}});
Object.assign(KANJI_DETAILS,{
  "馬": {
    "parts": [
      [
        "馬",
        "Silueta de un caballo, radical completo"
      ]
    ],
    "primary": "うま",
    "on": "ば（め・ま, lecturas no habituales）",
    "kun": "うま・ま",
    "other": [
      [
        "ば",
        "乗馬 (じょうば), montar a caballo; 競馬 (けいば), carreras de caballos"
      ],
      [
        "ま",
        "En algunos compuestos, como 馬子 (まご), conductor de caballos; lectura menos prioritaria."
      ]
    ],
    "usage": "馬 (うま) es caballo como sustantivo. ば se utiliza en palabras como 乗馬, 競馬 y 馬車. ま aparece en algunos compuestos. 午, que aprendiste antes, representa el caballo del zodiaco tradicional, pero para el animal cotidiano se escribe 馬. Esta misma figura es el radical de 駅; históricamente los puestos de paso disponían de caballos para continuar los viajes.",
    "meaningMemo": "Imagina un caballo de perfil: la parte superior recuerda la cabeza y la crin, el trazo curvo el cuerpo y las cuatro marcas inferiores sus patas. La forma antigua representaba un caballo; esta imagen te ayuda a reconocer la escritura moderna. No confundas las cuatro patas con el radical de fuego 灬.",
    "readingMemo": "Imagina un caballo que se acerca a su cuidadora, llamada Uma. Repite su nombre con las dos moras う・ま al visualizar las cuatro patas del dibujo. Para ば, asocia 乗馬 con la acción de montar.",
    "hint": "Recuerda el nombre de la cuidadora en la escena del caballo y sus dos moras.",
    "examples": [
      [
        "馬",
        "うま",
        "Caballo"
      ],
      [
        "馬に乗る",
        "うまにのる",
        "Montar a caballo"
      ],
      [
        "競馬",
        "けいば",
        "Carreras de caballos"
      ],
      [
        "馬車",
        "ばしゃ",
        "Carruaje tirado por caballos"
      ],
      [
        "子馬",
        "こうま",
        "Potro"
      ],
      [
        "木馬",
        "もくば",
        "Caballo de madera"
      ],
      [
        "午",
        "うま",
        "Caballo del zodiaco (contraste)"
      ]
    ]
  },
  "駅": {
    "parts": [
      [
        "馬",
        "Caballo; radical izquierdo"
      ],
      [
        "尺",
        "Forma de medida; componente derecho de la grafía moderna"
      ]
    ],
    "primary": "えき",
    "on": "えき",
    "kun": "うまや（lectura histórica, poco habitual）",
    "other": [
      [
        "うまや",
        "Puesto de relevo de caballos; lectura histórica, no se usa para indicar la estación ferroviaria moderna"
      ]
    ],
    "usage": "駅 (えき) es la palabra cotidiana para estación ferroviaria. Para una parada de autobús se usa バス停 (バスてい). 駅前 es el espacio frente a la estación o sus alrededores inmediatos; 駅員 es un empleado de estación. Reutiliza 東口, 西口, 南口 y 北口 para orientarte. En 駅まで歩く, まで indica hasta dónde caminas; 駅で友達に会う indica el lugar del encuentro.",
    "meaningMemo": "Imagina una antigua estación de viaje donde los viajeros cambian de caballo antes de continuar. A la derecha hay una señal para medir la distancia del siguiente tramo. 馬 conserva el recuerdo de los puestos de relevo; 尺 es una forma gráfica de la escritura simplificada, no una explicación del origen del carácter.",
    "readingMemo": "Imagina que llegas a una estación y buscas el EQUIpaje. El inicio de «equipaje» se aproxima a え・き. Relaciona ese sonido con el cartel 駅 que acabas de encontrar.",
    "hint": "Recuerda las primeras sílabas de aquello que llevas en un viaje.",
    "examples": [
      [
        "駅",
        "えき",
        "Estación de tren"
      ],
      [
        "駅員",
        "えきいん",
        "Empleado de estación"
      ],
      [
        "駅長",
        "えきちょう",
        "Jefe de estación"
      ],
      [
        "駅弁",
        "えきべん",
        "Comida en caja vendida en estaciones"
      ],
      [
        "駅の東口",
        "えきのひがしぐち",
        "Salida este de la estación"
      ],
      [
        "駅まで",
        "えきまで",
        "Hasta la estación"
      ],
      [
        "駅で待つ",
        "えきでまつ",
        "Esperar en la estación"
      ],
      [
        "バス停",
        "バスてい",
        "Parada de autobús (contraste)"
      ]
    ]
  },
  "社": {
    "parts": [
      [
        "礻",
        "Variante lateral de 示; altar, ritos"
      ],
      [
        "土",
        "Tierra; suelo"
      ]
    ],
    "primary": "しゃ",
    "on": "しゃ",
    "kun": "やしろ",
    "other": [
      [
        "やしろ",
        "Santuario sintoísta; lectura nativa de 社"
      ],
      [
        "じゃ",
        "Variante sonora en 神社 (じんじゃ), santuario sintoísta"
      ]
    ],
    "usage": "しゃ aparece en 会社 (かいしゃ), empresa, 会社員 (かいしゃいん), empleado de empresa, 社長 (しゃちょう), director o presidente, y 社会 (しゃかい), sociedad. Observa que 会社 y 社会 invierten el orden y no significan lo mismo. 神社 (じんじゃ) es un santuario sintoísta, no un templo budista (寺, てら). 社 (やしろ) también puede significar santuario por sí solo, pero para N5 se priorizan los compuestos de empresa.",
    "meaningMemo": "Imagina un pequeño altar que protege un terreno compartido. Las personas se reúnen allí y forman una comunidad. El altar y la tierra evocan el santuario y te sirven para recordar también la idea de organización. No confundas 礻 con 衤, que pertenece a la familia de ropa.",
    "readingMemo": "Recupera la palabra 会社 que ya estudiaste. Imagina a dos colegas con el nombre de su empresa en una tarjeta. Para leer 社 recuerda la segunda parte de 会社 y su ゃ pequeña. Practica también 社会 para reforzar la lectura en otra posición.",
    "hint": "Recuerda la segunda parte de la palabra de empresa que aprendiste con 会.",
    "examples": [
      [
        "会社",
        "かいしゃ",
        "Empresa"
      ],
      [
        "社会",
        "しゃかい",
        "Sociedad"
      ],
      [
        "社員",
        "しゃいん",
        "Empleado de una empresa"
      ],
      [
        "社長",
        "しゃちょう",
        "Director; presidente de empresa"
      ],
      [
        "本社",
        "ほんしゃ",
        "Sede principal"
      ],
      [
        "入社",
        "にゅうしゃ",
        "Ingresar a una empresa"
      ],
      [
        "神社",
        "じんじゃ",
        "Santuario sintoísta"
      ],
      [
        "社",
        "やしろ",
        "Santuario (lectura nativa)"
      ]
    ]
  },
  "校": {
    "parts": [
      [
        "木",
        "Árbol; madera"
      ],
      [
        "交",
        "Cruce; intercambio"
      ]
    ],
    "primary": "こう",
    "on": "こう（きょう, poco frecuente）",
    "kun": "くら（べる）・かんが（える）・かせ・あぜ（fuera de las lecturas habituales）",
    "other": [
      [
        "こう",
        "Escuelas: 学校 (がっこう), 小学校 (しょうがっこう), 高校 (こうこう). En otros contextos, 校正 (こうせい), corrección de textos."
      ],
      [
        "きょう",
        "Lectura menos frecuente en ciertos compuestos, no prioritaria para esta lección"
      ]
    ],
    "usage": "校 se utiliza sobre todo en compuestos de educación: 学校, 小学校, 中学校, 高校, 校長. Para decir escuela como sustantivo cotidiano usa 学校, no solamente 校. En 学校 y 小学校 aparece っ pequeña por la contracción de 学 (がく → がっ), no porque cambie la lectura de 校. 高校 (こうこう) es la secundaria superior japonesa; 中学校 es la secundaria inferior. 校 también tiene sentidos de revisar o cotejar, por ejemplo 校正, corrección de textos, como vocabulario complementario.",
    "meaningMemo": "Imagina un patio escolar con un árbol donde los estudiantes se cruzan e intercambian ideas. La madera 木 y el cruce 交 te ayudan a recordar 校. 交 también es el componente histórico que da una pista de la lectura こう; la escena de escuela es una mnemotecnia.",
    "readingMemo": "Aprovecha dos palabras que ya conoces: 学校 y 高校. Comparten la misma terminación de vocal o larga. Visualiza la entrada de una escuela y recupera ese sonido, en lugar de memorizar una historia fonética nueva.",
    "hint": "Recuerda la terminación que tienen en común las palabras de escuela y bachillerato.",
    "examples": [
      [
        "小学校",
        "しょうがっこう",
        "Escuela primaria"
      ],
      [
        "中学校",
        "ちゅうがっこう",
        "Escuela secundaria inferior"
      ],
      [
        "高校",
        "こうこう",
        "Escuela secundaria superior; bachillerato"
      ],
      [
        "校長",
        "こうちょう",
        "Director de escuela"
      ],
      [
        "校門",
        "こうもん",
        "Portón de la escuela"
      ],
      [
        "校舎",
        "こうしゃ",
        "Edificio escolar"
      ],
      [
        "休校",
        "きゅうこう",
        "Suspensión de clases"
      ],
      [
        "校正",
        "こうせい",
        "Corrección de textos (complementario)"
      ]
    ]
  },
  "店": {
    "parts": [
      [
        "广",
        "Cubierta de edificio"
      ],
      [
        "占",
        "Pieza que incluye 卜 y 口; componente fonético"
      ]
    ],
    "primary": "みせ",
    "on": "てん",
    "kun": "みせ（たな, menos frecuente）",
    "other": [
      [
        "てん",
        "喫茶店 (きっさてん), cafetería; 書店 (しょてん), librería; 店員 (てんいん), dependiente"
      ],
      [
        "たな",
        "Lectura histórica o en palabras como 店子 (たなこ), inquilino; no prioritaria"
      ]
    ],
    "usage": "店 (みせ) es tienda, local o establecimiento. お店 (おみせ) es una forma frecuente y cortés. てん se usa en nombres de comercios y ocupaciones: 喫茶店, 書店, 店員, 店長. 本屋 (ほんや) y 書店 son formas de decir librería, con registros algo diferentes. Para comprar algo en una tienda usa 店で買う; para ir a ella, 店に行く o 店へ行く. No confundas 店員 (dependiente) con 駅員 (empleado de estación).",
    "meaningMemo": "Imagina una tienda con una cubierta amplia y un mostrador rectangular donde están expuestos los productos. El techo y el mostrador te ayudan a reconocer la figura. El mostrador es una asociación visual: el componente real es 占.",
    "readingMemo": "Imagina que entras en una tienda y dices «MI SElección está aquí». MI-SE te recuerda み・せ. Para てん, recuerda el final de la palabra de cafetería.",
    "hint": "Recuerda las sílabas iniciales de la frase de elegir productos en la tienda.",
    "examples": [
      [
        "店",
        "みせ",
        "Tienda; establecimiento"
      ],
      [
        "お店",
        "おみせ",
        "Tienda (forma cortés)"
      ],
      [
        "店員",
        "てんいん",
        "Dependiente; empleado de tienda"
      ],
      [
        "店長",
        "てんちょう",
        "Encargado de tienda"
      ],
      [
        "書店",
        "しょてん",
        "Librería"
      ],
      [
        "本屋",
        "ほんや",
        "Librería (forma cotidiana)"
      ],
      [
        "開店",
        "かいてん",
        "Apertura de un comercio"
      ],
      [
        "閉店",
        "へいてん",
        "Cierre de un comercio"
      ],
      [
        "喫茶店",
        "きっさてん",
        "Cafetería"
      ]
    ]
  },
  "銀": {
    "parts": [
      [
        "金",
        "Metal; oro; dinero"
      ],
      [
        "艮",
        "Componente fonético, semejante a la forma inferior de 良"
      ]
    ],
    "primary": "ぎん",
    "on": "ぎん",
    "kun": "しろがね（literaria, fuera de las lecturas habituales）",
    "other": [
      [
        "しろがね",
        "Nombre tradicional o literario de la plata; se prioriza ぎん"
      ]
    ],
    "usage": "銀 (ぎん) es plata como metal. 金 (きん) es oro; お金 (おかね) significa dinero. 銀行 (ぎんこう) es banco, no literalmente un lugar donde solo se guarda plata. 銀色 (ぎんいろ) significa color plateado, 銀貨 una moneda de plata y 銀箔 una lámina de plata, término útil en trabajos de patrimonio. しろがね es una lectura tradicional o literaria. Aprende la combinación 銀行 como una palabra, no ぎんいく.",
    "meaningMemo": "Imagina una joya de plata colocada al lado de una pieza metálica. La parte izquierda indica la familia de los metales; en la derecha reconoce 艮, que ya viste en 良, pero sin su punto superior. Es una asociación visual para distinguir 銀 de otros metales.",
    "readingMemo": "Recupera la primera parte de 銀行, una palabra ya aprendida. Imagina una moneda de plata que depositas en un banco. El metal y el lugar comparten el sonido inicial ぎん, con una nasal final. Practica luego 銀色 para recuperar el mismo sonido en otro contexto.",
    "hint": "Recuerda la primera parte de la palabra japonesa de banco y su nasal final.",
    "examples": [
      [
        "銀",
        "ぎん",
        "Plata (metal)"
      ],
      [
        "銀色",
        "ぎんいろ",
        "Color plateado"
      ],
      [
        "銀行員",
        "ぎんこういん",
        "Empleado bancario"
      ],
      [
        "銀貨",
        "ぎんか",
        "Moneda de plata"
      ],
      [
        "銀箔",
        "ぎんぱく",
        "Lámina o pan de plata"
      ],
      [
        "銀河",
        "ぎんが",
        "Galaxia; Vía Láctea según el contexto"
      ],
      [
        "金",
        "きん",
        "Oro (contraste)"
      ]
    ]
  },
  "病": {
    "parts": [
      [
        "疒",
        "Radical asociado a enfermedad; cubierta lateral"
      ],
      [
        "丙",
        "Componente fonético; tercero de los troncos celestes"
      ]
    ],
    "primary": "びょう",
    "on": "びょう・へい",
    "kun": "や（む）・やまい",
    "other": [
      [
        "やまい",
        "病 (やまい), enfermedad o dolencia; registro generalmente menos cotidiano que 病気"
      ],
      [
        "や（む）",
        "病む (やむ), padecer una enfermedad"
      ],
      [
        "へい",
        "疾病 (しっぺい), enfermedad en registro técnico, con variante sonora"
      ]
    ],
    "usage": "びょう es la lectura prioritaria en 病気 (びょうき), enfermedad, y 病院 (びょういん), hospital. 病気です puede indicar que alguien está enfermo; 病気になる, enfermarse. 体の調子が悪い (からだのちょうしがわるい) indica que alguien no se siente bien. 病 (やまい) es otra palabra para enfermedad, de uso más literario o formal. 病む se lee やむ, no びょうむ. No confundas 病気 con 病院: la primera es el estado y la segunda un lugar.",
    "meaningMemo": "Imagina a una persona enferma descansando bajo una cubierta, con pequeñas marcas a un lado que recuerdan síntomas. La figura de la derecha te ayuda a completar la forma. 疒 es la pista más útil para reconocer esta familia; 丙 no significa enfermedad por sí solo.",
    "readingMemo": "Aprende juntos 病気 y 病院. Los dos comienzan con el mismo sonido, que tiene una ょ pequeña y una vocal larga. Imagina que una persona enferma va a un hospital; la misma escena enlaza los significados y la lectura.",
    "hint": "Recuerda el inicio compartido de las palabras de enfermedad y hospital; no olvides la vocal larga.",
    "examples": [
      [
        "病院",
        "びょういん",
        "Hospital"
      ],
      [
        "病気になる",
        "びょうきになる",
        "Enfermarse"
      ],
      [
        "病気の人",
        "びょうきのひと",
        "Persona enferma"
      ],
      [
        "病",
        "やまい",
        "Enfermedad (lectura nativa)"
      ],
      [
        "病む",
        "やむ",
        "Padecer; enfermar"
      ],
      [
        "病人",
        "びょうにん",
        "Persona enferma"
      ],
      [
        "看病",
        "かんびょう",
        "Cuidar a una persona enferma"
      ],
      [
        "元気",
        "げんき",
        "Estar bien; tener energía (contraste)"
      ]
    ]
  },
  "院": {
    "parts": [
      [
        "阝",
        "Variante izquierda de 阜; colina, terreno"
      ],
      [
        "完",
        "Componente derecho, formado por 宀 sobre 元"
      ]
    ],
    "primary": "いん",
    "on": "いん",
    "kun": "かき・かこい（lecturas antiguas o poco habituales）",
    "other": [
      [
        "かき・かこい",
        "Cerca o recinto, lecturas antiguas o poco frecuentes. Para las instituciones modernas se prioriza いん."
      ]
    ],
    "usage": "院 aparece principalmente como componente de palabras para instituciones o recintos: 病院 (びょういん), hospital; 医院 (いいん), clínica o consultorio; 大学院 (だいがくいん), escuela de posgrado; 寺院 (じいん), templo budista. 美容院 (びよういん) es peluquería o salón de belleza: distingue su びよう de びょう en 病院, donde hay ょ pequeña. 院 por sí solo no es el sustantivo habitual para decir hospital. 入院 (にゅういん) es ingresar en un hospital; 退院 (たいいん) es recibir el alta. La variante 阝 a la izquierda representa 阜, mientras a la derecha representa 邑; son radicales distintos.",
    "meaningMemo": "Imagina un recinto institucional junto a una colina. Dentro del recinto hay un edificio con techo y una figura humana de la que reconoces 元. Reutiliza los componentes conocidos para recordar 院. Es una ayuda visual, no una explicación literal de sus orígenes.",
    "readingMemo": "La palabra inglesa INstitution y la española INstitución comienzan con un sonido cercano a いん. Imagínate entrando en una institución y recuerda la última parte de 病院. La nasal es una mora separada: い・ん.",
    "hint": "Recuerda la primera sílaba de institución y la nasal final de la lectura japonesa.",
    "examples": [
      [
        "医院",
        "いいん",
        "Clínica; consultorio"
      ],
      [
        "入院",
        "にゅういん",
        "Ingreso hospitalario"
      ],
      [
        "退院",
        "たいいん",
        "Alta hospitalaria"
      ],
      [
        "院長",
        "いんちょう",
        "Director de una institución, por ejemplo un hospital"
      ],
      [
        "大学院",
        "だいがくいん",
        "Escuela de posgrado"
      ],
      [
        "大学院生",
        "だいがくいんせい",
        "Estudiante de posgrado"
      ],
      [
        "美容院",
        "びよういん",
        "Peluquería; salón de belleza"
      ],
      [
        "寺院",
        "じいん",
        "Templo budista"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "馬": {
    "n": 187,
    "strokes": 10,
    "name": "うま・うまへん",
    "roman": "uma / umahen",
    "meaning": "Caballo",
    "description": "Silueta estilizada de un caballo. Como radical izquierdo aparece comprimido. Algunos integrantes conservan relaciones con caballos, transporte o desplazamiento; no todos significan literalmente caballo.",
    "examples": [
      [
        "馬",
        "caballo"
      ],
      [
        "駅",
        "estación"
      ],
      [
        "駐",
        "detenerse; estacionar"
      ],
      [
        "騎",
        "montar"
      ],
      [
        "駆",
        "correr; galopar"
      ]
    ]
  },
  "示": {
    "n": 113,
    "strokes": 5,
    "name": "しめす・しめすへん",
    "roman": "shimesu / shimesuhen",
    "meaning": "Altar · ritos · asuntos religiosos",
    "description": "El radical clásico 示 se escribe con cinco trazos; su variante lateral 礻 suele tener cuatro en japonés moderno. Se asocia a ritos, plegarias y divinidades. Distingue 礻 de 衤, radical de ropa con cinco trazos.",
    "examples": [
      [
        "示",
        "mostrar"
      ],
      [
        "社",
        "organización; santuario"
      ],
      [
        "神",
        "divinidad"
      ],
      [
        "礼",
        "cortesía; rito"
      ],
      [
        "祝",
        "celebrar"
      ],
      [
        "祈",
        "rezar"
      ]
    ]
  },
  "疒": {
    "n": 104,
    "strokes": 5,
    "name": "やまいだれ",
    "roman": "yamaidare",
    "meaning": "Enfermedad · dolencia",
    "description": "Una cubierta que rodea la parte superior y la izquierda, con dos pequeñas marcas laterales. Se usa en muchos caracteres relacionados con enfermedades, síntomas y estados del cuerpo.",
    "examples": [
      [
        "病",
        "enfermedad"
      ],
      [
        "痛",
        "dolor"
      ],
      [
        "疲",
        "cansancio"
      ],
      [
        "症",
        "síntoma"
      ],
      [
        "療",
        "tratamiento"
      ],
      [
        "疫",
        "epidemia"
      ]
    ]
  },
  "阜": {
    "n": 170,
    "strokes": 8,
    "name": "おか・こざとへん",
    "roman": "oka / kozato hen",
    "meaning": "Colina · terreno",
    "description": "El radical clásico 阜 tiene ocho trazos; su variante lateral izquierda 阝 tiene tres. Aparece en caracteres de relieve, lugares y recintos. No confundas esta variante con 阝 a la derecha, que representa 邑 y recibe el nombre おおざと.",
    "examples": [
      [
        "院",
        "institución"
      ],
      [
        "階",
        "escalón; piso"
      ],
      [
        "降",
        "descender"
      ],
      [
        "陸",
        "tierra firme"
      ],
      [
        "陽",
        "sol; lado soleado"
      ],
      [
        "防",
        "proteger"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "馬": {
    "rad": "馬",
    "loc": "Todo el carácter constituye el radical n.º 187. En 駅 se comprime a la izquierda, donde se llama うまへん.",
    "source": "https://www.kanjipedia.jp/kanji/0005542700",
    "components": [
      [
        "馬",
        "Silueta de un caballo, radical completo",
        "Radical de diccionario de 馬."
      ]
    ]
  },
  "駅": {
    "rad": "馬",
    "loc": "馬 es el radical izquierdo de diez trazos. 尺 es el componente derecho de la forma japonesa moderna; la forma tradicional 驛 contenía 睪.",
    "source": "https://www.kanjipedia.jp/kanji/0000419400",
    "components": [
      [
        "馬",
        "Caballo; radical izquierdo",
        "Radical de diccionario de 駅."
      ],
      [
        "尺",
        "Forma de medida; componente derecho de la grafía moderna",
        "Componente de la grafía japonesa simplificada de 駅."
      ]
    ]
  },
  "社": {
    "rad": "示",
    "loc": "礻 es la variante izquierda de 示, radical clásico n.º 113. En 社 tiene cuatro trazos; 土 es el componente derecho y no su radical de índice.",
    "source": "https://www.kanjipedia.jp/kanji/0002966000",
    "components": [
      [
        "礻",
        "Variante lateral de 示; altar, ritos",
        "Radical de diccionario de 社 (variante gráfica)."
      ],
      [
        "土",
        "Tierra; suelo",
        "Radical n.º 32 en otros caracteres; aquí es un componente."
      ]
    ]
  },
  "校": {
    "rad": "木",
    "loc": "木 es el radical izquierdo de cuatro trazos. 交, a la derecha, es el componente fonético. No clasifiques 校 por 交.",
    "source": "https://www.kanjipedia.jp/kanji/0002236900",
    "components": [
      [
        "木",
        "Árbol; madera",
        "Radical de diccionario de 校."
      ],
      [
        "交",
        "Cruce; intercambio",
        "Componente fonético histórico de 校."
      ]
    ]
  },
  "店": {
    "rad": "广",
    "loc": "广 es el radical de tres trazos que cubre el carácter, como en 広. 占 es la pieza interior; 口 no es el radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0005052100",
    "components": [
      [
        "广",
        "Cubierta de edificio",
        "Radical de diccionario de 店."
      ],
      [
        "占",
        "Pieza que incluye 卜 y 口; componente fonético",
        "Componente fonético histórico de 店."
      ]
    ]
  },
  "銀": {
    "rad": "金",
    "loc": "金 es el radical izquierdo de ocho trazos. 艮, de seis trazos, es el componente fonético histórico de 銀; no significa necesariamente bueno.",
    "source": "https://www.kanjipedia.jp/kanji/0001648300",
    "components": [
      [
        "金",
        "Metal; oro; dinero",
        "Radical de diccionario de 銀."
      ],
      [
        "艮",
        "Componente fonético, semejante a la forma inferior de 良",
        "Componente fonético histórico de 銀."
      ]
    ]
  },
  "病": {
    "rad": "疒",
    "loc": "疒, radical n.º 104, tiene cinco trazos y rodea la parte superior e izquierda. Se denomina やまいだれ. 丙 es el componente fonético interior.",
    "source": "https://www.kanjipedia.jp/kanji/0005957400",
    "components": [
      [
        "疒",
        "Radical asociado a enfermedad; cubierta lateral",
        "Radical de diccionario de 病."
      ],
      [
        "丙",
        "Componente fonético; tercero de los troncos celestes",
        "Componente fonético histórico de 病."
      ]
    ]
  },
  "院": {
    "rad": "阜",
    "loc": "阝 a la izquierda es la variante de tres trazos del radical clásico 阜 (n.º 170, ocho trazos). En cambio, 阝 a la derecha representa 邑 (n.º 163), como en 都 y 部. 完 es el componente derecho de 院.",
    "source": "https://www.kanjipedia.jp/kanji/0000286800",
    "components": [
      [
        "阝",
        "Variante izquierda de 阜; colina, terreno",
        "Radical de diccionario de 院 (variante gráfica)."
      ],
      [
        "完",
        "Componente derecho, formado por 宀 sobre 元",
        "Componente fonético histórico de 院."
      ]
    ]
  }
});
/* Lección 15: lecturas, significados y radicales contrastados con Kanjipedia; clasificación de 売 y 書 contrastada también con Jitenon. Trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. Mnemotecnias y oraciones originales en español, diferenciadas de la etimología. */
Object.assign(KANJIVG_STROKES,{"休":{"paths":["M35,16.5c0.25,1.75,0.25,4.25-0.88,6.8C28.91,35.01,22.37,46.02,10.5,60.29","M26.28,42.5c0.72,1.25,1.26,3.48,1.26,4.75c0,12.75-0.07,29.88-0.26,42.25c-0.02,1.54-0.04,2.97-0.04,4.25","M37.65,38.83c2.45,0.97,5.18,0.75,7.73,0.54c11.76-0.97,24.94-3.35,37.49-4.01c2.65-0.14,5.39-0.22,7.99,0.39","M61.43,14c0.82,0.75,1.87,2.12,1.87,3.7c0,8.8,0.05,53.72-0.12,72.05c-0.03,2.88-0.06,4.91-0.08,5.75","M62.43,38.32c0,2.18-1.1,4.31-1.9,6.04C54.57,57.4,44.96,71.84,35,78.75","M64.12,38.08c4.45,8.37,16.21,25.33,24.99,33.19c1.96,1.76,4.35,4.18,6.9,5"],"sha":"66a734a789cd36c5a6a76809bc21f48c11779ebd","source":"kanji/04f11.svg"},"走":{"paths":["M30.13,28.92c1.62,0.38,4.6,0.57,6.21,0.38C47.25,28,60.75,26,70.08,25.16c2.69-0.24,4.32,0.18,5.67,0.37","M52.01,12.37c1.25,1.25,2.05,2.85,2.05,5.01c0,4.58-0.06,25.5-0.06,26.37","M15.13,48.05c2.29,0.69,6.48,0.95,8.77,0.69c24.84-2.74,36-4.24,60.98-6.45c3.79-0.33,6.35,0.08,8.25,0.43","M53.12,49c1.13,1.13,1.78,3.13,1.78,4.75c0,6.38-0.15,21.5-0.15,27","M56.5,63.5c7.75-1,15.25-2.09,17.84-2.09c1.57,0,2.5,0.18,3.29,0.37","M36.75,60.25c0.11,1.43-0.01,2.77-0.41,4.15c-2.01,6.95-8.97,19.48-20.84,28.1","M33.75,73.5c10.2,2.44,40.07,16.59,49.72,18.89C86.44,93.1,90.1,93.73,93,94"],"sha":"e0d4f51bd45f396f760c7ce4632a13ca1645f2e1","source":"kanji/08d70.svg"},"起":{"paths":["M18.2,31.55c1.62,0.35,3.24,0.42,4.86,0.23c7.72-0.7,16-1.96,21.56-2.73c1.71-0.3,3.44-0.35,5.19-0.13","M34.09,14.62c0.83,0.83,1.33,2.03,1.33,3.89c0,10.25-0.02,23.2-0.02,26.25","M13.35,47.95c1.36,0.55,3.85,0.74,5.23,0.55c7.37-1,19.26-3.12,27.17-4c2.25-0.25,4.04-0.23,6.5,0.17","M34.55,49.25c0.97,0.97,1.47,2.25,1.47,3.75c0,3.68-0.06,19.67-0.06,24.75","M37.16,63.5c4.51-0.5,9.58-1.59,11.61-1.84c1.35-0.16,2.63-0.07,3.22,0.12","M24.9,63c0.2,1.3,0.1,2.56-0.3,3.77c-1.85,6.61-6.42,18.33-14.1,26.48","M23.6,75.25c11.51,2.08,40.24,13.29,55.89,16.38c3.34,0.66,7.48,1.15,10.76,1.37","M59.56,25.67c2.19,0.46,3.71,0.38,5.3,0.2c4.31-0.48,13.11-2.22,19.52-3.16c2.75-0.4,4.21,1.43,3.83,3.36c-0.59,3.05-2.09,6.92-3.65,14.89","M60.25,44.62c1.5,0.25,2.81,0.34,4.24,0.21c5.01-0.46,12.59-1.88,17.41-2.49c1.82-0.23,2.97-0.1,4.09,0.13","M61.49,45.21c0.9,0.9,1.56,2.03,1.55,4c-0.02,5.18-0.36,8.78-0.36,12.04c0,11.25,0.7,12.04,16.25,12.04c13.2,0,13.57-1.54,13.57-9.28"],"sha":"c7f584a0cb29d4858899d97c18746d5784f184b5","source":"kanji/08d77.svg"},"貝":{"paths":["M31.75,17.8c1.16,1.16,1.68,2.84,1.68,4.63c0,1.49-0.18,33.31-0.18,48.31c0,3.5-0.07,3.62-0.07,6.5","M33.82,19.85c7.3-0.73,30.8-3.48,37.67-4.11c2.94-0.27,4.51,1,4.51,3.66c0,3.09-0.5,32.69-0.74,47.84c-0.08,4.93-0.13,8.28-0.13,8.6","M34.76,38.26c8.99-1.26,33.57-3.64,39.78-3.64","M34.82,55.24c10.93-0.99,27.93-2.99,39.51-3.18","M34.57,73.74C45.5,73,64.12,71.05,74.08,71.05","M41.95,80.5c0.55,1.41-0.42,3.3-1.5,4.33C37.17,87.94,28.56,94.07,22,97.75","M65.75,80C72.78,84.75,81.08,93.35,83,97.5"],"sha":"43808fe65b0de60c433291664ff3f36f7f1bd229","source":"kanji/08c9d.svg"},"買":{"paths":["M20.5,14.64c0.49,0.49,1.44,1.59,1.66,2.43c1.09,4.17,1.51,6.88,2.4,11.91c0.2,1.15,0.39,2.26,0.55,3.26","M23.25,16.2c15.2-1.38,58.15-3.72,64.01-4.22c2.74-0.23,4.12,1.39,3.32,3.95c-1.08,3.44-1.82,5.56-3.62,10.4c-0.38,1.02-0.87,1.99-1.32,2.94","M43.25,16.5c0.75,0.75,0.68,1.25,0.85,2.27c0.6,3.64,1.21,7.47,1.4,9.23","M66.25,14.5c0.5,0.75,0.42,2.03,0.29,3.01c-0.54,4.37-0.79,6.62-1.29,9.24","M26.3,30.62c8.83-0.74,51.2-3.49,59.17-3.65","M34.7,38.87c1.09,1.09,1.57,2.82,1.57,4.01c0,1.2,0.07,32.68,0.07,33.28s-0.07,2.47-0.07,3.8","M37.02,40.77c8.15-0.63,32.05-3.03,34.84-3.03c2.89,0,4.19,1.26,4.19,3.7c0,2.44-0.08,19.9-0.06,33.08c0,1.35,0.04,2.86,0.04,4.34","M37.53,52.38c5.97-0.26,31.44-2.43,37.25-2.43","M37.5,64.75C46.25,64,65,62.5,74.59,62.1","M37.76,76.86c8.24-0.48,27.49-1.73,36.87-2.04","M43.77,83c0.23,1.5-0.38,2.82-1.5,3.83C38.75,90,30.5,95.5,21.5,99","M69.84,83.97C75,87.91,80.38,94.38,82.5,98.5"],"sha":"f09ad4272cba05e95d1a5aad19a4904d6e2b0e98","source":"kanji/08cb7.svg"},"売":{"paths":["M28.63,24.35c1.4,0.29,2.87,0.9,5.36,0.79C44.78,24.68,60,22.5,72.74,21.61c2.32-0.16,3.97-0.11,5.14,0.04","M52.42,9.25c1.1,1.1,1.93,2.75,1.93,4.52c0,6.51-0.05,16.19-0.05,23.58","M31.98,38.99c2.15,0.51,4.46,0.83,6.03,0.68c8.25-0.77,20.27-2.27,31.74-3.54c2.41-0.26,4.62-0.4,7.01-0.23","M18.62,52.5c-0.15,3.86-3.63,14.45-4.88,16.75","M19.75,54.73C40.38,52,69,49,86.69,48.5C99.5,48.14,88.5,57.88,85.5,60","M41.25,62.5c0.37,1.12,0.29,2.43,0.16,3.65C40.25,77,35,90.25,25.64,97.65","M59.49,58.87c1.07,1.07,1.38,2.59,1.38,4.43c0,6.08-0.2,12.57-0.2,19.45c0,14,2.09,14.77,13.59,14.77c13,0,13.63-1.39,13.63-9.62"],"sha":"16496ac95c3fc7e8e339f653709bb4817895992f","source":"kanji/058f2.svg"},"読":{"paths":["M22.38,14.75c2.25,1.63,5.81,6.71,6.37,9.25","M10.37,33.08c1.61,0.48,3.62,0.35,5.27,0.14c5.96-0.76,13.52-1.42,20.1-2.38c1.5-0.22,3.09-0.43,4.6-0.16","M16.23,46.31c1.17,0.37,2.73,0.18,3.93-0.01c3.99-0.62,8.33-1.2,11.58-1.97c1.35-0.32,3.26-0.58,4.65-0.58","M16.73,58.58c1.02,0.35,2.46,0.15,3.53,0.04c3.8-0.4,9.57-1.17,12.55-1.77c1.45-0.29,2.94-0.48,4.22-0.14","M15.64,70.4c0.71,0.61,1.08,1.37,1.12,2.29c0.79,3.76,1.71,9.85,2.52,15.05c0.16,1.05,0.32,2.06,0.48,3","M17.75,72.05c6.09-0.91,11.59-1.7,17.42-2.67c1.7-0.28,2.73,1.3,2.49,2.58c-0.85,4.46-1.61,6.91-2.88,12.78","M20.47,88.3c4.06-0.46,7.76-1.19,12.79-1.92c0.92-0.13,1.88-0.26,2.9-0.39","M46.37,26.71c2.31,0.59,4.67,0.42,7,0.15c9.97-1.14,21.82-2.23,29.77-3.06c2.36-0.25,4.38-0.21,6.71,0.14","M65.76,13.25c1.06,1.06,1.59,2.08,1.59,3.25c0,8.5-0.07,17.03-0.19,20.46","M52.53,38.58c2.22,0.42,4.15,0.3,5.98,0.08C64,38,71.21,37.1,78,36.47c1.61-0.15,3.63-0.29,5.23,0.04","M46.14,48.1c-0.11,3.93-1.7,12-2.6,14.35","M47,49.96c11.42-1.27,28-3.71,41.35-4.28c9.15-0.39,0.43,7.14-0.74,8.35","M59.49,59.25c0.5,1.52,0.71,3.09,0.29,4.83c-2.76,11.61-6.54,22.94-15.26,30.61","M71.64,56.26c1.11,1.24,1.65,2.67,1.69,4.37c0.11,4.62-0.13,16.99-0.13,24.62c0,9.5,0.8,10.52,11.3,10.52c11,0,11.38-1.02,11.38-7.31"],"sha":"e9ff894ae3c39b4da24f18129a78e2b40364efb7","source":"kanji/08aad.svg"},"書":{"paths":["M30.74,20.63c2.01,0.49,3.84,0.58,5.91,0.39c9.45-0.89,28.54-2.97,37.54-3.64c2.92-0.22,4.18,1.24,3.66,3.55c-0.4,1.76-2.56,9.62-3.88,16.56","M11.89,32.34c3.17,0.66,5.87,0.47,9.58,0.19c20.16-1.52,48.41-3.9,67.91-4.64c4.08-0.16,7.07,0.26,8.91,0.59","M29.86,41.38c1.64,0.49,3.39,0.52,4.84,0.44c9.67-0.57,27.55-2.07,37.43-2.85c1.93-0.15,3.14-0.08,4.59,0.07","M30.04,52.06c1.47,0.26,3.65,0.54,5.12,0.43c12.34-0.98,25.59-2.23,36.78-3.31c2.43-0.23,4.41-0.19,5.63-0.07","M17,63.44c2,0.58,5.67,0.57,7.66,0.41c20.78-1.7,42.92-3.93,61.09-4.48c3.33-0.1,5.33,0.15,6.99,0.42","M52.69,9.52c1.33,1.33,1.95,2.98,1.95,4.71c0,5.67,0.22,33.72,0.31,45.77","M31.25,71.75c0.43,0.46,1.24,1.44,1.43,2.7c1.11,7.42,2.22,14.33,3.18,20.74c0.18,1.2,0.34,2.38,0.49,3.57","M33.75,73.75c14.98-2.05,36.1-3.71,44.41-4.26c3.33-0.22,5.09,1.76,4.6,4.33c-0.99,5.22-2.01,11.55-3.81,19.41c-0.3,1.31-0.74,2.55-1.15,3.72","M35.5,83.75C46.79,83.03,65.75,81.5,80.25,81","M37.25,95.25c10.7-0.68,26.5-1.38,40.5-2"],"sha":"e935f73ab8934f4cba39f29849b2f7605cf9c104","source":"kanji/066f8.svg"}});
Object.assign(KANJI_DETAILS,{
  "休": {
    "parts": [
      [
        "亻",
        "Persona, variante de 人"
      ],
      [
        "木",
        "Árbol"
      ]
    ],
    "primary": "やす（む）",
    "on": "きゅう",
    "kun": "やす（む）・やす（まる）・やす（める）",
    "other": [
      [
        "やす（み）",
        "休み (やすみ), descanso, día libre o vacaciones"
      ],
      [
        "やす（める）",
        "休める (やすめる), dejar descansar o aliviar; también forma potencial de 休む"
      ],
      [
        "やす（まる）",
        "休まる (やすまる), descansar o encontrar alivio"
      ],
      [
        "きゅう",
        "休日 (きゅうじつ), día libre; 休憩 (きゅうけい), pausa"
      ]
    ],
    "usage": "休む (やすむ) es descansar, tomarse un día libre o faltar a una actividad. 休み es descanso, día libre o vacaciones; お休みなさい (おやすみなさい) es buenas noches al despedirse antes de dormir. 休む es del grupo I: 休みます (やすみます), 休まない (やすまない), 休んで (やすんで), 休んだ (やすんだ). 休憩する significa hacer una pausa. No confundas 休む con 寝る (ねる), acostarse o dormir.",
    "meaningMemo": "Imagina a una persona que se sienta a la sombra de un árbol después de caminar. La persona y el árbol juntos recuerdan el descanso. Esta asociación coincide con una explicación tradicional de la formación de 休.",
    "readingMemo": "Recupera el sonido inicial de 安い, que ya conoces: imagina que después de encontrar una oferta barata puedes descansar. Comparten las primeras dos moras, pero 休む termina en む. Memoriza también 休み como sustantivo.",
    "hint": "Recuerda el comienzo de 安い y la terminación de un verbo del grupo I que usa んで en la forma て.",
    "examples": [
      [
        "休む",
        "やすむ",
        "Descansar; ausentarse"
      ],
      [
        "休みます",
        "やすみます",
        "Descansar, forma cortés"
      ],
      [
        "休んで",
        "やすんで",
        "Descansar, forma て"
      ],
      [
        "休まない",
        "やすまない",
        "No descansar"
      ],
      [
        "夏休み",
        "なつやすみ",
        "Vacaciones de verano"
      ],
      [
        "休日",
        "きゅうじつ",
        "Día libre; festivo"
      ],
      [
        "休憩",
        "きゅうけい",
        "Pausa; descanso"
      ],
      [
        "お休みなさい",
        "おやすみなさい",
        "Buenas noches"
      ]
    ]
  },
  "走": {
    "parts": [
      [
        "土",
        "Forma superior semejante a 土"
      ],
      [
        "",
        "Trazos inferiores que sugieren piernas en movimiento"
      ]
    ],
    "primary": "はし（る）",
    "on": "そう",
    "kun": "はし（る）",
    "other": [
      [
        "そう",
        "走行 (そうこう), circulación o desplazamiento; 競走 (きょうそう), carrera competitiva"
      ]
    ],
    "usage": "走る (はしる) significa correr; también se usa para vehículos que circulan. Es del grupo I, aunque termina en る: 走ります (はしります), 走らない (はしらない), 走って (はしって), 走った (はしった). No se dice はして. Puedes usar 公園を走る (こうえんをはしる), correr por el parque, o 公園で走る, correr en el parque. Distingue 歩く (あるく), caminar. ごちそうさま suele escribirse en kana; 御馳走 contiene 走 pero se aprende como palabra completa.",
    "meaningMemo": "Imagina a una persona que se impulsa desde el suelo y estira las piernas para correr. Sigue la línea inferior que sale hacia la derecha, como el movimiento de una zancada. Es una ayuda visual basada en la forma.",
    "readingMemo": "Imagina un corredor que atraviesa un puente: 橋 (はし) comparte el sonido de las dos primeras moras de 走る. Añade la terminación る para el verbo. Aprende el sonido con una escena de movimiento, no como una traducción literal del puente.",
    "hint": "Recuerda la palabra japonesa para puente y la terminación del verbo de movimiento.",
    "examples": [
      [
        "走る",
        "はしる",
        "Correr"
      ],
      [
        "走ります",
        "はしります",
        "Correr, forma cortés"
      ],
      [
        "走らない",
        "はしらない",
        "No correr"
      ],
      [
        "走った",
        "はしった",
        "Corrió"
      ],
      [
        "公園を走る",
        "こうえんをはしる",
        "Correr por el parque"
      ],
      [
        "走行",
        "そうこう",
        "Circulación; desplazamiento"
      ],
      [
        "競走",
        "きょうそう",
        "Carrera competitiva"
      ],
      [
        "歩く",
        "あるく",
        "Caminar (contraste)"
      ]
    ]
  },
  "起": {
    "parts": [
      [
        "走",
        "Correr; desplazarse"
      ],
      [
        "己",
        "Componente derecho, pista fonética de la grafía moderna"
      ]
    ],
    "primary": "お（きる）",
    "on": "き",
    "kun": "お（きる）・お（こる）・お（こす）",
    "other": [
      [
        "お（こす）",
        "起こす (おこす), despertar o levantar a alguien; provocar algo"
      ],
      [
        "お（こる）",
        "起こる (おこる), ocurrir o suceder"
      ],
      [
        "き",
        "起床 (きしょう), levantarse de la cama; 起立 (きりつ), ponerse de pie"
      ]
    ],
    "usage": "起きる es despertarse o levantarse, también ocurrir en ciertos contextos. Es del grupo II: 起きます (おきます), 起きない (おきない), 起きて (おきて), 起きた (おきた). 起こす es despertar a alguien o provocar algo, del grupo I: 起こします, 起こさない, 起こして. 起こる significa ocurrir: 事故が起こる, ocurre un accidente. 起こる y 怒る se leen おこる pero este último significa enfadarse. Contrasta 起きる con 寝る, acostarse o dormir.",
    "meaningMemo": "Imagina que suena el despertador y alguien se incorpora de golpe antes de salir corriendo. El movimiento de 走 y el trazo curvo de 己 te ayudan a reconstruir 起. La historia es una ayuda mnemotécnica.",
    "readingMemo": "Recupera 早起き de la lección 12. Su última parte es la base de 起きる. Vincula ese sonido con una alarma que te hace levantar temprano y añade る.",
    "hint": "Recuerda la parte final de la palabra madrugar que estudiaste con 早, y completa el verbo.",
    "examples": [
      [
        "起きる",
        "おきる",
        "Despertarse; levantarse"
      ],
      [
        "起きます",
        "おきます",
        "Levantarse, forma cortés"
      ],
      [
        "起きて",
        "おきて",
        "Levántate; forma て"
      ],
      [
        "起きない",
        "おきない",
        "No levantarse"
      ],
      [
        "早起き",
        "はやおき",
        "Madrugar"
      ],
      [
        "起こる",
        "おこる",
        "Ocurrir"
      ],
      [
        "起床",
        "きしょう",
        "Levantarse de la cama"
      ],
      [
        "起立",
        "きりつ",
        "Ponerse de pie"
      ],
      [
        "起源",
        "きげん",
        "Origen (complementario)"
      ]
    ]
  },
  "貝": {
    "parts": [
      [
        "貝",
        "Silueta estilizada de una concha marina"
      ]
    ],
    "primary": "かい",
    "on": "ばい（lectura fuera de las habituales）",
    "kun": "かい",
    "other": [
      [
        "がい",
        "Variante sonora en compuestos como 赤貝 (あかがい), un tipo de molusco"
      ],
      [
        "ばい",
        "Lectura china poco frecuente; 貝貨 (ばいか), moneda de concha"
      ]
    ],
    "usage": "貝 (かい) puede referirse a una concha o a un molusco con concha. 貝殻 (かいがら) especifica la concha o caparazón. En 赤貝 aparece がい por sonorización. El radical 貝 se relaciona históricamente con objetos valiosos y comercio; aparece en 買, 費, 財 y otros caracteres. No significa que todos ellos se refieran literalmente a moluscos.",
    "meaningMemo": "Imagina una concha marina vista de frente: su parte rectangular recuerda el caparazón y las dos marcas de abajo, su abertura. Las conchas se utilizaron antiguamente como objetos de intercambio; esa conexión histórica explica por qué 貝 aparece en muchos caracteres vinculados a dinero y comercio.",
    "readingMemo": "Imagina que recoges una concha y se la das a una amistad llamada Kai. Su nombre coincide aproximadamente con las dos moras de esta lectura. Practica con una concha real o una imagen mental y distingue 貝 de 買う, que tiene un sonido parecido en la forma 買い.",
    "hint": "Recuerda el nombre de la amistad que recibe la concha, de dos moras.",
    "examples": [
      [
        "貝",
        "かい",
        "Concha; molusco"
      ],
      [
        "貝を拾う",
        "かいをひろう",
        "Recoger conchas"
      ],
      [
        "貝塚",
        "かいづか",
        "Conchero arqueológico"
      ],
      [
        "赤貝",
        "あかがい",
        "Un tipo de molusco bivalvo"
      ],
      [
        "貝柱",
        "かいばしら",
        "Músculo de un molusco bivalvo"
      ],
      [
        "貝貨",
        "ばいか",
        "Moneda de concha (complementario)"
      ]
    ]
  },
  "買": {
    "parts": [
      [
        "罒",
        "Forma de red, variante de 网"
      ],
      [
        "貝",
        "Concha; antiguo objeto de intercambio"
      ]
    ],
    "primary": "か（う）",
    "on": "ばい",
    "kun": "か（う）",
    "other": [
      [
        "ばい",
        "売買 (ばいばい), compraventa; 購買 (こうばい), compra o adquisición"
      ]
    ],
    "usage": "買う (かう) significa comprar. Es del grupo I: 買います (かいます), 買わない (かわない), 買って (かって), 買った (かった). No se dice かあない. 買い物 (かいもの) significa compras; 買い物をする, hacer compras. Para indicar el objeto usa を; para el lugar donde compras, で: 店で本を買う. 売る es vender, el verbo opuesto. En compuestos ambos pueden leerse ばい.",
    "meaningMemo": "Imagina una red llena de conchas valiosas que llevas al mercado para comprar algo. La red y las conchas te ayudan a reconstruir 買. La relación histórica entre las conchas y el intercambio explica la presencia de 貝; la escena del mercado es una mnemotecnia.",
    "readingMemo": "Relaciona 買う con 貝: sus primeras moras son similares, pero el verbo de compra termina en う. Imagina que compras una concha. Repasa 買います y 買い物 para consolidar el cambio de terminación.",
    "hint": "Recuerda la primera mora de 貝 y la terminación escrita de este verbo del grupo I.",
    "examples": [
      [
        "買う",
        "かう",
        "Comprar"
      ],
      [
        "買います",
        "かいます",
        "Comprar, forma cortés"
      ],
      [
        "買わない",
        "かわない",
        "No comprar"
      ],
      [
        "買って",
        "かって",
        "Comprar, forma て"
      ],
      [
        "買った",
        "かった",
        "Compró"
      ],
      [
        "店で本を買う",
        "みせでほんをかう",
        "Comprar un libro en una tienda"
      ],
      [
        "売買",
        "ばいばい",
        "Compraventa"
      ],
      [
        "購入",
        "こうにゅう",
        "Adquisición (sinónimo complementario)"
      ]
    ]
  },
  "売": {
    "parts": [
      [
        "士",
        "Forma superior; radical de diccionario según Kanjipedia"
      ],
      [
        "冖",
        "Cubierta"
      ],
      [
        "儿",
        "Piernas, forma inferior"
      ]
    ],
    "primary": "う（る）",
    "on": "ばい",
    "kun": "う（る）・う（れる）",
    "other": [
      [
        "う（れる）",
        "売れる (うれる), venderse o tener éxito comercial"
      ],
      [
        "ばい",
        "売店 (ばいてん), puesto de venta; 販売 (はんばい), venta; 売買 (ばいばい), compraventa"
      ]
    ],
    "usage": "売る significa vender y es del grupo I: 売ります (うります), 売らない (うらない), 売って (うって), 売った (うった). 売れる (うれる) es venderse: この本はよく売れる, este libro se vende bien; también puede expresar la posibilidad de vender. Contrasta 本を売る (vender un libro) con 本が売れる (el libro se vende). En 売買, ambos kanji se leen ばい. En 売り切れ (うりきれ) se indica que algo está agotado.",
    "meaningMemo": "Imagina a un vendedor de pie bajo una cubierta de mercado y un cartel encima. Las piernas de abajo te recuerdan al vendedor. La grafía antigua 賣 contenía 買, de modo que la relación entre comprar y vender es histórica; la forma moderna 売 simplifica esa estructura.",
    "readingMemo": "Imagina un vendedor que anuncia su oferta con un sonido «¡U!» y añade la terminación る. Practica el contraste en una sola escena: una persona compra y la otra vende. La lectura china es la misma en 売買; las lecturas nativas distinguen las acciones.",
    "hint": "Recuerda el contraste con 買う: el verbo de quien ofrece el producto empieza por una vocal y acaba en る.",
    "examples": [
      [
        "売る",
        "うる",
        "Vender"
      ],
      [
        "売ります",
        "うります",
        "Vender, forma cortés"
      ],
      [
        "売らない",
        "うらない",
        "No vender"
      ],
      [
        "売って",
        "うって",
        "Vender, forma て"
      ],
      [
        "売れる",
        "うれる",
        "Venderse; poder vender"
      ],
      [
        "売り場",
        "うりば",
        "Zona o sección de venta"
      ],
      [
        "売り切れ",
        "うりきれ",
        "Agotado"
      ],
      [
        "販売",
        "はんばい",
        "Venta; comercialización"
      ],
      [
        "売買",
        "ばいばい",
        "Compraventa"
      ]
    ]
  },
  "読": {
    "parts": [
      [
        "言",
        "Palabra; decir"
      ],
      [
        "売",
        "Componente derecho de la forma moderna"
      ]
    ],
    "primary": "よ（む）",
    "on": "どく・とく・とう",
    "kun": "よ（む）",
    "other": [
      [
        "どく",
        "読書 (どくしょ), lectura de libros; 音読 (おんどく), lectura en voz alta"
      ],
      [
        "とく",
        "読経 (どきょう／どっきょう), recitación de sutras, con cambios fonéticos; lectura complementaria."
      ],
      [
        "とう",
        "読点 (とうてん), coma japonesa; vocabulario complementario"
      ]
    ],
    "usage": "読む significa leer. Es del grupo I: 読みます (よみます), 読まない (よまない), 読んで (よんで), 読んだ (よんだ). 本を読む, leer un libro; 新聞を読む, leer el periódico. 読み方 (よみかた) significa manera de leer o lectura de una palabra. どく aparece en 読書 y 音読; las otras lecturas chinas son menos prioritarias. No confundas 読む con 書く, escribir.",
    "meaningMemo": "Imagina a una persona leyendo en voz alta un libro que acaba de comprar en un puesto de venta. Las palabras 言 y el vendedor 売 te ayudan a recordar 読. El carácter tradicional 讀 tenía 賣 a la derecha como componente fonético; la historia del libro es una asociación visual.",
    "readingMemo": "Imagina que lees una historia en voz alta y alguien dice «YO MUr-muro las palabras». Las dos primeras sílabas aproximan よ・む. Para どく, usa 読書 y 音読 como anclas.",
    "hint": "Recuerda las primeras sílabas de la frase de leer en voz baja y la terminación verbal.",
    "examples": [
      [
        "読む",
        "よむ",
        "Leer"
      ],
      [
        "読みます",
        "よみます",
        "Leer, forma cortés"
      ],
      [
        "読まない",
        "よまない",
        "No leer"
      ],
      [
        "読んで",
        "よんで",
        "Leer, forma て"
      ],
      [
        "読んだ",
        "よんだ",
        "Leyó"
      ],
      [
        "読み方",
        "よみかた",
        "Manera de leer; lectura"
      ],
      [
        "音読",
        "おんどく",
        "Lectura en voz alta"
      ],
      [
        "新聞を読む",
        "しんぶんをよむ",
        "Leer el periódico"
      ]
    ]
  },
  "書": {
    "parts": [
      [
        "聿",
        "Forma de mano que sostiene un pincel"
      ],
      [
        "曰",
        "Radical de clasificación; forma inferior parecida a 日"
      ]
    ],
    "primary": "か（く）",
    "on": "しょ",
    "kun": "か（く）",
    "other": [
      [
        "しょ",
        "図書館 (としょかん), biblioteca; 辞書 (じしょ), diccionario; 読書 (どくしょ), lectura"
      ],
      [
        "ふみ",
        "Escrito o carta; lectura literaria o poco habitual"
      ]
    ],
    "usage": "書く (かく) significa escribir, del grupo I: 書きます (かきます), 書かない (かかない), 書いて (かいて), 書いた (かいた). 名前を書く, escribir el nombre. 描く (かく／えがく) se usa para dibujar o representar, según el contexto. しょ aparece en 辞書, 図書館, 読書 y 書類. Aprende la diferencia entre 読み方, forma de leer, y 書き方, forma de escribir. La lectura しょ también puede referirse a un escrito o a la caligrafía.",
    "meaningMemo": "Imagina una mano sosteniendo un pincel y escribiendo en una hoja rectangular. Los trazos superiores recuerdan el instrumento de escritura y la parte inferior, el espacio donde quedan las palabras. Esta es una ayuda visual. Distingue la figura inferior 曰 del radical 日 (sol).",
    "readingMemo": "Imagina que escribes una CArta con una pluma y la colocas en un CUaderno. CA-CU aproxima か・く. Para しょ, recupera la última parte de 読書 y usa 辞書 como segundo ejemplo.",
    "hint": "Recuerda las sílabas iniciales de carta y cuaderno; son dos moras.",
    "examples": [
      [
        "書く",
        "かく",
        "Escribir"
      ],
      [
        "書きます",
        "かきます",
        "Escribir, forma cortés"
      ],
      [
        "書かない",
        "かかない",
        "No escribir"
      ],
      [
        "書いて",
        "かいて",
        "Escribir, forma て"
      ],
      [
        "書いた",
        "かいた",
        "Escribió"
      ],
      [
        "書き方",
        "かきかた",
        "Forma de escribir"
      ],
      [
        "辞書",
        "じしょ",
        "Diccionario"
      ],
      [
        "読書",
        "どくしょ",
        "Lectura de libros"
      ],
      [
        "書類",
        "しょるい",
        "Documentos"
      ],
      [
        "書道",
        "しょどう",
        "Caligrafía japonesa"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "走": {
    "n": 156,
    "strokes": 7,
    "name": "はしる・そうにょう",
    "roman": "hashiru / sounyou",
    "meaning": "Correr · movimiento",
    "description": "Figura relacionada con una persona que corre. Cuando rodea la parte inferior e izquierda de otro carácter recibe el nombre そうにょう. Puede indicar movimiento o cambio de estado.",
    "examples": [
      [
        "走",
        "correr"
      ],
      [
        "起",
        "levantarse"
      ],
      [
        "越",
        "cruzar; superar"
      ],
      [
        "超",
        "sobrepasar"
      ],
      [
        "趣",
        "interés; carácter"
      ]
    ]
  },
  "貝": {
    "n": 154,
    "strokes": 7,
    "name": "かい・こがい・かいへん",
    "roman": "kai / kogai / kaihen",
    "meaning": "Concha · valor · intercambio",
    "description": "Representación de una concha, utilizada antiguamente como moneda. Por eso muchos kanji de esta familia se relacionan con valor, bienes, dinero o intercambio, aunque la clasificación no determina cada significado.",
    "examples": [
      [
        "貝",
        "concha"
      ],
      [
        "買",
        "comprar"
      ],
      [
        "財",
        "riqueza; bienes"
      ],
      [
        "費",
        "gasto"
      ],
      [
        "貸",
        "prestar"
      ],
      [
        "貯",
        "ahorrar"
      ],
      [
        "賣",
        "forma antigua de 売"
      ]
    ]
  },
  "士": {
    "n": 33,
    "strokes": 3,
    "name": "さむらい",
    "roman": "samurai",
    "meaning": "Guerrero · persona con una función",
    "description": "Se distingue de 土 por la longitud de las horizontales: en 士 la superior es más larga. El sentido de guerrero no se aplica a todos los caracteres de esta familia. Kanjipedia clasifica 売 bajo este radical.",
    "examples": [
      [
        "士",
        "guerrero; profesional"
      ],
      [
        "売",
        "vender"
      ],
      [
        "声",
        "voz"
      ],
      [
        "壱",
        "uno (forma formal)"
      ]
    ]
  },
  "曰": {
    "n": 73,
    "strokes": 4,
    "name": "ひらび・いわく",
    "roman": "hirabi / iwaku",
    "meaning": "Decir · forma rectangular",
    "description": "Radical clásico de cuatro trazos, visualmente parecido a 日, aunque es un índice diferente. En varios caracteres la forma gráfica moderna se aproxima a 日. El significado de decir no explica necesariamente los kanji de su familia.",
    "examples": [
      [
        "曰",
        "decir (clásico)"
      ],
      [
        "書",
        "escribir"
      ],
      [
        "曲",
        "curva; música"
      ],
      [
        "更",
        "renovar"
      ],
      [
        "最",
        "el más"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "休": {
    "rad": "人",
    "loc": "亻 es la variante izquierda del radical 人 (n.º 9), llamada にんべん. 木 es un componente y también radical de otros kanji.",
    "source": "https://www.kanjipedia.jp/kanji/0001375100/",
    "components": [
      [
        "亻",
        "Persona, variante de 人",
        "Radical de diccionario de 休 (variante gráfica)."
      ],
      [
        "木",
        "Árbol",
        "Componente visual de 休."
      ]
    ]
  },
  "走": {
    "rad": "走",
    "loc": "El carácter entero es el radical n.º 156. En 起 aparece a la izquierda y por debajo, donde se llama そうにょう. La forma superior parecida a 土 no es su radical.",
    "source": "https://www.kanjipedia.jp/kanji/0004212700",
    "components": [
      [
        "土",
        "Forma superior semejante a 土",
        "Componente visual de 走."
      ],
      [
        "",
        "Trazos inferiores que sugieren piernas en movimiento",
        "Componente visual de 走."
      ]
    ]
  },
  "起": {
    "rad": "走",
    "loc": "走 es el radical n.º 156, situado a la izquierda y por debajo. 己 es el componente derecho de la grafía moderna; antiguamente se utilizaba una forma relacionada con 巳.",
    "source": "https://www.kanjipedia.jp/kanji/0001224900",
    "components": [
      [
        "走",
        "Correr; desplazarse",
        "Radical de diccionario de 起."
      ],
      [
        "己",
        "Componente derecho, pista fonética de la grafía moderna",
        "Componente fonético de la grafía moderna."
      ]
    ]
  },
  "貝": {
    "rad": "貝",
    "loc": "Todo el carácter es el radical n.º 154. En 買 aparece en la parte inferior. No se clasifica bajo 目 aunque se le parezca.",
    "source": "https://www.kanjipedia.jp/kanji/0000838600",
    "components": [
      [
        "貝",
        "Silueta estilizada de una concha marina",
        "Radical de diccionario de 貝."
      ]
    ]
  },
  "買": {
    "rad": "貝",
    "loc": "貝, en la parte inferior, es el radical de clasificación. 罒 es una variante de 网 (red); no es el radical principal de 買.",
    "source": "https://www.kanjipedia.jp/kanji/0005597500",
    "components": [
      [
        "罒",
        "Forma de red, variante de 网",
        "Variante de 网; componente superior, no radical de 買."
      ],
      [
        "貝",
        "Concha; antiguo objeto de intercambio",
        "Radical de diccionario de 買."
      ]
    ]
  },
  "売": {
    "rad": "士",
    "loc": "Kanjipedia clasifica la forma moderna 売 bajo 士 (n.º 33); otros diccionarios también permiten buscarla bajo 儿. La forma antigua 賣 se clasifica bajo 貝. Distingue 士 de 土: en 士 la horizontal superior es más larga.",
    "source": "https://www.kanjipedia.jp/kanji/0005586300",
    "components": [
      [
        "士",
        "Forma superior; radical de diccionario según Kanjipedia",
        "Radical de diccionario de 売."
      ],
      [
        "冖",
        "Cubierta",
        "Componente visual de 売."
      ],
      [
        "儿",
        "Piernas, forma inferior",
        "Componente visual de 売."
      ]
    ]
  },
  "読": {
    "rad": "言",
    "loc": "言 es el radical de clasificación n.º 149, llamado ごんべん cuando aparece a la izquierda. 売 es el componente derecho de la grafía moderna; no significa vender en 読.",
    "source": "https://www.kanjipedia.jp/kanji/0005324000",
    "components": [
      [
        "言",
        "Palabra; decir",
        "Radical de diccionario de 読."
      ],
      [
        "売",
        "Componente derecho de la forma moderna",
        "Componente derecho de la grafía moderna; no aporta literalmente el sentido vender."
      ]
    ]
  },
  "書": {
    "rad": "曰",
    "loc": "曰 (n.º 73), llamado ひらび o いわく, es el radical de clasificación según Kanjipedia y Jitenon. La figura superior se parece a 聿; la inferior puede verse como 日 en la grafía moderna, pero el índice no es 日 ni 聿.",
    "source": "https://www.kanjipedia.jp/kanji/0003288700/",
    "components": [
      [
        "聿",
        "Forma de mano que sostiene un pincel",
        "Componente de escritura; radical n.º 129 en otros kanji."
      ],
      [
        "曰",
        "Radical de clasificación; forma inferior parecida a 日",
        "Radical de diccionario de 書."
      ]
    ]
  }
});
/* Lección 16: lecturas y radicales verificados en las fichas enlazadas de Kanjipedia; clasificación alternativa de 帰 contrastada con Jitenon y Kanji Bunka. Trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. Mnemotecnias y ejemplos propios. */
Object.assign(KANJIVG_STROKES,{"帰":{"paths":["M16.46,35.12c0.71,0.71,1.26,1.65,1.26,2.99c0,5.61-0.08,13.76-0.12,19.77c-0.01,1.77-0.02,3.35-0.02,4.63","M26.46,17.62c0.84,0.84,1.23,2.1,1.26,3.74c0.66,43.52-0.21,51.27-10.21,62.89","M45.75,15.5c1.01,0.24,2.51,0.63,4.18,0.43C57.5,15,71.38,13.38,78,12.25c1.52-0.26,3.42,0.75,3.05,2.44c-1.03,4.73-2.29,13.19-3.06,18.34c-0.22,1.49-0.41,2.74-0.54,3.62","M44.89,26.32c1.47,0.38,3.01,0.52,4.49,0.38c10.59-1,21.15-1.96,29.47-2.4","M43.68,37.85c1.65,0.5,3.41,0.49,5.08,0.27c8.74-1.13,19.84-2.66,27.98-3.19","M40.88,48.75c-0.09,3.63-2.32,9.83-3.12,12","M41.49,51.15c11.51-1.9,35.42-5.38,45.63-5.93C96,44.75,89.25,51,85.65,53.7","M45.88,60.25c0.87,1,1.31,2.45,1.4,2.97c0.07,0.4,0,8.27-0.08,13.8c-0.02,1.64-0.04,2.48-0.06,3.22","M48.28,61.54c7.47-0.86,27.74-3.55,29.36-3.64c2.31-0.13,3.73,0.48,3.73,2.72c0,6.76-0.37,12.13-0.81,17.47c-0.51,6.28-4.2,0.04-5.08-0.87","M61.84,50.88c0.91,1.12,1.15,2.12,1.15,3.47c0,0.44-0.01,27.54-0.08,38.66c-0.01,2.19-0.03,3.72-0.04,4.25"],"sha":"46bf70105821265dcbc9c2d7574c5d41fad3651a","source":"kanji/05e30.svg"},"勉":{"paths":["M32.13,12.15c0.04,0.5,0.17,1.32-0.09,2.01c-1.91,5.09-8.41,14.09-16.91,20.51","M30.25,20.52c1.12,0.48,2.12,0.31,3.27,0.13c4.78-0.74,12.56-2.58,14.14-2.77c1.77-0.21,2.69,1.77,1.95,2.81c-3.11,4.41-6.51,8.14-11.43,15.2","M20.37,38.22c0.71,0.87,1.11,1.86,1.2,2.98c0.73,3.46,1.23,8.04,1.76,13.27c0.13,1.28,0.26,2.61,0.4,3.96","M22.68,39.46c8.09-1.82,24.84-3.85,29.05-4.07c2.77-0.14,3.44,2.26,3.22,3.58c-0.7,4.25-1.57,7.44-2.77,11.5c-0.34,1.15-0.7,2.36-1.1,3.7","M36.75,38.56c0.79,0.79,1.14,1.93,1.14,3.09c0,1.16-0.08,9.25-0.08,11.11","M24.38,55.04c3.27-0.46,22.66-2.52,26.26-2.75","M30.68,58.17c0.04,0.77,0.09,1.99-0.09,3.1C29.51,67.81,22.75,82.75,12.25,90","M39.91,56.12c0.92,0.92,1.68,2.75,1.68,4.54c0,8.4-0.24,16.83-0.24,22.54c0,10.8,2.77,12.58,24.54,12.58c25.61,0,26.5-3.28,26.5-9.36","M62.3,45.98c2.32,0.65,4.04,0.46,5.7,0.15c6.41-1.19,16.11-3.58,20.75-4.34c3.27-0.54,4.42,0.55,4.44,3.76c0.05,7.95-8.84,28.87-12.67,32.88c-3,3.14-3.59,1.4-6.4-1.05","M77.26,22.75c0.74,1.38,0.78,2.97,0.52,5c-1.9,15.4-8.49,38.66-23.43,53.45"],"sha":"93b6f66a735c8f504ae5ff4c8849f304d0504e7d","source":"kanji/052c9.svg"},"弓":{"paths":["M30.12,17.68c1.75,0.69,4.14,0.87,6.22,0.72c8.65-0.65,32.36-3.67,36.51-4.41c4.15-0.73,5.27,1.01,4.3,3.71c-0.85,2.37-3.43,9.69-4.31,13.31","M32.88,35c1.72,0.49,3.26,0.61,5,0.46c8.37-0.71,26.62-2.59,31.16-3.21c1.84-0.25,4.09-0.5,5.96,0","M33.68,35.3c0.57,0.57,0.93,2.32,0.24,3.93c-1.18,2.77-5.39,11.18-7.37,14.46c-1.55,2.57-0.22,3.83,3.07,3.18c14-2.74,37.8-6.15,47.25-7.66c5.26-0.84,5.5,2.16,4.54,6.67c-2.29,10.75-10.27,29.08-15.74,36.67C61.75,98,55.64,92.39,53.75,90.5"],"sha":"fcbe314ce63f07ad77f721d2c9c2bf731083b32d","source":"kanji/05f13.svg"},"虫":{"paths":["M23.64,36.26c0.8,0.8,1.49,1.74,1.7,2.54c1.23,4.63,2.06,10.62,3.38,18.66c0.25,1.52,0.51,3.11,0.78,4.78","M25.76,38.04c14.91-1.35,45.03-4.16,53.74-4.54c3.84-0.17,4.01,1.78,3.63,4.25c-0.68,4.46-2.51,12.12-4.07,17.32","M30,60c9.65-0.99,29.67-2.45,44.76-3.49c2.03-0.14,3.98-0.27,5.79-0.4","M52.51,16.12c1,1,1.67,2.84,1.67,3.99c0,5.39,0.08,62.61,0.04,63.63","M22.75,89.75c1.31,1.31,3,1.5,4.25,1.25s47-10.5,54.75-12.5","M74.96,69.87c5.12,3.62,12.42,14.38,14.5,20.5"],"sha":"ce0e533b9ee9cddfa55bf6b571cafd3ad0b2602d","source":"kanji/0866b.svg"},"強":{"paths":["M17.5,19.84c1,0.66,3.5,0.95,4.69,0.79c5.81-0.76,13.69-2.51,18.27-3.79c2.42-0.67,4.29,0.78,3.24,3.39c-0.61,1.53-3.39,9.93-4.37,13.78","M18.38,37.25c0.75,0.25,2.03,0.43,3.26,0.32c5.34-0.49,14.24-2.32,15.87-2.32c2,0,2.75-0.25,4,0","M18.88,37.43c0.84,0.84,0.71,2.31,0.36,3.83C18.83,43,16.35,50.03,16,50.94c-1,2.56-0.53,3.75,2.75,3.06c3-0.62,12.25-2.3,16.46-2.69c2.04-0.19,3.29,1.56,3.04,4.19c-0.85,8.9-5.22,29.45-9,35.75c-3.75,6.25-6.36-0.31-7.19-2.17","M67.75,12.75c0.38,1.75-0.25,4-1.25,5.25c-5.49,6.86-7.25,8.5-13.32,15.09C51.39,35.05,52,36.63,55,36c9.5-2,21.25-4.25,32.85-6.25","M79.88,20.5c4.46,2.6,11.51,10.7,12.62,14.75","M48.25,51.62c0.5,0.19,1.67,1.53,1.8,2.1c0.75,3.36,1.54,7.11,2.52,12.81c0.23,1.32,0.47,2.72,0.72,4.2","M50.99,52.97c11.63-2.34,27.88-4.72,36.57-5.39c2.74-0.21,4.5,2.38,4.18,3.67c-0.91,3.67-2.48,7.26-3.53,11.24","M53.62,69c6.93-1.31,21.4-3.19,32.15-4.76c1.29-0.19,2.53-0.37,3.7-0.55","M66.97,37c1.28,1,2.07,2.5,2.07,4.26c0,3.99,0.05,32.54-0.08,45.24","M45.98,91.04c1.02,1.21,2.87,1.16,3.88,0.97s37.61-8.34,40.65-9.26","M87,75.5c3.53,3.18,9.12,13.06,10,18"],"sha":"2f158588e49e0f412cb96ab827577b571e06736e","source":"kanji/05f37.svg"},"持":{"paths":["M15.67,37c1.46,0.5,3.09,0.44,5.08,0.25c2.19-0.21,12.99-2.13,19.01-2.92c1.19-0.16,2.19-0.25,2.9-0.25","M30.77,13.83c1.14,1.14,1.76,2.92,1.76,5.02c0,14.56-0.01,62.92-0.01,67.87c0,11.52-6.21,2.5-7.71,1.25","M14.38,65.87c1.37,0.45,2.71,0.29,4.2-0.74c1.55-1.08,12.99-10.2,19.55-15.38","M50.71,29.03c1.41,0.22,3.56,0.2,4.68,0.06c7.48-0.96,18.86-2.34,26.76-3.06c1.86-0.17,2.99,0.15,3.92,0.3","M66.95,11.62c0.78,0.78,1.36,1.99,1.36,3.5c0,8.26,0.02,26.13,0.02,28.6","M44.63,45.35c1.53,0.44,4.32,0.6,5.85,0.44c12.52-1.29,26.9-3.16,39.07-3.99c2.53-0.17,4.06,0.21,5.34,0.43","M44.57,60.99c1.77,0.46,5.01,0.64,6.79,0.46c10.26-1.07,27.3-3.2,37.82-3.89c2.93-0.19,4.72,0.22,6.19,0.44","M77.06,46.08c1.12,1.12,1.72,3.04,1.72,4.56c0,12.03-0.09,34.43-0.09,38.52c0,10.21-5.31,3.08-7.24,0.71","M56.25,70.5c2.58,1.59,6.66,6.53,7.3,9"],"sha":"b9941df4d980ac6b5ea5e372382f0dbc78af4ab2","source":"kanji/06301.svg"},"名":{"paths":["M54.2,12.64c0.3,1.61-0.07,2.99-0.69,4.24c-3.49,7.13-13.28,19.29-25.96,27.54","M53.25,24.16c0.88,0.47,1.95,0.5,3.28,0.37c4.37-0.43,11.99-2.47,17.81-4.1c4.18-1.17,5.46,1.02,4.41,3.51C72.25,39.38,43.88,69.62,16,77.5","M43.62,40.88c3.62,2,8,6,9.68,9.58","M42,67.81c0.91,0.91,1.62,2.19,1.83,3.33c0.5,2.82,2.15,14.38,3.05,20.86c0.3,2.12,0.52,3.7,0.59,4.25","M44.53,69.52c10.82-1.38,32.39-4.4,38.01-4.53c2.76-0.06,4.08,1.63,3.25,4.64c-1.13,4.06-3.52,14.04-4.64,20.36","M47.99,93.99c7.26-0.61,19.65-1.61,29.54-2.37c2.19-0.17,4.24-0.28,6.04-0.31"],"sha":"6e1a869a2b70842eefed000e8a9f67e3ea42be96","source":"kanji/0540d.svg"},"語":{"paths":["M26,15.25c2.82,1.41,7.29,5.8,8,8","M12.37,32.97c1.25,0.28,2.88,0.66,4.36,0.53c7.02-0.59,17.78-1.75,25.95-3c1.52-0.23,3.57-0.38,5.16,0.03","M18.73,45.76c0.38,0.18,2.71,0.2,3.1,0.18c3.97-0.21,9.79-1.19,14.46-2.31c1.67-0.4,2.71-0.38,3.86-0.08","M18.73,58.89c0.89,0.23,1.89,0.36,3.35,0.15c3.89-0.54,10.71-1.51,14.85-2.29c0.7-0.13,1.82-0.26,2.61-0.1","M17.14,71.9c0.63,0.62,1.12,1.65,1.23,2.57c0.63,5.03,1.51,10.28,2.23,15.59c0.14,1.03,0.27,2.02,0.41,2.93","M19.37,73.6c5.67-0.94,15.47-2.73,20.36-3.48c1.49-0.22,2.39,1.05,2.18,2.08c-0.71,3.44-2.27,9.75-3.23,13.89","M21.47,89.02c3.95-0.45,10.71-1.19,16.28-1.61c1.21-0.09,2.36-0.17,3.41-0.22","M51.79,17.49c1.38,0.26,3.91,0.28,5.27,0.15C63.88,17,72.62,15.62,80,15.32c2.3-0.1,3.67,0.04,4.81,0.15","M67.75,20.25c0.37,1.25,0.5,2.38,0.23,3.75c-0.75,3.78-6.03,23.83-7.96,31.58","M52.18,36.96c1.82,0.66,4.17,0.95,5.84,0.66c8.48-1.5,16.13-3.06,22.74-4.1c2.49-0.39,4.05,1.27,3.71,2.93c-0.6,2.93-2.48,11.43-3.74,17.86","M46.33,58.46c1.13,0.24,3.94,0.2,5.07,0.08c12.34-1.29,19.11-2.39,40.88-4.02c1.88-0.14,3.75-0.02,4.69,0.09","M52.5,69.88c0.93,0.93,1.42,2.28,1.54,3.31c0.71,6.06,1.42,12.65,2.06,19.3c0.15,1.5,0.28,2.44,0.4,3.75","M54.99,71.67c9.47-1.45,23.75-3.41,28.85-3.9c2.14-0.21,3.28,0.98,2.86,2.93c-0.84,3.88-3.08,12.57-4.39,17.58","M57.2,91.49c5.94-0.55,14.67-1.24,23.54-1.76c1.3-0.08,2.63-0.13,3.97-0.2"],"sha":"42d45774b77b5aee00bd215576bdde4433ccbcf8","source":"kanji/08a9e.svg"}});
Object.assign(KANJI_DETAILS,{
  "帰": {
    "parts": [
      [
        "",
        "Dos trazos verticales y oblicuos a la izquierda"
      ],
      [
        "帚",
        "Forma de escoba; contiene 彐, 冖 y 巾"
      ]
    ],
    "primary": "かえ（る）",
    "on": "き",
    "kun": "かえ（る）・かえ（す）",
    "other": [
      [
        "かえ（す）",
        "帰す (かえす), hacer regresar o mandar a alguien de vuelta"
      ],
      [
        "き",
        "帰国 (きこく), regreso al país propio; 帰宅 (きたく), regreso a casa"
      ]
    ],
    "usage": "帰る significa regresar a casa o al lugar de origen. Aunque termina en える, pertenece al grupo I: 帰ります (かえります), 帰らない (かえらない), 帰って (かえって), 帰った (かえった). No digas かえて para regresar. 家に帰る o 家へ帰る indica el destino; 学校から帰る, el origen del regreso. 帰す significa mandar a alguien de vuelta; 返す (かえす) significa devolver algo, por ejemplo un libro. 戻る (もどる) es volver a un lugar o estado anterior. 帰国 es regresar al país propio.",
    "meaningMemo": "Imagina que al volver a casa encuentras una escoba junto a la puerta. Los trazos de la izquierda te recuerdan el umbral; la escoba 帚, el interior de casa. Es una asociación visual, no la etimología del carácter.",
    "readingMemo": "Imagina una rana, 蛙 (かえる), que vuelve a su estanque al final del día. El nombre del animal y el verbo regresar se pronuncian igual. Practica el regreso a casa frente a ir y venir para distinguir las tres acciones.",
    "hint": "Recuerda el animal que vuelve a su estanque y la palabra homófona de regresar.",
    "examples": [
      [
        "帰る",
        "かえる",
        "Regresar; volver a casa"
      ],
      [
        "帰ります",
        "かえります",
        "Regresar, forma cortés"
      ],
      [
        "帰らない",
        "かえらない",
        "No regresar"
      ],
      [
        "帰って",
        "かえって",
        "Regresar, forma て"
      ],
      [
        "家に帰る",
        "いえにかえる",
        "Volver a casa"
      ],
      [
        "帰宅",
        "きたく",
        "Regreso a casa"
      ],
      [
        "お帰りなさい",
        "おかえりなさい",
        "Bienvenido/a a casa"
      ],
      [
        "ただいま",
        "ただいま",
        "Ya llegué (al regresar a casa)"
      ],
      [
        "返す",
        "かえす",
        "Devolver algo (contraste)"
      ]
    ]
  },
  "勉": {
    "parts": [
      [
        "免",
        "Forma gráfica de eximir o librarse; pieza fonética histórica"
      ],
      [
        "力",
        "Fuerza; esfuerzo"
      ]
    ],
    "primary": "べん",
    "on": "べん",
    "kun": "つと（める）（fuera de las lecturas habituales）",
    "other": [
      [
        "つと（める）",
        "勉める (つとめる), esforzarse; grafía poco habitual. En el uso moderno se encuentra también 努める con ese significado."
      ]
    ],
    "usage": "勉 significa esforzarse o aplicarse y se emplea sobre todo en compuestos. 勉強 (べんきょう) es estudio y 勉強する es estudiar. No se usa normalmente 勉 solo como verbo para estudiar. 日本語を勉強する, estudiar japonés; 図書館で勉強する, estudiar en la biblioteca. 勉強する es del grupo III: 勉強します, 勉強しない, 勉強して, 勉強した. 学ぶ (まなぶ) significa aprender o adquirir conocimientos. 勉強 también puede referirse a aprender de una experiencia; se prioriza aquí su sentido cotidiano de estudio.",
    "meaningMemo": "Imagina a una persona que se esfuerza para superar un examen. La pieza 力 te recuerda que alcanzar una meta exige esfuerzo. Usa la forma de 免 para completar la figura; no significa que estudiar consista en eximirse de algo.",
    "readingMemo": "Recupera el comienzo de 勉強 (べんきょう), palabra que ya utilizas para estudiar japonés. Imagina que preparas tus libros en el escritorio y divide el sonido en べん y きょう. Practica también 勉学 para reutilizar la primera lectura.",
    "hint": "Recuerda la primera parte de la palabra japonesa que usas para estudiar; termina en una nasal.",
    "examples": [
      [
        "勉強する",
        "べんきょうする",
        "Estudiar"
      ],
      [
        "勉強します",
        "べんきょうします",
        "Estudiar, forma cortés"
      ],
      [
        "勉強して",
        "べんきょうして",
        "Estudiar, forma て"
      ],
      [
        "勉強しない",
        "べんきょうしない",
        "No estudiar"
      ],
      [
        "勉学",
        "べんがく",
        "Estudio académico"
      ],
      [
        "勤勉",
        "きんべん",
        "Diligente; aplicado"
      ],
      [
        "学ぶ",
        "まなぶ",
        "Aprender (contraste)"
      ]
    ]
  },
  "弓": {
    "parts": [
      [
        "弓",
        "Forma estilizada de un arco"
      ]
    ],
    "primary": "ゆみ",
    "on": "きゅう",
    "kun": "ゆみ",
    "other": [
      [
        "きゅう",
        "弓道 (きゅうどう), arquería tradicional japonesa; 洋弓 (ようきゅう), arco occidental"
      ]
    ],
    "usage": "弓 (ゆみ) es un arco para disparar flechas. 矢 (や) es flecha; 弓矢 (ゆみや) se refiere a arcos y flechas. きゅう aparece en 弓道, arte tradicional japonés de la arquería. Este carácter es útil como componente y radical, aunque sus compuestos especializados son vocabulario complementario al nivel inicial.",
    "meaningMemo": "Imagina un arco visto de lado, con sus extremos curvados. Sigue la forma doblada de los tres trazos y compárala con el componente izquierdo de 強. La forma antigua se inspira en un arco.",
    "readingMemo": "Imagina a una arquera llamada Yumi. Su nombre suena igual que la lectura nativa del arco; las dos moras se recuperan al visualizar la escena. Para きゅう, recuerda 弓道 como una disciplina tradicional.",
    "hint": "Recuerda el nombre de la arquera de la escena y sus dos moras.",
    "examples": [
      [
        "弓",
        "ゆみ",
        "Arco para flechas"
      ],
      [
        "弓矢",
        "ゆみや",
        "Arco y flechas"
      ],
      [
        "矢",
        "や",
        "Flecha"
      ],
      [
        "弓を引く",
        "ゆみをひく",
        "Tensar un arco"
      ],
      [
        "洋弓",
        "ようきゅう",
        "Arco occidental"
      ],
      [
        "弓形",
        "ゆみなり",
        "Forma de arco"
      ]
    ]
  },
  "虫": {
    "parts": [
      [
        "虫",
        "Figura completa de un pequeño animal"
      ],
      [
        "口",
        "Forma central rectangular como referencia visual"
      ]
    ],
    "primary": "むし",
    "on": "ちゅう",
    "kun": "むし",
    "other": [
      [
        "ちゅう",
        "昆虫 (こんちゅう), insectos; 害虫 (がいちゅう), insecto u organismo perjudicial"
      ]
    ],
    "usage": "虫 (むし) es bicho, insecto o gusano en lenguaje cotidiano; su alcance depende del contexto. 昆虫 (こんちゅう) es el término más preciso para insectos como grupo zoológico. 害虫 (がいちゅう) se usa para insectos u otros pequeños organismos perjudiciales. 虫歯 (むしば) significa caries, no un insecto dentro del diente. 防虫 (ぼうちゅう) es prevención o protección contra insectos, vocabulario útil para conservación. Como radical aparece también en 蚊, 蛇 y otros caracteres de animales.",
    "meaningMemo": "Imagina un pequeño bicho que saca una antena por encima de un cuerpo rectangular y deja su cola junto al suelo. Usa el dibujo para distinguir 虫 de 中, que no tiene la base adicional. Históricamente 虫 también representaba pequeños animales de otros grupos.",
    "readingMemo": "Imagina que un insecto se posa en tu MUslo y haces «SHI» para pedir silencio. MU-SHI aproxima む・し. Relaciona el sonido con el insecto; para ちゅう recupera 昆虫.",
    "hint": "Recuerda el comienzo de mucha y el sonido breve de silencio de la escena del bicho.",
    "examples": [
      [
        "虫",
        "むし",
        "Insecto; bicho"
      ],
      [
        "昆虫",
        "こんちゅう",
        "Insectos (grupo zoológico)"
      ],
      [
        "害虫",
        "がいちゅう",
        "Organismo perjudicial; insecto plaga"
      ],
      [
        "防虫",
        "ぼうちゅう",
        "Prevención contra insectos"
      ],
      [
        "虫よけ",
        "むしよけ",
        "Repelente de insectos"
      ],
      [
        "幼虫",
        "ようちゅう",
        "Larva"
      ],
      [
        "虫がいる",
        "むしがいる",
        "Hay un bicho"
      ]
    ]
  },
  "強": {
    "parts": [
      [
        "弓",
        "Arco; radical izquierdo"
      ],
      [
        "厶",
        "Forma angular superior derecha"
      ],
      [
        "虫",
        "Insecto; componente inferior derecho"
      ]
    ],
    "primary": "つよ（い）",
    "on": "きょう・ごう",
    "kun": "つよ（い）・つよ（まる）・つよ（める）・し（いる）",
    "other": [
      [
        "きょう",
        "勉強 (べんきょう), estudio; 強風 (きょうふう), viento fuerte; 強化 (きょうか), fortalecimiento"
      ],
      [
        "ごう",
        "強引 (ごういん), forzado o insistente; vocabulario complementario"
      ],
      [
        "つよ（まる）・つよ（める）",
        "強まる, intensificarse; 強める, intensificar algo"
      ],
      [
        "し（いる）",
        "強いる (しいる), obligar o imponer"
      ]
    ],
    "usage": "強い (つよい) significa fuerte, potente o intenso. Se usa para personas, viento, sabores o capacidades: 風が強い, hace viento fuerte; 意志が強い, tener voluntad firme. Se conjuga 強くない (つよくない), 強かった (つよかった), 強くなかった (つよくなかった). Su opuesto es 弱い (よわい), débil. 強まる expresa que algo se intensifica; 強める, que alguien intensifica algo. En 勉強 la lectura es きょう, no つよ. El compuesto se memoriza como palabra completa de estudio, no como traducción literal de sus dos caracteres.",
    "meaningMemo": "Imagina un insecto diminuto que logra tensar un arco enorme. Para hacerlo necesita ser muy fuerte. El arco, la pequeña pieza angular y el insecto te ayudan a reconstruir 強. Esta historia combina sus formas modernas; no es una explicación de su origen.",
    "readingMemo": "Imagina que al entrenar alguien grita «TSU-YO!» cada vez que logra levantar algo pesado. Vincula las dos moras つ・よ a una escena de fuerza y añade い. Para きょう, recupera el final de 勉強, que acabas de estudiar.",
    "hint": "Recuerda la exclamación del entrenamiento y la terminación del adjetivo en い.",
    "examples": [
      [
        "強い",
        "つよい",
        "Fuerte; intenso"
      ],
      [
        "風が強い",
        "かぜがつよい",
        "Hace viento fuerte"
      ],
      [
        "強くない",
        "つよくない",
        "No es fuerte"
      ],
      [
        "強かった",
        "つよかった",
        "Era fuerte"
      ],
      [
        "勉強",
        "べんきょう",
        "Estudio"
      ],
      [
        "強化",
        "きょうか",
        "Fortalecimiento"
      ],
      [
        "強まる",
        "つよまる",
        "Intensificarse"
      ],
      [
        "強める",
        "つよめる",
        "Intensificar algo"
      ],
      [
        "弱い",
        "よわい",
        "Débil (opuesto)"
      ]
    ]
  },
  "持": {
    "parts": [
      [
        "扌",
        "Variante izquierda de 手; mano"
      ],
      [
        "寺",
        "Templo; componente fonético"
      ]
    ],
    "primary": "も（つ）",
    "on": "じ",
    "kun": "も（つ）",
    "other": [
      [
        "じ",
        "持参 (じさん), llevar consigo; 所持 (しょじ), posesión; 維持 (いじ), mantenimiento"
      ],
      [
        "ち",
        "Lectura china fuera de las habituales, no prioritaria"
      ]
    ],
    "usage": "持つ es tener, poseer o sostener algo. Es del grupo I: 持ちます (もちます), 持たない (もたない), 持って (もって), 持った (もった). 本を持つ, sostener un libro; 車を持っている, tener coche. 持って行く (もっていく) significa llevar algo hacia otro lugar; 持って来る (もってくる), traerlo. 待つ (まつ) es esperar: comparte 寺, pero usa 彳 y no 扌. 持ち物 son los objetos que llevas contigo.",
    "meaningMemo": "Imagina una mano que sostiene una pequeña maqueta de un templo. Cambia los pasos 彳 de 待 por una mano 扌: antes esperabas junto al templo, ahora lo sostienes. Esta comparación distingue los caracteres por el radical izquierdo.",
    "readingMemo": "Imagina que sostienes una mochila y dices «MOchila» para recuperar も. Añade つ, como en 待つ y 立つ. Usa una acción real de sostener para fijar el verbo completo.",
    "hint": "Recuerda el comienzo de mochila y la terminación que comparte con esperar.",
    "examples": [
      [
        "持つ",
        "もつ",
        "Tener; sostener"
      ],
      [
        "持ちます",
        "もちます",
        "Tener; llevar, forma cortés"
      ],
      [
        "持たない",
        "もたない",
        "No tener"
      ],
      [
        "持って",
        "もって",
        "Tener; llevar, forma て"
      ],
      [
        "持って行く",
        "もっていく",
        "Llevar algo"
      ],
      [
        "持って来る",
        "もってくる",
        "Traer algo"
      ],
      [
        "お金持ち",
        "おかねもち",
        "Persona rica"
      ],
      [
        "維持",
        "いじ",
        "Mantenimiento"
      ],
      [
        "待つ",
        "まつ",
        "Esperar (contraste)"
      ]
    ]
  },
  "名": {
    "parts": [
      [
        "夕",
        "Atardecer; noche"
      ],
      [
        "口",
        "Boca"
      ]
    ],
    "primary": "な",
    "on": "めい・みょう",
    "kun": "な",
    "other": [
      [
        "めい",
        "有名 (ゆうめい), famoso; 一名 (いちめい), una persona (contador cortés o formal)"
      ],
      [
        "みょう",
        "名字 (みょうじ), apellido; 本名 (ほんみょう), nombre real"
      ]
    ],
    "usage": "名 (な) puede significar nombre, especialmente en expresiones; 名前 (なまえ) es la palabra cotidiana. お名前は何ですか, ¿cómo se llama?; 名字 (みょうじ) es apellido. 有名 (ゆうめい) significa famoso y funciona como adjetivo en な: 有名な人, persona famosa. 名 se usa como contador de personas en contextos formales o de atención al público: 二名 (にめい), dos personas. En conversación habitual se usan 二人 (ふたり), 三人 (さんにん), etc. 仮名 (かな) designa los silabarios en palabras como 平仮名 y 片仮名.",
    "meaningMemo": "Imagina que llega la noche y no puedes distinguir el rostro de alguien, así que le preguntas su nombre. El atardecer 夕 y la boca 口 te recuerdan que debes decir cómo te llamas. Es una asociación visual basada en componentes ya conocidos.",
    "readingMemo": "Recuerda el comienzo de 名前 (なまえ), nombre. El primer sonido de la palabra coincide con la lectura nativa de 名. Conecta el carácter con la escena de presentarte y después con 有名 para la lectura china.",
    "hint": "Recuerda cómo te presentas; el carácter aislado tiene una sola mora.",
    "examples": [
      [
        "名",
        "な",
        "Nombre"
      ],
      [
        "名字",
        "みょうじ",
        "Apellido"
      ],
      [
        "有名",
        "ゆうめい",
        "Famoso"
      ],
      [
        "有名な人",
        "ゆうめいなひと",
        "Persona famosa"
      ],
      [
        "本名",
        "ほんみょう",
        "Nombre real"
      ],
      [
        "二名",
        "にめい",
        "Dos personas (contador formal)"
      ],
      [
        "名刺",
        "めいし",
        "Tarjeta de presentación"
      ],
      [
        "平仮名",
        "ひらがな",
        "Hiragana"
      ],
      [
        "片仮名",
        "かたかな",
        "Katakana"
      ]
    ]
  },
  "語": {
    "parts": [
      [
        "言",
        "Palabra; radical de comunicación"
      ],
      [
        "吾",
        "Componente fonético; contiene 五 y 口"
      ]
    ],
    "primary": "ご",
    "on": "ご",
    "kun": "かた（る）・かた（らう）",
    "other": [
      [
        "かた（る）",
        "語る (かたる), narrar o relatar"
      ],
      [
        "かた（らう）",
        "語らう (かたらう), conversar íntimamente"
      ],
      [
        "ぎょ",
        "Lectura china poco habitual, fuera de las lecturas de uso común"
      ]
    ],
    "usage": "語 se lee ご al nombrar idiomas: 日本語 (にほんご), japonés; 英語 (えいご), inglés; スペイン語 (スペインご), español. También aparece en 単語 (たんご), palabra; 語彙 (ごい), vocabulario; 言語 (げんご), lenguaje. 日本語を話す significa hablar japonés; 日本語を勉強する, estudiar japonés. 語る (かたる) es narrar o relatar, del grupo I, y no sustituye normalmente a 話す cuando dices qué idioma hablas. Distingue 言う, decir algo; 話す, hablar; 語る, narrar. 日本語 también puede leerse にっぽんご, aunque にほんご es la lectura mucho más habitual.",
    "meaningMemo": "Imagina cinco bocas contando historias en idiomas distintos. A la izquierda están las palabras 言, y a la derecha 五 sobre 口. Usa esta escena para reconocer la figura; la pieza real a la derecha es 吾, que aporta una pista histórica del sonido.",
    "readingMemo": "Ya sabes que 五 se lee ご en muchos compuestos. La parte derecha de 語 contiene 五; recupera ese sonido para leer 日本語, 英語 y スペイン語. La coincidencia funciona como apoyo de memoria; el componente fonético completo es 吾.",
    "hint": "Recuerda la lectura china del número cinco, visible dentro de la pieza derecha.",
    "examples": [
      [
        "英語",
        "えいご",
        "Inglés"
      ],
      [
        "スペイン語",
        "スペインご",
        "Español"
      ],
      [
        "中国語",
        "ちゅうごくご",
        "Chino"
      ],
      [
        "単語",
        "たんご",
        "Palabra; unidad de vocabulario"
      ],
      [
        "語彙",
        "ごい",
        "Vocabulario"
      ],
      [
        "言語",
        "げんご",
        "Lenguaje; lengua"
      ],
      [
        "語る",
        "かたる",
        "Narrar; relatar"
      ],
      [
        "物語",
        "ものがたり",
        "Relato; historia"
      ],
      [
        "日本語を話す",
        "にほんごをはなす",
        "Hablar japonés"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "弓": {
    "n": 57,
    "strokes": 3,
    "name": "ゆみ・ゆみへん",
    "roman": "yumi / yumihen",
    "meaning": "Arco · tensión",
    "description": "Perfil estilizado de un arco. Como radical izquierdo se llama ゆみへん. Algunos caracteres de esta familia se relacionan con tensión, flexión o arcos, pero no todos conservan un sentido literal.",
    "examples": [
      [
        "弓",
        "arco"
      ],
      [
        "引",
        "tirar"
      ],
      [
        "強",
        "fuerte"
      ],
      [
        "弱",
        "débil"
      ],
      [
        "張",
        "tensar; extender"
      ],
      [
        "弦",
        "cuerda de arco"
      ]
    ]
  },
  "虫": {
    "n": 142,
    "strokes": 6,
    "name": "むし・むしへん",
    "roman": "mushi / mushihen",
    "meaning": "Insecto · pequeño animal",
    "description": "La forma antigua se relacionó con serpientes y otros pequeños animales; en el japonés moderno 虫 se usa para bichos e insectos. Como radical clasifica caracteres de diversos animales, no solo insectos.",
    "examples": [
      [
        "虫",
        "insecto"
      ],
      [
        "蚊",
        "mosquito"
      ],
      [
        "蛍",
        "luciérnaga"
      ],
      [
        "蝶",
        "mariposa"
      ],
      [
        "蛇",
        "serpiente"
      ],
      [
        "蜂",
        "abeja; avispa"
      ]
    ]
  },
  "手": {
    "n": 64,
    "strokes": 4,
    "name": "て・てへん",
    "roman": "te / tehen",
    "meaning": "Mano · acciones manuales",
    "description": "La forma independiente 手 tiene cuatro trazos. Su variante izquierda 扌 tiene tres y recibe el nombre てへん. Frecuente en caracteres de acciones manuales o físicas. No confundir con 彳, pasos.",
    "examples": [
      [
        "手",
        "mano"
      ],
      [
        "持",
        "tener; sostener"
      ],
      [
        "打",
        "golpear"
      ],
      [
        "押",
        "empujar"
      ],
      [
        "指",
        "dedo; señalar"
      ],
      [
        "拾",
        "recoger"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "帰": {
    "rad": "巾",
    "loc": "Se clasifica aquí bajo 巾 (n.º 50), presente dentro de 帚. Algunos diccionarios clasifican 帰 bajo 刂; la forma tradicional 歸 tiene el radical 止. La forma moderna de la izquierda no es una espada independiente. Consulta también https://kanjibunka.com/kanji-faq/old-faq/q0184/ para la diferencia de índices.",
    "source": "https://www.kanjipedia.jp/kanji/0001215100",
    "components": [
      [
        "",
        "Dos trazos verticales y oblicuos a la izquierda",
        "Componente visual de 帰."
      ],
      [
        "帚",
        "Forma de escoba; contiene 彐, 冖 y 巾",
        "Contiene 巾, radical de clasificación adoptado para 帰."
      ]
    ]
  },
  "勉": {
    "rad": "力",
    "loc": "力 (n.º 19) es el radical derecho y aporta una asociación con el esfuerzo. La pieza de la izquierda se parece a 免, pero no es el radical de diccionario.",
    "source": "https://www.kanjipedia.jp/kanji/0006289600/",
    "components": [
      [
        "免",
        "Forma gráfica de eximir o librarse; pieza fonética histórica",
        "Componente gráfico relacionado con la formación fonética histórica."
      ],
      [
        "力",
        "Fuerza; esfuerzo",
        "Radical de diccionario de 勉."
      ]
    ]
  },
  "弓": {
    "rad": "弓",
    "loc": "El carácter completo es el radical n.º 57, de tres trazos. Como radical izquierdo en otros caracteres se llama ゆみへん.",
    "source": "https://www.kanjipedia.jp/kanji/0001366800",
    "components": [
      [
        "弓",
        "Forma estilizada de un arco",
        "Radical de diccionario de 弓."
      ]
    ]
  },
  "虫": {
    "rad": "虫",
    "loc": "Todo el carácter es el radical n.º 142, de seis trazos. Aunque incluya una figura rectangular, no se clasifica bajo 口. En 強 es un componente, no el radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0004730900/",
    "components": [
      [
        "虫",
        "Figura completa de un pequeño animal",
        "Radical de diccionario de 虫."
      ],
      [
        "口",
        "Forma central rectangular como referencia visual",
        "Componente visual de 虫."
      ]
    ]
  },
  "強": {
    "rad": "弓",
    "loc": "弓 (n.º 57) es el radical izquierdo de diccionario; 虫 es el componente inferior derecho. La etimología histórica es más compleja que la historia del arco y el insecto.",
    "source": "https://www.kanjipedia.jp/kanji/0001515000",
    "components": [
      [
        "弓",
        "Arco; radical izquierdo",
        "Radical de diccionario de 強."
      ],
      [
        "厶",
        "Forma angular superior derecha",
        "Componente visual de 強."
      ],
      [
        "虫",
        "Insecto; componente inferior derecho",
        "Radical n.º 142 en otros caracteres; aquí es un componente."
      ]
    ]
  },
  "持": {
    "rad": "手",
    "loc": "扌 es la variante izquierda de 手 (radical n.º 64, cuatro trazos en su forma independiente y tres en esta variante). 寺 es la pieza derecha, no el radical de clasificación.",
    "source": "https://www.kanjipedia.jp/kanji/0002874500",
    "components": [
      [
        "扌",
        "Variante izquierda de 手; mano",
        "Radical de diccionario de 持 (variante gráfica)."
      ],
      [
        "寺",
        "Templo; componente fonético",
        "Componente gráfico relacionado con la formación fonética histórica."
      ]
    ]
  },
  "名": {
    "rad": "口",
    "loc": "口 (n.º 30) es el radical inferior. 夕 es la pieza superior y radical de otros caracteres, como 多.",
    "source": "https://www.kanjipedia.jp/kanji/0006666900",
    "components": [
      [
        "夕",
        "Atardecer; noche",
        "Componente visual de 名."
      ],
      [
        "口",
        "Boca",
        "Radical de diccionario de 名."
      ]
    ]
  },
  "語": {
    "rad": "言",
    "loc": "言 (n.º 149) es el radical izquierdo, llamado ごんべん. 吾 es el componente fonético a la derecha; 五 y 口 son sus partes, no los radicales de clasificación de 語.",
    "source": "https://www.kanjipedia.jp/kanji/0002110200",
    "components": [
      [
        "言",
        "Palabra; radical de comunicación",
        "Radical de diccionario de 語."
      ],
      [
        "吾",
        "Componente fonético; contiene 五 y 口",
        "Componente gráfico relacionado con la formación fonética histórica."
      ]
    ]
  }
});
/* Lección 17. Lecturas, trazos y radicales contrastados con Kanjipedia y Jitenon; variante de 今朝 confirmada en https://www.kanjipedia.jp/kotoba/0002419000; índice combinado 夂/夊 en https://www.kanjipedia.jp/sakuin/bushu/detail/3/34. Trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. Mnemotecnias y ejemplos originales. */
Object.assign(KANJIVG_STROKES,{"春":{"paths":["M28.31,25.18c1.46,0.37,4.15,0.5,5.61,0.37c12.83-1.18,22.33-2.3,36.29-3.51c2.43-0.21,4.29-0.04,6.12,0.36","M28.5,38.67c1.54,0.38,4.11,0.3,5.65,0.13c11.6-1.3,22.23-2.92,35.13-4.38c2.7-0.31,4.72-0.16,5.88,0.12","M15.38,53.48c3.09,1.06,6.46,0.72,9.62,0.27c20.13-2.87,36.38-5.75,54.15-7.79c3.03-0.35,5.97-0.37,8.98,0.11","M52.75,11.25c1,1.5,1.02,3.53,0.54,5.9C50.12,32.62,39.5,68,12.5,80.75","M53.25,41.25c2.29,0.15,29.6,28.08,35.99,32.9c2.21,1.67,5.05,2.38,7.26,2.85","M37.77,64.94c0.83,0.83,1.28,1.93,1.28,2.97c0,0.87-0.18,22.16-0.24,29.84c-0.01,1.59-0.02,2.59-0.02,2.68","M39.76,67.17c6.94-0.86,24.26-3.55,25.85-3.68c1.67-0.13,3.11,1.38,3.11,2.72c0,1.26-0.16,20.65-0.24,29.04c-0.02,2.16-0.03,3.57-0.03,3.73","M40.08,80.98c4.54-0.35,23.04-1.98,27.22-2.31","M40.08,96.98c4.29-0.23,22.79-1.73,27.47-1.81"],"sha":"1ae7332958e1f1905b8312ef193534aa86ca6cd6","source":"kanji/06625.svg"},"夏":{"paths":["M19.75,17.56c2.06,0.37,5.85,0.54,7.9,0.37c16.1-1.31,35.23-3.18,51.51-3.76c3.43-0.12,5.5,0.18,7.21,0.36","M51.24,18.88c0.26,1,0.13,2-0.12,2.58C50,24.04,49,25.66,46.25,28","M35.25,29.57c0.96,0.96,1.46,1.8,1.46,2.98c0,0.6-0.1,13.36-0.09,21.19c0,3.31,0.03,5.75,0.09,6","M37.77,31.62c7.99-1.02,29.58-3.88,31.4-3.95c2.55-0.11,4.33,0.83,4.34,3.39c0,0.9,0.01,12.2,0.01,21.69c0,1.49,0,2.95,0,4.32","M37.89,39.64c7.86-0.76,28.11-2.76,34.79-3.17","M37.91,47.78c10.21-1.03,25.21-2.41,34.37-3.1","M38.23,57.09c9.27-0.84,25.52-2.59,33.82-3.02","M47.01,59.25c0.24,1.5-0.01,2.75-1,4.14c-3.62,5.1-12.51,15.11-24.34,20.55","M48.22,66.14c1.28,0.24,2.26,0.12,3.37-0.08c4.42-0.81,6.75-1.76,12.31-2.58c3.81-0.57,3.9,1.65,2.92,3.18C61.47,75.07,40.75,92.5,17.25,98.5","M40.75,73.72c5.25-0.22,31,16.91,41.72,20.99c2.58,0.98,4.57,1.66,7.03,1.99"],"sha":"f86dbd878a01c2e4c63c249b9a59c3b96d3e131a","source":"kanji/0590f.svg"},"秋":{"paths":["M39.62,15.38c-0.12,1.25-0.96,2.35-1.7,2.99c-5.2,4.45-12.22,8.98-23.42,13.39","M8.74,43.6c0.75,0.21,2.75,0.47,4.74,0.37c7.21-0.34,16.66-1.97,27.75-3.64c1.97-0.3,3-0.46,4.24-0.25","M29.08,28.16c1.01,1.01,1.42,2.59,1.42,4.09c0,6.99-0.05,40.67-0.05,55.5c0,2.25-0.03,4.04-0.04,5","M29.43,42.97c0,1.53-0.82,3.59-1.12,4.4c-3.6,9.6-8.94,20.27-16.31,27.88","M34,52c3.3,1.92,6.1,5.77,7.88,8.25","M51,41c1.92,2.82,4.72,10.81,5.25,13.62","M87,35.75c0.25,1.38-0.09,2.6-0.94,4.18c-1.52,2.81-5.43,9.2-9.56,13.07","M66.46,16.75c1.17,1.12,1.83,2.7,1.86,3.92C69.38,59.88,62,78.5,41.75,91.5","M67.32,55.54c6.72,12.87,16.04,24.3,22.59,30.72c1.95,1.91,3.71,3.68,6.34,4.48"],"sha":"cc1da670af479f3bd88b3cd63b40169334632e74","source":"kanji/079cb.svg"},"冬":{"paths":["M44.62,15.25c0.14,1.46-0.19,2.53-0.9,3.84c-4.05,7.46-11.32,16.3-21.98,23.66","M45.86,21.96c0.81,0.29,2.21,0.43,3.89,0.18c5.75-0.88,9.61-1.32,13.36-2.17c4.04-0.92,4.68,1.79,2.97,4.69C58.5,37.5,42.25,59.38,13.75,70.75","M38.38,32.25c6.13,4.66,30.42,20.84,42.71,27.89c3.8,2.18,8.54,4.17,12.91,4.86","M47.25,65c5.56,1.41,14.36,5.8,15.75,8","M40.5,81.75c8.91,2.65,22.25,9.62,25.5,14"],"sha":"0a6af07275659c2b656da1328b705203abb409ea","source":"kanji/051ac.svg"},"朝":{"paths":["M16.88,27.13c1.87,0.37,4.34,0.34,5.62,0.12c7.35-1.23,18.38-2.86,24.74-3.37c1.6-0.13,4.33-0.68,5.89-0.07","M33.9,11.75c1.1,1,1.76,2.5,1.76,3.7c0,0.68,0.2,16.33,0.12,20.55","M17.77,38.44c1.23,0.81,2.01,2.14,2.2,3.32c0.72,4.38,3.12,18.94,3.12,19.29c0,0.4,0.13,1.4,0.26,2.2","M20.76,39.32c8.12-1.32,23.99-3.44,29.06-3.83c2.06-0.16,3.43,1.26,3.15,3.7C52.45,43.78,51,52.5,50,57.5c-0.18,0.89-0.49,2.6-0.49,3.2","M22.87,50.38c6.5-0.88,23-3.25,27.66-3.65","M24.51,61c6.86-0.75,16.99-2.25,24.07-2.95","M10.13,75.13c2.12,0.75,5.25,0.78,6.99,0.5C31,73.38,42.55,71.25,52.62,70.5c1.8-0.13,4.61-0.19,5.51,0.06","M34.65,62c1.11,1.11,1.51,2.5,1.51,3.95c0,5.55-0.01,16.22-0.08,24.8c-0.02,2.07-0.03,3.68-0.05,4.5","M65.6,20.73c0.9,0.9,1.68,2.25,1.73,3.28C69,59.5,64.75,81.5,54.75,93","M67.86,21.83c5.79-1.02,19.48-3.54,20.83-3.83c2.32-0.5,4.58,0.62,4.58,3.29c0,2.46-0.11,49.96-0.11,70.41c0,10.8-6.41,1.8-8.44-0.23","M69.05,40.67c6.45-0.92,15.95-1.92,22.79-2.73","M67.66,60.85c6.53-0.76,16.72-1.72,24.27-2.23"],"sha":"cf899b8f0644933a7bbd61bddccd8ee004da3ad3","source":"kanji/0671d.svg"},"昼":{"paths":["M29.75,17.19c1.44,0.62,3.73,0.67,5.26,0.54c8.25-0.69,28.36-3.73,36.79-4.35c2.84-0.21,4.75,1.81,4.31,3.63c-0.76,3.15-1.86,5.86-3.08,10.08","M33.25,32.5c5.64-0.6,27.15-2.94,37.53-3.94c2.49-0.24,4.34-0.4,5.18-0.44","M32.25,18.04c0.73,0.73,1.1,1.77,1.06,2.97C32.5,41.38,27.25,62.25,15,70.58","M62,32.38C68.78,43,78.05,52.08,86.45,58.67c2.46,1.93,4.88,3.69,7.93,4.46","M33.77,54.39c0.92,0.92,1.55,2.02,1.7,3.34c0.55,4.94,2.28,22.35,2.28,22.73c0,0.43,0.14,2.18,0.27,3.05","M36.03,55.57c8.32-0.86,29.01-3.23,30.67-3.33c2.46-0.15,3.54,1.46,3.32,3.29c-0.5,4.24-1.65,16.21-2.24,22.99c-0.08,0.97-0.14,1.41-0.14,2.05","M37.75,67.21c5.25-0.34,24.13-2.34,29.72-2.57","M38.97,79.82c6.44-0.47,19.72-1.71,27.71-2.11","M19.88,92.17c2.37,0.83,5.12,1.08,7.81,0.86c16.94-1.41,35.18-3.53,54.01-3.6c3.18-0.01,5.8,0.32,7.68,1.09"],"sha":"8f29507a18d41aaade7bbcf19fa31de5f77a5d66","source":"kanji/0663c.svg"},"夕":{"paths":["M52.99,13.14c0.26,1.61,0,3.47-0.49,4.61C49,26,41.38,39.25,27.56,48.97","M54,23.5c1.75,0.5,3.47,0.6,4.78,0.33c5.22-1.08,10.97-2.58,17.56-4.58c4.26-1.29,6.14,0.55,4.41,4.53C70,48.5,48.62,78.38,17.75,93","M45.25,42.62c4.84,2.36,12.04,9.2,13.25,12.88"],"sha":"76b8f69c46a4848ac3ac6918159842cecdba6f5d","source":"kanji/05915.svg"},"方":{"paths":["M52.86,12c1.07,1.07,1.73,2.5,1.73,4.41c0,4.84-0.15,7.84-0.15,11.65","M15.5,31.61c2.5,0.64,6.38,0.89,10.02,0.55C43.97,30.41,67.12,28,85.87,27.2c3.88-0.16,6.36,0.05,9.25,0.7","M53.48,47.2c6.64,1.17,13.39,0.92,18.51,0.41c3.41-0.34,5.18,1.75,4.67,4.36c-2.03,10.4-10.53,33.53-16.54,41.1c-4.79,6.04-7.12,1.17-10.09-2.07","M54.51,32.75c0.49,1.5,0.39,3.19-0.19,4.88C50.3,49.29,38.68,72.85,20.62,83.88"],"sha":"51210233177f82bab5647c4f86d98ad99c5777ec","source":"kanji/065b9.svg"}});
Object.assign(KANJI_DETAILS,{
  "春": {
    "parts": [
      [
        "",
        "Forma superior de cinco trazos; referencia visual a brotes"
      ],
      [
        "日",
        "Sol; día"
      ]
    ],
    "primary": "はる",
    "on": "しゅん",
    "kun": "はる",
    "other": [
      [
        "しゅん",
        "青春 (せいしゅん), juventud; 新春 (しんしゅん), comienzo del año; 早春 (そうしゅん), principio de la primavera"
      ]
    ],
    "usage": "春 (はる) es primavera. 春に日本へ行く significa ir a Japón en primavera. Con las estaciones, に puede marcar el momento de una acción; también es frecuente 春は暖かい para describir esa época. しゅん aparece en compuestos como 青春 y 春夏秋冬 (しゅんかしゅうとう), las cuatro estaciones. 新春 se usa en expresiones de Año Nuevo y no equivale siempre a una primavera meteorológica. Contrasta 春 con 秋 (otoño).",
    "meaningMemo": "Imagina que el sol 日 vuelve a calentar la tierra y aparecen brotes que se abren hacia los lados. Los trazos superiores son los brotes de tu dibujo mental. Así recuerdas la primavera sin confundir 春 con 日 solo. Es una asociación gráfica, no una reconstrucción histórica.",
    "readingMemo": "Imagina a una amiga llamada Haru que te invita a ver los cerezos en flor. Asocia su nombre, de dos moras, a la primavera y recupera la misma lectura en 春休み.",
    "hint": "Recuerda el nombre de la amiga que te invita a ver los cerezos y sus dos moras.",
    "examples": [
      [
        "春",
        "はる",
        "Primavera"
      ],
      [
        "春になる",
        "はるになる",
        "Llegar la primavera"
      ],
      [
        "春の花",
        "はるのはな",
        "Flores de primavera"
      ],
      [
        "春は暖かい",
        "はるはあたたかい",
        "En primavera hace un tiempo templado"
      ],
      [
        "早春",
        "そうしゅん",
        "Comienzo de la primavera"
      ],
      [
        "青春",
        "せいしゅん",
        "Juventud"
      ],
      [
        "春分",
        "しゅんぶん",
        "Equinoccio de primavera"
      ],
      [
        "春夏秋冬",
        "しゅんかしゅうとう",
        "Las cuatro estaciones (primavera, verano, otoño e invierno)"
      ]
    ]
  },
  "夏": {
    "parts": [
      [
        "一",
        "Horizontal superior"
      ],
      [
        "自",
        "Forma central semejante a 自"
      ],
      [
        "夊",
        "Forma inferior de tres trazos, pies o movimiento lento"
      ]
    ],
    "primary": "なつ",
    "on": "か・げ",
    "kun": "なつ",
    "other": [
      [
        "か",
        "夏季 (かき), temporada de verano; 初夏 (しょか), principio del verano"
      ],
      [
        "げ",
        "夏至 (げし), solsticio de verano; lectura menos frecuente"
      ]
    ],
    "usage": "夏 (なつ) es verano. 夏は暑い (なつはあつい) significa que en verano hace calor. Para temperatura ambiental se escribe 暑い; 熱い se usa para cosas calientes al tacto, como una bebida. 夏休み es vacaciones de verano y 夏祭り es festival de verano. か aparece en 夏季 y 初夏; げ, en 夏至. No confundas 夏, una estación, con 暑い, una característica del tiempo.",
    "meaningMemo": "Imagina que en pleno verano alguien se protege del sol con un sombrero ancho y camina despacio por el calor. La horizontal superior recuerda el sombrero, el bloque central la persona y los trazos inferiores sus pasos. La escena es una ayuda visual; el radical se encuentra abajo.",
    "readingMemo": "Imagina un festival de verano, 夏祭り, con un cartel que dice Natsu. Asocia el nombre del festival a las dos moras な・つ. Aprende también 夏休み, que mantiene ese sonido y reutiliza 休み. La lectura か se recupera con las cuatro estaciones en un solo compuesto.",
    "hint": "Recuerda las dos moras del nombre del festival de verano y su terminación, que lleva つ de tamaño normal.",
    "examples": [
      [
        "夏",
        "なつ",
        "Verano"
      ],
      [
        "夏祭り",
        "なつまつり",
        "Festival de verano"
      ],
      [
        "夏服",
        "なつふく",
        "Ropa de verano"
      ],
      [
        "夏は暑い",
        "なつはあつい",
        "En verano hace calor"
      ],
      [
        "真夏",
        "まなつ",
        "Pleno verano"
      ],
      [
        "初夏",
        "しょか",
        "Principio del verano"
      ],
      [
        "夏季",
        "かき",
        "Temporada estival"
      ],
      [
        "夏至",
        "げし",
        "Solsticio de verano"
      ]
    ]
  },
  "秋": {
    "parts": [
      [
        "禾",
        "Cereal; espiga de arroz"
      ],
      [
        "火",
        "Fuego"
      ]
    ],
    "primary": "あき",
    "on": "しゅう",
    "kun": "あき",
    "other": [
      [
        "しゅう",
        "秋分 (しゅうぶん), equinoccio de otoño; 初秋 (しょしゅう), principio del otoño; 春夏秋冬 (しゅんかしゅうとう), las cuatro estaciones"
      ]
    ],
    "usage": "秋 (あき) significa otoño. 秋は涼しい (あきはすずしい) describe que en otoño hace fresco. 紅葉 (こうよう) es el cambio de color del follaje, especialmente en otoño; también se lee もみじ en otros usos. La lectura china しゅう coincide con la de 周 y 週, pero los significados son diferentes. Aprende 秋分 y 春夏秋冬 como palabras completas. El radical 禾 también aparece en 私, un carácter muy común que significa yo.",
    "meaningMemo": "Imagina una cosecha de cereal junto a una pequeña hoguera en una tarde fresca de otoño. El cereal y el fuego reconstruyen la forma de 秋. Las espigas maduras te recuerdan la estación de la cosecha. Es una mnemotecnia visual, no una afirmación de que el carácter se originó al quemar campos.",
    "readingMemo": "Imagina que una amistad llamada Aki recoge hojas de otoño. Su nombre tiene las dos moras あ・き. Vincúlalo con una escena de hojas rojas y recupera esa lectura en 秋祭り o 秋の空.",
    "hint": "Recuerda el nombre de la amistad que recoge hojas otoñales.",
    "examples": [
      [
        "秋",
        "あき",
        "Otoño"
      ],
      [
        "秋の空",
        "あきのそら",
        "Cielo de otoño"
      ],
      [
        "秋晴れ",
        "あきばれ",
        "Cielo despejado de otoño"
      ],
      [
        "秋は涼しい",
        "あきはすずしい",
        "En otoño hace fresco"
      ],
      [
        "紅葉",
        "こうよう",
        "Follaje otoñal; cambio de color de las hojas"
      ],
      [
        "秋分",
        "しゅうぶん",
        "Equinoccio de otoño"
      ],
      [
        "初秋",
        "しょしゅう",
        "Principio del otoño"
      ]
    ]
  },
  "冬": {
    "parts": [
      [
        "夂",
        "Forma superior de tres trazos"
      ],
      [
        "冫",
        "Hielo; dos trazos en la parte inferior"
      ]
    ],
    "primary": "ふゆ",
    "on": "とう",
    "kun": "ふゆ",
    "other": [
      [
        "とう",
        "冬季 (とうき), temporada invernal; 冬至 (とうじ), solsticio de invierno; 冬眠 (とうみん), hibernación"
      ]
    ],
    "usage": "冬 (ふゆ) significa invierno. 冬は寒い (ふゆはさむい) significa que en invierno hace frío. 寒い describe el frío ambiental, mientras 冷たい (つめたい) se utiliza para objetos o líquidos fríos al tacto. 冬休み es vacaciones de invierno. とう se usa en compuestos como 冬季 y 冬眠. Contrasta 冬 con 夏. Las cuatro estaciones en conjunto se llaman 四季 (しき) o 春夏秋冬 (しゅんかしゅうとう).",
    "meaningMemo": "Imagina que caminas con cuidado por una superficie helada: los trazos superiores recuerdan tus pasos y las dos marcas de abajo, pequeños trozos de hielo. Esa imagen te ayuda a reconocer 冬. El radical de hielo se relaciona con el frío.",
    "readingMemo": "Imagina que soplas aire caliente sobre tus manos en invierno: «FU», y luego ves nieve, 雪 (ゆき), cuyo primer sonido es ゆ. Combina las dos pistas para recordar ふ・ゆ. Practica 冬休み con la misma lectura.",
    "hint": "Recuerda el soplido para calentarte las manos y el primer sonido de la palabra japonesa para nieve.",
    "examples": [
      [
        "冬",
        "ふゆ",
        "Invierno"
      ],
      [
        "冬服",
        "ふゆふく",
        "Ropa de invierno"
      ],
      [
        "冬は寒い",
        "ふゆはさむい",
        "En invierno hace frío"
      ],
      [
        "冬の朝",
        "ふゆのあさ",
        "Mañana de invierno"
      ],
      [
        "冬季",
        "とうき",
        "Temporada invernal"
      ],
      [
        "冬至",
        "とうじ",
        "Solsticio de invierno"
      ],
      [
        "冬眠",
        "とうみん",
        "Hibernación"
      ],
      [
        "四季",
        "しき",
        "Las cuatro estaciones"
      ]
    ]
  },
  "朝": {
    "parts": [
      [
        "十",
        "Forma superior izquierda, referencia visual"
      ],
      [
        "日",
        "Sol; día, en la parte izquierda"
      ],
      [
        "十",
        "Forma inferior izquierda, referencia visual"
      ],
      [
        "月",
        "Luna; radical derecho"
      ]
    ],
    "primary": "あさ",
    "on": "ちょう",
    "kun": "あさ",
    "other": [
      [
        "ちょう",
        "早朝 (そうちょう), primeras horas de la mañana; 朝礼 (ちょうれい), reunión matutina; 王朝 (おうちょう), dinastía"
      ],
      [
        "あした",
        "Lectura antigua o literaria para la mañana; no prioritaria"
      ],
      [
        "けさ",
        "今朝 (けさ), esta mañana; lectura de la palabra completa, también こんちょう"
      ]
    ],
    "usage": "朝 (あさ) indica las primeras horas del día. 毎朝 (まいあさ), todas las mañanas; 朝ご飯 (あさごはん), desayuno. No confundir con 明日 (あした), mañana en el sentido del día siguiente. 今朝 (けさ) significa esta mañana y tiene una lectura especial de la palabra completa; こんちょう es una variante más formal. ちょう aparece en 早朝. Con 朝 o 毎朝 no es obligatorio に cuando se usan como expresiones temporales generales; con una hora concreta se usa 朝七時に (あさしちじに), a las siete de la mañana. 午前 (ごぜん) es antes del mediodía y se usa para indicar a. m.",
    "meaningMemo": "Imagina que el sol empieza a aparecer sobre el horizonte mientras la luna aún se ve en el cielo. Los trazos de la izquierda enmarcan al sol y la luna permanece a la derecha. Así recuerdas la mañana. Esta es una asociación con la grafía moderna, no una descomposición etimológica literal.",
    "readingMemo": "Imagina que al despertarte dices «¡A SAlir de la cama!». A-SA aproxima las dos moras あ・さ. Vincula el sonido a tu rutina matinal y recupera la misma lectura en 毎朝 y 朝ご飯. 今朝 se aprende como palabra completa, con su lectura especial.",
    "hint": "Recuerda el comienzo de la frase de levantarte de la cama, con dos moras.",
    "examples": [
      [
        "朝",
        "あさ",
        "Mañana (parte del día)"
      ],
      [
        "毎朝",
        "まいあさ",
        "Todas las mañanas"
      ],
      [
        "朝ご飯",
        "あさごはん",
        "Desayuno"
      ],
      [
        "朝食",
        "ちょうしょく",
        "Desayuno (registro más formal)"
      ],
      [
        "早朝",
        "そうちょう",
        "Primeras horas de la mañana"
      ],
      [
        "明日の朝",
        "あしたのあさ",
        "Mañana por la mañana"
      ],
      [
        "朝七時",
        "あさしちじ",
        "Siete de la mañana"
      ],
      [
        "午前",
        "ごぜん",
        "Antes del mediodía; a. m."
      ]
    ]
  },
  "昼": {
    "parts": [
      [
        "尺",
        "Forma superior de medida; componente gráfico de la forma moderna"
      ],
      [
        "日",
        "Sol; día"
      ],
      [
        "一",
        "Línea inferior"
      ]
    ],
    "primary": "ひる",
    "on": "ちゅう",
    "kun": "ひる",
    "other": [
      [
        "ちゅう",
        "昼食 (ちゅうしょく), almuerzo; 昼夜 (ちゅうや), día y noche; 白昼 (はくちゅう), pleno día"
      ]
    ],
    "usage": "昼 (ひる) puede abarcar el tiempo de luz diurna o referirse específicamente al mediodía según el contexto. 昼ご飯 (ひるごはん) es almuerzo; 昼食 (ちゅうしょく) es otra palabra de registro más formal. 昼休み (ひるやすみ) es la pausa de mediodía. 正午 (しょうご) se usa para el mediodía exacto. 午後 (ごご) indica después del mediodía (p. m.), no necesariamente la tarde final. Contrasta 昼 con 夜 (よる), noche.",
    "meaningMemo": "Imagina que mides con una regla la altura del sol sobre el horizonte a mediodía. La forma superior recuerda 尺, debajo está el sol 日 y la línea del horizonte. La regla es una ayuda gráfica; la historia del carácter antiguo es diferente.",
    "readingMemo": "Recupera ひ, la lectura de 日 cuando significa sol. Imagina el sol iluminando el descanso de mediodía y añade el segundo sonido de la palabra, る. Practica las dos moras de 昼 junto a 昼ご飯, sin confundirla con 春 (はる).",
    "hint": "Recuerda la lectura nativa de sol como primera mora y distingue la palabra de mediodía de la de primavera.",
    "examples": [
      [
        "昼",
        "ひる",
        "Mediodía; tiempo diurno"
      ],
      [
        "昼間",
        "ひるま",
        "Durante el día"
      ],
      [
        "昼休み",
        "ひるやすみ",
        "Pausa del mediodía"
      ],
      [
        "昼寝",
        "ひるね",
        "Siesta"
      ],
      [
        "昼食",
        "ちゅうしょく",
        "Almuerzo"
      ],
      [
        "昼夜",
        "ちゅうや",
        "Día y noche"
      ],
      [
        "正午",
        "しょうご",
        "Mediodía exacto"
      ],
      [
        "午後",
        "ごご",
        "Después del mediodía; p. m."
      ],
      [
        "夜",
        "よる",
        "Noche (contraste)"
      ]
    ]
  },
  "夕": {
    "parts": [
      [
        "夕",
        "Forma estilizada relacionada con la luna al anochecer"
      ]
    ],
    "primary": "ゆう",
    "on": "せき",
    "kun": "ゆう",
    "other": [
      [
        "せき",
        "朝夕 (ちょうせき), mañana y tarde; 七夕 (しちせき), lectura de carácter chino menos habitual para Tanabata"
      ],
      [
        "たなばた",
        "七夕 (たなばた), festival de las estrellas: lectura especial de la palabra completa"
      ]
    ],
    "usage": "夕 (ゆう) indica el atardecer; es más frecuente en compuestos que como sustantivo aislado. 夕方 (ゆうがた) es el final de la tarde, cuando se aproxima la noche, sin un horario fijo. 夕日 (ゆうひ) es el sol poniente; 夕ご飯 (ゆうごはん) y 晩ご飯 (ばんごはん) significan cena. 夕べ (ゆうべ) puede referirse a la tarde o noche de ayer en expresiones cotidianas. せき aparece en ciertos compuestos; 七夕 se aprende prioritariamente como たなばた. No confundir el kanji 夕 con la sílaba katakana タ.",
    "meaningMemo": "Imagina una luna creciente que aparece cuando empieza a caer la tarde. Su contorno y la pequeña marca interior te ayudan a dibujar 夕. Ya viste esta pieza en 多 y 名. Distingue 夕 del katakana タ mediante el contexto y el tamaño de los caracteres: sus formas pueden ser prácticamente iguales.",
    "readingMemo": "Imagina que al atardecer miras un cartel que dice «YOU» y saludas a alguien. El sonido inglés se aproxima a ゆ, pero en la palabra japonesa hay dos moras: ゆ・う. Repasa la vocal larga en 夕方 y 夕日.",
    "hint": "Recuerda el sonido del saludo de la escena y que la vocal se prolonga durante una mora más.",
    "examples": [
      [
        "夕",
        "ゆう",
        "Atardecer"
      ],
      [
        "夕日",
        "ゆうひ",
        "Sol poniente"
      ],
      [
        "夕焼け",
        "ゆうやけ",
        "Resplandor rojizo del atardecer"
      ],
      [
        "夕ご飯",
        "ゆうごはん",
        "Cena"
      ],
      [
        "夕食",
        "ゆうしょく",
        "Cena"
      ],
      [
        "夕べ",
        "ゆうべ",
        "Tarde o noche; anoche según contexto"
      ],
      [
        "朝夕",
        "ちょうせき",
        "Mañana y tarde"
      ],
      [
        "七夕",
        "たなばた",
        "Festival de las estrellas"
      ],
      [
        "晩",
        "ばん",
        "Tarde-noche; noche (contraste)"
      ]
    ]
  },
  "方": {
    "parts": [
      [
        "方",
        "Radical completo; figura angular de cuatro trazos"
      ]
    ],
    "primary": "かた・ほう",
    "on": "ほう",
    "kun": "かた",
    "other": [
      [
        "かた",
        "Persona de forma respetuosa (あの方, aquella persona); manera de realizar algo (読み方, forma de leer)"
      ],
      [
        "ほう",
        "Dirección o lado (北の方, hacia el norte); comparación (こちらの方が, este es más...)"
      ],
      [
        "がた",
        "Variante sonora en 夕方 (ゆうがた), al final de la tarde; no es una lectura libre del carácter aislado"
      ]
    ],
    "usage": "方 tiene dos lecturas de uso muy útil. かた es una forma respetuosa de referirse a una persona: あの方 (あのかた). También indica cómo hacer algo: raíz en forma ます sin ます + 方, por ejemplo 読み方 (よみかた) y 書き方 (かきかた). ほう significa dirección, lado o alternativa comparada: 北の方 (きたのほう), hacia el norte; こちらの方が安いです (こちらのほうがやすいです), este es más barato. En 夕方 se lee がた y señala el momento de la tarde; esa sonorización se aprende en la palabra completa. 方向 (ほうこう) es dirección y 方法 (ほうほう) método. Elige la lectura según el contexto.",
    "meaningMemo": "Imagina una señal de orientación con una flecha que señala hacia un camino. El punto superior y la horizontal te ayudan a encontrar la parte inicial; los trazos inferiores muestran la dirección. Es una asociación visual, no una etimología.",
    "readingMemo": "Para かた, recuerda «CAda TArea tiene su manera de hacerse» (CA-TA) y enlaza con 読み方 y 書き方. Para ほう, visualiza dos flechas de orientación y recuerda la palabra 方向 (ほうこう). Practica ambas con frases, no como un sonido intercambiable. 夕方 utiliza がた por sonorización.",
    "hint": "Para la primera lectura, recuerda la frase sobre cómo hacer una tarea; para la segunda, el sonido inicial de la palabra dirección, con vocal larga.",
    "examples": [
      [
        "あの方",
        "あのかた",
        "Aquella persona (respetuoso)"
      ],
      [
        "書き方",
        "かきかた",
        "Forma de escribir"
      ],
      [
        "使い方",
        "つかいかた",
        "Forma de usar"
      ],
      [
        "食べ方",
        "たべかた",
        "Forma de comer"
      ],
      [
        "北の方",
        "きたのほう",
        "Hacia el norte"
      ],
      [
        "こちらの方が安い",
        "こちらのほうがやすい",
        "Este es más barato"
      ],
      [
        "方向",
        "ほうこう",
        "Dirección"
      ],
      [
        "方法",
        "ほうほう",
        "Método"
      ],
      [
        "夕方",
        "ゆうがた",
        "Final de la tarde"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "夊": {
    "n": 35,
    "strokes": 3,
    "name": "すいにょう・なつあし",
    "roman": "suinyou / natsuashi",
    "meaning": "Pasos lentos · pies",
    "description": "Radical clásico de tres trazos, gráficamente muy parecido a 夂. Kanjipedia y Jitenon agrupan ambas formas en un índice. 夏 es el ejemplo principal de esta familia; la forma inferior no indica necesariamente verano en otros caracteres.",
    "examples": [
      [
        "夏",
        "verano"
      ],
      [
        "夊",
        "pasos lentos (forma clásica)"
      ]
    ]
  },
  "禾": {
    "n": 115,
    "strokes": 5,
    "name": "のぎ・のぎへん",
    "roman": "nogi / nogihen",
    "meaning": "Cereal · espiga",
    "description": "Figura de una planta de cereal con una espiga inclinada. Como componente izquierdo recibe el nombre のぎへん. Frecuente en caracteres vinculados a cosechas y agricultura, aunque no todos conservan ese significado literal. Se distingue de 木 por el trazo oblicuo superior.",
    "examples": [
      [
        "禾",
        "cereal"
      ],
      [
        "秋",
        "otoño"
      ],
      [
        "私",
        "yo; privado"
      ],
      [
        "種",
        "semilla; tipo"
      ],
      [
        "稲",
        "arroz en planta"
      ],
      [
        "穂",
        "espiga"
      ]
    ]
  },
  "冫": {
    "n": 15,
    "strokes": 2,
    "name": "にすい",
    "roman": "nisui",
    "meaning": "Hielo · frío",
    "description": "Dos trazos asociados al agua congelada. En 冬 aparece abajo y en otros kanji a la izquierda. No confundir con 氵 (さんずい), variante de agua de tres trazos. Algunos diccionarios también indexan 冬 bajo 夂/夊.",
    "examples": [
      [
        "冬",
        "invierno"
      ],
      [
        "冷",
        "frío"
      ],
      [
        "凍",
        "congelar"
      ],
      [
        "凝",
        "凝固: solidificar"
      ]
    ]
  },
  "方": {
    "n": 70,
    "strokes": 4,
    "name": "かた・ほうへん",
    "roman": "kata / houhen",
    "meaning": "Dirección · manera",
    "description": "Carácter de cuatro trazos. Como palabra o componente expresa dirección, alternativa, persona o modo de hacer algo. Como índice clasifica un grupo reducido de caracteres, no todos con esos sentidos.",
    "examples": [
      [
        "方",
        "dirección; manera"
      ],
      [
        "旅",
        "viaje"
      ],
      [
        "旗",
        "bandera"
      ],
      [
        "族",
        "grupo; familia"
      ],
      [
        "施",
        "aplicar; realizar"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "春": {
    "rad": "日",
    "loc": "日 (n.º 72) es el radical de diccionario, situado abajo. La forma superior de cinco trazos no es 大 por separado ni el radical de clasificación.",
    "source": "https://www.kanjipedia.jp/kanji/0003229900/",
    "components": [
      [
        "",
        "Forma superior de cinco trazos; referencia visual a brotes",
        "Componente visual de 春."
      ],
      [
        "日",
        "Sol; día",
        "Radical de diccionario de 春."
      ]
    ]
  },
  "夏": {
    "rad": "夊",
    "loc": "El radical clásico 夊 (n.º 35, すいにょう) se sitúa abajo. En algunos diccionarios japoneses se agrupa con 夂 (n.º 34), como en el índice combinado de Kanjipedia y Jitenon. No es 自 ni 一. El nombre なつあし también se usa para identificarlo.",
    "source": "https://www.kanjipedia.jp/kanji/0000672800",
    "components": [
      [
        "一",
        "Horizontal superior",
        "Componente visual de 夏."
      ],
      [
        "自",
        "Forma central semejante a 自",
        "Referencia visual a la forma central; no es el radical."
      ],
      [
        "夊",
        "Forma inferior de tres trazos, pies o movimiento lento",
        "Radical de diccionario de 夏."
      ]
    ]
  },
  "秋": {
    "rad": "禾",
    "loc": "禾 (n.º 115) es el radical izquierdo, llamado のぎへん. 火 es un componente y también radical en otros caracteres, pero no es el índice principal de 秋.",
    "source": "https://www.kanjipedia.jp/kanji/0003110100",
    "components": [
      [
        "禾",
        "Cereal; espiga de arroz",
        "Radical de diccionario de 秋."
      ],
      [
        "火",
        "Fuego",
        "Radical n.º 86 en otros kanji; aquí es componente."
      ]
    ]
  },
  "冬": {
    "rad": "冫",
    "loc": "冫 (n.º 15, にすい) es el índice usado por Kanjipedia y ocupa la parte inferior. Otros diccionarios permiten buscar 冬 también bajo 夂/夊, la forma superior. No confundas el hielo de dos trazos con 氵, agua de tres trazos.",
    "source": "https://www.kanjipedia.jp/kanji/0005146200/",
    "components": [
      [
        "夂",
        "Forma superior de tres trazos",
        "Componente superior; índice alternativo en algunos diccionarios."
      ],
      [
        "冫",
        "Hielo; dos trazos en la parte inferior",
        "Radical de diccionario de 冬."
      ]
    ]
  },
  "朝": {
    "rad": "月",
    "loc": "月 (n.º 74) es el radical derecho de 朝 según Kanjipedia y Jitenon. 日 está a la izquierda como componente, pero no es el radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0004807600",
    "components": [
      [
        "十",
        "Forma superior izquierda, referencia visual",
        "Componente visual de 朝."
      ],
      [
        "日",
        "Sol; día, en la parte izquierda",
        "Radical n.º 72 en otros caracteres; aquí es componente."
      ],
      [
        "十",
        "Forma inferior izquierda, referencia visual",
        "Componente visual de 朝."
      ],
      [
        "月",
        "Luna; radical derecho",
        "Radical de diccionario de 朝."
      ]
    ]
  },
  "昼": {
    "rad": "日",
    "loc": "日 (n.º 72) es el radical de 昼, integrado en la parte inferior. La forma moderna se puede reconocer como 尺 + 旦. Tanto Kanjipedia como Jitenon lo clasifican bajo 日, no 曰.",
    "source": "https://www.kanjipedia.jp/kanji/0004743400",
    "components": [
      [
        "尺",
        "Forma superior de medida; componente gráfico de la forma moderna",
        "Componente visual de 昼."
      ],
      [
        "日",
        "Sol; día",
        "Radical de diccionario de 昼."
      ],
      [
        "一",
        "Línea inferior",
        "Componente visual de 昼."
      ]
    ]
  },
  "夕": {
    "rad": "夕",
    "loc": "Todo el carácter es el radical n.º 36, de tres trazos, llamado ゆうべ o た. Aparece en 多 y 名; solo en algunos caracteres es el radical principal. タ es una letra katakana distinta a pesar de su gran semejanza gráfica.",
    "source": "https://www.kanjipedia.jp/kanji/0003945200",
    "components": [
      [
        "夕",
        "Forma estilizada relacionada con la luna al anochecer",
        "Radical de diccionario de 夕."
      ]
    ]
  },
  "方": {
    "rad": "方",
    "loc": "Todo el carácter es el radical n.º 70, de cuatro trazos, llamado かた o ほうへん cuando aparece a la izquierda. No se clasifica bajo 亠, aunque incluya dos trazos que recuerdan esa forma.",
    "source": "https://www.kanjipedia.jp/kanji/0006332600",
    "components": [
      [
        "方",
        "Radical completo; figura angular de cuatro trazos",
        "Radical de diccionario de 方."
      ]
    ]
  }
});
/* Lección 18: lecturas, significados y radicales contrastados con Kanjipedia y Jitenon; 足/脚: https://www.kanjicafe.jp/detail/9740.html ; 今夜: https://kotobank.jp/word/%E4%BB%8A%E5%A4%9C-506777 ; inspiración metodológica (componentes y asociación): https://www.wanikani.com/kanji/%E6%99%A9 y https://www.wanikani.com/kanji/%E9%81%93 . Mnemotecnias y ejemplos propios. Trazos KanjiVG © Ulrich Apel, CC BY-SA 3.0. */
Object.assign(KANJIVG_STROKES,{"晩":{"paths":["M14.27,24.74c0.69,0.69,1.02,1.72,1.02,3.21c0,1.17-0.05,27.59-0.03,39.55c0.01,3.25,0.02,5.43,0.03,5.75","M16.22,26.52c2.01-0.32,10.55-2.23,14.65-3.04c3.31-0.66,3.86,0.28,3.8,3.4c-0.11,6.35,0.04,26.17-0.01,37.37c-0.02,4.63-0.03,7.85-0.03,8.14","M16.23,46.66c3.64-0.41,14.14-2.04,17.54-2.11","M16.39,68.39c4.07-0.38,11.48-1.52,17.12-1.98","M57.89,14.65c0.04,0.5,0.16,1.3-0.08,1.99C56.25,21.12,52,28.38,44.44,35.47","M56.6,21.75c2.05,0,15.79-2.59,17.94-2.83c1.85-0.2,2.8,2.19,2.03,3.21c-3.25,4.27-8.05,9.13-13.19,15.97","M46.76,40.6c0.76,0.76,1.12,1.65,1.4,3.17c0.79,4.23,1.58,7.61,2.24,12.95c0.16,1.27,0.31,2.61,0.46,4.02","M48.65,41.96c8.56-1.78,26.47-4.7,33.25-5.7c2.41-0.36,4.77,0.6,4.23,3.62c-0.91,5.09-1.5,7.38-3.4,13.87c-0.27,0.94-0.69,1.93-1.1,3.03","M63.88,41c0.87,0.87,1.4,2,1.4,3.25c0,4.75,0,9,0,11","M51.38,58.25c3.8-0.5,25.55-3.25,29.74-3.5","M56.64,61.75c0.08,0.79,0.32,2.1-0.16,3.18C53.25,72.25,45.5,84.5,28.67,94.17","M69.19,59.37c0.97,0.97,1.26,2.29,1.26,3.91c0,6.84-0.14,14.22-0.14,19.57c0,9.03,1.07,10.44,13.22,10.44c12.6,0,13.36-2.28,13.36-8.31"],"sha":"97a66e796d4317ede964ef6b5176c7ccd114c538","source":"kanji/06669.svg"},"夜":{"paths":["M52.27,10.5c1.24,1.24,1.92,2.75,1.92,4.26c0,4.29-0.12,5.13-0.12,8.81","M20,27.47c2.58,0.33,5.52,0.3,9.16-0.04c17.5-1.67,34.28-3.92,51.31-4.98c3.54-0.22,5.63-0.21,8.28,0.33","M34.26,36c0.31,2-0.06,3.89-0.76,5.34c-4.44,9.2-10.07,17.85-20.25,29.05","M27.73,55.9c0.77,1.1,1.26,2.51,1.26,3.84c0,8.77,0.17,23.89,0.04,32.77C29,94.78,28.97,96.68,28.97,98","M60.5,32c0.13,1.12,0.18,2.04-0.15,2.89C57.86,41.41,52.87,50.32,45,57","M62.21,39.36c1.04,0.14,2.54,0.26,3.52,0.12c4.52-0.61,8.27-1.61,11.9-3.12c3-1.25,4.38,0.75,3.47,3.02C74.75,55.25,61,78.88,38.25,90","M56.75,49.12c2.73,1.25,7.04,5.14,7.73,7.08","M45,62.75c7.38,0.75,28.23,18.89,38.64,25.59c3.13,2.01,6.66,4,10.36,4.66"],"sha":"42e3990091c8165e65f44a3f9c929edada0b81c9","source":"kanji/0591c.svg"},"心":{"paths":["M16.88,52.75c0,6.32-1.46,17.69-3.75,23","M31.25,49.25c9,22.75,27,35.5,53.25,32.25c7.75-0.96,7.25-4.75,3-9.5","M50.25,26c2,5.12,7.5,13.75,8.75,7.75","M85.5,30c4,2.75,7.62,7,10.5,14"],"sha":"d54280f27469ccfd3f9ae084d874e9a7a63344ef","source":"kanji/05fc3.svg"},"手":{"paths":["M61.48,11.5c0.02,1-0.61,1.88-1.67,2.9c-3.27,3.15-13.69,8.23-28.57,11.85","M26.38,42.92c1.8,0.46,3.61,0.67,5.68,0.38C46,41.38,58.4,39,71.37,37.75c1.92-0.19,4.62-0.38,7.25,0.04","M13.27,62.87c2.71,0.63,4.86,0.6,7.22,0.38c22.63-2.12,46.13-5.62,67.7-7c2.01-0.13,4.83,0,7.46,0.37","M48.88,23.55C60.38,31,62.73,63.66,57.83,89.87c-2.08,11.13-8.64,2.34-9.89,1.17"],"sha":"05fc175f16faa9e7eb0a38435bd1ccaf5638d6af","source":"kanji/0624b.svg"},"足":{"paths":["M29.75,18.99c0.82,0.82,1.43,1.68,1.66,2.33c1.15,3.39,3.44,13.48,4.61,18.68c0.34,1.51,0.59,2.61,0.68,3","M31.56,19.63c12.09-1.87,34.1-5.01,40.27-5.14c2.89-0.06,3.98,2.41,3.7,3.88c-0.73,3.84-3.94,15.23-4.51,17.27","M37.25,40.74c7.07-0.43,20.75-2.48,31.53-3.73c1.71-0.2,3.34-0.14,4.86-0.32","M52.75,41c0.81,0.81,1.4,1.75,1.4,3.62c0,5.11,0.37,32.49,0.35,33.88","M55.75,59.25C56.94,59.25,66.25,57.75,73.54,56.53C75.08,56.27,76.53,56.25,77.75,56.25","M36.49,55c0.13,1.5,0.14,3.05-0.2,4.35c-2.04,7.78-10.16,24.15-17.79,30.9","M33.25,70.75C41.75,72.12,67,87.38,82,92.5c2.94,1,6.85,1.68,9.75,2"],"sha":"a35805aba7d0a49603f0a48a8242736bb9c2d551","source":"kanji/08db3.svg"},"体":{"paths":["M31.75,16.25c0.23,2.15-0.05,3.95-0.8,5.78C26.88,32,21,45.88,9.12,60","M23.78,42.75c1.11,1.11,1.23,2.89,1.31,4.49c0.46,10.12-0.23,30.08-0.5,41.01c-0.06,2.38-0.09,4.36-0.09,5.75","M37.28,36.89c0.95,0.24,3.21,0.59,5.72,0.36c11.97-1.12,30.25-4,42.78-4.7c2.52-0.14,4.42,0.01,6,0.25","M61.88,12c1.06,1.06,1.6,2.75,1.6,4.38c0,0.85,0.05,55.5-0.12,74.13c-0.03,2.9-0.05,4.93-0.08,5.74","M61.88,36.37c0,1.38-0.51,2.64-0.94,3.49C55.07,51.39,42.61,66.29,32.5,72.5","M64.38,36.75c3.77,7.25,17.11,24.4,23.75,30.78c1.71,1.64,3.85,3.76,6.13,4.47","M46.54,74.65c1.23,0.29,3.48,0.39,4.71,0.29c10.8-0.93,17.26-2.18,24.7-2.46c2.05-0.08,3.28,0.14,4.3,0.28"],"sha":"250238fc14ff96150e9044f377f3b6e96f7f220f","source":"kanji/04f53.svg"},"首":{"paths":["M35.25,17.5c2.93,1.85,7.58,7.59,8.31,10.47","M69.97,13.68c0.53,0.82,0.4,2.07-0.14,3.35c-1.42,3.32-4.2,8.22-7.83,12.22","M15.63,36.23c2.06,0.54,5,0.65,7.88,0.29c19.56-2.42,45.12-5.14,62.68-6.23c3.42-0.21,5.48,0.01,7.19,0.28","M52.77,35.67c0.23,0.83,0.12,2.01-0.05,2.45c-1.22,3.12-2.97,7.1-6.42,10.77","M35.56,49.74c0.85,0.85,1.23,2.02,1.23,3.38c0,1.11-0.03,27.21-0.04,37.26c0,2.25,0,3.69,0,3.88","M37.77,51.46c8.43-1.02,29.5-3.93,32.01-4.09c2.59-0.17,4.41,1.13,4.41,3.45c0,1.62-0.51,22.71-0.5,37.61c0,1.53,0.05,3.07,0.05,4.72","M37.99,64.27c7.76-0.64,27.51-2.64,34.59-2.9","M38.27,77.93c10.11-1.05,24.61-2.8,34.16-3.28","M38.34,91.88c8.28-0.5,25.03-2,33.85-2.52"],"sha":"97cca6adde812f726f782ff840cd351ffb8a0caa","source":"kanji/09996.svg"},"道":{"paths":["M49.38,14.88c2.61,1.78,6.73,7.3,7.38,10.06","M77.25,12.5c0.06,0.84-0.03,1.66-0.37,2.42c-1.38,3.08-3.38,6.7-6.63,10.2","M42.06,32.6c1.75,0.45,4.97,0.38,6.7,0.2c9.99-1.05,25.86-2.93,36.82-3.2c2.91-0.07,4.8,0.15,6.12,0.44","M64.26,33.62c0.25,0.1-0.23,1.75-0.39,2.04c-1.03,1.93-2.08,4.55-4.5,7.09","M51.06,43.52c0.77,0.77,1.13,1.71,1.13,2.82c0,0.9-0.1,22.98-0.06,31.9c0.01,2.08,0.03,3.45,0.06,3.66","M53.01,45.09c6.24-0.71,22.66-2.75,24.6-2.88c1.96-0.14,3.35,0.55,3.35,2.81c0,1.08-0.57,23.4-0.8,32.24c-0.05,2-0.09,3.28-0.12,3.43","M52.9,55.9c6.1-0.4,20.85-2.15,26.64-2.34","M53.11,67.65c6.85-0.47,19.47-1.75,26.13-1.75","M53.36,79.25c5.14,0,18.66-1.07,25.31-1.07","M19.75,20c3.38,1.75,8,6.12,9.5,8.75","M13,51.53c2.25,0.86,3.75,0.43,4.75,0.22s9-3.47,10.5-3.9c2.96-0.85,4.22,0.21,2.44,3.03c-6.56,10.38-6.81,8.5-0.11,14.4c2.39,2.1,2.15,3.52-0.57,5.48C25.5,74,21.75,76.25,17.5,79.04","M12.5,81.71c3.11-0.47,9.22-0.87,13.97-0.71c7.15,0.25,31.13,8.25,35.71,9.46C74.61,93.76,81.62,95.5,91,96.05"],"sha":"86f029e1896647f65981448c2ad34f2ca4c1839d","source":"kanji/09053.svg"}});
Object.assign(KANJI_DETAILS,{
  "晩": {
    "parts": [
      [
        "日",
        "Sol; día"
      ],
      [
        "免",
        "Forma derecha relacionada con 免, componente fonético histórico"
      ]
    ],
    "primary": "ばん",
    "on": "ばん",
    "kun": "くれ・おそ（い）（fuera de las lecturas habituales）",
    "other": [
      [
        "ばん",
        "今晩 (こんばん), esta noche; 毎晩 (まいばん), todas las noches; 晩秋 (ばんしゅう), finales de otoño"
      ]
    ],
    "usage": "晩 (ばん) expresa la tarde-noche o noche, especialmente en expresiones de rutina: 毎晩, todas las noches; 晩ご飯, cena. 夕方 destaca el final de la tarde y 夜 la noche en general. No hay una frontera horaria universal entre 晩 y 夜. 今晩 (こんばん) e 今夜 (こんや) significan esta noche; こんばんは es el saludo buenas noches (se escribe con は final), distinto de おやすみなさい, que se dice al ir a dormir o despedirse de noche. 晩 también expresa una etapa tardía, como 晩秋, final del otoño. No es una forma habitual de escribir el adjetivo 遅い.",
    "meaningMemo": "Imagina que al sol 日 le conceden permiso para terminar su jornada y marcharse a descansar. La pieza derecha te recuerda a 免, que también reconociste en 勉. Cuando desaparece el sol comienza la tarde-noche. Es una asociación gráfica original, inspirada en el método de vincular componentes y escenas concretas; no una explicación etimológica literal.",
    "readingMemo": "Imagina que los últimos rayos del sol se VAN al terminar el día. En español la v y la b suelen sonar igual; el sonido de «van» aproxima ばん. Recupera ese sonido en 毎晩 y 晩ご飯, palabras que comparten la misma lectura.",
    "hint": "Recuerda lo que hacen los últimos rayos del sol cuando se marchan; la palabra japonesa termina en nasal.",
    "examples": [
      [
        "晩",
        "ばん",
        "Tarde-noche; noche"
      ],
      [
        "毎晩",
        "まいばん",
        "Todas las noches"
      ],
      [
        "晩ご飯",
        "ばんごはん",
        "Cena"
      ],
      [
        "昨晩",
        "さくばん",
        "Anoche"
      ],
      [
        "朝晩",
        "あさばん",
        "Por la mañana y por la noche"
      ],
      [
        "こんばんは",
        "こんばんは",
        "Buenas noches (saludo)"
      ],
      [
        "晩秋",
        "ばんしゅう",
        "Final del otoño"
      ],
      [
        "夕方",
        "ゆうがた",
        "Final de la tarde (contraste)"
      ]
    ]
  },
  "夜": {
    "parts": [
      [
        "亠",
        "Cubierta superior, referencia visual"
      ],
      [
        "亻",
        "Persona, forma izquierda"
      ],
      [
        "",
        "Forma derecha que incluye una variante gráfica de 夕"
      ]
    ],
    "primary": "よる",
    "on": "や",
    "kun": "よ・よる",
    "other": [
      [
        "よ",
        "夜中 (よなか), en plena noche; 夜明け (よあけ), amanecer"
      ],
      [
        "や",
        "今夜 (こんや), esta noche; 深夜 (しんや), noche avanzada; 夜景 (やけい), paisaje nocturno"
      ]
    ],
    "usage": "夜 (よる) es noche como periodo del día, en oposición a 昼 (ひる). 夜に勉強する y 夜、勉強する pueden indicar estudiar por la noche; 毎晩勉強する, estudiar todas las noches. 今夜 (こんや) y 今晩 (こんばん) son expresiones equivalentes en muchos contextos; 今宵 (こよい) es otra palabra, más literaria. Para decir anoche son habituales 昨日の夜 (きのうのよる), 昨夜 (さくや／ゆうべ) y 昨晩 (さくばん). 夜中 significa en plena noche, mientras 深夜 suele referirse a horas avanzadas. No uses la lectura よる dentro de todos los compuestos: depende de la palabra.",
    "meaningMemo": "Imagina a una persona que llega a casa cuando ya está oscuro. Bajo el techo reconoce una silueta parecida a la media luna de 夕. Los componentes de la grafía moderna te ayudan a recordar la noche; históricamente 夕 y otros elementos cambiaron de forma.",
    "readingMemo": "Imagina que de noche dices «YO voy RUmbo a casa». Las sílabas destacadas de YO y RUmbo aproximan よ・る. Para や recupera la palabra 今夜 y para よ la palabra 夜中.",
    "hint": "Recuerda las sílabas iniciales de la frase sobre regresar a casa de noche.",
    "examples": [
      [
        "夜",
        "よる",
        "Noche"
      ],
      [
        "夜中",
        "よなか",
        "En plena noche"
      ],
      [
        "夜明け",
        "よあけ",
        "Amanecer"
      ],
      [
        "夜ご飯",
        "よるごはん",
        "Cena (uso cotidiano)"
      ],
      [
        "深夜",
        "しんや",
        "Noche avanzada"
      ],
      [
        "夜景",
        "やけい",
        "Paisaje nocturno"
      ],
      [
        "昨夜",
        "さくや／ゆうべ",
        "Anoche"
      ],
      [
        "昼夜",
        "ちゅうや",
        "Día y noche"
      ]
    ]
  },
  "心": {
    "parts": [
      [
        "心",
        "Forma estilizada del corazón; radical completo"
      ]
    ],
    "primary": "こころ",
    "on": "しん",
    "kun": "こころ",
    "other": [
      [
        "しん",
        "安心 (あんしん), tranquilidad; 心配 (しんぱい), preocupación; 心臓 (しんぞう), corazón como órgano"
      ],
      [
        "うら",
        "Lectura fuera de las habituales, no prioritaria"
      ]
    ],
    "usage": "心 (こころ) expresa corazón en sentido emocional, mente, intención o sentimientos. Para el órgano físico se usa normalmente 心臓 (しんぞう). 安心する significa sentirse tranquilo o aliviado; 心配する (しんぱいする), preocuparse. 心配しないでください significa por favor, no se preocupe. 心 también es un radical frecuente en caracteres de pensamiento y emociones: 忄 a la izquierda, como en 怖, y 心 abajo, como en 思. No confundas 心 con 気: sus sentidos se solapan en algunos contextos, pero no son intercambiables.",
    "meaningMemo": "Imagina un corazón latiendo y tres pequeñas ondas de emoción a su alrededor. La curva y las marcas te ayudan a distinguir sus cuatro trazos. El carácter antiguo representa el corazón; en japonés moderno también expresa la vida emocional y mental.",
    "readingMemo": "Imagina un COCO ROjo que guarda tus sentimientos. Sus sonidos aproximan こ・こ・ろ: tres moras, con las dos primeras iguales. Para しん recupera 安心, que aprendiste junto con 安.",
    "hint": "Recuerda el objeto redondo de color rojo que guarda tus emociones y sus dos primeras sílabas repetidas.",
    "examples": [
      [
        "心",
        "こころ",
        "Corazón; mente"
      ],
      [
        "安心",
        "あんしん",
        "Tranquilidad; alivio"
      ],
      [
        "安心する",
        "あんしんする",
        "Sentirse aliviado"
      ],
      [
        "心配する",
        "しんぱいする",
        "Preocuparse"
      ],
      [
        "心臓",
        "しんぞう",
        "Corazón (órgano)"
      ],
      [
        "中心",
        "ちゅうしん",
        "Centro"
      ],
      [
        "心理",
        "しんり",
        "Psicología; estado mental"
      ],
      [
        "心から",
        "こころから",
        "De corazón; sinceramente"
      ]
    ]
  },
  "手": {
    "parts": [
      [
        "手",
        "Silueta estilizada de una mano abierta"
      ]
    ],
    "primary": "て",
    "on": "しゅ（ず en algunas palabras）",
    "kun": "て・た",
    "other": [
      [
        "しゅ",
        "選手 (せんしゅ), deportista o jugador; 握手 (あくしゅ), apretón de manos"
      ],
      [
        "た",
        "手綱 (たづな), riendas; lectura nativa en ciertos compuestos"
      ],
      [
        "じょうず・へた",
        "上手 (じょうず), hábil; 下手 (へた), poco hábil: aprender como palabras completas"
      ]
    ],
    "usage": "手 (て) es mano y, según el contexto, puede referirse al brazo o a una técnica. 手を洗う significa lavarse las manos; 手を上げる, levantar la mano. 手紙 significa carta de correspondencia; no se interpreta literalmente como papel de la mano. 上手 (じょうず) y 下手 (へた) son adjetivos en な que expresan habilidad o falta de habilidad: 日本語が上手です, habla bien japonés; 絵が下手です, se le da mal dibujar. 得意 (とくい) es una forma frecuente de hablar de aquello que a uno se le da bien. 手伝う (てつだう) significa ayudar.",
    "meaningMemo": "Mira tu mano abierta: imagina los dedos extendidos y el trazo que une la palma con la muñeca. La figura de cuatro trazos se relaciona históricamente con una mano. Cuando se comprime a la izquierda se convierte en 扌, que ya estudiaste con 持.",
    "readingMemo": "Imagina que sostienes una taza de TÉ con una mano. La palabra té aproxima la única mora て. Usa la escena de escribir una carta a mano para recuperar la misma lectura en 手紙. Para しゅ, practica 選手.",
    "hint": "Imagina la taza que sostienes en la escena de la ficha y recuerda qué había dentro. La lectura tiene una sola mora.",
    "examples": [
      [
        "手",
        "て",
        "Mano"
      ],
      [
        "手を洗う",
        "てをあらう",
        "Lavarse las manos"
      ],
      [
        "手伝う",
        "てつだう",
        "Ayudar"
      ],
      [
        "手首",
        "てくび",
        "Muñeca"
      ],
      [
        "上手",
        "じょうず",
        "Hábil; bueno en algo"
      ],
      [
        "下手",
        "へた",
        "Poco hábil"
      ],
      [
        "選手",
        "せんしゅ",
        "Deportista; jugador"
      ],
      [
        "握手",
        "あくしゅ",
        "Apretón de manos"
      ],
      [
        "手袋",
        "てぶくろ",
        "Guantes"
      ]
    ]
  },
  "足": {
    "parts": [
      [
        "口",
        "Figura rectangular superior, referencia visual a una articulación"
      ],
      [
        "",
        "Trazos inferiores semejantes a un pie apoyado"
      ]
    ],
    "primary": "あし",
    "on": "そく",
    "kun": "あし・た（りる）・た（る）・た（す）",
    "other": [
      [
        "た（りる）・た（る）",
        "足りる (たりる), bastar o ser suficiente; 足る (たる), ser suficiente (registro menos cotidiano)"
      ],
      [
        "た（す）",
        "足す (たす), añadir o sumar"
      ],
      [
        "そく",
        "遠足 (えんそく), excursión; 不足 (ふそく), falta; 一足 (いっそく), un par de zapatos o calcetines"
      ]
    ],
    "usage": "足 (あし) significa pie, pierna o pata según el contexto. 脚 (también あし) suele emplearse cuando se destaca la pierna completa, las patas de animales o los soportes de un objeto. En el uso cotidiano 足 es muy general y las grafías se solapan. 足りる es ser suficiente, del grupo II: 足ります (たります), 足りない (たりない), 足りて (たりて). お金が足りない significa que no alcanza el dinero. 足す es añadir o sumar, del grupo I: 足します (たします), 足さない (たさない), 足して (たして). そく aparece también al contar pares de calzado o calcetines: 一足 (いっそく), 二足 (にそく).",
    "meaningMemo": "Imagina una rodilla y una pierna que termina en un pie apoyado en el suelo. La caja de arriba te recuerda la articulación; la parte inferior, el pie. Compáralo con 走: el carácter de correr tiene arriba una forma semejante a 土, no una caja.",
    "readingMemo": "Imagina que A un SHIba, el perro japonés, le limpias una pata. Las dos pistas son A y el comienzo de Shiba: あ・し. Para los sentidos de suficiencia y suma, aprende 足りる y 足す como palabras diferentes.",
    "hint": "Recuerda la escena de limpiar la pata del perro japonés y sus dos sonidos iniciales.",
    "examples": [
      [
        "足",
        "あし",
        "Pie; pierna; pata"
      ],
      [
        "足が痛い",
        "あしがいたい",
        "Me duele el pie o la pierna"
      ],
      [
        "足首",
        "あしくび",
        "Tobillo"
      ],
      [
        "足りない",
        "たりない",
        "No ser suficiente; faltar"
      ],
      [
        "足す",
        "たす",
        "Añadir; sumar"
      ],
      [
        "一足",
        "いっそく",
        "Un par de calzado o calcetines"
      ],
      [
        "遠足",
        "えんそく",
        "Excursión"
      ],
      [
        "不足",
        "ふそく",
        "Falta; insuficiencia"
      ],
      [
        "満足",
        "まんぞく",
        "Satisfacción"
      ]
    ]
  },
  "体": {
    "parts": [
      [
        "亻",
        "Persona, variante de 人"
      ],
      [
        "本",
        "Libro; base; componente derecho de la forma moderna"
      ]
    ],
    "primary": "からだ",
    "on": "たい・てい",
    "kun": "からだ",
    "other": [
      [
        "たい",
        "体力 (たいりょく), fuerza o resistencia física; 体育 (たいいく), educación física; 体調 (たいちょう), condición física"
      ],
      [
        "てい",
        "体裁 (ていさい), apariencia o presentación; vocabulario complementario"
      ]
    ],
    "usage": "体 (からだ) es cuerpo. 体が大きい indica que alguien tiene un cuerpo grande; 体を動かす significa mover el cuerpo. 体調 (たいちょう) es el estado físico o cómo te encuentras; 体調が悪い, no encontrarse bien. 体力 (たいりょく) es fuerza física o resistencia, y 体育 (たいいく), educación física. 身体 puede leerse しんたい o からだ según el uso; para el sustantivo cotidiano se prioriza 体. La forma tradicional 體 se clasifica bajo 骨, pero la forma moderna 体 se clasifica bajo 人.",
    "meaningMemo": "Imagina una persona con un libro de anatomía que le muestra la estructura básica de su cuerpo. Persona más 本 te ayuda a recordar la forma actual. Es una asociación visual, no la etimología: la grafía tradicional 體 contiene 骨, hueso, y tiene otra estructura.",
    "readingMemo": "Imagina la frase «la CARA DA pistas de cómo se encuentra el cuerpo». Las sílabas de CARA DA aproximan か・ら・だ. Vincula la lectura con una imagen del cuerpo entero, no solo de la cara.",
    "hint": "Recuerda las primeras palabras de la frase sobre lo que revela el rostro.",
    "examples": [
      [
        "体",
        "からだ",
        "Cuerpo"
      ],
      [
        "体を動かす",
        "からだをうごかす",
        "Mover el cuerpo"
      ],
      [
        "体調",
        "たいちょう",
        "Estado físico; cómo te encuentras"
      ],
      [
        "体育",
        "たいいく",
        "Educación física"
      ],
      [
        "身体",
        "しんたい／からだ",
        "Cuerpo"
      ],
      [
        "人体",
        "じんたい",
        "Cuerpo humano"
      ],
      [
        "全体",
        "ぜんたい",
        "Totalidad"
      ],
      [
        "体験",
        "たいけん",
        "Experiencia directa"
      ]
    ]
  },
  "首": {
    "parts": [
      [
        "丷",
        "Dos marcas superiores; referencia visual"
      ],
      [
        "一",
        "Horizontal"
      ],
      [
        "自",
        "Forma inferior semejante a 自"
      ]
    ],
    "primary": "くび",
    "on": "しゅ",
    "kun": "くび",
    "other": [
      [
        "しゅ",
        "首都 (しゅと), capital; 首相 (しゅしょう), primer ministro; 部首 (ぶしゅ), radical de diccionario"
      ],
      [
        "こうべ・かしら",
        "Cabeza o jefe: lecturas literarias o menos habituales de 首"
      ]
    ],
    "usage": "首 (くび) significa cuello en el uso cotidiano. 手首 (てくび) es muñeca; 足首 (あしくび), tobillo. 首輪 (くびわ) significa collar de un animal. しゅ aparece en 首都 (capital), 首相 (primer ministro) y 部首 (radical de diccionario), palabra que resulta útil para estudiar kanji. 首 también representa la cabeza, el comienzo o la persona que dirige un grupo en ciertos compuestos. No confundas 首 (cuello) con 頭 (あたま, cabeza) en el vocabulario cotidiano.",
    "meaningMemo": "Imagina la cabeza de una persona con dos mechones de pelo encima y la parte del cuello que sostiene la cabeza. La forma antigua representaba la cabeza humana; la escena sirve para recordar la grafía moderna. No confundas su parte inferior con 目 sin el trazo adicional de arriba.",
    "readingMemo": "Imagina que CU-bres tu cuello con una bufanda BI-color. CU-BI aproxima く・び. Practica 手首 y 足首 para reutilizar la lectura sin inventar una palabra nueva.",
    "hint": "Recuerda la escena de la bufanda de dos colores. La lectura tiene dos moras y la segunda empieza con b.",
    "examples": [
      [
        "首",
        "くび",
        "Cuello"
      ],
      [
        "手首",
        "てくび",
        "Muñeca"
      ],
      [
        "足首",
        "あしくび",
        "Tobillo"
      ],
      [
        "首輪",
        "くびわ",
        "Collar de un animal"
      ],
      [
        "首をかしげる",
        "くびをかしげる",
        "Inclinar la cabeza (perplejidad)"
      ],
      [
        "部首",
        "ぶしゅ",
        "Radical de diccionario"
      ],
      [
        "首相",
        "しゅしょう",
        "Primer ministro"
      ],
      [
        "頭",
        "あたま",
        "Cabeza (contraste)"
      ]
    ]
  },
  "道": {
    "parts": [
      [
        "辶",
        "Variante de 辵; recorrido o movimiento"
      ],
      [
        "首",
        "Cuello; cabeza; componente fonético histórico"
      ]
    ],
    "primary": "みち",
    "on": "どう・とう",
    "kun": "みち",
    "other": [
      [
        "どう",
        "道路 (どうろ), carretera; 道具 (どうぐ), herramienta; 書道 (しょどう), caligrafía; 弓道 (きゅうどう), arquería tradicional"
      ],
      [
        "とう",
        "Lectura china menos frecuente: 神道 (しんとう), sintoísmo (también しんどう)"
      ],
      [
        "い（う）",
        "Decir o expresar, lectura fuera de las habituales"
      ]
    ],
    "usage": "道 (みち) significa camino, calle o vía. 道を歩く (みちをあるく), caminar por el camino; この道をまっすぐ行く, seguir recto por esta calle. 道路 (どうろ) es carretera o vía. 道具 (どうぐ) es herramienta o utensilio; 書道, 弓道 y 柔道 utilizan 道 en el sentido de disciplina o camino de aprendizaje. En 北海道 (ほっかいどう), Hokkaidō, también se lee どう. La lectura とう se encuentra en 神道 (しんとう). Para hablar de indicaciones, combina 道 con 右, 左, 前, 後 y 駅, que ya estudiaste.",
    "meaningMemo": "Imagina una persona que dirige la mirada hacia delante y sigue un camino. Su cabeza 首 te orienta, y 辶 dibuja el recorrido. Reutiliza el radical de movimiento de 週 y el carácter anterior 首. Esta escena de orientación es una ayuda de memoria; la formación histórica es más compleja.",
    "readingMemo": "Imagina que alguien te dice «MI CHIca conoce el camino de regreso». Las dos sílabas destacadas aproximan み・ち. Para どう, recupera el sonido final de 弓道 y 書道, dos disciplinas que ya conoces.",
    "hint": "Recupera la frase de la ficha sobre quién conoce el camino. La lectura tiene dos moras y las dos comparten la vocal i.",
    "examples": [
      [
        "道",
        "みち",
        "Camino; calle"
      ],
      [
        "この道",
        "このみち",
        "Este camino"
      ],
      [
        "道を歩く",
        "みちをあるく",
        "Caminar por el camino"
      ],
      [
        "道路",
        "どうろ",
        "Carretera; vía"
      ],
      [
        "書道",
        "しょどう",
        "Caligrafía japonesa"
      ],
      [
        "弓道",
        "きゅうどう",
        "Arquería tradicional japonesa"
      ],
      [
        "柔道",
        "じゅうどう",
        "Judo"
      ],
      [
        "北海道",
        "ほっかいどう",
        "Hokkaidō"
      ],
      [
        "神道",
        "しんとう",
        "Sintoísmo"
      ],
      [
        "道を聞く",
        "みちをきく",
        "Preguntar cómo llegar"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "心": {
    "n": 61,
    "strokes": 4,
    "name": "こころ・りっしんべん・したごころ",
    "roman": "kokoro / risshinben / shitagokoro",
    "meaning": "Corazón · mente · sentimientos",
    "description": "Representación estilizada del corazón. La variante izquierda 忄 tiene tres trazos; también aparece abajo como 心 o ⺗. Frecuente en caracteres de pensamientos, emociones y actitudes.",
    "examples": [
      [
        "心",
        "corazón; mente"
      ],
      [
        "思",
        "pensar"
      ],
      [
        "忘",
        "olvidar"
      ],
      [
        "想",
        "imaginar"
      ],
      [
        "怖",
        "miedo"
      ],
      [
        "情",
        "emoción"
      ]
    ]
  },
  "足": {
    "n": 157,
    "strokes": 7,
    "name": "あし・あしへん",
    "roman": "ashi / ashihen",
    "meaning": "Pie · pierna · desplazamiento",
    "description": "Forma relacionada con la extremidad inferior. La variante izquierda ⻊ se comprime para acompañar a otros componentes. Frecuente en caracteres de movimiento, pasos y caminos.",
    "examples": [
      [
        "足",
        "pie; pierna"
      ],
      [
        "路",
        "camino"
      ],
      [
        "跳",
        "saltar"
      ],
      [
        "踏",
        "pisar"
      ],
      [
        "距",
        "distancia"
      ]
    ]
  },
  "首": {
    "n": 185,
    "strokes": 9,
    "name": "くび",
    "roman": "kubi",
    "meaning": "Cuello · cabeza",
    "description": "Representación antigua de la cabeza humana. Como radical clasifica pocos caracteres; aparece como componente de 道, cuyo radical es 辵. No confundir el índice completo con 自.",
    "examples": [
      [
        "首",
        "cuello; cabeza"
      ],
      [
        "馘",
        "carácter antiguo relacionado con cortar una oreja (no prioritario)"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "晩": {
    "rad": "日",
    "loc": "日 (n.º 72) es el radical a la izquierda. La pieza derecha de ocho trazos es una forma de 免; el carácter moderno tiene doce trazos. La variante antigua 晚 tiene once.",
    "source": "https://www.kanjipedia.jp/kanji/0005777400",
    "components": [
      [
        "日",
        "Sol; día",
        "Radical de diccionario de 晩."
      ],
      [
        "免",
        "Forma derecha relacionada con 免, componente fonético histórico",
        "Referencia gráfica al componente fonético histórico."
      ]
    ]
  },
  "夜": {
    "rad": "夕",
    "loc": "夕 (n.º 36, tres trazos) es el radical de diccionario, integrado en una forma modificada a la derecha. 亠 y 亻 son ayudas de reconocimiento visual, no el índice de 夜.",
    "source": "https://www.kanjipedia.jp/kanji/0006776700",
    "components": [
      [
        "亠",
        "Cubierta superior, referencia visual",
        "Componente visual de 夜."
      ],
      [
        "亻",
        "Persona, forma izquierda",
        "Componente visual de 夜."
      ],
      [
        "",
        "Forma derecha que incluye una variante gráfica de 夕",
        "Contiene la forma modificada del radical 夕."
      ]
    ]
  },
  "心": {
    "rad": "心",
    "loc": "El carácter entero es el radical n.º 61, de cuatro trazos. 忄 (りっしんべん) es una variante izquierda de tres trazos; también existe la forma inferior ⺗. Son variantes de la misma familia.",
    "source": "https://www.kanjipedia.jp/kanji/0003574900",
    "components": [
      [
        "心",
        "Forma estilizada del corazón; radical completo",
        "Radical de diccionario de 心."
      ]
    ]
  },
  "手": {
    "rad": "手",
    "loc": "Todo el carácter es el radical n.º 64, de cuatro trazos. Su variante izquierda 扌 tiene tres trazos y se llama てへん; es la que viste en 持.",
    "source": "https://www.kanjipedia.jp/kanji/0003028800",
    "components": [
      [
        "手",
        "Silueta estilizada de una mano abierta",
        "Radical de diccionario de 手."
      ]
    ]
  },
  "足": {
    "rad": "足",
    "loc": "El carácter completo es el radical n.º 157, de siete trazos. Su variante comprimida izquierda ⻊ aparece en 路 y 跳. La forma de arriba parecida a 口 no es su radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0004335700/",
    "components": [
      [
        "口",
        "Figura rectangular superior, referencia visual a una articulación",
        "Componente visual de 足."
      ],
      [
        "",
        "Trazos inferiores semejantes a un pie apoyado",
        "Componente visual de 足."
      ]
    ]
  },
  "体": {
    "rad": "人",
    "loc": "亻 es la variante izquierda de 人 (n.º 9), de dos trazos, llamada にんべん. 本 no es el radical de 体. La forma antigua 體 pertenece a la familia 骨.",
    "source": "https://www.kanjipedia.jp/kanji/0004428700",
    "components": [
      [
        "亻",
        "Persona, variante de 人",
        "Radical de diccionario de 体 (variante gráfica)."
      ],
      [
        "本",
        "Libro; base; componente derecho de la forma moderna",
        "Componente visual de 体."
      ]
    ]
  },
  "首": {
    "rad": "首",
    "loc": "Todo el carácter es el radical n.º 185, de nueve trazos. La pieza inferior se parece a 自, pero el índice es 首. En 道 es un componente gráfico e históricamente fonético.",
    "source": "https://www.kanjipedia.jp/kanji/0003057200",
    "components": [
      [
        "丷",
        "Dos marcas superiores; referencia visual",
        "Componente visual de 首."
      ],
      [
        "一",
        "Horizontal",
        "Componente visual de 首."
      ],
      [
        "自",
        "Forma inferior semejante a 自",
        "Componente visual de 首."
      ]
    ]
  },
  "道": {
    "rad": "辵",
    "loc": "辵 (n.º 162, siete trazos en su forma clásica) aparece como 辶, de tres trazos, y se llama しんにょう. 首 es el componente superior e histórico fonético, pero no el radical principal.",
    "source": "https://www.kanjipedia.jp/kanji/0005273900",
    "components": [
      [
        "辶",
        "Variante de 辵; recorrido o movimiento",
        "Radical de diccionario de 道 (variante gráfica)."
      ],
      [
        "首",
        "Cuello; cabeza; componente fonético histórico",
        "Componente fonético histórico; no es el radical de 道."
      ]
    ]
  }
});
/* Lección 19: trazos de KanjiVG (CC BY-SA 3.0); referencias de lectura y radicales en Kanjipedia y en la lista de kanji de uso común de la Agencia de Asuntos Culturales de Japón. Mnemotecnias propias. */
Object.assign(KANJIVG_STROKES,{"山":{"paths":["M52.49,15.5c1.38,1.38,2.26,3.5,2.26,5.75c0,0.75-0.22,58.3-0.25,59.25","M21.49,54.5c0.88,0.88,1.39,2.25,1.26,3.75c-0.58,6.99-1,16-2.5,23c-0.7,3.26,0.11,4,2,3.75c17-2.25,47.12-5.12,65.5-6","M89.24,49c0.94,0.94,1.64,2.38,1.51,4.25c-0.25,3.68-1.83,20.3-2.55,28.77c-0.22,2.64-0.39,4.51-0.45,4.98"],"sha":"b96bdc8f90ba236d5fa43b6e6bfa5ab23bb47c13","source":"kanji/05c71.svg"},"川":{"paths":["M27.22,25.68c0.91,1.57,1.18,3.45,1.19,5.37C28.5,43.5,28.5,69,17.39,84.15","M53.75,23.63c0.94,0.94,1.41,2.37,1.41,3.9c0,0.58-0.01,28.48-0.08,41.71c-0.02,3.31-0.04,5.74-0.06,6.63","M85.56,15.63c1.09,1.09,1.76,2.62,1.76,4.25c0,0.74,0.23,46.86,0.09,66.12c-0.03,4.31-0.06,7.61-0.09,8.63"],"sha":"7ca55b3beda3b3c43ffcde8d006b506a29707875","source":"kanji/05ddd.svg"},"林":{"paths":["M11,40.75c0.75,0.25,3.01,0.42,5,0.25c5.88-0.5,15.5-1.38,24-2.5c1.98-0.26,3.25-0.25,4.5,0","M30.75,15.75c1.12,1.12,1.75,2.75,1.75,4.75c0,5,0.07,45.73-0.12,65.5c-0.04,4.18-0.08,7.16-0.13,8.25","M31.25,40.5c0,1.62-0.55,3.41-1.05,4.59C26.09,54.68,18.62,67,11.25,73.5","M35.25,48.75c3.5,2,7.25,6,9.25,9.5","M50.62,37.39c0.94,0.34,2.96,0.59,5.44,0.34c8.2-0.84,18.68-2.6,27.97-3.04c2.49-0.12,4.65-0.34,6.21,0","M67,13.5c1.25,1.25,1.75,3,1.75,4.5c0,0.85,0.07,47.55-0.12,67.75c-0.04,4.32-0.08,7.4-0.13,8.5","M68,38.25c0,1-0.64,2.87-1.39,4.58C61.25,55,55.38,66.38,45.5,77","M69.5,37.75c6.62,12.62,15.94,25.68,22.32,32.52c1.78,1.91,4.12,4.6,6.68,5.48"],"sha":"fe000bcd841959a8117dbaa108ec72c570121794","source":"kanji/06797.svg"},"森":{"paths":["M30.12,23.67c0.87,0.24,4.4,0.62,6.7,0.33c11.37-1.4,20.02-2,36.05-3.21c2.32-0.18,2.92-0.24,4.37,0","M52.75,10C53.5,10.75,54,11.75,54,13.16c0,4.34,0.06,22-0.15,31.6c-0.03,1.48-0.07,2.69-0.1,3.5","M51.5,22.9c0,1.1-0.27,1.78-0.81,2.41C43,34.25,31.34,41.69,20.5,45.5","M56,24.4c5.25,4.35,22.25,15.35,29.03,17.6c1.77,0.59,3.07,1.25,4.72,1.5","M12.46,61.06c0.77,0.22,3.1,0.42,5.14,0.25c6.65-0.56,15.15-1.69,23.13-2.49c2.04-0.21,3.85-0.42,5.13-0.2","M32.61,46.29c0.86,0.86,1.42,1.96,1.42,3.16c0,0.79,0.06,31.46-0.14,44.06c-0.03,2.17-0.07,3.78-0.1,4.6","M33.07,60.68c0,1.2-0.44,2.02-1.04,3.12C28,71.12,19.75,83,13.5,88","M37.61,67.19c2.08,1.43,4.69,4.07,6.51,6.31","M52.28,59.98c1.72,0.14,2.82,0.09,4.54-0.08c8.93-0.91,17.81-1.66,26.47-2.43c2.01-0.18,3.77-0.22,5.04,0","M68.12,42.75c1.07,1.06,1.42,2.62,1.42,3.91c0,0.8,0.06,35.28-0.15,48.09c-0.03,2.01-0.06,3.49-0.1,4.25","M67.84,59.75c0,1-0.19,1.62-0.81,2.87c-4.52,9.22-14.61,21.74-21.78,26.14","M69.77,58.93c7.05,10.52,18.34,24.02,24.07,28.17c1.63,1.18,2.55,2,3.92,2.4"],"sha":"f3a7a897cd9609b9b96cdecd118b9d876052af42","source":"kanji/068ee.svg"},"空":{"paths":["M52.29,12c0.96,0.75,1.7,2,1.7,3.64c0,3.36-0.08,7.61-0.08,10.67","M27.07,27.75c0,3.34-1.57,8.5-4.63,15.25","M27.65,30c18.85-2.75,40.6-5.12,52.95-5.75c9.9-0.5,4.15,5-0.6,8.75","M41.51,39c0.24,1.5-0.01,2.38-0.67,3.76C38.17,48.4,33.38,55.88,25,61.25","M59.76,32.97c0.94,1.02,1.43,2.47,1.49,4.03c0.12,3.47,0.06,6.75,0.06,9.48c0,5.77,1.69,7.33,11.45,7.33c5.5,0,10.54-1.04,12.25-1.56","M32.29,68.97c2.46,1.03,5.63,0.46,7.97,0.22c7.7-0.76,18.13-2.01,27.36-2.76c2.53-0.21,5.16-0.53,7.62,0.32","M53.08,70.45c0.67,0.8,0.96,2.05,0.96,3.5c0,5.56-0.1,14.66-0.1,16.3","M19.5,92.55c3.17,1.27,6.19,1,9.52,0.7c13.57-1.2,37.71-3.53,54.11-4.35c3.19-0.16,6.33-0.28,9.37,0.9"],"sha":"fac7070ec2a0691d09d1672c81dba429277d63fb","source":"kanji/07a7a.svg"},"海":{"paths":["M20.38,14.75c3.31,1.47,8.54,6.05,9.37,8.34","M14.75,39.5c3.79,1.15,9.8,4.72,10.75,6.5","M13.75,89.21C16,90,17.06,89.57,18,87.95c2.75-4.7,5.5-10.45,8-16.45","M53,11c0.12,1.68-0.19,3.03-0.83,4.57C49.7,21.44,43.05,31.26,37.75,37","M51.13,24.03c0.94,0.29,3.67,0.41,4.6,0.29c7.65-0.94,18.52-3.07,26.02-4.84c1.51-0.36,3.5-0.36,4.29-0.21","M48.96,36.12C50,37,50.5,38.25,49.75,42.25C47.86,52.35,42.98,67.88,40,73c-1.75,3-0.5,4.43,1.5,4.5c14.75,0.5,31.22,2.68,44.24,10c2.04,1.15,3.97,2.39,5.76,3.75","M50.78,37.57c6.97-0.07,24.47-2.7,30.7-3.57c2.51-0.35,3.96,0.99,3.79,3.12C84,52.75,77.33,84.33,73.95,92.43c-2.95,7.07-6.12,0.35-7.12-0.77","M64.75,39.75c0.88,0.88,1.22,2.74,1,4c-1.5,8.5-5.5,25.75-8.25,33.75","M30.63,58.98c1.85,0.45,5.24,0.61,7.09,0.45c16.91-1.43,37.36-3.68,55.69-4.15c3.08-0.08,4.93,0.21,6.47,0.44"],"sha":"0de19edb9a777046eaa8cba9e8f1a346e7ffdfc7","source":"kanji/06d77.svg"},"化":{"paths":["M37.25,20.25c0.24,1.93-0.07,4.46-0.83,6.12c-4.89,10.56-11.58,20.95-22.79,33.79","M29.03,44.25c0.97,1.38,1.26,2.98,1.26,4.25c0,12.12,0.1,28.67-0.17,40C30.05,91.52,30,94.11,30,96","M89.25,29.25c0,1.66-0.79,2.93-2.25,4.5c-4.62,4.98-15.38,12.5-25.5,15.98","M56.75,15.25c1.25,1,1.75,2.65,1.75,4.21c0,3.66,0.07,36.46,0.07,54.49c0,19.3,1.18,19.87,18.93,19.87c16.25,0,17.75-1.7,17.75-11.57"],"sha":"776478c0d649cc06d43c580e5b3cee3764009023","source":"kanji/05316.svg"},"花":{"paths":["M17,29.77c3,0.73,6.35,0.54,9.37,0.29c16.22-1.35,36.31-4.64,56.76-4.79c2.4-0.02,4.77,0.04,7.12,0.51","M32.25,16c1.25,0.5,2.25,1.62,2.5,2.75c1.33,5.97,4.86,19.92,5,20.75","M71.25,12.5c0.42,1.18,0.47,3.05,0,4.5c-2.19,6.77-6.14,19.12-6.75,20.75","M38.25,48.25c0.25,1.75-0.37,3.31-0.98,4.44C33.25,60,24.8,69.67,19.5,74.5","M30.75,65.5c0.75,1,1.12,1.97,1.12,3c0,6.64-0.08,16.47-0.11,24c-0.01,1.96-0.01,3.82-0.01,5.5","M84.25,50.25c-0.12,1.62-0.84,2.87-2,3.75c-4.62,3.5-11,6.75-19,9.75","M58.25,43.75c1.06,1.06,1.5,2.5,1.5,4.75c0,2.96-0.22,20.59-0.22,31.25C59.53,93,63,94.15,77,94.15c16.25,0,18-2.65,18-11.15"],"sha":"9008ab72ccb80d7a267ddf1e0a246274c710790a","source":"kanji/082b1.svg"}});
Object.assign(KANJI_DETAILS,{
  "山": {
    "parts": [
      [
        "山",
        "Tres cumbres sobre una base"
      ]
    ],
    "primary": "やま",
    "on": "さん",
    "kun": "やま",
    "other": [
      [
        "さん",
        "富士山, monte Fuji. 登山, ascenso de montaña."
      ]
    ],
    "usage": "山 (やま) se usa como sustantivo. En nombres de montañas la lectura depende del nombre completo. 富士山 se lee ふじさん y 浅間山 se lee あさまやま.",
    "meaningMemo": "Mira la silueta como tres cumbres. La línea del centro forma el pico más alto.",
    "readingMemo": "Imagina a una persona en la cima que exclama «¡YA llegué, MAmá!». La exclamación y el comienzo de mamá te dan dos moras.",
    "hint": "Recuerda la exclamación y a quién llama la persona al coronar la cima.",
    "examples": [
      [
        "山道",
        "やまみち",
        "sendero de montaña"
      ],
      [
        "山登り",
        "やまのぼり",
        "excursión de montaña"
      ],
      [
        "登山",
        "とざん",
        "ascenso de montaña"
      ],
      [
        "火山",
        "かざん",
        "volcán"
      ],
      [
        "山頂",
        "さんちょう",
        "cima"
      ],
      [
        "山の上",
        "やまのうえ",
        "parte alta de la montaña"
      ]
    ]
  },
  "川": {
    "parts": [
      [
        "川",
        "Tres trazos que siguen la corriente"
      ]
    ],
    "primary": "かわ",
    "on": "せん",
    "kun": "かわ",
    "other": [
      [
        "せん",
        "河川, ríos o cursos fluviales."
      ],
      [
        "がわ",
        "Aparece como variante sonora en 小川 y algunos nombres de ríos."
      ]
    ],
    "usage": "川 (かわ) es la palabra habitual para río. En compuestos como 小川 (おがわ) y 川岸 (かわぎし) conviene aprender el sonido de la palabra entera. 川岸 conserva かわ al principio.",
    "meaningMemo": "Imagina tres líneas de agua que fluyen en paralelo. El primer trazo se abre a la izquierda.",
    "readingMemo": "Imagina a una persona en CAsa que mira el río y dice «¡WAu!». Los sonidos marcados te dan dos moras.",
    "hint": "Recupera el lugar desde donde mira el agua y la exclamación que usa.",
    "examples": [
      [
        "川岸",
        "かわぎし",
        "orilla del río"
      ],
      [
        "川辺",
        "かわべ",
        "ribera"
      ],
      [
        "川下",
        "かわしも",
        "río abajo"
      ],
      [
        "川上",
        "かわかみ",
        "río arriba"
      ],
      [
        "河川",
        "かせん",
        "ríos o cursos fluviales"
      ],
      [
        "川の水",
        "かわのみず",
        "agua del río"
      ]
    ]
  },
  "林": {
    "parts": [
      [
        "木",
        "Árbol del lado izquierdo"
      ],
      [
        "木",
        "Árbol del lado derecho"
      ]
    ],
    "primary": "はやし",
    "on": "りん",
    "kun": "はやし",
    "other": [
      [
        "りん",
        "林業, actividad forestal. 森林, bosque o masa forestal."
      ]
    ],
    "usage": "林 (はやし) designa una arboleda o un terreno con árboles. 森 (もり) suele evocar una extensión más frondosa. La diferencia sirve como imagen de estudio y el uso depende del contexto.",
    "meaningMemo": "Coloca dos árboles lado a lado. Compáralos con los tres que verás en 森.",
    "readingMemo": "Al ver dos árboles, imagina que dices «HAy YA dos; ¡SHH!». Toma el inicio de las dos primeras palabras, pronuncia la h de la primera y aproxima el último sonido a shi.",
    "hint": "Recuerda las dos palabras del inicio de la escena y el gesto de pedir silencio. Son tres moras.",
    "examples": [
      [
        "林",
        "はやし",
        "arboleda"
      ],
      [
        "森林",
        "しんりん",
        "bosque o masa forestal"
      ],
      [
        "山林",
        "さんりん",
        "bosque o terreno forestal de montaña"
      ],
      [
        "竹林",
        "ちくりん",
        "bosque de bambú"
      ],
      [
        "密林",
        "みつりん",
        "bosque denso"
      ],
      [
        "林の中",
        "はやしのなか",
        "dentro de la arboleda"
      ]
    ]
  },
  "森": {
    "parts": [
      [
        "木",
        "Árbol superior"
      ],
      [
        "木",
        "Árbol inferior izquierdo"
      ],
      [
        "木",
        "Árbol inferior derecho"
      ]
    ],
    "primary": "もり",
    "on": "しん",
    "kun": "もり",
    "other": [
      [
        "しん",
        "森林, bosque o masa forestal."
      ]
    ],
    "usage": "森 (もり) es habitual al hablar de un bosque. 森林 (しんりん) es frecuente en descripciones del entorno y en vocabulario forestal.",
    "meaningMemo": "Los tres árboles parecen ocupar toda la tarjeta. Usa la imagen de un bosque frondoso para distinguirlo de 林.",
    "readingMemo": "Imagina que encuentras MOras entre los árboles y RIes al verlas. Toma el comienzo de ambas palabras para recordar las dos moras.",
    "hint": "Recuerda el fruto que aparece en la escena y lo que haces al encontrarlo.",
    "examples": [
      [
        "森",
        "もり",
        "bosque"
      ],
      [
        "森の中",
        "もりのなか",
        "dentro del bosque"
      ],
      [
        "森へ行く",
        "もりへいく",
        "ir al bosque"
      ],
      [
        "森林公園",
        "しんりんこうえん",
        "parque forestal"
      ],
      [
        "森林火災",
        "しんりんかさい",
        "incendio forestal"
      ],
      [
        "深い森",
        "ふかいもり",
        "bosque profundo"
      ]
    ]
  },
  "空": {
    "parts": [
      [
        "穴",
        "Cavidad o abertura arriba"
      ],
      [
        "工",
        "Forma de 工 en la base"
      ]
    ],
    "primary": "そら",
    "on": "くう",
    "kun": "そら・から・あ（く）・あ（ける）・す（く）",
    "other": [
      [
        "くう",
        "空気, aire. 空港, aeropuerto."
      ],
      [
        "から",
        "空の箱, caja vacía."
      ],
      [
        "あ（く）・あ（ける）・す（く）",
        "席が空く (あく), quedar libre un asiento. 電車が空く (すく), ir quedando menos lleno el tren."
      ]
    ],
    "usage": "空 (そら) es el cielo. 空 (から) expresa que algo está vacío, como en 空の箱. 空く puede leerse あく para un hueco que queda libre o すく cuando disminuye la ocupación; aprende esas lecturas en frases.",
    "meaningMemo": "Imagina abrir un hueco sobre un taller para ver el espacio abierto. La imagen une la idea de cielo y de espacio vacío.",
    "readingMemo": "Imagina que miras un cielo con SOL y RAYOS. Toma el comienzo de ambas palabras, sin sus consonantes finales.",
    "hint": "Recuerda de dónde viene la luz en la escena y qué se dibuja alrededor.",
    "examples": [
      [
        "空港",
        "くうこう",
        "aeropuerto"
      ],
      [
        "青空",
        "あおぞら",
        "cielo azul"
      ],
      [
        "夜空",
        "よぞら",
        "cielo nocturno"
      ],
      [
        "空の箱",
        "からのはこ",
        "caja vacía"
      ],
      [
        "空っぽ",
        "からっぽ",
        "completamente vacío"
      ],
      [
        "席が空く",
        "せきがあく",
        "quedar libre un asiento"
      ]
    ]
  },
  "海": {
    "parts": [
      [
        "氵",
        "Agua a la izquierda"
      ],
      [
        "毎",
        "Forma de 毎 a la derecha"
      ]
    ],
    "primary": "うみ",
    "on": "かい",
    "kun": "うみ",
    "other": [
      [
        "かい",
        "海外, el extranjero. 海岸, costa. 海水, agua de mar."
      ]
    ],
    "usage": "海 (うみ) se usa al hablar del mar. En palabras como 海岸 y 海外 se lee かい. 海外 se emplea para hablar del extranjero desde la perspectiva del país de referencia.",
    "meaningMemo": "Con las tres gotas de 氵 junto a 毎, imagina que todos los días miras la misma gran extensión de agua.",
    "readingMemo": "Imagina que al ver las olas dices «¡UH, MIra!». La interjección y el inicio del verbo aproximan las dos moras.",
    "hint": "Recuerda qué exclamas al ver las olas y cómo pides a otra persona que mire.",
    "examples": [
      [
        "海",
        "うみ",
        "mar"
      ],
      [
        "海岸",
        "かいがん",
        "costa"
      ],
      [
        "海水",
        "かいすい",
        "agua de mar"
      ],
      [
        "北海道",
        "ほっかいどう",
        "Hokkaidō"
      ],
      [
        "海の中",
        "うみのなか",
        "en el mar o bajo el agua"
      ],
      [
        "海へ行く",
        "うみへいく",
        "ir al mar"
      ]
    ]
  },
  "化": {
    "parts": [
      [
        "亻",
        "Persona a la izquierda"
      ],
      [
        "匕",
        "Forma semejante a 匕 a la derecha"
      ]
    ],
    "primary": "か",
    "on": "か・け",
    "kun": "ば（ける）・ば（かす）",
    "other": [
      [
        "け",
        "化粧, maquillaje."
      ],
      [
        "ば（ける）・ば（かす）",
        "化ける, transformarse o tomar otra apariencia. 化かす, engañar o embaucar."
      ]
    ],
    "usage": "化 aparece en palabras que expresan cambio, como 変化 y 進化. Como sufijo, ～化 indica transformación o un proceso, como デジタル化. En 化ける, el kanji se lee ば y el verbo completo significa transformarse o tomar otra apariencia.",
    "meaningMemo": "Imagina a una persona que entra al camerino y sale con otra apariencia. Las dos siluetas te recuerdan el cambio.",
    "readingMemo": "Imagina que todo CAMBIA en el CAMERINO. El inicio de la primera palabra te da una sola mora.",
    "hint": "Recuerda el verbo de lo que le ocurre a la persona al entrar al camerino.",
    "examples": [
      [
        "変化",
        "へんか",
        "cambio"
      ],
      [
        "進化",
        "しんか",
        "evolución"
      ],
      [
        "化学",
        "かがく",
        "química"
      ],
      [
        "化ける",
        "ばける",
        "transformarse"
      ],
      [
        "お化け",
        "おばけ",
        "fantasma o aparición"
      ],
      [
        "化粧",
        "けしょう",
        "maquillaje"
      ],
      [
        "デジタル化",
        "でじたるか",
        "digitalización"
      ]
    ]
  },
  "花": {
    "parts": [
      [
        "艹",
        "Hierba o vegetación en la parte superior"
      ],
      [
        "化",
        "Componente que orienta la lectura on"
      ]
    ],
    "primary": "はな",
    "on": "か",
    "kun": "はな",
    "other": [
      [
        "か",
        "花壇, parterre. 花瓶, florero."
      ],
      [
        "ばな",
        "Variante sonora en 草花 y 生け花."
      ]
    ],
    "usage": "花 (はな) significa flor. En 花見 se conserva はな; en 草花 la consonante inicial se vuelve sonora (ばな). 花火 se aprende como palabra completa y significa fuegos artificiales.",
    "meaningMemo": "Imagina que entre la hierba aparece un brote que cambia y se abre. 艹 te sitúa entre plantas y 化 te recuerda el cambio de la escena.",
    "readingMemo": "Imagina que ANA se acerca a oler un ramo. El nombre aproxima las dos moras; añade el soplo inicial de h en japonés.",
    "hint": "Recuerda quién huele el ramo y añade un soplo al principio de su nombre.",
    "examples": [
      [
        "花",
        "はな",
        "flor"
      ],
      [
        "花火",
        "はなび",
        "fuegos artificiales"
      ],
      [
        "花瓶",
        "かびん",
        "florero"
      ],
      [
        "花壇",
        "かだん",
        "parterre"
      ],
      [
        "草花",
        "くさばな",
        "hierbas y flores"
      ],
      [
        "生け花",
        "いけばな",
        "arte japonés del arreglo floral"
      ],
      [
        "桜の花",
        "さくらのはな",
        "flor de cerezo"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "山": {
    "n": 46,
    "strokes": 3,
    "name": "やま・やまへん",
    "roman": "yama / yamahen",
    "meaning": "Montaña",
    "description": "La forma independiente recuerda varios picos. Aparece en distintas posiciones dentro de otros caracteres.",
    "examples": [
      [
        "岩",
        "roca"
      ],
      [
        "峰",
        "pico"
      ],
      [
        "岸",
        "orilla"
      ],
      [
        "島",
        "isla"
      ]
    ]
  },
  "巛": {
    "n": 47,
    "strokes": 3,
    "name": "まがりがわ・かわ",
    "roman": "magarigawa / kawa",
    "meaning": "Río · corriente",
    "description": "La forma curva 巛 y la forma 川 pertenecen al mismo radical.",
    "examples": [
      [
        "川",
        "río"
      ],
      [
        "州",
        "estado o provincia"
      ]
    ]
  },
  "穴": {
    "n": 116,
    "strokes": 5,
    "name": "あな・あなかんむり",
    "roman": "ana / anakanmuri",
    "meaning": "Hueco · cavidad",
    "description": "Suele ocupar la parte superior. Se asocia a menudo con cavidades, aberturas o espacios.",
    "examples": [
      [
        "穴",
        "agujero"
      ],
      [
        "窓",
        "ventana"
      ],
      [
        "窟",
        "cueva"
      ],
      [
        "突",
        "empujar o irrumpir"
      ]
    ]
  },
  "艸": {
    "n": 140,
    "strokes": 6,
    "name": "くさ・くさかんむり",
    "roman": "kusa / kusakanmuri",
    "meaning": "Hierba · vegetación",
    "description": "La forma completa tiene seis trazos. Su variante habitual arriba, 艹, se escribe con tres trazos en 花.",
    "examples": [
      [
        "草",
        "hierba"
      ],
      [
        "茶",
        "té"
      ],
      [
        "葉",
        "hoja"
      ],
      [
        "薬",
        "medicina"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "山": {
    "rad": "山",
    "loc": "El carácter completo constituye el radical.",
    "components": [
      [
        "山",
        "Tres cumbres sobre una base",
        "Aquí se encuentra el radical de diccionario."
      ]
    ]
  },
  "川": {
    "rad": "巛",
    "loc": "川 es una de las formas del radical 巛. El carácter completo se clasifica con ese radical.",
    "source": "https://www.kanjipedia.jp/kanji/0004033800",
    "components": [
      [
        "川",
        "Tres trazos que siguen la corriente",
        "Aquí se encuentra el radical de diccionario."
      ]
    ]
  },
  "林": {
    "rad": "木",
    "loc": "El radical es el 木 izquierdo. El segundo 木 completa el carácter.",
    "source": "https://www.kanjipedia.jp/kanji/0007198600",
    "components": [
      [
        "木",
        "Árbol del lado izquierdo",
        "Aquí se encuentra el radical de diccionario."
      ],
      [
        "木",
        "Árbol del lado derecho",
        "Componente visual."
      ]
    ]
  },
  "森": {
    "rad": "木",
    "loc": "El radical es 木. En el dibujo, un árbol queda arriba y dos abajo.",
    "source": "https://www.kanjipedia.jp/kanji/0003641700",
    "components": [
      [
        "木",
        "Árbol superior",
        "Aquí se encuentra el radical de diccionario."
      ],
      [
        "木",
        "Árbol inferior izquierdo",
        "Componente visual."
      ],
      [
        "木",
        "Árbol inferior derecho",
        "Componente visual."
      ]
    ]
  },
  "空": {
    "rad": "穴",
    "loc": "穴 es el radical superior. 工 ocupa la parte inferior.",
    "source": "https://www.kanjipedia.jp/kanji/0001680900",
    "components": [
      [
        "穴",
        "Cavidad o abertura arriba",
        "Aquí se encuentra el radical de diccionario."
      ],
      [
        "工",
        "Forma de 工 en la base",
        "Componente visual."
      ]
    ]
  },
  "海": {
    "rad": "水",
    "loc": "El radical 水 aparece a la izquierda como 氵, de tres trazos. La parte derecha se escribe como en 毎.",
    "source": "https://www.kanjipedia.jp/kanji/0000784700",
    "components": [
      [
        "氵",
        "Agua a la izquierda",
        "Aquí se encuentra el radical de diccionario."
      ],
      [
        "毎",
        "Forma de 毎 a la derecha",
        "Componente visual."
      ]
    ]
  },
  "化": {
    "rad": "人",
    "loc": "El radical es 人, escrito 亻 en el lado izquierdo. 匕 representa la forma visual de la derecha.",
    "components": [
      [
        "亻",
        "Persona a la izquierda",
        "Aquí se encuentra el radical de diccionario."
      ],
      [
        "匕",
        "Forma semejante a 匕 a la derecha",
        "Componente visual."
      ]
    ]
  },
  "花": {
    "rad": "艸",
    "loc": "El radical 艸 se escribe como 艹 en la parte de arriba. 化 queda debajo.",
    "components": [
      [
        "艹",
        "Hierba o vegetación en la parte superior",
        "Aquí se encuentra el radical de diccionario."
      ],
      [
        "化",
        "Componente que orienta la lectura on",
        "Componente visual."
      ]
    ]
  }
});

/* Lección 20: trazos de KanjiVG (CC BY-SA 3.0); referencias de lectura y radicales en Kanjipedia. Mnemotecnias originales. */
Object.assign(KANJIVG_STROKES,{"天":{"paths":["M21.63,24.83c1.81,0.46,5.14,0.4,6.94,0.21c14.55-1.53,35.18-4.16,50.1-5.25c3.01-0.22,4.83,0.22,6.34,0.45","M25.31,51.64c2.09,0.31,3.47,0.4,5.94,0.11c10.62-1.25,35.88-4.38,45.96-4.93c1.74-0.1,3.62,0.03,5.99,0.45","M50.32,26c0.68,1,1.3,3.43,1.29,5.37c-0.24,30.51-14.86,50.88-33.86,60.25","M50.1,51.39C58.71,60,75.07,78.48,86.59,87.05c2.33,1.73,4.41,3.08,7.91,4.2"],"sha":"79e0fcb8f7a2c38c9c6ae409d91b3c329573cfe4","source":"kanji/05929.svg"},"赤":{"paths":["M30.13,29.42c2.55,0.64,5.18,0.48,7.76,0.15c9.53-1.23,23.14-3.87,31.61-4.52c2.51-0.19,4.9-0.13,7.38,0.25","M52.24,12.45c1.53,1.53,2.01,3.55,2.01,5.05c0,3.33,0.04,25.2,0,26.25","M14.38,49.17c2.64,0.58,4.98,0.91,10.12,0.13c18.5-2.8,40.29-6,58.24-7.47c3.33-0.27,6.79-0.66,10.13-0.3","M42.78,49.89c0.97,1.23,1.22,3.09,1.2,4.53c-0.22,15.82,0.15,26.07-8.72,37.82","M61.02,46.83c1.39,1.39,2.01,2.92,2.01,5.02c0,13.52-0.06,30.44-0.06,35.4c0,12.25-3.71,5.75-6.71,2.75","M28.53,63.89c0.35,1.23,0.25,2.31-0.02,3.18c-1.63,5.43-4.42,9.93-9.26,15.93","M78.77,63.83c3.86,3.92,9.11,12.92,10.98,19.17"],"sha":"51183496b95fe30261dcdf1e25f5202f693a0f3d","source":"kanji/08d64.svg"},"青":{"paths":["M32.13,21.42c1.62,0.38,4.59,0.54,6.21,0.38c9.16-0.92,21.57-2.3,34.18-3.13c2.69-0.18,3.81-0.09,5.23-0.02","M52.81,8.63c1.15,1.15,1.76,2.62,1.76,4.42c0,0.43-0.09,28.62-0.07,30.19","M34,33.37c2.39,0.62,4.73,0.4,7.13,0.05c9.07-1.31,22.36-2.96,28.71-3.46c2.21-0.17,3.85-0.08,5.03-0.02","M13.5,47c2.5,0.75,5.8,0.86,8.88,0.55c19.41-1.93,51.54-5.05,65.69-5.8c3.1-0.16,7.07,0,9.3,0.73","M36.26,54.19c1.09,1.09,1.59,2.89,1.59,3.52c0,4.92,0,20.42,0,34.56c0,2.23-0.1,4.11-0.1,6.24","M38.2,55.78c0.59-0.03,29.02-2.73,30.58-2.8c2.47-0.11,3.73,0.89,3.73,3.05c0,3.72,0.08,26.23,0.08,38.15c0,10.58-6.97,1.31-7.86,0.57","M39.2,67.61c5.93-0.23,24.72-2.4,32.25-2.4","M39.12,79.23c5.88-0.35,24.26-1.98,32.13-2.31"],"sha":"9aec6beee762c5c5f8eb3c96ca95040910ed5c5b","source":"kanji/09752.svg"},"白":{"paths":["M55,13c0.38,1.5,0,3.25-0.57,4.29C51.32,22.93,46,31.12,36.81,40.22","M25.5,40.47c1.14,1.14,1.63,2.81,1.63,4.63c0,1.55,0.95,32.47,1.32,47.14c0.06,2.58,0.13,4.66,0.18,6","M28.27,43.98c13.98-1.73,39.08-4.47,49.67-5.48c5.19-0.5,7.37,0.76,7.06,5.38c-0.62,9.12-2.09,30.3-3.29,46.88c-0.17,2.42-0.33,4.65-0.46,6.57","M29.13,67.44C42.25,66,72.38,63.62,82.57,63.4","M29.69,94.49C43,93.75,66.62,92,80.19,91.41"],"sha":"3fa6bc1c46f59477bf934d934ab744041e277d7c","source":"kanji/0767d.svg"},"黒":{"paths":["M29.11,18.41c0.8,0.8,1.14,1.84,1.4,3.33c1.05,6.1,2.44,15.14,3.45,22.03c0.2,1.34,0.38,2.59,0.54,3.73","M31.26,20.14c14.95-1.85,32.51-3.41,46.55-4.69c3.6-0.33,4.93,2.06,4.76,3.76c-0.35,3.51-2.57,13.12-4.73,20.58c-0.5,1.74-0.77,2.63-1.27,4.07","M33.82,32.24c6.81-0.74,37.68-3.74,45.65-3.91","M35.47,43.91c11.53-1.16,28.06-3.11,41.12-3.86","M53.29,19.56c0.98,0.93,1.45,1.98,1.49,3.11C55.14,32.86,55.05,57.6,55,67.75","M33.88,57.14c1.48,0.28,4.2,0.38,5.68,0.28c9.66-0.67,21.01-2.54,32.19-3.22c2.46-0.15,3.95,0.13,5.19,0.27","M20.63,70.47c2.16,0.4,6.14,0.56,8.29,0.4c18.27-1.37,34.62-3,52.13-3.34c3.6-0.07,5.77,0.19,7.57,0.39","M24.75,81.88c-1.27,6.05-7.36,13.11-9,14.62","M42,79.5c1.71,2.87,4.25,10.5,3.76,15.25","M62.75,78.5c2.65,2.69,6.5,10.5,6.5,15.25","M83.71,79.08c4.27,2.63,11.03,10.8,12.1,14.88"],"sha":"c82772d782e6613eb1742bb9736145bc4a4f0cbd","source":"kanji/09ed2.svg"},"色":{"paths":["M45.25,13.25c0.17,1.43-0.1,2.57-0.83,3.84c-3.13,5.47-13.88,15.19-21.17,20.16","M45,18.63c1,0.37,2.33,0.44,4.03,0.25c5.6-0.63,11.85-1.63,15.41-1.89c2.57-0.19,3.31,1.14,1.81,2.76C61.69,24.69,55.75,32.25,51,39","M26.86,42.28c1.64,1.35,5.23,0.67,6.68,0.46c14.93-2.18,31.33-4.39,39.68-5.21c2.79-0.27,3.92,1.73,3.69,3.81c-0.4,3.68-1.02,8.04-1.65,13.54c-0.12,1.09-0.38,2.12-0.38,3.5","M50.66,42.39c0.91,0.91,1.62,2.37,1.45,3.91c-0.6,5.45-0.85,7.45-1.1,11.7","M30.1,61.37c4.1-0.3,32.05-3.82,43.4-5.11","M28.11,43.28c0.64,0.72,0.97,1.42,0.97,2.95c0,9.03-0.08,27.91-0.08,33.28c0,14.5,3.25,15.87,29.84,15.87c29.16,0,30.18-2.62,30.18-13.12"],"sha":"d1db2d58e51beee043c40415e3d24b5bdac0aa19","source":"kanji/08272.svg"},"魚":{"paths":["M48,13c0.14,1.21-0.07,2.22-0.59,3.32C45.08,21.29,37,30.31,26.25,36","M49,19.13c1.25,0.37,2.35,0.4,3.8,0.24c4.73-0.53,10.95-1.37,14.14-2.13c2.5-0.6,3.69,1.64,2.06,3.51c-4.94,5.7-9.5,11.12-14.25,17.25","M27.49,40.98c1.2,1.2,1.88,2.4,2.11,3.82c0.85,5.2,2.43,14.61,3.41,22.71c0.17,1.36,0.32,2.69,0.47,3.96","M30.27,42.78C45.25,40.62,67,37.75,78.41,37.3c3.85-0.15,5.83,1.46,5.59,3.95c-0.5,5.12-1.85,15.04-3.39,23.73c-0.2,1.15-0.41,2.25-0.61,3.27","M53.75,41.5c1,0.75,1.12,1.88,1.16,2.98C55.13,50.39,55,65.45,55,66.25","M32.47,55.61C43.5,54.38,69.88,52,81.21,51.64","M34.2,69.54c12.92-1.29,30.42-3.04,45.8-3.79","M26.25,81c0,5.25-5.75,13-7.25,14.5","M42.52,79.08c3.15,2.76,6.15,10.84,6.94,15.13","M62.37,77.83c3.15,2.76,8.15,11.34,8.93,15.63","M84.27,78.58c4.16,2.63,10.75,10.8,11.79,14.88"],"sha":"a1fd1ae3e98b9776fbcff5440d8c15aec2db541e","source":"kanji/09b5a.svg"},"犬":{"paths":["M18.38,46.36c2.37,0.64,5.38,0.73,7.74,0.47c14.39-1.58,36.51-4.46,51.25-5.75c2.51-0.22,6-0.33,7.89,0.42","M50.25,15.75c1,1.08,1.61,2.16,1.74,4.32C53.75,48.25,46.5,79.75,17,92.25","M51.5,45c8.29,11.97,23.78,31.58,35.16,41.85c2.37,2.14,4.59,4.15,8.09,5.4","M67.33,20.25c6.9,3.89,8.78,6.85,10.92,10.5"],"sha":"f31f50698e871997fe365ae24443fbc1995a2de3","source":"kanji/072ac.svg"}});
Object.assign(KANJI_DETAILS,{
  "天": {
    "parts": [
      [
        "一",
        "Trazo horizontal superior"
      ],
      [
        "大",
        "Figura con brazos extendidos"
      ]
    ],
    "primary": "てん",
    "on": "てん",
    "kun": "あめ・あま",
    "other": [
      [
        "あま",
        "天の川, Vía Láctea."
      ],
      [
        "あめ",
        "Lectura literaria de 天, de menor prioridad para esta lección."
      ]
    ],
    "usage": "天 (てん) aparece en palabras como 天気 y 天国. Para nombrar el cielo que ves al mirar hacia arriba, 空 (そら) suele ser la opción cotidiana. 天の川 conserva la lectura あま y designa la Vía Láctea.",
    "meaningMemo": "Imagina una persona con los brazos abiertos. Dibuja una línea muy alta sobre su cabeza para representar el cielo.",
    "readingMemo": "Imagina un cartel que dice «TEN cuidado» justo encima de la cabeza. La primera palabra te recuerda la lectura, que termina con una mora nasal.",
    "hint": "Recupera el imperativo del cartel de la ficha. El sonido final es nasal.",
    "examples": [
      [
        "天気予報",
        "てんきよほう",
        "pronóstico del tiempo"
      ],
      [
        "天国",
        "てんごく",
        "paraíso o cielo"
      ],
      [
        "天井",
        "てんじょう",
        "techo interior"
      ],
      [
        "天然",
        "てんねん",
        "natural o de origen natural"
      ],
      [
        "天の川",
        "あまのがわ",
        "Vía Láctea"
      ],
      [
        "天才",
        "てんさい",
        "genio o persona de talento excepcional"
      ]
    ]
  },
  "赤": {
    "parts": [
      [
        "土",
        "Silueta parecida a 土 arriba"
      ],
      [
        "",
        "Cuatro trazos debajo"
      ]
    ],
    "primary": "あか",
    "on": "せき・しゃく",
    "kun": "あか・あか（い）・あか（らむ）・あか（らめる）",
    "other": [
      [
        "せき",
        "赤道, ecuador. 赤外線, rayos infrarrojos."
      ],
      [
        "しゃく",
        "Lectura de 赤 en 赤銅 (しゃくどう), una aleación de cobre y oro."
      ]
    ],
    "usage": "赤 (あか) nombra el color y 赤い (あかい) lo describe. 赤ちゃん significa bebé; se aprende como palabra completa.",
    "meaningMemo": "Imagina unas brasas bajo una capa de tierra. Su brillo te ayuda a recordar el color de 赤.",
    "readingMemo": "Imagina que señalas la brasa diciendo «¡ACÁ está!». Las dos sílabas de acá aproximan la lectura japonesa.",
    "hint": "Recuerda el adverbio que usas para señalar algo cerca de ti en la escena de las brasas.",
    "examples": [
      [
        "赤い",
        "あかい",
        "rojo, adjetivo"
      ],
      [
        "赤い花",
        "あかいはな",
        "flor roja"
      ],
      [
        "赤信号",
        "あかしんごう",
        "luz roja del semáforo"
      ],
      [
        "赤字",
        "あかじ",
        "déficit o números rojos"
      ],
      [
        "赤道",
        "せきどう",
        "ecuador terrestre"
      ],
      [
        "真っ赤",
        "まっか",
        "completamente rojo o rojo intenso"
      ]
    ]
  },
  "青": {
    "parts": [
      [
        "",
        "Tres líneas atravesadas por una vertical"
      ],
      [
        "月",
        "Silueta inferior parecida a 月"
      ]
    ],
    "primary": "あお",
    "on": "せい・しょう",
    "kun": "あお・あお（い）",
    "other": [
      [
        "せい",
        "青春, juventud. 青年, joven."
      ],
      [
        "しょう",
        "緑青 (ろくしょう), pátina verde del cobre."
      ]
    ],
    "usage": "青 (あお) nombra el azul y 青い (あおい) lo describe. En expresiones como 青信号 y 青りんご, 青 puede referirse a algo que en español llamamos verde. Para nombrar el verde como color, practica 緑 (みどり).",
    "meaningMemo": "Imagina un cielo despejado sobre una ventana. La parte de abajo parece la ventana por la que lo miras.",
    "readingMemo": "Al abrir la ventana imagina que dices «¡AH, OH!» mirando el cielo. Las vocales de las dos exclamaciones aproximan la lectura.",
    "hint": "Recuerda las dos exclamaciones de la ficha. Solo necesitas sus vocales.",
    "examples": [
      [
        "青い",
        "あおい",
        "azul, adjetivo"
      ],
      [
        "青信号",
        "あおしんごう",
        "luz verde del semáforo"
      ],
      [
        "青りんご",
        "あおりんご",
        "manzana verde"
      ],
      [
        "青年",
        "せいねん",
        "joven"
      ],
      [
        "青春",
        "せいしゅん",
        "juventud"
      ],
      [
        "真っ青",
        "まっさお",
        "azul intenso o muy pálido, según el contexto"
      ]
    ]
  },
  "白": {
    "parts": [
      [
        "",
        "Pequeño trazo inclinado arriba"
      ],
      [
        "日",
        "Contorno inferior parecido a 日"
      ]
    ],
    "primary": "しろ",
    "on": "はく・びゃく",
    "kun": "しろ・しら・しろ（い）",
    "other": [
      [
        "しら",
        "白髪, canas. 白雪, nieve blanca."
      ],
      [
        "はく",
        "白紙, papel en blanco. 白鳥, cisne."
      ],
      [
        "びゃく",
        "白夜, noche blanca."
      ]
    ],
    "usage": "白 (しろ) nombra el color y 白い (しろい) es el adjetivo. Algunos compuestos usan しら, como 白髪. También encontrarás las lecturas on はく y びゃく.",
    "meaningMemo": "Imagina una etiqueta vacía. El trazo de arriba es la pequeña pestaña por donde la despegas.",
    "readingMemo": "Pega la etiqueta a una taza con un poco de espuma. En la escena dices «SHH» y luego recuerdas el inicio de ROtulador. Piensa en dos moras y abre el primer sonido con una i.",
    "hint": "Recuerda el gesto de silencio y el objeto con el que ibas a escribir en la etiqueta.",
    "examples": [
      [
        "白い",
        "しろい",
        "blanco, adjetivo"
      ],
      [
        "白い犬",
        "しろいいぬ",
        "perro blanco"
      ],
      [
        "白髪",
        "しらが",
        "canas"
      ],
      [
        "白鳥",
        "はくちょう",
        "cisne"
      ],
      [
        "白夜",
        "びゃくや",
        "noche blanca"
      ],
      [
        "真っ白",
        "まっしろ",
        "completamente blanco"
      ]
    ]
  },
  "黒": {
    "parts": [
      [
        "里",
        "Silueta superior parecida a 里"
      ],
      [
        "灬",
        "Cuatro puntos inferiores"
      ]
    ],
    "primary": "くろ",
    "on": "こく",
    "kun": "くろ・くろ（い）",
    "other": [
      [
        "こく",
        "黒板, pizarra. 黒曜石, obsidiana."
      ]
    ],
    "usage": "黒 (くろ) nombra el color y 黒い (くろい) lo describe. 黒字 son números negros o superávit; compáralo con 赤字, déficit.",
    "meaningMemo": "Imagina una bandeja encima de unas brasas. Cuando la levantas, el hollín se ha pegado a la parte de abajo.",
    "readingMemo": "En la escena usas un CUbo para limpiar el hollín y luego pasas un ROdillo. Los comienzos de esos objetos aproximan las dos moras.",
    "hint": "Recuerda los dos objetos de limpieza, en el orden en que aparecen en la escena.",
    "examples": [
      [
        "黒い",
        "くろい",
        "negro, adjetivo"
      ],
      [
        "黒猫",
        "くろねこ",
        "gato negro"
      ],
      [
        "黒字",
        "くろじ",
        "superávit"
      ],
      [
        "白黒",
        "しろくろ",
        "blanco y negro"
      ],
      [
        "真っ黒",
        "まっくろ",
        "completamente negro"
      ],
      [
        "黒曜石",
        "こくようせき",
        "obsidiana"
      ]
    ]
  },
  "色": {
    "parts": [
      [
        "⺈",
        "Dos trazos arriba"
      ],
      [
        "巴",
        "Silueta inferior con un gancho"
      ]
    ],
    "primary": "いろ",
    "on": "しょく・しき",
    "kun": "いろ",
    "other": [
      [
        "しょく",
        "一色 (いっしょく), un solo color."
      ],
      [
        "しき",
        "色彩, colorido o gama de colores."
      ]
    ],
    "usage": "色 (いろ) se usa para preguntar por un color, como en 何色 (なにいろ). Aparece al final de muchos nombres de colores. 茶色 designa el marrón.",
    "meaningMemo": "Imagina que el gancho de abajo sostiene un muestrario de pintura. Cada tarjeta tiene un tono distinto.",
    "readingMemo": "Imagina que tomas el muestrario y dices «voy a IR al ROjo». El inicio de ir y rojo te recuerda las dos moras.",
    "hint": "Recuerda la acción de desplazarte y el tono que ibas a elegir en la escena.",
    "examples": [
      [
        "何色",
        "なにいろ",
        "qué color"
      ],
      [
        "水色",
        "みずいろ",
        "azul claro"
      ],
      [
        "黄色",
        "きいろ",
        "amarillo"
      ],
      [
        "色鉛筆",
        "いろえんぴつ",
        "lápiz de color"
      ],
      [
        "色々",
        "いろいろ",
        "varios o diversos, frecuente también en hiragana"
      ],
      [
        "色彩",
        "しきさい",
        "colorido o gama de colores"
      ]
    ]
  },
  "魚": {
    "parts": [
      [
        "⺈",
        "Dos trazos sobre el cuerpo"
      ],
      [
        "田",
        "Centro cuadriculado parecido a 田"
      ],
      [
        "灬",
        "Cuatro puntos en la base"
      ]
    ],
    "primary": "さかな",
    "on": "ぎょ",
    "kun": "さかな・うお",
    "other": [
      [
        "うお",
        "魚市場, mercado de pescado."
      ],
      [
        "ぎょ",
        "金魚, pez dorado. 人魚, sirena."
      ]
    ],
    "usage": "魚 (さかな) puede ser un pez vivo o pescado como alimento. La lectura うお aparece en palabras como 魚市場. En 金魚 y 人魚 se lee ぎょ.",
    "meaningMemo": "Imagina una cabeza arriba, un cuerpo con escamas en el centro y la cola de cuatro puntas abajo.",
    "readingMemo": "Imagina que dejas SAL, CArne y NAbos junto al pez para elegir qué preparas. Toma el inicio de esos tres ingredientes para recordar la lectura.",
    "hint": "Recuerda los tres ingredientes de la escena de cocina, en el mismo orden. La lectura tiene tres moras.",
    "examples": [
      [
        "魚を食べる",
        "さかなをたべる",
        "comer pescado"
      ],
      [
        "魚屋",
        "さかなや",
        "pescadería"
      ],
      [
        "焼き魚",
        "やきざかな",
        "pescado asado"
      ],
      [
        "魚市場",
        "うおいちば",
        "mercado de pescado"
      ],
      [
        "人魚",
        "にんぎょ",
        "sirena"
      ],
      [
        "魚介類",
        "ぎょかいるい",
        "pescados y mariscos"
      ]
    ]
  },
  "犬": {
    "parts": [
      [
        "大",
        "Silueta parecida a 大"
      ],
      [
        "丶",
        "Punto en la parte superior derecha"
      ]
    ],
    "primary": "いぬ",
    "on": "けん",
    "kun": "いぬ",
    "other": [
      [
        "けん",
        "番犬, perro guardián. 盲導犬, perro guía."
      ]
    ],
    "usage": "犬 (いぬ) es la palabra cotidiana para perro. En compuestos como 番犬 y 盲導犬 se lee けん. 子犬 y 小犬 se leen こいぬ; 子犬 se refiere al cachorro y 小犬 puede referirse a un perro pequeño.",
    "meaningMemo": "Imagina a un perro grande. El punto extra es la chapita que sobresale de su collar cuando corre.",
    "readingMemo": "Imagina que señalas al perro junto a una NUbe y dices «¿Y la NUbe?». La conjunción y el comienzo de nube aproximan las dos moras.",
    "hint": "Recuerda la conjunción al comienzo de la pregunta y lo que señalas sobre el perro.",
    "examples": [
      [
        "犬を飼う",
        "いぬをかう",
        "tener un perro como mascota"
      ],
      [
        "犬小屋",
        "いぬごや",
        "caseta para perro"
      ],
      [
        "犬の散歩",
        "いぬのさんぽ",
        "paseo del perro"
      ],
      [
        "番犬",
        "ばんけん",
        "perro guardián"
      ],
      [
        "盲導犬",
        "もうどうけん",
        "perro guía"
      ],
      [
        "野犬",
        "やけん",
        "perro asilvestrado o vagabundo"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "赤": {
    "n": 155,
    "strokes": 7,
    "name": "あか",
    "roman": "aka",
    "meaning": "Rojo",
    "description": "La forma completa actúa como radical. Aparece en una familia reducida de caracteres.",
    "examples": [
      [
        "赧",
        "enrojecer de vergüenza"
      ],
      [
        "赫",
        "resplandeciente"
      ]
    ]
  },
  "青": {
    "n": 174,
    "strokes": 8,
    "name": "あお",
    "roman": "ao",
    "meaning": "Azul",
    "description": "La forma japonesa moderna tiene ocho trazos. 青 también puede aparecer como pieza de caracteres que pertenecen a otras familias.",
    "examples": [
      [
        "静",
        "silencio o calma"
      ],
      [
        "靖",
        "pacífico o apaciguar"
      ]
    ]
  },
  "黒": {
    "n": 203,
    "strokes": 11,
    "name": "くろ",
    "roman": "kuro",
    "meaning": "Negro",
    "description": "El índice se escribe 黒 en su forma japonesa moderna. La forma tradicional 黑 añade un trazo.",
    "examples": [
      [
        "黙",
        "guardar silencio"
      ],
      [
        "黛",
        "pigmento oscuro o lápiz para cejas"
      ]
    ]
  },
  "色": {
    "n": 139,
    "strokes": 6,
    "name": "いろ",
    "roman": "iro",
    "meaning": "Color",
    "description": "色 constituye el radical. Su familia como índice de diccionario es pequeña.",
    "examples": [
      [
        "艶",
        "brillo o lustre"
      ],
      [
        "艷",
        "forma antigua de 艶"
      ]
    ]
  },
  "魚": {
    "n": 195,
    "strokes": 11,
    "name": "うお・うおへん",
    "roman": "uo / uohen",
    "meaning": "Pez · pescado",
    "description": "Al aparecer a la izquierda, 魚 se comprime. Es habitual en caracteres que designan distintos peces.",
    "examples": [
      [
        "鮭",
        "salmón"
      ],
      [
        "鯛",
        "besugo"
      ],
      [
        "鯉",
        "carpa"
      ],
      [
        "鮪",
        "atún"
      ]
    ]
  },
  "犬": {
    "n": 94,
    "strokes": 4,
    "name": "いぬ・けものへん",
    "roman": "inu / kemonohen",
    "meaning": "Perro · animal",
    "description": "犬 se escribe con cuatro trazos. Cuando ocupa el lado izquierdo suele reducirse a 犭, de tres trazos.",
    "examples": [
      [
        "猫",
        "gato"
      ],
      [
        "狼",
        "lobo"
      ],
      [
        "猿",
        "mono"
      ],
      [
        "狩",
        "cazar"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "天": {
    "rad": "大",
    "loc": "En la clasificación tradicional, 天 se agrupa bajo 大. Visualmente, parece 大 con una línea por encima.",
    "source": "https://www.kanjipedia.jp/search?k=%E5%A4%A9&kt=1&sk=leftHand",
    "components": [
      [
        "一",
        "Trazo horizontal superior",
        "Marca que puedes imaginar sobre la cabeza."
      ],
      [
        "大",
        "Figura con brazos extendidos",
        "Radical de diccionario en la clasificación tradicional."
      ]
    ]
  },
  "赤": {
    "rad": "赤",
    "loc": "El carácter completo 赤 es el radical. Para escribirlo, distingue la parte superior y los trazos que se abren debajo.",
    "source": "https://www.kanjipedia.jp/search?k=%E8%B5%A4&kt=1&sk=leftHand",
    "components": [
      [
        "赤",
        "Radical de diccionario",
        "El carácter completo se usa como radical."
      ],
      [
        "土",
        "Silueta parecida a 土 arriba",
        "Referencia para recordar la forma."
      ],
      [
        "",
        "Cuatro trazos debajo",
        "Observa el gancho y los trazos que se abren a los lados."
      ]
    ]
  },
  "青": {
    "rad": "青",
    "loc": "El carácter completo 青 es el radical. La parte de abajo se parece a 月 en la escritura moderna.",
    "source": "https://www.kanjipedia.jp/kanji/0003865600",
    "components": [
      [
        "青",
        "Radical de diccionario",
        "El carácter completo se usa como radical."
      ],
      [
        "",
        "Tres líneas atravesadas por una vertical",
        "Reconoce la parte superior del carácter."
      ],
      [
        "月",
        "Silueta inferior parecida a 月",
        "Es una referencia gráfica para escribirla."
      ]
    ]
  },
  "白": {
    "rad": "白",
    "loc": "El carácter completo 白 es el radical. Se reconoce por el pequeño trazo inclinado encima del contorno.",
    "source": "https://www.kanjipedia.jp/search?k=%E7%99%BD&kt=1&sk=leftHand",
    "components": [
      [
        "白",
        "Radical de diccionario",
        "El carácter completo se usa como radical."
      ],
      [
        "",
        "Pequeño trazo inclinado arriba",
        "Distingue este carácter de 日."
      ],
      [
        "日",
        "Contorno inferior parecido a 日",
        "Referencia gráfica para recordar la forma."
      ]
    ]
  },
  "黒": {
    "rad": "黒",
    "loc": "El carácter completo 黒 es el radical en su forma japonesa moderna. Se escribe con once trazos; la forma tradicional 黑 tiene doce.",
    "source": "https://www.kanjipedia.jp/kanji/0002380300",
    "components": [
      [
        "黒",
        "Radical de diccionario",
        "El carácter completo se usa como radical."
      ],
      [
        "里",
        "Silueta superior parecida a 里",
        "Sirve como guía visual para distinguir la parte de arriba."
      ],
      [
        "灬",
        "Cuatro puntos inferiores",
        "Dibujan la base del carácter; el radical es el conjunto."
      ]
    ]
  },
  "色": {
    "rad": "色",
    "loc": "El carácter completo 色 es el radical. Distingue los dos trazos de arriba y la forma curva de abajo.",
    "source": "https://www.kanjipedia.jp/search?k=%E8%89%B2&kt=1&sk=leftHand",
    "components": [
      [
        "色",
        "Radical de diccionario",
        "El carácter completo se usa como radical."
      ],
      [
        "⺈",
        "Dos trazos arriba",
        "Sección superior para guiar la escritura."
      ],
      [
        "巴",
        "Silueta inferior con un gancho",
        "Úsala como referencia visual para recordar el cierre del carácter."
      ]
    ]
  },
  "魚": {
    "rad": "魚",
    "loc": "El carácter completo 魚 es el radical. Aparece a la izquierda en varios nombres de peces.",
    "source": "https://www.kanjipedia.jp/kanji/0001450900",
    "components": [
      [
        "魚",
        "Radical de diccionario",
        "El carácter completo se usa como radical."
      ],
      [
        "⺈",
        "Dos trazos sobre el cuerpo",
        "Puedes imaginar la cabeza en esta parte."
      ],
      [
        "田",
        "Centro cuadriculado parecido a 田",
        "Guía visual para dibujar el cuerpo."
      ],
      [
        "灬",
        "Cuatro puntos en la base",
        "Puedes imaginarlos como una cola extendida."
      ]
    ]
  },
  "犬": {
    "rad": "犬",
    "loc": "El radical es el carácter completo 犬. Su variante izquierda es 犭, de tres trazos.",
    "source": "https://www.kanjipedia.jp/kanji/0001892600",
    "components": [
      [
        "犬",
        "Radical de diccionario",
        "El carácter completo se usa como radical."
      ],
      [
        "大",
        "Silueta parecida a 大",
        "Punto de partida para dibujar el cuerpo."
      ],
      [
        "丶",
        "Punto en la parte superior derecha",
        "Distingue 犬 de 大."
      ]
    ]
  }
});

/* Lección 21: trazos de KanjiVG (CC BY-SA 3.0); referencias de lectura y radicales en Kanjipedia. Mnemotecnias originales. */
Object.assign(KANJIVG_STROKES,{"料":{"paths":["M14.5,24.75c2.99,2.61,7.5,9.99,8.25,14.05","M48.26,19.22c0.08,0.97-0.03,1.92-0.33,2.84c-1.93,4.57-4.3,9.2-8.61,14.49","M12.1,47.8c0.8,0.28,2.95,0.54,5.06,0.28c7.71-0.96,19.07-3.16,27.7-4.05c2.12-0.22,2.66-0.28,4,0","M31.23,13.21c0.84,0.84,1.42,2.04,1.42,3.35c0,0.83,0.05,51.78,0.06,71.44c0,3.47,0,5.96,0,7.04","M31.77,46.71c0,1.41-0.44,2.8-0.85,3.85C26.95,60.89,19.37,72.97,12,79.98","M35.87,54.19c4.7,2.67,7.63,5.56,9.9,10.02","M60,24.25c3.26,1.23,8.43,5.08,9.25,7","M57.25,42c3.35,1.23,8.66,5.08,9.5,7","M53.88,63.96c1.5,0.41,3.69,0.67,5.42,0.27c10.33-2.36,24.08-6.36,33.41-7.45c1.76-0.2,3.43-0.34,4.54,0","M79.62,12.25c0.94,0.94,1.46,2.5,1.46,3.75c0,0.87,0.02,54.18,0.03,74.25c0,3.48,0,5.96,0,7"],"sha":"299bbee0df498c1ebb2d1eac61eead48b5f39aa5","source":"kanji/06599.svg"},"理":{"paths":["M11.75,27.75c1.87,0.5,3.23,0.52,5.1,0.25c6.9-1,13.82-2.25,19.42-3.25c1.21-0.22,2.49,0,3.73,0","M26.25,30.25c1,1,1.75,2.5,1.75,3.75s0,40.25,0,43","M15.25,52.09c1.25,0.19,1.98,0.58,4.25,0.19c5.88-1.02,14.39-3.36,16.75-4.09c1-0.31,1.88-0.44,3-0.44","M12.75,82.75c1.25,1,3.3,0.91,4.25,0.5c5.75-2.5,17.25-8,22-10.5","M46,18.5c1.12,1.12,1.78,2.13,2,3.2c1.33,6.47,2.58,18.93,3.5,29.28c0.12,1.32,0.23,2.62,0.34,3.88","M48.79,20.78c12.46-2.03,30.96-4.78,39.73-5.5c3.15-0.26,4.73,1.65,4.57,3.26c-0.48,4.81-2.23,18.91-3.61,28.04c-0.31,2.05-0.6,3.86-0.86,5.25","M51.2,35.59c6.05-0.84,31.05-3.47,39.14-3.53","M52.67,52.28c9.58-0.78,22.08-2.28,35.19-3.02","M67.75,20.75c0.88,0.88,1.41,1.99,1.44,3.01c0.3,12.89,0.12,59.3,0.12,63.99","M52.15,69.29c1.38,0.39,3.91,0.49,5.3,0.39c9.02-0.67,15.56-1.92,24.52-3.17c2.27-0.32,3.66-0.26,6.03-0.26","M40.13,91c1.57,0.54,4.47,0.73,6.04,0.54c16.83-2.05,35.08-4.3,47.45-4.27c2.62,0.01,4.2,0.26,5.51,0.53"],"sha":"883bebfb837744c26e823aadcd2541847503fd3f","source":"kanji/07406.svg"},"反":{"paths":["M28.13,22.29c1.84,0.48,5.22,0.64,7.06,0.48C50,21.5,64.62,19.12,79.06,18.04c3.06-0.23,4.91-0.02,6.44,0.22","M31.24,23c1.13,1.13,1.49,2.69,1.4,4.89C31.75,50,29.62,73.25,15.81,89.47","M35.09,43.98c1.81,0.37,2.76,0.74,6.4,0.37C49.88,43.5,66.25,40,70.83,38.7c3.42-0.97,5.17,1.43,3.89,4.31C64.06,66.95,51.88,83.25,26,93.51","M37.5,52.82c5.09,0.96,28.95,25.78,46.67,36.36c2.76,1.65,4.77,2.74,7.33,3.29"],"sha":"14daf0bb5bd5942646c1857a5c3068606e106c70","source":"kanji/053cd.svg"},"飯":{"paths":["M30.79,15c0.06,0.73,0.23,1.95-0.12,2.93c-2.88,8.14-11.44,19.55-20.42,26.57","M32,19.75c5.25,2.38,11.5,7.38,14.25,11.25","M30.79,32.01c0.91,0.91,1.28,2.24,1.28,3.32c0,0.93-0.08,4.91-0.08,7.2","M19.45,45.01c1.18,0.61,2.93,0.77,4.03,0.51c4.65-1.14,12.43-2.7,15.69-3.31c3.19-0.6,4.04,1.22,3.63,4.04c-0.76,5.22-1.8,12.08-2.53,16.64c-0.22,1.37-0.41,2.53-0.56,3.38","M21.71,56.53c4.67-0.91,13.79-2.53,18.78-3.16","M21.62,67.6c5.26-0.85,12.63-2.43,17.21-3.22","M19.12,45.26c1,1,1.53,2.25,1.53,3.49c0,0.93-0.08,36.68-0.08,38.97c0,4.28,0.81,4.16,3.44,2.16C26.06,88.3,34.5,82,38.75,79.5","M35.62,73.25c1.74,2.03,5.63,7.46,6.62,11.75","M51.63,24.98c1.35,0.54,3.07,0.67,4.41,0.54c9.34-0.89,20.96-3.02,27.13-3.98c2.22-0.35,3.59-0.24,4.71,0.03","M53.99,26c1.01,0.75,1.42,2.12,1.4,3.64C55,55.62,55.5,78.38,41.25,95.5","M58.83,45.98c1.34,0.37,2.5,0.42,5.18-0.13c4.74-0.97,14.36-3.72,18.26-5.15c2.78-1.02,4.26,0.74,3.26,3.81C77.67,68.47,69.12,84.38,50,94.76","M61.12,55.19c3.24,0.91,18.43,24.26,29.71,34.21c1.76,1.55,3.04,2.58,4.67,3.1"],"sha":"812b109a18c3799922f0fcb51e29c5009d9d97c5","source":"kanji/098ef.svg"},"牛":{"paths":["M35.12,21.88c0.09,1.35-0.18,2.63-0.72,3.89c-2.43,5.73-7.64,15.99-14.16,21.99","M31.13,38.67c2.08,0.21,3.96,0.02,5.35-0.12c12.02-1.17,27.02-3.67,38.51-5.88c2.27-0.44,4.72-0.57,5.88-0.38","M13.63,63.23c2.39,0.54,5.96,0.92,9.18,0.54c21.66-2.52,36.43-5.39,62.93-6.73c3.98-0.2,6.39,0.01,8.38,0.28","M53.31,11.88c1.19,1.12,2.01,2.87,2.01,4.75c0,0.78-0.07,56.95-0.19,76.12c-0.02,3.09-0.04,5.22-0.06,6"],"sha":"d190a4bb977680a5da77133a75aa1963c1c78f32","source":"kanji/0725b.svg"},"豚":{"paths":["M18.97,21.74c0.77,0.77,1.02,1.87,1.05,2.8c1.23,34.46,0.1,51.21-9.52,65.85","M20.82,23.31c4.05-0.94,12.4-2.84,13.96-2.96c2.79-0.23,3.5,1.38,3.5,3.78c0,7.46-0.03,44.81-0.03,61.93c0,12.61-4.91,4.05-6.7,2.54","M21.07,42.7c5.43-0.95,11.68-2.08,16.08-2.57","M21.01,61.4c5.49-0.9,10.64-1.78,15.79-2.2","M46.69,22.98c1.8,0.35,3.52,0.22,5.32-0.02c6.03-0.82,17.61-2.5,25.12-3.3c1.97-0.21,3.72-0.26,5.65,0.27","M63.82,24.5c0.06,0.44,0.02,1.23-0.36,1.78c-2.97,4.29-8.7,10.22-19.23,16.6","M56.88,36.38c10.88,9.88,15.62,29.38,9.62,52.87c-2.22,8.67-8.9,0.51-9.99-0.45","M60.64,44.42c0.12,1.06-0.03,1.53-0.63,2.43c-2.7,4.01-7.81,9.39-15.3,13.9","M64.53,56.71c0.1,0.87,0.03,1.69-0.31,2.5c-1.82,4.35-9.57,12.66-20.01,18.05","M83.35,36.87c0.11,0.88-0.11,1.67-0.66,2.37c-2.32,2.89-5.82,5.89-13.03,11.01","M67.79,52.25c4.46,5.13,14.97,17.72,21.32,24.52c1.76,1.89,3.61,3.3,5.57,4.92"],"sha":"14f666413f6973e9dbd91e145b6a2f880b353ed2","source":"kanji/08c5a.svg"},"鳥":{"paths":["M49.72,10.68c0.03,0.27,0.07,0.7-0.06,1.08c-0.76,2.28-5.15,7.3-11.15,10.37","M32.88,23.32c0.96,0.8,1.57,2.55,1.57,3.69c0,6.86,0.02,24.01-0.12,35.24c-0.03,2.27-0.06,4.3-0.11,5.95","M35.8,25.86c9.2-1.73,23.7-4.36,29.64-4.87c3.06-0.26,4.32,2.26,4.04,3.99c-0.15,0.92-1.49,7.58-3.2,14.78c-0.26,1.09-0.52,2.18-0.78,3.24","M35.86,35.44c3.64-0.69,26.27-4.19,30.87-4.38","M35.49,45.53c7.01-1.03,21.26-3.53,29.23-4.2","M35.78,56.05c11.22-1.3,37.15-4.84,41.97-5.55c1.68-0.25,4.53-0.28,5.38-0.1","M34.75,68.27c15.75-2.64,42-5.64,49.75-6.27c4.51-0.36,6.81,2.33,6,5.75c-2.25,9.5-5.82,18.96-9.5,25C77.5,98.5,74.75,96,71,93","M20.81,80.25c0.44,6-0.31,13.25-1.6,17","M34.38,78.38c2.97,1.96,5.79,7.37,6.54,10.43","M48.88,75.12c2.34,1.57,6.04,6.44,6.62,8.88","M62.88,72c2.69,1.68,6.95,6.89,7.62,9.5"],"sha":"07ade07f5ed51b779ef3ea1857a93c9f6d55780c","source":"kanji/09ce5.svg"},"肉":{"paths":["M19,30.27c1.11,1.11,1.44,2.82,1.44,4.56c0,5.46,0.16,39.85,0.21,53.67c0.01,3.04,0.02,5.09,0.02,5.61","M21.01,32.11c16.09-1.31,61.86-4.76,63.38-4.76c3.86,0,5.92,1.9,5.92,5.3c0,1.91,0.24,54.28,0.24,58.68c0,9.67-6.04,2.42-9.44-0.71","M53.28,12.75C54,14,54.03,15.33,54.1,16.79c0.65,13.46-8.35,34.46-24.6,38.71","M54.5,37.25c8.56,3.18,22.11,13.06,24.25,18","M52,51.38c0.12,1.22,0.05,2.34-0.47,3.45c-3.28,7.05-11.03,17.05-21.23,22.4","M52,62.25C60.47,65.03,73.88,73.68,76,78"],"sha":"a601acc7530cc1bb322e43ddf35a594630a9358c","source":"kanji/08089.svg"}});
Object.assign(KANJI_DETAILS,{
  "料": {
    "parts": [
      [
        "米",
        "Arroz o granos"
      ],
      [
        "斗",
        "Medida de capacidad"
      ]
    ],
    "primary": "りょう",
    "on": "りょう",
    "kun": "",
    "other": [],
    "usage": "料 aparece en compuestos de ingredientes y materiales, como 材料, o de cargos, como 料金 y 入場料. En 料理 forma parte de la palabra que significa cocina, plato o preparación.",
    "meaningMemo": "Imagina que mides arroz antes de cocinar. Esa misma idea de medir lo que usas o lo que pagas sirve para asociar materiales y tarifas.",
    "readingMemo": "Imagina a alguien diciendo «¡el RÍO creció!» al ver que sube la marca del medidor. Junta el sonido de i con la consonante anterior y prolonga la o para aproximarte a la lectura.",
    "hint": "Recupera qué creció en la escena del medidor. La vocal final se alarga.",
    "examples": [
      [
        "料理",
        "りょうり",
        "cocina o plato preparado"
      ],
      [
        "材料",
        "ざいりょう",
        "materiales o ingredientes"
      ],
      [
        "無料",
        "むりょう",
        "gratis"
      ],
      [
        "有料",
        "ゆうりょう",
        "de pago"
      ],
      [
        "給料",
        "きゅうりょう",
        "sueldo"
      ],
      [
        "送料",
        "そうりょう",
        "costo de envío"
      ],
      [
        "入場料",
        "にゅうじょうりょう",
        "precio de la entrada"
      ]
    ]
  },
  "理": {
    "parts": [
      [
        "王",
        "Forma lateral del radical 玉"
      ],
      [
        "里",
        "Componente derecho"
      ]
    ],
    "primary": "り",
    "on": "り",
    "kun": "",
    "other": [],
    "usage": "En 理由 y 理解 aparece la idea de razón o comprensión. En 整理 se relaciona con ordenar. 料理 se aprende como palabra de uso cotidiano para cocinar, la cocina o un plato, según la frase.",
    "meaningMemo": "Imagina que ordenas piezas de jade en las casillas de 里. Cada una tiene su lugar por una razón.",
    "readingMemo": "Imagina que sigues un RItmo para ordenar las piezas. El comienzo de ritmo te recuerda la única mora.",
    "hint": "Recuerda lo que marcas al ordenar las piezas, como si siguieras una canción.",
    "examples": [
      [
        "理由",
        "りゆう",
        "razón o motivo"
      ],
      [
        "理解",
        "りかい",
        "comprensión"
      ],
      [
        "整理",
        "せいり",
        "organización u orden"
      ],
      [
        "無理",
        "むり",
        "imposible o excesivo, según el contexto"
      ],
      [
        "理科",
        "りか",
        "ciencias naturales, como asignatura"
      ],
      [
        "料理する",
        "りょうりする",
        "cocinar"
      ],
      [
        "料理人",
        "りょうりにん",
        "cocinero o cocinera"
      ]
    ]
  },
  "反": {
    "parts": [
      [
        "厂",
        "Silueta superior que cubre la izquierda"
      ],
      [
        "又",
        "Componente inferior"
      ]
    ],
    "primary": "はん",
    "on": "はん・ほん・たん",
    "kun": "そ（る）・そ（らす）",
    "other": [
      [
        "そ（る）・そ（らす）",
        "反る, arquearse. 反らす, arquear algo o echarlo hacia atrás."
      ],
      [
        "ほん",
        "謀反 (むほん), rebelión o traición."
      ],
      [
        "たん",
        "反物 (たんもの), rollo de tela; la lectura se relaciona con la medida tradicional."
      ]
    ],
    "usage": "反対 puede significar oposición o lo contrario. 反応 es reacción. En el verbo 反る, el carácter se lee そ y describe algo que se arquea o se curva hacia atrás.",
    "meaningMemo": "Imagina que la mano de 又 toma una tablita y le da la vuelta para mostrar la cara contraria.",
    "readingMemo": "Imagina que das la vuelta a un PAN y dejas escapar un soplo en lugar del sonido inicial de p. Así aproximas la lectura con h y nasal final.",
    "hint": "Recuerda qué alimento volteas en la mnemotecnia y sustituye el arranque por un soplo.",
    "examples": [
      [
        "反応",
        "はんのう",
        "reacción"
      ],
      [
        "反省",
        "はんせい",
        "reflexión o autocrítica"
      ],
      [
        "反対側",
        "はんたいがわ",
        "lado contrario"
      ],
      [
        "反発",
        "はんぱつ",
        "rechazo o resistencia"
      ],
      [
        "反る",
        "そる",
        "arquearse"
      ],
      [
        "反らす",
        "そらす",
        "arquear o echar hacia atrás"
      ]
    ]
  },
  "飯": {
    "parts": [
      [
        "飠",
        "Forma lateral de 食"
      ],
      [
        "反",
        "Componente de la ficha anterior"
      ]
    ],
    "primary": "はん",
    "on": "はん",
    "kun": "めし",
    "other": [
      [
        "めし",
        "飯, arroz cocido o comida en un registro informal. 牛飯 (ぎゅうめし), arroz con carne de res."
      ]
    ],
    "usage": "ご飯 significa arroz cocido o comida en general. 飯 (めし) también puede tener esos sentidos, en registros informales. 米 (こめ) se usa para los granos de arroz, especialmente sin cocer.",
    "meaningMemo": "Imagina que volteas un cuenco para servir una porción de arroz. 食 te sitúa en la comida y 反 te recuerda el giro del cuenco.",
    "readingMemo": "Recuerda el sonido que ya estudiaste con 反. En ご飯, va después del prefijo ご.",
    "hint": "Busca el componente que comparte con la tarjeta anterior. Las dos fichas tienen una lectura on en común.",
    "examples": [
      [
        "ご飯",
        "ごはん",
        "arroz cocido o comida"
      ],
      [
        "昼ご飯",
        "ひるごはん",
        "almuerzo"
      ],
      [
        "晩ご飯",
        "ばんごはん",
        "cena"
      ],
      [
        "夕飯",
        "ゆうはん",
        "cena"
      ],
      [
        "炊飯器",
        "すいはんき",
        "olla arrocera"
      ],
      [
        "白いご飯",
        "しろいごはん",
        "arroz blanco cocido"
      ]
    ]
  },
  "牛": {
    "parts": [
      [
        "",
        "Dos líneas horizontales"
      ],
      [
        "",
        "Trazo inclinado y vertical central"
      ]
    ],
    "primary": "うし",
    "on": "ぎゅう",
    "kun": "うし",
    "other": [
      [
        "ぎゅう",
        "牛肉, carne de res. 牛乳, leche de vaca."
      ]
    ],
    "usage": "牛 (うし) nombra al animal de forma general. 牛肉 es carne de res y 牛乳 es leche de vaca. En esos dos compuestos se usa la lectura ぎゅう.",
    "meaningMemo": "Imagina la cabeza de una res vista de frente. Las líneas horizontales sugieren los cuernos y el eje central marca la cara.",
    "readingMemo": "Imagina que junto a la res dices «¡UH, SHH!» para que se quede quieta. Conserva la primera vocal y añade una i al segundo sonido.",
    "hint": "Recuerda la exclamación y el gesto de pedir silencio al acercarte al animal.",
    "examples": [
      [
        "牛",
        "うし",
        "vaca o animal bovino"
      ],
      [
        "牛肉",
        "ぎゅうにく",
        "carne de res"
      ],
      [
        "子牛",
        "こうし",
        "ternero"
      ],
      [
        "牛丼",
        "ぎゅうどん",
        "tazón de arroz con carne de res"
      ],
      [
        "乳牛",
        "にゅうぎゅう",
        "vaca lechera"
      ],
      [
        "牛小屋",
        "うしごや",
        "establo para ganado vacuno"
      ]
    ]
  },
  "豚": {
    "parts": [
      [
        "月",
        "Forma lateral de 肉"
      ],
      [
        "豕",
        "Componente derecho"
      ]
    ],
    "primary": "ぶた",
    "on": "とん",
    "kun": "ぶた",
    "other": [
      [
        "とん",
        "豚カツ, chuleta de cerdo empanizada. 豚汁, sopa de miso con cerdo y verduras."
      ]
    ],
    "usage": "豚 (ぶた) es el cerdo y 豚肉 (ぶたにく) es su carne. En platos como とんかつ, es frecuente la lectura とん. Para 豚汁, se usan とんじる y ぶたじる.",
    "meaningMemo": "Imagina la silueta de un cerdo a la derecha y una etiqueta de carnicería a la izquierda. Usa la escena para separar el nombre del animal de 豚肉.",
    "readingMemo": "Imagina un cerdo empujando un BUlte junto a una TApa. Los inicios marcados te dan las dos moras.",
    "hint": "Recuerda qué empujaba el animal y qué pieza cubría el recipiente de la escena.",
    "examples": [
      [
        "子豚",
        "こぶた",
        "lechón o cerdito"
      ],
      [
        "豚カツ",
        "とんかつ",
        "chuleta de cerdo empanizada"
      ],
      [
        "豚汁",
        "とんじる／ぶたじる",
        "sopa de miso con cerdo y verduras"
      ],
      [
        "豚骨",
        "とんこつ",
        "hueso de cerdo, también en ramen de caldo de cerdo"
      ],
      [
        "豚バラ",
        "ぶたばら",
        "panceta de cerdo"
      ],
      [
        "豚肉料理",
        "ぶたにくりょうり",
        "plato de carne de cerdo"
      ]
    ]
  },
  "鳥": {
    "parts": [
      [
        "",
        "Cabeza y cuerpo del ave"
      ],
      [
        "灬",
        "Cuatro trazos de la base"
      ]
    ],
    "primary": "とり",
    "on": "ちょう",
    "kun": "とり",
    "other": [
      [
        "ちょう",
        "野鳥, ave silvestre. 白鳥, cisne."
      ]
    ],
    "usage": "鳥 (とり) se usa para hablar de aves. 鶏 (にわとり) es la gallina o el pollo, y 鶏肉 (とりにく) es carne de pollo. 鳥肉 también se lee とりにく y puede referirse a carne de ave.",
    "meaningMemo": "Imagina un ave de perfil, con el cuerpo recogido y una cola que se abre en la parte inferior.",
    "readingMemo": "Imagina un pájaro que TOca un instrumento al lado del RÍo. Los comienzos de esas palabras aproximan las dos moras.",
    "hint": "Recuerda qué hacía el pájaro con el instrumento y dónde lo hacía.",
    "examples": [
      [
        "鳥の声",
        "とりのこえ",
        "canto o sonido de un ave"
      ],
      [
        "鳥かご",
        "とりかご",
        "jaula para pájaros"
      ],
      [
        "焼き鳥",
        "やきとり",
        "brochetas de pollo a la parrilla"
      ],
      [
        "野鳥",
        "やちょう",
        "ave silvestre"
      ],
      [
        "白鳥",
        "はくちょう",
        "cisne"
      ],
      [
        "鳥肉",
        "とりにく",
        "carne de ave"
      ],
      [
        "鶏肉",
        "とりにく",
        "carne de pollo"
      ]
    ]
  },
  "肉": {
    "parts": [
      [
        "冂",
        "Contorno abierto"
      ],
      [
        "",
        "Dos formas inclinadas en el interior"
      ]
    ],
    "primary": "にく",
    "on": "にく",
    "kun": "",
    "other": [],
    "usage": "肉 (にく) se usa para la carne en general. En 牛肉, 豚肉 y 鶏肉, el primer kanji especifica el animal. También se usa en palabras como 筋肉, músculo.",
    "meaningMemo": "Imagina un corte de carne en una bandeja. Las dos formas internas parecen fibras dentro del corte.",
    "readingMemo": "Imagina que te sirven NI más NI menos que un CUbo de carne. Toma el primer sonido repetido y el inicio de cubo.",
    "hint": "Recuerda la fórmula que repites al medir la porción y la forma que tiene en la bandeja.",
    "examples": [
      [
        "肉屋",
        "にくや",
        "carnicería"
      ],
      [
        "お肉",
        "おにく",
        "carne, con prefijo cortés"
      ],
      [
        "豚肉",
        "ぶたにく",
        "carne de cerdo"
      ],
      [
        "鶏肉",
        "とりにく",
        "carne de pollo"
      ],
      [
        "焼き肉",
        "やきにく",
        "carne a la parrilla"
      ],
      [
        "筋肉",
        "きんにく",
        "músculo"
      ],
      [
        "ひき肉",
        "ひきにく",
        "carne molida"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "斗": {
    "n": 68,
    "strokes": 4,
    "name": "と・ますづくり",
    "roman": "to / masukuzukuri",
    "meaning": "Medida de capacidad",
    "description": "Se asocia con un recipiente para medir cantidades. En 料 aparece a la derecha.",
    "examples": [
      [
        "料",
        "ingrediente o tarifa"
      ],
      [
        "斜",
        "oblicuo"
      ],
      [
        "斟",
        "servir o dosificar"
      ]
    ]
  },
  "牛": {
    "n": 93,
    "strokes": 4,
    "name": "うし・うしへん",
    "roman": "ushi / ushihen",
    "meaning": "Vaca · ganado vacuno",
    "description": "牛 puede ocupar el lado izquierdo o la parte inferior. Sus trazos se ajustan para encajar con el otro componente.",
    "examples": [
      [
        "物",
        "cosa"
      ],
      [
        "牧",
        "pastorear"
      ],
      [
        "特",
        "especial"
      ],
      [
        "犠",
        "sacrificio"
      ]
    ]
  },
  "豕": {
    "n": 152,
    "strokes": 7,
    "name": "いのこ・いのこへん",
    "roman": "inoko / inokohen",
    "meaning": "Cerdo · jabalí",
    "description": [
      [
        "豚",
        "cerdo"
      ],
      [
        "象",
        "elefante"
      ],
      [
        "豪",
        "grande o poderoso"
      ]
    ],
    "examples": [
      [
        "豚",
        "cerdo"
      ],
      [
        "豚",
        "cerdo"
      ],
      [
        "豬",
        "forma tradicional de 猪 en algunos repertorios"
      ],
      [
        "象",
        "elefante"
      ],
      [
        "豪",
        "grande o poderoso"
      ]
    ]
  },
  "鳥": {
    "n": 196,
    "strokes": 11,
    "name": "とり・とりへん",
    "roman": "tori / torihen",
    "meaning": "Ave · pájaro",
    "description": "鳥 puede aparecer como componente de caracteres de aves o del canto de los animales.",
    "examples": [
      [
        "鳴",
        "cantar, sonar o emitir un sonido"
      ],
      [
        "鶏",
        "gallina o pollo"
      ],
      [
        "鴨",
        "pato"
      ],
      [
        "鶴",
        "grulla"
      ]
    ]
  },
  "肉": {
    "n": 130,
    "strokes": 6,
    "name": "にく・にくづき",
    "roman": "niku / nikuzuki",
    "meaning": "Carne · cuerpo",
    "description": "La forma de componente se parece a 月 en muchos kanji sobre el cuerpo. Aprende la distinción al estudiar cada carácter.",
    "examples": [
      [
        "胸",
        "pecho"
      ],
      [
        "腕",
        "brazo"
      ],
      [
        "腹",
        "vientre"
      ],
      [
        "背",
        "espalda"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "料": {
    "rad": "斗",
    "loc": "En la clasificación tradicional, 料 se agrupa bajo 斗, a la derecha. 米 ocupa el lado izquierdo.",
    "source": "https://www.kanjipedia.jp/kanji/0007161500",
    "components": [
      [
        "米",
        "Arroz o granos",
        "Reconoce el carácter que estudiaste antes."
      ],
      [
        "斗",
        "Medida de capacidad",
        "Es el radical de diccionario en la clasificación tradicional."
      ]
    ]
  },
  "理": {
    "rad": "玉",
    "loc": "El radical 玉 se escribe como 王 en el lado izquierdo. 里 queda a la derecha.",
    "source": "https://www.kanjipedia.jp/kanji/0007083200",
    "components": [
      [
        "王",
        "Forma lateral del radical 玉",
        "A la izquierda, 玉 pierde el punto."
      ],
      [
        "里",
        "Componente derecho",
        "Observa las divisiones de arriba y la base inferior."
      ]
    ]
  },
  "反": {
    "rad": "又",
    "loc": "En la clasificación tradicional, 反 se agrupa bajo 又. El componente exterior se parece a 厂.",
    "source": "https://www.kanjipedia.jp/kanji/0005720100",
    "components": [
      [
        "厂",
        "Silueta superior que cubre la izquierda",
        "Sirve para recordar el contorno exterior."
      ],
      [
        "又",
        "Componente inferior",
        "Es el radical de diccionario en la clasificación tradicional."
      ]
    ]
  },
  "飯": {
    "rad": "食",
    "loc": "El radical 食 toma la forma 飠 en el lado izquierdo. 反 queda a la derecha.",
    "source": "https://www.kanjipedia.jp/kanji/0005755600",
    "components": [
      [
        "飠",
        "Forma lateral de 食",
        "Es el radical y remite a la comida."
      ],
      [
        "反",
        "Componente de la ficha anterior",
        "Te orienta hacia la lectura on compartida."
      ]
    ]
  },
  "牛": {
    "rad": "牛",
    "loc": "El carácter completo 牛 es el radical. Su forma lateral se adapta en caracteres como 物.",
    "source": "https://www.kanjipedia.jp/search?k=%E7%89%9B&kt=1&sk=leftHand",
    "components": [
      [
        "牛",
        "Radical de diccionario",
        "El carácter completo se usa como radical."
      ],
      [
        "",
        "Dos líneas horizontales",
        "La de abajo sobresale más que la superior."
      ],
      [
        "",
        "Trazo inclinado y vertical central",
        "Distingue la inclinación del primer trazo y el eje que baja."
      ]
    ]
  },
  "豚": {
    "rad": "豕",
    "loc": "La clasificación tradicional usa 豕, a la derecha. La forma de la izquierda corresponde a 肉 escrito como componente.",
    "source": "https://www.kanjipedia.jp/kanji/0005354400",
    "components": [
      [
        "月",
        "Forma lateral de 肉",
        "Aquí representa carne o cuerpo, no la Luna."
      ],
      [
        "豕",
        "Componente derecho",
        "Es el radical en la clasificación tradicional y representa al cerdo."
      ]
    ]
  },
  "鳥": {
    "rad": "鳥",
    "loc": "El carácter completo 鳥 es el radical. Puede combinarse con otros componentes, como en 鳴.",
    "source": "https://www.kanjipedia.jp/search?k=%E9%B3%A5&kt=1&sk=leftHand",
    "components": [
      [
        "鳥",
        "Radical de diccionario",
        "El carácter completo se usa como radical."
      ],
      [
        "",
        "Cabeza y cuerpo del ave",
        "La forma superior encierra parte del dibujo."
      ],
      [
        "灬",
        "Cuatro trazos de la base",
        "Úsalos como señal visual de la cola, con el gancho del contorno."
      ]
    ]
  },
  "肉": {
    "rad": "肉",
    "loc": "El carácter completo 肉 es el radical. Su variante de componente se suele escribir con una forma parecida a 月.",
    "source": "https://www.kanjipedia.jp/kanji/0005428500",
    "components": [
      [
        "肉",
        "Radical de diccionario",
        "El carácter completo se usa como radical."
      ],
      [
        "冂",
        "Contorno abierto",
        "Guía visual para dibujar los límites de la pieza."
      ],
      [
        "",
        "Dos formas inclinadas en el interior",
        "Imagina fibras dentro de un corte."
      ]
    ]
  }
});

/* Lección 22: trazos de KanjiVG (CC BY-SA 3.0); referencias de lectura y radicales en Kanjipedia. Mnemotecnias originales. */
Object.assign(KANJIVG_STROKES,{"茶":{"paths":["M18.5,27.02c2.2,0.53,4.76,0.73,6.96,0.53C41.88,26,68,23.62,82.68,23.01c3.66-0.15,5.87,0.25,7.7,0.51","M36.75,15.5c1.05,1.18,1.51,1.78,1.76,3.44c1.05,6.91,1.94,13.8,2.24,16.31","M67.75,12.25c0.41,1.59,0.43,2.77,0.06,4.37c-1.62,7.05-2.18,9.88-4.06,18.13","M51.5,34.75c0.35,1.84-0.35,3.08-1.28,4.64c-4.89,8.2-14.99,21.54-32.97,31.11","M52.5,38.25c5.9,4.37,23.65,17.47,32.05,23.16c3.11,2.1,5.98,3.44,9.7,4.09","M34.53,68.21c1.1,0.15,4.05,0.54,6.95,0.19c7.4-0.9,18.9-2.4,28.02-3.17c2.9-0.24,3.66-0.15,5.48,0","M52.32,53.94c1.18,1.31,1.81,3.06,1.81,6.15c0,0.46,0,19.56-0.06,30.66c-0.02,3.5-0.05,6.13-0.08,7","M38.52,79.14c0.11,1-0.1,1.94-0.64,2.8c-1.7,3.35-6.13,7.94-12.38,12.31","M68.5,78.75c4.79,2.51,12.36,10.32,13.56,14.22"],"sha":"96b1bc1b2460dd3f65d897c00dc7e0e001d53fd1","source":"kanji/08336.svg"},"予":{"paths":["M28.48,15.91c1.77,0.71,3.56,0.98,5.28,0.71c3.39-0.53,32.66-4.34,36.24-4.87c3.58-0.53,4.81,2.25,2.67,4c-3.67,3-17.35,13.82-19.61,15.95","M43.38,26.38c3.35,1.46,12.01,7.06,13.59,10.88","M13.92,42.58c1.58,0.79,4.83,1.17,7.92,0.92c6.02-0.49,59.83-6.04,64.5-6.67c4.52-0.6,5.93,1.27,3.18,4.36c-3.38,3.81-8.32,8.47-10.76,10.89","M52.67,43.92C53.94,45.19,55,47,55,48.5c0,2,0.08,38.67,0.08,42.33c0,12.67-7.46,2.54-9.67,0"],"sha":"e9217a676d9bf6d5e8fa773f8d41544422bcef87","source":"kanji/04e88.svg"},"野":{"paths":["M12.5,18.54c1.25,0.96,1.45,2.21,1.62,3.18c0.98,5.66,2.66,16.78,3.4,25.76c0.08,1,0.15,1.98,0.21,2.93","M15.03,20.17c10.69-1.68,25.59-3.93,31.58-4.62c2.5-0.29,3.63,1.82,3.4,3.34c-0.89,5.98-2.33,16.31-3.89,25.13c-0.23,1.31-0.45,2.06-0.65,3.21","M16.74,34.44c2.97-0.38,29.08-3.9,31.53-3.98","M17.7,48.43c6.57-0.22,18.7-2.92,27.77-3.37","M30.97,19.87c0.78,1.13,1.06,1.76,1.08,3.13c0.21,12.86,0.06,50.65,0.06,55.01","M15.75,62.75c1.72,0.5,3.79,0.44,4.95,0.25c7.75-1.25,14.9-3.05,23.1-4.25c1.7-0.25,3.83-0.25,5.45,0","M12.25,82.31c1.38,1.19,3.39,1.61,6.09,0.69c5.53-1.87,21.25-7.06,30.16-10","M57.51,16.84c2.11,0.66,4.23,0.51,6.25,0.19c7.36-1.16,19.6-3.31,21.94-3.78c2.6-0.52,3.74,1.71,2.19,3.42c-2.66,2.94-12.79,14.29-14.43,16.39","M63.88,28.5c2.86,1.21,10.28,5.85,11.62,9","M54.42,43.13c1.71,0.62,3.32,0.59,5.58,0.12c4.83-0.99,24.38-4.62,28.75-5.5c10.94-2.19,3.5,5.25-0.75,10.5","M73.51,48c1.12,1.12,1.57,2.38,1.57,4.41c0,2.04-0.31,35.1-0.31,38.84c0,10.75-7.08,1.18-9.5-0.52"],"sha":"fb60eed4a7aed6c22aa5296f7a29417fea01d28f","source":"kanji/091ce.svg"},"菜":{"paths":["M20,23.77c3,0.73,5.69,0.73,8.38,0.39c13.24-1.66,36.13-4.18,49.74-4.78c2.96-0.13,5.97-0.32,8.87,0.4","M37,12.75c0.88,0.88,1.84,2.11,2,3C40.12,22,41.25,27.5,41.75,30.5","M68.75,9c0.42,1.18,0.8,2.51,0.5,4C68.5,16.75,67,21.75,65,27.5","M58.62,28.5c0,0.6-0.33,1.49-0.77,1.93c-2.09,2.07-11.28,6.33-26.11,9.16","M30.77,45.83c2.13,1.51,6.01,6.71,6.54,9.06","M48.71,41.78c1.98,1.43,5.1,5.89,5.59,8.12","M75.35,35.75c0.05,0.43-0.06,1.14-0.35,1.74c-1.62,3.29-5.43,7.94-11.62,12.44","M22.75,65.43c1.35,0.3,4.65,0.64,8.22,0.3c11.66-1.11,33.16-3.73,45.68-4.47c3.57-0.21,5.99,0,8.23,0.3","M52.75,53.75c0.94,0.94,1.75,2.5,1.75,4c0,2.04,0.08,24.26,0.02,36.38c-0.01,2.75-0.02,4.99-0.02,6.37","M51.25,64.25c0,1.25-0.52,2.39-1.46,3.51C42.36,76.75,28.89,87.27,17.25,92","M55.5,65c4.13,3.01,20.22,15.6,28.09,21.35c2.58,1.89,4.91,3.27,8.29,4.27"],"sha":"856f3a7e009568f31947d3bbd75656a9e0a2137e","source":"kanji/083dc.svg"},"切":{"paths":["M11.5,43.98c1.05,0.3,2.98,0.42,4.01,0.3c7.74-0.91,15.49-3.54,22.67-5.54c1.66-0.46,3.45-0.65,4.32-0.5","M26.75,18.25c1,1,1.67,2.53,1.73,4.5c0.2,7.02-0.48,34.49-0.48,40C28,69.5,29,71,37.75,71c5.5,0,8.75-0.88,11.75-2","M52.75,29.75c2.39,1.02,5.02,0.94,7.48,0.57C70.75,28.75,83.75,26.5,91.5,25c4.45-0.86,6.62,0.88,6.25,5.5C96.68,43.74,92,73,85.5,86c-5.2,10.4-9.88,2.5-12.25,0","M68.25,36.62c0.45,1.33,0.35,3.15,0.11,4.91c-2.15,15.67-10,32.82-25.11,45.97"],"sha":"dfbce1a64d805d2aea2d70148b8328fc9d356daf","source":"kanji/05207.svg"},"作":{"paths":["M35.5,14c0.23,2.23-0.06,4.15-0.8,6.06C30,32.24,24.03,43.68,13.25,58.5","M27.66,40.75c1.09,1.12,1.78,3.48,1.78,4.73c0,12.54-0.16,30.2-0.31,42.02c-0.03,2.58-0.05,4.87-0.05,6.75","M60.75,12c0.37,1.5,0.19,3.75-0.37,5.27C57.25,25.75,52.29,38.23,44.31,47","M56.86,32.42c2.21,0.08,4.42,0.04,5.97-0.13c8.04-0.91,15.67-2.29,25.6-4.09c2.81-0.51,5.28-0.45,7.4-0.08","M68.35,34.21c1.1,1.1,1.62,2.73,1.62,4.09c0,6.33-0.17,37.69-0.22,53.95c-0.01,2.99-0.02,5.41-0.02,7","M72.75,52.78c5.12-0.59,10.5-1.4,15.75-2.29c1.61-0.27,3.4-0.12,4.22,0.02","M73.04,72.51c6.55-0.75,11.75-1.42,18.9-2.27c1.87-0.22,3.07-0.12,4.03,0.02"],"sha":"da9dea95a599d930c7da0111fd4d545f8fe1bdfe","source":"kanji/04f5c.svg"},"未":{"paths":["M30.13,30.77c2.62,0.48,5.01,0.34,7.25,0.03c10.24-1.4,24.97-3.2,34.89-4.19c2.11-0.21,4.61-0.24,6.45-0.01","M16.69,51.25c3.17,0.89,6.12,0.81,9.34,0.39c13.85-1.77,40.22-4.64,56.98-5.88c3.16-0.23,6.05-0.29,9.18,0.24","M52.66,11c1.17,1.17,1.92,2.62,1.92,4.25c0,5.16-0.03,55.71-0.04,77c0,3.47,0,6.16,0,7.75","M51.5,49.25c0,1.12-0.66,2.62-1.5,3.88C41.92,65.24,25.89,81.18,12.75,87.5","M56.12,49.75c5.62,6.25,20.25,20.5,30.33,28.93c2.53,2.11,5.04,3.82,8.42,5.07"],"sha":"7f62494de5342a8c268282b0e4afd6263dfa4605","source":"kanji/0672a.svg"},"味":{"paths":["M10.46,35.58c0.79,0.79,1.25,2.27,1.43,3.67c0.57,4.36,1.33,11.99,2.07,18.99c0.17,1.56,0.33,3.09,0.49,4.54","M12.64,37.37c4.54-0.72,13.77-2.2,18.75-2.73c3.08-0.32,4.74,1.14,4.01,4.27c-1.06,4.55-2.56,11.44-3.57,17.68","M14.17,58.88c3.12,0,10.34-0.95,15.96-1.42c1.54-0.13,2.95-0.22,4.13-0.25","M45.31,32.77c1.8,0.63,4.34,0.76,6.2,0.59c7.33-0.64,16.7-2.27,24.62-3.07c1.82-0.18,4.04-0.33,5.84,0.05","M40.13,51.5c2.36,0.73,5.09,0.73,7.5,0.38c8.62-1.26,23.37-3.03,36.12-4.3c2.47-0.25,5.16-0.29,7.63,0.17","M61.68,11.5c1.41,1.41,1.93,3.25,1.93,4.75c0,0.88-0.01,54.18-0.02,75.5c0,3.68,0,6.41,0,7.75","M61,51.12c0,1.97-0.91,3.63-1.98,5.21c-7.06,10.48-19.73,23.07-30.64,28.54","M64.65,50.62c3.78,5.82,16.49,19.94,23.74,26.88c2.02,1.93,3.61,3.5,6.36,4.75"],"sha":"db5c13dc07245b07dcf90732c73572d79da1f65d","source":"kanji/05473.svg"}});
Object.assign(KANJI_DETAILS,{
  "茶": {
    "parts": [
      [
        "艹",
        "Hierba en la parte superior"
      ],
      [
        "𠆢",
        "Dos trazos inclinados en el centro"
      ],
      [
        "",
        "Forma inferior parecida a 木"
      ]
    ],
    "primary": "ちゃ",
    "on": "ちゃ・さ",
    "kun": "",
    "other": [
      [
        "さ",
        "茶道 (さどう), ceremonia o arte del té. 喫茶店 (きっさてん), cafetería tradicional."
      ]
    ],
    "usage": "お茶 es la palabra habitual para pedir o hablar del té. En nombres como 緑茶 y 紅茶, 茶 se lee ちゃ. En 茶道 se suele encontrar さどう y también ちゃどう.",
    "meaningMemo": "Imagina a una persona bajo las hojas, preparando una bebida caliente en un puesto de madera.",
    "readingMemo": "Imagina que la taza hace un leve CHAsquido al tocar el plato. El inicio de chasquido te recuerda la única mora.",
    "hint": "Recuerda el ruido que hizo la taza contra el plato. La lectura tiene una mora.",
    "examples": [
      [
        "お茶",
        "おちゃ",
        "té"
      ],
      [
        "紅茶",
        "こうちゃ",
        "té negro"
      ],
      [
        "抹茶",
        "まっちゃ",
        "té verde matcha en polvo"
      ],
      [
        "麦茶",
        "むぎちゃ",
        "infusión de cebada tostada"
      ],
      [
        "茶色",
        "ちゃいろ",
        "marrón o café"
      ],
      [
        "喫茶店",
        "きっさてん",
        "cafetería tradicional"
      ],
      [
        "茶道",
        "さどう／ちゃどう",
        "ceremonia o arte del té"
      ]
    ]
  },
  "予": {
    "parts": [
      [
        "",
        "Tres trazos superiores"
      ],
      [
        "亅",
        "Trazo final vertical con gancho"
      ]
    ],
    "primary": "よ",
    "on": "よ",
    "kun": "",
    "other": [
      [
        "あらかじ（め）",
        "予め (あらかじめ), de antemano. También se escribe en hiragana."
      ]
    ],
    "usage": "予 añade una idea de anticipación en 予定, 予約, 予習 y 予報. Para decir «de antemano» en una frase se usa あらかじめ, que también puede escribirse 予め.",
    "meaningMemo": "Imagina que el gancho sostiene el papel donde apuntaste lo que vas a hacer antes de que llegue el día.",
    "readingMemo": "Imagina que ves la hoja y dices «YO ya lo apunté». La primera palabra te recuerda la única mora.",
    "hint": "Recuerda el pronombre con el que empieza la frase de la agenda.",
    "examples": [
      [
        "予約",
        "よやく",
        "reserva"
      ],
      [
        "予約する",
        "よやくする",
        "reservar"
      ],
      [
        "予習",
        "よしゅう",
        "estudio previo a una clase"
      ],
      [
        "予報",
        "よほう",
        "pronóstico"
      ],
      [
        "予想",
        "よそう",
        "previsión o expectativa"
      ],
      [
        "予告",
        "よこく",
        "aviso anticipado o avance"
      ]
    ]
  },
  "野": {
    "parts": [
      [
        "里",
        "Asentamiento o zona habitada"
      ],
      [
        "予",
        "Carácter de la ficha anterior"
      ]
    ],
    "primary": "や",
    "on": "や",
    "kun": "の",
    "other": [
      [
        "の",
        "野原 (のはら), terreno abierto o pradera. 野花 (のばな), flor silvestre."
      ]
    ],
    "usage": "野 puede referirse al campo abierto o a lo silvestre. En 野菜, 野球 y 野鳥 se lee や. En 野原 se lee の. En palabras como 分野, el sentido de campo es figurado.",
    "meaningMemo": "Imagina que sales de un poblado, 里, con un paseo anotado de antemano, 予. En cuanto dejas atrás las casas, se abre el campo.",
    "readingMemo": "Al llegar al terreno abierto dices «¡YA salimos del pueblo!». El inicio de esa frase aproxima la única mora.",
    "hint": "Recuerda el adverbio de la frase que dices justo al salir del pueblo.",
    "examples": [
      [
        "野菜",
        "やさい",
        "verduras"
      ],
      [
        "野鳥",
        "やちょう",
        "ave silvestre"
      ],
      [
        "野原",
        "のはら",
        "pradera o terreno abierto"
      ],
      [
        "野花",
        "のばな",
        "flor silvestre"
      ],
      [
        "分野",
        "ぶんや",
        "campo o área de especialidad"
      ],
      [
        "視野",
        "しや",
        "campo visual o perspectiva"
      ]
    ]
  },
  "菜": {
    "parts": [
      [
        "艹",
        "Hierba o vegetación"
      ],
      [
        "采",
        "Componente de la parte inferior"
      ]
    ],
    "primary": "さい",
    "on": "さい",
    "kun": "な",
    "other": [
      [
        "な",
        "菜の花 (なのはな), flores de colza. 青菜 (あおな), verdura de hoja verde."
      ]
    ],
    "usage": "菜 alude a verduras o plantas comestibles. 野菜 es la palabra corriente para verduras, y 白菜 se refiere a la col china. En 菜の花 se lee な.",
    "meaningMemo": "Imagina una mano recogiendo hojas comestibles para ponerlas en la canasta de la cocina.",
    "readingMemo": "Imagina que dices «¡SAL de AHÍ!» a una oruga de la huerta. Toma el inicio de sal y la última vocal de ahí para recordar dos moras.",
    "hint": "Recupera la orden que le das a la oruga. Toma el inicio de la primera palabra y la vocal final de la última.",
    "examples": [
      [
        "白菜",
        "はくさい",
        "col china"
      ],
      [
        "青菜",
        "あおな",
        "verdura de hoja verde"
      ],
      [
        "菜の花",
        "なのはな",
        "flores de colza"
      ],
      [
        "山菜",
        "さんさい",
        "plantas silvestres comestibles"
      ],
      [
        "前菜",
        "ぜんさい",
        "entrada o aperitivo"
      ],
      [
        "野菜ジュース",
        "やさいじゅーす",
        "jugo de verduras"
      ]
    ]
  },
  "切": {
    "parts": [
      [
        "七",
        "Componente a la izquierda"
      ],
      [
        "刀",
        "Cuchillo o espada"
      ]
    ],
    "primary": "きる",
    "on": "せつ・さい",
    "kun": "き（る）・き（れる）",
    "other": [
      [
        "せつ",
        "大切, importante. 親切, amable. 切手, lectura con っ."
      ],
      [
        "さい",
        "一切, todo por completo; con una negación, en absoluto."
      ],
      [
        "き（れる）",
        "切れる, cortarse, romperse o agotarse, según el contexto."
      ]
    ],
    "usage": "切る se usa para cortar algo, entre otros sentidos. 切れる puede significar cortarse, romperse o agotarse, según el sujeto. En 大切 se lee せつ, y en 一切, さい.",
    "meaningMemo": "Imagina que el cuchillo de la derecha separa una tira en siete pedazos. Usa el número para recordar la silueta izquierda.",
    "readingMemo": "Imagina que cortas un KIwi junto a un manojo de RÚcula. Los inicios de esas palabras aproximan las dos moras de 切る.",
    "hint": "Recuerda la fruta y la hoja de la escena. Incluye la terminación del verbo que ves en la tarjeta.",
    "examples": [
      [
        "切る",
        "きる",
        "cortar"
      ],
      [
        "切れる",
        "きれる",
        "cortarse o agotarse"
      ],
      [
        "野菜を切る",
        "やさいをきる",
        "cortar verduras"
      ],
      [
        "大切",
        "たいせつ",
        "importante o valioso"
      ],
      [
        "親切",
        "しんせつ",
        "amable"
      ],
      [
        "一切",
        "いっさい",
        "por completo o en absoluto, según el contexto"
      ]
    ]
  },
  "作": {
    "parts": [
      [
        "亻",
        "Persona"
      ],
      [
        "乍",
        "Componente a la derecha"
      ]
    ],
    "primary": "つくる",
    "on": "さく・さ",
    "kun": "つく（る）",
    "other": [
      [
        "さく",
        "作文, composición escrita. 作品, obra."
      ],
      [
        "さ",
        "作業, tarea o trabajo. 作法, modales o reglas de una práctica."
      ]
    ],
    "usage": "作る sirve para hacer o preparar cosas como una comida o un objeto. En 作文 y 作品 encontrarás さく. En 作業 y 作法 encontrarás さ.",
    "meaningMemo": "Imagina a una persona siguiendo las líneas de un plano mientras fabrica algo con sus manos.",
    "readingMemo": "Imagina que viajas a TSUKUba para hacer una pieza en el taller. Toma las dos primeras moras del nombre y añade la terminación del verbo que aparece en la tarjeta.",
    "hint": "Recuerda la ciudad de la escena. La lectura empieza con sus dos primeras moras y termina con la sílaba visible.",
    "examples": [
      [
        "作る",
        "つくる",
        "hacer, preparar o fabricar"
      ],
      [
        "ご飯を作る",
        "ごはんをつくる",
        "preparar la comida"
      ],
      [
        "作品",
        "さくひん",
        "obra"
      ],
      [
        "作家",
        "さっか",
        "escritor o escritora"
      ],
      [
        "作業",
        "さぎょう",
        "tarea o trabajo"
      ],
      [
        "作法",
        "さほう",
        "modales o protocolo"
      ]
    ]
  },
  "未": {
    "parts": [
      [
        "木",
        "Forma de árbol"
      ],
      [
        "",
        "Línea horizontal superior corta"
      ]
    ],
    "primary": "み",
    "on": "み",
    "kun": "",
    "other": [
      [
        "いま（だ）",
        "未だ, todavía. Se usa mucho escrito en hiragana como いまだ."
      ]
    ],
    "usage": "未 suele indicar que algo todavía no ocurre o no está listo. 未定 significa por definir y 未完成, sin terminar. No confundas su horizontal corta arriba con 末, que tiene arriba la más larga.",
    "meaningMemo": "Imagina una rama de arriba que todavía está creciendo y aún no alcanza la longitud de la de abajo.",
    "readingMemo": "Imagina que señalas la rama corta y dices «MI árbol todavía está creciendo». El posesivo te orienta hacia la única mora.",
    "hint": "Recuerda el posesivo que usaste al hablar del árbol de la ficha.",
    "examples": [
      [
        "未定",
        "みてい",
        "por definir"
      ],
      [
        "未完成",
        "みかんせい",
        "inacabado"
      ],
      [
        "未成年",
        "みせいねん",
        "menor de edad"
      ],
      [
        "未使用",
        "みしよう",
        "sin usar"
      ],
      [
        "未知",
        "みち",
        "desconocido"
      ],
      [
        "未読",
        "みどく",
        "sin leer"
      ]
    ]
  },
  "味": {
    "parts": [
      [
        "口",
        "Boca"
      ],
      [
        "未",
        "Kanji de la tarjeta anterior"
      ]
    ],
    "primary": "あじ",
    "on": "み",
    "kun": "あじ・あじ（わう）",
    "other": [
      [
        "み",
        "味噌, miso. 意味, significado. 趣味, afición."
      ],
      [
        "あじ（わう）",
        "味わう, saborear o apreciar algo al experimentarlo."
      ]
    ],
    "usage": "味 (あじ) es el sabor. 味わう es saborear o experimentar algo. También verás 味 en palabras figuradas, como 意味, significado, y 趣味, afición.",
    "meaningMemo": "Imagina la boca a la izquierda, lista para probar lo que aún le falta a la receta del lado derecho.",
    "readingMemo": "Imagina una gota de ají sobre la lengua. Las dos sílabas de ají aproximan la lectura japonesa si suavizas la jota a un sonido parecido a «dj».",
    "hint": "Recuerda qué condimento aparece en la mnemotecnia. La segunda consonante suena más suave que la jota del español.",
    "examples": [
      [
        "味わう",
        "あじわう",
        "saborear"
      ],
      [
        "味噌汁",
        "みそしる",
        "sopa de miso"
      ],
      [
        "意味",
        "いみ",
        "significado"
      ],
      [
        "趣味",
        "しゅみ",
        "afición o pasatiempo"
      ],
      [
        "味見",
        "あじみ",
        "probar la sazón o degustar"
      ],
      [
        "調味料",
        "ちょうみりょう",
        "condimento"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICALS,{
  "亅": {
    "n": 6,
    "strokes": 1,
    "name": "はねぼう・かぎ",
    "roman": "hanebō / kagi",
    "meaning": "Gancho vertical",
    "description": "Trazo vertical rematado con un gancho. Sirve para clasificar caracteres como 予, aunque no determina su significado.",
    "examples": [
      [
        "了",
        "terminar"
      ],
      [
        "予",
        "anticipación"
      ],
      [
        "事",
        "asunto"
      ],
      [
        "争",
        "disputar"
      ]
    ]
  },
  "里": {
    "n": 166,
    "strokes": 7,
    "name": "さと・さとへん",
    "roman": "sato / satohen",
    "meaning": "Poblado · zona rural",
    "description": "La forma completa tiene siete trazos. En 野 se comprime para ocupar el lado izquierdo.",
    "examples": [
      [
        "里",
        "poblado"
      ],
      [
        "野",
        "campo"
      ],
      [
        "量",
        "cantidad"
      ],
      [
        "重",
        "pesado"
      ]
    ]
  }
});
Object.assign(DICTIONARY_RADICAL_BY_KANJI,{
  "茶": {
    "rad": "艸",
    "loc": "El radical 艸 se escribe 艹 en la parte superior de 茶.",
    "source": "https://www.kanjipedia.jp/kanji/0004711300",
    "components": [
      [
        "艹",
        "Hierba en la parte superior",
        "Forma de tres trazos del radical 艸."
      ],
      [
        "𠆢",
        "Dos trazos inclinados en el centro",
        "Pueden recordar a una persona que protege el recipiente."
      ],
      [
        "",
        "Forma inferior parecida a 木",
        "Úsala como referencia gráfica para fijar los últimos trazos."
      ]
    ]
  },
  "予": {
    "rad": "亅",
    "loc": "亅 es el radical. Se reconoce en el último trazo que baja y termina en gancho.",
    "source": "https://www.kanjipedia.jp/kanji/0006906300",
    "components": [
      [
        "",
        "Tres trazos superiores",
        "Forman la sección que queda sobre el eje."
      ],
      [
        "亅",
        "Trazo final vertical con gancho",
        "Es el radical de diccionario."
      ]
    ]
  },
  "野": {
    "rad": "里",
    "loc": "里 es el radical. 予 ocupa el otro lado del carácter.",
    "source": "https://www.kanjipedia.jp/kanji/0006783100",
    "components": [
      [
        "里",
        "Asentamiento o zona habitada",
        "Radical de diccionario a la izquierda."
      ],
      [
        "予",
        "Carácter de la ficha anterior",
        "Pieza que puedes reconocer visualmente a la derecha."
      ]
    ]
  },
  "菜": {
    "rad": "艸",
    "loc": "El radical 艸 se escribe 艹 en la parte de arriba. 采 queda debajo.",
    "source": "https://www.kanjipedia.jp/kanji/0002519000",
    "components": [
      [
        "艹",
        "Hierba o vegetación",
        "Variante superior del radical 艸."
      ],
      [
        "采",
        "Componente de la parte inferior",
        "Relaciona su silueta con la escena de recoger plantas."
      ]
    ]
  },
  "切": {
    "rad": "刀",
    "loc": "El radical es 刀, en el lado derecho. 七 se dibuja a la izquierda.",
    "source": "https://www.kanjipedia.jp/kanji/0003984200",
    "components": [
      [
        "七",
        "Componente a la izquierda",
        "Se parece al kanji de siete."
      ],
      [
        "刀",
        "Cuchillo o espada",
        "Radical de diccionario a la derecha."
      ]
    ]
  },
  "作": {
    "rad": "人",
    "loc": "El radical 人 se escribe 亻 en el lado izquierdo. 乍 queda a la derecha.",
    "source": "https://www.kanjipedia.jp/search?k=%E4%BD%9C&kt=1&sk=leftHand",
    "components": [
      [
        "亻",
        "Persona",
        "Forma lateral del radical 人."
      ],
      [
        "乍",
        "Componente a la derecha",
        "Observa el trazo largo y las líneas horizontales que salen de él."
      ]
    ]
  },
  "未": {
    "rad": "木",
    "loc": "未 se clasifica bajo 木 en el sistema tradicional. La horizontal superior es más corta que la que está debajo.",
    "source": "https://www.kanjipedia.jp/kanji/0006595900",
    "components": [
      [
        "木",
        "Forma de árbol",
        "Es el radical en la clasificación tradicional."
      ],
      [
        "",
        "Línea horizontal superior corta",
        "La línea de abajo es más larga. En 末 sucede al revés."
      ]
    ]
  },
  "味": {
    "rad": "口",
    "loc": "口 es el radical. 未 queda a la derecha, con la horizontal de arriba más corta.",
    "source": "https://www.kanjipedia.jp/kanji/0006599900",
    "components": [
      [
        "口",
        "Boca",
        "Radical de diccionario a la izquierda."
      ],
      [
        "未",
        "Kanji de la tarjeta anterior",
        "Sirve como referencia gráfica y comparte la lectura on み."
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
