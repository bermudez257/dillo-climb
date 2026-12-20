/* Grade 7 · Day 2 Trail marker · Rational Rapids · Rational number operations. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'Start',es:'Inicio'}),-8,8,0.5,-3.5)+SB.slider('b',T({en:'Add',es:'Suma'}),-8,8,0.5,5)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b'), s=a+b;
    el.querySelector('#v').innerHTML=SB.nl({min:-12,max:12,step:1,lab:2,w:520,pts:[[a,'#2f4fa2',n(a)],[s,'#f28a2e',n(s)]],jumps:b?[[a,s,'#f28a2e',(b>0?'+':'')+n(b)]]:[]}).html;
    var same=(a>=0)===(b>=0)||a===0||b===0;
    el.querySelector('#ro').innerHTML=n(a)+' + '+pn(b)+' = <b class="big">'+n(s)+'</b><br>'+(same?T({en:'Same signs: add the absolute values, keep the sign.',es:'Signos iguales: suma los valores absolutos y deja el signo.'}):T({en:'Different signs: subtract the absolute values ('+n(Math.max(Math.abs(a),Math.abs(b)))+' − '+n(Math.min(Math.abs(a),Math.abs(b)))+'), take the sign of the bigger one.',es:'Signos diferentes: resta los valores absolutos ('+n(Math.max(Math.abs(a),Math.abs(b)))+' − '+n(Math.min(Math.abs(a),Math.abs(b)))+') y usa el signo del mayor.'}))+'<br>'+T({en:'Moving right adds; moving left subtracts.',es:'Mover a la derecha suma; a la izquierda resta.'}); }
  SB.bindSliders(el,['a','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var a=-r.int(2,15)-r.pick([0,0.5,0.25]), b=r.int(2,15)+r.pick([0,0.5,0.75]); if(r.int(0,1)) {var t=a;a=b;b=t;} var s=a+b;
    return {q:{en:'Find '+n(a)+' + '+pn(b)+'.',es:'Halla '+n(a)+' + '+pn(b)+'.'}, steps:[
      SB.fixed(['Are the signs the same or different?','¿Los signos son iguales o diferentes?'],[['same','iguales'],['different','diferentes']],1,[['One is negative and one is positive.','Uno es negativo y otro positivo.']],['Different signs: subtract the absolute values.','Signos diferentes: resta los valores absolutos.']),
      SB.fixed(['The answer is','La respuesta es'],[['positive','positiva'],['negative','negativa']],s>0?0:1,[['Which number is farther from 0?','¿Qué número está más lejos del 0?']],[(s>0?'The positive number':'The negative number')+' is farther from 0.',(s>0?'El número positivo':'El número negativo')+' está más lejos del 0.']),
      SB.num(['Value =','Valor ='],s,[['|'+n(Math.abs(a))+'| and |'+n(Math.abs(b))+'|: subtract the smaller from the bigger.','|'+n(Math.abs(a))+'| y |'+n(Math.abs(b))+'|: resta el menor del mayor.']],[n(a)+' + '+pn(b)+' = '+n(s),n(a)+' + '+pn(b)+' = '+n(s)])]};
  }
  if (k===1){ var p=r.pick([1,2,3,4,5]), q=r.pick([2,3,4,5,6,8]), c=r.pick([2,3,4,6,8,10,12]), neg1=r.int(0,1)===1, neg2=r.int(0,1)===1;
    var A=(neg1?'−':'')+'[['+p+'~'+q+']]', B=(neg2?'(−'+c+')':String(c)), v=(neg1!==neg2?-1:1)*p*c/q;
    return {q:{en:'Find '+A+' × '+B+'.',es:'Halla '+A+' × '+B+'.'}, steps:[
      SB.fixed(['Sign of the product?','¿Signo del producto?'],[['positive','positivo'],['negative','negativo']],v>0?0:1,[['Same signs → positive. Different → negative.','Iguales → positivo. Diferentes → negativo.']],[(neg1===neg2?'Same':'Different')+' signs, so '+(v>0?'positive':'negative')+'.','Signos '+(neg1===neg2?'iguales':'diferentes')+', así que '+(v>0?'positivo':'negativo')+'.']),
      SB.num(['Value =','Valor ='],v,[['[['+p+'~'+q+']] of '+c+' = '+c+' ÷ '+q+' × '+p+'. Type a fraction like 5/2 if needed.','[['+p+'~'+q+']] de '+c+' = '+c+' ÷ '+q+' × '+p+'. Escribe una fracción como 5/2 si hace falta.']],[A+' × '+B+' = '+F(v*q,q),A+' × '+B+' = '+F(v*q,q)],{show:F(v*q,q)})]};
  }
  var p2=r.pick([1,2,3,4,5]), q2=r.pick([2,3,4,5,6]), p3=r.pick([1,2,3]), q3=r.pick([2,3,4,5]), ng=r.int(0,1)===1;
  var val=(ng?-1:1)*(p2*q3)/(q2*p3);
  return {q:{en:'Find '+(ng?'−':'')+'[['+p2+'~'+q2+']] ÷ [['+p3+'~'+q3+']].',es:'Halla '+(ng?'−':'')+'[['+p2+'~'+q2+']] ÷ [['+p3+'~'+q3+']].'}, steps:[
    SB.pick(r,['Dividing by [['+p3+'~'+q3+']] is the same as multiplying by','Dividir entre [['+p3+'~'+q3+']] es lo mismo que multiplicar por'],'[['+q3+'~'+p3+']]',['[['+p3+'~'+q3+']]','−[['+q3+'~'+p3+']]','[['+p3+'~'+(q3+1)+']]'],[['Flip the second fraction: the reciprocal.','Invierte la segunda fracción: el recíproco.']],['The reciprocal of [['+p3+'~'+q3+']] is [['+q3+'~'+p3+']].','El recíproco de [['+p3+'~'+q3+']] es [['+q3+'~'+p3+']].']),
    SB.num(['Value =','Valor ='],val,[['Multiply tops and bottoms: [['+p2+' × '+q3+'~'+q2+' × '+p3+']]. Keep the sign.','Multiplica arriba y abajo: [['+p2+' × '+q3+'~'+q2+' × '+p3+']]. Conserva el signo.']],['= '+(ng?'−':'')+'[['+p2*q3+'~'+q2*p3+']] = '+F(Math.round(val*q2*p3),q2*p3),'= '+(ng?'−':'')+'[['+p2*q3+'~'+q2*p3+']] = '+F(Math.round(val*q2*p3),q2*p3)],{show:F(Math.round(val*q2*p3),q2*p3)})]};
}

var CFG={"tm": 1, "day": 2, "gk": "g7-", "grade": {"en": "Grade 7", "es": "Grado 7"}, "img": "cumbre-thinking", "trail": {"en": "Rational Rapids", "es": "Rápidos racionales"}, "topic": {"en": "Rational number operations", "es": "Operaciones con números racionales"}, "strategy": {"name": {"en": "Sign-rule table", "es": "Tabla de reglas de signos"}, "steps": [{"en": "Add, same signs: add the absolute values, keep the sign.", "es": "Suma, signos iguales: suma los valores absolutos y deja el signo."}, {"en": "Add, different signs: subtract the absolute values, take the sign of the bigger one.", "es": "Suma, signos diferentes: resta los valores absolutos y usa el signo del mayor."}, {"en": "Subtract: add the opposite. 3 − (−5) = 3 + 5.", "es": "Resta: suma el opuesto. 3 − (−5) = 3 + 5."}, {"en": "Multiply or divide: same signs → positive, different signs → negative.", "es": "Multiplica o divide: signos iguales → positivo, signos diferentes → negativo."}, {"en": "Divide fractions: multiply by the reciprocal. [[2~3]] ÷ [[1~4]] = [[2~3]] × [[4~1]].", "es": "Divide fracciones: multiplica por el recíproco. [[2~3]] ÷ [[1~4]] = [[2~3]] × [[4~1]]."}]}, "watch": [{"en": "−9 + 4 = −5, not −13. Different signs → subtract.", "es": "−9 + 4 = −5, no −13. Signos diferentes → resta."}, {"en": "A loss, a drop or below sea level needs a negative answer.", "es": "Una pérdida, una bajada o bajo el nivel del mar necesita respuesta negativa."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
