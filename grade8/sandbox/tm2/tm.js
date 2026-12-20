/* Grade 8 · Day 3 Trail marker · Slope Switchback · Slope and rate of change. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var P=[[-2,-1],[3,3]], nx=0;
  el.innerHTML='<div class="model"><div class="vis" id="gv"></div><div class="ctl"><div class="muted">'+T({en:'Click the grid to move point A, then point B.',es:'Haz clic en la cuadrícula para mover el punto A y luego el punto B.'})+'</div><div id="ro" class="readout"></div></div></div>';
  function draw(){ var A=P[0],B=P[1],dx=B[0]-A[0],dy=B[1]-A[1];
    var o={xr:[-6,6],yr:[-6,6],w:400,h:400,pts:[[A[0],A[1],'#f28a2e'],[B[0],B[1],'#2f4fa2']],labels:[[A[0]-0.5,A[1]+0.6,'A','#c2410c'],[B[0]+0.5,B[1]+0.6,'B','#2f4fa2']],segs:[[A[0],A[1],B[0],A[1],'#f28a2e',true],[B[0],A[1],B[0],B[1],'#c2410c',true]]};
    if (dx!==0){ var m=dy/dx; o.curves=[{f:function(x){return A[1]+m*(x-A[0]);},color:'#9aa6c8',width:2.5}]; }
    var g=SB.grid(o); el.querySelector('#gv').innerHTML=g.html; var svg=el.querySelector('#gv svg'); svg.style.cursor='crosshair';
    svg.onclick=function(e){ var p=g.at(e,svg); if(Math.abs(p[0])>6||Math.abs(p[1])>6) return; P[nx]=p; nx=1-nx; draw(); };
    el.querySelector('#ro').innerHTML=T({en:'run',es:'avance'})+' = '+n(dx)+'<br>'+T({en:'rise',es:'subida'})+' = '+n(dy)+'<br>'+M('m = [['+T({en:'rise',es:'subida'})+'~'+T({en:'run',es:'avance'})+']] = ')+(dx===0?'—':'<b class="big">'+M(F(dy,dx))+'</b>')+(A[0]*B[1]===A[1]*B[0]&&dx!==0?'<br>'+T({en:'The line goes through (0, 0): proportional.',es:'La recta pasa por (0, 0): proporcional.'}):'');
  }
  draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k<2){ var x1=r.int(-5,4), y1=r.int(-6,6), dx=r.pick([1,2,3,4,5]), m=r.pick([-3,-2,-1,1,2,3,0.5,-0.5]), dy=m*dx; if(dy!==Math.round(dy)){ dx=2; dy=m*2; } var x2=x1+dx, y2=y1+dy;
    var tbl=k===1, q=tbl?{en:'Find the slope from the table.',es:'Halla la pendiente con la tabla.'}:{en:'Find the slope of the line through ('+n(x1)+', '+n(y1)+') and ('+n(x2)+', '+n(y2)+').',es:'Halla la pendiente de la recta que pasa por ('+n(x1)+', '+n(y1)+') y ('+n(x2)+', '+n(y2)+').'};
    return {q:q, visual: tbl?SB.table(['x','y'],[[n(x1),n(y1)],[n(x2),n(y2)],[n(x2+dx),n(y2+dy)]]):null, steps:[
      SB.num(['Change in y = '+n(y2)+' − '+pn(y1)+' =','Cambio en y = '+n(y2)+' − '+pn(y1)+' ='],dy,[['Subtracting a negative is adding.','Restar un negativo es sumar.']],['Change in y = '+n(dy),'Cambio en y = '+n(dy)]),
      SB.num(['Change in x = '+n(x2)+' − '+pn(x1)+' =','Cambio en x = '+n(x2)+' − '+pn(x1)+' ='],dx,[['Same order as the y-values.','En el mismo orden que las y.']],['Change in x = '+n(dx),'Cambio en x = '+n(dx)]),
      SB.num(['Slope =','Pendiente ='],dy/dx,[['y on top: [['+n(dy)+'~'+n(dx)+']]','La y arriba: [['+n(dy)+'~'+n(dx)+']]']],['m = [['+n(dy)+'~'+n(dx)+']] = '+F(dy,dx),'m = [['+n(dy)+'~'+n(dx)+']] = '+F(dy,dx)],{show:F(dy,dx)})]};
  }
  var x=r.pick([2,4,5,8]), u=r.pick([1.5,2,2.5,3,4,6]), y=x*u, item=r.pick([['miles','millas','hours','horas'],['dollars','dólares','pounds','libras'],['pages','páginas','minutes','minutos']]);
  return {q:{en:'A proportional graph goes through (0, 0) and ('+x+', '+n(y)+'). x is '+item[2]+' and y is '+item[0]+'.',es:'Una gráfica proporcional pasa por (0, 0) y ('+x+', '+n(y)+'). x son '+item[3]+' y y son '+item[1]+'.'}, steps:[
    SB.num(['Unit rate = '+n(y)+' ÷ '+x+' =','Tasa unitaria = '+n(y)+' ÷ '+x+' ='],u,[['Unit rate means y for 1 x: divide y by x.','Tasa unitaria es y por cada 1 de x: divide y entre x.']],[n(y)+' ÷ '+x+' = '+n(u)+' '+item[0]+' per '+item[2].replace(/s$/,''),n(y)+' ÷ '+x+' = '+n(u)+' '+item[1]+' por cada '+item[3]]),
    SB.pick(r,['The slope of the line is','La pendiente de la recta es'],n(u),[n(x),n(y),n(u+1)],[['For a proportional line, slope = unit rate.','En una recta proporcional, pendiente = tasa unitaria.']],['Slope = unit rate = '+n(u)+'.','Pendiente = tasa unitaria = '+n(u)+'.'])]};
}

var CFG={"tm": 2, "day": 3, "gk": "g8-", "grade": {"en": "Grade 8", "es": "Grado 8"}, "img": "cumbre-climbing", "trail": {"en": "Slope Switchback", "es": "Zigzag de la pendiente"}, "topic": {"en": "Slope and rate of change", "es": "Pendiente y razón de cambio"}, "strategy": {"name": {"en": "Rise over run", "es": "Subida sobre avance"}, "steps": [{"en": "Slope = [[change in y~change in x]] = [[rise~run]].", "es": "Pendiente = [[cambio en y~cambio en x]] = [[subida~avance]]."}, {"en": "Two points: subtract in the <b>same order</b>, top and bottom.", "es": "Dos puntos: resta en el <b>mismo orden</b>, arriba y abajo."}, {"en": "Graph: count the run to the right, then the rise. Down is negative.", "es": "Gráfica: cuenta el avance a la derecha y luego la subida. Bajar es negativo."}, {"en": "Table: change in y ÷ change in x between any two rows.", "es": "Tabla: cambio en y ÷ cambio en x entre dos filas cualesquiera."}, {"en": "A proportional line goes through (0, 0). Its unit rate [[y~x]] is the slope.", "es": "Una recta proporcional pasa por (0, 0). Su tasa unitaria [[y~x]] es la pendiente."}]}, "watch": [{"en": "[[run~rise]] is upside down. y goes on top.", "es": "[[avance~subida]] está al revés. La y va arriba."}, {"en": "Mixed order: (y₂ − y₁) on top needs (x₂ − x₁) on the bottom.", "es": "Orden mezclado: si arriba es (y₂ − y₁), abajo va (x₂ − x₁)."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
