/* Grade 3 · Day 9 Trail marker · Compare Crossing · Comparing fractions and sharing fairly. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'First bottom number',es:'Primer número de abajo'}),2,8,1,3)+SB.slider('b',T({en:'Second bottom number',es:'Segundo número de abajo'}),2,8,1,8)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b');
    el.querySelector('#v').innerHTML=SB.fbar(a,1,{w:440,h:40})+'<div style="height:8px"></div>'+SB.fbar(b,1,{w:440,h:40,color:'#2f4fa2'});
    el.querySelector('#ro').innerHTML='<b class="big">'+M('[[1~'+a+']] '+(a<b?'&gt;':a>b?'&lt;':'=')+' [[1~'+b+']]')+'</b><br>'+(a===b?T({en:'Same size parts.',es:'Partes del mismo tamaño.'}):T({en:'Fewer parts in the whole → bigger parts.',es:'Menos partes en el entero → partes más grandes.'})); }
  SB.bindSliders(el,['a','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k<2){ var same=k===0, x, y, big;
    if (same){ var d=r.pick([3,4,6,8]), p=r.int(1,d-1), q=r.int(1,d-1); while(q===p) q=r.int(1,d-1); x='[['+p+'~'+d+']]'; y='[['+q+'~'+d+']]'; big=p>q; }
    else { var nn=r.int(1,2), ds=[2,3,4,6,8].filter(function(v){ return v>nn; }), d1=r.pick(ds), d2=r.pick(ds); while(d2===d1) d2=r.pick(ds); x='[['+nn+'~'+d1+']]'; y='[['+nn+'~'+d2+']]'; big=d1<d2; }
    return {q:{en:'Compare '+x+' and '+y+'.',es:'Compara '+x+' y '+y+'.'}, steps:[
      SB.fixed(['They have the same','Tienen el mismo número'],[['bottom number','abajo'],['top number','arriba']],same?0:1,[['Look at the top numbers and the bottom numbers.','Mira los números de arriba y de abajo.']],[same?'Same bottom: same size parts.':'Same top: same number of parts.',same?'Mismo número abajo: partes del mismo tamaño.':'Mismo número arriba: la misma cantidad de partes.']),
      SB.fixed([x+' ___ '+y,x+' ___ '+y],['&gt;','&lt;','='],big?0:1,[[same?'More parts is greater.':'A smaller bottom number means bigger parts.',same?'Más partes es mayor.':'Un número menor abajo significa partes más grandes.']],[x+(big?' &gt; ':' &lt; ')+y,x+(big?' &gt; ':' &lt; ')+y])]};
  }
  var f=r.pick([2,3,4,6,8]), p2=r.int(1,f-1);
  return {q:{en:p2+' pizzas are shared fairly by '+f+' friends. How much does each friend get?',es:'Se reparten '+p2+' pizzas en partes iguales entre '+f+' amigos. ¿Cuánto recibe cada amigo?'}, steps:[
    SB.pick(r,['Each friend gets','Cada amigo recibe'],'[['+p2+'~'+f+']]',['[['+f+'~'+p2+']]','[[1~'+(f+p2)+']]'],[['Pizzas on top, people on the bottom.','Pizzas arriba, personas abajo.']],['[['+p2+'~'+f+']] of a pizza','[['+p2+'~'+f+']] de pizza'])]};
}

var CFG={"tm": 7, "day": 9, "gk": "g3-", "grade": {"en": "Grade 3", "es": "Grado 3"}, "img": "cumbre-planting-flag", "trail": {"en": "Compare Crossing", "es": "Cruce de comparaciones"}, "topic": {"en": "Comparing fractions and sharing fairly", "es": "Comparar fracciones y repartir en partes iguales"}, "strategy": {"name": {"en": "Compare table", "es": "Tabla de comparar"}, "steps": [{"en": "Same bottom: more parts is greater. [[5~6]] &gt; [[2~6]].", "es": "Mismo número abajo: más partes es mayor. [[5~6]] &gt; [[2~6]]."}, {"en": "Same top: fewer parts in the whole means bigger parts.", "es": "Mismo número arriba: menos partes en el entero significa partes más grandes."}, {"en": "[[1~3]] &gt; [[1~8]]: thirds are bigger than eighths.", "es": "[[1~3]] &gt; [[1~8]]: los tercios son más grandes que los octavos."}, {"en": "The open side of &lt; or &gt; faces the bigger number.", "es": "El lado abierto de &lt; o &gt; mira al número mayor."}, {"en": "Fair share: 3 pizzas for 4 friends → [[3~4]] each.", "es": "Reparto justo: 3 pizzas para 4 amigos → [[3~4]] cada uno."}]}, "watch": [{"en": "[[1~8]] &lt; [[1~4]]. A bigger bottom means smaller parts.", "es": "[[1~8]] &lt; [[1~4]]. Un número mayor abajo significa partes más pequeñas."}, {"en": "3 for 4 people is [[3~4]], not [[4~3]].", "es": "3 para 4 personas es [[3~4]], no [[4~3]]."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
