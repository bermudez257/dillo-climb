/* Day 9 Trail marker · Trail Junction · systems of linear equations. (c) Dillo Climb */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function ln(m,b){ return 'y = '+SB.poly([m,b],['x','']).replace(/^0$/,'0'); }
function model(el){
  el.innerHTML='<div class="model"><div class="ctl"><b style="color:#2f4fa2">'+T({en:'Blue line',es:'Recta azul'})+'</b>'+SB.slider('m1','m',-3,3,1,1)+SB.slider('b1','b',-5,5,1,2)+
   '<b style="color:#c2410c">'+T({en:'Orange line',es:'Recta naranja'})+'</b>'+SB.slider('m2','m',-3,3,1,-1)+SB.slider('b2','b',-5,5,1,-2)+'</div>'+
   '<div class="vis"><div id="gv"></div><div class="readout" id="ro" style="margin-top:8px"></div></div></div>';
  function draw(){
    var m1=SB.val(el,'m1'),b1=SB.val(el,'b1'),m2=SB.val(el,'m2'),b2=SB.val(el,'b2');
    var o={xr:[-6,6],yr:[-6,6],w:380,h:380,curves:[{f:function(x){return m1*x+b1;},width:4},{f:function(x){return m2*x+b2;},color:'#f28a2e',dash:m1===m2&&b1===b2}],pts:[]};
    var rows='', msg;
    for (var x=-3;x<=3;x++){ var y1=m1*x+b1,y2=m2*x+b2; rows+='<tr'+(y1===y2?' class="hit"':'')+'><td>'+n(x)+'</td><td style="color:#2f4fa2">'+n(y1)+'</td><td style="color:#c2410c">'+n(y2)+'</td></tr>'; }
    if (m1===m2){ msg = b1===b2 ? T({en:'Same line: they share every point → <b>infinitely many solutions</b>.',es:'La misma recta: comparten todos los puntos → <b>infinitas soluciones</b>.'}) : T({en:'Same slope, different b: parallel, they never cross → <b>no solution</b>.',es:'Misma pendiente, distinta b: paralelas, nunca se cruzan → <b>ninguna solución</b>.'}); }
    else { var xs=(b2-b1)/(m1-m2), ys=m1*xs+b1; if(Math.abs(xs)<=6&&Math.abs(ys)<=6) o.pts.push([xs,ys,'#fff']);
      msg = T({en:'They cross once → <b>one solution</b>: ',es:'Se cruzan una vez → <b>una solución</b>: '})+'<b>('+M(F(b2-b1,m1-m2))+', '+M(F(m1*(b2-b1)+b1*(m1-m2),m1-m2))+')</b>'+(Number.isInteger(xs)&&Math.abs(xs)<=3?'':'<br>'+T({en:'Not a whole number? The match falls between table rows.',es:'¿No es un número entero? La coincidencia cae entre dos filas de la tabla.'})); }
    el.querySelector('#gv').innerHTML=SB.grid(o).html;
    el.querySelector('#ro').innerHTML='<div class="row"><table class="t"><tr><th>x</th><th>'+M(ln(m1,b1))+'</th><th>'+M(ln(m2,b2))+'</th></tr>'+rows+'</table><div style="flex:1;min-width:180px">'+msg+'</div></div>';
  }
  SB.bindSliders(el,['m1','b1','m2','b2'],draw); draw();
}
function gen(r){
  var k=r.int(0,3);
  if (k<=1){ var x=r.int(-4,5), y=r.int(-6,6), m1,m2; do{ m1=r.int(-3,4); m2=r.int(-3,4);}while(m1===m2); var b1=y-m1*x, b2=y-m2*x;
    var vis=null; if (Math.abs(y)<=7) vis=null;
    return { q:{en:'Solve the system: '+M(ln(m1,b1))+' and '+M(ln(m2,b2))+'.',es:'Resuelve el sistema: '+M(ln(m1,b1))+' y '+M(ln(m2,b2))+'.'}, steps:[
      SB.num(['Both are "y =", so set them equal and solve: '+M(SB.poly([m1,b1],['x',''])+' = '+SB.poly([m2,b2],['x','']))+'. x =','Las dos son "y =", así que iguálalas y resuelve: '+M(SB.poly([m1,b1],['x',''])+' = '+SB.poly([m2,b2],['x','']))+'. x ='],x,[['Collect the x\'s on one side and the numbers on the other.','Junta las x en un lado y los números en el otro.'],[M(n(m1-m2)+'x = '+n(b2-b1)),M(n(m1-m2)+'x = '+n(b2-b1))]],[M(n(m1-m2)+'x = '+n(b2-b1))+', so x = '+n(x)+'.',M(n(m1-m2)+'x = '+n(b2-b1))+', así que x = '+n(x)+'.']),
      SB.num(['Put x = '+n(x)+' into either equation. y =','Sustituye x = '+n(x)+' en cualquiera de las ecuaciones. y ='],y,[['Use '+M(ln(m1,b1))+': '+n(m1)+' · '+pn(x)+(b1<0?' − ':' + ')+Math.abs(b1),'Usa '+M(ln(m1,b1))+': '+n(m1)+' · '+pn(x)+(b1<0?' − ':' + ')+Math.abs(b1)]],['y = '+n(y)+'. The other equation gives '+n(m2*x+b2)+' too ✓','y = '+n(y)+'. La otra ecuación también da '+n(m2*x+b2)+' ✓']),
      SB.pick(r,['The solution is the ordered pair','La solución es el par ordenado'],'('+n(x)+', '+n(y)+')',['('+n(y)+', '+n(x)+')','('+n(x)+', '+n(-y)+')','x = '+n(x)],[['A system solution needs BOTH x and y.','La solución de un sistema necesita x Y y.']],['('+n(x)+', '+n(y)+'): the point where the lines cross.','('+n(x)+', '+n(y)+'): el punto donde se cruzan las rectas.'])]};
  }
  if (k===2){ var x2=r.int(-5,8), y2=r.int(-5,8); var s=x2+y2, d=x2-y2;
    return { q:{en:'Solve by elimination: x + y = '+n(s)+' and x − y = '+n(d)+'.',es:'Resuelve por eliminación: x + y = '+n(s)+' y x − y = '+n(d)+'.'}, steps:[
      SB.num(['Add the two equations. The y\'s cancel: 2x = '+n(s)+' + '+pn(d)+'. So 2x =','Suma las dos ecuaciones. Las y se cancelan: 2x = '+n(s)+' + '+pn(d)+'. Entonces 2x ='],s+d,[['+y and −y add to 0.','+y y −y suman 0.']],['2x = '+n(s+d)+'.','2x = '+n(s+d)+'.']),
      SB.num(['x =','x ='],x2,[['Divide by 2.','Divide entre 2.']],['x = '+n(x2)+'.','x = '+n(x2)+'.']),
      SB.num(['Put x into x + y = '+n(s)+'. y =','Sustituye x en x + y = '+n(s)+'. y ='],y2,[[n(x2)+' + y = '+n(s),n(x2)+' + y = '+n(s)]],['y = '+n(y2)+'. Solution ('+n(x2)+', '+n(y2)+').','y = '+n(y2)+'. Solución ('+n(x2)+', '+n(y2)+').'])]};
  }
  var m=r.nz(-3,3), b=r.int(-5,5), same=r.int(0,1)===1, c=r.int(2,3);
  var b3 = same ? b : b+r.nz(-4,4);
  var e2 = 'y − '+SB.coef(m,'x')+' = '+n(b3);
  return { q:{en:'How many solutions? '+M(ln(m,b))+' and '+M(e2.replace('− −','+ ').replace('y − ','y − '))+'.',es:'¿Cuántas soluciones? '+M(ln(m,b))+' y '+M(e2.replace('− −','+ '))+'.'}, steps:[
    SB.pick(r,['Solve the second equation for y.','Despeja y en la segunda ecuación.'],M(ln(m,b3)),[M(ln(-m,b3)),M(ln(m,-b3)),M(ln(-m,-b3))],[['Add '+SB.coef(m,'x')+' to both sides.','Suma '+SB.coef(m,'x')+' en ambos lados.']],[M(ln(m,b3)),M(ln(m,b3))]),
    SB.fixed(['Compare slopes and y-intercepts. The lines are','Compara las pendientes y las intersecciones con y. Las rectas son'],[['crossing (different slopes)','secantes (pendientes distintas)'],['parallel (same slope, different b)','paralelas (misma pendiente, distinta b)'],['the same line (same slope, same b)','la misma recta (misma pendiente, misma b)']],same?2:1,[['Both slopes are '+n(m)+'. Now look at b.','Las dos pendientes son '+n(m)+'. Ahora mira la b.']],[same?'Same m and same b: the same line.':'Same m, different b: parallel.',same?'Misma m y misma b: la misma recta.':'Misma m, distinta b: paralelas.']),
    SB.fixed(['So the system has','Entonces el sistema tiene'],[['one solution','una solución'],['no solution','ninguna solución'],['infinitely many solutions','infinitas soluciones']],same?2:1,[['Parallel lines never meet. The same line meets itself everywhere.','Las paralelas nunca se juntan. La misma recta se toca en todos sus puntos.']],[same?'Infinitely many solutions.':'No solution: parallel lines never cross.',same?'Infinitas soluciones.':'Ninguna solución: las paralelas nunca se cruzan.'])]};
}
SB.page({ tm:7, day:9, img:'cumbre-standing', trail:{en:'Trail Junction',es:'Cruce del Sendero'},
  topic:{en:'Systems of linear equations',es:'Sistemas de ecuaciones lineales'},
  strategy:{ name:{en:'Table it',es:'Haz una tabla'}, steps:[
    {en:'Make a table for each equation with the same x-values.',es:'Haz una tabla para cada ecuación con los mismos valores de x.'},
    {en:'The solution is the x where the <b>y-values match</b>.',es:'La solución es la x donde <b>las y coinciden</b>.'},
    {en:'On a graph, that is where the lines <b>cross</b>.',es:'En una gráfica, es donde las rectas <b>se cruzan</b>.'},
    {en:'Algebra: set the two "y =" sides equal (substitution) or add to cancel a variable (elimination).',es:'Álgebra: iguala los dos lados "y =" (sustitución) o suma para cancelar una variable (eliminación).'},
    {en:'Answer with an ordered pair (x, y). Parallel → none. Same line → infinitely many.',es:'Contesta con un par ordenado (x, y). Paralelas → ninguna. Misma recta → infinitas.'}]},
  watch:[{en:'Stopping at x. Find y too.',es:'Detenerte en x. Halla también y.'},{en:'Parallel lines are NOT infinitely many just because they go on forever.',es:'Las paralelas NO tienen infinitas soluciones solo porque siguen para siempre.'}],
  model: model, gen: gen });
})();
