/* Dillo Climb · Algebra I · Summit Seekers extension, Day 4 (Bundle 3 / Day 4 Trail marker) · 5 items, 5 TEI types.
   Original items (c) Dillo Climb. EXT_CFG drives app.js; copy this file's shape for later days. */
var EXT_CFG = { marker:"TM3", day:4, pass:4,
  en:"Functions, slope and rate of change: compare rates in a table, an equation and a story, then write the story.",
  es:"Funciones, pendiente y razón de cambio: compara razones en una tabla, una ecuación y una historia, y luego escribe la historia." };
var BC_ITEMS = [
 { n:1, tm:3, teks:"A.3B", type:"grid",
   en:{ q:"Three climbers go up the same mountain. Find each climber's rate of change, in meters per hour. Choose one answer in each row.",
        rows:["Ava (table): hours 1, 3, 5 → elevation 250, 550, 850 meters","Ben (equation): e = 175t + 100, where t is hours","Cam (story): starts at 400 meters and climbs 120 meters each hour"] },
   es:{ q:"Tres escaladores suben la misma montaña. Encuentra la razón de cambio de cada uno, en metros por hora. Elige una respuesta en cada fila.",
        rows:["Ava (tabla): horas 1, 3, 5 → altitud 250, 550, 850 metros","Ben (ecuación): e = 175t + 100, donde t son las horas","Cam (historia): empieza a 400 metros y sube 120 metros cada hora"] },
   rows:["Ava","Ben","Cam"], cols:["120","150","175","250"], answer:[1,2,0] },
 { n:2, tm:3, teks:"A.3B", type:"dd_slots",
   en:{ q:"Write the story. A hiker's elevation is 1,640 meters after 2 hours and 2,000 meters after 5 hours. The elevation changes at a constant rate. Drag a tile into each box. Not every tile is used.", template:["The hiker started at ",0," meters and climbed ",1," meters each hour."] },
   es:{ q:"Escribe la historia. La altitud de una excursionista es 1,640 metros después de 2 horas y 2,000 metros después de 5 horas. La altitud cambia a una razón constante. Arrastra una ficha a cada caja. No se usan todas las fichas.", template:["La excursionista empezó a ",0," metros y subió ",1," metros cada hora."] },
   tiles:["120","360","1,400","1,640","2,000"], answer:[2,0] },
 { n:3, tm:3, teks:"A.3A", type:"text",
   en:{ q:"What is the slope of the line 4x − 6y = 18? Type your answer as a fraction, like 3/4." },
   es:{ q:"¿Cuál es la pendiente de la recta 4x − 6y = 18? Escribe tu respuesta como fracción, por ejemplo 3/4." },
   answer:2/3 },
 { n:4, tm:3, teks:"A.3A", type:"multi",
   en:{ q:"The line through (−2, 1) and (2, 9) has a slope of 2. Select ALL the choices that are steeper: their rate of change is greater than 2.",
        opts:["y = 3x − 5","x: 0, 2, 4 → y: 1, 4, 7","2x + y = 10","A pump fills 5 gallons every 2 minutes.","y − 1 = <span class=fr><span>9</span><span>4</span></span>(x + 3)","The line through (1, 4) and (3, 8)"] },
   es:{ q:"La recta que pasa por (−2, 1) y (2, 9) tiene pendiente 2. Selecciona TODAS las opciones que son más inclinadas: su razón de cambio es mayor que 2.",
        opts:["y = 3x − 5","x: 0, 2, 4 → y: 1, 4, 7","2x + y = 10","Una bomba llena 5 galones cada 2 minutos.","y − 1 = <span class=fr><span>9</span><span>4</span></span>(x + 3)","La recta que pasa por (1, 4) y (3, 8)"] },
   answer:[0,3,4] },
 { n:5, tm:3, teks:"A.12B", type:"inline",
   en:{ q:"f(x) = 3x − 4. Choose from each drop-down menu.", parts:["If f(k) = 11, then k = ",{opts:["5","29","11"]},". The value of f(2) + f(−1) is ",{opts:["−5","2","−1"]},"."] },
   es:{ q:"f(x) = 3x − 4. Elige de cada menú desplegable.", parts:["Si f(k) = 11, entonces k = ",{opts:["5","29","11"]},". El valor de f(2) + f(−1) es ",{opts:["−5","2","−1"]},"."] },
   answer:[0,0], byIndex:true }
];
