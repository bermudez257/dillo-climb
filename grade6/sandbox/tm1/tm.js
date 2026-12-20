/* Grade 6 · Day 2 Trail marker · Integer Icefall · Ordering rational numbers and integer operations. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'First number',es:'Primer número'}),-10,10,1,-6)+SB.slider('b',T({en:'Add',es:'Suma'}),-10,10,1,4)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b'), s=a+b;
    el.querySelector('#v').innerHTML=SB.nl({min:-20,max:20,step:1,lab:5,w:520,pts:[[a,'#2f4fa2',n(a)],[s,'#f28a2e',n(s)]],jumps:b?[[a,s,'#f28a2e',(b>0?'+':'')+n(b)]]:[]}).html;
    el.querySelector('#ro').innerHTML=n(a)+' + '+pn(b)+' = <b class="big">'+n(s)+'</b><br>|'+n(a)+'| = '+Math.abs(a)+' · |'+n(b)+'| = '+Math.abs(b)+'<br>'+(a<b?n(a)+' &lt; '+n(b):a>b?n(a)+' &gt; '+n(b):n(a)+' = '+n(b))+' '+T({en:'(farther right is greater)',es:'(más a la derecha es mayor)'}); }
  SB.bindSliders(el,['a','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var a=r.nz(-15,15), b=r.nz(-15,15), s=a+b, diff=(a>0)!==(b>0);
    return {q:{en:'Find '+n(a)+' + '+pn(b)+'.',es:'Halla '+n(a)+' + '+pn(b)+'.'}, steps:[
      SB.fixed(['The signs are','Los signos son'],[['the same','iguales'],['different','diferentes']],diff?1:0,[['Look at each number: positive or negative?','Mira cada número: ¿positivo o negativo?']],[diff?'Different: subtract the absolute values.':'Same: add the absolute values.',diff?'Diferentes: resta los valores absolutos.':'Iguales: suma los valores absolutos.']),
      SB.num(['Value =','Valor ='],s,[[diff?'Take the sign of the number farther from 0.':'Keep the sign.',diff?'Usa el signo del número más lejos del 0.':'Deja el signo.']],[n(a)+' + '+pn(b)+' = '+n(s),n(a)+' + '+pn(b)+' = '+n(s)])]};
  }
  if (k===1){ var x=r.nz(-9,9), y=r.nz(-9,9), div=r.int(0,1)===1, p=x*y;
    var q=div?n(p)+' ÷ '+pn(x):n(x)+' × '+pn(y), v=div?y:p;
    return {q:{en:'Find '+q+'.',es:'Halla '+q+'.'}, steps:[
      SB.fixed(['Sign of the answer?','¿Signo de la respuesta?'],[['positive','positivo'],['negative','negativo']],v>0?0:1,[['Same signs → positive. Different → negative.','Iguales → positivo. Diferentes → negativo.']],[v>0?'Same signs: positive.':'Different signs: negative.',v>0?'Signos iguales: positivo.':'Signos diferentes: negativo.']),
      SB.num(['Value =','Valor ='],v,[[div?Math.abs(p)+' ÷ '+Math.abs(x)+' = '+Math.abs(y):Math.abs(x)+' × '+Math.abs(y)+' = '+Math.abs(p),div?Math.abs(p)+' ÷ '+Math.abs(x)+' = '+Math.abs(y):Math.abs(x)+' × '+Math.abs(y)+' = '+Math.abs(p)]],[q+' = '+n(v),q+' = '+n(v)])]};
  }
  var a2=-r.int(1,9), b2=-r.int(1,9); while(b2===a2) b2=-r.int(1,9); var c2=r.int(0,5);
  var opts=[n(a2),n(b2),String(c2)], sorted=[a2,b2,c2].slice().sort(function(x,y){return x-y;});
  return {q:{en:'Order from least to greatest: '+opts.join(', ')+'.',es:'Ordena de menor a mayor: '+opts.join(', ')+'.'}, steps:[
    SB.fixed(['Which number is the least?','¿Cuál número es el menor?'],opts,opts.indexOf(n(sorted[0])),[['On a number line, the least is farthest left. For negatives, the bigger absolute value is less.','En la recta numérica, el menor está más a la izquierda. En los negativos, el de mayor valor absoluto es menor.']],[n(sorted[0])+' is farthest left.',n(sorted[0])+' está más a la izquierda.']),
    SB.fixed(['Which number is in the middle?','¿Cuál número va en medio?'],opts,opts.indexOf(n(sorted[1])),[['Compare the other two.','Compara los otros dos.']],['Order: '+sorted.map(n).join(' &lt; '),'Orden: '+sorted.map(n).join(' &lt; ')])]};
}

var CFG={"tm": 1, "day": 2, "gk": "g6-", "grade": {"en": "Grade 6", "es": "Grado 6"}, "img": "cumbre-thinking", "trail": {"en": "Integer Icefall", "es": "Cascada de hielo de enteros"}, "topic": {"en": "Ordering rational numbers and integer operations", "es": "Ordenar números racionales y operaciones con enteros"}, "strategy": {"name": {"en": "Sign-rule table", "es": "Tabla de reglas de signos"}, "steps": [{"en": "On a number line, numbers get greater to the right. −3 &gt; −5.", "es": "En la recta numérica, los números aumentan hacia la derecha. −3 &gt; −5."}, {"en": "Add, same signs: add and keep the sign. Different signs: subtract and take the sign of the bigger one.", "es": "Suma, signos iguales: suma y deja el signo. Signos diferentes: resta y usa el signo del mayor."}, {"en": "Subtract: add the opposite. 4 − (−6) = 4 + 6.", "es": "Resta: suma el opuesto. 4 − (−6) = 4 + 6."}, {"en": "Multiply or divide: same signs → positive, different signs → negative.", "es": "Multiplica o divide: signos iguales → positivo, diferentes → negativo."}, {"en": "Absolute value is distance from 0. It is never negative.", "es": "El valor absoluto es la distancia al 0. Nunca es negativo."}]}, "watch": [{"en": "−1 &gt; −4. The number closer to 0 is greater when both are negative.", "es": "−1 &gt; −4. Si los dos son negativos, el más cerca del 0 es mayor."}, {"en": "−9 + 4 = −5, not −13.", "es": "−9 + 4 = −5, no −13."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
