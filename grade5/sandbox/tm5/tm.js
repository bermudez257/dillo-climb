/* Grade 5 · Day 6 Trail marker · Unit Fraction Falls · Multiplying and dividing with unit fractions. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('w',T({en:'Whole number',es:'Número entero'}),1,6,1,3)+SB.slider('d',T({en:'Unit fraction 1/d: d =',es:'Fracción unitaria 1/d: d ='}),2,6,1,2)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var W=SB.val(el,'w'), d=SB.val(el,'d'), h='';
    for (var i=0;i<W;i++) h+=SB.fbar(d,d,{w:400,h:32,color:i%2?'#f28a2e':'#fbb46b'})+'<div style="height:4px"></div>';
    h+='<div style="height:10px"></div>'+SB.fbar(d*W,1,{w:400,h:32,color:'#2f4fa2'});
    el.querySelector('#v').innerHTML=h;
    el.querySelector('#ro').innerHTML='<b>'+T({en:'How many?',es:'¿Cuántos?'})+'</b> '+M(W+' ÷ [[1~'+d+']] = ')+'<b class="big">'+W*d+'</b><br>'+T({en:'Each whole has '+d+' pieces.',es:'Cada entero tiene '+d+' partes.'})+'<br><b>'+T({en:'Share:',es:'Repartir:'})+'</b> '+M('[[1~'+d+']] ÷ '+W+' = ')+'<b class="big">'+M('[[1~'+d*W+']]')+'</b> '+T({en:'(blue bar)',es:'(barra azul)'}); }
  SB.bindSliders(el,['w','d'],draw); draw();
}
function gen(r){
  var k=r.int(0,2), W=r.int(2,8), d=r.int(2,8);
  var Q=[['How many [[1~'+d+']] are in '+W+'?','¿Cuántos [[1~'+d+']] caben en '+W+'?'],['Share [[1~'+d+']] among '+W+' equal parts.','Reparte [[1~'+d+']] en '+W+' partes iguales.']];
  if (k===0) return {q:{en:'Find '+W+' ÷ [[1~'+d+']].',es:'Halla '+W+' ÷ [[1~'+d+']].'}, steps:[
      SB.fixed(['Which question does it ask?','¿Qué pregunta hace?'],Q,0,[['A whole number divided by a unit fraction counts pieces.','Un entero dividido entre una fracción unitaria cuenta partes.']],[Q[0][0],Q[0][1]]),
      SB.num(['Quotient =','Cociente ='],W*d,[['Each whole has '+d+' pieces: '+W+' × '+d+'.','Cada entero tiene '+d+' partes: '+W+' × '+d+'.']],[W+' × '+d+' = '+W*d,W+' × '+d+' = '+W*d])]};
  if (k===1) return {q:{en:'Find [[1~'+d+']] ÷ '+W+'.',es:'Halla [[1~'+d+']] ÷ '+W+'.'}, steps:[
      SB.fixed(['Which question does it ask?','¿Qué pregunta hace?'],Q,1,[['A unit fraction divided by a whole number is shared.','Una fracción unitaria dividida entre un entero se reparte.']],[Q[1][0],Q[1][1]]),
      SB.num(['Quotient =','Cociente ='],1/(d*W),[['Cut each [[1~'+d+']] into '+W+' parts. Type a fraction like 1/12.','Corta cada [[1~'+d+']] en '+W+' partes. Escribe una fracción como 1/12.']],['[[1~'+d*W+']]','[[1~'+d*W+']]'],{show:'1/'+d*W})]};
  var b=r.int(3,8), a=r.int(2,b-1);
  return {q:{en:'Find '+W+' × [['+a+'~'+b+']].',es:'Halla '+W+' × [['+a+'~'+b+']].'}, steps:[
    SB.num(['New numerator: '+W+' × '+a+' =','Nuevo numerador: '+W+' × '+a+' ='],W*a,[['Multiply only the top. The bottom stays '+b+'.','Multiplica solo arriba. Abajo se queda '+b+'.']],['[['+W*a+'~'+b+']]','[['+W*a+'~'+b+']]']),
    SB.num(['Product =','Producto ='],W*a/b,[['Type it as a fraction or mixed number, like 2 2/5.','Escríbelo como fracción o número mixto, por ejemplo 2 2/5.']],['[['+W*a+'~'+b+']] = '+F(W*a,b),'[['+W*a+'~'+b+']] = '+F(W*a,b)],{show:F(W*a,b)})]};
}

var CFG={"tm": 5, "day": 6, "gk": "g5-", "grade": {"en": "Grade 5", "es": "Grado 5"}, "img": "cumbre-thinking", "trail": {"en": "Unit Fraction Falls", "es": "Cascada de fracciones unitarias"}, "topic": {"en": "Multiplying and dividing with unit fractions", "es": "Multiplicar y dividir con fracciones unitarias"}, "strategy": {"name": {"en": "Which question? table", "es": "Tabla de ¿qué pregunta?"}, "steps": [{"en": "Whole ÷ unit fraction asks \"how many pieces in it?\"", "es": "Entero ÷ fracción unitaria pregunta \"¿cuántas partes caben?\""}, {"en": "Unit fraction ÷ whole asks \"share it: how big is each part?\"", "es": "Fracción unitaria ÷ entero pregunta \"repártela: ¿qué tamaño tiene cada parte?\""}, {"en": "Draw a model: bars cut into equal parts.", "es": "Dibuja un modelo: barras partidas en partes iguales."}, {"en": "Whole × fraction: multiply only the numerator.", "es": "Entero × fracción: multiplica solo el numerador."}, {"en": "Change an improper fraction to a mixed number.", "es": "Cambia una fracción impropia a número mixto."}]}, "watch": [{"en": "4 ÷ [[1~2]] = 8, not 2.", "es": "4 ÷ [[1~2]] = 8, no 2."}, {"en": "4 × [[2~3]] = [[8~3]], not [[8~12]].", "es": "4 × [[2~3]] = [[8~3]], no [[8~12]]."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
