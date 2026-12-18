/* Dillo Climb · Algebra I · Summit Seekers extension, Day 9 (Bundle 7 / Day 9 Trail marker) · 5 items, 5 TEI types.
   Theme: the best deal. Compare plans, find break-even points and reason about systems. Original items (c) Dillo Climb. */
var EXT_CFG = { marker:"TM7", day:9, pass:4,
  en:"Systems of equations: compare two plans, find the break-even point and decide which deal is better.",
  es:"Sistemas de ecuaciones: compara dos planes, encuentra el punto de equilibrio y decide cuál conviene más." };
var BC_ITEMS = [
 { n:1, tm:7, teks:"A.5C", type:"multipart",
   en:{ q:"Phone plan A costs $40 a month with unlimited minutes. Plan B costs $15 a month plus $0.05 per minute. Let m be the number of minutes.",
        a:"Part A: Which equation shows when the plans cost the same?", b:"Part B: For how many minutes do the plans cost the same? Type the number only." },
   es:{ q:"El plan telefónico A cuesta $40 al mes con minutos ilimitados. El plan B cuesta $15 al mes más $0.05 por minuto. Sea m el número de minutos.",
        a:"Parte A: ¿Qué ecuación muestra cuándo los planes cuestan lo mismo?", b:"Parte B: ¿Con cuántos minutos cuestan lo mismo los planes? Escribe solo el número." },
   opts:["40 = 15 + 0.05m","40m = 15 + 0.05m","40 + 0.05m = 15","40 = 15m + 0.05"], answer:{a:0,b:500} },
 { n:2, tm:7, teks:"A.5C", type:"text",
   en:{ q:"A student bakery spends $120 on equipment, and each loaf of bread costs $1.50 to make. Each loaf sells for $4. How many loaves must the bakery sell to break even (money in = money out)? Type the number only." },
   es:{ q:"Una panadería escolar gasta $120 en equipo, y cada pan cuesta $1.50 de hacer. Cada pan se vende a $4. ¿Cuántos panes debe vender para llegar al punto de equilibrio (dinero que entra = dinero que sale)? Escribe solo el número." },
   answer:48 },
 { n:3, tm:7, teks:"A.3F", type:"grid",
   en:{ q:"Gym A costs $60 to join plus $25 per month. Gym B costs $150 to join plus $10 per month. For each length of membership, which gym costs less? Choose one answer in each row.", cols:["Gym A","Same cost","Gym B"] },
   es:{ q:"El gimnasio A cuesta $60 de inscripción más $25 al mes. El gimnasio B cuesta $150 de inscripción más $10 al mes. Para cada duración, ¿cuál gimnasio cuesta menos? Elige una respuesta en cada fila.", cols:["Gimnasio A","Igual","Gimnasio B"],
        rows:["2 meses","6 meses","10 meses"] },
   rows:["2 months","6 months","10 months"], cols:["Gym A","Same cost","Gym B"], answer:[0,1,2] },
 { n:4, tm:7, teks:"A.3F", type:"multi",
   en:{ q:"One line in a system is y = 3x + 2. The other line is y = kx + b. Select ALL the true statements.",
        opts:["If k = 3 and b = 2, the system has infinitely many solutions.","If k = 3 and b = 5, the system has no solution.","If k = −3 and b = 2, the system has no solution.","If k = 1 and b = 6, the solution is (2, 8).","If k = 3, the system always has exactly one solution."] },
   es:{ q:"Una recta del sistema es y = 3x + 2. La otra recta es y = kx + b. Selecciona TODAS las afirmaciones verdaderas.",
        opts:["Si k = 3 y b = 2, el sistema tiene infinitas soluciones.","Si k = 3 y b = 5, el sistema no tiene solución.","Si k = −3 y b = 2, el sistema no tiene solución.","Si k = 1 y b = 6, la solución es (2, 8).","Si k = 3, el sistema siempre tiene exactamente una solución."] },
   answer:[0,1,3] },
 { n:5, tm:7, teks:"A.2I", type:"dd_slots",
   en:{ q:"Mia has 22 coins, all nickels (n) and dimes (d). The coins are worth $1.70. Drag a number into each box to complete the system. Not every tile is used.", template:["n + d = ",0,"<br>",1,"n + ",2,"d = 1.70"] },
   es:{ q:"Mia tiene 22 monedas, todas de 5 centavos (n) y de 10 centavos (d). Las monedas valen $1.70. Arrastra un número a cada caja para completar el sistema. No se usan todas las fichas.", template:["n + d = ",0,"<br>",1,"n + ",2,"d = 1.70"] },
   tiles:["22","1.70","0.05","0.10","5","10"], answer:[0,2,3] }
];
