/* Dillo Climb · Algebra I · Trail marker 9 (Day 11) · 4 items, 4 TEI types.
   Bundle 9: A.8A (readiness), A.6B, A.6C. Items 1-2 match Base camp items 17-18 (TEKS and type). Original items (c) Dillo Climb. */
var FR = function (a, b) { return '<span class=fr><span>' + a + '</span><span>' + b + '</span></span>'; };
var BC_ITEMS = [
 { n:1, tm:9, teks:"A.8A", type:"multi",
   en:{ q:"Select ALL the solutions to 3x<sup>2</sup> + 5x − 2 = 0." },
   es:{ q:"Selecciona TODAS las soluciones de 3x<sup>2</sup> + 5x − 2 = 0." },
   opts:["−2","−" + FR(1,3),FR(1,3),"2","3"], answer:[0,2] },
 { n:2, tm:9, teks:"A.6B", type:"grid",
   en:{ q:"Match each function in vertex form with the same function in standard form. Choose one answer in each row." },
   es:{ q:"Relaciona cada función en forma de vértice con la misma función en forma estándar. Elige una respuesta en cada fila." },
   rows:["3(x − 1)<sup>2</sup> + 2","3(x + 1)<sup>2</sup> + 2","3(x − 1)<sup>2</sup> − 2"],
   cols:["3x<sup>2</sup> − 6x + 5","3x<sup>2</sup> + 6x + 5","3x<sup>2</sup> − 6x + 1","3x<sup>2</sup> − 3x + 5"], answer:[0,1,2] },
 { n:3, tm:9, teks:"A.8A", type:"inline",
   en:{ q:"Lena solves x<sup>2</sup> − 6x + 2 = 0 by completing the square. Her first step is x<sup>2</sup> − 6x = −2. Choose from each drop-down menu to finish her work.",
        parts:["Add ",{opts:["9","36","3"]}," to both sides. Then (x − 3)<sup>2</sup> = ",{opts:["7","11","−2"]},". The solutions are x = ",{opts:["3 ± √7","−3 ± √7","3 ± 7"]},"."] },
   es:{ q:"Lena resuelve x<sup>2</sup> − 6x + 2 = 0 completando el cuadrado. Su primer paso es x<sup>2</sup> − 6x = −2. Elige de cada menú desplegable para terminar su trabajo.",
        parts:["Suma ",{opts:["9","36","3"]}," a ambos lados. Entonces (x − 3)<sup>2</sup> = ",{opts:["7","11","−2"]},". Las soluciones son x = ",{opts:["3 ± √7","−3 ± √7","3 ± 7"]},"."] },
   answer:[0,0,0], byIndex:true },
 { n:4, tm:9, teks:"A.6C", type:"text",
   graph:{ fn:"2*(x+1)*(x-5)", xmin:-4, xmax:8, ymin:-20, ymax:8, xstep:2, ystep:4, ygrid:2, pts:[[-1,0],[5,0],[0,-10]], label:"y = f(x)", labeles:"y = f(x)" },
   en:{ q:"The graph of the quadratic function f has x-intercepts at −1 and 5 and passes through (0, −10). The function can be written as f(x) = a(x + 1)(x − 5). What is the value of a? Type the number only." },
   es:{ q:"La gráfica de la función cuadrática f corta el eje x en −1 y 5 y pasa por (0, −10). La función se puede escribir como f(x) = a(x + 1)(x − 5). ¿Cuál es el valor de a? Escribe solo el número." },
   answer:2 }
];
