/* Day 2 Trail marker · Power Pass · exponents, radicals and polynomials. (c) Dillo Climb */
(function(){
var T=SB.T, M=SB.M, n=SB.n;
function expander(el){
  var op='prod';
  el.innerHTML='<div class="model"><div class="ctl">'+
    SB.seg('op',[['prod',T({en:'Multiply',es:'Multiplicar'})+' x<sup>a</sup> · x<sup>b</sup>'],['pow',T({en:'Power',es:'Potencia'})+' (x<sup>a</sup>)<sup>b</sup>'],['quo',T({en:'Divide',es:'Dividir'})]],op)+
    SB.slider('a','a',1,6,1,3)+SB.slider('b','b',1,5,1,2)+
    '</div><div class="vis"><div id="ex"></div><div class="readout" id="ro" style="margin-top:8px"></div></div></div>'+
    '<h3 style="margin-top:18px">'+T({en:'Area model: multiply two binomials',es:'Modelo de área: multiplica dos binomios'})+'</h3>'+
    '<div class="model"><div class="ctl">'+SB.slider('p','p',-6,6,1,3)+SB.slider('q','q',-6,6,1,2)+'</div><div class="vis"><div id="ar"></div></div></div>';
  function xs(k,cls){ var s=''; for(var i=0;i<k;i++) s+='<span class="xt'+(cls&&i<cls?' cut':'')+'">x</span>'; return s; }
  function draw(){
    var a=SB.val(el,'a'), b=SB.val(el,'b'), h='', r='';
    if (op==='prod'){ h='<div class="tiles"><span class="grp">'+xs(a)+'</span> · <span class="grp">'+xs(b)+'</span></div>';
      r=M('x^'+a+' · x^'+b+' = x^('+a+' + '+b+') = <b>x^'+(a+b)+'</b>')+'<br>'+T({en:'Count the x\'s: ',es:'Cuenta las x: '})+a+' + '+b+' = '+(a+b)+'. '+T({en:'Multiplying → add the exponents.',es:'Al multiplicar → suma los exponentes.'}); }
    else if (op==='pow'){ for(var i=0;i<b;i++) h+='<span class="grp">'+xs(a)+'</span> ';
      h='<div class="tiles">'+h+'</div>'; r=M('(x^'+a+')^'+b+' = <b>x^'+(a*b)+'</b>')+'<br>'+b+' '+T({en:'groups of',es:'grupos de'})+' '+a+' = '+(a*b)+' x. '+T({en:'Power of a power → multiply.',es:'Potencia de potencia → multiplica.'}); }
    else { var c=Math.min(a,b);
      h='<div style="display:inline-block;text-align:center"><div class="tiles" style="justify-content:center">'+xs(a,c)+'</div><div style="border-top:3px solid #1c2541;margin:4px 0"></div><div class="tiles" style="justify-content:center">'+xs(b,c)+'</div></div>';
      var res = a>b ? '<b>x^'+(a-b)+'</b>' : (a===b ? '<b>1</b>' : '<b>[[1~x^'+(b-a)+']]</b> = x^(−'+(b-a)+')');
      r=M('[[x^'+a+'~x^'+b+']] = x^('+a+' − '+b+') = '+res)+'<br>'+T({en:'Each x on top cancels one x on the bottom. Dividing → subtract.',es:'Cada x de arriba se cancela con una x de abajo. Al dividir → resta.'}); }
    el.querySelector('#ex').innerHTML=h; el.querySelector('#ro').innerHTML=r;
    var p=SB.val(el,'p'), q=SB.val(el,'q'), sg=function(v){ return (v<0?'−':'+')+Math.abs(v); };
    el.querySelector('#ar').innerHTML='<table class="area"><tr><th></th><th>x</th><th>'+sg(q)+'</th></tr><tr><th>x</th><td>'+M('x^2')+'</td><td>'+SB.coef(q,'x')+'</td></tr><tr><th>'+sg(p)+'</th><td>'+SB.coef(p,'x')+'</td><td>'+n(p*q)+'</td></tr></table>'+
      '<div class="readout" style="margin-top:8px">'+M('(x '+(p<0?'− ':'+ ')+Math.abs(p)+')(x '+(q<0?'− ':'+ ')+Math.abs(q)+') = <b>'+SB.poly([1,p+q,p*q],['x^2','x',''])+'</b>')+'<br>'+T({en:'Middle term: ',es:'Término del medio: '})+SB.coef(p,'x')+' + '+SB.coef(q,'x')+' = '+(p+q===0?'0':SB.coef(p+q,'x'))+'</div>';
  }
  SB.bindSeg(el,'op',function(v){ op=v; draw(); }); SB.bindSliders(el,['a','b','p','q'],draw); draw();
}
function gen(r){
  var k=r.int(0,3);
  if (k===0){ var a=r.int(2,7), b=r.int(2,6), c=r.int(2,5), d=r.int(2,4);
    return { q:{en:'Simplify '+M('('+c+'x^'+a+')('+d+'x^'+b+')')+'.',es:'Simplifica '+M('('+c+'x^'+a+')('+d+'x^'+b+')')+'.'},
      steps:[{ask:{en:'Multiply the coefficients: '+c+' · '+d+' =',es:'Multiplica los coeficientes: '+c+' · '+d+' ='},kind:'num',ans:c*d,hints:[{en:'Coefficients are the numbers in front. Multiply them like normal.',es:'Los coeficientes son los números de adelante. Multiplícalos como siempre.'}],why:{en:c+' · '+d+' = '+(c*d)+'.',es:c+' · '+d+' = '+(c*d)+'.'}},
             {ask:{en:'Same base x, multiplying. The new exponent is',es:'Misma base x, multiplicando. El nuevo exponente es'},kind:'num',ans:a+b,hints:[{en:'Expand: '+a+' x\'s times '+b+' x\'s. How many x\'s in all?',es:'Desarrolla: '+a+' x por '+b+' x. ¿Cuántas x hay en total?'},{en:'Multiply → add the exponents.',es:'Multiplicar → suma los exponentes.'}],why:{en:a+' + '+b+' = '+(a+b)+', so the answer is '+M((c*d)+'x^'+(a+b))+'.',es:a+' + '+b+' = '+(a+b)+', así que la respuesta es '+M((c*d)+'x^'+(a+b))+'.'}}]};
  }
  if (k===1){ var c1=r.int(2,4), a1=r.int(2,5), p=r.int(2,3);
    var cp=Math.pow(c1,p);
    return { q:{en:'Simplify '+M('('+c1+'x^'+a1+')^'+p)+'.',es:'Simplifica '+M('('+c1+'x^'+a1+')^'+p)+'.'},
      steps:[{ask:{en:'Raise the coefficient: '+M(c1+'^'+p)+' =',es:'Eleva el coeficiente: '+M(c1+'^'+p)+' ='},kind:'num',ans:cp,hints:[{en:'The power is for EVERYTHING inside: '+c1+' too. '+M(c1+'^'+p)+' means '+c1+' used '+p+' times.',es:'La potencia es para TODO lo de adentro: también el '+c1+'. '+M(c1+'^'+p)+' significa '+c1+' usado '+p+' veces.'}],why:{en:M(c1+'^'+p)+' = '+cp+'. Not '+(c1*p)+'.',es:M(c1+'^'+p)+' = '+cp+'. No '+(c1*p)+'.'}},
             {ask:{en:'Power of a power: the new exponent on x is',es:'Potencia de potencia: el nuevo exponente de x es'},kind:'num',ans:a1*p,hints:[{en:p+' groups of '+M('x^'+a1)+'. How many x\'s?',es:p+' grupos de '+M('x^'+a1)+'. ¿Cuántas x?'},{en:'Power of a power → multiply the exponents.',es:'Potencia de potencia → multiplica los exponentes.'}],why:{en:a1+' · '+p+' = '+(a1*p)+'. Answer: '+M(cp+'x^'+(a1*p))+'.',es:a1+' · '+p+' = '+(a1*p)+'. Respuesta: '+M(cp+'x^'+(a1*p))+'.'}}]};
  }
  if (k===2){ var rt=r.int(2,5), kk=r.pick([2,3]), pw=r.pick([1,2]); if(kk===3) rt=r.int(2,4); var base=Math.pow(rt,kk);
    var ex = pw===1 ? '[['+1+'~'+kk+']]' : '[['+pw+'~'+kk+']]';
    var steps=[{ask:{en:'Root first. What number used '+kk+' times makes '+base+'?',es:'Primero la raíz. ¿Qué número usado '+kk+' veces da '+base+'?'},kind:'num',ans:rt,hints:[{en:'The bottom of the exponent ('+kk+') is the root.',es:'El número de abajo del exponente ('+kk+') es la raíz.'},{en:'Try 2, 3, 4, 5: '+(kk===2?'2 · 2, 3 · 3, …':'2 · 2 · 2, 3 · 3 · 3, …'),es:'Prueba 2, 3, 4, 5: '+(kk===2?'2 · 2, 3 · 3, …':'2 · 2 · 2, 3 · 3 · 3, …')}],why:{en:(kk===2?rt+' · '+rt:rt+' · '+rt+' · '+rt)+' = '+base+'.',es:(kk===2?rt+' · '+rt:rt+' · '+rt+' · '+rt)+' = '+base+'.'}}];
    if (pw===2) steps.push({ask:{en:'Now the top of the exponent: '+M(rt+'^2')+' =',es:'Ahora el número de arriba del exponente: '+M(rt+'^2')+' ='},kind:'num',ans:rt*rt,hints:[{en:'The top number (2) is the power. Square your root.',es:'El número de arriba (2) es la potencia. Eleva tu raíz al cuadrado.'}],why:{en:M(base+'^('+ex+')')+' = '+M(rt+'^2')+' = '+(rt*rt)+'.',es:M(base+'^('+ex+')')+' = '+M(rt+'^2')+' = '+(rt*rt)+'.'}});
    return { q:{en:'Evaluate '+M(base+'^('+ex+')')+'.',es:'Evalúa '+M(base+'^('+ex+')')+'.'}, steps:steps };
  }
  var a2=r.int(1,6), b2=r.int(-6,6), c2=r.int(-9,9), d2=r.int(1,5), e2=r.nz(-6,6), f2=r.nz(-9,9);
  var P1=SB.poly([a2,b2,c2],['x^2','x','']), P2=SB.poly([d2,e2,f2],['x^2','x','']);
  return { q:{en:'Subtract: '+M('('+P1+') − ('+P2+')'),es:'Resta: '+M('('+P1+') − ('+P2+')')},
    steps:[{ask:{en:'Change every sign in the second polynomial. It becomes',es:'Cambia todos los signos del segundo polinomio. Queda'},kind:'choice',
        opts:null,ans:0,hints:[{en:'The minus sign goes to EVERY term, not just the first one.',es:'El signo menos va a TODOS los términos, no solo al primero.'}],why:{en:'Every sign flips: '+M(SB.poly([-d2,-e2,-f2],['x^2','x',''])),es:'Todos los signos cambian: '+M(SB.poly([-d2,-e2,-f2],['x^2','x','']))}},
      {ask:{en:'Combine the '+M('x^2')+' terms. Coefficient:',es:'Combina los términos '+M('x^2')+'. Coeficiente:'},kind:'num',ans:a2-d2,hints:[{en:a2+' − '+d2,es:a2+' − '+d2}],why:{en:a2+' − '+d2+' = '+n(a2-d2)+'.',es:a2+' − '+d2+' = '+n(a2-d2)+'.'}},
      {ask:{en:'Combine the x terms. Coefficient:',es:'Combina los términos en x. Coeficiente:'},kind:'num',ans:b2-e2,hints:[{en:n(b2)+' − ('+n(e2)+')',es:n(b2)+' − ('+n(e2)+')'}],why:{en:n(b2)+' − ('+n(e2)+') = '+n(b2-e2)+'.',es:n(b2)+' − ('+n(e2)+') = '+n(b2-e2)+'.'}},
      {ask:{en:'Combine the numbers (constants):',es:'Combina los números (constantes):'},kind:'num',ans:c2-f2,hints:[{en:n(c2)+' − ('+n(f2)+')',es:n(c2)+' − ('+n(f2)+')'}],why:{en:'Answer: '+M(SB.poly([a2-d2,b2-e2,c2-f2],['x^2','x',''])),es:'Respuesta: '+M(SB.poly([a2-d2,b2-e2,c2-f2],['x^2','x','']))}}],
    _fix:function(rr){ var ch=SB.choices(rr, M(SB.poly([-d2,-e2,-f2],['x^2','x',''])), [M(SB.poly([-d2,e2,f2],['x^2','x',''])), M(SB.poly([d2,e2,f2],['x^2','x',''])), M(SB.poly([-d2,-e2,f2],['x^2','x','']))]); this.steps[0].opts=ch.opts; this.steps[0].ans=ch.ans; } };
}
function genFixed(r){ var p=gen(r); if(p._fix) p._fix(r); return p; }
SB.page({ tm:1, day:2, img:'cumbre-thinking', trail:{en:'Power Pass',es:'Paso de las Potencias'},
  topic:{en:'Exponents, radicals and polynomials',es:'Exponentes, radicales y polinomios'},
  strategy:{ name:{en:'Expand it, count it',es:'Desarróllalo y cuéntalo'}, steps:[
    {en:'Multiply same base → <b>add</b> exponents. Expand to see why: x<sup>3</sup> · x<sup>2</sup> = (x·x·x)(x·x).',es:'Multiplica la misma base → <b>suma</b> exponentes. Desarrolla para ver por qué: x<sup>3</sup> · x<sup>2</sup> = (x·x·x)(x·x).'},
    {en:'Divide → <b>subtract</b>. Power of a power → <b>multiply</b>.',es:'Divide → <b>resta</b>. Potencia de potencia → <b>multiplica</b>.'},
    {en:'Raise the coefficient too: (3x<sup>2</sup>)<sup>2</sup> = 9x<sup>4</sup>.',es:'Eleva también el coeficiente: (3x<sup>2</sup>)<sup>2</sup> = 9x<sup>4</sup>.'},
    {en:'Rational exponent: bottom = root, top = power. Root first.',es:'Exponente racional: abajo = raíz, arriba = potencia. Primero la raíz.'},
    {en:'Subtract a polynomial → change <b>every</b> sign, then combine like terms.',es:'Resta un polinomio → cambia <b>todos</b> los signos y combina términos semejantes.'}]},
  watch:[{en:'27^([[2~3]]) is 9, not 18.',es:'27^([[2~3]]) es 9, no 18.'},{en:'(x + 3)^2 is not x^2 + 9. Use the area model.',es:'(x + 3)^2 no es x^2 + 9. Usa el modelo de área.'}],
  model: expander, gen: genFixed });
})();
