/* Grade 7 · Day 6 Trail marker · Chance Crossing · Probability and predictions. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var cols=[['red','roja','#c2410c'],['blue','azul','#2f4fa2'],['green','verde','#6f9a6b']];
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('r',T({en:'Red marbles',es:'Canicas rojas'}),0,8,1,3)+SB.slider('b',T({en:'Blue marbles',es:'Canicas azules'}),0,8,1,5)+SB.slider('g',T({en:'Green marbles',es:'Canicas verdes'}),0,8,1,2)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var R=SB.val(el,'r'),B=SB.val(el,'b'),G=SB.val(el,'g'), N=R+B+G, s='<svg viewBox="0 0 320 130" width="320" height="130" xmlns="http://www.w3.org/2000/svg">', k=0;
    [[R,'#c2410c'],[B,'#2f4fa2'],[G,'#6f9a6b']].forEach(function(c){ for(var i=0;i<c[0];i++){ s+='<circle cx="'+(20+(k%12)*25)+'" cy="'+(30+Math.floor(k/12)*30)+'" r="10" fill="'+c[1]+'"/>'; k++; } });
    el.querySelector('#v').innerHTML=s+'</svg>';
    el.querySelector('#ro').innerHTML=N?(M('P(red) = [['+R+'~'+N+']]')+(R&&R!==N?' = '+M(F(R,N)):'')+'<br>'+M('P(not red) = [['+(N-R)+'~'+N+']]')+'<br>'+T({en:'The bottom is always the total: ',es:'Abajo siempre va el total: '})+N+'<br>'+T({en:'Predict red in 100 draws (with replacement): about ',es:'Predice rojas en 100 sacadas (con reemplazo): unas '})+Math.round(100*R/N)):T({en:'Add some marbles.',es:'Agrega canicas.'}); }
  SB.bindSliders(el,['r','b','g'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var R=r.int(1,6), B=r.int(1,7), G=r.int(0,5), N=R+B+G, ask=r.int(0,1)===1;
    return {q:{en:'A bag has '+R+' red, '+B+' blue and '+G+' green marbles. Find P('+(ask?'not red':'red')+').',es:'Una bolsa tiene '+R+' canicas rojas, '+B+' azules y '+G+' verdes. Halla P('+(ask?'no roja':'roja')+').'}, steps:[
      SB.num(['Total outcomes =','Total de resultados ='],N,[['Add all the marbles.','Suma todas las canicas.']],[R+' + '+B+' + '+G+' = '+N,R+' + '+B+' + '+G+' = '+N]),
      SB.num(['Favorable outcomes =','Resultados favorables ='],ask?N-R:R,[[ask?'Not red = every marble that is not red.':'Count the red marbles.',ask?'No roja = todas las canicas que no son rojas.':'Cuenta las canicas rojas.']],[ask?(N+' − '+R+' = '+(N-R)):String(R),ask?(N+' − '+R+' = '+(N-R)):String(R)]),
      SB.num(['P =','P ='],(ask?N-R:R)/N,[['Favorable over total. Type a fraction like 3/8.','Favorables sobre el total. Escribe una fracción como 3/8.']],['P = [['+(ask?N-R:R)+'~'+N+']]','P = [['+(ask?N-R:R)+'~'+N+']]'],{show:F(ask?N-R:R,N)})]};
  }
  if (k===1){ var a=r.pick([2,3,4]), b=r.pick([4,5,6]);
    return {q:{en:'Choose one of '+a+' shirts and one of '+b+' hats. How many outfits? What is P(one certain outfit)?',es:'Escoge una de '+a+' camisas y uno de '+b+' sombreros. ¿Cuántas combinaciones? ¿Cuál es P(una combinación específica)?'}, steps:[
      SB.num(['Number of outfits =','Número de combinaciones ='],a*b,[['Multiply the choices.','Multiplica las opciones.']],[a+' × '+b+' = '+a*b,a+' × '+b+' = '+a*b]),
      SB.num(['P(one certain outfit) =','P(una combinación específica) ='],1/(a*b),[['One favorable outcome out of all of them.','Un resultado favorable de todos.']],['[[1~'+a*b+']]','[[1~'+a*b+']]'],{show:'[[1~'+a*b+']]'})]};
  }
  var hits=r.pick([3,6,9,12]), tr=r.pick([30,40,60]), N2=r.pick([200,300,600]); if(hits>=tr) hits=6;
  return {q:{en:'A spinner landed on blue '+hits+' times in '+tr+' spins. Predict how many times it lands on blue in '+N2+' spins.',es:'Una ruleta cayó en azul '+hits+' veces en '+tr+' giros. Predice cuántas veces cae en azul en '+N2+' giros.'}, steps:[
    SB.num(['Experimental P(blue) =','P(azul) experimental ='],hits/tr,[['Hits over spins. Type a fraction.','Aciertos sobre giros. Escribe una fracción.']],['[['+hits+'~'+tr+']] = '+F(hits,tr),'[['+hits+'~'+tr+']] = '+F(hits,tr)],{show:F(hits,tr)}),
    SB.num(['Prediction =','Predicción ='],hits/tr*N2,[[F(hits,tr)+' of '+N2+'.',F(hits,tr)+' de '+N2+'.']],[F(hits,tr)+' × '+N2+' = '+(hits/tr*N2),F(hits,tr)+' × '+N2+' = '+(hits/tr*N2)])]};
}

var CFG={"tm": 5, "day": 6, "gk": "g7-", "grade": {"en": "Grade 7", "es": "Grado 7"}, "img": "cumbre-standing", "trail": {"en": "Chance Crossing", "es": "Cruce del azar"}, "topic": {"en": "Probability and predictions", "es": "Probabilidad y predicciones"}, "strategy": {"name": {"en": "Probability table", "es": "Tabla de probabilidad"}, "steps": [{"en": "P(event) = [[favorable outcomes~total outcomes]].", "es": "P(evento) = [[resultados favorables~total de resultados]]."}, {"en": "A probability is between 0 (impossible) and 1 (certain).", "es": "Una probabilidad está entre 0 (imposible) y 1 (seguro)."}, {"en": "Complement: P(not A) = 1 − P(A).", "es": "Complemento: P(no A) = 1 − P(A)."}, {"en": "Compound events: multiply the choices. Coin and cube: 2 × 6 = 12 outcomes.", "es": "Eventos compuestos: multiplica las opciones. Moneda y cubo: 2 × 6 = 12 resultados."}, {"en": "Data given? Use experimental probability. Predict: probability × number of trials.", "es": "¿Te dan datos? Usa la probabilidad experimental. Predice: probabilidad × número de intentos."}]}, "watch": [{"en": "2 red and 3 blue: P(red) = [[2~5]], not [[2~3]]. The bottom is the total.", "es": "2 rojas y 3 azules: P(roja) = [[2~5]], no [[2~3]]. Abajo va el total."}, {"en": "Compound events: multiply, do not add.", "es": "Eventos compuestos: multiplica, no sumes."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
