/* Day 3 Trail marker · Factor Canyon · factoring and literal equations. (c) Dillo Climb */
(function(){
var T=SB.T, M=SB.M, n=SB.n;
function sgn(v){ return (v<0?' − ':' + ')+Math.abs(v); }
function bin(p){ return '(x'+sgn(p)+')'; }
function pairs(c){ var out=[]; for(var a=1;a<=Math.abs(c);a++){ if(c%a===0){ var b=c/a; out.push([a,b]); out.push([-a,-b]); } } return out.filter(function(p,i,arr){ return p[0]<=p[1] || c<0; }); }
function model(el){
  el.innerHTML='<div class="model"><div class="ctl">'+SB.slider('b','b',-12,12,1,2)+SB.slider('c','c',-36,36,1,-15)+
   '<div class="readout" id="eq"></div></div><div class="vis"><div id="tb"></div><div id="res" style="margin-top:8px"></div></div></div>';
  function draw(){
    var b=SB.val(el,'b'), c=SB.val(el,'c');
    el.querySelector('#eq').innerHTML='<span class="big">'+M(SB.poly([1,b,c],['x^2','x','']))+'</span><br>'+T({en:'Find two numbers that multiply to ',es:'Busca dos números que multiplicados den '})+'<b>'+n(c)+'</b>'+T({en:' and add to ',es:' y sumados den '})+'<b>'+n(b)+'</b>.';
    if (c===0){ el.querySelector('#tb').innerHTML='<div class="readout">'+M(T({en:'c = 0: take out the GCF x. x^2'+sgn(b)+'x = x(x'+sgn(b)+')',es:'c = 0: saca el MCD x. x^2'+sgn(b)+'x = x(x'+sgn(b)+')'}))+'</div>'; el.querySelector('#res').innerHTML=''; return; }
    var ps=[], seen={}; for(var a=-Math.abs(c);a<=Math.abs(c);a++){ if(a!==0 && c%a===0){ var q=c/a, k=Math.min(a,q)+','+Math.max(a,q); if(!seen[k]){ seen[k]=1; ps.push([Math.min(a,q),Math.max(a,q)]); } } }
    var hit=null, h='<table class="t"><tr><th>'+T({en:'Multiplies to ',es:'Producto '})+n(c)+'</th><th>'+T({en:'Adds to',es:'Suma'})+'</th></tr>';
    ps.forEach(function(p){ var ok=p[0]+p[1]===b; if(ok&&!hit) hit=p; h+='<tr'+(ok?' class="hit"':'')+'><td>'+n(p[0])+' · '+SB.pn(p[1])+'</td><td>'+n(p[0]+p[1])+(ok?' ✓':'')+'</td></tr>'; });
    el.querySelector('#tb').innerHTML=h+'</table>';
    el.querySelector('#res').innerHTML = hit ? '<div class="readout">'+M(SB.poly([1,b,c],['x^2','x',''])+' = <b>'+bin(hit[0])+bin(hit[1])+'</b>')+'<br>'+T({en:'Check: ',es:'Comprueba: '})+M('x · x = x^2, '+SB.coef(hit[0],'x')+' + '+(hit[1]<0?'('+SB.coef(hit[1],'x')+')':SB.coef(hit[1],'x'))+' = '+(b===0?'0':SB.coef(b,'x'))+', '+n(hit[0])+' · '+SB.pn(hit[1])+' = '+n(c))+'</div>'
      : '<div class="readout" style="background:#fff7ee">'+T({en:'No pair adds to '+n(b)+'. This trinomial does not factor with integers.',es:'Ningún par suma '+n(b)+'. Este trinomio no se factoriza con enteros.'})+'</div>';
  }
  SB.bindSliders(el,['b','c'],draw); draw();
}
var FORMS=[
 {f:'A = lw',v:'w',r:'[[A~l]]',w:['A − l','Al','[[l~A]]'],st:['÷ l','÷ l'],ex:'l'},
 {f:'d = rt',v:'t',r:'[[d~r]]',w:['d − r','dr','[[r~d]]'],st:['÷ r','÷ r'],ex:'r'},
 {f:'P = 2l + 2w',v:'l',r:'[[P − 2w~2]]',w:['P − w','[[P~2]] − 2w','P − 2w'],st:['− 2w','− 2w'],ex:'2w'},
 {f:'y = mx + b',v:'x',r:'[[y − b~m]]',w:['[[y~m]] − b','y − b − m','[[y + b~m]]'],st:['− b','− b'],ex:'b'},
 {f:'A = [[1~2]]bh',v:'h',r:'[[2A~b]]',w:['[[A~2b]]','2Ab','[[b~2A]]'],st:['× 2','× 2'],ex:'2'},
 {f:'V = lwh',v:'h',r:'[[V~lw]]',w:['V − lw','Vlw','[[lw~V]]'],st:['÷ lw','÷ lw'],ex:'lw'}];
function gen(r){
  var k=r.int(0,3);
  if (k<=1){ var p,q; do{ p=r.nz(-8,8); q=r.nz(-8,8);}while(p+q===0||p===q); var b=p+q, c=p*q;
    var tri=SB.poly([1,b,c],['x^2','x','']);
    var right=n(p)+' and '+n(q), rightEs=n(p)+' y '+n(q);
    var w=[[n(-p)+' and '+n(-q),n(-p)+' y '+n(-q)]];
    for(var a=1;a<=Math.abs(c) && w.length<4;a++){ if(c%a===0){ var bb=c/a; if(a+bb!==b && a!==p && a!==q) w.push([n(a)+' and '+n(bb),n(a)+' y '+n(bb)]); if(-a-bb!==b && w.length<4 && -a!==p && -a!==q) w.push([n(-a)+' and '+n(-bb),n(-a)+' y '+n(-bb)]); } }
    return { q:{en:'Factor '+M(tri)+'.',es:'Factoriza '+M(tri)+'.'}, steps:[
      SB.pick(r,['Which pair multiplies to '+n(c)+' and adds to '+n(b)+'?','¿Qué par multiplicado da '+n(c)+' y sumado da '+n(b)+'?'],[right,rightEs],w,
        [['List the factor pairs of '+n(c)+'. Then add each pair.','Haz la lista de pares de factores de '+n(c)+'. Luego suma cada par.'],[(c<0?'c is negative, so one number is negative and one is positive.':'c is positive, so both numbers have the same sign as b.'),(c<0?'c es negativo, así que un número es negativo y el otro positivo.':'c es positivo, así que los dos números tienen el mismo signo que b.')]],
        [n(p)+' · '+SB.pn(q)+' = '+n(c)+' and '+n(p)+' + '+SB.pn(q)+' = '+n(b)+'.',n(p)+' · '+SB.pn(q)+' = '+n(c)+' y '+n(p)+' + '+SB.pn(q)+' = '+n(b)+'.']),
      SB.pick(r,['So the factored form is','Entonces la forma factorizada es'],M(bin(p)+bin(q)),[M(bin(-p)+bin(-q)),M(bin(p)+bin(-q)),M(bin(-p)+bin(q))],
        [['Each number goes in its own binomial with its own sign.','Cada número va en su propio binomio con su propio signo.']],
        ['Check: '+M(bin(p)+bin(q))+' = '+M(tri)+' ✓','Comprueba: '+M(bin(p)+bin(q))+' = '+M(tri)+' ✓'])]};
  }
  if (k===2){ var m=r.int(2,9), g=r.pick([1,1,2,3]);
    var e=(g>1?g:'')+'x^2 − '+(g*m*m);
    var st=[];
    if (g>1) st.push(SB.num(['Take out the GCF first. What number divides both terms?','Saca primero el MCD. ¿Qué número divide a los dos términos?'],g,[['Both '+g+'x² and '+(g*m*m)+' are multiples of this number.','Tanto '+g+'x² como '+(g*m*m)+' son múltiplos de este número.']],[M(e)+' = '+g+M('(x^2 − '+(m*m)+')'),M(e)+' = '+g+M('(x^2 − '+(m*m)+')')]));
    st.push(SB.num(['What number squared is '+(m*m)+'?','¿Qué número al cuadrado es '+(m*m)+'?'],m,[['Try '+(m-1)+' · '+(m-1)+', '+m+' · '+m+' …','Prueba '+(m-1)+' · '+(m-1)+', '+m+' · '+m+' …']],[m+' · '+m+' = '+(m*m)+'.',m+' · '+m+' = '+(m*m)+'.']));
    var fin=(g>1?g:'')+'(x + '+m+')(x − '+m+')';
    st.push(SB.pick(r,['Difference of squares. The factored form is','Diferencia de cuadrados. La forma factorizada es'],M(fin),[M((g>1?g:'')+'(x − '+m+')^2'),M((g>1?g:'')+'(x + '+m+')^2'),M((g>1?g:'')+'(x − '+(m*m)+')(x + 1)')],
      [['a² − b² = (a + b)(a − b): one plus, one minus.','a² − b² = (a + b)(a − b): uno con más y uno con menos.']],['(x + '+m+')(x − '+m+') = x² − '+(m*m)+'. The middle terms cancel.','(x + '+m+')(x − '+m+') = x² − '+(m*m)+'. Los términos del medio se cancelan.']));
    return { q:{en:'Factor '+M(e)+' completely.',es:'Factoriza '+M(e)+' completamente.'}, steps:st };
  }
  var F=r.pick(FORMS);
  return { q:{en:'Solve '+M(F.f)+' for '+F.v+'.',es:'Despeja '+F.v+' en '+M(F.f)+'.'}, steps:[
    SB.pick(r,['What do you undo first to get '+F.v+' alone?','¿Qué deshaces primero para dejar sola la '+F.v+'?'],['Undo the '+F.ex+' with the opposite operation: '+F.st[0],'Deshaz '+F.ex+' con la operación opuesta: '+F.st[1]],[['Divide everything by '+F.v,'Divide todo entre '+F.v],['Subtract '+F.v+' from both sides','Resta '+F.v+' en ambos lados'],['Nothing: it is already solved','Nada: ya está despejada']],
      [['Treat the letters like numbers. What is happening to '+F.v+'?','Trata las letras como números. ¿Qué le pasa a la '+F.v+'?']],['Undo what is attached to '+F.v+', doing the same thing to both sides.','Deshaz lo que acompaña a la '+F.v+', haciendo lo mismo en ambos lados.']),
    SB.pick(r,[F.v+' =',F.v+' ='],M(F.r),F.w.map(M),[['Do the same step to the whole other side. Divide EVERY term.','Haz el mismo paso en todo el otro lado. Divide TODOS los términos.']],[F.v+' = '+M(F.r),F.v+' = '+M(F.r)])]};
}
SB.page({ tm:2, day:3, img:'cumbre-climbing', trail:{en:'Factor Canyon',es:'Cañón de los Factores'},
  topic:{en:'Factoring and literal equations',es:'Factorización y ecuaciones literales'},
  strategy:{ name:{en:'Product-sum table',es:'Tabla de producto y suma'}, steps:[
    {en:'Take out the <b>GCF</b> first.',es:'Saca primero el <b>MCD</b>.'},
    {en:'x² + bx + c: list pairs that <b>multiply to c</b>. Find the pair that <b>adds to b</b>.',es:'x² + bx + c: haz la lista de pares que <b>multiplicados dan c</b>. Busca el par que <b>sumado da b</b>.'},
    {en:'Write one binomial for each number: (x + p)(x + q).',es:'Escribe un binomio para cada número: (x + p)(x + q).'},
    {en:'a² − b² = (a + b)(a − b). A sum like x² + 25 does not factor.',es:'a² − b² = (a + b)(a − b). Una suma como x² + 25 no se factoriza.'},
    {en:'Literal equation: undo what is attached to the variable, the same way on both sides.',es:'Ecuación literal: deshaz lo que acompaña a la variable, igual en ambos lados.'}]},
  watch:[{en:'Right numbers, wrong signs. Multiply back to check the middle term.',es:'Números correctos, signos equivocados. Multiplica para comprobar el término del medio.'},{en:'Skipping the GCF: 2x^2 − 18 = 2(x + 3)(x − 3).',es:'Olvidar el MCD: 2x^2 − 18 = 2(x + 3)(x − 3).'}],
  model: model, gen: gen });
})();
