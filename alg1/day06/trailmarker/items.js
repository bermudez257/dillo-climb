/* Dillo Climb · Algebra I · Trail marker 5 (Day 6) · 4 items, 4 TEI types.
   Bundle 5: A.2C and A.2A (readiness), A.2E/A.2F, A.2B. Original items (c) Dillo Climb. */
var TBL5 = '<table style="border-collapse:collapse;margin:8px 0;font-size:17px"><tr><th style="border:2px solid #1c2541;padding:4px 14px;background:#f5ebd7">x</th><td style="border:2px solid #1c2541;padding:4px 14px">1</td><td style="border:2px solid #1c2541;padding:4px 14px">3</td><td style="border:2px solid #1c2541;padding:4px 14px">5</td><td style="border:2px solid #1c2541;padding:4px 14px">7</td></tr><tr><th style="border:2px solid #1c2541;padding:4px 14px;background:#f5ebd7">y</th><td style="border:2px solid #1c2541;padding:4px 14px">4</td><td style="border:2px solid #1c2541;padding:4px 14px">10</td><td style="border:2px solid #1c2541;padding:4px 14px">16</td><td style="border:2px solid #1c2541;padding:4px 14px">22</td></tr></table>';
var BC_ITEMS = [
 { n:1, tm:5, teks:"A.2C", type:"dd_slots",
   en:{ q:"The table shows a linear relationship between x and y." + TBL5 + "Drag a number into each box to write the equation in slope-intercept form. Not every tile is used.", template:["y = ",0,"x + ",1] },
   es:{ q:"La tabla muestra una relación lineal entre x y y." + TBL5 + "Arrastra un número a cada caja para escribir la ecuación en la forma pendiente-intersección. No se usan todas las fichas.", template:["y = ",0,"x + ",1] },
   tiles:["1","2","3","4","6"], answer:[2,0] },
 { n:2, tm:5, teks:"A.2A", type:"multi",
   en:{ q:"A bakery starts the day with 48 cupcakes and sells them in boxes of 6. The function c(b) = 48 − 6b gives the number of cupcakes left after b boxes are sold. Select ALL the values that are in the reasonable RANGE of the function.",
        opts:["−6","0","9","24","48","54"] },
   es:{ q:"Una panadería empieza el día con 48 pastelitos y los vende en cajas de 6. La función c(b) = 48 − 6b da el número de pastelitos que quedan después de vender b cajas. Selecciona TODOS los valores que están en el RANGO razonable de la función.",
        opts:["−6","0","9","24","48","54"] },
   answer:[1,3,4] },
 { n:3, tm:5, teks:"A.2E, A.2F", type:"grid",
   en:{ q:"Line L has the equation y = 2x − 1. Is each line parallel to line L, perpendicular to line L, or neither? Choose one answer in each row.", cols:["Parallel","Perpendicular","Neither"] },
   es:{ q:"La recta L tiene la ecuación y = 2x − 1. ¿Cada recta es paralela a L, perpendicular a L o ninguna? Elige una respuesta en cada fila.", cols:["Paralela","Perpendicular","Ninguna"] },
   rows:["y = 2x + 7","y = −<span class=fr><span>1</span><span>2</span></span>x + 3","y = −2x + 1","4x − 2y = 6"], cols:["Parallel","Perpendicular","Neither"], answer:[0,1,2,0] },
 { n:4, tm:5, teks:"A.2B", type:"inline",
   en:{ q:"A line passes through the points (2, −1) and (4, 5). Choose from each drop-down menu to complete the sentences.",
        parts:["The slope of the line is ",{opts:["3","2","−3"]},". An equation of the line is ",{opts:["y + 1 = 3(x − 2)","y − 1 = 3(x + 2)","y + 1 = 2(x − 3)"]},"."] },
   es:{ q:"Una recta pasa por los puntos (2, −1) y (4, 5). Elige de cada menú desplegable para completar las oraciones.",
        parts:["La pendiente de la recta es ",{opts:["3","2","−3"]},". Una ecuación de la recta es ",{opts:["y + 1 = 3(x − 2)","y − 1 = 3(x + 2)","y + 1 = 2(x − 3)"]},"."] },
   answer:[0,0], byIndex:true }
];
