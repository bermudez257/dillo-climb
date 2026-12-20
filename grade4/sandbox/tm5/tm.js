/* Grade 4 · Day 6 Trail marker · Product Peak · Multiplying and one- and two-step problems. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'First factor',es:'Primer factor'}),11,39,1,23)+SB.slider('b',T({en:'Second factor',es:'Segundo factor'}),11,29,1,15)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b'), at=Math.floor(a/10)*10, ao=a-at, bt=Math.floor(b/10)*10, bo=b-bt;
    el.querySelector('#v').innerHTML=SB.table(['×',String(at),String(ao)],[[String(bt),'<b>'+at*bt+'</b>','<b>'+ao*bt+'</b>'],[String(bo),'<b>'+at*bo+'</b>','<b>'+ao*bo+'</b>']],'big');
    el.querySelector('#ro').innerHTML=a+' × '+b+'<br>'+at*bt+' + '+ao*bt+' + '+at*bo+' + '+ao*bo+' = <b class="big">'+SB.comma(a*b)+'</b><br>'+T({en:'Four boxes, four partial products.',es:'Cuatro cajas, cuatro productos parciales.'}); }
  SB.bindSliders(el,['a','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var x=r.int(11,99), m=r.pick([10,100]);
    return {q:{en:'Find '+x+' × '+m+'.',es:'Halla '+x+' × '+m+'.'}, steps:[
      SB.num(['How many places does each digit move left?','¿Cuántos lugares se mueve cada dígito a la izquierda?'],m===10?1:2,[['× 10: one place. × 100: two places.','× 10: un lugar. × 100: dos lugares.']],[m===10?'1':'2',m===10?'1':'2']),
      SB.num(['Product =','Producto ='],x*m,[['Write '+(m===10?'one zero':'two zeros')+' at the end.','Escribe '+(m===10?'un cero':'dos ceros')+' al final.']],[SB.comma(x*m),SB.comma(x*m)])]};
  }
  if (k===1){ var a=r.int(12,49), b=r.int(12,29); if(a%10===0) a++; if(b%10===0) b++; var at=Math.floor(a/10)*10, ao=a%10, bt=Math.floor(b/10)*10, bo=b%10;
    return {q:{en:'Find '+a+' × '+b+' with an area model.',es:'Halla '+a+' × '+b+' con un modelo de área.'}, visual:SB.table(['×',String(at),String(ao)],[[String(bt),'?','?'],[String(bo),'?','?']]), steps:[
      SB.num([at+' × '+bt+' =',at+' × '+bt+' ='],at*bt,[['Tens × tens.','Decenas × decenas.']],[String(at*bt),String(at*bt)]),
      SB.num(['Other boxes: '+ao+' × '+bt+' + '+at+' × '+bo+' + '+ao+' × '+bo+' =','Otras cajas: '+ao+' × '+bt+' + '+at+' × '+bo+' + '+ao+' × '+bo+' ='],ao*bt+at*bo+ao*bo,[['Find each one, then add.','Halla cada una y suma.']],[ao*bt+' + '+at*bo+' + '+ao*bo+' = '+(ao*bt+at*bo+ao*bo),ao*bt+' + '+at*bo+' + '+ao*bo+' = '+(ao*bt+at*bo+ao*bo)]),
      SB.num(['Product =','Producto ='],a*b,[['Add all four partial products.','Suma los cuatro productos parciales.']],[at*bt+' + '+(ao*bt+at*bo+ao*bo)+' = '+a*b,at*bt+' + '+(ao*bt+at*bo+ao*bo)+' = '+a*b])]};
  }
  var g=r.int(3,9), per=r.int(12,25), ex=r.int(4,15);
  return {q:{en:'A class buys '+g+' packs of '+per+' pencils. Then they get '+ex+' more pencils. How many pencils do they have now?',es:'Una clase compra '+g+' paquetes de '+per+' lápices. Luego reciben '+ex+' lápices más. ¿Cuántos lápices tienen ahora?'}, steps:[
    SB.num(['Step 1: '+g+' × '+per+' =','Paso 1: '+g+' × '+per+' ='],g*per,[['Find the pencils in the packs first.','Primero halla los lápices de los paquetes.']],[String(g*per),String(g*per)]),
    SB.num(['Step 2: total =','Paso 2: total ='],g*per+ex,[['Do not stop at step 1. Add the extra pencils.','No te detengas en el paso 1. Suma los lápices extra.']],[g*per+' + '+ex+' = '+(g*per+ex),g*per+' + '+ex+' = '+(g*per+ex)])]};
}

var CFG={"tm": 5, "day": 6, "gk": "g4-", "grade": {"en": "Grade 4", "es": "Grado 4"}, "img": "cumbre-thinking", "trail": {"en": "Product Peak", "es": "Pico de productos"}, "topic": {"en": "Multiplying and one- and two-step problems", "es": "Multiplicar y problemas de uno y dos pasos"}, "strategy": {"name": {"en": "Area model table", "es": "Tabla del modelo de área"}, "steps": [{"en": "× 10: each digit moves one place left. × 100: two places.", "es": "× 10: cada dígito se mueve un lugar a la izquierda. × 100: dos lugares."}, {"en": "Break each factor apart by place value: 23 = 20 + 3.", "es": "Separa cada factor por valor posicional: 23 = 20 + 3."}, {"en": "Find every partial product (four boxes for 2-digit × 2-digit).", "es": "Halla cada producto parcial (cuatro cajas para 2 dígitos × 2 dígitos)."}, {"en": "Add the partial products.", "es": "Suma los productos parciales."}, {"en": "Two-step problem: find the first answer, then use it.", "es": "Problema de dos pasos: halla la primera respuesta y luego úsala."}]}, "watch": [{"en": "23 × 15 = 345, not 215. Use all four boxes.", "es": "23 × 15 = 345, no 215. Usa las cuatro cajas."}, {"en": "Do not stop after step 1.", "es": "No te detengas después del paso 1."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
