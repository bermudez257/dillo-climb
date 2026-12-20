/* Grade 3 · Day 8 Trail marker · Fraction Falls · Fractions, number lines and equivalent fractions. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('d',T({en:'Equal parts (bottom)',es:'Partes iguales (abajo)'}),2,8,1,4)+SB.slider('n',T({en:'Parts shaded (top)',es:'Partes sombreadas (arriba)'}),0,8,1,3)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var d=SB.val(el,'d'), n0=Math.min(SB.val(el,'n'),d);
    el.querySelector('#v').innerHTML=SB.fbar(d,n0,{w:440,h:40})+'<div style="height:6px"></div>'+SB.nl({min:0,max:1,step:1/d,lab:1,w:480,pts:[[n0/d,'#f28a2e','']]}).html;
    el.querySelector('#ro').innerHTML='<b class="big">'+M('[['+n0+'~'+d+']]')+'</b><br>'+T({en:d+' equal parts in the whole. '+n0+' shaded.',es:d+' partes iguales en el entero. '+n0+' sombreadas.'})+'<br>'+T({en:'Number line: '+d+' spaces from 0 to 1.',es:'Recta numérica: '+d+' espacios del 0 al 1.'}); }
  SB.bindSliders(el,['d','n'],draw); draw();
}
function gen(r){
  var k=r.int(0,2), d=r.pick([2,3,4,6,8]), n0=r.int(1,d-1);
  if (k===0) return {q:{en:'What fraction does the point show?',es:'¿Qué fracción muestra el punto?'}, visual:SB.nl({min:0,max:1,step:1/d,lab:1,w:440,pts:[[n0/d,'#f28a2e','']]}).html, steps:[
      SB.num(['Spaces from 0 to 1 (bottom number) =','Espacios del 0 al 1 (número de abajo) ='],d,[['Count the spaces, not the tick marks.','Cuenta los espacios, no las marcas.']],[d+' spaces',d+' espacios']),
      SB.num(['Spaces from 0 to the point (top number) =','Espacios del 0 al punto (número de arriba) ='],n0,[['Count the jumps from 0.','Cuenta los saltos desde el 0.']],['[['+n0+'~'+d+']]','[['+n0+'~'+d+']]'])]};
  if (k===1){ var b=r.pick([2,3,4]), a=r.int(1,b-1), m=b===4?2:r.pick([2,(b===2?4:2)]);
    return {q:{en:'Find the missing number: [['+a+'~'+b+']] = [[?~'+b*m+']]',es:'Halla el número que falta: [['+a+'~'+b+']] = [[?~'+b*m+']]'}, visual:SB.fbar(b,a,{w:400,h:34})+'<div style="height:6px"></div>'+SB.fbar(b*m,0,{w:400,h:34,color:'#2f4fa2'}), steps:[
      SB.num(['Each '+['','','half','third','fourth'][b]+' is split into how many parts?','¿En cuántas partes se divide cada '+['','','medio','tercio','cuarto'][b]+'?'],m,[[b+' × ? = '+b*m,b+' × ? = '+b*m]],[String(m),String(m)]),
      SB.num(['Missing number =','Número que falta ='],a*m,[['The same amount is shaded. Count the small parts.','Se sombrea la misma cantidad. Cuenta las partes pequeñas.']],['[['+a+'~'+b+']] = [['+a*m+'~'+b*m+']]','[['+a+'~'+b+']] = [['+a*m+'~'+b*m+']]'])]};
  }
  var cnt=r.int(2,d===2?3:d), un=[]; for(var i=0;i<cnt;i++) un.push('[[1~'+d+']]');
  return {q:{en:'Find '+un.join(' + ')+'.',es:'Halla '+un.join(' + ')+'.'}, steps:[
    SB.fixed(['The bottom number of the answer is','El número de abajo de la respuesta es'],[String(d),String(d*cnt),String(cnt)].filter(function(x,i,s){ return s.indexOf(x)===i; }),0,[['The size of the parts does not change.','El tamaño de las partes no cambia.']],['Keep '+d+'.','Deja '+d+'.']),
    SB.num(['How many parts in all?','¿Cuántas partes en total?'],cnt,[['Count the unit fractions.','Cuenta las fracciones unitarias.']],['[['+cnt+'~'+d+']]','[['+cnt+'~'+d+']]'])]};
}

var CFG={"tm": 6, "day": 8, "gk": "g3-", "grade": {"en": "Grade 3", "es": "Grado 3"}, "img": "cumbre-climbing", "trail": {"en": "Fraction Falls", "es": "Cascada de fracciones"}, "topic": {"en": "Fractions, number lines and equivalent fractions", "es": "Fracciones, rectas numéricas y fracciones equivalentes"}, "strategy": {"name": {"en": "Fraction strip table", "es": "Tabla de tiras de fracciones"}, "steps": [{"en": "The bottom number tells how many equal parts.", "es": "El número de abajo dice cuántas partes iguales."}, {"en": "The top number tells how many parts you have.", "es": "El número de arriba dice cuántas partes tienes."}, {"en": "Number line: count the spaces from 0 to 1.", "es": "Recta numérica: cuenta los espacios del 0 al 1."}, {"en": "[[1~4]] + [[1~4]] + [[1~4]] = [[3~4]].", "es": "[[1~4]] + [[1~4]] + [[1~4]] = [[3~4]]."}, {"en": "Equivalent fractions are at the same point: [[1~2]] = [[2~4]].", "es": "Las fracciones equivalentes están en el mismo punto: [[1~2]] = [[2~4]]."}]}, "watch": [{"en": "Count spaces, not tick marks.", "es": "Cuenta espacios, no marcas."}, {"en": "The parts must be equal.", "es": "Las partes deben ser iguales."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
