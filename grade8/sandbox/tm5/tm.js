/* Grade 8 · Day 6 Trail marker · Balance Bridge · Equations with variables on both sides. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var st={a:5,b:2,c:3,d:10};
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl"><div class="seg" id="mv"><button data-v="x">'+T({en:'Subtract the smaller x-term from both sides',es:'Resta el término en x menor en los dos lados'})+'</button><button data-v="k">'+T({en:'Subtract the number from both sides',es:'Resta el número en los dos lados'})+'</button><button data-v="d">'+T({en:'Divide both sides',es:'Divide los dos lados'})+'</button><button data-v="r">'+T({en:'New equation',es:'Ecuación nueva'})+'</button></div><div id="ro" class="readout"></div></div></div>';
  var log=[];
  function side(c,k){ return (c? SB.coef(c,'x'):'')+(k? (c?SB.term(k,''):n(k)) : (c?'':'0')); }
  function draw(){ el.querySelector('#v').innerHTML='<div class="big" style="font-size:28px;text-align:center;padding:30px 0">'+side(st.a,st.b)+' = '+side(st.c,st.d)+'</div>';
    el.querySelector('#ro').innerHTML=log.map(function(l){return '<div>'+l+'</div>';}).join('')||T({en:'Pick a move. Whatever you do to one side, do to the other.',es:'Escoge un paso. Lo que hagas en un lado, hazlo en el otro.'}); }
  el.querySelectorAll('#mv button').forEach(function(b){ b.onclick=function(){ var v=b.getAttribute('data-v');
    if (v==='r'){ var x=Math.floor(Math.random()*6)+1, c=Math.floor(Math.random()*3)+1, a=c+Math.floor(Math.random()*3)+1, bb=Math.floor(Math.random()*9)+1; st={a:a,b:bb,c:c,d:(a-c)*x+bb}; log=[]; }
    else if (v==='x' && st.c){ log.push('−'+SB.coef(st.c,'x')+' '+T({en:'on both sides',es:'en los dos lados'})); st.a-=st.c; st.c=0; }
    else if (v==='k' && st.b && !st.c){ log.push('−'+n(st.b)+' '+T({en:'on both sides',es:'en los dos lados'})); st.d-=st.b; st.b=0; }
    else if (v==='d' && !st.c && !st.b && st.a!==1){ log.push('÷ '+n(st.a)+' '+T({en:'on both sides',es:'en los dos lados'})); st.d=st.d/st.a; st.a=1; log.push('<b class="big">x = '+n(st.d)+'</b>'); }
    draw(); }; });
  draw();
}
function gen(r){
  var x=r.int(-4,9), c=r.int(1,4), a=c+r.int(1,4), b=r.int(-9,9), d=(a-c)*x+b, dist=r.int(0,2)===0;
  if (dist){ var p=r.pick([2,3,4]), q=r.int(1,5), a2=p, c2=r.int(1,p-1)||1; var b2=p*q, d2=(a2-c2)*x+b2;
    return {q:{en:'Solve: '+p+'(x + '+q+') = '+SB.coef(c2,'x')+SB.term(d2,''),es:'Resuelve: '+p+'(x + '+q+') = '+SB.coef(c2,'x')+SB.term(d2,'')}, steps:[
      SB.pick(r,['Distribute: '+p+'(x + '+q+') =','Distribuye: '+p+'(x + '+q+') ='],p+'x + '+(p*q),[p+'x + '+q,(p+q)+'x',p+'x + '+(p+q)],[['Multiply '+p+' by BOTH terms.','Multiplica '+p+' por LOS DOS términos.']],[p+' · x + '+p+' · '+q+' = '+p+'x + '+p*q,p+' · x + '+p+' · '+q+' = '+p+'x + '+p*q]),
      SB.num(['After moving x-terms and numbers: '+SB.coef(a2-c2,'x')+' = ','Después de pasar las x y los números: '+SB.coef(a2-c2,'x')+' = '],(a2-c2)*x,[['Subtract '+SB.coef(c2,'x')+' and '+(p*q)+' from both sides.','Resta '+SB.coef(c2,'x')+' y '+(p*q)+' en los dos lados.']],[SB.coef(a2-c2,'x')+' = '+n(d2)+' − '+p*q+' = '+n((a2-c2)*x),SB.coef(a2-c2,'x')+' = '+n(d2)+' − '+p*q+' = '+n((a2-c2)*x)]),
      SB.num(['x =','x ='],x,[['Divide by '+(a2-c2)+'.','Divide entre '+(a2-c2)+'.']],['x = '+n(x),'x = '+n(x)])]};
  }
  return {q:{en:'Solve: '+SB.coef(a,'x')+SB.term(b,'')+' = '+SB.coef(c,'x')+SB.term(d,''),es:'Resuelve: '+SB.coef(a,'x')+SB.term(b,'')+' = '+SB.coef(c,'x')+SB.term(d,'')}, steps:[
    SB.pick(r,['Subtract '+SB.coef(c,'x')+' from both sides:','Resta '+SB.coef(c,'x')+' en los dos lados:'],SB.coef(a-c,'x')+SB.term(b,'')+' = '+n(d),[SB.coef(a+c,'x')+SB.term(b,'')+' = '+n(d),SB.coef(a-c,'x')+SB.term(b,'')+' = '+n(d-b),SB.coef(a,'x')+SB.term(b,'')+' = '+n(d-c)],[['Only the x-terms change: '+a+'x − '+c+'x.','Solo cambian los términos en x: '+a+'x − '+c+'x.']],[a+'x − '+c+'x = '+SB.coef(a-c,'x'),a+'x − '+c+'x = '+SB.coef(a-c,'x')]),
    SB.num([(b<0?'Add '+n(-b):'Subtract '+b)+' on both sides: '+SB.coef(a-c,'x')+' =',(b<0?'Suma '+n(-b):'Resta '+b)+' en los dos lados: '+SB.coef(a-c,'x')+' ='],d-b,[['Undo the '+n(b)+'.','Deshaz el '+n(b)+'.']],[n(d)+' − '+pn(b)+' = '+n(d-b),n(d)+' − '+pn(b)+' = '+n(d-b)]),
    SB.num(['x =','x ='],x,[['Divide by '+(a-c)+'.','Divide entre '+(a-c)+'.']],['x = '+n(x)+'. Check: '+a+'('+n(x)+') + '+pn(b)+' = '+n(a*x+b)+' = '+c+'('+n(x)+') + '+pn(d)+' ✓','x = '+n(x)+'. Comprueba: '+a+'('+n(x)+') + '+pn(b)+' = '+n(a*x+b)+' = '+c+'('+n(x)+') + '+pn(d)+' ✓'])]};
}

var CFG={"tm": 5, "day": 6, "gk": "g8-", "grade": {"en": "Grade 8", "es": "Grado 8"}, "img": "cumbre-climbing", "trail": {"en": "Balance Bridge", "es": "Puente del equilibrio"}, "topic": {"en": "Equations with variables on both sides", "es": "Ecuaciones con variables en ambos lados"}, "strategy": {"name": {"en": "Balance steps", "es": "Pasos de equilibrio"}, "steps": [{"en": "Distribute and combine like terms on each side.", "es": "Distribuye y combina términos semejantes en cada lado."}, {"en": "Move the variables to one side: subtract the smaller x-term from <b>both</b> sides.", "es": "Pasa las variables a un lado: resta el término en x más pequeño en los <b>dos</b> lados."}, {"en": "Move the numbers to the other side.", "es": "Pasa los números al otro lado."}, {"en": "Divide by the coefficient.", "es": "Divide entre el coeficiente."}, {"en": "Check: put your answer back into the original equation.", "es": "Comprueba: sustituye tu respuesta en la ecuación original."}]}, "watch": [{"en": "3(x − 4) = 3x − 12, not 3x − 4. Distribute to every term.", "es": "3(x − 4) = 3x − 12, no 3x − 4. Distribuye a cada término."}, {"en": "Whatever you do to one side, do to the other.", "es": "Lo que hagas en un lado, hazlo en el otro."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
