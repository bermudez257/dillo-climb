/* Day 5 Trail marker · Boundary Bluff · graphing lines and inequalities. (c) Dillo Climb */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
var SYM={lt:'&lt;',le:'≤',gt:'&gt;',ge:'≥'};
function rhs(m,b){ var mm = m===0?'':(m===1?'x':(m===-1?'−x':(Number.isInteger(m)?n(m)+'x':(m<0?'−':'')+'[['+Math.abs(m*2)+'~2]]x'))); if(!mm) return n(b); return mm+(b===0?'':(b<0?' − ':' + ')+Math.abs(b)); }
function model(el){
  var sym='gt', test=null;
  el.innerHTML='<div class="model"><div class="ctl">'+SB.slider('m','m',-3,3,0.5,1)+SB.slider('b','b',-5,5,1,-1)+SB.seg('sy',[['lt','&lt;'],['le','≤'],['gt','&gt;'],['ge','≥']],sym)+
    '<div class="readout" id="bl"></div><div class="muted">'+T({en:'Click any point on the grid to test it.',es:'Haz clic en cualquier punto de la cuadrícula para probarlo.'})+'</div><div class="readout" id="tp"></div></div><div class="vis" id="gv"></div></div>';
  function draw(){
    var m=SB.val(el,'m'), b=SB.val(el,'b'), f=function(x){return m*x+b;};
    var solid=(sym==='le'||sym==='ge'), up=(sym==='gt'||sym==='ge');
    var o={xr:[-6,6],yr:[-6,6],w:400,h:400,label:'inequality',curves:[{f:f,dash:!solid}],shade:[{f:f,side:up?1:-1}],pts:[]};
    var tpH='';
    if (test){ var v=f(test[0]), ok = sym==='lt'?test[1]<v:sym==='le'?test[1]<=v:sym==='gt'?test[1]>v:test[1]>=v;
      o.pts.push([test[0],test[1],ok?'#6f9a6b':'#a1300b']);
      tpH='('+n(test[0])+', '+n(test[1])+'): '+M(n(test[1])+' '+SYM[sym]+' '+n(m)+' · '+pn(test[0])+(b<0?' − ':' + ')+Math.abs(b))+' → '+n(test[1])+' '+SYM[sym]+' '+n(v)+' <b style="color:'+(ok?'#2e5a2b':'#a1300b')+'">'+(ok?T({en:'true: a solution',es:'verdadero: es solución'}):T({en:'false: not a solution',es:'falso: no es solución'}))+'</b>'; }
    var g=SB.grid(o); el.querySelector('#gv').innerHTML=g.html;
    var svg=el.querySelector('#gv svg'); svg.style.cursor='crosshair'; svg.onclick=function(e){ test=g.at(e,svg); draw(); };
    el.querySelector('#bl').innerHTML='<div class="big">y '+SYM[sym]+' '+M(rhs(m,b))+'</div>'+
      '<b>B</b> '+T({en:'boundary',es:'frontera'})+': y = '+M(rhs(m,b))+'<br><b>L</b> '+(solid?T({en:'solid line (the line is included)',es:'recta continua (la recta está incluida)'}):T({en:'dashed line (the line is not included)',es:'recta punteada (la recta no está incluida)'}))+'<br><b>S</b> '+(up?T({en:'shade above',es:'sombrea arriba'}):T({en:'shade below',es:'sombrea abajo'}))+'<br><b>S</b> '+T({en:'test a point to check',es:'prueba un punto para comprobar'});
    el.querySelector('#tp').innerHTML=tpH||'—';
  }
  SB.bindSeg(el,'sy',function(v){ sym=v; draw(); }); SB.bindSliders(el,['m','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,3);
  if (k<=1){ var m=r.nz(-3,3), b=r.nz(-4,4), s=r.pick(['lt','le','gt','ge']);
    var flip = k===1; /* standard form with negative y: -y s ... */
    var solid=(s==='le'||s==='ge'), up=(s==='gt'||s==='ge');
    var ok0 = s==='lt'?0<b:s==='le'?0<=b:s==='gt'?0>b:0>=b;
    var st=[];
    var shown='y '+SYM[s]+' '+rhs(m,b);
    var vis=SB.grid({xr:[-6,6],yr:[-6,6],w:260,h:260,curves:[{f:function(x){return m*x+b;},color:'#9aa6c8',width:2.5}]}).html;
    if (flip){ var opp={lt:'gt',le:'ge',gt:'lt',ge:'le'}[s]; var orig=SB.coef(m,'x')+' − y '+SYM[opp]+' '+n(-b);
      /* -m x - y (opp) -b  <=>  -y (opp) -b + m x <=> y s m x + b */
      st.push(SB.pick(r,['Solve for y first. You get','Primero despeja y. Obtienes'],M(shown),[M('y '+SYM[opp]+' '+rhs(m,b)),M('y '+SYM[s]+' '+rhs(-m,b)),M('y '+SYM[opp]+' '+rhs(-m,-b))],
        [['Move the x-term, then divide by −1.','Pasa el término en x y luego divide entre −1.'],['Dividing by a negative flips the sign.','Dividir entre un negativo invierte el signo.']],['Dividing by −1 flips '+SYM[opp]+' to '+SYM[s]+': '+M(shown)+'.','Al dividir entre −1, '+SYM[opp]+' cambia a '+SYM[s]+': '+M(shown)+'.']));
      var q={en:'Graph '+M(orig)+'.',es:'Grafica '+M(orig)+'.'};
    } else var q={en:'Graph '+M(shown)+'.',es:'Grafica '+M(shown)+'.'};
    st.push(SB.fixed(['L: is the boundary line solid or dashed?','R: ¿la recta frontera es continua o punteada?'],[['Solid','Continua'],['Dashed','Punteada']],solid?0:1,[['≤ and ≥ have an extra bar: the line is included, so it is solid.','≤ y ≥ tienen una rayita extra: la recta está incluida, así que es continua.']],[SYM[s]+(solid?' includes the line → solid.':' does not include the line → dashed.'),SYM[s]+(solid?' incluye la recta → continua.':' no incluye la recta → punteada.')]));
    st.push(SB.fixed(['S: shade above or below the line?','S: ¿sombreas arriba o abajo de la recta?'],[['Above','Arriba'],['Below','Abajo']],up?0:1,[['With y alone on the left: y &gt; or y ≥ → above. y &lt; or y ≤ → below.','Con y sola a la izquierda: y &gt; o y ≥ → arriba. y &lt; o y ≤ → abajo.']],[(up?'y is greater → above.':'y is less → below.'),(up?'y es mayor → arriba.':'y es menor → abajo.')]));
    st.push(SB.fixed(['S: is (0, 0) a solution?','P: ¿(0, 0) es solución?'],[['Yes','Sí'],['No','No']],ok0?0:1,[['Put x = 0 and y = 0 in: 0 '+SYM[s]+' '+n(m)+' · 0 '+(b<0?'− ':'+ ')+Math.abs(b),'Sustituye x = 0 y y = 0: 0 '+SYM[s]+' '+n(m)+' · 0 '+(b<0?'− ':'+ ')+Math.abs(b)]],['0 '+SYM[s]+' '+n(b)+' is '+(ok0?'true':'false')+', so (0, 0) is '+(ok0?'':'not ')+'in the shaded part.','0 '+SYM[s]+' '+n(b)+' es '+(ok0?'verdadero':'falso')+', así que (0, 0) '+(ok0?'':'no ')+'está en la parte sombreada.']));
    return { q:q, visual:vis, steps:st };
  }
  if (k===2){ var p=r.nz(-6,6), qv=r.nz(-6,6); var A=qv, B=p, C=p*qv; var g=SB.gcd(SB.gcd(A,B),C); A/=g; B/=g; C/=g; if(A<0){A=-A;B=-B;C=-C;}
    var eq=SB.coef(A,'x')+(B<0?' − ':' + ')+(Math.abs(B)===1?'':Math.abs(B))+'y = '+n(C);
    return { q:{en:'Find the intercepts of '+M(eq)+'.',es:'Halla las intersecciones de '+M(eq)+'.'}, steps:[
      SB.num(['y-intercept: put x = 0. y =','Intersección con y: usa x = 0. y ='],qv,[['The y-intercept lives on the y-axis, where x = 0.','La intersección con y está en el eje y, donde x = 0.'],[M(n(B)+'y = '+n(C))+' → divide by '+n(B)+'.',M(n(B)+'y = '+n(C))+' → divide entre '+n(B)+'.']],[n(B)+'y = '+n(C)+' → y = '+n(qv)+'. Point (0, '+n(qv)+').',n(B)+'y = '+n(C)+' → y = '+n(qv)+'. Punto (0, '+n(qv)+').']),
      SB.num(['x-intercept: put y = 0. x =','Intersección con x: usa y = 0. x ='],p,[['The x-intercept lives on the x-axis, where y = 0.','La intersección con x está en el eje x, donde y = 0.']],[n(A)+'x = '+n(C)+' → x = '+n(p)+'. Point ('+n(p)+', 0). This is also the zero.',n(A)+'x = '+n(C)+' → x = '+n(p)+'. Punto ('+n(p)+', 0). También es el cero.'])]};
  }
  var d=r.nz(-6,6), inside=r.int(0,1)===1;
  var gx = inside ? 'f(x '+(d<0?'+ ':'− ')+Math.abs(d)+')' : 'f(x) '+(d<0?'− ':'+ ')+Math.abs(d);
  var right = inside ? (d>0?['right '+d,'a la derecha '+d]:['left '+(-d),'a la izquierda '+(-d)]) : (d>0?['up '+d,'hacia arriba '+d]:['down '+(-d),'hacia abajo '+(-d)]);
  var A2=Math.abs(d);
  var wr = inside ? [ (d>0?['left '+A2,'a la izquierda '+A2]:['right '+A2,'a la derecha '+A2]), ['up '+A2,'hacia arriba '+A2], ['down '+A2,'hacia abajo '+A2] ] : [ (d>0?['down '+A2,'hacia abajo '+A2]:['up '+A2,'hacia arriba '+A2]), ['right '+A2,'a la derecha '+A2], ['left '+A2,'a la izquierda '+A2] ];
  return { q:{en:'f(x) = x. How does the graph of g(x) = '+gx+' compare?',es:'f(x) = x. ¿Cómo se compara la gráfica de g(x) = '+gx+'?'}, steps:[
    SB.fixed(['Is the change inside the f( ) or outside?','¿El cambio está dentro de f( ) o afuera?'],[['Inside: it moves left or right','Adentro: se mueve a la izquierda o a la derecha'],['Outside: it moves up or down','Afuera: se mueve hacia arriba o hacia abajo']],inside?0:1,[['Look at where the number is: next to x inside the parentheses, or after f(x)?','Fíjate dónde está el número: junto a x dentro del paréntesis, o después de f(x)?']],[inside?'The number is with x inside, so it is a horizontal shift.':'The number is added after f(x), so it is a vertical shift.',inside?'El número está con x adentro, así que es un desplazamiento horizontal.':'El número se suma después de f(x), así que es un desplazamiento vertical.']),
    SB.pick(r,['g(x) is f(x) moved','g(x) es f(x) movida'],right,wr,[[inside?'Inside works backwards: x − 4 moves right 4.':'Outside works like it looks: + moves up.',inside?'Adentro funciona al revés: x − 4 mueve a la derecha 4.':'Afuera funciona como se ve: + sube.']],[ 'g(x) = '+gx+' is f(x) moved '+right[0]+'.','g(x) = '+gx+' es f(x) movida '+right[1]+'.'])]};
}
SB.page({ tm:4, day:5, img:'cumbre-planting-flag', trail:{en:'Boundary Bluff',es:'Risco de la Frontera'},
  topic:{en:'Graphing lines and inequalities',es:'Graficar rectas y desigualdades'},
  strategy:{ name:{en:'B · L · S · S',es:'F · R · S · P'}, steps:[
    {en:'<b>B</b>oundary: solve for y, graph the line.',es:'<b>F</b>rontera: despeja y, grafica la recta.'},
    {en:'<b>L</b>ine: ≤ or ≥ → solid. &lt; or &gt; → dashed.',es:'<b>R</b>ecta: ≤ o ≥ → continua. &lt; o &gt; → punteada.'},
    {en:'<b>S</b>hade: y &gt; → above. y &lt; → below.',es:'<b>S</b>ombrea: y &gt; → arriba. y &lt; → abajo.'},
    {en:'<b>S</b>anity check: test (0, 0) in the original.',es:'<b>P</b>rueba: usa (0, 0) en la desigualdad original.'},
    {en:'x-intercept: y = 0. y-intercept: x = 0. f(x) + 4 up, f(x − 4) right.',es:'Intersección con x: y = 0. Con y: x = 0. f(x) + 4 sube, f(x − 4) va a la derecha.'}]},
  watch:[{en:'Divide by a negative → flip the sign. The shading flips too.',es:'Divide entre un negativo → invierte el signo. El sombreado también cambia.'},{en:'In x − y ≥ 2, solve for y before you shade.',es:'En x − y ≥ 2, despeja y antes de sombrear.'}],
  model: model, gen: gen });
})();
