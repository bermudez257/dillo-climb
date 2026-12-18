/* Dillo Climb · Algebra I · Summit Seekers extension, Day 8 (Bundle 6 / Day 8 Trail marker) · 5 items, 5 TEI types.
   Theme: build and solve equations and inequalities: one, no or infinitely many solutions. Original items (c) Dillo Climb. */
var FR = function (a, b) { return '<span class=fr><span>' + a + '</span><span>' + b + '</span></span>'; };
var EXT_CFG = { marker:"TM6", day:8, pass:4,
  en:"Solving linear equations and inequalities: build equations with one, no or infinitely many solutions, and solve harder ones.",
  es:"Resolver ecuaciones y desigualdades lineales: construye ecuaciones con una, ninguna o infinitas soluciones, y resuelve otras más difíciles." };
var BC_ITEMS = [
 { n:1, tm:6, teks:"A.5A", type:"dd_slots",
   en:{ q:"Drag a tile into each box so the equation has <b>no solution</b>. Not every tile is used.", template:["4(x − 2) = ",0,"x + ",1] },
   es:{ q:"Arrastra una ficha a cada caja para que la ecuación <b>no tenga solución</b>. No se usan todas las fichas.", template:["4(x − 2) = ",0,"x + ",1] },
   tiles:["2","4","−8","3"], answer:[1,3] },
 { n:2, tm:6, teks:"A.5A", type:"grid",
   en:{ q:"The equation is <b>ax + 4 = 3x + b</b>. For each pair of values, how many solutions does the equation have? Choose one answer in each row.", cols:["One solution","No solution","Infinitely many"] },
   es:{ q:"La ecuación es <b>ax + 4 = 3x + b</b>. Para cada par de valores, ¿cuántas soluciones tiene la ecuación? Elige una respuesta en cada fila.", cols:["Una solución","Sin solución","Infinitas"] },
   rows:["a = 3, b = 4","a = 3, b = 1","a = 2, b = 4","a = −3, b = 4"], cols:["One solution","No solution","Infinitely many"], answer:[2,1,0,0] },
 { n:3, tm:6, teks:"A.5A", type:"text",
   en:{ q:"Solve for x: " + FR("x + 4","3") + " = " + FR("2x − 1","5") + "<br>Type the number only." },
   es:{ q:"Resuelve para x: " + FR("x + 4","3") + " = " + FR("2x − 1","5") + "<br>Escribe solo el número." },
   answer:23 },
 { n:4, tm:6, teks:"A.5B", type:"multipart",
   en:{ q:"Gym A costs $40 to join plus $10 per visit. Gym B costs $70 to join plus $6 per visit. Let v be the number of visits.",
        a:"Part A: Which inequality shows when Gym B costs LESS than Gym A?", b:"Part B: What is the least whole number of visits for which Gym B costs less? Type the number only.",
        opts:["70 + 6v &lt; 40 + 10v","70 + 6v &gt; 40 + 10v","70v + 6 &lt; 40v + 10","6v + 10v &lt; 70 + 40"] },
   es:{ q:"El gimnasio A cuesta $40 de inscripción más $10 por visita. El gimnasio B cuesta $70 más $6 por visita. Sea v el número de visitas.",
        a:"Parte A: ¿Qué desigualdad muestra cuándo el gimnasio B cuesta MENOS que el A?", b:"Parte B: ¿Cuál es el menor número entero de visitas para el que el gimnasio B cuesta menos? Escribe solo el número.",
        opts:["70 + 6v &lt; 40 + 10v","70 + 6v &gt; 40 + 10v","70v + 6 &lt; 40v + 10","6v + 10v &lt; 70 + 40"] },
   opts:["70 + 6v &lt; 40 + 10v","70 + 6v &gt; 40 + 10v","70v + 6 &lt; 40v + 10","6v + 10v &lt; 70 + 40"], answer:{a:0,b:8} },
 { n:5, tm:6, teks:"A.5B", type:"numline",
   en:{ q:"Graph the solution to " + FR("1","2") + "(4x − 6) − x ≥ 3(x − 3) on the number line." },
   es:{ q:"Grafica la solución de " + FR("1","2") + "(4x − 6) − x ≥ 3(x − 3) en la recta numérica." },
   answer:{x:3, closed:true, dir:"left"} }
];
