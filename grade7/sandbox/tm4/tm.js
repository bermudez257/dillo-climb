/* Grade 7 · Day 5 Trail marker · Two-Step Trail · Two-step equations and inequalities. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.seg('sym',[['<','&lt;'],['<=','≤'],['>','&gt;'],['>=','≥']],'>')+SB.slider('a',T({en:'Coefficient',es:'Coeficiente'}),-4,4,1,2)+SB.slider('c',T({en:'Right side',es:'Lado derecho'}),-12,12,1,8)+'<div id="ro" class="readout"></div></div></div>';
  var sym='>';
  function draw(){ var a=SB.val(el,'a'); if(a===0) a=1; var c=SB.val(el,'c'), b=2, x=(c-b)/a; var s2=sym; if(a<0) s2={'<':'>','<=':'>=','>':'<','>=':'<='}[sym];
    var show={'<':'&lt;','<=':'≤','>':'&gt;','>=':'≥'};
    el.querySelector('#v').innerHTML=SB.nl({min:-8,max:8,step:1,lab:2,w:520,ray:[x,s2[0]==='>'?1:-1,'#2f4fa2'],pts:[[x,'#2f4fa2',n(Math.round(x*100)/100),s2.length===1?'open':'']]}).html;
    el.querySelector('#ro').innerHTML=SB.coef(a,'x')+' + 2 '+show[sym]+' '+n(c)+'<br>'+SB.coef(a,'x')+' '+show[sym]+' '+n(c-b)+'<br>'+(a<0?'<b>'+T({en:'÷ negative: flip!',es:'÷ negativo: ¡invierte!'})+'</b><br>':'')+'<b class="big">x '+show[s2]+' '+n(Math.round(x*100)/100)+'</b><br>'+(s2.length===1?T({en:'Open point',es:'Punto abierto'}):T({en:'Closed point',es:'Punto cerrado'})); }
  SB.bindSliders(el,['a','c'],draw); SB.bindSeg(el,'sym',function(v){sym=v;draw();}); draw();
}
function gen(r){
  var a=r.pick([2,3,4,5,-2,-3,-4]), x=r.int(-6,8), b=r.nz(-9,9), c=a*x+b, ineq=r.int(0,1)===1;
  var sy=r.pick(['&lt;','&gt;','≤','≥']), flip={'&lt;':'&gt;','&gt;':'&lt;','≤':'≥','≥':'≤'}, res=a<0?flip[sy]:sy, rel=ineq?sy:'=';
  var steps=[
    SB.num(['Undo the '+n(b)+': '+SB.coef(a,'x')+' '+rel+' ','Deshaz el '+n(b)+': '+SB.coef(a,'x')+' '+rel+' '],c-b,[[(b>0?'Subtract '+b:'Add '+n(-b))+' on both sides first.',(b>0?'Resta '+b:'Suma '+n(-b))+' primero en los dos lados.']],[n(c)+' − '+pn(b)+' = '+n(c-b),n(c)+' − '+pn(b)+' = '+n(c-b)]),
    SB.num(['x '+(ineq?'is compared with':'=')+' ','x '+(ineq?'se compara con':'=')+' '],x,[['Divide both sides by '+n(a)+'.','Divide los dos lados entre '+n(a)+'.']],[n(c-b)+' ÷ '+pn(a)+' = '+n(x),n(c-b)+' ÷ '+pn(a)+' = '+n(x)])];
  if (ineq) steps.push(SB.fixed(['The solution is','La solución es'],['x '+sy+' '+n(x),'x '+flip[sy]+' '+n(x)],a<0?1:0,[['Did you divide by a negative?','¿Dividiste entre un negativo?']],[a<0?'Divided by a negative, so flip: x '+res+' '+n(x):'No flip: x '+res+' '+n(x),a<0?'Dividiste entre un negativo, así que invierte: x '+res+' '+n(x):'Sin invertir: x '+res+' '+n(x)]));
  return {q:{en:'Solve: '+SB.coef(a,'x')+SB.term(b,'')+' '+rel+' '+n(c),es:'Resuelve: '+SB.coef(a,'x')+SB.term(b,'')+' '+rel+' '+n(c)}, steps:steps};
}

var CFG={"tm": 4, "day": 5, "gk": "g7-", "grade": {"en": "Grade 7", "es": "Grado 7"}, "img": "cumbre-climbing", "trail": {"en": "Two-Step Trail", "es": "Sendero de dos pasos"}, "topic": {"en": "Two-step equations and inequalities", "es": "Ecuaciones y desigualdades de dos pasos"}, "strategy": {"name": {"en": "Undo table", "es": "Tabla de deshacer"}, "steps": [{"en": "Undo + or − first: do the opposite on both sides.", "es": "Primero deshaz + o −: haz lo opuesto en los dos lados."}, {"en": "Then undo × or ÷.", "es": "Luego deshaz × o ÷."}, {"en": "Inequality: divide or multiply by a negative → <b>flip</b> the sign.", "es": "Desigualdad: si divides o multiplicas por un negativo → <b>invierte</b> el signo."}, {"en": "Graph: &lt; or &gt; → open point. ≤ or ≥ → closed point.", "es": "Gráfica: &lt; o &gt; → punto abierto. ≤ o ≥ → punto cerrado."}, {"en": "Check: put the answer back in. At least = ≥. At most = ≤.", "es": "Comprueba: sustituye la respuesta. Al menos = ≥. Como máximo = ≤."}]}, "watch": [{"en": "3x + 5 = 26: subtract 5 first, then divide by 3.", "es": "3x + 5 = 26: primero resta 5 y luego divide entre 3."}, {"en": "−2x &gt; 8 → x &lt; −4. Flip when you divide by a negative.", "es": "−2x &gt; 8 → x &lt; −4. Invierte al dividir entre un negativo."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
