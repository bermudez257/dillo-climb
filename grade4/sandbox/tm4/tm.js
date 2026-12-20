/* Grade 4 · Day 5 Trail marker · Sum Springs · Adding and subtracting fractions, whole numbers and decimals. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('d',T({en:'Denominator',es:'Denominador'}),3,10,1,8)+SB.slider('a',T({en:'First numerator',es:'Primer numerador'}),1,5,1,3)+SB.slider('b',T({en:'Second numerator',es:'Segundo numerador'}),1,5,1,2)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var d=SB.val(el,'d'), a=SB.val(el,'a'), b=SB.val(el,'b'), s=a+b;
    el.querySelector('#v').innerHTML=SB.fbar(d,Math.min(a,d),{w:420,h:36})+'<div style="height:6px"></div>'+SB.fbar(d,Math.min(b,d),{w:420,h:36,color:'#fbb46b'})+'<div style="height:10px"></div>'+SB.fbar(d,Math.min(s,d),{w:420,h:36,color:'#2f4fa2'})+(s>d?'<div style="height:6px"></div>'+SB.fbar(d,s-d,{w:420,h:36,color:'#2f4fa2'}):'');
    el.querySelector('#ro').innerHTML=M('[['+a+'~'+d+']] + [['+b+'~'+d+']] = ')+'<b class="big">'+M('[['+s+'~'+d+']]')+'</b><br>'+T({en:'The pieces stay '+d+'ths. Only the count changes.',es:'Las partes siguen siendo de '+d+'. Solo cambia cuántas hay.'}); }
  SB.bindSliders(el,['d','a','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var d=r.int(4,12), a=r.int(1,d-1), b=r.int(1,d-1), sub=r.int(0,1)===1; if(sub&&a<=b){ var t=a; a=b; b=t; if(a===b) a=Math.min(d-1,a+1); if(a===b) b=a-1; }
    var v=sub?a-b:a+b, op=sub?' − ':' + ';
    return {q:{en:'Find [['+a+'~'+d+']]'+op+'[['+b+'~'+d+']].',es:'Halla [['+a+'~'+d+']]'+op+'[['+b+'~'+d+']].'}, steps:[
      SB.fixed(['The denominator of the answer is','El denominador de la respuesta es'],[String(d),String(2*d),String(sub?0:d+1)].filter(function(x,i,s){return s.indexOf(x)===i;}),0,[['Same size pieces: keep the denominator.','Partes del mismo tamaño: deja el denominador.']],['Keep '+d+'.','Deja '+d+'.']),
      SB.num(['Answer =','Respuesta ='],v/d,[[a+op+b+' = '+v+' pieces. Type a fraction like 5/8.',a+op+b+' = '+v+' partes. Escribe una fracción como 5/8.']],['[['+v+'~'+d+']]','[['+v+'~'+d+']]'],{show:v+'/'+d})]};
  }
  if (k===1){ var A=r.int(11,99)/10, B=r.int(101,999)/100, S=Math.round((A+B)*100)/100;
    return {q:{en:'Find '+A.toFixed(1)+' + '+B.toFixed(2)+'.',es:'Halla '+A.toFixed(1)+' + '+B.toFixed(2)+'.'}, steps:[
      SB.fixed(['Line up: write '+A.toFixed(1)+' as','Alinea: escribe '+A.toFixed(1)+' como'],[A.toFixed(2),'0'+A.toFixed(1),A.toFixed(1)+'1'],0,[['Add a zero so both have hundredths.','Agrega un cero para que los dos tengan centésimos.']],[A.toFixed(2)+' + '+B.toFixed(2),A.toFixed(2)+' + '+B.toFixed(2)]),
      SB.num(['Sum =','Suma ='],S,[['Add from the right. Estimate: '+Math.round(A)+' + '+Math.round(B)+'.','Suma desde la derecha. Estima: '+Math.round(A)+' + '+Math.round(B)+'.']],[S.toFixed(2),S.toFixed(2)],{tol:1e-6})]};
  }
  var X=r.int(3,9)*1000+r.int(0,9), Y=r.int(1000,X-500);
  return {q:{en:'Find '+SB.comma(X)+' − '+SB.comma(Y)+'.',es:'Halla '+SB.comma(X)+' − '+SB.comma(Y)+'.'}, steps:[
    SB.num(['Estimate: '+Math.round(X/1000)*1000+' − '+Math.round(Y/1000)*1000+' =','Estima: '+Math.round(X/1000)*1000+' − '+Math.round(Y/1000)*1000+' ='],Math.round(X/1000)*1000-Math.round(Y/1000)*1000,[['Round each to the nearest thousand.','Redondea cada uno al millar.']],[SB.comma(Math.round(X/1000)*1000-Math.round(Y/1000)*1000),SB.comma(Math.round(X/1000)*1000-Math.round(Y/1000)*1000)]),
    SB.num(['Difference =','Diferencia ='],X-Y,[['Line up the places and regroup across zeros.','Alinea los lugares y reagrupa a través de los ceros.']],[SB.comma(X)+' − '+SB.comma(Y)+' = '+SB.comma(X-Y),SB.comma(X)+' − '+SB.comma(Y)+' = '+SB.comma(X-Y)])]};
}

var CFG={"tm": 4, "day": 5, "gk": "g4-", "grade": {"en": "Grade 4", "es": "Grado 4"}, "img": "cumbre-standing", "trail": {"en": "Sum Springs", "es": "Manantial de sumas"}, "topic": {"en": "Adding and subtracting fractions, whole numbers and decimals", "es": "Sumar y restar fracciones, números enteros y decimales"}, "strategy": {"name": {"en": "Line-up table", "es": "Tabla de alinear"}, "steps": [{"en": "Same denominator: add or subtract the numerators. Keep the denominator.", "es": "Mismo denominador: suma o resta los numeradores. Deja el denominador."}, {"en": "Line up the places (or decimal points).", "es": "Alinea los lugares (o los puntos decimales)."}, {"en": "Add zeros so both decimals have the same places: 2.5 = 2.50.", "es": "Agrega ceros para que los dos decimales tengan los mismos lugares: 2.5 = 2.50."}, {"en": "Regroup when the top digit is smaller.", "es": "Reagrupa cuando el dígito de arriba es menor."}, {"en": "Estimate to check your answer.", "es": "Estima para comprobar tu respuesta."}]}, "watch": [{"en": "[[3~8]] + [[2~8]] = [[5~8]], not [[5~16]].", "es": "[[3~8]] + [[2~8]] = [[5~8]], no [[5~16]]."}, {"en": "2.5 + 1.38: line up the points, not the last digits.", "es": "2.5 + 1.38: alinea los puntos, no los últimos dígitos."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
