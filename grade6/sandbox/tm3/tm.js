/* Grade 6 · Day 4 Trail marker · Expression Outpost · Order of operations, exponents and properties. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var ex=[[2,3,4],[5,2,3]];
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'a',es:'a'}),1,9,1,5)+SB.slider('b',T({en:'b',es:'b'}),1,5,1,3)+SB.slider('c',T({en:'c',es:'c'}),1,4,1,2)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b'), c=SB.val(el,'c'), p=Math.pow(b,c), t=p*2, v=a+t;
    el.querySelector('#v').innerHTML='<div class="big" style="font-size:30px;text-align:center;padding:24px 0">'+M(a+' + '+b+'^'+c+' × 2')+'</div>';
    el.querySelector('#ro').innerHTML='1. '+T({en:'Exponent',es:'Exponente'})+': '+M(b+'^'+c)+' = '+Array(c).fill(b).join(' × ')+' = '+p+'<br>2. '+T({en:'Multiply',es:'Multiplica'})+': '+p+' × 2 = '+t+'<br>3. '+T({en:'Add',es:'Suma'})+': '+a+' + '+t+' = <b class="big">'+v+'</b>'; }
  SB.bindSliders(el,['a','b','c'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var a=r.int(10,30), b=r.int(2,5), c=r.int(2,6);
    return {q:{en:'Find '+a+' − '+b+' × '+c+'.',es:'Halla '+a+' − '+b+' × '+c+'.'}, steps:[
      SB.pick(r,['The first step is','El primer paso es'],b+' × '+c,[a+' − '+b],[['Multiply before you subtract.','Multiplica antes de restar.']],[b+' × '+c+' = '+b*c,b+' × '+c+' = '+b*c]),
      SB.num(['Value =','Valor ='],a-b*c,[[a+' − '+b*c,a+' − '+b*c]],[a+' − '+b*c+' = '+(a-b*c),a+' − '+b*c+' = '+(a-b*c)])]};
  }
  if (k===1){ var b2=r.int(2,5), e=r.pick([2,3]), a2=r.int(1,9), m=r.int(2,4);
    return {q:{en:'Find '+a2+' + '+b2+'^'+e+' × '+m+'.',es:'Halla '+a2+' + '+b2+'^'+e+' × '+m+'.'}, steps:[
      SB.num([b2+'^'+e+' =',b2+'^'+e+' ='],Math.pow(b2,e),[[b2+'^'+e+' means '+Array(e).fill(b2).join(' × ')+', not '+b2+' × '+e+'.',b2+'^'+e+' significa '+Array(e).fill(b2).join(' × ')+', no '+b2+' × '+e+'.']],[Array(e).fill(b2).join(' × ')+' = '+Math.pow(b2,e),Array(e).fill(b2).join(' × ')+' = '+Math.pow(b2,e)]),
      SB.num(['Value =','Valor ='],a2+Math.pow(b2,e)*m,[['Multiply next, then add.','Luego multiplica y después suma.']],[a2+' + '+Math.pow(b2,e)+' × '+m+' = '+a2+' + '+Math.pow(b2,e)*m+' = '+(a2+Math.pow(b2,e)*m),a2+' + '+Math.pow(b2,e)+' × '+m+' = '+a2+' + '+Math.pow(b2,e)*m+' = '+(a2+Math.pow(b2,e)*m)])]};
  }
  var c3=r.int(2,6), d3=r.int(1,9);
  return {q:{en:'Use the distributive property: '+c3+'(x + '+d3+').',es:'Usa la propiedad distributiva: '+c3+'(x + '+d3+').'}, steps:[
    SB.num(['Coefficient of x in the answer =','Coeficiente de x en la respuesta ='],c3,[[c3+' · x','  '+c3+' · x']],[c3+' · x = '+c3+'x',c3+' · x = '+c3+'x']),
    SB.num(['Constant term in the answer =','Término constante en la respuesta ='],c3*d3,[['Multiply '+c3+' by '+d3+' too.','Multiplica también '+c3+' por '+d3+'.']],[c3+'(x + '+d3+') = '+c3+'x + '+c3*d3,c3+'(x + '+d3+') = '+c3+'x + '+c3*d3])]};
}

var CFG={"tm": 3, "day": 4, "gk": "g6-", "grade": {"en": "Grade 6", "es": "Grado 6"}, "img": "cumbre-planting-flag", "trail": {"en": "Expression Outpost", "es": "Puesto de expresiones"}, "topic": {"en": "Order of operations, exponents and properties", "es": "Orden de las operaciones, exponentes y propiedades"}, "strategy": {"name": {"en": "First-step table", "es": "Tabla del primer paso"}, "steps": [{"en": "Parentheses first.", "es": "Primero los paréntesis."}, {"en": "Then exponents: 3^2 = 3 × 3 = 9.", "es": "Luego los exponentes: 3^2 = 3 × 3 = 9."}, {"en": "Then × and ÷ from left to right.", "es": "Luego × y ÷ de izquierda a derecha."}, {"en": "Then + and − from left to right.", "es": "Luego + y − de izquierda a derecha."}, {"en": "Distributive property: 3(x + 4) = 3x + 12. Multiply every term.", "es": "Propiedad distributiva: 3(x + 4) = 3x + 12. Multiplica cada término."}]}, "watch": [{"en": "3^2 = 9, not 6.", "es": "3^2 = 9, no 6."}, {"en": "24 ÷ 4 × 2 = 12. Go left to right.", "es": "24 ÷ 4 × 2 = 12. Ve de izquierda a derecha."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
