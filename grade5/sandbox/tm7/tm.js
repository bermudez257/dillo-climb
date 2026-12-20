/* Grade 5 · Day 9 Trail marker · Pattern Point · Number patterns and the coordinate plane. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var P=[3,5];
  el.innerHTML='<div class="model"><div class="vis" id="gv"></div><div class="ctl"><div class="muted">'+T({en:'Click the grid to move the point.',es:'Haz clic en la cuadrícula para mover el punto.'})+'</div><div id="ro" class="readout"></div></div></div>';
  function draw(){ var g=SB.grid({xr:[-0.8,10.6],yr:[-0.8,10.6],w:380,h:380,xlab:1,ylab:1,pts:[[P[0],P[1],'#f28a2e']],segs:[[0,0,P[0],0,'#2f4fa2',true],[P[0],0,P[0],P[1],'#c2410c',true]],labels:[[-0.4,-0.6,'0','#555',13]]});
    el.querySelector('#gv').innerHTML=g.html; var svg=el.querySelector('#gv svg'); svg.style.cursor='crosshair';
    svg.onclick=function(e){ var p=g.at(e,svg,false); P=[Math.max(0,Math.min(10,Math.round(p[0]))),Math.max(0,Math.min(10,Math.round(p[1])))]; draw(); };
    el.querySelector('#ro').innerHTML='<b class="big">('+P[0]+', '+P[1]+')</b><br>'+T({en:'Start at the origin (0, 0).',es:'Empieza en el origen (0, 0).'})+'<br>x: '+T({en:'right ',es:'derecha '})+P[0]+'<br>y: '+T({en:'up ',es:'arriba '})+P[1]; }
  draw();
}
function gen(r){
  if (r.int(0,1)===0){ var x=r.int(1,9), y=r.int(1,9); if(x===y) y=x===9?2:x+1;
    return {q:{en:'What ordered pair names the point?',es:'¿Qué par ordenado nombra el punto?'}, visual:SB.grid({xr:[-0.8,10.6],yr:[-0.8,10.6],w:300,h:300,xlab:1,ylab:1,pts:[[x,y,'#f28a2e']]}).html, steps:[
      SB.num(['x-coordinate (how far right) =','Coordenada x (cuánto a la derecha) ='],x,[['Start at the origin. Go right first.','Empieza en el origen. Primero ve a la derecha.']],['x = '+x,'x = '+x]),
      SB.num(['y-coordinate (how far up) =','Coordenada y (cuánto hacia arriba) ='],y,[['Then go up.','Luego sube.']],['('+x+', '+y+'), not ('+y+', '+x+')','('+x+', '+y+'), no ('+y+', '+x+')'])]};
  }
  var m=r.int(2,9), add=r.int(0,1)===1, b=r.int(2,9), xs=[1,2,3,4], f=function(x){return add?x+b:m*x;};
  return {q:{en:'Find the rule for the table, then find y when x = 10.',es:'Halla la regla de la tabla y luego halla y cuando x = 10.'}, visual:SB.table(['x','y'],xs.map(function(x){return [x,f(x)];})), steps:[
    SB.fixed(['The pattern is','El patrón es'],[['additive','aditivo'],['multiplicative','multiplicativo']],add?0:1,[['Does y go up by the same amount (add) or is y always the same number times x?','¿y aumenta lo mismo cada vez (suma) o y siempre es x por el mismo número?']],[add?'Each y is '+b+' more than x.':'Each y is '+m+' times x.',add?'Cada y es '+b+' más que x.':'Cada y es '+m+' veces x.']),
    SB.pick(r,['The rule is','La regla es'],add?'y = x + '+b:'y = '+m+'x',add?['y = '+(1+b)+'x','y = x + '+(b+1)]:['y = x + '+(m-1),'y = x + '+m],[['Check the rule on EVERY row, not just the first.','Comprueba la regla en CADA fila, no solo en la primera.']],[add?'y = x + '+b+' works on every row.':'y = '+m+'x works on every row.',add?'y = x + '+b+' funciona en cada fila.':'y = '+m+'x funciona en cada fila.']),
    SB.num(['When x = 10, y =','Cuando x = 10, y ='],f(10),[['Use the rule.','Usa la regla.']],['y = '+f(10),'y = '+f(10)])]};
}

var CFG={"tm": 7, "day": 9, "gk": "g5-", "grade": {"en": "Grade 5", "es": "Grado 5"}, "img": "cumbre-planting-flag", "trail": {"en": "Pattern Point", "es": "Mirador de patrones"}, "topic": {"en": "Number patterns and the coordinate plane", "es": "Patrones numéricos y el plano de coordenadas"}, "strategy": {"name": {"en": "Rule table", "es": "Tabla de la regla"}, "steps": [{"en": "Use the rule on every x in the table.", "es": "Usa la regla con cada x de la tabla."}, {"en": "Adds the same number each time → additive (y = x + 3).", "es": "Suma el mismo número cada vez → aditivo (y = x + 3)."}, {"en": "Multiplies by the same number → multiplicative (y = 3x).", "es": "Multiplica por el mismo número → multiplicativo (y = 3x)."}, {"en": "Check the rule on every row, not just the first one.", "es": "Comprueba la regla en cada fila, no solo en la primera."}, {"en": "Plot (x, y): start at the origin, go right x, then up y.", "es": "Ubica (x, y): empieza en el origen, ve a la derecha x y luego sube y."}]}, "watch": [{"en": "(2, 4) is right 2, up 4. Not right 4.", "es": "(2, 4) es derecha 2, arriba 4. No derecha 4."}, {"en": "y = 4x means 4 times x, not add 4.", "es": "y = 4x significa 4 por x, no sumar 4."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
