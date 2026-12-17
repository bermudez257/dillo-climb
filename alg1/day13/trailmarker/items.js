/* Dillo Climb · Algebra I · Trail marker 11 (Day 13, Desmos data day) · 4 items, 4 TEI types.
   Bundle 11 (all supporting): A.4C, A.4B, A.4A, A.8B/A.9E. Items 1-2 match Base camp items 21 (A.4C prediction) and 22 (A.4B). Original items (c) Dillo Climb. */
var BC_ITEMS = [
 { n:1, tm:11, teks:"A.4C", type:"text",
   en:{ q:"Desmos gives the line of fit p = −35m + 620 for the price, p, in dollars, of a used phone that is m months old. Use the line to predict the price of a phone that is 10 months old. Type the number of dollars only." },
   es:{ q:"Desmos da la recta de ajuste p = −35m + 620 para el precio, p, en dólares, de un teléfono usado que tiene m meses. Usa la recta para predecir el precio de un teléfono de 10 meses. Escribe solo el número de dólares." },
   answer:270 },
 { n:2, tm:11, teks:"A.4B", type:"inline",
   en:{ q:"A survey finds that students who eat breakfast tend to have higher test scores. Choose from each drop-down menu.",
        parts:["The data show ",{opts:["a positive correlation","a negative correlation","no correlation"]},". The survey ",{opts:["does not prove","proves"]}," that eating breakfast causes higher scores, because ",{opts:["other factors, like sleep, could affect both","the correlation is positive","more students eat breakfast"]},"."] },
   es:{ q:"Una encuesta encuentra que los estudiantes que desayunan tienden a sacar calificaciones más altas. Elige de cada menú desplegable.",
        parts:["Los datos muestran ",{opts:["una correlación positiva","una correlación negativa","ninguna correlación"]},". La encuesta ",{opts:["no prueba","prueba"]}," que desayunar causa calificaciones más altas, porque ",{opts:["otros factores, como el sueño, podrían afectar a ambos","la correlación es positiva","más estudiantes desayunan"]},"."] },
   answer:[0,0,0], byIndex:true },
 { n:3, tm:11, teks:"A.4A", type:"multi",
   graph:{ xmin:-1, xmax:14, ymin:-5, ymax:50, xstep:2, ystep:10, ygrid:5, pts:[[2,44],[4,40],[5,35],[7,31],[8,28],[10,22],[12,18]], label:"Desmos: r = −0.997", labeles:"Desmos: r = −0.997" },
   en:{ q:"A student enters the data shown into Desmos and runs a linear regression. Desmos gives r = −0.997. Select ALL the true statements.",
        opts:["There is a strong negative linear association.","As x increases, y tends to decrease.","The association is weak because r is negative.","A linear model is a reasonable fit for the data.","r = −0.997 proves that x causes y to decrease."] },
   es:{ q:"Un estudiante escribe en Desmos los datos que se muestran y hace una regresión lineal. Desmos da r = −0.997. Selecciona TODAS las afirmaciones verdaderas.",
        opts:["Hay una asociación lineal negativa fuerte.","Cuando x aumenta, y tiende a disminuir.","La asociación es débil porque r es negativo.","Un modelo lineal se ajusta razonablemente a los datos.","r = −0.997 prueba que x hace que y disminuya."] },
   answer:[0,1,3] },
 { n:4, tm:11, teks:"A.8B, A.9E", type:"grid",
   en:{ q:"Each table shows y for x = 0, 1, 2, 3, 4. Which kind of function is the best model for each data set? Choose one answer in each row.", cols:["Linear","Quadratic","Exponential"] },
   es:{ q:"Cada tabla muestra y para x = 0, 1, 2, 3, 4. ¿Qué tipo de función es el mejor modelo para cada conjunto de datos? Elige una respuesta en cada fila.", cols:["Lineal","Cuadrática","Exponencial"] },
   rows:["y: 3, 5, 7, 9, 11","y: 2, 6, 18, 54, 162","y: 0, 7, 10, 9, 4","y: 100, 80, 64, 51, 41"], cols:["Linear","Quadratic","Exponential"], answer:[0,2,1,2] }
];
