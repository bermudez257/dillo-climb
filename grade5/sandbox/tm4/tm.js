/* Grade 5 · Day 5 Trail marker · Quotient Creek · Dividing whole numbers and decimals. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('d',T({en:'Divisor',es:'Divisor'}),12,48,1,24)+SB.slider('q',T({en:'Quotient',es:'Cociente'}),11,59,1,38)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var d=SB.val(el,'d'), q=SB.val(el,'q'), N=d*q, t=Math.floor(q/10)*10, u=q-t;
    el.querySelector('#v').innerHTML=SB.table([{en:'Step',es:'Paso'},{en:'Chunk',es:'Parte'},{en:'Left',es:'Queda'}],[[1,d+' × '+t+' = '+SB.comma(d*t),SB.comma(N)+' − '+SB.comma(d*t)+' = '+SB.comma(N-d*t)],[2,d+' × '+u+' = '+SB.comma(d*u),SB.comma(N-d*t)+' − '+SB.comma(d*u)+' = 0']]);
    el.querySelector('#ro').innerHTML=SB.comma(N)+' ÷ '+d+' = '+t+' + '+u+' = <b class="big">'+q+'</b><br>'+T({en:'Check: ',es:'Comprueba: '})+d+' × '+q+' = '+SB.comma(N); }
  SB.bindSliders(el,['d','q'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var d=r.int(12,48), q=r.int(21,89); if(q%10===0) q++; var N=d*q, t=Math.floor(q/10)*10;
    return {q:{en:'Find '+SB.comma(N)+' ÷ '+d+'.',es:'Halla '+SB.comma(N)+' ÷ '+d+'.'}, steps:[
      SB.num(['First chunk: '+d+' × '+t+' =','Primera parte: '+d+' × '+t+' ='],d*t,[['Use a friendly multiple of 10.','Usa un múltiplo de 10 fácil.']],[SB.comma(d*t),SB.comma(d*t)]),
      SB.num(['Left: '+SB.comma(N)+' − '+SB.comma(d*t)+' =','Queda: '+SB.comma(N)+' − '+SB.comma(d*t)+' ='],N-d*t,[['Subtract.','Resta.']],[SB.comma(N-d*t)+' = '+d+' × '+(q-t),SB.comma(N-d*t)+' = '+d+' × '+(q-t)]),
      SB.num(['Quotient =','Cociente ='],q,[['Add the chunks: '+t+' + '+(q-t)+'.','Suma las partes: '+t+' + '+(q-t)+'.']],[t+' + '+(q-t)+' = '+q,t+' + '+(q-t)+' = '+q])]};
  }
  if (k===1){ var d2=r.int(3,9), q2=r.int(11,99)/r.pick([10,100]), N2=Math.round(d2*q2*100)/100, mon=r.int(0,1)===1;
    var s=mon?SB.money(N2):String(N2), ans=mon?SB.money(q2):String(q2);
    return {q:{en:'Find '+s+' ÷ '+d2+'.',es:'Halla '+s+' ÷ '+d2+'.'}, steps:[
      SB.pick(r,['Estimate: the quotient is about','Estima: el cociente es aproximadamente'],String(Math.round(q2)),[String(Math.round(q2)*10||10),String(Math.round(q2)*100||100)],[['Round '+N2+' and divide by '+d2+'.','Redondea '+N2+' y divide entre '+d2+'.']],['About '+Math.round(q2)+', so the decimal point goes after the ones.','Aproximadamente '+Math.round(q2)+', así que el punto va después de las unidades.']),
      SB.num(['Quotient =','Cociente ='],q2,[['Divide as whole numbers, then put the point right above the point in the dividend.','Divide como enteros y pon el punto justo arriba del punto del dividendo.']],[s+' ÷ '+d2+' = '+ans,s+' ÷ '+d2+' = '+ans],{tol:1e-6})]};
  }
  var c=r.pick([12,15,18,24,30,36]), P=c*r.int(4,12)+r.int(1,c-1), f=Math.floor(P/c), rm=P-f*c;
  return {q:{en:P+' hikers ride vans. Each van holds '+c+'. How many vans are needed?',es:P+' excursionistas van en camionetas. En cada camioneta caben '+c+'. ¿Cuántas camionetas se necesitan?'}, steps:[
    SB.num([P+' ÷ '+c+' = ___ R'+rm,P+' ÷ '+c+' = ___ R'+rm],f,[['How many full groups of '+c+'?','¿Cuántos grupos completos de '+c+'?']],[P+' ÷ '+c+' = '+f+' R'+rm,P+' ÷ '+c+' = '+f+' R'+rm]),
    SB.fixed(['The '+rm+' hikers left over','Los '+rm+' que sobran'],[['need one more van','necesitan otra camioneta'],['can stay home','pueden quedarse'],['make a decimal: '+f+'.'+rm,'son un decimal: '+f+'.'+rm]],0,[['Every hiker needs a seat.','Cada excursionista necesita un asiento.']],['Round up: one more van.','Redondea hacia arriba: una camioneta más.']),
    SB.num(['Vans needed =','Camionetas necesarias ='],f+1,[[f+' + 1','  '+f+' + 1']],[String(f+1),String(f+1)])]};
}

var CFG={"tm": 4, "day": 5, "gk": "g5-", "grade": {"en": "Grade 5", "es": "Grado 5"}, "img": "cumbre-standing", "trail": {"en": "Quotient Creek", "es": "Arroyo de cocientes"}, "topic": {"en": "Dividing whole numbers and decimals", "es": "Dividir números enteros y decimales"}, "strategy": {"name": {"en": "Partial quotients table", "es": "Tabla de cocientes parciales"}, "steps": [{"en": "Take a friendly chunk: 24 × 30 = 720.", "es": "Toma una parte fácil: 24 × 30 = 720."}, {"en": "Subtract and see what is left.", "es": "Resta y mira cuánto queda."}, {"en": "Take more chunks until what is left is smaller than the divisor.", "es": "Toma más partes hasta que lo que queda sea menor que el divisor."}, {"en": "Add the chunks. That is the quotient.", "es": "Suma las partes. Ese es el cociente."}, {"en": "Ask: what does the remainder mean? Sometimes you round up.", "es": "Pregunta: ¿qué significa el residuo? A veces se redondea hacia arriba."}]}, "watch": [{"en": "26 R2 is not 26.2.", "es": "26 R2 no es 26.2."}, {"en": "3,150 ÷ 35 = 90, not 9. Keep the zero.", "es": "3,150 ÷ 35 = 90, no 9. Deja el cero."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
