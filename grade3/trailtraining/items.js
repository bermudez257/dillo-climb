/* Dillo Climb · Grade 3 · Trail Training (10 Grade 3 gears, built by grade3/docs/_build/mktt.py) (Day 1 warm-up before Base camp).
   One easy item per STAAR question type. Each item has: how (steps that teach the tool), hint (after a miss), why (shown on "Show me").
   Practice only: nothing is sent to the teacher's Sheet. Original items (c) Dillo Climb. */
var TT_ITEMS = [
 {
  "n": 1,
  "type": "multi",
  "gear": "Multiselect",
  "en": {
   "q": "Select ALL the expressions that are equal to 24.",
   "opts": [
    "4 × 6",
    "20 + 4",
    "30 − 6",
    "12 + 2",
    "48 ÷ 2"
   ],
   "how": [
    "“Select ALL” never tells you how many answers are right. It could be 2, 3 or more.",
    "Check every choice by itself: is it equal to 24, yes or no?",
    "Click a box again to unselect it."
   ],
   "hint": "More than one choice is correct. Work out each one: 4 × 6, then 20 + 4, and so on.",
   "why": "4 × 6, 20 + 4, 30 − 6 and 48 ÷ 2 all equal 24. But 12 + 2 = 14."
  },
  "es": {
   "q": "Selecciona TODAS las expresiones que son iguales a 24.",
   "opts": [
    "4 × 6",
    "20 + 4",
    "30 − 6",
    "12 + 2",
    "48 ÷ 2"
   ],
   "how": [
    "“Selecciona TODAS” nunca dice cuántas respuestas son correctas. Pueden ser 2, 3 o más.",
    "Revisa cada opción por separado: ¿es igual a 24, sí o no?",
    "Haz clic otra vez en una casilla para quitarla."
   ],
   "hint": "Hay más de una opción correcta. Calcula cada una: 4 × 6, luego 20 + 4, y así sucesivamente.",
   "why": "4 × 6, 20 + 4, 30 − 6 y 48 ÷ 2 son iguales a 24. Pero 12 + 2 = 14."
  },
  "answer": [
   0,
   1,
   2,
   4
  ]
 },
 {
  "n": 2,
  "type": "inline",
  "gear": "Inline choice",
  "en": {
   "q": "Choose from each drop-down menu to complete the sentence.",
   "parts": [
    "In 4,582, the digit 5 is in the ",
    {
     "opts": [
      "hundreds",
      "tens",
      "thousands"
     ]
    },
    " place, so its value is ",
    {
     "opts": [
      "500",
      "50",
      "5"
     ]
    },
    "."
   ],
   "how": [
    "Click each “Choose…” box to open its menu, then click one answer.",
    "Fill every box. A blank box counts as wrong.",
    "Read the whole sentence again with your choices in it. Does it make sense?"
   ],
   "hint": "Name the places from the right: ones, tens, hundreds, thousands.",
   "why": "In 4,582 the 5 is in the hundreds place, so it is worth 5 hundreds, or 500."
  },
  "es": {
   "q": "Elige de cada menú desplegable para completar la oración.",
   "parts": [
    "En 4,582, el dígito 5 está en el lugar de las ",
    {
     "opts": [
      "centenas",
      "decenas",
      "unidades de millar"
     ]
    },
    ", así que su valor es ",
    {
     "opts": [
      "500",
      "50",
      "5"
     ]
    },
    "."
   ],
   "how": [
    "Haz clic en cada caja “Elige…” para abrir su menú y luego haz clic en una respuesta.",
    "Llena cada caja. Una caja vacía cuenta como incorrecta.",
    "Vuelve a leer toda la oración con tus respuestas. ¿Tiene sentido?"
   ],
   "hint": "Nombra los lugares desde la derecha: unidades, decenas, centenas, unidades de millar.",
   "why": "En 4,582 el 5 está en el lugar de las centenas, así que vale 5 centenas, o 500."
  },
  "byIndex": true,
  "answer": [
   0,
   0
  ]
 },
 {
  "n": 3,
  "type": "dd_sort",
  "gear": "Drag and drop (sort)",
  "en": {
   "q": "Drag each number into the correct box.",
   "boxes": [
    "Even",
    "Odd"
   ],
   "how": [
    "Press on a tile and drag it into a box. On a tablet you can also tap the tile, then tap the box.",
    "A box can hold more than one tile.",
    "Changed your mind? Drag the tile back to the Tiles area or into the other box."
   ],
   "hint": "Look only at the ones digit. Even numbers end in 0, 2, 4, 6 or 8.",
   "why": "Even: 12, 30 and 48. Odd: 7 and 25."
  },
  "es": {
   "q": "Arrastra cada número a la caja correcta.",
   "boxes": [
    "Par",
    "Impar"
   ],
   "how": [
    "Presiona una ficha y arrástrala a una caja. En una tableta también puedes tocar la ficha y luego tocar la caja.",
    "Una caja puede tener más de una ficha.",
    "¿Cambiaste de opinión? Arrastra la ficha de regreso a Fichas o a la otra caja."
   ],
   "hint": "Fíjate solo en el dígito de las unidades. Los números pares terminan en 0, 2, 4, 6 u 8.",
   "why": "Pares: 12, 30 y 48. Impares: 7 y 25."
  },
  "tiles": [
   "7",
   "12",
   "25",
   "30",
   "48"
  ],
  "answer": [
   1,
   0,
   1,
   0,
   0
  ]
 },
 {
  "n": 4,
  "type": "dd_slots",
  "gear": "Drag and drop (fill in)",
  "en": {
   "q": "Drag a number into each box to make both equations true. Not every tile is used.",
   "how": [
    "Drag a tile into an empty box (or tap the tile, then tap the box).",
    "Some tiles are extras. That is normal on STAAR.",
    "Tap a tile in a box to send it back."
   ],
   "hint": "Think: 4 times what number is 20? 15 minus what number is 8?",
   "why": "4 × 5 = 20 and 15 − 7 = 8. The 6 and the 9 are extra tiles."
  },
  "es": {
   "q": "Arrastra un número a cada caja para que las dos ecuaciones sean verdaderas. No se usan todas las fichas.",
   "how": [
    "Arrastra una ficha a una caja vacía (o toca la ficha y luego la caja).",
    "Algunas fichas sobran. Eso es normal en STAAR.",
    "Toca una ficha en una caja para regresarla."
   ],
   "hint": "Piensa: ¿4 por qué número es 20? ¿15 menos qué número es 8?",
   "why": "4 × 5 = 20 y 15 − 7 = 8. El 6 y el 9 son fichas que sobran."
  },
  "template": [
   "4 × ",
   0,
   " = 20 &nbsp; &nbsp; and &nbsp; &nbsp; 15 − ",
   1,
   " = 8"
  ],
  "esTemplate": [
   "4 × ",
   0,
   " = 20 &nbsp; &nbsp; y &nbsp; &nbsp; 15 − ",
   1,
   " = 8"
  ],
  "tiles": [
   "5",
   "6",
   "7",
   "9"
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "n": 5,
  "type": "text",
  "gear": "Text entry",
  "en": {
   "q": "There are 3 bags. Each bag has 5 apples. How many apples are there in all?",
   "how": [
    "Click the box and type a number only.",
    "Leave off words and units like “apples” or “inches.”",
    "Type a fraction with a slash, like 3/4."
   ],
   "hint": "3 bags of 5 means 5 + 5 + 5, or 3 × 5.",
   "why": "3 × 5 = 15, so you type 15."
  },
  "es": {
   "q": "Hay 3 bolsas. Cada bolsa tiene 5 manzanas. ¿Cuántas manzanas hay en total?",
   "how": [
    "Haz clic en la caja y escribe solo un número.",
    "No escribas palabras ni unidades como “manzanas” o “pulgadas”.",
    "Escribe una fracción con una diagonal, como 3/4."
   ],
   "hint": "3 bolsas de 5 significa 5 + 5 + 5, o 3 × 5.",
   "why": "3 × 5 = 15, así que escribes 15."
  },
  "answer": 15
 },
 {
  "n": 6,
  "type": "eqn",
  "gear": "Equation editor (fraction)",
  "en": {
   "q": "A pizza is cut into 8 equal slices. Sam eats 3 slices. What fraction of the pizza did Sam eat?",
   "how": [
    "Type a fraction with a slash: 3/4 means <span class=fr><span>3</span><span>4</span></span>.",
    "Type the top number (the parts you have), a slash, then the bottom number (the parts in all).",
    "Don’t type units. Check your answer before you go on."
   ],
   "hint": "The bottom number is how many equal slices in all. The top number is how many Sam ate.",
   "why": "3 of 8 equal slices is <span class=fr><span>3</span><span>8</span></span>, so you type 3/8."
  },
  "es": {
   "q": "Una pizza está cortada en 8 rebanadas iguales. Sam se come 3 rebanadas. ¿Qué fracción de la pizza se comió Sam?",
   "how": [
    "Escribe una fracción con una diagonal: 3/4 significa <span class=fr><span>3</span><span>4</span></span>.",
    "Escribe el número de arriba (las partes que tienes), una diagonal y luego el número de abajo (las partes en total).",
    "No escribas unidades. Revisa tu respuesta antes de seguir."
   ],
   "hint": "El número de abajo es cuántas rebanadas iguales hay en total. El número de arriba es cuántas se comió Sam.",
   "why": "3 de 8 rebanadas iguales es <span class=fr><span>3</span><span>8</span></span>, así que escribes 3/8."
  },
  "answer": {
   "num": 0.375,
   "frac": "3/8"
  }
 },
 {
  "n": 7,
  "type": "multipart",
  "gear": "Multipart",
  "en": {
   "q": "A box of crayons has 6 rows with 4 crayons in each row.",
   "a": "Part A: Which expression gives the number of crayons in one box?",
   "b": "Part B: How many crayons are in 2 boxes?",
   "opts": [
    "6 × 4",
    "6 + 4",
    "6 − 4",
    "6 ÷ 4"
   ],
   "how": [
    "A multipart item has a Part A and a Part B. Answer both.",
    "Part B usually uses your answer to Part A.",
    "On STAAR, a right Part A can earn a point even if Part B is wrong."
   ],
   "hint": "Equal rows mean multiplication. Then think about 2 boxes.",
   "why": "Part A: 6 × 4 = 24 crayons in one box. Part B: 2 × 24 = 48."
  },
  "es": {
   "q": "Una caja de crayones tiene 6 filas con 4 crayones en cada fila.",
   "a": "Parte A: ¿Qué expresión da el número de crayones en una caja?",
   "b": "Parte B: ¿Cuántos crayones hay en 2 cajas?",
   "opts": [
    "6 × 4",
    "6 + 4",
    "6 − 4",
    "6 ÷ 4"
   ],
   "how": [
    "Una pregunta de varias partes tiene una Parte A y una Parte B. Contesta las dos.",
    "La Parte B casi siempre usa tu respuesta de la Parte A.",
    "En STAAR, una Parte A correcta puede ganar un punto aunque la Parte B esté mal."
   ],
   "hint": "Filas iguales significan multiplicación. Luego piensa en 2 cajas.",
   "why": "Parte A: 6 × 4 = 24 crayones en una caja. Parte B: 2 × 24 = 48."
  },
  "opts": [
   "6 × 4",
   "6 + 4",
   "6 − 4",
   "6 ÷ 4"
  ],
  "answer": {
   "a": 0,
   "b": 48
  }
 },
 {
  "n": 8,
  "type": "hotspot",
  "gear": "Hot spot (figures)",
  "en": {
   "q": "Select ALL the figures that have exactly 4 sides.",
   "how": [
    "Click a figure to select it. It turns orange.",
    "“Select ALL” can mean more than one figure. Check every figure.",
    "Click a figure again to unselect it."
   ],
   "hint": "Count the sides of each figure. Triangles have 3.",
   "why": "The square, trapezoid, kite and rectangle (Figures 2, 3, 4 and 6) each have 4 sides."
  },
  "es": {
   "q": "Selecciona TODAS las figuras que tienen exactamente 4 lados.",
   "how": [
    "Haz clic en una figura para seleccionarla. Se pone anaranjada.",
    "“Selecciona TODAS” puede significar más de una figura. Revisa cada figura.",
    "Haz clic otra vez en una figura para quitarla."
   ],
   "hint": "Cuenta los lados de cada figura. Los triángulos tienen 3.",
   "why": "El cuadrado, el trapecio, el papalote y el rectángulo (Figuras 2, 3, 4 y 6) tienen 4 lados cada uno."
  },
  "regions": [
   "Figure 1",
   "Figure 2",
   "Figure 3",
   "Figure 4",
   "Figure 5",
   "Figure 6"
  ],
  "regions_es": [
   "Figura 1",
   "Figura 2",
   "Figura 3",
   "Figura 4",
   "Figura 5",
   "Figura 6"
  ],
  "multi": true,
  "hsfig": "<svg width=\"670\" height=\"100\" viewBox=\"0 0 670 100\" font-family=\"Lexend\" font-size=\"11\"><g data-r=\"0\"><polygon points=\"10,82 90,82 40,26\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"50\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figure 1</text><rect class=\"hit\" x=\"2\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g><g data-r=\"1\"><polygon points=\"120,22 180,22 180,82 120,82\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"160\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figure 2</text><rect class=\"hit\" x=\"112\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g><g data-r=\"2\"><polygon points=\"248,32 294,32 314,80 230,80\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"270\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figure 3</text><rect class=\"hit\" x=\"222\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g><g data-r=\"3\"><polygon points=\"376,22 402,44 376,90 350,44\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"380\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figure 4</text><rect class=\"hit\" x=\"332\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g><g data-r=\"4\"><polygon points=\"450,82 530,82 480,26\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"490\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figure 5</text><rect class=\"hit\" x=\"442\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g><g data-r=\"5\"><polygon points=\"560,34 644,34 644,78 560,78\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"600\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figure 6</text><rect class=\"hit\" x=\"552\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g></svg>",
  "hsfig_es": "<svg width=\"670\" height=\"100\" viewBox=\"0 0 670 100\" font-family=\"Lexend\" font-size=\"11\"><g data-r=\"0\"><polygon points=\"10,82 90,82 40,26\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"50\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figura 1</text><rect class=\"hit\" x=\"2\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g><g data-r=\"1\"><polygon points=\"120,22 180,22 180,82 120,82\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"160\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figura 2</text><rect class=\"hit\" x=\"112\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g><g data-r=\"2\"><polygon points=\"248,32 294,32 314,80 230,80\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"270\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figura 3</text><rect class=\"hit\" x=\"222\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g><g data-r=\"3\"><polygon points=\"376,22 402,44 376,90 350,44\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"380\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figura 4</text><rect class=\"hit\" x=\"332\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g><g data-r=\"4\"><polygon points=\"450,82 530,82 480,26\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"490\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figura 5</text><rect class=\"hit\" x=\"442\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g><g data-r=\"5\"><polygon points=\"560,34 644,34 644,78 560,78\" fill=\"#e8f0e6\" stroke=\"#1c2541\" stroke-width=\"2\"/><text x=\"600\" y=\"12\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2f4fa2\">Figura 6</text><rect class=\"hit\" x=\"552\" y=\"0\" width=\"104\" height=\"96\" rx=\"6\" fill=\"rgba(0,0,0,0)\" stroke=\"transparent\"/></g></svg>",
  "hsnote": [
   "Click each figure you choose. Click a figure again to clear it.",
   "Haz clic en cada figura que elijas. Haz clic otra vez en una figura para quitarla."
  ],
  "answer": [
   1,
   2,
   3,
   5
  ]
 },
 {
  "n": 9,
  "type": "bargraph",
  "gear": "Graphing (bar graph)",
  "en": {
   "q": "Finish the bar graph. Make the bars show Dogs 6, Cats 4 and Fish 2.",
   "how": [
    "Look at the scale first. Here each line counts by 2.",
    "Click or drag inside a column to set the top of its bar.",
    "Check each bar with the numbers before you go on."
   ],
   "hint": "The line for 4 is two lines up from 0. The line for 6 is three lines up.",
   "why": "Dogs stop at 6, Cats at 4 and Fish at 2. The scale counts 0, 2, 4, 6, 8."
  },
  "es": {
   "q": "Termina la gráfica de barras. Haz que las barras muestren Perros 6, Gatos 4 y Peces 2.",
   "how": [
    "Primero mira la escala. Aquí cada línea cuenta de 2 en 2.",
    "Haz clic o arrastra dentro de una columna para poner la parte de arriba de su barra.",
    "Revisa cada barra con los números antes de seguir."
   ],
   "hint": "La línea del 4 está dos líneas arriba del 0. La línea del 6 está tres líneas arriba.",
   "why": "Perros llega a 6, Gatos a 4 y Peces a 2. La escala cuenta 0, 2, 4, 6, 8."
  },
  "cats": [
   "Dogs",
   "Cats",
   "Fish"
  ],
  "cats_es": [
   "Perros",
   "Gatos",
   "Peces"
  ],
  "top": 8,
  "step": 2,
  "title": "Our Pets",
  "title_es": "Nuestras mascotas",
  "xl": "Pet",
  "yl": "Number of students",
  "xl_es": "Mascota",
  "yl_es": "Número de estudiantes",
  "answer": [
   6,
   4,
   2
  ]
 },
 {
  "n": 10,
  "type": "fracmodel",
  "gear": "Fraction model",
  "en": {
   "q": "Shade the bar to show <span class=fr><span>3</span><span>4</span></span>.",
   "how": [
    "The bar is split into equal parts. Click a part to shade it.",
    "Click a shaded part again to clear it.",
    "Count the shaded parts before you check: the denominator tells how many parts in all."
   ],
   "hint": "The bar has 4 equal parts. <span class=fr><span>3</span><span>4</span></span> means 3 of them.",
   "why": "Shade any 3 of the 4 parts. <span class=fr><span>3</span><span>4</span></span> means 3 out of 4 equal parts."
  },
  "es": {
   "q": "Sombrea la barra para mostrar <span class=fr><span>3</span><span>4</span></span>.",
   "how": [
    "La barra está dividida en partes iguales. Haz clic en una parte para sombrearla.",
    "Haz clic otra vez en una parte sombreada para quitar el sombreado.",
    "Cuenta las partes sombreadas antes de revisar: el denominador dice cuántas partes hay en total."
   ],
   "hint": "La barra tiene 4 partes iguales. <span class=fr><span>3</span><span>4</span></span> significa 3 de ellas.",
   "why": "Sombrea cualquier 3 de las 4 partes. <span class=fr><span>3</span><span>4</span></span> significa 3 de 4 partes iguales."
  },
  "parts": 4,
  "answer": {
   "shaded": 3
  }
 }
];
