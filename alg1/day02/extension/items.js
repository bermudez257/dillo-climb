/* Dillo Climb · Algebra I · Summit Seekers extension, Day 2 (Bundle 1 / Day 2 Trail marker) · 5 items, 5 TEI types.
   Original items (c) Dillo Climb. EXT_CFG drives app.js; copy this file's shape for later days. */
var EXT_CFG = { marker:"TM1", day:2, pass:4,
  en:"Exponents, radicals and polynomials: find the mistakes, then build your own.",
  es:"Exponentes, radicales y polinomios: encuentra los errores y luego construye los tuyos." };
var BC_ITEMS = [
 { n:1, tm:1, teks:"A.11B", type:"grid",
   en:{ q:"Fix the trail log. Each climber wrote one line. Decide if each line is correct or has a mistake. Choose one answer in each row.", cols:["Correct","Mistake"] },
   es:{ q:"Corrige el registro del sendero. Cada escalador escribió una línea. Decide si cada línea es correcta o tiene un error. Elige una respuesta en cada fila.", cols:["Correcta","Error"] },
   rows:["Ana: (2x<sup>3</sup>)<sup>4</sup> = 8x<sup>12</sup>","Beto: (x<sup>−2</sup>)<sup>3</sup> = x<sup>−6</sup>","Cami: (3x)<sup>2</sup> = 3x<sup>2</sup>","Dani: 16<sup class=sf><span class=fr><span>3</span><span>4</span></span></sup> = 8"],
   answer:[1,0,1,0] },
 { n:2, tm:1, teks:"A.10B", type:"inline",
   en:{ q:"Beto wrote (x + 5)<sup>2</sup> = x<sup>2</sup> + 25. Choose from each drop-down menu to write the correct product.", parts:["(x + 5)<sup>2</sup> = x<sup>2</sup> + ",{opts:["5x","10x","25x"]}," + ",{opts:["10","25","5"]}] },
   es:{ q:"Beto escribió (x + 5)<sup>2</sup> = x<sup>2</sup> + 25. Elige de cada menú desplegable para escribir el producto correcto.", parts:["(x + 5)<sup>2</sup> = x<sup>2</sup> + ",{opts:["5x","10x","25x"]}," + ",{opts:["10","25","5"]}] },
   answer:[1,1], byIndex:true },
 { n:3, tm:1, teks:"A.11B", type:"multipart",
   en:{ q:"Cami simplified 27<sup class=sf><span class=fr><span>2</span><span>3</span></span></sup>.<br>Step 1: 27<sup class=sf><span class=fr><span>2</span><span>3</span></span></sup> = (∛27)<sup>2</sup><br>Step 2: = 9<sup>2</sup><br>Step 3: = 81", a:"Part A: Which step has the first mistake?", opts:["Step 1","Step 2","Step 3","There is no mistake"], b:"Part B: What is the correct value of 27" + "<sup class=sf><span class=fr><span>2</span><span>3</span></span></sup>?" },
   es:{ q:"Cami simplificó 27<sup class=sf><span class=fr><span>2</span><span>3</span></span></sup>.<br>Paso 1: 27<sup class=sf><span class=fr><span>2</span><span>3</span></span></sup> = (∛27)<sup>2</sup><br>Paso 2: = 9<sup>2</sup><br>Paso 3: = 81", a:"Parte A: ¿En qué paso está el primer error?", opts:["Paso 1","Paso 2","Paso 3","No hay error"], b:"Parte B: ¿Cuál es el valor correcto de 27" + "<sup class=sf><span class=fr><span>2</span><span>3</span></span></sup>?" },
   answer:{a:1,b:9} },
 { n:4, tm:1, teks:"A.10B", type:"dd_slots",
   en:{ q:"Build it. Drag a tile into each box so the product has NO x<sup>2</sup> term and NO x term. Not every tile is used." },
   es:{ q:"Constrúyelo. Arrastra una ficha a cada caja para que el producto NO tenga término x<sup>2</sup> ni término x. No se usan todas las fichas." },
   template:["(x + 2)(x<sup>2</sup> + ",0,"x + ",1,") = x<sup>3</sup> + 8"], tiles:["−2","2","4","−4","8"], answer:[0,2] },
 { n:5, tm:1, teks:"A.11B", type:"multi",
   en:{ q:"(x<sup>2</sup>)<sup class=sf><span class=fr><span>1</span><span>2</span></span></sup> equals x only for some values of x. Select ALL the values of x for which (x<sup>2</sup>)<sup class=sf><span class=fr><span>1</span><span>2</span></span></sup> = x." },
   es:{ q:"(x<sup>2</sup>)<sup class=sf><span class=fr><span>1</span><span>2</span></span></sup> es igual a x solo para algunos valores de x. Selecciona TODOS los valores de x para los que (x<sup>2</sup>)<sup class=sf><span class=fr><span>1</span><span>2</span></span></sup> = x." },
   opts:["−3","0","2","5.5","−1"], answer:[1,2,3] }
];
