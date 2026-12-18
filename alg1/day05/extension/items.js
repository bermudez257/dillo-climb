/* Dillo Climb · Algebra I · Summit Seekers extension, Day 5 (Bundle 4 / Day 5 Trail marker) · 5 items, 4 TEI types (2 graphing tools).
   Theme: constraint challenge, build graphs that meet a list of conditions. Original items (c) Dillo Climb. */
var EXT_CFG = { marker:"TM4", day:5, pass:4,
  en:"Graphing lines and inequalities: build graphs that meet a list of constraints, like a Desmos challenge.",
  es:"Graficar rectas y desigualdades: construye gráficas que cumplan una lista de condiciones, como un reto de Desmos." };
var BC_ITEMS = [
 { n:1, tm:4, teks:"A.3C", type:"graph_line",
   en:{ q:"Constraint challenge 1. Graph the line that meets BOTH constraints: its zero is x = 4, and it passes through the point (−2, 6). Plot two points on the line." },
   es:{ q:"Reto de condiciones 1. Grafica la recta que cumple AMBAS condiciones: su cero es x = 4 y pasa por el punto (−2, 6). Marca dos puntos de la recta." },
   line:{m:-1,b:4} },
 { n:2, tm:4, teks:"A.3D", type:"graph_ineq",
   en:{ q:"Constraint challenge 2. Graph the inequality that meets ALL three constraints: the boundary line has slope <span class=fr><span>1</span><span>2</span></span> and y-intercept −1; points on the boundary line are NOT solutions; (0, 0) IS a solution." },
   es:{ q:"Reto de condiciones 2. Grafica la desigualdad que cumple las TRES condiciones: la recta frontera tiene pendiente <span class=fr><span>1</span><span>2</span></span> e intersección con el eje y en −1; los puntos sobre la recta frontera NO son soluciones; (0, 0) SÍ es una solución." },
   line:{m:0.5,b:-1}, dashed:true, below:false },
 { n:3, tm:4, teks:"A.3H", type:"dd_slots",
   graph:{ xmin:-5, xmax:7, ymin:-4, ymax:5, xstep:2, ystep:2, overlap:true,
     ineqs:[{fn:"2*x-2", dash:false, shade:1},{fn:"-x+4", dash:true, shade:-1}],
     label:"The shaded region is the solution set of a system", labeles:"La región sombreada es el conjunto solución de un sistema" },
   en:{ q:"The shaded region is the solution set of a system of two inequalities. Drag a symbol into each box to write the system. Not every tile is used.", template:["y ",0," 2x − 2","<br>y ",1," −x + 4"] },
   es:{ q:"La región sombreada es el conjunto solución de un sistema de dos desigualdades. Arrastra un símbolo a cada caja para escribir el sistema. No se usan todas las fichas.", template:["y ",0," 2x − 2","<br>y ",1," −x + 4"] },
   tiles:["&lt;","≤","&gt;","≥"], answer:[3,0] },
 { n:4, tm:4, teks:"A.3E", type:"multi",
   en:{ q:"Constraint challenge 4. The parent function is f(x) = x. Select ALL the functions whose graphs meet BOTH constraints: the graph increases faster than f, and its y-intercept is below the origin.",
        opts:["g(x) = 3x − 2","h(x) = 2f(x − 1)","k(x) = f(x) − 5","p(x) = <span class=fr><span>1</span><span>2</span></span>x − 3","q(x) = −4x − 1","r(x) = 5x + 2"] },
   es:{ q:"Reto de condiciones 4. La función madre es f(x) = x. Selecciona TODAS las funciones cuyas gráficas cumplen AMBAS condiciones: la gráfica crece más rápido que f y su intersección con el eje y está debajo del origen.",
        opts:["g(x) = 3x − 2","h(x) = 2f(x − 1)","k(x) = f(x) − 5","p(x) = <span class=fr><span>1</span><span>2</span></span>x − 3","q(x) = −4x − 1","r(x) = 5x + 2"] },
   answer:[0,1] },
 { n:5, tm:4, teks:"A.3C", type:"text",
   en:{ q:"Constraint challenge 5. A line passes through (−3, 7) and (6, 1). What is the x-intercept of the line? Type a number. You may use a decimal or a fraction, like 3/4." },
   es:{ q:"Reto de condiciones 5. Una recta pasa por (−3, 7) y (6, 1). ¿Cuál es la intersección de la recta con el eje x? Escribe un número. Puedes usar un decimal o una fracción, por ejemplo 3/4." },
   answer:7.5 }
];
