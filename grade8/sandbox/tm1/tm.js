/* Grade 8 · Day 2 Trail marker · Real Number Ridge · Real numbers. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('n',T({en:'Number under the root',es:'Número dentro de la raíz'}),2,120,1,30)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var N=SB.val(el,'n'), lo=Math.floor(Math.sqrt(N)), hi=lo+1, r=Math.sqrt(N), t=Math.round(r*10)/10;
    if (lo*lo===N) hi=lo;
    var g=SB.nl({min:lo-1,max:lo+2,step:0.1,lab:1,pts:[[t,'#f28a2e','√'+N]],w:500});
    el.querySelector('#v').innerHTML=g.html;
    el.querySelector('#ro').innerHTML = (lo*lo===N ? M(n(N)+' = '+lo+'^2')+'<br><b class="big">√'+N+' = '+lo+'</b><br>'+T({en:'A perfect square: √'+N+' is rational.',es:'Un cuadrado perfecto: √'+N+' es racional.'})
      : M(lo*lo+' &lt; '+N+' &lt; '+(hi*hi))+'<br>'+lo+' &lt; √'+N+' &lt; '+hi+'<br>'+M(t+'^2 = '+n(Math.round(t*t*100)/100))+'<br><b class="big">√'+N+' ≈ '+t+'</b><br>'+T({en:'Not a perfect square: √'+N+' is irrational.',es:'No es un cuadrado perfecto: √'+N+' es irracional.'})); }
  SB.bindSliders(el,['n'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var N; do { N=r.int(5,140); } while (Math.round(Math.sqrt(N))**2===N);
    var lo=Math.floor(Math.sqrt(N)), t=Math.round(Math.sqrt(N)*10)/10;
    return {q:{en:'Estimate √('+N+') to the nearest tenth.',es:'Estima √('+N+') a la décima más cercana.'}, steps:[
      SB.num(['Which perfect square is just below '+N+'? Type its square root.','¿Qué cuadrado perfecto está justo debajo de '+N+'? Escribe su raíz cuadrada.'],lo,[['List squares: '+[lo-1,lo,lo+1].map(function(x){return x+'^2 = '+x*x;}).join(', '),'Haz la lista: '+[lo-1,lo,lo+1].map(function(x){return x+'^2 = '+x*x;}).join(', ')]],[lo*lo+' &lt; '+N+' &lt; '+(lo+1)*(lo+1)+', so √('+N+') is between '+lo+' and '+(lo+1)+'.',lo*lo+' &lt; '+N+' &lt; '+(lo+1)*(lo+1)+', así que √('+N+') está entre '+lo+' y '+(lo+1)+'.']),
      SB.num(['Estimate √('+N+') to the nearest tenth.','Estima √('+N+') a la décima más cercana.'],t,[['Square your guess: '+t+'^2 = '+n(Math.round(t*t*100)/100)+'. Is that close to '+N+'?','Eleva tu estimación al cuadrado: '+t+'^2 = '+n(Math.round(t*t*100)/100)+'. ¿Está cerca de '+N+'?']],[t+'^2 = '+n(Math.round(t*t*100)/100)+' is the closest tenth to '+N+'.',t+'^2 = '+n(Math.round(t*t*100)/100)+' es la décima más cercana a '+N+'.'],{tol:0.01})]};
  }
  if (k===1){ var d=r.pick([3,4,5,6,7]), e=r.int(2,6), big=r.int(0,1)===1, val=big? d*Math.pow(10,e) : d/Math.pow(10,e);
    var std = big ? SB.comma(val) : val.toFixed(e);
    return {q:{en:'Write '+std+' in scientific notation: '+d+' × 10 to what power?',es:'Escribe '+std+' en notación científica: '+d+' × 10 elevado a qué potencia?'}, steps:[
      SB.fixed(['Is the number greater than 1 or less than 1?','¿El número es mayor que 1 o menor que 1?'],[['greater than 1','mayor que 1'],['less than 1','menor que 1']],big?0:1,[['Small numbers (less than 1) get a negative exponent.','Los números pequeños (menores que 1) llevan exponente negativo.']],[big?'Greater than 1, so the exponent is positive.':'Less than 1, so the exponent is negative.',big?'Mayor que 1, así que el exponente es positivo.':'Menor que 1, así que el exponente es negativo.']),
      SB.num(['The exponent is','El exponente es'],big?e:-e,[['Count how many places the decimal point moves to get '+d+'.','Cuenta cuántos lugares se mueve el punto decimal para llegar a '+d+'.']],[std+' = '+d+' × 10^('+n(big?e:-e)+')',std+' = '+d+' × 10^('+n(big?e:-e)+')'])]};
  }
  var a=r.int(3,9), sq=a*a+r.int(1,2*a), rt=Math.sqrt(sq), dec=Math.round((rt+r.pick([-0.15,0.12,0.2]))*100)/100;
  var vals=[[rt,'√('+sq+')'],[dec,String(dec)],[a+0.5,String(a+0.5)]].sort(function(x,y){return x[0]-y[0];});
  var least=vals[0][1], greatest=vals[2][1];
  var opts=vals.map(function(v){return v[1];});
  return {q:{en:'Order from least to greatest: √('+sq+'), '+dec+', '+(a+0.5)+'.',es:'Ordena de menor a mayor: √('+sq+'), '+dec+', '+(a+0.5)+'.'}, steps:[
    SB.num(['√('+sq+') to the hundredths is','√('+sq+') a los centésimos es'],Math.round(rt*100)/100,[[a*a+' &lt; '+sq+' &lt; '+(a+1)*(a+1)+', so it is '+a+' point something.',a*a+' &lt; '+sq+' &lt; '+(a+1)*(a+1)+', así que es '+a+' punto algo.']],['√('+sq+') ≈ '+(Math.round(rt*100)/100),'√('+sq+') ≈ '+(Math.round(rt*100)/100)],{tol:0.011}),
    SB.fixed(['Which number is the least?','¿Cuál número es el menor?'],opts,0,[['Write all three to the hundredths and compare digit by digit.','Escribe los tres a los centésimos y compara dígito por dígito.']],['Least: '+least+'. Order: '+opts.join(' &lt; '),'Menor: '+least+'. Orden: '+opts.join(' &lt; ')]),
    SB.fixed(['Which number is the greatest?','¿Cuál número es el mayor?'],opts,2,[['Compare the tenths, then the hundredths.','Compara las décimas y luego los centésimos.']],['Greatest: '+greatest+'.','Mayor: '+greatest+'.'])]};
}

var CFG={"tm": 1, "day": 2, "gk": "g8-", "grade": {"en": "Grade 8", "es": "Grado 8"}, "img": "cumbre-thinking", "trail": {"en": "Real Number Ridge", "es": "Cresta de los números reales"}, "topic": {"en": "Real numbers", "es": "Números reales"}, "strategy": {"name": {"en": "Perfect-square ladder", "es": "Escalera de cuadrados perfectos"}, "steps": [{"en": "List the perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 …", "es": "Haz la lista de cuadrados perfectos: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 …"}, {"en": "√n sits between the two perfect squares around n: 25 &lt; 30 &lt; 36, so 5 &lt; √30 &lt; 6.", "es": "√n queda entre los dos cuadrados perfectos alrededor de n: 25 &lt; 30 &lt; 36, así que 5 &lt; √30 &lt; 6."}, {"en": "Estimate the tenth: square your guess and check. 5.5^2 = 30.25.", "es": "Estima la décima: eleva al cuadrado tu estimación y comprueba. 5.5^2 = 30.25."}, {"en": "To order, write every number as a decimal to the thousandths, then compare.", "es": "Para ordenar, escribe cada número como decimal hasta los milésimos y compara."}, {"en": "Scientific notation: a × 10^n with 1 ≤ a &lt; 10. Small numbers get a <b>negative</b> exponent.", "es": "Notación científica: a × 10^n con 1 ≤ a &lt; 10. Los números pequeños llevan exponente <b>negativo</b>."}]}, "watch": [{"en": "√50 is about 7.1, not 25. A square root is not half.", "es": "√50 es aproximadamente 7.1, no 25. La raíz cuadrada no es la mitad."}, {"en": "√49 = 7 is rational. A radical sign alone does not make a number irrational.", "es": "√49 = 7 es racional. El signo de raíz no hace que un número sea irracional."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
