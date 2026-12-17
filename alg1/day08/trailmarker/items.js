/* Dillo Climb · Algebra I · Trail marker 6 (Day 8) · 4 items, 4 TEI types.
   Bundle 6: A.5A (readiness), A.5B, A.2H. Original items (c) Dillo Climb. */
var BC_ITEMS = [
 { n:1, tm:6, teks:"A.5A", type:"text",
   en:{ q:"Solve for x.<br><b>2(3x − 5) + 4 = 4x + 10</b><br>Type the number only." },
   es:{ q:"Resuelve para x.<br><b>2(3x − 5) + 4 = 4x + 10</b><br>Escribe solo el número." },
   answer:8 },
 { n:2, tm:6, teks:"A.5B", type:"numline",
   en:{ q:"Graph the solution to <b>7 − 2x &lt; 13</b> on the number line. Choose an open or closed point, place it, then choose the direction of the ray." },
   es:{ q:"Grafica la solución de <b>7 − 2x &lt; 13</b> en la recta numérica. Elige un punto abierto o cerrado, colócalo y luego elige la dirección del rayo." },
   answer:{x:-3, closed:false, dir:"right"} },
 { n:3, tm:6, teks:"A.5A", type:"grid",
   en:{ q:"How many solutions does each equation have? Choose one answer in each row.", cols:["One solution","No solution","Infinitely many"] },
   es:{ q:"¿Cuántas soluciones tiene cada ecuación? Elige una respuesta en cada fila.", cols:["Una solución","Sin solución","Infinitas"] },
   rows:["5x − 3 = 5x + 3","3(x − 2) = 3x − 6","4x + 1 = 2x + 9","2(x + 4) = 2x + 4"], cols:["One solution","No solution","Infinitely many"], answer:[1,2,0,1] },
 { n:4, tm:6, teks:"A.2H", type:"inline",
   en:{ q:"A food truck sells tacos for $3 each and burritos for $8 each. It must earn at least $240 today. Let t be the number of tacos and b the number of burritos. Choose from each drop-down menu to write an inequality.",
        parts:["",{opts:["3t + 8b","8t + 3b","t + b"]}," ",{opts:["≥","≤","&gt;"]}," 240"] },
   es:{ q:"Un camión de comida vende tacos a $3 cada uno y burritos a $8 cada uno. Debe ganar por lo menos $240 hoy. Sea t el número de tacos y b el de burritos. Elige de cada menú desplegable para escribir una desigualdad.",
        parts:["",{opts:["3t + 8b","8t + 3b","t + b"]}," ",{opts:["≥","≤","&gt;"]}," 240"] },
   answer:[0,0], byIndex:true }
];
