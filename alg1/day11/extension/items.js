/* Dillo Climb · Algebra I · Summit Seekers extension, Day 11 (Bundle 9 / Day 11 Trail marker) · 5 items, 5 TEI types.
   Theme: choose the most efficient method, and write quadratics from their solutions. Original items (c) Dillo Climb. */
var EXT_CFG = { marker:"TM9", day:11, pass:4,
  en:"Solving and writing quadratics: choose the most efficient method for each equation, and explain why.",
  es:"Resolver y escribir ecuaciones cuadráticas: elige el método más eficiente para cada ecuación y explica por qué." };
var BC_ITEMS = [
 { n:1, tm:9, teks:"A.8A", type:"grid",
   en:{ q:"Which method is the most efficient way to solve each equation? Choose one answer in each row.", cols:["Factoring","Square roots","Quadratic formula"] },
   es:{ q:"¿Qué método es la forma más eficiente de resolver cada ecuación? Elige una respuesta en cada fila.", cols:["Factorizar","Raíces cuadradas","Fórmula cuadrática"] },
   rows:["x<sup>2</sup> + 7x + 12 = 0","4x<sup>2</sup> = 100","2x<sup>2</sup> + 3x − 4 = 0","(x + 5)<sup>2</sup> = 18"], cols:["Factoring","Square roots","Quadratic formula"], answer:[0,1,2,1] },
 { n:2, tm:9, teks:"A.8A", type:"text",
   en:{ q:"A ball is kicked up from the ground. Its height in feet after t seconds is h = −16t<sup>2</sup> + 64t. After how many seconds does the ball land? Type the number only." },
   es:{ q:"Una pelota se patea hacia arriba desde el suelo. Su altura en pies después de t segundos es h = −16t<sup>2</sup> + 64t. ¿Después de cuántos segundos cae la pelota al suelo? Escribe solo el número." },
   answer:4 },
 { n:3, tm:9, teks:"A.8A", type:"multi",
   en:{ q:"Select ALL the equations that have exactly two real solutions.", opts:["x<sup>2</sup> = −9","x<sup>2</sup> − 6x + 9 = 0","x<sup>2</sup> − 5 = 0","2x<sup>2</sup> + x − 1 = 0","x<sup>2</sup> + 2x + 5 = 0"] },
   es:{ q:"Selecciona TODAS las ecuaciones que tienen exactamente dos soluciones reales.", opts:["x<sup>2</sup> = −9","x<sup>2</sup> − 6x + 9 = 0","x<sup>2</sup> − 5 = 0","2x<sup>2</sup> + x − 1 = 0","x<sup>2</sup> + 2x + 5 = 0"] },
   answer:[2,3] },
 { n:4, tm:9, teks:"A.6C", type:"multipart",
   en:{ q:"A parabola crosses the x-axis at x = 2 and x = 6, and its highest point is (4, 8).",
        a:"Part A: Which form can the function take?", b:"Part B: What is the value of a? Type the number only.",
        opts:["f(x) = a(x − 2)(x − 6)","f(x) = a(x + 2)(x + 6)","f(x) = a(x − 4)(x − 8)","f(x) = a(x + 4)<sup>2</sup> + 8"] },
   es:{ q:"Una parábola corta el eje x en x = 2 y x = 6, y su punto más alto es (4, 8).",
        a:"Parte A: ¿Qué forma puede tener la función?", b:"Parte B: ¿Cuál es el valor de a? Escribe solo el número.",
        opts:["f(x) = a(x − 2)(x − 6)","f(x) = a(x + 2)(x + 6)","f(x) = a(x − 4)(x − 8)","f(x) = a(x + 4)<sup>2</sup> + 8"] },
   opts:["f(x) = a(x − 2)(x − 6)","f(x) = a(x + 2)(x + 6)","f(x) = a(x − 4)(x − 8)","f(x) = a(x + 4)<sup>2</sup> + 8"], answer:{a:0,b:-2} },
 { n:5, tm:9, teks:"A.8A", type:"inline",
   en:{ q:"Kai solved x<sup>2</sup> + 8x = 9 by completing the square.<br>Step 1: x<sup>2</sup> + 8x + 16 = 9<br>Step 2: (x + 4)<sup>2</sup> = 9<br>Step 3: x + 4 = ±3, so x = −1 or x = −7<br>Choose from each drop-down menu.",
        parts:["Kai's first mistake is in ",{opts:["Step 1","Step 2","Step 3"]},". He should have added 16 to ",{opts:["both sides","the left side only","the right side only"]},". The correct solutions are ",{opts:["x = 1 or x = −9","x = −1 or x = −7","x = 9 or x = −1"]},"."] },
   es:{ q:"Kai resolvió x<sup>2</sup> + 8x = 9 completando el cuadrado.<br>Paso 1: x<sup>2</sup> + 8x + 16 = 9<br>Paso 2: (x + 4)<sup>2</sup> = 9<br>Paso 3: x + 4 = ±3, entonces x = −1 o x = −7<br>Elige de cada menú desplegable.",
        parts:["El primer error de Kai está en el ",{opts:["Paso 1","Paso 2","Paso 3"]},". Debió sumar 16 a ",{opts:["ambos lados","solo el lado izquierdo","solo el lado derecho"]},". Las soluciones correctas son ",{opts:["x = 1 o x = −9","x = −1 o x = −7","x = 9 o x = −1"]},"."] },
   answer:[0,0,0], byIndex:true }
];
