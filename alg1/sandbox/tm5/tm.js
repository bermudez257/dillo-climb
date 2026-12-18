/* Day 6 Trail marker · Equation Mesa · writing linear equations; domain and range. (c) Dillo Climb */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function lin(mp,mq,b){ /* slope mp/mq, intercept b -> markup */
  var g=SB.gcd(mp,mq); mp/=g; mq/=g; if(mq<0){mp=-mp;mq=-mq;}
  var ms = mp===0 ? '' : (mq===1 ? (mp===1?'x':mp===-1?'−x':n(mp)+'x') : (mp<0?'−':'')+'[['+Math.abs(mp)+'~'+mq+']]x');
  if (!ms) return 'y = '+n(b);
  return 'y = '+ms+(b===0?'':(b<0?' − ':' + ')+Math.abs(b));
}
function model(el){
  var show='none';
  el.innerHTML='<div class="model"><div class="ctl">'+SB.slider('m','m',-4,4,0.5,0.5)+SB.slider('b','b',-5,5,1,2)+
    SB.seg('sh',[['none',T({en:'Just the line',es:'Solo la recta'})],['par',T({en:'+ parallel',es:'+ paralela'})],['perp',T({en:'+ perpendicular',es:'+ perpendicular'})]],show)+
    '<div class="readout" id="ro"></div></div><div class="vis" id="gv"></div></div>';
  function draw(){
    var m=SB.val(el,'m'), b=SB.val(el,'b'), f=function(x){return m*x+b;};
    var o={xr:[-6,6],yr:[-6,6],w:400,h:400,curves:[{f:f}],pts:[[0,b,'#f28a2e']],labels:[[0.4,b+0.6,'b = '+n(b),'#c2410c',15,'start']]};
    var extra='';
    if (show==='par'){ o.curves.push({f:function(x){return m*x+b-3;},color:'#6f9a6b',dash:true}); extra='<br><span style="color:#3f6b3c">'+T({en:'Parallel: same slope m = ',es:'Paralela: misma pendiente m = '})+M(F(m*2,2))+'</span>'; }
    if (show==='perp'){ if (m===0){ o.vlines=[{x:0,color:'#c2410c',dash:true}]; extra='<br><span style="color:#c2410c">'+T({en:'Perpendicular to a horizontal line: vertical, x = 0',es:'Perpendicular a una recta horizontal: vertical, x = 0'})+'</span>'; }
      else { o.curves.push({f:function(x){return -x/m+b;},color:'#c2410c',dash:true}); extra='<br><span style="color:#c2410c">'+T({en:'Perpendicular: flip and change the sign → m = ',es:'Perpendicular: invierte y cambia el signo → m = '})+M(F(-2,m*2))+'</span>'; } }
    el.querySelector('#gv').innerHTML=SB.grid(o).html;
    var rows=''; for(var x=-2;x<=2;x++) rows+='<tr'+(x===0?' class="hit"':'')+'><td>'+n(x)+'</td><td>'+n(f(x))+'</td></tr>';
    el.querySelector('#ro').innerHTML='<div class="big">'+M(lin(m*2,2,b))+'</div><table class="t"><tr><th>x</th><th>y</th></tr>'+rows+'</table>'+
      T({en:'m = how much y changes when x goes up 1. b = y when x = 0 (orange row).',es:'m = cuánto cambia y cuando x sube 1. b = y cuando x = 0 (fila naranja).'})+extra;
  }
  SB.bindSeg(el,'sh',function(v){ show=v; draw(); }); SB.bindSliders(el,['m','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,3);
  if (k===0||k===1){ var m=r.nz(-4,4), b=r.int(-7,7), x1=r.int(-4,3), dx=r.int(1,3);
    var pts, vis=null, q;
    if (k===0){ var x2=x1+dx; q={en:'Write the equation of the line through ('+n(x1)+', '+n(m*x1+b)+') and ('+n(x2)+', '+n(m*x2+b)+').',es:'Escribe la ecuación de la recta que pasa por ('+n(x1)+', '+n(m*x1+b)+') y ('+n(x2)+', '+n(m*x2+b)+').'}; }
    else { var xs=[2,3,4,5].map(function(i){return i;}); x1=2; dx=1;
      vis='<table class="t"><tr><th>x</th>'+xs.map(function(x){return '<td>'+x+'</td>';}).join('')+'</tr><tr><th>y</th>'+xs.map(function(x){return '<td>'+n(m*x+b)+'</td>';}).join('')+'</tr></table>';
      q={en:'Write the equation of the line in the table.',es:'Escribe la ecuación de la recta de la tabla.'}; }
    var y1=m*x1+b;
    return { q:q, visual:vis, steps:[
      SB.num(['First m: change in y over change in x =','Primero m: cambio en y sobre cambio en x ='],m,[['Use any two points. Subtract in the same order.','Usa dos puntos cualesquiera. Resta en el mismo orden.']],['m = '+M('[['+n(m*dx)+'~'+dx+']]')+' = '+n(m)+'.','m = '+M('[['+n(m*dx)+'~'+dx+']]')+' = '+n(m)+'.']),
      SB.num(['Then b: put ('+n(x1)+', '+n(y1)+') into y = '+n(m)+'x + b. b =','Luego b: sustituye ('+n(x1)+', '+n(y1)+') en y = '+n(m)+'x + b. b ='],b,[[n(y1)+' = '+n(m)+' · '+pn(x1)+' + b. Multiply, then solve for b.',n(y1)+' = '+n(m)+' · '+pn(x1)+' + b. Multiplica y luego despeja b.'],[k===1?'The table starts at x = 2, so the first y is NOT b.':'b is the y-value when x = 0.',k===1?'La tabla empieza en x = 2, así que la primera y NO es b.':'b es el valor de y cuando x = 0.']],[n(y1)+' = '+n(m*x1)+' + b, so b = '+n(b)+'.',n(y1)+' = '+n(m*x1)+' + b, así que b = '+n(b)+'.']),
      SB.pick(r,['The equation is','La ecuación es'],M(lin(m,1,b)),[M(lin(b===0?m+1:b,1,m)),M(lin(-m,1,b)),M(lin(m,1,y1===b?b+1:y1))],[['Write y = mx + b with your m and b.','Escribe y = mx + b con tu m y tu b.']],[M(lin(m,1,b)),M(lin(m,1,b))])]};
  }
  if (k===2){ var p=r.nz(-5,5), qq=r.pick([1,1,2,3]); var b2=r.int(-6,6);
    var given=lin(p,qq,b2), perp=r.int(0,1)===1;
    var ans = perp ? -qq/p : p/qq;
    return { q:{en:'A line is '+(perp?'perpendicular':'parallel')+' to '+M(given)+'. What is its slope?',es:'Una recta es '+(perp?'perpendicular':'paralela')+' a '+M(given)+'. ¿Cuál es su pendiente?'}, steps:[
      SB.num(['The slope of '+M(given)+' is','La pendiente de '+M(given)+' es'],p/qq,[['In y = mx + b, m is the number in front of x.','En y = mx + b, m es el número que está frente a x.']],['m = '+M(F(p,qq))+'.','m = '+M(F(p,qq))+'.'],{show:F(p,qq)}),
      SB.num([(perp?'Perpendicular: flip it and change the sign. m =':'Parallel: same slope. m ='),(perp?'Perpendicular: inviértela y cambia el signo. m =':'Paralela: la misma pendiente. m =')],ans,[[perp?'Flip '+M(F(p,qq))+' upside down, then change + to − or − to +.':'Parallel lines never meet, so they rise at the same rate.',perp?'Invierte '+M(F(p,qq))+' y luego cambia + por − o − por +.':'Las rectas paralelas nunca se juntan, así que suben al mismo ritmo.'],['Type a fraction like -1/3 if you need to.','Escribe una fracción como -1/3 si la necesitas.']],[(perp?'Opposite reciprocal: ':'Same slope: ')+M(perp?F(-qq,p):F(p,qq))+'.',(perp?'Recíproco opuesto: ':'Misma pendiente: ')+M(perp?F(-qq,p):F(p,qq))+'.'],{show:perp?F(-qq,p):F(p,qq)})]};
  }
  var price=r.pick([3,4,5,6,8]), money=price*r.int(5,9), max=money/price;
  return { q:{en:'Tickets cost $'+price+' each. Maya has $'+money+'. C(t) = '+price+'t is the cost of t tickets.',es:'Los boletos cuestan $'+price+' cada uno. Maya tiene $'+money+'. C(t) = '+price+'t es el costo de t boletos.'}, steps:[
    SB.num(['Most tickets she can buy: '+money+' ÷ '+price+' =','La mayor cantidad de boletos que puede comprar: '+money+' ÷ '+price+' ='],max,[['Divide the money by the price.','Divide el dinero entre el precio.']],[money+' ÷ '+price+' = '+max+' tickets.',money+' ÷ '+price+' = '+max+' boletos.']),
    SB.pick(r,['Reasonable domain (the inputs t):','Dominio razonable (las entradas t):'],['whole numbers from 0 to '+max,'números enteros de 0 a '+max],[['all real numbers from 0 to '+max,'todos los números reales de 0 a '+max],['whole numbers from 0 to '+money,'números enteros de 0 a '+money],['all real numbers','todos los números reales']],[['Start? Stop? Step? Can she buy half a ticket?','¿Dónde empieza? ¿Dónde termina? ¿Salta? ¿Puede comprar medio boleto?']],['Tickets come in whole numbers, from 0 up to '+max+'.','Los boletos son números enteros, de 0 hasta '+max+'.']),
    SB.num(['Largest value in the range (the cost) = $','Valor más grande del rango (el costo) = $'],money,[['Range = outputs. Put the largest t into C(t).','Rango = salidas. Sustituye la t más grande en C(t).']],['C('+max+') = '+price+' · '+max+' = '+money+'. Range: multiples of '+price+' from 0 to '+money+'.','C('+max+') = '+price+' · '+max+' = '+money+'. Rango: múltiplos de '+price+' de 0 a '+money+'.'])]};
}
SB.page({ tm:5, day:6, img:'cumbre-standing', trail:{en:'Equation Mesa',es:'Mesa de las Ecuaciones'},
  topic:{en:'Writing linear equations; domain and range',es:'Escribir ecuaciones lineales; dominio y rango'},
  strategy:{ name:{en:'m, then b',es:'Primero m, luego b'}, steps:[
    {en:'Find <b>m</b>: change in y over change in x.',es:'Halla <b>m</b>: cambio en y sobre cambio en x.'},
    {en:'Find <b>b</b>: y when x = 0, or put a point in and solve.',es:'Halla <b>b</b>: y cuando x = 0, o sustituye un punto y resuelve.'},
    {en:'Write y = mx + b.',es:'Escribe y = mx + b.'},
    {en:'Parallel: same m. Perpendicular: flip and change the sign.',es:'Paralela: misma m. Perpendicular: invierte y cambia el signo.'},
    {en:'Domain = inputs (x). Range = outputs (y). Ask: start? stop? step?',es:'Dominio = entradas (x). Rango = salidas (y). Pregunta: ¿empieza? ¿termina? ¿salta?'}]},
  watch:[{en:'A table that starts at x = 2 does not show b.',es:'Una tabla que empieza en x = 2 no muestra b.'},{en:'Perpendicular needs BOTH: flip AND change the sign.',es:'Perpendicular necesita LAS DOS cosas: invertir Y cambiar el signo.'}],
  model: model, gen: gen });
})();
