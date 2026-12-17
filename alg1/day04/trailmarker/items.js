/* Dillo Climb · Algebra I · Trail marker 3 (Day 4) · 4 items, 4 TEI types.
   Bundle 3: A.3B (readiness), A.3A, A.12A, A.12B. Original items (c) Dillo Climb. */
var BC_ITEMS = [
 { n:1, tm:3, teks:"A.3B", type:"text",
   graph:{ fn:"18-2*x", dom:[0,9], xmin:-1, xmax:10, ymin:-3, ymax:21, xstep:1, ystep:2, pts:[[0,18],[3,12],[6,6],[9,0]],
     xl:"Time (hours)", xles:"Tiempo (horas)", yl:"Height (cm)", yles:"Altura (cm)",
     label:"Height of a candle as it burns", labeles:"Altura de una vela mientras se quema" },
   en:{ q:"The graph shows the height of a candle as it burns. What is the rate of change of the candle's height, in centimeters per hour?" },
   es:{ q:"La gráfica muestra la altura de una vela mientras se quema. ¿Cuál es la razón de cambio de la altura de la vela, en centímetros por hora?" },
   answer:-2 },
 { n:2, tm:3, teks:"A.3B", type:"inline",
   en:{ q:"A plumber charges C = 65h + 40 dollars for h hours of work. Choose from each drop-down menu to complete the sentence.",
        parts:["The rate of change is ",{opts:["40","65","105"]}," dollars ",{opts:["per hour","per job","per dollar"]},"."] },
   es:{ q:"Un plomero cobra C = 65h + 40 dólares por h horas de trabajo. Elige de cada menú desplegable para completar la oración.",
        parts:["La razón de cambio es ",{opts:["40","65","105"]}," dólares ",{opts:["por hora","por trabajo","por dólar"]},"."] },
   answer:[1,0], byIndex:true },
 { n:3, tm:3, teks:"A.12B", type:"grid",
   en:{ q:"f(x) = −2x + 7. Choose the value for each row. Choose one answer in each row." },
   es:{ q:"f(x) = −2x + 7. Elige el valor de cada fila. Elige una respuesta en cada fila." },
   rows:["f(−3)","f(0)","f(4)","x when f(x) = 1"], cols:["−1","3","7","13"], answer:[3,2,0,1] },
 { n:4, tm:3, teks:"A.12A", type:"multi",
   en:{ q:"Select ALL the relations that are functions.",
        opts:["{(1, 4), (2, 4), (3, 4)}","{(2, 1), (2, 5), (3, 7)}","y = 3x − 8","x = 6","Each student → that student's ID number"] },
   es:{ q:"Selecciona TODAS las relaciones que son funciones.",
        opts:["{(1, 4), (2, 4), (3, 4)}","{(2, 1), (2, 5), (3, 7)}","y = 3x − 8","x = 6","Cada estudiante → su número de estudiante"] },
   answer:[0,2,4] }
];
