/* Dillo Climb · Algebra I · Trail marker 10 (Day 12) · 4 items, 4 TEI types.
   Bundle 10: A.9C and A.9D (readiness), A.12D, A.9B. Item 1 is decay and item 2 is growth, like Base camp items 19-20. Original items (c) Dillo Climb. */
var BC_ITEMS = [
 { n:1, tm:10, teks:"A.9C", type:"inline",
   en:{ q:"A new phone is worth $800. Its value decreases by 20% each year. Choose from each drop-down menu to write the function for the phone’s value, v, after t years.",
        parts:["v(t) = ",{opts:["800","160","640"]}," · (",{opts:["0.8","0.2","1.2"]},")<sup>t</sup>"] },
   es:{ q:"Un teléfono nuevo vale $800. Su valor disminuye 20% cada año. Elige de cada menú desplegable para escribir la función del valor del teléfono, v, después de t años.",
        parts:["v(t) = ",{opts:["800","160","640"]}," · (",{opts:["0.8","0.2","1.2"]},")<sup>t</sup>"] },
   answer:[0,0], byIndex:true },
 { n:2, tm:10, teks:"A.9D", type:"multi", graph:{fn:"2*Math.pow(1.5,x)", xmin:-6, xmax:6, ymin:-2, ymax:16, label:"g(x) = 2(1.5)<sup>x</sup>"},
   en:{ q:"The graph shows g(x) = 2(1.5)<sup>x</sup>. Select ALL the true statements.", opts:["The y-intercept is (0, 2).","The function is decreasing.","The graph has a horizontal asymptote at y = 0.","The range is y &gt; 2.","The domain is all real numbers."] },
   es:{ q:"La gráfica muestra g(x) = 2(1.5)<sup>x</sup>. Selecciona TODAS las afirmaciones verdaderas.", opts:["La intersección con el eje y es (0, 2).","La función es decreciente.","La gráfica tiene una asíntota horizontal en y = 0.","El rango es y &gt; 2.","El dominio es todos los números reales."] },
   answer:[0,2,4] },
 { n:3, tm:10, teks:"A.12D", type:"dd_slots",
   en:{ q:"The first four terms of a geometric sequence are 5, 15, 45, 135. Drag a number into each box to write a formula for the nth term. Not every tile is used.", template:["a<sub>n</sub> = ",0," · (",1,")<sup>n − 1</sup>"] },
   es:{ q:"Los primeros cuatro términos de una sucesión geométrica son 5, 15, 45, 135. Arrastra un número a cada caja para escribir una fórmula para el término n. No se usan todas las fichas.", template:["a<sub>n</sub> = ",0," · (",1,")<sup>n − 1</sup>"] },
   tiles:["3","5","10","15","45"], answer:[1,0] },
 { n:4, tm:10, teks:"A.9B", type:"grid",
   en:{ q:"The function f(t) = 1,200(1.05)<sup>t</sup> gives the money in a savings account after t years. What does each value mean? Choose one answer in each row.", cols:["Growth factor","Percent increase each year","Starting amount"] },
   es:{ q:"La función f(t) = 1,200(1.05)<sup>t</sup> da el dinero en una cuenta de ahorros después de t años. ¿Qué significa cada valor? Elige una respuesta en cada fila.", cols:["Factor de crecimiento","Porcentaje de aumento cada año","Cantidad inicial"] },
   rows:["1,200","1.05","5%"], cols:["Growth factor","Percent increase each year","Starting amount"], answer:[2,0,1] }
];
