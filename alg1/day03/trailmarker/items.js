/* Dillo Climb · Algebra I · Trail marker 2 (Day 3) · 4 items, 4 TEI types.
   Bundle 2: A.10E (readiness), A.10F, A.12E. Original items (c) Dillo Climb. */
var BC_ITEMS = [
 { n:1, tm:2, teks:"A.10E", type:"dd_slots",
   en:{ q:"Drag a tile into each box to factor 2x<sup>2</sup> + x − 15. Not every tile is used." },
   es:{ q:"Arrastra una ficha a cada caja para factorizar 2x<sup>2</sup> + x − 15. No se usan todas las fichas." },
   template:["2x<sup>2</sup> + x − 15 = (2x ",0,")(x ",1,")"], tiles:["− 5","+ 5","− 3","+ 3","+ 15"], answer:[0,3] },
 { n:2, tm:2, teks:"A.10E", type:"inline",
   en:{ q:"Choose from each drop-down menu to complete the sentence.",
        parts:["4x<sup>2</sup> − 20x + 25 is ",{opts:["a perfect square trinomial","a difference of two squares","not factorable"]},", and it factors as ",{opts:["(2x − 5)²","(2x + 5)²","(4x − 5)(x − 5)"]},"."] },
   es:{ q:"Elige de cada menú desplegable para completar la oración.",
        parts:["4x<sup>2</sup> − 20x + 25 es ",{opts:["un trinomio cuadrado perfecto","una diferencia de cuadrados","no factorizable"]}," y se factoriza como ",{opts:["(2x − 5)²","(2x + 5)²","(4x − 5)(x − 5)"]},"."] },
   answer:[0,0], byIndex:true },
 { n:3, tm:2, teks:"A.12E", type:"multipart",
   en:{ q:"The formula C = <span class=fr><span>5</span><span>9</span></span>(F − 32) changes degrees Fahrenheit (F) to degrees Celsius (C).", a:"Part A: Which equation is solved for F?", b:"Part B: It is 35 degrees Celsius. What is the temperature in degrees Fahrenheit?" },
   es:{ q:"La fórmula C = <span class=fr><span>5</span><span>9</span></span>(F − 32) cambia grados Fahrenheit (F) a grados Celsius (C).", a:"Parte A: ¿Cuál ecuación está despejada para F?", b:"Parte B: La temperatura es de 35 grados Celsius. ¿Cuál es la temperatura en grados Fahrenheit?" },
   opts:["F = <span class=fr><span>9</span><span>5</span></span>C + 32","F = <span class=fr><span>5</span><span>9</span></span>C + 32","F = <span class=fr><span>9</span><span>5</span></span>(C + 32)","F = <span class=fr><span>9</span><span>5</span></span>C − 32"], answer:{a:0,b:95} },
 { n:4, tm:2, teks:"A.10F", type:"multi",
   en:{ q:"Select ALL the binomials that can be written as the product of two binomials." },
   es:{ q:"Selecciona TODOS los binomios que se pueden escribir como el producto de dos binomios." },
   opts:["x<sup>2</sup> − 81","x<sup>2</sup> + 36","25x<sup>2</sup> − 4","49 − x<sup>2</sup>","x<sup>2</sup> + 1"], answer:[0,2,3] }
];
