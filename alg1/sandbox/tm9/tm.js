/* Day 11 Trail marker · Root Rapids · solving and writing quadratic equations. (c) Dillo Climb */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function q(a,b,c){ return SB.poly([a,b,c],['x^2','x','']); }
function r2(v){ return Math.round(v*100)/100; }
function model(el){
  el.innerHTML='<div class="model"><div class="ctl">'+SB.slider('a','a',-3,3,1,1)+SB.slider('b','b',-8,8,1,-2)+SB.slider('c','c',-10,10,1,-8)+'<div class="readout" id="ch"></div></div><div class="vis"><div id="gv"></div><div class="readout" id="ro" style="margin-top:8px"></div></div></div>';
  function draw(){
    var a=SB.val(el,'a'), b=SB.val(el,'b'), c=SB.val(el,'c');
    if (a===0){ a=1; el.querySelector('#a').value=1; el.querySelector('#av').textContent='1'; }
    var D=b*b-4*a*c, f=function(x){return a*x*x+b*x+c;}, o={xr:[-8,8],yr:[-12,12],w:400,h:340,ystep:2,ylab:4,curves:[{f:f}],pts:[]};
    var roots=[]; if (D>=0){ roots=[(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)].sort(function(x,y){return x-y;}); if(D===0) roots=[roots[0]]; roots.forEach(function(x){ o.pts.push([x,0,'#f28a2e']); }); }
    el.querySelector('#gv').innerHTML=SB.grid(o).html;
    var sq=Math.sqrt(D), nice = D>=0 && Math.abs(sq-Math.round(sq))<1e-9;
    var method, why;
    if (b===0 && -c/a>=0){ method={en:'Square roots',es:'Raíz cuadrada'}; why={en:'No x-term: get x² alone, then take ± the square root.',es:'Sin término en x: deja x² sola y saca ± la raíz cuadrada.'}; }
    else if (nice && D>0 && Number.isInteger(roots[0]*a) ){ method={en:'Factor',es:'Factorizar'}; why={en:'b² − 4ac is a perfect square, so it factors.',es:'b² − 4ac es un cuadrado perfecto, así que se puede factorizar.'}; }
    else if (a===1 && b%2===0){ method={en:'Complete the square',es:'Completar el cuadrado'}; why={en:'a = 1 and b is even: add ([[b~2]])² to both sides.',es:'a = 1 y b es par: suma ([[b~2]])² en ambos lados.'}; }
    else { method={en:'Quadratic formula',es:'Fórmula cuadrática'}; why={en:'It always works.',es:'Siempre funciona.'}; }
    el.querySelector('#ch').innerHTML='<div class="big">'+M(q(a,b,c))+' = 0</div><b>'+T({en:'Method chooser',es:'Escoge el método'})+':</b> '+T(method)+'<br>'+M(T(why));
    var rs = D<0 ? T({en:'no real solutions (the graph never touches the x-axis)',es:'ninguna solución real (la gráfica nunca toca el eje x)'}) : (D===0 ? T({en:'one real solution: ',es:'una solución real: '})+'x = '+n(r2(roots[0])) : T({en:'two real solutions: ',es:'dos soluciones reales: '})+'x = '+n(r2(roots[0]))+', '+n(r2(roots[1])));
    el.querySelector('#ro').innerHTML=M('x = [[−b ± √(b² − 4ac)~2a]] = [['+n(-b)+' ± √('+n(D)+')~'+n(2*a)+']]')+'<br>b² − 4ac = '+pn(b)+'² − 4('+n(a)+')('+n(c)+') = <b>'+n(D)+'</b> → '+rs;
  }
  SB.bindSliders(el,['a','b','c'],draw); draw();
}
function gen(r){
  var k=r.int(0,3);
  if (k===0){ var p,qq; do{ p=r.int(-8,8); qq=r.int(-8,8);}while(p===qq||p===-qq); var b=-(p+qq), c=p*qq, lo=Math.min(p,qq), hi=Math.max(p,qq);
    return { q:{en:'Solve '+M(q(1,b,c))+' = 0 by factoring.',es:'Resuelve '+M(q(1,b,c))+' = 0 factorizando.'}, steps:[
      SB.pick(r,['Factored form:','Forma factorizada:'],M('(x '+(p<0?'+ ':'− ')+Math.abs(p)+')(x '+(qq<0?'+ ':'− ')+Math.abs(qq)+') = 0'),[M('(x '+(p<0?'− ':'+ ')+Math.abs(p)+')(x '+(qq<0?'− ':'+ ')+Math.abs(qq)+') = 0'),M('(x '+(p<0?'+ ':'− ')+Math.abs(p)+')(x '+(qq<0?'− ':'+ ')+Math.abs(qq)+') = 0')],[['Find two numbers that multiply to '+n(c)+' and add to '+n(b)+'.','Busca dos números que multiplicados den '+n(c)+' y sumados den '+n(b)+'.']],['Check by multiplying back.','Comprueba multiplicando.']),
      SB.pick(r,['Set each factor = 0. The solutions are','Iguala cada factor a 0. Las soluciones son'],'x = '+n(lo)+', x = '+n(hi),['x = '+n(-hi)+', x = '+n(-lo),'x = '+n(lo)+', x = '+n(-hi),'x = '+n(c)],[['(x − 5) = 0 gives x = 5. Flip the sign you see.','(x − 5) = 0 da x = 5. Cambia el signo que ves.']],['x = '+n(p)+' and x = '+n(qq)+'. Substitute one to check.','x = '+n(p)+' y x = '+n(qq)+'. Sustituye una para comprobar.'])]};
  }
  if (k===1){ var m=r.int(2,10), a=r.pick([1,1,2,3]), s=r.int(0,5); var c2=a*m*m+s;
    var e = a===1 ? 'x² '+(s?'+ '+s+' ':'')+'= '+c2 : a+'x² '+(s?'+ '+s+' ':'')+'= '+c2;
    var st=[];
    st.push(SB.num(['Get x² alone. x² =','Deja x² sola. x² ='],m*m,[[(s?'Subtract '+s+' first. ':'')+(a>1?'Then divide by '+a+'.':''),(s?'Primero resta '+s+'. ':'')+(a>1?'Luego divide entre '+a+'.':'')]],['x² = '+(m*m)+'.','x² = '+(m*m)+'.']));
    st.push(SB.pick(r,['Take the square root of both sides:','Saca la raíz cuadrada de ambos lados:'],'x = ±'+m,['x = '+m,'x = '+(m*m/2),'x = ±'+(m*m)],[['Two numbers square to '+(m*m)+': a positive and a negative.','Dos números al cuadrado dan '+(m*m)+': uno positivo y uno negativo.']],[m+' · '+m+' = '+(m*m)+' and (−'+m+')(−'+m+') = '+(m*m)+'. Do not forget ±.',m+' · '+m+' = '+(m*m)+' y (−'+m+')(−'+m+') = '+(m*m)+'. No olvides el ±.']));
    return { q:{en:'Solve '+M(e)+'.',es:'Resuelve '+M(e)+'.'}, steps:st };
  }
  if (k===2){ var a3=r.pick([1,2,-1,3]), b3=r.int(-7,7), c3=r.int(-8,8); var D=b3*b3-4*a3*c3;
    return { q:{en:'How many real solutions does '+M(q(a3,b3,c3))+' = 0 have?',es:'¿Cuántas soluciones reales tiene '+M(q(a3,b3,c3))+' = 0?'}, steps:[
      SB.num(['a = '+n(a3)+', b = '+n(b3)+', c = '+n(c3)+'. The discriminant b² − 4ac =','a = '+n(a3)+', b = '+n(b3)+', c = '+n(c3)+'. El discriminante b² − 4ac ='],D,[['b² first: '+pn(b3)+'² = '+(b3*b3)+'. Then 4 · a · c = '+n(4*a3*c3)+'.','Primero b²: '+pn(b3)+'² = '+(b3*b3)+'. Luego 4 · a · c = '+n(4*a3*c3)+'.'],['A negative squared is positive.','Un negativo al cuadrado es positivo.']],[(b3*b3)+' − '+pn(4*a3*c3)+' = '+n(D)+'.',(b3*b3)+' − '+pn(4*a3*c3)+' = '+n(D)+'.']),
      SB.fixed(['So the number of real solutions is','Entonces el número de soluciones reales es'],[['2','2'],['1','1'],['0','0']],D>0?0:(D===0?1:2),[['Positive → 2. Zero → 1. Negative → 0.','Positivo → 2. Cero → 1. Negativo → 0.']],[D>0?'Positive: the graph crosses the x-axis twice.':(D===0?'Zero: it touches the x-axis once.':'Negative: it never touches the x-axis.'),D>0?'Positivo: la gráfica cruza el eje x dos veces.':(D===0?'Cero: toca el eje x una vez.':'Negativo: nunca toca el eje x.')])]};
  }
  var h=r.nz(-5,5), s4=r.int(1,6); var bb=2*h, cc=s4*s4-h*h; /* (x+h)^2 = s^2  => x^2+2hx = s^2-h^2 */
  var r1=-h-s4, r2_=-h+s4;
  return { q:{en:'Solve '+M('x^2'+(bb<0?' − ':' + ')+Math.abs(bb)+'x = '+n(cc))+' by completing the square.',es:'Resuelve '+M('x^2'+(bb<0?' − ':' + ')+Math.abs(bb)+'x = '+n(cc))+' completando el cuadrado.'}, steps:[
    SB.num(['Half of b, squared: '+M('([['+n(bb)+'~2]])^2')+' =','La mitad de b, al cuadrado: '+M('([['+n(bb)+'~2]])^2')+' ='],h*h,[['Half of '+n(bb)+' is '+n(h)+'. Now square it.','La mitad de '+n(bb)+' es '+n(h)+'. Ahora elévala al cuadrado.']],[pn(h)+'² = '+(h*h)+'. Add it to BOTH sides.',pn(h)+'² = '+(h*h)+'. Súmalo en AMBOS lados.']),
    SB.num(['Now '+M('(x '+(h<0?'− ':'+ ')+Math.abs(h)+')^2')+' =','Ahora '+M('(x '+(h<0?'− ':'+ ')+Math.abs(h)+')^2')+' ='],s4*s4,[[n(cc)+' + '+(h*h),n(cc)+' + '+(h*h)]],[n(cc)+' + '+(h*h)+' = '+(s4*s4)+'.',n(cc)+' + '+(h*h)+' = '+(s4*s4)+'.']),
    SB.pick(r,['Take ± square roots and solve. x =','Saca ± raíces y resuelve. x ='],[n(r2_)+' or '+n(r1),n(r2_)+' o '+n(r1)],[[n(-r2_)+' or '+n(-r1),n(-r2_)+' o '+n(-r1)],[n(r2_)+' only','solo '+n(r2_)],[n(h+s4)+' or '+n(h-s4),n(h+s4)+' o '+n(h-s4)]],[['x '+(h<0?'− ':'+ ')+Math.abs(h)+' = ±'+s4+'. Then '+(h<0?'add '+Math.abs(h):'subtract '+h)+'.','x '+(h<0?'− ':'+ ')+Math.abs(h)+' = ±'+s4+'. Luego '+(h<0?'suma '+Math.abs(h):'resta '+h)+'.']],['x = '+n(-h)+' ± '+s4+', so x = '+n(r2_)+' or '+n(r1)+'.','x = '+n(-h)+' ± '+s4+', así que x = '+n(r2_)+' o '+n(r1)+'.'])]};
}
SB.page({ tm:9, day:11, img:'cumbre-thinking', trail:{en:'Root Rapids',es:'Rápidos de las Raíces'},
  topic:{en:'Solving and writing quadratic equations',es:'Resolver y escribir ecuaciones cuadráticas'},
  strategy:{ name:{en:'Method chooser',es:'Escoge el método'}, steps:[
    {en:'Ask first: what does the equation look like?',es:'Pregunta primero: ¿cómo se ve la ecuación?'},
    {en:'No x-term → square roots. Remember <b>±</b>.',es:'Sin término en x → raíz cuadrada. Recuerda el <b>±</b>.'},
    {en:'Factors with small numbers → factor, then set each factor = 0.',es:'Factores pequeños → factoriza e iguala cada factor a 0.'},
    {en:'a = 1, b even → complete the square: add ([[b~2]])² to both sides.',es:'a = 1, b par → completa el cuadrado: suma ([[b~2]])² en ambos lados.'},
    {en:'Anything → quadratic formula. b² − 4ac tells how many real solutions.',es:'Cualquiera → fórmula cuadrática. b² − 4ac dice cuántas soluciones reales hay.'}]},
  watch:[{en:'(x − 5)(x + 3) = 0 → x = 5 and x = −3.',es:'(x − 5)(x + 3) = 0 → x = 5 y x = −3.'},{en:'If b is negative, −b is positive: −(−4) = 4.',es:'Si b es negativa, −b es positiva: −(−4) = 4.'}],
  model: model, gen: gen });
})();
