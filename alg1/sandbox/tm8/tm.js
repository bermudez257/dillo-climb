/* Day 10 Trail marker · Parabola Arch · quadratic graphs, attributes and transformations. (c) Dillo Climb */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function vf(a,h,k){ var A = a===1?'':(a===-1?'−':(Number.isInteger(a)?n(a):(a<0?'−':'')+'[['+Math.abs(a*2)+'~2]]'));
  var inner = h===0 ? 'x^2' : '(x '+(h>0?'− ':'+ ')+Math.abs(h)+')^2'; return 'f(x) = '+A+inner+(k===0?'':(k<0?' − ':' + ')+Math.abs(k)); }
function model(el){
  el.innerHTML='<div class="model"><div class="ctl">'+SB.slider('a','a',-3,3,0.5,1)+SB.slider('h','h',-5,5,1,-2)+SB.slider('k','k',-5,5,1,-3)+'<div class="readout" id="ro"></div></div><div class="vis" id="gv"></div></div>';
  function draw(){
    var a=SB.val(el,'a'), h=SB.val(el,'h'), k=SB.val(el,'k');
    if (a===0){ a=0.5; el.querySelector('#a').value=0.5; el.querySelector('#av').textContent='0.5'; }
    var f=function(x){return a*(x-h)*(x-h)+k;};
    var o={xr:[-7,7],yr:[-7,7],w:400,h:400,curves:[{f:function(x){return x*x;},color:'#c9c2b2',dash:true,width:2.5},{f:f}],vlines:[{x:h,color:'#f28a2e',dash:true,width:2}],pts:[[h,k]],labels:[[h,k+(a>0?-0.8:0.8),'('+n(h)+', '+n(k)+')','#c2410c',15]]};
    var z=-k/a, zeros;
    if (z<0) zeros=T({en:'none (it never crosses the x-axis)',es:'ninguno (nunca cruza el eje x)'});
    else if (z===0) zeros='x = '+n(h);
    else { var s=Math.sqrt(z); zeros='x ≈ '+n(Math.round((h-s)*100)/100)+', '+n(Math.round((h+s)*100)/100); o.pts.push([h-s,0,'#fff',6],[h+s,0,'#fff',6]); }
    el.querySelector('#gv').innerHTML=SB.grid(o).html;
    var hs = h===0?T({en:'not moved left or right',es:'sin moverse a la izquierda o derecha'}):(h>0?T({en:'right ',es:'a la derecha '})+h:T({en:'left ',es:'a la izquierda '})+(-h));
    var ks = k===0?'':(k>0?T({en:', up ',es:', hacia arriba '})+k:T({en:', down ',es:', hacia abajo '})+(-k));
    el.querySelector('#ro').innerHTML='<div class="big">'+M(vf(a,h,k))+'</div>'+
      T({en:'Vertex',es:'Vértice'})+' <b>('+n(h)+', '+n(k)+')</b>: '+hs+ks+'<br>'+
      T({en:'Axis of symmetry',es:'Eje de simetría'})+': <b>x = '+n(h)+'</b><br>'+
      (a>0?T({en:'Opens up → minimum ',es:'Abre hacia arriba → mínimo '}):T({en:'Opens down → maximum ',es:'Abre hacia abajo → máximo '}))+'<b>'+n(k)+'</b><br>'+
      (Math.abs(a)>1?T({en:'|a| > 1: narrower than y = x²',es:'|a| > 1: más angosta que y = x²'}):Math.abs(a)<1?T({en:'|a| < 1: wider than y = x²',es:'|a| < 1: más ancha que y = x²'}):T({en:'|a| = 1: same width as y = x²',es:'|a| = 1: mismo ancho que y = x²'}))+'<br>'+
      T({en:'Range',es:'Rango'})+': <b>y '+(a>0?'≥':'≤')+' '+n(k)+'</b> · '+T({en:'Zeros',es:'Ceros'})+': '+zeros;
  }
  SB.bindSliders(el,['a','h','k'],draw); draw();
}
function gen(r){
  var k=r.int(0,3);
  if (k<=1){ var a=r.pick([1,-1,2,-2,3,-3,0.5,-0.5]), h=r.nz(-6,6), kk=r.int(-7,7);
    return { q:{en:'Use '+M(vf(a,h,kk))+'.',es:'Usa '+M(vf(a,h,kk))+'.'}, steps:[
      SB.num(['The x-coordinate of the vertex is','La coordenada x del vértice es'],h,[['Vertex form a(x − h)² + k has vertex (h, k).','La forma de vértice a(x − h)² + k tiene vértice (h, k).'],['Inside works backwards: '+(h>0?'(x − '+h+') → '+h:'(x + '+(-h)+') → '+h)+'.','Adentro funciona al revés: '+(h>0?'(x − '+h+') → '+h:'(x + '+(-h)+') → '+h)+'.']],['h = '+n(h)+'. '+(h>0?'Right ':'Left ')+Math.abs(h)+'.','h = '+n(h)+'. '+(h>0?'A la derecha ':'A la izquierda ')+Math.abs(h)+'.']),
      SB.num(['The y-coordinate of the vertex is','La coordenada y del vértice es'],kk,[['The number added at the end is k.','El número que se suma al final es k.']],['k = '+n(kk)+'. Vertex ('+n(h)+', '+n(kk)+').','k = '+n(kk)+'. Vértice ('+n(h)+', '+n(kk)+').']),
      SB.fixed(['The parabola opens','La parábola abre'],[['up (it has a minimum)','hacia arriba (tiene mínimo)'],['down (it has a maximum)','hacia abajo (tiene máximo)']],a>0?0:1,[['Look at the sign of a.','Mira el signo de a.']],[a>0?'a > 0, so it opens up.':'a < 0, so it opens down.',a>0?'a > 0, así que abre hacia arriba.':'a < 0, así que abre hacia abajo.']),
      SB.pick(r,['The range is','El rango es'],'y '+(a>0?'≥':'≤')+' '+n(kk),['y '+(a>0?'≤':'≥')+' '+n(kk),'x '+(a>0?'≥':'≤')+' '+n(h),[ 'all real numbers','todos los números reales']],[['Range is about y. Start at the vertex and go the way it opens.','El rango es sobre y. Empieza en el vértice y ve hacia donde abre.']],['From the vertex y = '+n(kk)+(a>0?' up: y ≥ ':' down: y ≤ ')+n(kk)+'.','Desde el vértice y = '+n(kk)+(a>0?' hacia arriba: y ≥ ':' hacia abajo: y ≤ ')+n(kk)+'.'])]};
  }
  if (k===2){ var p,q; do{ p=r.int(-6,6); q=r.int(-6,6);}while(p===q||(p+q)%2!==0); var b=-(p+q), c=p*q;
    var fe='f(x) = (x '+(p<0?'+ ':'− ')+Math.abs(p)+')(x '+(q<0?'+ ':'− ')+Math.abs(q)+')';
    if (p===0) fe='f(x) = x(x '+(q<0?'+ ':'− ')+Math.abs(q)+')'; if (q===0) fe='f(x) = x(x '+(p<0?'+ ':'− ')+Math.abs(p)+')';
    var ax=(p+q)/2;
    return { q:{en:'Use '+M(fe)+'.',es:'Usa '+M(fe)+'.'}, steps:[
      SB.pick(r,['The zeros are','Los ceros son'],'x = '+n(Math.min(p,q))+' and x = '+n(Math.max(p,q)),['x = '+n(-Math.max(p,q))+' and x = '+n(-Math.min(p,q)),'x = '+n(Math.min(p,q))+' and x = '+n(-Math.max(p,q)),'x = '+n(c)],[['Set each factor equal to 0.','Iguala cada factor a 0.'],['(x − 4) gives 4, not −4.','(x − 4) da 4, no −4.']],['Each factor is 0 at x = '+n(p)+' and x = '+n(q)+'.','Cada factor es 0 en x = '+n(p)+' y x = '+n(q)+'.']),
      SB.num(['The axis of symmetry is halfway between the zeros. x =','El eje de simetría está a la mitad entre los ceros. x ='],ax,[['Add the zeros and divide by 2.','Suma los ceros y divide entre 2.']],['('+n(p)+' + '+pn(q)+') ÷ 2 = '+n(ax)+'.','('+n(p)+' + '+pn(q)+') ÷ 2 = '+n(ax)+'.']),
      SB.num(['The minimum value is f('+n(ax)+') =','El valor mínimo es f('+n(ax)+') ='],(ax-p)*(ax-q),[['Put x = '+n(ax)+' into both factors and multiply.','Sustituye x = '+n(ax)+' en los dos factores y multiplica.']],['('+n(ax-p)+')('+n(ax-q)+') = '+n((ax-p)*(ax-q))+'. Vertex ('+n(ax)+', '+n((ax-p)*(ax-q))+').','('+n(ax-p)+')('+n(ax-q)+') = '+n((ax-p)*(ax-q))+'. Vértice ('+n(ax)+', '+n((ax-p)*(ax-q))+').'])]};
  }
  var h2=r.nz(-5,5), k2=r.nz(-5,5), g=vf(1,h2,k2).replace('f(x)','g(x)');
  var hx = h2>0?['right '+h2,'a la derecha '+h2]:['left '+(-h2),'a la izquierda '+(-h2)], kx = k2>0?['up '+k2,'hacia arriba '+k2]:['down '+(-k2),'hacia abajo '+(-k2)];
  var hxw = h2>0?['left '+h2,'a la izquierda '+h2]:['right '+(-h2),'a la derecha '+(-h2)], kxw = k2>0?['down '+k2,'hacia abajo '+k2]:['up '+(-k2),'hacia arriba '+(-k2)];
  return { q:{en:'Describe how '+M(g)+' moves the graph of f(x) = x².',es:'Describe cómo '+M(g)+' mueve la gráfica de f(x) = x².'}, steps:[
    SB.pick(r,['Left or right?','¿Izquierda o derecha?'],hx,[hxw],[['The number inside the parentheses works backwards.','El número dentro del paréntesis funciona al revés.']],['(x '+(h2>0?'− ':'+ ')+Math.abs(h2)+') moves '+hx[0]+'.','(x '+(h2>0?'− ':'+ ')+Math.abs(h2)+') mueve '+hx[1]+'.']),
    SB.pick(r,['Up or down?','¿Arriba o abajo?'],kx,[kxw],[['The number outside works like it looks.','El número de afuera funciona como se ve.']],[(k2>0?'+ ':'− ')+Math.abs(k2)+' moves '+kx[0]+'.',(k2>0?'+ ':'− ')+Math.abs(k2)+' mueve '+kx[1]+'.']),
    SB.pick(r,['So the new vertex is','Entonces el nuevo vértice es'],'('+n(h2)+', '+n(k2)+')',['('+n(-h2)+', '+n(k2)+')','('+n(k2)+', '+n(h2)+')','('+n(-h2)+', '+n(-k2)+')'],[['Start at (0, 0) and make both moves.','Empieza en (0, 0) y haz los dos movimientos.']],['(0, 0) → ('+n(h2)+', '+n(k2)+').','(0, 0) → ('+n(h2)+', '+n(k2)+').'])]};
}
SB.page({ tm:8, day:10, img:'cumbre-planting-flag', trail:{en:'Parabola Arch',es:'Arco de la Parábola'},
  topic:{en:'Quadratic graphs, attributes and transformations',es:'Gráficas cuadráticas, características y transformaciones'},
  strategy:{ name:{en:'Slide the vertex',es:'Desliza el vértice'}, steps:[
    {en:'Vertex form f(x) = a(x − h)² + k → vertex <b>(h, k)</b>.',es:'Forma de vértice f(x) = a(x − h)² + k → vértice <b>(h, k)</b>.'},
    {en:'(x − 3)² slides <b>right</b> 3. (x + 3)² slides <b>left</b> 3. + k slides up.',es:'(x − 3)² se desliza a la <b>derecha</b> 3. (x + 3)² a la <b>izquierda</b> 3. + k sube.'},
    {en:'a &gt; 0 opens up (minimum). a &lt; 0 opens down (maximum).',es:'a &gt; 0 abre hacia arriba (mínimo). a &lt; 0 abre hacia abajo (máximo).'},
    {en:'Axis of symmetry: x = h. Range starts at k.',es:'Eje de simetría: x = h. El rango empieza en k.'},
    {en:'Zeros: where it crosses the x-axis. (x − p)(x − q) → zeros p and q.',es:'Ceros: donde cruza el eje x. (x − p)(x − q) → ceros p y q.'}]},
  watch:[{en:'(x + 3)^2 is LEFT 3, not right.',es:'(x + 3)^2 es a la IZQUIERDA 3, no a la derecha.'},{en:'Range uses y, never "all real numbers" for a parabola.',es:'El rango usa y; en una parábola nunca es "todos los reales".'}],
  model: model, gen: gen });
})();
