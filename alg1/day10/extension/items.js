/* Dillo Climb · Algebra I · Summit Seekers extension, Day 10 (Bundle 8 / Day 10 Trail marker) · 5 items, 5 TEI types.
   Theme: build the arch. Write rules from moves, compare widths and model real parabolas. Original items (c) Dillo Climb. */
var EXT_CFG = { marker:"TM8", day:10, pass:4,
  en:"Quadratic graphs: write rules from moves, compare stretches and model arches and launches.",
  es:"Gráficas cuadráticas: escribe reglas a partir de movimientos, compara estiramientos y modela arcos y lanzamientos." };
var BC_ITEMS = [
 { n:1, tm:8, teks:"A.7C", type:"dd_slots",
   en:{ q:"The graph of y = x<sup>2</sup> is reflected across the x-axis, moved 2 units left and moved 5 units up. Drag a tile into each box to write the new rule. Not every tile is used.", template:["y = ",0,"(x ",1," 2)<sup>2</sup> + 5"] },
   es:{ q:"La gráfica de y = x<sup>2</sup> se refleja sobre el eje x, se mueve 2 unidades a la izquierda y 5 unidades hacia arriba. Arrastra una ficha a cada caja para escribir la nueva regla. No se usan todas las fichas.", template:["y = ",0,"(x ",1," 2)<sup>2</sup> + 5"] },
   tiles:["−1","1","+","−"], answer:[0,2] },
 { n:2, tm:8, teks:"A.7C", type:"grid",
   en:{ q:"Compare each graph with the graph of f(x) = x<sup>2</sup>. Is it narrower or wider? Choose one answer in each row.", cols:["Narrower","Wider"] },
   es:{ q:"Compara cada gráfica con la gráfica de f(x) = x<sup>2</sup>. ¿Es más angosta o más ancha? Elige una respuesta en cada fila.", cols:["Más angosta","Más ancha"] },
   rows:["y = (3x)<sup>2</sup>","y = 3x<sup>2</sup>","y = (<span class=fr><span>1</span><span>3</span></span> x)<sup>2</sup>","y = <span class=fr><span>1</span><span>3</span></span> x<sup>2</sup>"], cols:["Narrower","Wider"], answer:[0,0,1,1] },
 { n:3, tm:8, teks:"A.7A", type:"text",
   en:{ q:"A park arch is modeled by h(x) = −<span class=fr><span>1</span><span>10</span></span>(x − 20)<sup>2</sup> + 40, where x is the distance in feet from one side and h(x) is the height in feet. How wide is the arch at the ground? Type the number of feet only." },
   es:{ q:"Un arco de un parque se modela con h(x) = −<span class=fr><span>1</span><span>10</span></span>(x − 20)<sup>2</sup> + 40, donde x es la distancia en pies desde un lado y h(x) es la altura en pies. ¿Qué tan ancho es el arco en el suelo? Escribe solo el número de pies." },
   answer:40 },
 { n:4, tm:8, teks:"A.6A", type:"multipart",
   en:{ q:"A ball is kicked straight up from the ground. Its height in feet after t seconds is h(t) = −16t<sup>2</sup> + 64t. It lands after 4 seconds.",
        a:"Part A: Which is the reasonable domain for this situation?", b:"Part B: What is the greatest height of the ball, in feet? Type the number only." },
   es:{ q:"Se patea una pelota hacia arriba desde el suelo. Su altura en pies después de t segundos es h(t) = −16t<sup>2</sup> + 64t. Cae al suelo después de 4 segundos.",
        a:"Parte A: ¿Cuál es el dominio razonable para esta situación?", b:"Parte B: ¿Cuál es la altura máxima de la pelota, en pies? Escribe solo el número." },
   opts:["0 ≤ t ≤ 4","0 ≤ t ≤ 64","t ≥ 0","all real numbers"], answer:{a:0,b:64} },
 { n:5, tm:8, teks:"A.7B", type:"multi",
   en:{ q:"Look at f(x) = (x + 4)(x − 2). Select ALL the true statements.",
        opts:["−4 is a zero of f.","2 is a zero of f.","4 is a zero of f.","The axis of symmetry is x = −1.","The y-intercept is (0, −8).","The vertex is a maximum."] },
   es:{ q:"Observa f(x) = (x + 4)(x − 2). Selecciona TODAS las afirmaciones verdaderas.",
        opts:["−4 es un cero de f.","2 es un cero de f.","4 es un cero de f.","El eje de simetría es x = −1.","La intersección con el eje y es (0, −8).","El vértice es un máximo."] },
   answer:[0,1,3,4] }
];
