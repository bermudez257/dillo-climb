/* Dillo Climb · Grade 5 · Trail Training (10 Grade 5 gears, built by grade5/docs/_build/mktt.py) (Day 1 warm-up before Base camp).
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
    "To plot the point (3, 5), start at the origin, move ",
    {
     "opts": [
      "3 units right",
      "3 units up",
      "5 units right"
     ]
    },
    ", then move ",
    {
     "opts": [
      "5 units up",
      "5 units right",
      "3 units up"
     ]
    },
    "."
   ],
   "how": [
    "Click each “Choose…” box to open its menu, then click one answer.",
    "Fill every box. A blank box counts as wrong.",
    "Read the whole sentence again with your choices in it. Does it make sense?"
   ],
   "hint": "In (x, y), the first number tells you how far right. The second number tells you how far up.",
   "why": "(3, 5): x = 3 means 3 units right, and y = 5 means 5 units up."
  },
  "es": {
   "q": "Elige de cada menú desplegable para completar la oración.",
   "parts": [
    "Para marcar el punto (3, 5), empieza en el origen, muévete ",
    {
     "opts": [
      "3 unidades a la derecha",
      "3 unidades hacia arriba",
      "5 unidades a la derecha"
     ]
    },
    " y luego muévete ",
    {
     "opts": [
      "5 unidades hacia arriba",
      "5 unidades a la derecha",
      "3 unidades hacia arriba"
     ]
    },
    "."
   ],
   "how": [
    "Haz clic en cada caja “Elige…” para abrir su menú y luego haz clic en una respuesta.",
    "Llena cada caja. Una caja vacía cuenta como incorrecta.",
    "Vuelve a leer toda la oración con tus respuestas. ¿Tiene sentido?"
   ],
   "hint": "En (x, y), el primer número dice cuánto a la derecha. El segundo número dice cuánto hacia arriba.",
   "why": "(3, 5): x = 3 significa 3 unidades a la derecha, y y = 5 significa 5 unidades hacia arriba."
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
    "Prime",
    "Composite"
   ],
   "how": [
    "Press on a tile and drag it into a box. On a tablet you can also tap the tile, then tap the box.",
    "A box can hold more than one tile.",
    "Changed your mind? Drag the tile back to the Tiles area or into the other box."
   ],
   "hint": "A prime number has exactly two factors: 1 and itself. A composite number has more.",
   "why": "Prime: 2, 7 and 11. Composite: 9 (3 × 3) and 15 (3 × 5)."
  },
  "es": {
   "q": "Arrastra cada número a la caja correcta.",
   "boxes": [
    "Primo",
    "Compuesto"
   ],
   "how": [
    "Presiona una ficha y arrástrala a una caja. En una tableta también puedes tocar la ficha y luego tocar la caja.",
    "Una caja puede tener más de una ficha.",
    "¿Cambiaste de opinión? Arrastra la ficha de regreso a Fichas o a la otra caja."
   ],
   "hint": "Un número primo tiene exactamente dos factores: 1 y él mismo. Un número compuesto tiene más.",
   "why": "Primos: 2, 7 y 11. Compuestos: 9 (3 × 3) y 15 (3 × 5)."
  },
  "tiles": [
   "7",
   "9",
   "11",
   "15",
   "2"
  ],
  "answer": [
   0,
   1,
   0,
   1,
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
   "q": "A pencil costs $0.25. How much do 3 pencils cost, in dollars?",
   "how": [
    "Click the box and type a number only. Leave off units like $ or inches.",
    "Type a decimal with the period key, like 0.75.",
    "Type a fraction with a slash, like 3/4."
   ],
   "hint": "Add $0.25 three times, or think of 3 quarters.",
   "why": "3 × 0.25 = 0.75, so you type 0.75."
  },
  "es": {
   "q": "Un lápiz cuesta $0.25. ¿Cuánto cuestan 3 lápices, en dólares?",
   "how": [
    "Haz clic en la caja y escribe solo un número. No escribas unidades como $ o pulgadas.",
    "Escribe un decimal con la tecla del punto, como 0.75.",
    "Escribe una fracción con una diagonal, como 3/4."
   ],
   "hint": "Suma $0.25 tres veces, o piensa en 3 monedas de 25 centavos.",
   "why": "3 × 0.25 = 0.75, así que escribes 0.75."
  },
  "answer": 0.75
 },
 {
  "n": 6,
  "type": "eqn",
  "gear": "Equation editor (fraction)",
  "en": {
   "q": "What is <span class=fr><span>1</span><span>4</span></span> + <span class=fr><span>2</span><span>4</span></span>? Type your answer as a fraction.",
   "how": [
    "Type a fraction with a slash: 3/4 means <span class=fr><span>3</span><span>4</span></span>.",
    "For a mixed number, type the whole number, a space, then the fraction: 2 1/3 means 2<span class=fr><span>1</span><span>3</span></span>.",
    "Don’t type units. Check your answer before you go on."
   ],
   "hint": "The denominators are the same, so add the numerators: 1 + 2.",
   "why": "<span class=fr><span>1</span><span>4</span></span> + <span class=fr><span>2</span><span>4</span></span> = <span class=fr><span>3</span><span>4</span></span>, so you type 3/4."
  },
  "es": {
   "q": "¿Cuánto es <span class=fr><span>1</span><span>4</span></span> + <span class=fr><span>2</span><span>4</span></span>? Escribe tu respuesta como fracción.",
   "how": [
    "Escribe una fracción con una diagonal: 3/4 significa <span class=fr><span>3</span><span>4</span></span>.",
    "Para un número mixto, escribe el número entero, un espacio y luego la fracción: 2 1/3 significa 2<span class=fr><span>1</span><span>3</span></span>.",
    "No escribas unidades. Revisa tu respuesta antes de seguir."
   ],
   "hint": "Los denominadores son iguales, así que suma los numeradores: 1 + 2.",
   "why": "<span class=fr><span>1</span><span>4</span></span> + <span class=fr><span>2</span><span>4</span></span> = <span class=fr><span>3</span><span>4</span></span>, así que escribes 3/4."
  },
  "answer": {
   "num": 0.75,
   "frac": "3/4"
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
  "type": "graph_pts",
  "gear": "Graphing (points)",
  "en": {
   "q": "Plot the points (2, 3) and (5, 1).",
   "how": [
    "Start at the origin (0, 0), in the bottom left corner.",
    "Move right for the first number (x).",
    "Then move up for the second number (y), and click where the grid lines cross."
   ],
   "hint": "For (5, 1), move 5 right, then only 1 up.",
   "why": "(2, 3) is 2 right and 3 up. (5, 1) is 5 right and 1 up. Order matters: (1, 5) is a different point."
  },
  "es": {
   "q": "Marca los puntos (2, 3) y (5, 1).",
   "how": [
    "Empieza en el origen (0, 0), en la esquina de abajo a la izquierda.",
    "Muévete a la derecha según el primer número (x).",
    "Luego muévete hacia arriba según el segundo número (y) y haz clic donde se cruzan las líneas."
   ],
   "hint": "Para (5, 1), muévete 5 a la derecha y luego solo 1 hacia arriba.",
   "why": "(2, 3) está 2 a la derecha y 3 hacia arriba. (5, 1) está 5 a la derecha y 1 hacia arriba. El orden importa: (1, 5) es otro punto."
  },
  "answer": [
   [
    2,
    3
   ],
   [
    5,
    1
   ]
  ],
  "r": 6,
  "q1": true,
  "nopoly": true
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
