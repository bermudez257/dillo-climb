/* Grade 3 · Day 3 Trail marker · Combine Canyon · Adding and subtracting within 1,000. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'Part 1',es:'Parte 1'}),50,500,5,245)+SB.slider('b',T({en:'Part 2',es:'Parte 2'}),50,500,5,320)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b'), W=a+b, wa=Math.round(a/W*440);
    el.querySelector('#v').innerHTML='<svg viewBox="0 0 460 110" width="460" height="110" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="440" height="34" fill="none" stroke="#1c2541" stroke-width="2"/><text x="230" y="33" text-anchor="middle" font-family="Fredoka" font-size="17">'+W+'</text><rect x="10" y="56" width="'+wa+'" height="34" fill="#fde3c8" stroke="#1c2541" stroke-width="2"/><rect x="'+(10+wa)+'" y="56" width="'+(440-wa)+'" height="34" fill="#dbe3f7" stroke="#1c2541" stroke-width="2"/><text x="'+(10+wa/2)+'" y="79" text-anchor="middle" font-family="Fredoka" font-size="16">'+a+'</text><text x="'+(10+wa+(440-wa)/2)+'" y="79" text-anchor="middle" font-family="Fredoka" font-size="16">'+b+'</text></svg>';
    el.querySelector('#ro').innerHTML=T({en:'Both parts → add: ',es:'Las dos partes → suma: '})+a+' + '+b+' = <b class="big">'+W+'</b><br>'+T({en:'Whole and a part → subtract: ',es:'Total y una parte → resta: '})+W+' − '+a+' = '+b; }
  SB.bindSliders(el,['a','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,2), a=r.int(112,489), b=r.int(108,469), W=a+b;
  if (k===0) return {q:{en:'A library has '+a+' red books and '+b+' blue books. How many books is that?',es:'Una biblioteca tiene '+a+' libros rojos y '+b+' libros azules. ¿Cuántos libros son?'}, steps:[
      SB.fixed(['I know','Sé'],[['both parts, so I add','las dos partes, así que sumo'],['the whole and one part, so I subtract','el total y una parte, así que resto']],0,[['Red and blue are the two parts.','Rojos y azules son las dos partes.']],['Add the parts.','Suma las partes.']),
      SB.num(['Total =','Total ='],W,[['Line up the places. Regroup 10 ones as 1 ten.','Alinea los lugares. Reagrupa 10 unidades como 1 decena.']],[a+' + '+b+' = '+W,a+' + '+b+' = '+W])]};
  if (k===1) return {q:{en:'A library has '+W+' books. '+a+' are red. The rest are blue. How many are blue?',es:'Una biblioteca tiene '+W+' libros. '+a+' son rojos. Los demás son azules. ¿Cuántos son azules?'}, steps:[
      SB.fixed(['I know','Sé'],[['both parts, so I add','las dos partes, así que sumo'],['the whole and one part, so I subtract','el total y una parte, así que resto']],1,[[''+W+' is all the books.','  '+W+' son todos los libros.']],['Subtract: whole − part.','Resta: total − parte.']),
      SB.num(['Blue books =','Libros azules ='],b,[['Check: '+a+' + your answer should be '+W+'.','Comprueba: '+a+' + tu respuesta debe dar '+W+'.']],[W+' − '+a+' = '+b,W+' − '+a+' = '+b])]};
  var X=r.int(3,9)*100+r.int(0,1)*r.int(1,9), Y=r.int(112,X-60), eA=Math.round(X/100)*100, eB=Math.round(Y/100)*100;
  return {q:{en:'Find '+X+' − '+Y+'.',es:'Halla '+X+' − '+Y+'.'}, steps:[
    SB.num(['Estimate: '+eA+' − '+eB+' =','Estima: '+eA+' − '+eB+' ='],eA-eB,[['Round each number to the nearest hundred.','Redondea cada número a la centena.']],[String(eA-eB),String(eA-eB)]),
    SB.num(['Difference =','Diferencia ='],X-Y,[['Regroup. Do not subtract the small digit from the big one.','Reagrupa. No restes el dígito pequeño del grande.']],[X+' − '+Y+' = '+(X-Y),X+' − '+Y+' = '+(X-Y)])]};
}

var CFG={"tm": 2, "day": 3, "gk": "g3-", "grade": {"en": "Grade 3", "es": "Grado 3"}, "img": "cumbre-climbing", "trail": {"en": "Combine Canyon", "es": "Cañón de sumas y restas"}, "topic": {"en": "Adding and subtracting within 1,000", "es": "Sumar y restar hasta 1,000"}, "strategy": {"name": {"en": "Story table", "es": "Tabla del problema"}, "steps": [{"en": "Find what you know and what you need.", "es": "Busca lo que sabes y lo que necesitas."}, {"en": "Both parts known → add. Whole and one part → subtract.", "es": "Sabes las dos partes → suma. Sabes el total y una parte → resta."}, {"en": "Draw a strip diagram.", "es": "Dibuja un diagrama de tiras."}, {"en": "Line up the places. Regroup when you need to.", "es": "Alinea los lugares. Reagrupa cuando lo necesites."}, {"en": "Estimate: round to the nearest hundred to check.", "es": "Estima: redondea a la centena para comprobar."}]}, "watch": [{"en": "604 − 278 = 326, not 474. Regroup.", "es": "604 − 278 = 326, no 474. Reagrupa."}, {"en": "Two steps? Do both steps.", "es": "¿Dos pasos? Haz los dos pasos."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
