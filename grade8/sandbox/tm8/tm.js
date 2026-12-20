/* Grade 8 · Day 10 Trail marker · Right Angle Rock · The Pythagorean theorem, its converse and distance. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="gv"></div><div class="ctl">'+SB.slider('a',T({en:'leg a',es:'cateto a'}),1,9,1,3)+SB.slider('b',T({en:'leg b',es:'cateto b'}),1,9,1,4)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b'), c2=a*a+b*b, c=Math.sqrt(c2);
    el.querySelector('#gv').innerHTML=SB.grid({xr:[-1,10],yr:[-1,10],w:340,h:340,segs:[[0,0,a,0,'#2f4fa2',false,4],[a,0,a,b,'#2f4fa2',false,4],[0,0,a,b,'#f28a2e',false,4]],labels:[[a/2,-0.6,'a = '+a,'#2f4fa2',14],[a+0.3,b/2,'b = '+b,'#2f4fa2',14,'start'],[a/2-0.6,b/2+0.6,'c','#c2410c',16]]}).html;
    el.querySelector('#ro').innerHTML=M(a+'^2 + '+b+'^2 = '+a*a+' + '+b*b+' = '+c2)+'<br>c = √'+c2+(Math.round(c)===c?' = <b class="big">'+c+'</b>':' ≈ <b class="big">'+(Math.round(c*10)/10)+'</b>'); }
  SB.bindSliders(el,['a','b'],draw); draw();
}
var TRIP=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25],[12,16,20],[15,20,25]];
function gen(r){
  var t=r.int(0,2), T3=r.pick(TRIP);
  if (t===0) return {q:{en:'A right triangle has legs '+T3[0]+' and '+T3[1]+'. Find the hypotenuse.',es:'Un triángulo rectángulo tiene catetos de '+T3[0]+' y '+T3[1]+'. Halla la hipotenusa.'}, steps:[
    SB.num([T3[0]+'^2 + '+T3[1]+'^2 =',T3[0]+'^2 + '+T3[1]+'^2 ='],T3[0]*T3[0]+T3[1]*T3[1],[['Square each leg, then add.','Eleva cada cateto al cuadrado y suma.']],[T3[0]*T3[0]+' + '+T3[1]*T3[1]+' = '+T3[2]*T3[2],T3[0]*T3[0]+' + '+T3[1]*T3[1]+' = '+T3[2]*T3[2]]),
    SB.num(['c =','c ='],T3[2],[['Take the square root of '+T3[2]*T3[2]+'.','Saca la raíz cuadrada de '+T3[2]*T3[2]+'.']],['c = √'+T3[2]*T3[2]+' = '+T3[2],'c = √'+T3[2]*T3[2]+' = '+T3[2]])]};
  if (t===1) return {q:{en:'A right triangle has hypotenuse '+T3[2]+' and one leg '+T3[1]+'. Find the other leg.',es:'Un triángulo rectángulo tiene hipotenusa '+T3[2]+' y un cateto de '+T3[1]+'. Halla el otro cateto.'}, steps:[
    SB.fixed(['Add or subtract the squares?','¿Sumas o restas los cuadrados?'],[['Add','Sumar'],['Subtract','Restar']],1,[['The hypotenuse is given, so a leg is missing: subtract.','Te dan la hipotenusa, así que falta un cateto: resta.']],['Missing leg: c^2 − b^2.','Falta un cateto: c^2 − b^2.']),
    SB.num([T3[2]+'^2 − '+T3[1]+'^2 =',T3[2]+'^2 − '+T3[1]+'^2 ='],T3[0]*T3[0],[[T3[2]*T3[2]+' − '+T3[1]*T3[1],T3[2]*T3[2]+' − '+T3[1]*T3[1]]],[T3[2]*T3[2]+' − '+T3[1]*T3[1]+' = '+T3[0]*T3[0],T3[2]*T3[2]+' − '+T3[1]*T3[1]+' = '+T3[0]*T3[0]]),
    SB.num(['The other leg =','El otro cateto ='],T3[0],[['Square root.','Raíz cuadrada.']],['√'+T3[0]*T3[0]+' = '+T3[0],'√'+T3[0]*T3[0]+' = '+T3[0]])]};
  var x1=r.int(-4,2), y1=r.int(-4,2), s=r.int(0,1)?1:-1, P=[x1+T3[0]/ (T3[2]>20?3:1)*0, 0];
  var a=r.pick([[3,4,5],[6,8,10],[5,12,13]]); var x2=x1+a[0], y2=y1+a[1];
  return {q:{en:'Find the distance between ('+n(x1)+', '+n(y1)+') and ('+n(x2)+', '+n(y2)+').',es:'Halla la distancia entre ('+n(x1)+', '+n(y1)+') y ('+n(x2)+', '+n(y2)+').'}, steps:[
    SB.num(['Horizontal leg =','Cateto horizontal ='],a[0],[['Difference of the x-values.','Diferencia de los valores de x.']],[n(x2)+' − '+pn(x1)+' = '+a[0],n(x2)+' − '+pn(x1)+' = '+a[0]]),
    SB.num(['Vertical leg =','Cateto vertical ='],a[1],[['Difference of the y-values.','Diferencia de los valores de y.']],[n(y2)+' − '+pn(y1)+' = '+a[1],n(y2)+' − '+pn(y1)+' = '+a[1]]),
    SB.num(['Distance =','Distancia ='],a[2],[['Use a^2 + b^2 = c^2.','Usa a^2 + b^2 = c^2.']],[a[0]*a[0]+' + '+a[1]*a[1]+' = '+a[2]*a[2]+', √'+a[2]*a[2]+' = '+a[2],a[0]*a[0]+' + '+a[1]*a[1]+' = '+a[2]*a[2]+', √'+a[2]*a[2]+' = '+a[2]])]};
}

var CFG={"tm": 8, "day": 10, "gk": "g8-", "grade": {"en": "Grade 8", "es": "Grado 8"}, "img": "cumbre-climbing", "trail": {"en": "Right Angle Rock", "es": "Roca del ángulo recto"}, "topic": {"en": "The Pythagorean theorem, its converse and distance", "es": "El teorema de Pitágoras, su recíproco y la distancia"}, "strategy": {"name": {"en": "Square table", "es": "Tabla de cuadrados"}, "steps": [{"en": "Find the hypotenuse c: across from the right angle, the longest side.", "es": "Halla la hipotenusa c: frente al ángulo recto, el lado más largo."}, {"en": "Missing hypotenuse: a^2 + b^2 = c^2. Square, <b>add</b>, square root.", "es": "Falta la hipotenusa: a^2 + b^2 = c^2. Eleva al cuadrado, <b>suma</b>, saca la raíz."}, {"en": "Missing leg: c^2 − a^2 = b^2. Square, <b>subtract</b>, square root.", "es": "Falta un cateto: c^2 − a^2 = b^2. Eleva al cuadrado, <b>resta</b>, saca la raíz."}, {"en": "Converse: if a^2 + b^2 = c^2, it is a right triangle.", "es": "Recíproco: si a^2 + b^2 = c^2, es un triángulo rectángulo."}, {"en": "Distance on a grid: draw the right triangle, count the legs, use the theorem.", "es": "Distancia en una cuadrícula: dibuja el triángulo rectángulo, cuenta los catetos y usa el teorema."}]}, "watch": [{"en": "3 + 4 ≠ 5 by accident: always square first. 3^2 + 4^2 = 25.", "es": "Siempre eleva al cuadrado primero: 3^2 + 4^2 = 25."}, {"en": "Do not stop at c^2 = 100. Take the square root: c = 10.", "es": "No te detengas en c^2 = 100. Saca la raíz: c = 10."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
