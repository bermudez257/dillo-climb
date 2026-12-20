/* Grade 3 · Day 5 Trail marker · Share Creek · Dividing and sharing equally. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('g',T({en:'Groups (plates)',es:'Grupos (platos)'}),1,6,1,5)+SB.slider('e',T({en:'In each group',es:'En cada grupo'}),1,8,1,4)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var G=SB.val(el,'g'), E=SB.val(el,'e'), s='';
    for (var i=0;i<G;i++){ s+='<div style="display:inline-block;margin:6px;padding:8px;border:2px solid #1c2541;border-radius:50%;min-width:60px;text-align:center">'+SB.array(Math.ceil(E/2),Math.min(2,E),{d:20,color:function(a,b){ return '#f28a2e'; }})+'</div>'; }
    el.querySelector('#v').innerHTML=s;
    el.querySelector('#ro').innerHTML=G*E+' ÷ '+G+' = <b class="big">'+E+'</b> '+T({en:'in each group',es:'en cada grupo'})+'<br>'+G+' × '+E+' = '+G*E+'<br>'+G*E+' ÷ '+E+' = '+G; }
  SB.bindSliders(el,['g','e'],draw); draw();
}
function gen(r){
  var k=r.int(0,2), g=r.int(2,9), e=r.int(2,9), N=g*e;
  if (k===0) return {q:{en:N+' cookies are shared equally on '+g+' plates. How many cookies are on each plate?',es:'Se reparten '+N+' galletas en partes iguales en '+g+' platos. ¿Cuántas galletas hay en cada plato?'}, steps:[
      SB.pick(r,['Equation:','Ecuación:'],N+' ÷ '+g+' = ?',[N+' − '+g+' = ?',g+' ÷ '+N+' = ?'],[['Sharing equally is division. Write the total first.','Repartir en partes iguales es dividir. Escribe primero el total.']],[N+' ÷ '+g,N+' ÷ '+g]),
      SB.num(['Cookies on each plate =','Galletas en cada plato ='],e,[['Think: '+g+' × ? = '+N+'.','Piensa: '+g+' × ? = '+N+'.']],[g+' × '+e+' = '+N,g+' × '+e+' = '+N])]};
  if (k===1) return {q:{en:'Find the missing number: '+g+' × ? = '+N,es:'Halla el número que falta: '+g+' × ? = '+N}, steps:[
      SB.num(['Missing number =','Número que falta ='],e,[['Count by '+g+'s to '+N+'. Count the jumps.','Cuenta de '+g+' en '+g+' hasta '+N+'. Cuenta los saltos.']],[g+' × '+e+' = '+N,g+' × '+e+' = '+N]),
      SB.num(['So '+N+' ÷ '+g+' =','Entonces '+N+' ÷ '+g+' ='],e,[['Same fact family.','Misma familia de operaciones.']],[String(e),String(e)])]};
  return {q:{en:'There are '+N+' students. Each team has '+e+' students. How many teams are there?',es:'Hay '+N+' estudiantes. Cada equipo tiene '+e+' estudiantes. ¿Cuántos equipos hay?'}, steps:[
      SB.fixed(['The question asks for','La pregunta pide'],[['the number of groups','el número de grupos'],['the number in each group','cuántos hay en cada grupo']],0,[['We know how many in each team. We need how many teams.','Sabemos cuántos hay en cada equipo. Necesitamos cuántos equipos.']],['How many groups.','Cuántos grupos.']),
      SB.num(['Teams =','Equipos ='],g,[[N+' ÷ '+e,N+' ÷ '+e]],[N+' ÷ '+e+' = '+g,N+' ÷ '+e+' = '+g])]};
}

var CFG={"tm": 4, "day": 5, "gk": "g3-", "grade": {"en": "Grade 3", "es": "Grado 3"}, "img": "cumbre-standing", "trail": {"en": "Share Creek", "es": "Arroyo de repartos"}, "topic": {"en": "Dividing and sharing equally", "es": "Dividir y repartir en partes iguales"}, "strategy": {"name": {"en": "Fact family table", "es": "Tabla de familia de operaciones"}, "steps": [{"en": "Share equally: deal one at a time.", "es": "Reparte en partes iguales: uno a la vez."}, {"en": "Division asks: how many in each group? Or how many groups?", "es": "La división pregunta: ¿cuántos en cada grupo? ¿O cuántos grupos?"}, {"en": "Think multiplication: 3 × 6 = 18, so 18 ÷ 3 = 6.", "es": "Piensa en la multiplicación: 3 × 6 = 18, así que 18 ÷ 3 = 6."}, {"en": "Missing number: count by 4s to 28. 7 jumps.", "es": "Número que falta: cuenta de 4 en 4 hasta 28. 7 saltos."}, {"en": "Write the big number first: 24 ÷ 4.", "es": "Escribe primero el número grande: 24 ÷ 4."}]}, "watch": [{"en": "Sharing is not subtracting: 24 ÷ 4 = 6.", "es": "Repartir no es restar: 24 ÷ 4 = 6."}, {"en": "Answer the question: groups or each group?", "es": "Responde la pregunta: ¿grupos o cada grupo?"}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
