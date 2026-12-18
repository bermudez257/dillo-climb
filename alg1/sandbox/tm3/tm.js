/* Day 4 Trail marker · Slope Pass · functions, slope and rate of change. (c) Dillo Climb */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var P=[[-3,-1],[3,3]];
  el.innerHTML='<div class="model"><div class="vis" id="gv"></div><div class="ctl"><div class="muted">'+T({en:'Click the grid to move point A, then point B. The slope triangle follows.',es:'Haz clic en la cuadrícula para mover el punto A y luego el punto B. El triángulo de la pendiente los sigue.'})+'</div><div id="ro" class="readout"></div><button class="btn sm" id="rs">'+T({en:'Reset',es:'Reiniciar'})+'</button></div></div>';
  var nextIdx=0;
  function draw(){
    var A=P[0], B=P[1], dy=B[1]-A[1], dx=B[0]-A[0];
    var o={xr:[-6,6],yr:[-6,6],w:400,h:400,label:'slope',pts:[[A[0],A[1],'#f28a2e'],[B[0],B[1],'#2f4fa2']],labels:[[A[0]-0.5,A[1]+0.6,'A','#c2410c'],[B[0]+0.5,B[1]+0.6,'B','#2f4fa2']]};
    if (dx!==0){ var m=dy/dx; o.curves=[{f:function(x){return A[1]+m*(x-A[0]);},color:'#9aa6c8',width:2.5}]; } else o.vlines=[{x:A[0],color:'#9aa6c8'}];
    o.segs=[[A[0],A[1],B[0],A[1],'#f28a2e',true],[B[0],A[1],B[0],B[1],'#c2410c',true]];
    if (dx) o.labels.push([(A[0]+B[0])/2,A[1]+(dy>=0?-0.6:0.6),T({en:'run ',es:'avance '})+n(dx),'#c2410c',15]);
    if (dy) o.labels.push([B[0]+(dx>=0?0.4:-0.4),(A[1]+B[1])/2,T({en:'rise ',es:'sube '})+n(dy),'#c2410c',15,dx>=0?'start':'end']);
    var g=SB.grid(o); el.querySelector('#gv').innerHTML=g.html;
    var svg=el.querySelector('#gv svg'); svg.style.cursor='crosshair';
    svg.onclick=function(e){ var p=g.at(e,svg); if(Math.abs(p[0])>6||Math.abs(p[1])>6) return; P[nextIdx]=p; nextIdx=1-nextIdx; draw(); };
    var word = dx===0 ? T({en:'undefined (vertical line)',es:'indefinida (recta vertical)'}) : (dy===0 ? T({en:'0 (horizontal line)',es:'0 (recta horizontal)'}) : (dy/dx>0 ? T({en:'positive: up as you go right',es:'positiva: sube hacia la derecha'}) : T({en:'negative: down as you go right',es:'negativa: baja hacia la derecha'})));
    el.querySelector('#ro').innerHTML='<table class="t"><tr><th></th><th>x</th><th>y</th></tr><tr><td>A</td><td>'+n(A[0])+'</td><td>'+n(A[1])+'</td></tr><tr><td>B</td><td>'+n(B[0])+'</td><td>'+n(B[1])+'</td></tr><tr><td>'+T({en:'change',es:'cambio'})+'</td><td>'+n(dx)+'</td><td>'+n(dy)+'</td></tr></table>'+
      M('m = [['+T({en:'change in y',es:'cambio en y'})+'~'+T({en:'change in x',es:'cambio en x'})+']] = [['+n(B[1])+' − '+pn(A[1])+'~'+n(B[0])+' − '+pn(A[0])+']] = ')+(dx===0?'—':'<b class="big">'+M(F(dy,dx))+'</b>')+'<br>'+word;
  }
  el.querySelector('#rs').onclick=function(){ P=[[-3,-1],[3,3]]; nextIdx=0; draw(); };
  draw();
}
function gen(r){
  var k=r.int(0,3);
  if (k<=1){ var x1=r.int(-6,5), y1=r.int(-6,6), dx=r.nz(-6,6), dy=r.int(-8,8); var x2=x1+dx, y2=y1+dy;
    var useTable = k===1;
    var q = useTable ? {en:'Find the slope of the line through the points in the table.',es:'Halla la pendiente de la recta que pasa por los puntos de la tabla.'} : {en:'Find the slope of the line through ('+n(x1)+', '+n(y1)+') and ('+n(x2)+', '+n(y2)+').',es:'Halla la pendiente de la recta que pasa por ('+n(x1)+', '+n(y1)+') y ('+n(x2)+', '+n(y2)+').'};
    var vis = useTable ? '<table class="t"><tr><th>x</th><th>y</th></tr><tr><td>'+n(x1)+'</td><td>'+n(y1)+'</td></tr><tr><td>'+n(x2)+'</td><td>'+n(y2)+'</td></tr></table>' : null;
    return { q:q, visual:vis, steps:[
      SB.num(['Change in y: '+n(y2)+' − '+pn(y1)+' =','Cambio en y: '+n(y2)+' − '+pn(y1)+' ='],dy,[['Subtracting a negative is adding.','Restar un negativo es sumar.']],[n(y2)+' − '+pn(y1)+' = '+n(dy)+'.',n(y2)+' − '+pn(y1)+' = '+n(dy)+'.']),
      SB.num(['Change in x, same order: '+n(x2)+' − '+pn(x1)+' =','Cambio en x, en el mismo orden: '+n(x2)+' − '+pn(x1)+' ='],dx,[['Start with the second point, just like you did for y.','Empieza con el segundo punto, igual que con y.']],[n(x2)+' − '+pn(x1)+' = '+n(dx)+'.',n(x2)+' − '+pn(x1)+' = '+n(dx)+'.']),
      SB.num(['Slope = change in y over change in x =','Pendiente = cambio en y sobre cambio en x ='],dy/dx,[['y on top, like the roof: '+M('[['+n(dy)+'~'+n(dx)+']]'),'La y arriba, como el techo: '+M('[['+n(dy)+'~'+n(dx)+']]')],['You can type it as a fraction, like 3/4.','Puedes escribirla como fracción, por ejemplo 3/4.']],['m = '+M('[['+n(dy)+'~'+n(dx)+']] = '+F(dy,dx)),'m = '+M('[['+n(dy)+'~'+n(dx)+']] = '+F(dy,dx))],{show:F(dy,dx)})]};
  }
  if (k===2){ var fee=r.pick([15,20,25,30,40,50]), rate=r.pick([8,10,12,15,18,20,25]), h=r.int(2,6);
    var job=r.pick([['A plumber charges','Un plomero cobra'],['A bike rental shop charges','Una tienda de renta de bicicletas cobra'],['A dog walker charges','Un paseador de perros cobra']]);
    return { q:{en:job[0]+' a $'+fee+' fee plus $'+rate+' per hour. The cost is C(h) = '+rate+'h + '+fee+'.',es:job[1]+' $'+fee+' fijos más $'+rate+' por hora. El costo es C(h) = '+rate+'h + '+fee+'.'}, steps:[
      SB.pick(r,['What is the rate of change?','¿Cuál es la razón de cambio?'],['$'+rate+' per hour','$'+rate+' por hora'],[['$'+fee+' per hour','$'+fee+' por hora'],['$'+(fee+rate)+' per hour','$'+(fee+rate)+' por hora'],['$'+fee+' total','$'+fee+' en total']],
        [['The rate is the amount that is added EACH hour. The fee is paid once.','La razón es la cantidad que se suma CADA hora. La cuota se paga una vez.']],['$'+rate+' is added every hour, so the rate is $'+rate+' per hour. The $'+fee+' fee is the starting value.','Cada hora se suman $'+rate+', así que la razón es $'+rate+' por hora. La cuota de $'+fee+' es el valor inicial.']),
      SB.num(['Evaluate C('+h+'): '+rate+' · '+h+' + '+fee+' =','Evalúa C('+h+'): '+rate+' · '+h+' + '+fee+' ='],rate*h+fee,[['C('+h+') means put '+h+' in for h. Multiply first, then add.','C('+h+') significa poner '+h+' en lugar de h. Primero multiplica y luego suma.']],[rate+' · '+h+' = '+(rate*h)+', plus '+fee+' is '+(rate*h+fee)+'. It costs $'+(rate*h+fee)+' for '+h+' hours.',rate+' · '+h+' = '+(rate*h)+', más '+fee+' da '+(rate*h+fee)+'. Cuesta $'+(rate*h+fee)+' por '+h+' horas.'])]};
  }
  var xs=r.shuffle([-3,-1,0,2,4,5]).slice(0,4), isF=r.int(0,1)===1;
  var pts=xs.map(function(x){ return [x,r.int(-5,6)]; });
  if (!isF){ pts[3]=[pts[0][0], pts[0][1]+r.nz(1,3)]; }
  else { pts[3]=[pts[3][0], pts[1][1]]; }
  var set='{'+pts.map(function(p){return '('+n(p[0])+', '+n(p[1])+')';}).join(', ')+'}';
  return { q:{en:'Is this relation a function? '+set,es:'¿Esta relación es una función? '+set}, steps:[
    SB.fixed(['Look at the x-values. Does any x-value repeat with a different y?','Mira los valores de x. ¿Se repite algún valor de x con una y diferente?'],[['Yes','Sí'],['No','No']],isF?1:0,[['Read only the first number of each pair.','Lee solo el primer número de cada par.']],
      isF?['Every x is different. (A repeated y is fine.)','Todas las x son diferentes. (Una y repetida está bien.)']:['x = '+n(pts[0][0])+' goes to two different y-values.','x = '+n(pts[0][0])+' tiene dos valores de y diferentes.']),
    SB.fixed(['So, is it a function?','Entonces, ¿es una función?'],[['Yes, it is a function','Sí, es una función'],['No, it is not a function','No, no es una función']],isF?0:1,[['A function gives each input exactly one output.','Una función le da a cada entrada exactamente una salida.']],
      isF?['Each input has one output, so it is a function.','Cada entrada tiene una salida, así que es una función.']:['One input has two outputs, so it is not a function.','Una entrada tiene dos salidas, así que no es una función.'])]};
}
SB.page({ tm:3, day:4, img:'cumbre-climbing', trail:{en:'Slope Pass',es:'Paso de la Pendiente'},
  topic:{en:'Functions, slope and rate of change',es:'Funciones, pendiente y razón de cambio'},
  strategy:{ name:{en:'Change table',es:'Tabla de cambios'}, steps:[
    {en:'Slope = [[change in y~change in x]]. y on top, like the roof.',es:'Pendiente = [[cambio en y~cambio en x]]. La y arriba, como el techo.'},
    {en:'Subtract in the <b>same order</b> on top and bottom.',es:'Resta en el <b>mismo orden</b> arriba y abajo.'},
    {en:'Predict first: up to the right = positive, down = negative.',es:'Predice primero: sube a la derecha = positiva, baja = negativa.'},
    {en:'Rate of change has units: dollars <b>per</b> hour. A one-time fee is the starting value.',es:'La razón de cambio tiene unidades: dólares <b>por</b> hora. Una cuota de una vez es el valor inicial.'},
    {en:'Function: each x has exactly <b>one</b> y.',es:'Función: cada x tiene exactamente <b>una</b> y.'}]},
  watch:[{en:'[[x~y]] is run over rise. Flip it.',es:'[[x~y]] es avance sobre subida. Inviértelo.'},{en:'Repeated y-values do not break a function. Only a repeated x with a different y does.',es:'Las y repetidas no impiden que sea función. Solo una x repetida con otra y.'}],
  model: model, gen: gen });
})();
