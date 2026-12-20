/* Grade 3 · Day 4 Trail marker · Array Arches · Multiplying with arrays and equal groups. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('r',T({en:'Rows',es:'Filas'}),1,10,1,3)+SB.slider('c',T({en:'In each row',es:'En cada fila'}),1,10,1,4)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var R=SB.val(el,'r'), C=SB.val(el,'c');
    el.querySelector('#v').innerHTML=SB.array(R,C,{d:32,color:function(i){ return i%2?'#f28a2e':'#2f4fa2'; }});
    var sk=[]; for(var i=1;i<=R;i++) sk.push(C*i);
    el.querySelector('#ro').innerHTML=R+' × '+C+' = <b class="big">'+R*C+'</b><br>'+T({en:R+' groups of '+C,es:R+' grupos de '+C})+'<br>'+T({en:'Skip count: ',es:'Cuenta saltando: '})+sk.join(', ')+'<br>'+T({en:'Turn it: ',es:'Gíralo: '})+C+' × '+R+' = '+R*C; }
  SB.bindSliders(el,['r','c'],draw); draw();
}
function gen(r){
  var k=r.int(0,2), R=r.int(2,6), C=r.int(2,9); if(R===C) C=C===9?3:C+1;
  if (k===0) return {q:{en:'Write a multiplication equation for the array.',es:'Escribe una ecuación de multiplicación para el arreglo.'}, visual:SB.array(R,C,{d:26}), steps:[
      SB.pick(r,['The array shows','El arreglo muestra'],R+' × '+C,[R+' + '+C,R+' × '+(C+1)],[['Count the rows, then the dots in each row.','Cuenta las filas y luego los puntos de cada fila.']],[R+' rows of '+C,R+' filas de '+C]),
      SB.num(['Product =','Producto ='],R*C,[['Skip count by '+C+', '+R+' times.','Cuenta de '+C+' en '+C+', '+R+' veces.']],[R+' × '+C+' = '+R*C,R+' × '+C+' = '+R*C])]};
  if (k===1){ var rep=[]; for(var i=0;i<R;i++) rep.push(C);
    return {q:{en:'Which multiplication matches '+rep.join(' + ')+'?',es:'¿Qué multiplicación corresponde a '+rep.join(' + ')+'?'}, steps:[
      SB.num(['How many '+C+'s are added?','¿Cuántos '+C+' se suman?'],R,[['Count them.','Cuéntalos.']],[R+' groups of '+C,R+' grupos de '+C]),
      SB.num([R+' × '+C+' =',R+' × '+C+' ='],R*C,[['Do not add the factors.','No sumes los factores.']],[String(R*C),String(R*C)])]};
  }
  var bags=r.int(2,5), per=r.int(3,8), ex=r.int(2,9);
  return {q:{en:'Mia has '+bags+' bags with '+per+' apples in each bag. She buys '+ex+' more apples. How many apples does she have?',es:'Mia tiene '+bags+' bolsas con '+per+' manzanas en cada una. Compra '+ex+' manzanas más. ¿Cuántas manzanas tiene?'}, steps:[
    SB.num(['Step 1: '+bags+' × '+per+' =','Paso 1: '+bags+' × '+per+' ='],bags*per,[['Apples in the bags.','Las manzanas de las bolsas.']],[String(bags*per),String(bags*per)]),
    SB.num(['Step 2: total =','Paso 2: total ='],bags*per+ex,[['Do not stop at step 1. Add the extra apples.','No te detengas en el paso 1. Suma las manzanas extra.']],[bags*per+' + '+ex+' = '+(bags*per+ex),bags*per+' + '+ex+' = '+(bags*per+ex)])]};
}

var CFG={"tm": 3, "day": 4, "gk": "g3-", "grade": {"en": "Grade 3", "es": "Grado 3"}, "img": "cumbre-planting-flag", "trail": {"en": "Array Arches", "es": "Arcos de arreglos"}, "topic": {"en": "Multiplying with arrays and equal groups", "es": "Multiplicar con arreglos y grupos iguales"}, "strategy": {"name": {"en": "Model table", "es": "Tabla de modelos"}, "steps": [{"en": "3 × 4 means 3 groups of 4.", "es": "3 × 4 significa 3 grupos de 4."}, {"en": "Draw an array: 3 rows, 4 in each row.", "es": "Dibuja un arreglo: 3 filas, 4 en cada fila."}, {"en": "Skip count: 4, 8, 12.", "es": "Cuenta saltando: 4, 8, 12."}, {"en": "Repeated addition: 4 + 4 + 4 = 12.", "es": "Suma repetida: 4 + 4 + 4 = 12."}, {"en": "Turn the array: 3 × 4 = 4 × 3.", "es": "Gira el arreglo: 3 × 4 = 4 × 3."}]}, "watch": [{"en": "4 × 6 = 24, not 10. Do not add the factors.", "es": "4 × 6 = 24, no 10. No sumes los factores."}, {"en": "Count the dots, not the rows.", "es": "Cuenta los puntos, no las filas."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
