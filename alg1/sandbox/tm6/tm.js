/* Day 8 Trail marker · Balance Rock · solving linear equations and inequalities. (c) Dillo Climb */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function side(a,b){ var s=SB.poly([a,b],['x','']); return s; }
var PUZ=[[3,4,1,10],[2,5,0,11],[4,1,2,7],[5,-3,2,9],[2,-6,0,4],[6,2,3,14]];
function model(el){
  var pi=0, S=PUZ[0].slice(), log=[];
  el.innerHTML='<div class="row" style="margin-bottom:8px">'+PUZ.map(function(p,i){ return '<button class="btn sm pz" data-i="'+i+'">'+T({en:'Puzzle',es:'Reto'})+' '+(i+1)+'</button>'; }).join('')+'</div>'+
    '<div id="sc"></div><div class="row" style="margin:10px 0">'+
    [['mx','− x'],['px','+ x'],['m1','− 1'],['p1','+ 1'],['dv','÷']].map(function(o){ return '<button class="btn op" data-o="'+o[0]+'">'+o[1]+' '+T({en:'both sides',es:'en ambos lados'})+'</button>'; }).join('')+
    '</div><div class="readout" id="lg"></div>';
  function tiles(a,b){ var h='', i; for(i=0;i<Math.abs(a);i++) h+='<span class="xb'+(a<0?' neg':'')+'" title="x"></span>'; for(i=0;i<Math.abs(b);i++) h+='<span class="ut'+(b<0?' neg':'')+'"></span>'; return h||'<span class="muted">0</span>'; }
  function draw(){
    var a=S[0],b=S[1],c=S[2],d=S[3];
    var big = Math.abs(a)+Math.abs(b)>18 || Math.abs(c)+Math.abs(d)>18;
    el.querySelector('#sc').innerHTML='<svg viewBox="0 0 600 60" width="100%" style="max-width:600px;display:block"><polygon points="300,6 282,58 318,58" fill="#c79a6b"/><line x1="40" y1="10" x2="560" y2="10" stroke="#1c2541" stroke-width="7" stroke-linecap="round"/><circle cx="300" cy="10" r="8" fill="#f28a2e"/></svg>'+
      '<div style="display:flex;gap:16px;max-width:600px"><div class="readout" style="flex:1;text-align:center"><div class="tiles" style="justify-content:center">'+(big?'':tiles(a,b))+'</div><div class="big">'+M(side(a,b))+'</div></div>'+
      '<div class="big" style="align-self:center">=</div><div class="readout" style="flex:1;text-align:center"><div class="tiles" style="justify-content:center">'+(big?'':tiles(c,d))+'</div><div class="big">'+M(side(c,d))+'</div></div></div>'+
      '<p class="muted">'+T({en:'Blue bar = x. Orange square = 1. Outlined red = negative.',es:'Barra azul = x. Cuadro naranja = 1. Contorno rojo = negativo.'})+'</p>';
    var solved = (a===1&&b===0&&c===0) || (c===1&&d===0&&a===0);
    var dv=el.querySelector('[data-o=dv]'); var k = c===0&&b===0&&a!==0 ? a : (a===0&&d===0&&c!==0 ? c : 0);
    dv.disabled = !(k && Math.abs(k)!==1 && (a===0?b:d)%k===0); dv.innerHTML='÷ '+(k?n(k):'')+' '+T({en:'both sides',es:'en ambos lados'});
    el.querySelector('#lg').innerHTML=(log.length?log.map(function(s){return M(s);}).join('<br>'):T({en:'Pick a move. Whatever you do to one side, you do to the other. Goal: x alone.',es:'Escoge un paso. Lo que hagas en un lado, lo haces en el otro. Meta: x sola.'}))+
      (solved?'<div class="done">🎉 '+T({en:'x is alone! ',es:'¡x quedó sola! '})+'x = '+n(a===1?d:b)+'. '+T({en:'Check it in the original equation.',es:'Compruébalo en la ecuación original.'})+'</div>':'');
  }
  el.querySelectorAll('.op').forEach(function(btn){ btn.onclick=function(){ var o=btn.getAttribute('data-o');
    if(o==='mx'){S[0]--;S[2]--;} if(o==='px'){S[0]++;S[2]++;} if(o==='m1'){S[1]--;S[3]--;} if(o==='p1'){S[1]++;S[3]++;}
    if(o==='dv'){ var k=S[2]===0?S[0]:S[2]; S=S.map(function(v){return v/k;}); }
    log.push(side(S[0],S[1])+' = '+side(S[2],S[3])+'   ('+btn.textContent.trim()+')'); draw(); }; });
  el.querySelectorAll('.pz').forEach(function(btn){ btn.onclick=function(){ pi=+btn.getAttribute('data-i'); S=PUZ[pi].slice(); log=[]; draw(); }; });
  draw();
}
function gen(r){
  var k=r.int(0,3);
  if (k<=1){ var x=r.int(-6,8), a, c; do{ a=r.int(2,7); c=r.int(-3,5);}while(a===c); var b=r.int(-9,9), d=a*x+b-c*x;
    var eq=side(a,b)+' = '+side(c,d);
    return { q:{en:'Solve '+M(eq)+'.',es:'Resuelve '+M(eq)+'.'}, steps:[
      SB.num(['Collect the x\'s on the left: subtract '+SB.coef(c,'x')+' from both sides. The left side has ___x.','Junta las x a la izquierda: resta '+SB.coef(c,'x')+' en ambos lados. El lado izquierdo tiene ___x.'],a-c,[[n(a)+' − '+pn(c)+' =',n(a)+' − '+pn(c)+' =']],[M(side(a-c,b)+' = '+n(d)),M(side(a-c,b)+' = '+n(d))]),
      SB.num(['Now undo the '+n(b)+': the right side becomes','Ahora deshaz el '+n(b)+': el lado derecho queda'],d-b,[[b<0?'Add '+Math.abs(b)+' to both sides.':'Subtract '+b+' from both sides.',b<0?'Suma '+Math.abs(b)+' en ambos lados.':'Resta '+b+' en ambos lados.']],[M(n(a-c)+'x = '+n(d-b)),M(n(a-c)+'x = '+n(d-b))]),
      SB.num(['Divide both sides by '+n(a-c)+'. x =','Divide ambos lados entre '+n(a-c)+'. x ='],x,[[n(d-b)+' ÷ '+pn(a-c),n(d-b)+' ÷ '+pn(a-c)]],['x = '+n(x)+'. Check: '+n(a)+' · '+pn(x)+(b<0?' − ':' + ')+Math.abs(b)+' = '+n(a*x+b)+' and '+n(c)+' · '+pn(x)+(d<0?' − ':' + ')+Math.abs(d)+' = '+n(c*x+d)+' ✓','x = '+n(x)+'. Comprueba: '+n(a)+' · '+pn(x)+(b<0?' − ':' + ')+Math.abs(b)+' = '+n(a*x+b)+' y '+n(c)+' · '+pn(x)+(d<0?' − ':' + ')+Math.abs(d)+' = '+n(c*x+d)+' ✓'])]};
  }
  if (k===2){ var kk=r.int(2,5), b2=r.int(-10,10), cval=kk*r.int(-4,4)+b2; var sol=(cval-b2)/(-kk);
    var s=r.pick(['>','<','≥','≤']), flip={'>':'<','<':'>','≥':'≤','≤':'≥'}[s];
    var e='−'+kk+'x'+(b2<0?' − ':' + ')+Math.abs(b2)+' '+s+' '+n(cval);
    var S2={'>':'&gt;','<':'&lt;','≥':'≥','≤':'≤'};
    return { q:{en:'Solve '+M(e.replace(s,S2[s]))+'.',es:'Resuelve '+M(e.replace(s,S2[s]))+'.'}, steps:[
      SB.num(['Undo the '+n(b2)+' first. The right side becomes','Primero deshaz el '+n(b2)+'. El lado derecho queda'],cval-b2,[['Adding or subtracting does NOT flip the sign.','Sumar o restar NO invierte el signo.']],['−'+kk+'x '+S2[s]+' '+n(cval-b2),'−'+kk+'x '+S2[s]+' '+n(cval-b2)]),
      SB.fixed(['Now divide both sides by −'+kk+'. Does the sign flip?','Ahora divide ambos lados entre −'+kk+'. ¿Se invierte el signo?'],[['Yes, it flips','Sí, se invierte'],['No, it stays','No, se queda igual']],0,[['Only multiplying or dividing by a NEGATIVE flips the sign.','Solo multiplicar o dividir entre un NEGATIVO invierte el signo.']],['Dividing by a negative flips '+S2[s]+' to '+S2[flip]+'.','Dividir entre un negativo cambia '+S2[s]+' a '+S2[flip]+'.']),
      SB.pick(r,['The solution is','La solución es'],'x '+S2[flip]+' '+n(sol),['x '+S2[s]+' '+n(sol),'x '+S2[flip]+' '+n(-sol),'x '+S2[s]+' '+n(-sol)],[[n(cval-b2)+' ÷ (−'+kk+') = '+n(sol),n(cval-b2)+' ÷ (−'+kk+') = '+n(sol)]],['x '+S2[flip]+' '+n(sol)+'. Test a number on that side in the original to check.','x '+S2[flip]+' '+n(sol)+'. Prueba un número de ese lado en la original para comprobar.'])]};
  }
  var a3=r.int(2,5), b3=r.int(-6,6), typ=r.int(0,1); var d3 = typ===0 ? b3+r.nz(-5,5) : b3;
  var lhs=a3+'(x'+(b3<0?' − ':' + ')+Math.abs(b3)+')', rhs3=SB.poly([a3,a3*d3],['x','']);
  /* a3(x+b3) = a3 x + a3 d3 */
  return { q:{en:'How many solutions does '+M(lhs+' = '+rhs3)+' have?',es:'¿Cuántas soluciones tiene '+M(lhs+' = '+rhs3)+'?'}, steps:[
    SB.pick(r,['Distribute the '+a3+'. The left side is','Distribuye el '+a3+'. El lado izquierdo es'],M(SB.poly([a3,a3*b3],['x',''])),[M(SB.poly([a3,b3],['x',''])),M(SB.poly([1,a3*b3],['x',''])),M(SB.poly([a3,-a3*b3],['x','']))],[['Multiply '+a3+' by BOTH terms inside.','Multiplica '+a3+' por LOS DOS términos de adentro.']],[a3+' · x + '+a3+' · '+pn(b3)+' = '+M(SB.poly([a3,a3*b3],['x',''])),a3+' · x + '+a3+' · '+pn(b3)+' = '+M(SB.poly([a3,a3*b3],['x','']))]),
    SB.fixed(['Subtract '+a3+'x from both sides. What is left?','Resta '+a3+'x en ambos lados. ¿Qué queda?'],[[n(a3*b3)+' = '+n(a3*d3)+(typ===0?' (false)':' (true)'),n(a3*b3)+' = '+n(a3*d3)+(typ===0?' (falso)':' (verdadero)')],['x = '+n(a3*d3-a3*b3),'x = '+n(a3*d3-a3*b3)]],0,[['The x-terms are the same on both sides, so they disappear.','Los términos en x son iguales en ambos lados, así que desaparecen.']],['The x\'s cancel. You are left with numbers only.','Las x se cancelan. Solo quedan números.']),
    SB.fixed(['So the equation has','Entonces la ecuación tiene'],[['one solution','una solución'],['no solution','ninguna solución'],['infinitely many solutions','infinitas soluciones']],typ===0?1:2,[['A false statement like 3 = 5 → no solution. A true one like 4 = 4 → infinitely many.','Algo falso como 3 = 5 → ninguna solución. Algo verdadero como 4 = 4 → infinitas.']],[typ===0?'False → no x works. No solution.':'Always true → every x works. Infinitely many.',typ===0?'Falso → ninguna x funciona. Sin solución.':'Siempre verdadero → toda x funciona. Infinitas soluciones.'])]};
}
SB.page({ tm:6, day:8, img:'cumbre-regrouping', trail:{en:'Balance Rock',es:'Roca del Equilibrio'},
  topic:{en:'Solving linear equations and inequalities',es:'Resolver ecuaciones y desigualdades lineales'},
  playIntro:{en:'Pick a puzzle. Use the buttons to do the same move to both pans until x is alone.',es:'Escoge un reto. Usa los botones para hacer el mismo paso en los dos platillos hasta que x quede sola.'},
  strategy:{ name:{en:'Keep it balanced',es:'Mantén el equilibrio'}, steps:[
    {en:'<b>Distribute</b> to every term inside the parentheses.',es:'<b>Distribuye</b> a cada término dentro del paréntesis.'},
    {en:'<b>Collect</b> the x\'s on one side. Same move on both sides.',es:'<b>Junta</b> las x en un lado. El mismo paso en ambos lados.'},
    {en:'<b>Isolate</b> x, then check by plugging in.',es:'<b>Despeja</b> x y comprueba sustituyendo.'},
    {en:'Inequality: flip only when you × or ÷ by a negative.',es:'Desigualdad: invierte solo al × o ÷ entre un negativo.'},
    {en:'x = number → one. 3 = 5 → none. 0 = 0 → infinitely many.',es:'x = número → una. 3 = 5 → ninguna. 0 = 0 → infinitas.'}]},
  watch:[{en:'2(x − 4) is 2x − 8, not 2x − 4.',es:'2(x − 4) es 2x − 8, no 2x − 4.'},{en:'Adding or subtracting a negative never flips the sign.',es:'Sumar o restar un negativo nunca invierte el signo.'}],
  model: model, gen: gen });
})();
