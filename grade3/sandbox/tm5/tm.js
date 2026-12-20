/* Grade 3 · Day 6 Trail marker · Pattern Point · Patterns in tables, even and odd numbers. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('m',T({en:'Rule: 0 = add, 1 = multiply',es:'Regla: 0 = sumar, 1 = multiplicar'}),0,1,1,1)+SB.slider('k',T({en:'By',es:'Por'}),2,9,1,3)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var mul=SB.val(el,'m')===1, k=SB.val(el,'k'), xs=[1,2,4,5], f=function(x){ return mul?x*k:x+k; };
    el.querySelector('#v').innerHTML=SB.table([{en:'Input',es:'Entrada'},{en:'Output',es:'Salida'},{en:'Even or odd?',es:'¿Par o impar?'}],xs.map(function(x){ return [x,f(x),f(x)%2?{en:'odd',es:'impar'}:{en:'even',es:'par'}]; }),'big');
    el.querySelector('#ro').innerHTML=T({en:'Rule: ',es:'Regla: '})+'<b class="big">'+(mul?'× ':'+ ')+k+'</b><br>'+T({en:'Look across each row.',es:'Mira cada fila.'})+'<br>'+T({en:'Even: ends in 0, 2, 4, 6, 8.',es:'Par: termina en 0, 2, 4, 6, 8.'}); }
  SB.bindSliders(el,['m','k'],draw); draw();
}
function gen(r){
  if (r.int(0,2)===0){ var n0=r.int(11,999), ev=n0%2===0;
    return {q:{en:'Is '+n0+' even or odd?',es:'¿'+n0+' es par o impar?'}, steps:[
      SB.num(['The last digit is','El último dígito es'],n0%10,[['Look only at the ones digit.','Mira solo el dígito de las unidades.']],[String(n0%10),String(n0%10)]),
      SB.fixed([n0+' is',n0+' es'],[['even','par'],['odd','impar']],ev?0:1,[['Even: 0, 2, 4, 6, 8. Odd: 1, 3, 5, 7, 9.','Par: 0, 2, 4, 6, 8. Impar: 1, 3, 5, 7, 9.']],[ev?'Even.':'Odd.',ev?'Par.':'Impar.'])]};
  }
  var mul=r.int(0,1)===1, c=r.int(2,9), xs=[1,2,4], f=function(x){ return mul?x*c:x+c; }, miss=r.int(5,9);
  var R=mul?'× '+c:'+ '+c, wr=mul?['+ '+(c+1),'× '+(c+1)]:['× '+(c+1),'+ '+(c+1)];
  if (mul && 1+(c+1)===c) wr[0]='+ '+(c+2);
  return {q:{en:'Find the rule. Then find the output for '+miss+'.',es:'Halla la regla. Luego halla la salida para '+miss+'.'}, visual:SB.table([{en:'Input',es:'Entrada'},{en:'Output',es:'Salida'}],xs.map(function(x){ return [x,f(x)]; }).concat([[miss,'?']])), steps:[
    SB.pick(r,['The rule is','La regla es'],R,wr,[['Test the rule on EVERY row. Look across, input to output.','Prueba la regla en CADA fila. Mira de la entrada a la salida.']],[R+' works on every row.',R+' funciona en cada fila.']),
    SB.num(['Output for '+miss+' =','Salida para '+miss+' ='],f(miss),[['Use the rule on '+miss+'.','Usa la regla con '+miss+'.']],[miss+' '+R+' = '+f(miss),miss+' '+R+' = '+f(miss)])]};
}

var CFG={"tm": 5, "day": 6, "gk": "g3-", "grade": {"en": "Grade 3", "es": "Grado 3"}, "img": "cumbre-thinking", "trail": {"en": "Pattern Point", "es": "Mirador de patrones"}, "topic": {"en": "Patterns in tables, even and odd numbers", "es": "Patrones en tablas, números pares e impares"}, "strategy": {"name": {"en": "Rule table", "es": "Tabla de la regla"}, "steps": [{"en": "Look across each row: input → output.", "es": "Mira cada fila: entrada → salida."}, {"en": "Try + or − on the first row.", "es": "Prueba + o − en la primera fila."}, {"en": "Try × on the first row.", "es": "Prueba × en la primera fila."}, {"en": "Keep the rule that works on EVERY row.", "es": "Quédate con la regla que funciona en CADA fila."}, {"en": "Even numbers end in 0, 2, 4, 6, 8. Odd end in 1, 3, 5, 7, 9.", "es": "Los pares terminan en 0, 2, 4, 6, 8. Los impares en 1, 3, 5, 7, 9."}]}, "watch": [{"en": "Test the rule on every row, not just one.", "es": "Prueba la regla en cada fila, no solo en una."}, {"en": "Even or odd: look at the LAST digit.", "es": "Par o impar: mira el ÚLTIMO dígito."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
