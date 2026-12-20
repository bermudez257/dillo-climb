/* Grade 4 · Day 4 Trail marker · Fraction Fork · Unit fractions, equivalent fractions and comparing. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'Numerator',es:'Numerador'}),1,5,1,3)+SB.slider('b',T({en:'Denominator',es:'Denominador'}),2,6,1,4)+SB.slider('m',T({en:'Multiply top and bottom by',es:'Multiplica arriba y abajo por'}),1,4,1,2)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var b=SB.val(el,'b'), a=Math.min(SB.val(el,'a'),b), m=SB.val(el,'m');
    el.querySelector('#v').innerHTML=SB.fbar(b,a,{w:420,h:40})+'<div style="height:10px"></div>'+SB.fbar(b*m,a*m,{w:420,h:40,color:'#2f4fa2'});
    el.querySelector('#ro').innerHTML='<b class="big">'+M('[['+a+'~'+b+']] = [['+a*m+'~'+b*m+']]')+'</b><br>'+T({en:'Same amount shaded, smaller pieces.',es:'Misma parte sombreada, partes más pequeñas.'})+'<br>'+T({en:'Unit fractions: ',es:'Fracciones unitarias: '})+M(Array(a).fill('[[1~'+b+']]').join(' + ')); }
  SB.bindSliders(el,['a','b','m'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var b=r.int(2,6), a=r.int(1,b-1), m=r.int(2,5);
    return {q:{en:'Find the missing number: [['+a+'~'+b+']] = [[?~'+b*m+']]',es:'Halla el número que falta: [['+a+'~'+b+']] = [[?~'+b*m+']]'}, steps:[
      SB.num(['The denominator was multiplied by','El denominador se multiplicó por'],m,[[b+' × ? = '+b*m,b+' × ? = '+b*m]],[b+' × '+m+' = '+b*m,b+' × '+m+' = '+b*m]),
      SB.num(['Missing numerator =','Numerador que falta ='],a*m,[['Multiply the top by the same number.','Multiplica arriba por el mismo número.']],[a+' × '+m+' = '+a*m,a+' × '+m+' = '+a*m])]};
  }
  if (k===1){ var same=r.int(0,1)===1, x, y, bigFirst;
    if (same){ var d=r.int(5,12), p=r.int(1,d-1), q=r.int(1,d-1); while(q===p) q=r.int(1,d-1); x='[['+p+'~'+d+']]'; y='[['+q+'~'+d+']]'; bigFirst=p>q; }
    else { var nn=r.int(1,4), d1=r.int(nn+1,9), d2=r.int(nn+1,9); while(d2===d1) d2=r.int(nn+1,9); x='[['+nn+'~'+d1+']]'; y='[['+nn+'~'+d2+']]'; bigFirst=d1<d2; }
    return {q:{en:'Compare '+x+' and '+y+'.',es:'Compara '+x+' y '+y+'.'}, steps:[
      SB.fixed(['Strategy:','Estrategia:'],[['same denominator','mismo denominador'],['same numerator','mismo numerador']],same?0:1,[['Look at the bottoms, then the tops.','Mira abajo y luego arriba.']],[same?'Same size pieces: compare the tops.':'Same number of pieces: smaller denominator = bigger pieces.',same?'Partes del mismo tamaño: compara arriba.':'Mismo número de partes: denominador menor = partes más grandes.']),
      SB.fixed([x+' ___ '+y,x+' ___ '+y],['&gt;','&lt;','='],bigFirst?0:1,[[same?'More pieces is greater.':'Fewer pieces in the whole means bigger pieces.',same?'Más partes es mayor.':'Menos partes en el entero significa partes más grandes.']],[x+(bigFirst?' &gt; ':' &lt; ')+y,x+(bigFirst?' &gt; ':' &lt; ')+y])]};
  }
  var b3=r.int(4,9), a3=r.int(3,b3-1), f=r.int(1,a3-1);
  return {q:{en:'Decompose: [['+a3+'~'+b3+']] = [['+f+'~'+b3+']] + [[?~'+b3+']]',es:'Descompón: [['+a3+'~'+b3+']] = [['+f+'~'+b3+']] + [[?~'+b3+']]'}, steps:[
    SB.fixed(['The denominator of the missing part is','El denominador de la parte que falta es'],[String(b3),String(b3*2),String(b3-f)],0,[['The pieces stay the same size.','Las partes siguen del mismo tamaño.']],['Keep '+b3+'.','Deja '+b3+'.']),
    SB.num(['Missing numerator =','Numerador que falta ='],a3-f,[[a3+' − '+f,a3+' − '+f]],['[['+a3+'~'+b3+']] = [['+f+'~'+b3+']] + [['+(a3-f)+'~'+b3+']]','[['+a3+'~'+b3+']] = [['+f+'~'+b3+']] + [['+(a3-f)+'~'+b3+']]'])]};
}

var CFG={"tm": 3, "day": 4, "gk": "g4-", "grade": {"en": "Grade 4", "es": "Grado 4"}, "img": "cumbre-planting-flag", "trail": {"en": "Fraction Fork", "es": "Bifurcación de fracciones"}, "topic": {"en": "Unit fractions, equivalent fractions and comparing", "es": "Fracciones unitarias, fracciones equivalentes y comparar"}, "strategy": {"name": {"en": "Compare table", "es": "Tabla de comparar"}, "steps": [{"en": "Same denominator: more pieces is greater.", "es": "Mismo denominador: más partes es mayor."}, {"en": "Same numerator: the smaller denominator has bigger pieces.", "es": "Mismo numerador: el denominador menor tiene partes más grandes."}, {"en": "Use [[1~2]] as a benchmark: less than half or more than half?", "es": "Usa [[1~2]] como referencia: ¿menos o más de la mitad?"}, {"en": "Equivalent: multiply top and bottom by the same number.", "es": "Equivalentes: multiplica arriba y abajo por el mismo número."}, {"en": "Decompose: [[3~5]] = [[1~5]] + [[1~5]] + [[1~5]] = [[1~5]] + [[2~5]].", "es": "Descompón: [[3~5]] = [[1~5]] + [[1~5]] + [[1~5]] = [[1~5]] + [[2~5]]."}]}, "watch": [{"en": "[[1~8]] &lt; [[1~4]]: eighths are smaller pieces.", "es": "[[1~8]] &lt; [[1~4]]: los octavos son partes más pequeñas."}, {"en": "[[2~3]] = [[6~9]]: multiply the top too.", "es": "[[2~3]] = [[6~9]]: multiplica también arriba."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
