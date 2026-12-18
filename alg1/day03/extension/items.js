/* Dillo Climb · Algebra I · Summit Seekers extension, Day 3 (Bundle 2 / Day 3 Trail marker) · 5 items, 5 TEI types.
   Original items (c) Dillo Climb. EXT_CFG drives app.js; copy this file's shape for later days. */
var EXT_CFG = { marker:"TM2", day:3, pass:4,
  en:"Factoring and literal equations: find the mistakes, then build trinomials that factor.",
  es:"Factorización y ecuaciones literales: encuentra los errores y luego construye trinomios que se factoricen." };
var BC_ITEMS = [
 { n:1, tm:2, teks:"A.10E", type:"grid",
   en:{ q:"Fix the trail log. Decide if each factoring is correct or has a mistake. Choose one answer in each row.", cols:["Correct","Mistake"] },
   es:{ q:"Corrige el registro del sendero. Decide si cada factorización es correcta o tiene un error. Elige una respuesta en cada fila.", cols:["Correcta","Error"] },
   rows:["x<sup>2</sup> − 5x − 24 = (x − 3)(x + 8)","4x<sup>2</sup> − 36 = 4(x + 3)(x − 3)","x<sup>2</sup> + 25 = (x + 5)(x − 5)","6x<sup>2</sup> − x − 2 = (3x − 2)(2x + 1)"],
   answer:[1,0,1,0] },
 { n:2, tm:2, teks:"A.12E", type:"multipart",
   en:{ q:"The area of a trapezoid is A = <span class=fr><span>1</span><span>2</span></span>(b + c)h, where b and c are the bases and h is the height.", a:"Part A: Which equation is solved for h?", b:"Part B: A trapezoid has an area of 60 square inches and bases of 7 inches and 5 inches. What is its height, in inches?" },
   es:{ q:"El área de un trapecio es A = <span class=fr><span>1</span><span>2</span></span>(b + c)h, donde b y c son las bases y h es la altura.", a:"Parte A: ¿Cuál ecuación está despejada para h?", b:"Parte B: Un trapecio tiene un área de 60 pulgadas cuadradas y bases de 7 pulgadas y 5 pulgadas. ¿Cuál es su altura, en pulgadas?" },
   opts:["h = <span class=fr><span>2A</span><span>b + c</span></span>","h = <span class=fr><span>A</span><span>2(b + c)</span></span>","h = 2A − (b + c)","h = <span class=fr><span>A − b − c</span><span>2</span></span>"], answer:{a:0,b:10} },
 { n:3, tm:2, teks:"A.10E", type:"text",
   en:{ q:"The trinomial x<sup>2</sup> + bx + 12 can be factored when b is the sum of a factor pair of 12. How many different integer values of b make x<sup>2</sup> + bx + 12 factorable? (Count negative values too.)" },
   es:{ q:"El trinomio x<sup>2</sup> + bx + 12 se puede factorizar cuando b es la suma de un par de factores de 12. ¿Cuántos valores enteros distintos de b hacen factorizable x<sup>2</sup> + bx + 12? (Cuenta también los negativos.)" },
   answer:6 },
 { n:4, tm:2, teks:"A.10E", type:"multi",
   en:{ q:"Build it. Select ALL the values of c that make 2x<sup>2</sup> + 5x + c factorable with integer coefficients." },
   es:{ q:"Constrúyelo. Selecciona TODOS los valores de c que hacen factorizable 2x<sup>2</sup> + 5x + c con coeficientes enteros." },
   opts:["2","3","4","−3","−7","1"], answer:[0,1,3,4] },
 { n:5, tm:2, teks:"A.10F", type:"inline",
   en:{ q:"Explain it. Choose from each drop-down menu.", parts:["x<sup>2</sup> − 25 factors because ",{opts:["5 and −5","5 and 5","25 and 1"]}," multiply to −25 and add to 0. x<sup>2</sup> + 25 does not factor because two numbers that add to 0 always multiply to ",{opts:["a negative number or 0","a positive number"]},"."] },
   es:{ q:"Explícalo. Elige de cada menú desplegable.", parts:["x<sup>2</sup> − 25 se factoriza porque ",{opts:["5 y −5","5 y 5","25 y 1"]}," multiplican a −25 y suman 0. x<sup>2</sup> + 25 no se factoriza porque dos números que suman 0 siempre multiplican a ",{opts:["un número negativo o 0","un número positivo"]},"."] },
   answer:[0,0], byIndex:true }
];
