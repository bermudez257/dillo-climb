/* Dillo Climb · Algebra I · Trail marker 7 (Day 9) · 4 items, 4 TEI types.
   Bundle 7: A.2I and A.5C (readiness), A.3F, A.3G. Original items (c) Dillo Climb. */
var BC_ITEMS = [
 { n:1, tm:7, teks:"A.2I", type:"dd_slots",
   en:{ q:"A theater sold 200 tickets. Adult tickets cost $12 and child tickets cost $7. The theater collected $1,900. Let a be the number of adult tickets and c the number of child tickets. Drag an expression into each box to complete the system. Not every tile is used.", template:[0," = 200","<br>",1," = 1,900"] },
   es:{ q:"Un teatro vendió 200 boletos. Los boletos de adulto cuestan $12 y los de niño $7. El teatro recaudó $1,900. Sea a el número de boletos de adulto y c el de niño. Arrastra una expresión a cada caja para completar el sistema. No se usan todas las fichas.", template:[0," = 200","<br>",1," = 1,900"] },
   tiles:["a + c","12a + 7c","7a + 12c","12a + c","a + 7c"], answer:[0,1] },
 { n:2, tm:7, teks:"A.5C", type:"multipart",
   en:{ q:"Taxi A charges $5 plus $2 per mile. Taxi B charges $11 plus $1.50 per mile. Let m be the number of miles.",
        a:"Part A: Which equation can be used to find when the taxis cost the same?", b:"Part B: For how many miles do the taxis cost the same? Type the number only." },
   es:{ q:"El taxi A cobra $5 más $2 por milla. El taxi B cobra $11 más $1.50 por milla. Sea m el número de millas.",
        a:"Parte A: ¿Qué ecuación sirve para saber cuándo los taxis cuestan lo mismo?", b:"Parte B: ¿Con cuántas millas cuestan lo mismo los taxis? Escribe solo el número." },
   opts:["5 + 2m = 11 + 1.5m","5m + 2 = 11m + 1.5","5 + 1.5m = 11 + 2m","2m + 1.5m = 5 + 11"], answer:{a:0,b:12} },
 { n:3, tm:7, teks:"A.3G", type:"inline",
   graph:{ xmin:-1, xmax:7, ymin:-1, ymax:9, xstep:1, ystep:1, lines:[{fn:"1.5*x+2"},{fn:"-x+8", color:"#c2410c"}],
           label:"Blue line: y = 1.5x + 2 · Orange line: y = −x + 8", labeles:"Recta azul: y = 1.5x + 2 · Recta anaranjada: y = −x + 8" },
   en:{ q:"The graph shows the system y = 1.5x + 2 and y = −x + 8. Use the graph to estimate the solution. Choose from each drop-down menu.",
        parts:["The x-value of the solution is between ",{opts:["1 and 2","2 and 3","3 and 4"]},", and the y-value is between ",{opts:["4 and 5","5 and 6","6 and 7"]},"."] },
   es:{ q:"La gráfica muestra el sistema y = 1.5x + 2 y y = −x + 8. Usa la gráfica para estimar la solución. Elige de cada menú desplegable.",
        parts:["El valor de x de la solución está entre ",{opts:["1 y 2","2 y 3","3 y 4"]},", y el valor de y está entre ",{opts:["4 y 5","5 y 6","6 y 7"]},"."] },
   answer:[1,1], byIndex:true },
 { n:4, tm:7, teks:"A.3F", type:"grid",
   en:{ q:"How many solutions does each system have? Choose one answer in each row.", cols:["One solution","No solution","Infinitely many"] },
   es:{ q:"¿Cuántas soluciones tiene cada sistema? Elige una respuesta en cada fila.", cols:["Una solución","Sin solución","Infinitas"] },
   rows:["y = 3x − 2 and y = 3x + 5","y = −x + 4 and y = x","x + y = 6 and 2x + 2y = 12"], cols:["One solution","No solution","Infinitely many"], answer:[1,0,2] }
];
