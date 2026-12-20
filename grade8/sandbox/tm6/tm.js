/* Grade 8 · Day 8 Trail marker · Transformation Trail · Translations, reflections and rotations. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
var RULES=[{id:'tr',en:'Translate (x + 3, y − 2)',es:'Trasladar (x + 3, y − 2)',f:function(p){return [p[0]+3,p[1]-2];}},{id:'rx',en:'Reflect across x-axis (x, −y)',es:'Reflejar sobre el eje x (x, −y)',f:function(p){return [p[0],-p[1]];}},
 {id:'ry',en:'Reflect across y-axis (−x, y)',es:'Reflejar sobre el eje y (−x, y)',f:function(p){return [-p[0],p[1]];}},{id:'r90',en:'Rotate 90° counterclockwise (−y, x)',es:'Rotar 90° antihorario (−y, x)',f:function(p){return [-p[1],p[0]];}},
 {id:'r180',en:'Rotate 180° (−x, −y)',es:'Rotar 180° (−x, −y)',f:function(p){return [-p[0],-p[1]];}}];
function model(el){
  var tri=[[1,1],[4,1],[1,3]], cur=RULES[1];
  el.innerHTML='<div class="model"><div class="vis" id="gv"></div><div class="ctl">'+SB.seg('rl',RULES.map(function(x){return [x.id,T(x)];}),'rx')+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var im=tri.map(cur.f);
    el.querySelector('#gv').innerHTML=SB.grid({xr:[-6,6],yr:[-6,6],w:380,h:380,segs:[0,1,2].map(function(i){var a=tri[i],b=tri[(i+1)%3];return [a[0],a[1],b[0],b[1],'#2f4fa2',false,3];}).concat([0,1,2].map(function(i){var a=im[i],b=im[(i+1)%3];return [a[0],a[1],b[0],b[1],'#f28a2e',false,3];})),
      pts:[[tri[0][0],tri[0][1],'#2f4fa2',6],[im[0][0],im[0][1],'#f28a2e',6]],labels:[[tri[0][0]-0.5,tri[0][1]-0.5,'A','#2f4fa2',14],[im[0][0]-0.5,im[0][1]-0.5,"A′",'#c2410c',14]]}).html;
    el.querySelector('#ro').innerHTML='A(1, 1) → A′('+n(im[0][0])+', '+n(im[0][1])+')<br>'+tri.map(function(p,i){return '('+p[0]+', '+p[1]+') → ('+n(im[i][0])+', '+n(im[i][1])+')';}).join('<br>')+'<br>'+T({en:'Same size and shape: <b>congruent</b>.',es:'Mismo tamaño y forma: <b>congruente</b>.'}); }
  SB.bindSeg(el,'rl',function(v){ cur=RULES.filter(function(x){return x.id===v;})[0]; draw(); }); draw();
}
function gen(r){
  var p=[r.nz(-6,6),r.nz(-6,6)], k=r.int(0,4), R;
  if (k===0){ var a=r.nz(-5,5), b=r.nz(-5,5); R={en:'(x '+(a<0?'− '+(-a):'+ '+a)+', y '+(b<0?'− '+(-b):'+ '+b)+')',es:'',f:function(q){return [q[0]+a,q[1]+b];},name:['translation','traslación']}; R.es=R.en; }
  else { var base=RULES[k]; R={en:base.en.replace(/^.*\(/,'('),es:base.en.replace(/^.*\(/,'('),f:base.f,name:[['','reflection across the x-axis','reflection across the y-axis','rotation 90° counterclockwise','rotation 180°'][k],['','reflexión sobre el eje x','reflexión sobre el eje y','rotación de 90° antihoraria','rotación de 180°'][k]]}; }
  var im=R.f(p);
  var names=[['a translation','una traslación'],['a reflection across the x-axis','una reflexión sobre el eje x'],['a reflection across the y-axis','una reflexión sobre el eje y'],['a rotation 90° counterclockwise','una rotación de 90° antihoraria'],['a rotation 180°','una rotación de 180°']];
  return {q:{en:'Apply the rule '+R.en+' to the point ('+n(p[0])+', '+n(p[1])+').',es:'Aplica la regla '+R.es+' al punto ('+n(p[0])+', '+n(p[1])+').'}, steps:[
    SB.num(['New x-coordinate =','Nueva coordenada x ='],im[0],[['Put x = '+n(p[0])+' and y = '+n(p[1])+' into the first part of the rule.','Pon x = '+n(p[0])+' y y = '+n(p[1])+' en la primera parte de la regla.']],['x → '+n(im[0]),'x → '+n(im[0])]),
    SB.num(['New y-coordinate =','Nueva coordenada y ='],im[1],[['Use the second part of the rule.','Usa la segunda parte de la regla.']],['('+n(p[0])+', '+n(p[1])+') → ('+n(im[0])+', '+n(im[1])+')','('+n(p[0])+', '+n(p[1])+') → ('+n(im[0])+', '+n(im[1])+')']),
    SB.fixed(['This rule is','Esta regla es'],names,k,[['Which coordinate changed sign? Did they switch places?','¿Qué coordenada cambió de signo? ¿Cambiaron de lugar?']],['It is '+names[k][0]+'. The figure stays congruent.','Es '+names[k][1]+'. La figura sigue congruente.'])]};
}

var CFG={"tm": 6, "day": 8, "gk": "g8-", "grade": {"en": "Grade 8", "es": "Grado 8"}, "img": "cumbre-standing", "trail": {"en": "Transformation Trail", "es": "Sendero de las transformaciones"}, "topic": {"en": "Translations, reflections and rotations", "es": "Traslaciones, reflexiones y rotaciones"}, "strategy": {"name": {"en": "Rule table", "es": "Tabla de reglas"}, "steps": [{"en": "Translation (x + a, y + b): a moves right/left, b moves up/down.", "es": "Traslación (x + a, y + b): a mueve a la derecha o izquierda, b arriba o abajo."}, {"en": "Reflect across the x-axis: (x, −y). Across the y-axis: (−x, y).", "es": "Reflejo sobre el eje x: (x, −y). Sobre el eje y: (−x, y)."}, {"en": "Rotate 90° counterclockwise: (−y, x). 90° clockwise: (y, −x). 180°: (−x, −y).", "es": "Rotación de 90° en sentido contrario a las manecillas: (−y, x). 90° en el sentido de las manecillas: (y, −x). 180°: (−x, −y)."}, {"en": "Say the rule in words before you move a point.", "es": "Di la regla con palabras antes de mover un punto."}, {"en": "Translations, reflections and rotations keep the figure <b>congruent</b>.", "es": "Las traslaciones, reflexiones y rotaciones mantienen la figura <b>congruente</b>."}]}, "watch": [{"en": "Across the x-axis, the <b>y</b> changes sign (not the x).", "es": "Sobre el eje x cambia de signo la <b>y</b> (no la x)."}, {"en": "A dilation changes size, so it is not congruent.", "es": "Una dilatación cambia el tamaño, así que no es congruente."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
