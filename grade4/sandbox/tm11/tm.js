/* Grade 4 · Day 13 Trail marker · Data Den · Frequency tables, dot plots and stem-and-leaf plots. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'Count of 3',es:'Cantidad de 3'}),0,6,1,3)+SB.slider('b',T({en:'Count of 4',es:'Cantidad de 4'}),0,6,1,1)+SB.slider('c',T({en:'Count of 5',es:'Cantidad de 5'}),0,6,1,1)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var f=[SB.val(el,'a'),SB.val(el,'b'),SB.val(el,'c')], s='<svg viewBox="0 0 300 200" width="300" height="200" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="170" x2="280" y2="170" stroke="#1c2541" stroke-width="2"/>';
    [3,4,5].forEach(function(v,i){ var x=60+i*90; s+='<text x="'+x+'" y="192" font-size="15" text-anchor="middle" font-family="Lexend">'+v+'</text>'; for(var j=0;j<f[i];j++) s+='<circle cx="'+x+'" cy="'+(155-j*22)+'" r="8" fill="#f28a2e" stroke="#1c2541" stroke-width="1.5"/>'; });
    el.querySelector('#v').innerHTML=s+'</svg>';
    var n=f[0]+f[1]+f[2], tot=3*f[0]+4*f[1]+5*f[2];
    el.querySelector('#ro').innerHTML=T({en:'How many values (dots): ',es:'Cuántos valores (puntos): '})+f.join(' + ')+' = <b class="big">'+n+'</b><br>'+T({en:'Total of the values: ',es:'Total de los valores: '})+'3 × '+f[0]+' + 4 × '+f[1]+' + 5 × '+f[2]+' = <b>'+tot+'</b>'; }
  SB.bindSliders(el,['a','b','c'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var vals=[r.int(2,4),r.int(5,6),r.int(7,9)], data=[], cnt=[0,0,0]; for(var i=0;i<7;i++){ var j=r.int(0,2); data.push(vals[j]); cnt[j]++; } var t=r.int(0,2); if(cnt[t]===0){ data.push(vals[t]); cnt[t]=1; }
    return {q:{en:'Data: '+data.join(', ')+'. What is the frequency of '+vals[t]+'?',es:'Datos: '+data.join(', ')+'. ¿Cuál es la frecuencia de '+vals[t]+'?'}, steps:[
      SB.num(['Frequency of '+vals[t]+' =','Frecuencia de '+vals[t]+' ='],cnt[t],[['Cross out each '+vals[t]+' as you count it.','Tacha cada '+vals[t]+' al contarlo.']],[vals[t]+' appears '+cnt[t]+' times.',vals[t]+' aparece '+cnt[t]+' veces.']),
      SB.num(['Check: total number of values =','Comprueba: número total de valores ='],data.length,[['Add all the frequencies.','Suma todas las frecuencias.']],[cnt.join(' + ')+' = '+data.length,cnt.join(' + ')+' = '+data.length])]};
  }
  if (k===1){ var s=r.int(1,5), L=[]; while(L.length<4){ var x=r.int(0,9); if(L.indexOf(x)<0) L.push(x); } L.sort(); var pick=r.int(0,3);
    return {q:{en:'In a stem-and-leaf plot, stem '+s+' has leaves '+L.join(' ')+'. What value does the leaf '+L[pick]+' show?',es:'En un diagrama de tallo y hojas, el tallo '+s+' tiene las hojas '+L.join(' ')+'. ¿Qué valor muestra la hoja '+L[pick]+'?'}, visual:SB.table([{en:'Stem',es:'Tallo'},{en:'Leaf',es:'Hojas'}],[[s,L.join(' ')]]), steps:[
      SB.pick(r,[s+' | '+L[pick]+' means',s+' | '+L[pick]+' significa'],String(s*10+L[pick]),[String(s+L[pick])==String(s*10+L[pick])?'99':String(s+L[pick]),s+'.'+L[pick]],[['Stem = tens digit, leaf = ones digit.','Tallo = decenas, hoja = unidades.']],[s+' tens and '+L[pick]+' ones = '+(s*10+L[pick]),s+' decenas y '+L[pick]+' unidades = '+(s*10+L[pick])])]};
  }
  var base=r.int(2,5)*10, data2=[]; for(var q=0;q<8;q++) data2.push(base+r.int(-6,6)); data2.push(base); data2.sort(function(a,b){return a-b;}); var more=data2.filter(function(v){return v>base;}).length;
  return {q:{en:'Scores: '+data2.join(', ')+'. How many scores are more than '+base+'?',es:'Puntajes: '+data2.join(', ')+'. ¿Cuántos puntajes son más de '+base+'?'}, steps:[
    SB.fixed(['Does "more than '+base+'" include '+base+'?','¿"Más de '+base+'" incluye el '+base+'?'],[['no','no'],['yes','sí']],0,[['More than means bigger than.','Más de significa mayor que.']],['No: only scores bigger than '+base+'.','No: solo los puntajes mayores que '+base+'.']),
    SB.num(['How many =','Cuántos ='],more,[['Count the scores after '+base+'.','Cuenta los puntajes después del '+base+'.']],[String(more),String(more)])]};
}

var CFG={"tm": 11, "day": 13, "gk": "g4-", "grade": {"en": "Grade 4", "es": "Grado 4"}, "img": "cumbre-celebrating", "trail": {"en": "Data Den", "es": "Guarida de datos"}, "topic": {"en": "Frequency tables, dot plots and stem-and-leaf plots", "es": "Tablas de frecuencias, diagramas de puntos y de tallo y hojas"}, "strategy": {"name": {"en": "Data to table", "es": "De datos a tabla"}, "steps": [{"en": "Cross out each value as you tally it.", "es": "Tacha cada valor al marcarlo."}, {"en": "Write the frequency for each value.", "es": "Escribe la frecuencia de cada valor."}, {"en": "Check: the frequencies add up to the number of values.", "es": "Comprueba: las frecuencias suman el número de valores."}, {"en": "Stem-and-leaf: stem = tens, leaf = ones. 4 | 6 = 46.", "es": "Tallo y hojas: tallo = decenas, hoja = unidades. 4 | 6 = 46."}, {"en": "\"More than 30\" does not include 30.", "es": "\"Más de 30\" no incluye el 30."}]}, "watch": [{"en": "Count dots for \"how many\". Add values for a total.", "es": "Cuenta puntos para \"cuántos\". Suma valores para un total."}, {"en": "2 | 1 means 21, not 3 or 2.1.", "es": "2 | 1 significa 21, no 3 ni 2.1."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
