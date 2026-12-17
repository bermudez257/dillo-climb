/* Dillo Climb · Algebra I · Trail marker 8 (Day 10) · 4 items, 4 TEI types.
   Bundle 8: A.6A, A.7A, A.7C (readiness), A.7B. Original items (c) Dillo Climb. */
var BC_ITEMS = [
 { n:1, tm:8, teks:"A.7A", type:"hotspot",
   en:{ q:"The graph shows f(x) = −(x + 1)<sup>2</sup> + 4. Six points are marked on the curve. Select the vertex and the y-intercept of f." },
   es:{ q:"La gráfica muestra f(x) = −(x + 1)<sup>2</sup> + 4. Hay seis puntos marcados en la curva. Selecciona el vértice y la intersección con el eje y de f." },
   fn:"-(x+1)*(x+1)+4", pts:[[-3,0],[-2,3],[-1,4],[0,3],[1,0],[2,-5]], answer:[2,3] },
 { n:2, tm:8, teks:"A.7C", type:"inline",
   en:{ q:"Choose from each drop-down menu to describe how the graph of g(x) = <span class=fr><span>1</span><span>2</span></span>(x − 4)<sup>2</sup> + 3 compares with the graph of f(x) = x<sup>2</sup>.",
        parts:["The graph of g is ",{opts:["not reflected","reflected across the x-axis"]},", vertically ",{opts:["compressed","stretched"]},", shifted ",{opts:["4 units left","4 units right"]}," and shifted ",{opts:["3 units up","3 units down"]},"."] },
   es:{ q:"Elige de cada menú desplegable para describir cómo se compara la gráfica de g(x) = <span class=fr><span>1</span><span>2</span></span>(x − 4)<sup>2</sup> + 3 con la gráfica de f(x) = x<sup>2</sup>.",
        parts:["La gráfica de g está ",{opts:["sin reflejar","reflejada sobre el eje x"]},", ",{opts:["comprimida verticalmente","estirada verticalmente"]},", trasladada ",{opts:["4 unidades a la izquierda","4 unidades a la derecha"]}," y trasladada ",{opts:["3 unidades hacia arriba","3 unidades hacia abajo"]},"."] },
   answer:[0,0,1,0], byIndex:true },
 { n:3, tm:8, teks:"A.6A", type:"dd_slots",
   en:{ q:"The quadratic function h(x) = −2(x − 3)<sup>2</sup> + 6 has its vertex at (3, 6). Drag a tile into each box to complete the domain and range of h. Not every tile is used.", template:["Domain: all real numbers<br>Range: y ",0," ",1] },
   es:{ q:"La función cuadrática h(x) = −2(x − 3)<sup>2</sup> + 6 tiene su vértice en (3, 6). Arrastra una ficha a cada caja para completar el dominio y el rango de h. No se usan todas las fichas.", template:["Dominio: todos los números reales<br>Rango: y ",0," ",1] },
   tiles:["≤","≥","3","6","−2"], answer:[0,3] },
 { n:4, tm:8, teks:"A.7B", type:"grid",
   en:{ q:"Match each quadratic function with its zeros. Choose one answer in each row.", cols:["Zeros 3 and −5","Zeros −3 and 5","Zeros 3 and 5"] },
   es:{ q:"Relaciona cada función cuadrática con sus ceros. Elige una respuesta en cada fila.", cols:["Ceros 3 y −5","Ceros −3 y 5","Ceros 3 y 5"] },
   rows:["f(x) = (x − 3)(x + 5)","f(x) = (x + 3)(x − 5)","f(x) = (x − 3)(x − 5)"], cols:["Zeros 3 and −5","Zeros −3 and 5","Zeros 3 and 5"], answer:[0,1,2] }
];
