/* Dillo Climb · Algebra I · Ridge check 1 (Day 7) · 10 items, 9 TEI types, no plain multiple choice.
   Items 2k-1 and 2k belong to Trail marker k (TM1-TM5). Each item matches Base Camp item n in TEKS, question type
   and number of steps, with new numbers and contexts, so the per-marker score compares fairly with the base score.
   Original items (c) Dillo Climb. */
var FR = function (a, b) { return '<span class=fr><span>' + a + '</span><span>' + b + '</span></span>'; };
var SFR = function (a, b) { return '<sup class=sf>' + FR(a, b) + '</sup>'; };
var BC_ITEMS = [
 { n:1, tm:1, teks:"A.11B", type:"dd_sort",
   en:{ q:"Drag each expression into the correct box.", boxes:["Equivalent to 2x<sup>3</sup>","Not equivalent to 2x<sup>3</sup>"] },
   es:{ q:"Arrastra cada expresión a la caja correcta.", boxes:["Equivalente a 2x<sup>3</sup>","No equivalente a 2x<sup>3</sup>"] },
   tiles:["(8x<sup>9</sup>)" + SFR(1,3), "(16x<sup>10</sup>)" + SFR(1,2) + " · x<sup>−2</sup>", "(4x<sup>8</sup>)" + SFR(1,2) + " · x<sup>−1</sup>", "2x<sup>6</sup> · x<sup>−2</sup>", "2x<sup>5</sup> · x<sup>−2</sup>"],
   answer:[0,1,0,1,0] },
 { n:2, tm:1, teks:"A.10B", type:"inline",
   en:{ q:"Choose from each drop-down menu to complete the product." }, es:{ q:"Elige de cada menú desplegable para completar el producto." },
   parts:["(4x + 1)(x − 3) = ",{opts:["1","3","4"]},"x<sup>2</sup> + ",{opts:["−13","−11","11","13"]},"x + ",{opts:["−3","−2","3"]}],
   answer:["4","−11","−3"] },
 { n:3, tm:2, teks:"A.10E", type:"multi",
   en:{ q:"Select ALL the factors of 2x<sup>2</sup> + 5x − 12." }, es:{ q:"Selecciona TODOS los factores de 2x<sup>2</sup> + 5x − 12." },
   opts:["(x − 4)","(2x − 3)","(2x + 3)","(x + 4)","(2x + 4)"], answer:[1,3] },
 { n:4, tm:2, teks:"A.12E", type:"multipart",
   en:{ q:"The perimeter of an isosceles triangle is P = 2a + b, where a is the length of each of the two equal sides and b is the length of the base.", a:"Part A: Which equation is solved for a?", b:"Part B: An isosceles triangle has a perimeter of 50 centimeters and a base of 14 centimeters. What is the length of each equal side, in centimeters?" },
   es:{ q:"El perímetro de un triángulo isósceles es P = 2a + b, donde a es la longitud de cada uno de los dos lados iguales y b es la longitud de la base.", a:"Parte A: ¿Cuál ecuación está despejada para a?", b:"Parte B: Un triángulo isósceles tiene un perímetro de 50 centímetros y una base de 14 centímetros. ¿Cuál es la longitud de cada lado igual, en centímetros?" },
   opts:["a = 2P − b","a = " + FR("P − b","2"),"a = P − " + FR("b","2"),"a = " + FR("P − 2","b")], answer:{a:1,b:18} },
 { n:5, tm:3, teks:"A.3B", type:"text",
   en:{ q:"The table shows the amount of money in a savings account. What is the rate of change in dollars per week?", h:["Weeks","Savings ($)"] },
   es:{ q:"La tabla muestra la cantidad de dinero en una cuenta de ahorros. ¿Cuál es la razón de cambio en dólares por semana?", h:["Semanas","Ahorros ($)"] },
   table:[[1,4,7,10],[38,62,86,110]], answer:8 },
 { n:6, tm:3, teks:"A.12B", type:"grid",
   en:{ q:"h(x) = 2x<sup>2</sup> + 3x − 4. Select the value of each expression. Choose one value in each row." },
   es:{ q:"h(x) = 2x<sup>2</sup> + 3x − 4. Selecciona el valor de cada expresión. Elige un valor en cada fila." },
   rows:["h(−2)","h(0)","h(1)"], cols:["−4","−2","1","10"], answer:[1,0,2] },
 { n:7, tm:4, teks:"A.3C", type:"graph_line",
   en:{ q:"Use the graphing tool to graph y = −" + FR(5,2) + "x + 5. Plot two points on the line, such as the y-intercept and the x-intercept. The tool draws the line through them." },
   es:{ q:"Usa la herramienta de gráficas para graficar y = −" + FR(5,2) + "x + 5. Marca dos puntos de la recta, como la intersección con el eje y y la intersección con el eje x. La herramienta traza la recta." },
   line:{m:-5/2,b:5} },
 { n:8, tm:4, teks:"A.3D", type:"graph_ineq",
   en:{ q:"Use the graphing tool to graph the solution set of y &gt; −3x + 2. Choose a solid or dashed line, plot two points on the boundary line, then click the side to shade." },
   es:{ q:"Usa la herramienta de gráficas para graficar el conjunto solución de y &gt; −3x + 2. Elige una línea continua o punteada, marca dos puntos de la recta frontera y luego haz clic en el lado que se sombrea." },
   line:{m:-3,b:2}, dashed:true, below:false },
 { n:9, tm:5, teks:"A.2C", type:"dd_slots",
   en:{ q:"A music app charges a one-time $30 setup fee plus $12 per month. Let c be the total cost after m months. Drag a number into each box to complete the equation. Not every tile is used.", template:["c = ",0,"m + ",1] },
   es:{ q:"Una aplicación de música cobra una cuota única de $30 por activación más $12 por mes. Sea c el costo total después de m meses. Arrastra un número a cada caja para completar la ecuación. No se usan todas las fichas.", template:["c = ",0,"m + ",1] },
   template:["c = ",0,"m + ",1], tiles:["12","18","30","42"], answer:[0,2] },
 { n:10, tm:5, teks:"A.2A", type:"multi",
   en:{ q:"A parking garage has 80 spaces. The function p(x) = 80 − x gives the number of open spaces after x cars park. Select ALL the values that are in the reasonable domain." },
   es:{ q:"Un estacionamiento tiene 80 lugares. La función p(x) = 80 − x da el número de lugares libres después de que se estacionan x carros. Selecciona TODOS los valores que están en el dominio razonable." },
   opts:["−8","0","35","52.5","80","96"], answer:[1,2,4] }
];
