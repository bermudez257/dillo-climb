/* Dillo Climb · Algebra I · Trail marker 1 (Day 2) · 4 items, 4 TEI types.
   Bundle 1: A.11B (readiness), A.11A, A.10A-D. Original items (c) Dillo Climb. */
var BC_ITEMS = [
 { n:1, tm:1, teks:"A.11B", type:"dd_sort",
   en:{ q:"Drag each expression into the correct box.", boxes:["Equivalent to 3x<sup>2</sup>","Not equivalent to 3x<sup>2</sup>"] },
   es:{ q:"Arrastra cada expresión a la caja correcta.", boxes:["Equivalente a 3x<sup>2</sup>","No equivalente a 3x<sup>2</sup>"] },
   tiles:["(9x<sup>4</sup>)<sup class=sf><span class=fr><span>1</span><span>2</span></span></sup>","(3x)<sup>2</sup>","(27x<sup>6</sup>)<sup class=sf><span class=fr><span>1</span><span>3</span></span></sup>","3x<sup class=sf><span class=fr><span>2</span><span>3</span></span></sup>","3x<sup>5</sup> · x<sup>−3</sup>"],
   answer:[0,1,0,1,0] },
 { n:2, tm:1, teks:"A.11B", type:"inline",
   en:{ q:"Choose from each drop-down menu to simplify the expression." }, es:{ q:"Elige de cada menú desplegable para simplificar la expresión." },
   parts:["(32x<sup>10</sup>)<sup class=sf><span class=fr><span>1</span><span>5</span></span></sup> = ",{opts:["2","4","6"]}," x",{opts:["2","5","50"]}],
   answer:["2","2"] },
 { n:3, tm:1, teks:"A.10B", type:"grid",
   en:{ q:"Match each product to its equivalent expression. Choose one answer in each row." },
   es:{ q:"Relaciona cada producto con su expresión equivalente. Elige una respuesta en cada fila." },
   rows:["(x + 3)(x − 3)","(x + 3)<sup>2</sup>","(x − 3)(x + 1)"],
   cols:["x<sup>2</sup> − 9","x<sup>2</sup> + 6x + 9","x<sup>2</sup> − 2x − 3","x<sup>2</sup> + 9"],
   answer:[0,1,2] },
 { n:4, tm:1, teks:"A.10A", type:"multi",
   en:{ q:"Select ALL the expressions equivalent to (5x<sup>2</sup> + 2x − 1) − (2x<sup>2</sup> − 4x + 3)." },
   es:{ q:"Selecciona TODAS las expresiones equivalentes a (5x<sup>2</sup> + 2x − 1) − (2x<sup>2</sup> − 4x + 3)." },
   opts:["3x<sup>2</sup> + 6x − 4","3x<sup>2</sup> − 2x + 2","3x<sup>2</sup> + 6x + 2","−4 + 6x + 3x<sup>2</sup>","7x<sup>2</sup> − 2x + 2"], answer:[0,3] }
];
