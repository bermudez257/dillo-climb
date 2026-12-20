/* Grade 6 · Day 9 Trail marker · Quadrant Crest · Relationships and the coordinate plane. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var P=[2.5,3];
  el.innerHTML='<div class="model"><div class="vis" id="gv"></div><div class="ctl"><div class="muted">'+T({en:'Click the grid to move the point (snaps to halves).',es:'Haz clic en la cuadrícula para mover el punto (se ajusta a medios).'})+'</div><div id="ro" class="readout"></div></div></div>';
  function draw(){ var g=SB.grid({xr:[-6,6],yr:[-6,6],w:380,h:380,pts:[[P[0],P[1],'#f28a2e']],segs:[[0,0,P[0],0,'#2f4fa2',true],[P[0],0,P[0],P[1],'#c2410c',true]],labels:[[-3,4.5,'II','#9aa6c8',22],[3,4.5,'I','#9aa6c8',22],[-3,-4.5,'III','#9aa6c8',22],[3,-4.5,'IV','#9aa6c8',22]]});
    el.querySelector('#gv').innerHTML=g.html; var svg=el.querySelector('#gv svg'); svg.style.cursor='crosshair';
    svg.onclick=function(e){ var p=g.at(e,svg,false); P=[Math.round(p[0]*2)/2,Math.round(p[1]*2)/2]; draw(); };
    var q=P[0]>0&&P[1]>0?'I':P[0]<0&&P[1]>0?'II':P[0]<0&&P[1]<0?'III':P[0]>0&&P[1]<0?'IV':T({en:'on an axis',es:'sobre un eje'});
    el.querySelector('#ro').innerHTML='<b class="big">('+n(P[0])+', '+n(P[1])+')</b><br>x: '+(P[0]>=0?T({en:'right ',es:'derecha '}):T({en:'left ',es:'izquierda '}))+n(Math.abs(P[0]))+'<br>y: '+(P[1]>=0?T({en:'up ',es:'arriba '}):T({en:'down ',es:'abajo '}))+n(Math.abs(P[1]))+'<br>'+T({en:'Quadrant ',es:'Cuadrante '})+q; }
  draw();
}
function gen(r){
  if (r.int(0,1)===0){ var x=r.nz(-6,6)+r.pick([0,0.5]), y=r.nz(-6,6)+r.pick([0,0.5]); if(x===0) x=1.5; if(y===0) y=-2;
    var q=x>0&&y>0?0:x<0&&y>0?1:x<0&&y<0?2:3;
    return {q:{en:'In which quadrant is ('+n(x)+', '+n(y)+')?',es:'¿En qué cuadrante está ('+n(x)+', '+n(y)+')?'}, steps:[
      SB.fixed(['x is','x es'],[['positive (right)','positiva (derecha)'],['negative (left)','negativa (izquierda)']],x>0?0:1,[['The first number tells left or right.','El primer número dice izquierda o derecha.']],[x>0?'Right of the origin.':'Left of the origin.',x>0?'A la derecha del origen.':'A la izquierda del origen.']),
      SB.fixed(['y is','y es'],[['positive (up)','positiva (arriba)'],['negative (down)','negativa (abajo)']],y>0?0:1,[['The second number tells up or down.','El segundo número dice arriba o abajo.']],[y>0?'Above.':'Below.',y>0?'Arriba.':'Abajo.']),
      SB.fixed(['Quadrant:','Cuadrante:'],['I','II','III','IV'],q,[['I (+, +), II (−, +), III (−, −), IV (+, −)','I (+, +), II (−, +), III (−, −), IV (+, −)']],['Quadrant '+['I','II','III','IV'][q],'Cuadrante '+['I','II','III','IV'][q]])]};
  }
  var m=r.int(2,9), add=r.int(0,1)===1, b=r.int(1,9), xs=[1,2,3,4], f=function(x){return add?x+b:m*x;};
  return {q:{en:'Find the rule for the table, then find y when x = 10.',es:'Halla la regla de la tabla y luego halla y cuando x = 10.'}, visual:SB.table(['x','y'],xs.map(function(x){return [x,f(x)];})), steps:[
    SB.pick(r,['The rule is','La regla es'],add?'y = x + '+b:'y = '+m+'x',add?['y = '+(1+b)+'x','y = x + '+(b+1)]:['y = x + '+(m-1),'y = x + '+m],[['Check the rule on EVERY row, not just the first.','Comprueba la regla en CADA fila, no solo en la primera.']],[add?'Each y is '+b+' more than x.':'Each y is '+m+' times x.',add?'Cada y es '+b+' más que x.':'Cada y es '+m+' veces x.']),
    SB.num(['When x = 10, y =','Cuando x = 10, y ='],f(10),[['Use the rule.','Usa la regla.']],['y = '+f(10),'y = '+f(10)])]};
}

var CFG={"tm": 7, "day": 9, "gk": "g6-", "grade": {"en": "Grade 6", "es": "Grado 6"}, "img": "cumbre-planting-flag", "trail": {"en": "Quadrant Crest", "es": "Cresta del cuadrante"}, "topic": {"en": "Relationships and the coordinate plane", "es": "Relaciones y el plano de coordenadas"}, "strategy": {"name": {"en": "Quadrant sign table", "es": "Tabla de signos por cuadrante"}, "steps": [{"en": "(x, y): x goes left or right first, then y goes up or down.", "es": "(x, y): primero x va a la izquierda o derecha y luego y va arriba o abajo."}, {"en": "Quadrant I (+, +), II (−, +), III (−, −), IV (+, −).", "es": "Cuadrante I (+, +), II (−, +), III (−, −), IV (+, −)."}, {"en": "2.5 is halfway between 2 and 3.", "es": "2.5 está a la mitad entre 2 y 3."}, {"en": "Independent quantity = input (x). Dependent = output (y).", "es": "Cantidad independiente = entrada (x). Dependiente = salida (y)."}, {"en": "Check the rule on <b>every</b> row of the table.", "es": "Comprueba la regla en <b>cada</b> fila de la tabla."}]}, "watch": [{"en": "(3, −2) is 3 right, 2 down. Do not switch x and y.", "es": "(3, −2) es 3 a la derecha, 2 abajo. No cambies x y y."}, {"en": "A rule that fits only the first row is not the rule.", "es": "Una regla que solo sirve para la primera fila no es la regla."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
