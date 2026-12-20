/* Grade 8 · Day 5 Trail marker · Function Falls · Functions and systems of equations from graphs. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var pts=[[1,2],[2,4],[3,1]];
  el.innerHTML='<div class="model"><div class="vis" id="gv"></div><div class="ctl"><div class="muted">'+T({en:'Click the grid to add a point. Click a point to remove it.',es:'Haz clic en la cuadrícula para agregar un punto. Haz clic en un punto para quitarlo.'})+'</div><div id="ro" class="readout"></div></div></div>';
  function draw(){ var xs={}, bad=null; pts.forEach(function(p){ if(xs[p[0]]!=null && xs[p[0]]!==p[1]) bad=p[0]; xs[p[0]]=p[1]; });
    var o={xr:[-1,6],yr:[-1,6],w:360,h:360,pts:pts.map(function(p){return [p[0],p[1],bad===p[0]?'#c2410c':'#2f4fa2'];})};
    if (bad!=null) o.vlines=[{x:bad,color:'#c2410c',dash:true}];
    var g=SB.grid(o); el.querySelector('#gv').innerHTML=g.html; var svg=el.querySelector('#gv svg'); svg.style.cursor='crosshair';
    svg.onclick=function(e){ var p=g.at(e,svg); var i=pts.findIndex(function(q){return q[0]===p[0]&&q[1]===p[1];}); if(i>=0) pts.splice(i,1); else if(p[0]>=0&&p[1]>=0&&p[0]<=6&&p[1]<=6) pts.push(p); draw(); };
    el.querySelector('#ro').innerHTML='{'+pts.map(function(p){return '('+p[0]+', '+p[1]+')';}).join(', ')+'}<br>'+(bad==null?'<b class="big">'+T({en:'Function',es:'Función'})+'</b><br>'+T({en:'No x has two different y-values.',es:'Ninguna x tiene dos valores de y diferentes.'}):'<b class="big">'+T({en:'Not a function',es:'No es función'})+'</b><br>x = '+bad+T({en:' has two outputs. A vertical line hits two points.',es:' tiene dos salidas. Una recta vertical toca dos puntos.'}));
  }
  draw();
}
function gen(r){
  if (r.int(0,1)===0){
    var xs=r.shuffle([-3,-1,0,2,4,5]).slice(0,4), isF=r.int(0,1)===1, pts=xs.map(function(x){return [x,r.int(-5,6)];});
    if(!isF) pts[3]=[pts[0][0],pts[0][1]+r.nz(1,3)]; else pts[3]=[pts[3][0],pts[1][1]];
    var set='{'+pts.map(function(p){return '('+n(p[0])+', '+n(p[1])+')';}).join(', ')+'}';
    return {q:{en:'Is this relation a function? '+set,es:'¿Esta relación es una función? '+set}, steps:[
      SB.fixed(['Does any x-value repeat with a different y?','¿Se repite alguna x con una y diferente?'],[['Yes','Sí'],['No','No']],isF?1:0,[['Read only the first number of each pair.','Lee solo el primer número de cada par.']],isF?['Every x is different. A repeated y is fine.','Todas las x son diferentes. Una y repetida está bien.']:['x = '+n(pts[0][0])+' has two different y-values.','x = '+n(pts[0][0])+' tiene dos valores de y diferentes.']),
      SB.fixed(['So, is it a function?','Entonces, ¿es una función?'],[['Yes, a function','Sí, es función'],['No, not a function','No, no es función']],isF?0:1,[['Each input needs exactly one output.','Cada entrada necesita exactamente una salida.']],isF?['Each input has one output.','Cada entrada tiene una salida.']:['One input has two outputs.','Una entrada tiene dos salidas.'])]};
  }
  var X=r.int(-2,4), Y=r.int(-3,5), m1=r.pick([1,2,3,-1]), m2=r.pick([-2,-1,0.5,-3]); if(m1===m2) m2=-m1-1; var b1=Y-m1*X, b2=Y-m2*X;
  var eq=function(m,b){ return 'y = '+(m===0?'':SB.coef(m,'x'))+(b?SB.term(b,'',m===0):''); };
  return {q:{en:'The lines '+eq(m1,b1)+' and '+eq(m2,b2)+' are graphed. Find the solution of the system.',es:'Se grafican las rectas '+eq(m1,b1)+' y '+eq(m2,b2)+'. Halla la solución del sistema.'},
    visual:'<div style="max-width:330px">'+SB.grid({xr:[-6,6],yr:[-6,8],w:330,h:360,curves:[{f:function(x){return m1*x+b1;}},{f:function(x){return m2*x+b2;},color:'#f28a2e'}]}).html+'</div>', steps:[
    SB.num(['x-value of the crossing point =','Valor de x del punto de cruce ='],X,[['Find where the lines cross. Read across (x) first.','Busca dónde se cruzan. Lee primero horizontal (x).']],['x = '+n(X),'x = '+n(X)]),
    SB.num(['y-value of the crossing point =','Valor de y del punto de cruce ='],Y,[['Then read up or down (y).','Luego lee hacia arriba o abajo (y).']],['('+n(X)+', '+n(Y)+'). Check: '+n(m1)+'('+n(X)+') + '+pn(b1)+' = '+n(Y)+' ✓','('+n(X)+', '+n(Y)+'). Comprueba: '+n(m1)+'('+n(X)+') + '+pn(b1)+' = '+n(Y)+' ✓'])]};
}

var CFG={"tm": 4, "day": 5, "gk": "g8-", "grade": {"en": "Grade 8", "es": "Grado 8"}, "img": "cumbre-thinking", "trail": {"en": "Function Falls", "es": "Cascada de las funciones"}, "topic": {"en": "Functions and systems of equations from graphs", "es": "Funciones y sistemas de ecuaciones a partir de gráficas"}, "strategy": {"name": {"en": "Function or not", "es": "¿Función o no?"}, "steps": [{"en": "Circle every repeated <b>x</b>-value (input).", "es": "Encierra cada valor de <b>x</b> (entrada) que se repite."}, {"en": "A repeated x with two different y-values → <b>not</b> a function.", "es": "Una x repetida con dos valores de y diferentes → <b>no</b> es función."}, {"en": "Repeated y-values are fine.", "es": "Las y repetidas están bien."}, {"en": "Graph: vertical line test. One crossing everywhere → function.", "es": "Gráfica: prueba de la recta vertical. Un solo cruce en todas partes → función."}, {"en": "System: the solution is where the lines cross. Check it in <b>both</b> equations.", "es": "Sistema: la solución está donde se cruzan las rectas. Compruébala en las <b>dos</b> ecuaciones."}]}, "watch": [{"en": "{(1, 5), (2, 5)} IS a function. Same output twice is OK.", "es": "{(1, 5), (2, 5)} SÍ es una función. La misma salida dos veces está bien."}, {"en": "Write the crossing point as (x, y), not (y, x).", "es": "Escribe el punto de cruce como (x, y), no (y, x)."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
