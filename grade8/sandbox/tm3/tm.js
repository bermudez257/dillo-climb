/* Grade 8 · Day 4 Trail marker · Proportion Pass · Proportional relationships and y = mx + b. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="gv"></div><div class="ctl">'+SB.slider('m',T({en:'m (rate)',es:'m (razón)'}),-3,3,0.5,2)+SB.slider('b',T({en:'b (start)',es:'b (inicio)'}),-5,5,1,1)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var m=SB.val(el,'m'), b=SB.val(el,'b');
    el.querySelector('#gv').innerHTML=SB.grid({xr:[-6,6],yr:[-6,6],w:380,h:380,curves:[{f:function(x){return m*x+b;}}],pts:[[0,b,'#f28a2e']],labels:[[0.4,b+0.7,'b','#c2410c',15,'start']]}).html;
    el.querySelector('#ro').innerHTML='<b class="big">y = '+(m===0?n(b):SB.coef(m,'x')+(b?SB.term(b,''):''))+'</b><br>'+(b===0?T({en:'b = 0: the line goes through (0, 0). <b>Proportional</b>.',es:'b = 0: la recta pasa por (0, 0). <b>Proporcional</b>.'}):T({en:'b ≠ 0: <b>not proportional</b>.',es:'b ≠ 0: <b>no es proporcional</b>.'}));
  }
  SB.bindSliders(el,['m','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var b=r.pick([10,15,20,25,30,40]), m=r.pick([2,3,4,5,6,8]), w=r.pick([['saves','ahorra','per week','por semana'],['pays','paga','per hour','por hora'],['adds','agrega','per day','por día']]);
    return {q:{en:'Ana starts with $'+b+' and '+w[0]+' $'+m+' '+w[2]+'. Write y = mx + b.',es:'Ana empieza con $'+b+' y '+w[1]+' $'+m+' '+w[3]+'. Escribe y = mx + b.'}, steps:[
      SB.num(['m (the rate) =','m (la razón) ='],m,[['The rate is the amount '+w[2]+'.','La razón es la cantidad '+w[3]+'.']],['m = '+m,'m = '+m]),
      SB.num(['b (the start) =','b (el inicio) ='],b,[['The start is the amount at x = 0.','El inicio es la cantidad cuando x = 0.']],['b = '+b,'b = '+b]),
      SB.pick(r,['The equation is','La ecuación es'],'y = '+m+'x + '+b,['y = '+b+'x + '+m,'y = '+(m+b)+'x','y = '+m+'x'],[['Rate times x, plus the start.','La razón por x, más el inicio.']],['y = '+m+'x + '+b,'y = '+m+'x + '+b])]};
  }
  if (k===1){ var m2=r.pick([-3,-2,2,3,4,5]), b2=r.int(-4,9), x0=r.int(1,3), xs=[x0,x0+1,x0+2];
    return {q:{en:'Write y = mx + b for the table.',es:'Escribe y = mx + b para la tabla.'}, visual:SB.table(['x','y'],xs.map(function(x){return [x,n(m2*x+b2)];})), steps:[
      SB.num(['m = change in y ÷ change in x =','m = cambio en y ÷ cambio en x ='],m2,[['y changes by '+n(m2)+' each time x goes up 1.','y cambia '+n(m2)+' cada vez que x sube 1.']],['m = '+n(m2),'m = '+n(m2)]),
      SB.num(['Back up to x = 0. b =','Retrocede hasta x = 0. b ='],b2,[['From x = '+x0+', subtract m '+x0+' time(s): '+n(m2*x0+b2)+' − '+pn(m2*x0)+'.','Desde x = '+x0+', resta m '+x0+' vez/veces: '+n(m2*x0+b2)+' − '+pn(m2*x0)+'.']],['b = '+n(m2*x0+b2)+' − '+pn(m2*x0)+' = '+n(b2),'b = '+n(m2*x0+b2)+' − '+pn(m2*x0)+' = '+n(b2)])]};
  }
  var x=r.pick([2,3,4,5,6]), kk=r.pick([2,3,4,5,7]), y=x*kk, x2=r.pick([8,9,10,12]);
  return {q:{en:'y varies directly with x. y = '+y+' when x = '+x+'. Find y when x = '+x2+'.',es:'y varía directamente con x. y = '+y+' cuando x = '+x+'. Halla y cuando x = '+x2+'.'}, steps:[
    SB.num(['k = y ÷ x =','k = y ÷ x ='],kk,[['Direct variation: y = kx, so k = [[y~x]].','Variación directa: y = kx, así que k = [[y~x]].']],['k = '+y+' ÷ '+x+' = '+kk,'k = '+y+' ÷ '+x+' = '+kk]),
    SB.num(['y = '+kk+' · '+x2+' =','y = '+kk+' · '+x2+' ='],kk*x2,[['Use y = '+kk+'x.','Usa y = '+kk+'x.']],['y = '+kk*x2,'y = '+kk*x2])]};
}

var CFG={"tm": 3, "day": 4, "gk": "g8-", "grade": {"en": "Grade 8", "es": "Grado 8"}, "img": "cumbre-planting-flag", "trail": {"en": "Proportion Pass", "es": "Paso de las proporciones"}, "topic": {"en": "Proportional relationships and y = mx + b", "es": "Relaciones proporcionales y y = mx + b"}, "strategy": {"name": {"en": "Build y = mx + b", "es": "Arma y = mx + b"}, "steps": [{"en": "m is the rate: the amount <b>each</b> or <b>per</b> step.", "es": "m es la razón: la cantidad por <b>cada</b> paso."}, {"en": "b is the start: the value when x = 0.", "es": "b es el inicio: el valor cuando x = 0."}, {"en": "Table not starting at 0? Back up one step at a time to x = 0.", "es": "¿La tabla no empieza en 0? Retrocede paso a paso hasta x = 0."}, {"en": "Proportional means y = kx: b = 0 and the line goes through (0, 0).", "es": "Proporcional significa y = kx: b = 0 y la recta pasa por (0, 0)."}, {"en": "Direct variation: find k = [[y~x]] first, then use y = kx.", "es": "Variación directa: primero halla k = [[y~x]] y luego usa y = kx."}]}, "watch": [{"en": "“$10 deposit plus $4 per hour” is y = 4x + 10, not y = 10x + 4.", "es": "“Depósito de $10 más $4 por hora” es y = 4x + 10, no y = 10x + 4."}, {"en": "Not every straight line is proportional. Check for (0, 0).", "es": "No toda recta es proporcional. Busca el punto (0, 0)."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
