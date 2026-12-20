/* Grade 6 · Day 11 Trail marker · Data Dunes · Data displays and statistical questions. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var data=[9,2,13,5,7,12,4];
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl"><button class="btn sm" id="nw">'+T({en:'New data',es:'Datos nuevos'})+'</button><div id="ro" class="readout"></div></div></div>';
  function q(a){ var m=Math.floor(a.length/2); return a.length%2?a[m]:(a[m-1]+a[m])/2; }
  function draw(){ var s=data.slice().sort(function(a,b){return a-b;}), m=Math.floor(s.length/2), lo=s.slice(0,m), hi=s.slice(s.length%2?m+1:m);
    var v=[s[0],q(lo),q(s),q(hi),s[s.length-1]];
    el.querySelector('#v').innerHTML='<div style="font-size:18px;margin:8px 0">'+T({en:'Data',es:'Datos'})+': '+data.join(', ')+'</div><div style="font-size:18px;margin:8px 0">'+T({en:'Ordered',es:'Ordenados'})+': '+s.map(function(x,i){ var c=(s.length%2&&i===m)?'#c2410c':'#1c2541'; return '<b style="color:'+c+'">'+x+'</b>';}).join(', ')+'</div>';
    el.querySelector('#ro').innerHTML='min = '+v[0]+'<br>Q1 = '+n(v[1])+'<br>'+T({en:'median',es:'mediana'})+' = <b>'+n(v[2])+'</b><br>Q3 = '+n(v[3])+'<br>max = '+v[4]; }
  el.querySelector('#nw').onclick=function(){ var c=5+Math.floor(Math.random()*5); data=[]; for(var i=0;i<c;i++) data.push(1+Math.floor(Math.random()*20)); draw(); };
  draw();
}
function gen(r){
  if (r.int(0,2)>0){ var c=r.pick([5,7,9]), d=[]; for (var i=0;i<c;i++) d.push(r.int(1,30)); var s=d.slice().sort(function(a,b){return a-b;}), m=Math.floor(c/2), lo=s.slice(0,m), hi=s.slice(m+1);
    var md=function(a){ var k=Math.floor(a.length/2); return a.length%2?a[k]:(a[k-1]+a[k])/2; };
    return {q:{en:'Data: '+d.join(', ')+'.',es:'Datos: '+d.join(', ')+'.'}, steps:[
      SB.num(['Order the data. The minimum is','Ordena los datos. El mínimo es'],s[0],[['Order: '+s.join(', '),'Orden: '+s.join(', ')]],['Ordered: '+s.join(', '),'Ordenados: '+s.join(', ')]),
      SB.num(['Median =','Mediana ='],s[m],[['The middle of '+c+' values is value number '+(m+1)+'.','El medio de '+c+' datos es el dato número '+(m+1)+'.']],['Median = '+s[m],'Mediana = '+s[m]]),
      SB.num(['Q1 (middle of the lower half) =','Q1 (medio de la mitad inferior) ='],md(lo),[['Lower half: '+lo.join(', '),'Mitad inferior: '+lo.join(', ')]],['Q1 = '+n(md(lo)),'Q1 = '+n(md(lo))])]};
  }
  var stat=r.int(0,1)===1, Q=stat?r.pick([['How many hours do students in my class sleep?','¿Cuántas horas duermen los estudiantes de mi clase?'],['How tall are the sixth graders at my school?','¿Cuánto miden los estudiantes de sexto grado de mi escuela?']]):r.pick([['How tall is my teacher?','¿Cuánto mide mi maestra?'],['How many days are in May?','¿Cuántos días tiene mayo?']]);
  return {q:{en:'"'+Q[0]+'"',es:'"'+Q[1]+'"'}, steps:[
    SB.fixed(['Will the answers vary?','¿Las respuestas van a variar?'],[['Yes','Sí'],['No','No']],stat?0:1,[['Is there one answer or many different data values?','¿Hay una respuesta o muchos datos diferentes?']],[stat?'Many different answers.':'Only one answer.',stat?'Muchas respuestas diferentes.':'Una sola respuesta.']),
    SB.fixed(['Is it a statistical question?','¿Es una pregunta estadística?'],[['Yes','Sí'],['No','No']],stat?0:1,[['A statistical question expects variability.','Una pregunta estadística espera variabilidad.']],[stat?'Yes: the answers vary.':'No: there is one answer.',stat?'Sí: las respuestas varían.':'No: hay una sola respuesta.'])]};
}

var CFG={"tm": 9, "day": 11, "gk": "g6-", "grade": {"en": "Grade 6", "es": "Grado 6"}, "img": "cumbre-thinking", "trail": {"en": "Data Dunes", "es": "Dunas de datos"}, "topic": {"en": "Data displays and statistical questions", "es": "Gráficas de datos y preguntas estadísticas"}, "strategy": {"name": {"en": "Five-number steps", "es": "Pasos de los cinco números"}, "steps": [{"en": "Order the data from least to greatest.", "es": "Ordena los datos de menor a mayor."}, {"en": "Minimum and maximum: the ends.", "es": "Mínimo y máximo: los extremos."}, {"en": "Median: the middle value (or halfway between the two middle values).", "es": "Mediana: el valor del medio (o la mitad entre los dos del medio)."}, {"en": "Q1: middle of the lower half. Q3: middle of the upper half.", "es": "Q1: el medio de la mitad inferior. Q3: el medio de la mitad superior."}, {"en": "A statistical question expects answers that vary.", "es": "Una pregunta estadística espera respuestas que varían."}]}, "watch": [{"en": "Order the data before finding the median.", "es": "Ordena los datos antes de hallar la mediana."}, {"en": "A histogram bar is an interval, not one exact value.", "es": "Una barra del histograma es un intervalo, no un valor exacto."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
