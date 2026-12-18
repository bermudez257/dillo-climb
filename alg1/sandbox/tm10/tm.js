/* Day 12 Trail marker · Growth Gulch · exponential functions and sequences. (c) Dillo Climb */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn;
function r2(v){ return Math.round(v*100)/100; }
function model(el){
  var mode='grow';
  el.innerHTML='<div class="model"><div class="ctl">'+SB.seg('md',[['grow',T({en:'Grows',es:'Crece'})],['decay',T({en:'Decreases',es:'Disminuye'})]],mode)+
    SB.slider('a',T({en:'a = start',es:'a = inicio'}),10,200,10,100)+SB.slider('r',T({en:'rate r (%)',es:'tasa r (%)'}),5,50,5,20)+'<div class="readout" id="ro"></div></div><div class="vis"><div id="gv"></div><div id="tb" style="margin-top:8px"></div></div></div>';
  function draw(){
    var a=SB.val(el,'a'), rp=SB.val(el,'r'), b = mode==='grow' ? 1+rp/100 : 1-rp/100, f=function(x){return a*Math.pow(b,x);};
    var top=Math.max(f(6),a)*1.1;
    el.querySelector('#gv').innerHTML=SB.grid({xr:[-1,7],yr:[-top*0.08,top],w:400,h:320,xstep:1,xlab:1,ystep:Math.pow(10,Math.floor(Math.log10(top/4))),ylab:Math.pow(10,Math.floor(Math.log10(top/4)))*2,curves:[{f:f,dom:[-1,7]}],pts:[0,1,2,3,4,5,6].map(function(x){return [x,f(x),x===0?'#f28a2e':'#fff',5];}),labels:[[0.3,a,'a = '+a,'#c2410c',15,'start']]}).html;
    var rows='<tr><th>x</th>'+[0,1,2,3,4].map(function(x){return '<td>'+x+'</td>';}).join('')+'</tr><tr><th>y</th>'+[0,1,2,3,4].map(function(x){return '<td>'+n(r2(f(x)))+'</td>';}).join('')+'</tr>';
    el.querySelector('#tb').innerHTML='<table class="t">'+rows+'</table><div class="muted">'+T({en:'Each step: × ',es:'Cada paso: × '})+n(b)+'</div>';
    el.querySelector('#ro').innerHTML='<div class="big">y = '+a+'('+n(b)+')<sup>x</sup></div>'+
      '<b>a</b> = '+a+' '+T({en:'(start, the y-intercept)',es:'(inicio, la intersección con y)'})+'<br><b>b</b> = 1 '+(mode==='grow'?'+':'−')+' '+n(rp/100)+' = '+n(b)+' '+T({en:'(multiply by this each time)',es:'(multiplica por esto cada vez)'})+'<br>'+
      (b>1?T({en:'b > 1 → growth',es:'b > 1 → crecimiento'}):T({en:'0 < b < 1 → decay',es:'0 < b < 1 → decaimiento'}))+'<br>'+T({en:'Never touches y = 0. Range: y > 0.',es:'Nunca toca y = 0. Rango: y > 0.'});
  }
  SB.bindSeg(el,'md',function(v){ mode=v; draw(); }); SB.bindSliders(el,['a','r'],draw); draw();
}
function gen(r){
  var k=r.int(0,3);
  if (k<=1){ var grow=r.int(0,1)===1, rp=r.pick([2,3,4,5,8,10,12,15,20,25]), a=r.pick([100,200,500,800,1000,1200,2000]), t=r.int(2,3);
    var thing=grow ? r.pick([['A town has','Un pueblo tiene','people. It grows','personas. Crece'],['A savings account has $','Una cuenta de ahorros tiene $','. It grows','. Crece']]) : r.pick([['A car is worth $','Un carro vale $','. Its value decreases','. Su valor disminuye'],['A lake has','Un lago tiene','fish. The number decreases','peces. El número disminuye']]);
    var b=grow?1+rp/100:1-rp/100, val=r2(a*Math.pow(b,t));
    var sp=function(s){ return s.charAt(0)==='.'?s:' '+s; };
    var qen=thing[0]+(thing[0].slice(-1)==='$'?'':' ')+a+sp(thing[2])+' '+rp+'% '+(grow?'each year.':'each year.'), qes=thing[1]+(thing[1].slice(-1)==='$'?'':' ')+a+sp(thing[3])+' '+rp+'% '+'cada año.';
    return { q:{en:qen,es:qes}, steps:[
      SB.num(['Start value a =','Valor inicial a ='],a,[['a is the amount at the beginning (year 0).','a es la cantidad al principio (año 0).']],['a = '+a+'.','a = '+a+'.']),
      SB.num(['Multiplier b =','Multiplicador b ='],b,[[grow?'Grows by r → b = 1 + r. Write '+rp+'% as a decimal.':'Decreases by r → b = 1 − r. Write '+rp+'% as a decimal.',grow?'Crece r → b = 1 + r. Escribe '+rp+'% como decimal.':'Disminuye r → b = 1 − r. Escribe '+rp+'% como decimal.']],['b = 1 '+(grow?'+':'−')+' '+n(rp/100)+' = '+n(b)+(grow?'':', not '+n(rp/100))+'.','b = 1 '+(grow?'+':'−')+' '+n(rp/100)+' = '+n(b)+(grow?'':', no '+n(rp/100))+'.'],{tol:1e-6}),
      SB.pick(r,['The function is','La función es'],'y = '+a+'('+n(b)+')<sup>x</sup>',['y = '+a+'('+n(rp/100)+')<sup>x</sup>','y = '+n(b)+'('+a+')<sup>x</sup>','y = '+a+' '+(grow?'+':'−')+' '+n(rp/100)+'x'],[['Start × multiplier to the x.','Inicio × multiplicador a la x.']],['y = a · b<sup>x</sup> = '+a+'('+n(b)+')<sup>x</sup>.','y = a · b<sup>x</sup> = '+a+'('+n(b)+')<sup>x</sup>.']),
      SB.num(['Value after '+t+' years (round to 2 decimal places) =','Valor después de '+t+' años (redondea a 2 decimales) ='],val,[[a+' · '+n(b)+'<sup>'+t+'</sup>. Use a calculator.',a+' · '+n(b)+'<sup>'+t+'</sup>. Usa una calculadora.']],[a+'('+n(b)+')<sup>'+t+'</sup> ≈ '+n(val)+'.',a+'('+n(b)+')<sup>'+t+'</sup> ≈ '+n(val)+'.'],{tol:0.02})]};
  }
  if (k===2){ var geo=r.int(0,1)===1, a1=r.int(2,6), d=geo?r.int(2,3):r.nz(-5,7), N=r.int(6,9);
    var terms=[0,1,2,3].map(function(i){return geo?a1*Math.pow(d,i):a1+d*i;});
    var nth = geo ? a1*Math.pow(d,N-1) : a1+(N-1)*d;
    return { q:{en:'Sequence: '+terms.map(n).join(', ')+', …',es:'Sucesión: '+terms.map(n).join(', ')+', …'}, steps:[
      SB.fixed(['Does it add the same number or multiply by the same number?','¿Suma el mismo número o multiplica por el mismo número?'],[['Adds the same number (arithmetic)','Suma el mismo número (aritmética)'],['Multiplies by the same number (geometric)','Multiplica por el mismo número (geométrica)']],geo?1:0,[['Find the gap between terms: subtract, then divide. Which one stays the same?','Busca el cambio entre términos: resta y luego divide. ¿Cuál se mantiene igual?']],[geo?'Each term is × '+d+'.':'Each term is '+(d<0?'− '+(-d):'+ '+d)+'.',geo?'Cada término es × '+d+'.':'Cada término es '+(d<0?'− '+(-d):'+ '+d)+'.']),
      SB.num([geo?'Common ratio r =':'Common difference d =',geo?'Razón común r =':'Diferencia común d ='],d,[[geo?n(terms[1])+' ÷ '+n(terms[0]):n(terms[1])+' − '+pn(terms[0]),geo?n(terms[1])+' ÷ '+n(terms[0]):n(terms[1])+' − '+pn(terms[0])]],[(geo?'r = ':'d = ')+n(d)+'.',(geo?'r = ':'d = ')+n(d)+'.']),
      SB.num(['Term number '+N+' =','El término número '+N+' ='],nth,[[geo?'a<sub>n</sub> = a<sub>1</sub> · r<sup>n − 1</sup> = '+a1+' · '+d+'<sup>'+(N-1)+'</sup>':'a<sub>n</sub> = a<sub>1</sub> + (n − 1)d = '+a1+' + '+(N-1)+' · '+pn(d),geo?'a<sub>n</sub> = a<sub>1</sub> · r<sup>n − 1</sup> = '+a1+' · '+d+'<sup>'+(N-1)+'</sup>':'a<sub>n</sub> = a<sub>1</sub> + (n − 1)d = '+a1+' + '+(N-1)+' · '+pn(d)],['Use n − 1, not n.','Usa n − 1, no n.']],['a<sub>'+N+'</sub> = '+n(nth)+'.','a<sub>'+N+'</sub> = '+n(nth)+'.'])]};
  }
  var a4=r.pick([2,3,4,5,6,8]), b4=r.pick([2,3,0.5,0.25,1.5]);
  return { q:{en:'Key features of f(x) = '+a4+'('+n(b4)+')<sup>x</sup>.',es:'Características de f(x) = '+a4+'('+n(b4)+')<sup>x</sup>.'}, steps:[
    SB.num(['y-intercept: f(0) =','Intersección con y: f(0) ='],a4,[['Anything to the 0 power is 1.','Cualquier número a la potencia 0 es 1.']],['f(0) = '+a4+' · 1 = '+a4+'. The y-intercept is a, not b.','f(0) = '+a4+' · 1 = '+a4+'. La intersección con y es a, no b.']),
    SB.fixed(['Growth or decay?','¿Crecimiento o decaimiento?'],[['Growth','Crecimiento'],['Decay','Decaimiento']],b4>1?0:1,[['Compare b with 1.','Compara b con 1.']],[b4>1?'b > 1 → growth.':'b is between 0 and 1 → decay.',b4>1?'b > 1 → crecimiento.':'b está entre 0 y 1 → decaimiento.']),
    SB.pick(r,['The range is','El rango es'],'y &gt; 0',['all real numbers','y ≥ '+a4,'y &gt; '+a4].map(function(v){ return v==='all real numbers'?['all real numbers','todos los números reales']:v; }),[['The graph gets close to y = 0 but never touches it.','La gráfica se acerca a y = 0 pero nunca la toca.']],['y &gt; 0: the asymptote is y = 0.','y &gt; 0: la asíntota es y = 0.'])]};
}
SB.page({ tm:10, day:12, img:'cumbre-climbing', trail:{en:'Growth Gulch',es:'Barranco del Crecimiento'},
  topic:{en:'Exponential functions and sequences',es:'Funciones exponenciales y sucesiones'},
  strategy:{ name:{en:'Start, then multiplier',es:'Inicio y luego multiplicador'}, steps:[
    {en:'y = a · b<sup>x</sup>. <b>a</b> = start. <b>b</b> = what you multiply by each time.',es:'y = a · b<sup>x</sup>. <b>a</b> = inicio. <b>b</b> = lo que multiplicas cada vez.'},
    {en:'Grows by r → b = 1 + r. Decreases by r → b = 1 − r.',es:'Crece r → b = 1 + r. Disminuye r → b = 1 − r.'},
    {en:'b &gt; 1 growth. 0 &lt; b &lt; 1 decay.',es:'b &gt; 1 crecimiento. 0 &lt; b &lt; 1 decaimiento.'},
    {en:'The graph never touches y = 0. Range: y &gt; 0 (when a &gt; 0).',es:'La gráfica nunca toca y = 0. Rango: y &gt; 0 (cuando a &gt; 0).'},
    {en:'Arithmetic adds d. Geometric multiplies by r. Use n − 1.',es:'Aritmética suma d. Geométrica multiplica por r. Usa n − 1.'}]},
  watch:[{en:'"Decreases 15%" is b = 0.85, not 0.15.',es:'"Disminuye 15%" es b = 0.85, no 0.15.'},{en:'The y-intercept is a, not b.',es:'La intersección con y es a, no b.'}],
  model: model, gen: gen });
})();
