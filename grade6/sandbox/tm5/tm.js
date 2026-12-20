/* Grade 6 · Day 6 Trail marker · Percent Plateau · Fractions, decimals and percents. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('p',T({en:'Squares shaded (out of 100)',es:'Cuadritos sombreados (de 100)'}),0,100,1,40)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var P=SB.val(el,'p'); el.querySelector('#v').innerHTML=SB.cells(10,10,function(i,j){ return j*10+i<P?'#f28a2e':null; },{d:24});
    var g=SB.gcd(P,100); el.querySelector('#ro').innerHTML=M('[['+P+'~100]]')+(g>1&&P?' = '+M(F(P,100)):'')+'<br>= '+n(P/100)+'<br>= <b class="big">'+P+'%</b>'; }
  SB.bindSliders(el,['p'],draw); draw();
}
var BEN=[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10],[7,10],[1,20],[3,20]];
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var f=r.pick(BEN), pc=f[0]*100/f[1];
    return {q:{en:'Write [['+f[0]+'~'+f[1]+']] as a decimal and a percent.',es:'Escribe [['+f[0]+'~'+f[1]+']] como decimal y como porcentaje.'}, steps:[
      SB.num(['Decimal =','Decimal ='],pc/100,[['Make the bottom 100: [['+f[0]+'~'+f[1]+']] = [['+pc+'~100]].','Haz que abajo sea 100: [['+f[0]+'~'+f[1]+']] = [['+pc+'~100]].']],['[['+pc+'~100]] = '+(pc/100),'[['+pc+'~100]] = '+(pc/100)],{tol:1e-9}),
      SB.num(['Percent (%) =','Porcentaje (%) ='],pc,[['Move the decimal point 2 places right.','Mueve el punto decimal 2 lugares a la derecha.']],[(pc/100)+' = '+pc+'%',(pc/100)+' = '+pc+'%'])]};
  }
  if (k===1){ var W=r.pick([40,60,80,120,200]), P=r.pick([10,20,25,30,50,75]);
    return {q:{en:'Find '+P+'% of '+W+'.',es:'Halla el '+P+'% de '+W+'.'}, steps:[
      SB.num(['10% of '+W+' =','10% de '+W+' ='],W/10,[['Divide by 10.','Divide entre 10.']],[String(W/10),String(W/10)]),
      SB.num([P+'% of '+W+' =',P+'% de '+W+' ='],W*P/100,[[P===25||P===75?'25% is half of 50%.':P+'% = '+P/10+' × 10%.',P===25||P===75?'25% es la mitad del 50%.':P+'% = '+P/10+' × 10%.']],[P+'% × '+W+' = '+W*P/100,P+'% × '+W+' = '+W*P/100])]};
  }
  var W2=r.pick([20,40,50,80]), P2=r.pick([10,20,25,50]), part=W2*P2/100;
  return {q:{en:part+' is '+P2+'% of what number?',es:'¿'+part+' es el '+P2+'% de qué número?'}, steps:[
    SB.fixed(['Is '+part+' the part or the whole?','¿'+part+' es la parte o el total?'],[['the part','la parte'],['the whole','el total']],0,[['It is '+P2+'% OF something, so it is a part.','Es el '+P2+'% DE algo, así que es una parte.']],[part+' is the part.',part+' es la parte.']),
    SB.num(['The whole =','El total ='],W2,[[P2+'% is [[1~'+(100/P2)+']] of the whole, so multiply '+part+' by '+(100/P2)+'.',P2+'% es [[1~'+(100/P2)+']] del total, así que multiplica '+part+' por '+(100/P2)+'.']],[part+' × '+(100/P2)+' = '+W2,part+' × '+(100/P2)+' = '+W2])]};
}

var CFG={"tm": 5, "day": 6, "gk": "g6-", "grade": {"en": "Grade 6", "es": "Grado 6"}, "img": "cumbre-thinking", "trail": {"en": "Percent Plateau", "es": "Meseta de porcentajes"}, "topic": {"en": "Fractions, decimals and percents", "es": "Fracciones, decimales y porcentajes"}, "strategy": {"name": {"en": "Fraction, decimal, percent table", "es": "Tabla de fracción, decimal y porcentaje"}, "steps": [{"en": "Percent means \"out of 100\": 40% = [[40~100]] = 0.40.", "es": "Porcentaje significa \"de 100\": 40% = [[40~100]] = 0.40."}, {"en": "Decimal → percent: move the point 2 places right. 0.07 = 7%.", "es": "Decimal → porcentaje: mueve el punto 2 lugares a la derecha. 0.07 = 7%."}, {"en": "Benchmarks: [[1~2]] = 50%, [[1~4]] = 25%, [[1~5]] = 20%, [[1~10]] = 10%.", "es": "Referencias: [[1~2]] = 50%, [[1~4]] = 25%, [[1~5]] = 20%, [[1~10]] = 10%."}, {"en": "Part = percent × whole. Use 10% to build other percents.", "es": "Parte = porcentaje × total. Usa el 10% para formar otros porcentajes."}, {"en": "Percent = [[part~whole]] × 100. The whole goes on the bottom.", "es": "Porcentaje = [[parte~total]] × 100. El total va abajo."}]}, "watch": [{"en": "0.07 is 7%, not 70%.", "es": "0.07 es 7%, no 70%."}, {"en": "Find the whole? Divide, do not multiply.", "es": "¿Buscas el total? Divide, no multipliques."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
