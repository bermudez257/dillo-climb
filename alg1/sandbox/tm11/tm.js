/* Day 13 Trail marker · Data Lookout · data and modeling with technology. (c) Dillo Climb */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn;
var DESMOS='https://www.desmos.com/testing/texas/graphing';
function fit(P){ var k=P.length; if(k<2) return null; var sx=0,sy=0,sxx=0,syy=0,sxy=0; P.forEach(function(p){ sx+=p[0]; sy+=p[1]; sxx+=p[0]*p[0]; syy+=p[1]*p[1]; sxy+=p[0]*p[1]; });
  var vx=sxx-sx*sx/k, vy=syy-sy*sy/k, cxy=sxy-sx*sy/k; if(vx<1e-9) return null; var m=cxy/vx, b=(sy-m*sx)/k, r=vy<1e-9?0:cxy/Math.sqrt(vx*vy); return {m:m,b:b,r:r}; }
function make(rng, kind){ var P=[], i, x;
  for(i=0;i<12;i++){ x=0.5+i*0.75+rng()*0.3;
    var y = kind==='sp'? 1+0.8*x+(rng()-0.5)*1.2 : kind==='wp'? 2+0.45*x+(rng()-0.5)*4.2 : kind==='sn'? 9-0.85*x+(rng()-0.5)*1.2 : kind==='wn'? 7.5-0.4*x+(rng()-0.5)*4.2 : kind==='no'? 1+rng()*8 : kind==='qu'? 8.5-0.55*(x-5)*(x-5)+(rng()-0.5)*0.8 : 0.4*Math.pow(1.45,x)+(rng()-0.5)*0.4;
    P.push([Math.round(x*10)/10, Math.round(Math.max(0.2,Math.min(9.8,y))*10)/10]); }
  return P; }
function rWord(r){ var a=Math.abs(r); var s=a>=0.8?{en:'strong',es:'fuerte'}:a>=0.5?{en:'moderate',es:'moderada'}:a>=0.25?{en:'weak',es:'débil'}:{en:'little or no',es:'poca o ninguna'};
  var d=r>0.25?{en:'positive (uphill)',es:'positiva (sube)'}:r<-0.25?{en:'negative (downhill)',es:'negativa (baja)'}:{en:'',es:''}; return T(s)+(T(d)?' '+T(d):'')+' '+T({en:'association',es:'asociación'}); }
function model(el){
  var P=make(SB.rng(5),'sp');
  el.innerHTML='<div class="row" style="margin-bottom:8px">'+[['sp',{en:'Strong uphill',es:'Sube fuerte'}],['wp',{en:'Weak uphill',es:'Sube débil'}],['sn',{en:'Strong downhill',es:'Baja fuerte'}],['no',{en:'No pattern',es:'Sin patrón'}],['qu',{en:'Up then down',es:'Sube y baja'}],['ex',{en:'Bends up fast',es:'Se curva rápido'}],['clr',{en:'Clear',es:'Borrar'}]].map(function(o){ return '<button class="btn sm ds" data-k="'+o[0]+'">'+T(o[1])+'</button>'; }).join('')+'</div>'+
    '<div class="model"><div class="vis" id="gv"></div><div class="ctl"><div class="muted">'+T({en:'Click to add a point. Click a point to remove it.',es:'Haz clic para agregar un punto. Haz clic en un punto para quitarlo.'})+'</div><div class="readout" id="ro"></div>'+
    '<div class="readout">'+T({en:'Check it on the calculator you get on STAAR: ',es:'Compruébalo en la calculadora que tendrás en STAAR: '})+'<a href="'+DESMOS+'" target="_blank" rel="noopener">'+T({en:'Texas Desmos (test version)',es:'Desmos de Texas (versión de prueba)'})+'</a>. '+T({en:'Type y₁ ~ mx₁ + b (use ~, not =).',es:'Escribe y₁ ~ mx₁ + b (usa ~, no =).'})+'</div></div></div>';
  function draw(){
    var F=fit(P), o={xr:[0,10],yr:[0,10],w:400,h:400,pts:P.map(function(p){return [p[0],p[1],'#2f4fa2',6];}),label:'scatterplot'};
    if (F) o.curves=[{f:function(x){return F.m*x+F.b;},color:'#f28a2e',dash:true}];
    var g=SB.grid(o); el.querySelector('#gv').innerHTML=g.html; var svg=el.querySelector('#gv svg'); svg.style.cursor='crosshair';
    svg.onclick=function(e){ var p=g.at(e,svg,false); p=[Math.round(p[0]*10)/10,Math.round(p[1]*10)/10]; var hit=-1; P.forEach(function(q,i){ if(Math.hypot(q[0]-p[0],q[1]-p[1])<0.35) hit=i; }); if(hit>=0) P.splice(hit,1); else if(p[0]>0&&p[0]<10&&p[1]>0&&p[1]<10) P.push(p); draw(); };
    el.querySelector('#ro').innerHTML = F ? T({en:'Line of best fit',es:'Recta de mejor ajuste'})+': <b>y ≈ '+n(Math.round(F.m*100)/100)+'x '+(F.b<0?'− ':'+ ')+n(Math.abs(Math.round(F.b*100)/100))+'</b><br>r ≈ <b class="big">'+n(Math.round(F.r*100)/100)+'</b><br>'+rWord(F.r)+'<br><span class="muted">'+T({en:'r only measures how close the points are to a LINE. A curve can have a small r and still have a clear pattern.',es:'r solo mide qué tan cerca están los puntos de una RECTA. Una curva puede tener r pequeña y aun así un patrón claro.'})+'</span>' : T({en:'Add at least 2 points.',es:'Agrega por lo menos 2 puntos.'});
  }
  el.querySelectorAll('.ds').forEach(function(b){ b.onclick=function(){ var k=b.getAttribute('data-k'); P = k==='clr'?[]:make(SB.rng(Math.floor(Math.random()*1e6)),k); draw(); }; });
  draw();
}
function gen(r){
  var k=r.int(0,3);
  if (k<=1){ var kind=r.pick(['sp','wp','sn','wn','no']), P, F, tries=0; do{ P=make(r,kind); F=fit(P); tries++; }while(tries<40 && (kind==='no'?Math.abs(F.r)>0.2:(kind.charAt(0)==='w'?(Math.abs(F.r)<0.4||Math.abs(F.r)>0.75):Math.abs(F.r)<0.85)));
    var vis=SB.grid({xr:[0,10],yr:[0,10],w:280,h:280,pts:P.map(function(p){return [p[0],p[1],'#2f4fa2',5];})}).html;
    var dir = kind==='sp'||kind==='wp' ? 0 : (kind==='no' ? 2 : 1);
    var rv = Math.round(F.r*100)/100;
    var opts=[0.95,0.5,0,-0.5,-0.95];
    var close=opts.reduce(function(a,b){ return Math.abs(b-F.r)<Math.abs(a-F.r)?b:a; });
    return { q:{en:'Look at the scatterplot.',es:'Observa el diagrama de dispersión.'}, visual:vis, steps:[
      SB.fixed(['Direction:','Dirección:'],[['uphill (positive)','sube (positiva)'],['downhill (negative)','baja (negativa)'],['no clear direction','sin dirección clara']],dir,[['Read it left to right, like a trail. Going up or down?','Léelo de izquierda a derecha, como un sendero. ¿Sube o baja?']],['r ≈ '+n(rv)+'.','r ≈ '+n(rv)+'.']),
      SB.fixed(['Which r value fits best?','¿Qué valor de r queda mejor?'],opts.map(function(v){return 'r = '+n(v);}),opts.indexOf(close),[['Tight band → r near 1 or −1. Loose cloud → closer to 0. The sign matches the direction.','Banda angosta → r cerca de 1 o −1. Nube suelta → más cerca de 0. El signo va con la dirección.']],['The real r for this data is about '+n(rv)+', closest to '+n(close)+'.','La r real de estos datos es aproximadamente '+n(rv)+', la más cercana es '+n(close)+'.'])]};
  }
  if (k===2){ var m=r.pick([1.5,2,2.5,3,4,-1.5,-2]), b=r.int(10,40), x=r.int(3,9), y=Math.round((m*x+b)*100)/100;
    var ctx=r.pick([['hours studied','score','horas de estudio','puntaje'],['days','plant height (cm)','días','altura de la planta (cm)'],['minutes','temperature (°F)','minutos','temperatura (°F)']]);
    return { q:{en:'A line of fit for '+ctx[1]+' (y) and '+ctx[0]+' (x) is y = '+n(m)+'x + '+b+'. The data go from x = 1 to x = 10.',es:'Una recta de ajuste para '+ctx[3]+' (y) y '+ctx[2]+' (x) es y = '+n(m)+'x + '+b+'. Los datos van de x = 1 a x = 10.'}, steps:[
      SB.num(['Predict y when x = '+x+'. y =','Predice y cuando x = '+x+'. y ='],y,[['Put '+x+' in for x: '+n(m)+' · '+x+' + '+b+'.','Sustituye x por '+x+': '+n(m)+' · '+x+' + '+b+'.']],[n(m)+' · '+x+' + '+b+' = '+n(y)+'.',n(m)+' · '+x+' + '+b+' = '+n(y)+'.'],{tol:0.01}),
      SB.fixed(['Is x = 60 a good place to use this line?','¿Es x = 60 un buen lugar para usar esta recta?'],[['No, it is far outside the data','No, está muy lejos de los datos'],['Yes, any x works','Sí, cualquier x funciona']],0,[['The data only go from 1 to 10.','Los datos solo van de 1 a 10.']],['Predictions far outside the data (extrapolation) are not reliable.','Las predicciones muy lejos de los datos (extrapolación) no son confiables.'])]};
  }
  var shape=r.pick(['lin','qu','ex']); var P2=make(r, shape==='lin'?'sp':shape);
  var vis2=SB.grid({xr:[0,10],yr:[0,10],w:280,h:280,pts:P2.map(function(p){return [p[0],p[1],'#2f4fa2',5];})}).html;
  var cmd={lin:'y₁ ~ mx₁ + b',qu:'y₁ ~ ax₁² + bx₁ + c',ex:'y₁ ~ ab<sup>x₁</sup>'};
  return { q:{en:'Which model should you type into the Texas Desmos?',es:'¿Qué modelo debes escribir en Desmos de Texas?'}, visual:vis2, steps:[
    SB.fixed(['Shape of the data:','Forma de los datos:'],[['straight (linear)','recta (lineal)'],['up then down (quadratic)','sube y baja (cuadrática)'],['bends up faster and faster (exponential)','se curva cada vez más rápido (exponencial)']],{lin:0,qu:1,ex:2}[shape],[['Straight band? A hill or valley? A curve that gets steeper?','¿Banda recta? ¿Una loma o un valle? ¿Una curva que se hace más empinada?']],['Look at the overall shape, not single points.','Mira la forma general, no puntos sueltos.']),
    SB.fixed(['Type this regression:','Escribe esta regresión:'],[cmd.lin,cmd.qu,cmd.ex],{lin:0,qu:1,ex:2}[shape],[['Match the shape to the model. Use ~ so Desmos fits the data.','Relaciona la forma con el modelo. Usa ~ para que Desmos ajuste los datos.']],['Type '+cmd[shape]+'. Read the numbers it gives you.','Escribe '+cmd[shape]+'. Lee los números que te da.'])]};
}
SB.page({ tm:11, day:13, img:'cumbre-thinking', trail:{en:'Data Lookout',es:'Mirador de los Datos'},
  topic:{en:'Data and modeling with technology',es:'Datos y modelos con tecnología'},
  playIntro:{en:'Pick a data set or click to make your own. Watch r and the line of best fit change.',es:'Escoge un conjunto de datos o haz clic para crear el tuyo. Observa cómo cambian r y la recta de mejor ajuste.'},
  strategy:{ name:{en:'Direction, strength, shape',es:'Dirección, fuerza, forma'}, steps:[
    {en:'<b>Direction</b>: uphill → r &gt; 0. Downhill → r &lt; 0.',es:'<b>Dirección</b>: sube → r &gt; 0. Baja → r &lt; 0.'},
    {en:'<b>Strength</b>: tight band → r near 1 or −1. Loose cloud → r near 0.',es:'<b>Fuerza</b>: banda angosta → r cerca de 1 o −1. Nube suelta → r cerca de 0.'},
    {en:'<b>Shape</b>: straight → linear. Up and down → quadratic. Bends faster → exponential.',es:'<b>Forma</b>: recta → lineal. Sube y baja → cuadrática. Se curva más rápido → exponencial.'},
    {en:'Use the <b>Texas</b> Desmos. Type ~ , not =.',es:'Usa Desmos de <b>Texas</b>. Escribe ~ , no =.'},
    {en:'Correlation is not causation. Predict inside the data.',es:'Correlación no es causalidad. Predice dentro de los datos.'}]},
  watch:[{en:'r = −0.95 is STRONG, just downhill.',es:'r = −0.95 es FUERTE, solo que baja.'},{en:'A strong r does not prove that one thing causes the other.',es:'Una r fuerte no prueba que una cosa cause la otra.'}],
  model: model, gen: gen });
})();
