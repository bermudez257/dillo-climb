/* Grade 5 · Day 8 Trail marker · Bracket Boulders · Order of operations and prime numbers. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'a',es:'a'}),2,5,1,2)+SB.slider('b',T({en:'b',es:'b'}),1,9,1,3)+SB.slider('c',T({en:'c',es:'c'}),1,9,1,4)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b'), c=SB.val(el,'c'), p=c+1, q=b+p, v=a*q;
    el.querySelector('#v').innerHTML='<div class="big" style="font-size:32px;text-align:center;padding:24px 0">'+a+' × [ '+b+' + <span style="color:#c2410c">( '+c+' + 1 )</span> ]</div>';
    el.querySelector('#ro').innerHTML='1. ( ): '+c+' + 1 = '+p+'<br>2. [ ]: '+b+' + '+p+' = '+q+'<br>3. ×: '+a+' × '+q+' = <b class="big">'+v+'</b>'; }
  SB.bindSliders(el,['a','b','c'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var a=r.int(2,5), b=r.int(1,9), c=r.int(2,9), d=r.int(1,c-1), p=c-d, q=b+p;
    var e=a+' × ['+b+' + ('+c+' − '+d+')]';
    return {q:{en:'Find '+e+'.',es:'Halla '+e+'.'}, steps:[
      SB.num(['Parentheses: '+c+' − '+d+' =','Paréntesis: '+c+' − '+d+' ='],p,[['Start with the innermost grouping.','Empieza con la agrupación de adentro.']],[String(p),String(p)]),
      SB.num(['Brackets: '+b+' + '+p+' =','Corchetes: '+b+' + '+p+' ='],q,[['Now the brackets.','Ahora los corchetes.']],[String(q),String(q)]),
      SB.num(['Value =','Valor ='],a*q,[[a+' × '+q,a+' × '+q]],[a+' × '+q+' = '+a*q,a+' × '+q+' = '+a*q])]};
  }
  if (k===1){ var x=r.int(2,20), y=r.int(2,6), z=r.int(2,6);
    return {q:{en:'Find '+x+' + '+y+' × '+z+'.',es:'Halla '+x+' + '+y+' × '+z+'.'}, steps:[
      SB.pick(r,['The first step is','El primer paso es'],y+' × '+z,[x+' + '+y],[['Multiply before you add.','Multiplica antes de sumar.']],[y+' × '+z+' = '+y*z,y+' × '+z+' = '+y*z]),
      SB.num(['Value =','Valor ='],x+y*z,[[x+' + '+y*z,x+' + '+y*z]],[x+' + '+y*z+' = '+(x+y*z),x+' + '+y*z+' = '+(x+y*z)])]};
  }
  var L=[[2,1],[3,1],[5,1],[7,1],[11,1],[13,1],[17,1],[19,1],[23,1],[29,1],[31,1],[37,1],[41,1],[43,1],[47,1],[53,1],[9,0],[15,0],[21,0],[25,0],[27,0],[33,0],[35,0],[39,0],[45,0],[49,0],[51,0],[57,0]];
  var it=r.pick(L), N=it[0], pr=it[1]===1, f=0; if(!pr){ for(var i=3;i<N;i++) if(N%i===0){ f=i; break; } }
  return {q:{en:'Is '+N+' prime or composite?',es:'¿'+N+' es primo o compuesto?'}, steps:[
    SB.fixed(['Does '+N+' have a factor other than 1 and '+N+'?','¿'+N+' tiene un factor además de 1 y '+N+'?'],[['yes','sí'],['no','no']],pr?1:0,[['Try 2, 3, 5, 7.','Prueba 2, 3, 5, 7.']],[pr?'No other factors.':N+' = '+f+' × '+(N/f),pr?'No tiene otros factores.':N+' = '+f+' × '+(N/f)]),
    SB.fixed([N+' is',N+' es'],[['prime','primo'],['composite','compuesto']],pr?0:1,[['Prime: exactly 2 factors.','Primo: exactamente 2 factores.']],[pr?'Prime.':'Composite.',pr?'Primo.':'Compuesto.'])]};
}

var CFG={"tm": 6, "day": 8, "gk": "g5-", "grade": {"en": "Grade 5", "es": "Grado 5"}, "img": "cumbre-climbing", "trail": {"en": "Bracket Boulders", "es": "Rocas de los corchetes"}, "topic": {"en": "Order of operations and prime numbers", "es": "Orden de las operaciones y números primos"}, "strategy": {"name": {"en": "Inside-out table", "es": "Tabla de adentro hacia afuera"}, "steps": [{"en": "Do the parentheses ( ) first.", "es": "Primero los paréntesis ( )."}, {"en": "Then the brackets [ ].", "es": "Luego los corchetes [ ]."}, {"en": "Then × and ÷ from left to right.", "es": "Luego × y ÷ de izquierda a derecha."}, {"en": "Then + and − from left to right.", "es": "Luego + y − de izquierda a derecha."}, {"en": "Prime: exactly 2 factors, 1 and itself. Composite: more than 2.", "es": "Primo: exactamente 2 factores, 1 y él mismo. Compuesto: más de 2."}]}, "watch": [{"en": "2 + 3 × 4 = 14, not 20.", "es": "2 + 3 × 4 = 14, no 20."}, {"en": "21, 27, 39 and 51 are composite, not prime.", "es": "21, 27, 39 y 51 son compuestos, no primos."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
