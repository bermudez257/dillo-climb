/* Grade 6 · Day 8 Trail marker · Balance Boulder · One-step equations and inequalities. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.seg('op',[['add','x + a'],['sub','x − a'],['mul','a·x'],['div','x ÷ a']],'add')+SB.slider('a',T({en:'a',es:'a'}),2,9,1,4)+SB.slider('x',T({en:'Hidden x',es:'x escondida'}),1,12,1,6)+'<div id="ro" class="readout"></div></div></div>';
  var op='add';
  function draw(){ var a=SB.val(el,'a'), x=SB.val(el,'x'), L,R,u;
    if(op==='add'){L='x + '+a;R=x+a;u=T({en:'subtract ',es:'resta '})+a;} else if(op==='sub'){L='x − '+a;R=x-a;u=T({en:'add ',es:'suma '})+a;} else if(op==='mul'){L=a+'x';R=a*x;u=T({en:'divide by ',es:'divide entre '})+a;} else {L='[[x~'+a+']]';R=x/a;u=T({en:'multiply by ',es:'multiplica por '})+a;}
    el.querySelector('#v').innerHTML='<div class="big" style="font-size:30px;text-align:center;padding:24px 0">'+M(L+' = '+n(Math.round(R*100)/100))+'</div>';
    el.querySelector('#ro').innerHTML=T({en:'Undo it: ',es:'Deshazlo: '})+'<b>'+u+'</b> '+T({en:'on both sides',es:'en los dos lados'})+'<br><b class="big">x = '+x+'</b>'; }
  SB.bindSliders(el,['a','x'],draw); SB.bindSeg(el,'op',function(v){op=v;draw();}); draw();
}
function gen(r){
  var k=r.int(0,3), a=r.int(2,9), x=r.int(2,12), L,R,inv,why;
  if (k===0){ L='x + '+a; R=x+a; inv=['subtract '+a,'restar '+a]; }
  else if (k===1){ L='x − '+a; R=x-a; inv=['add '+a,'sumar '+a]; }
  else if (k===2){ L=a+'x'; R=a*x; inv=['divide by '+a,'dividir entre '+a]; }
  else { x=a*r.int(1,6); L='[[x~'+a+']]'; R=x/a; inv=['multiply by '+a,'multiplicar por '+a]; }
  var all=[['subtract '+a,'restar '+a],['add '+a,'sumar '+a],['divide by '+a,'dividir entre '+a],['multiply by '+a,'multiplicar por '+a]];
  var ineq=r.int(0,2)===0&&k<3, sy=r.pick(['&lt;','≥']);
  var steps=[SB.fixed(['To undo it,','Para deshacerlo,'],all,k,[['Use the inverse operation.','Usa la operación inversa.']],['Inverse: '+inv[0]+'.','Inversa: '+inv[1]+'.']),
             SB.num(['x '+(ineq?sy:'=')+' ','x '+(ineq?sy:'=')+' '],x,[['Do it to '+R+'.','Hazlo con '+R+'.']],['x '+(ineq?sy:'=')+' '+x,'x '+(ineq?sy:'=')+' '+x])];
  if (ineq) steps.push(SB.fixed(['On the number line, the point at '+x+' is','En la recta numérica, el punto en '+x+' es'],[['open','abierto'],['closed','cerrado']],sy==='&lt;'?0:1,[['&lt; and &gt; → open. ≤ and ≥ → closed.','&lt; y &gt; → abierto. ≤ y ≥ → cerrado.']],[sy==='&lt;'?'Open: '+x+' is not included.':'Closed: '+x+' is included.',sy==='&lt;'?'Abierto: '+x+' no se incluye.':'Cerrado: '+x+' sí se incluye.']));
  return {q:{en:'Solve: '+L+' '+(ineq?sy:'=')+' '+R,es:'Resuelve: '+L+' '+(ineq?sy:'=')+' '+R}, steps:steps};
}

var CFG={"tm": 6, "day": 8, "gk": "g6-", "grade": {"en": "Grade 6", "es": "Grado 6"}, "img": "cumbre-climbing", "trail": {"en": "Balance Boulder", "es": "Roca del equilibrio"}, "topic": {"en": "One-step equations and inequalities", "es": "Ecuaciones y desigualdades de un paso"}, "strategy": {"name": {"en": "Inverse operation table", "es": "Tabla de operaciones inversas"}, "steps": [{"en": "Find what is done to x.", "es": "Busca qué se le hace a x."}, {"en": "Undo it with the inverse: + ↔ −, × ↔ ÷.", "es": "Deshazlo con la inversa: + ↔ −, × ↔ ÷."}, {"en": "Do it to <b>both</b> sides.", "es": "Hazlo en los <b>dos</b> lados."}, {"en": "Check: substitute the answer.", "es": "Comprueba: sustituye la respuesta."}, {"en": "Inequality graph: &lt; &gt; open point, ≤ ≥ closed point. At least = ≥, at most = ≤.", "es": "Gráfica de desigualdad: &lt; &gt; punto abierto, ≤ ≥ punto cerrado. Al menos = ≥, como máximo = ≤."}]}, "watch": [{"en": "x + 3 = 10 → subtract 3. Do not add.", "es": "x + 3 = 10 → resta 3. No sumes."}, {"en": "&lt; and &gt; get an open point.", "es": "&lt; y &gt; llevan punto abierto."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
