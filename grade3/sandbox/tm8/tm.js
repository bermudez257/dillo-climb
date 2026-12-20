/* Grade 3 · Day 10 Trail marker · Area Meadow · Area of rectangles and composite figures. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('r',T({en:'Rows',es:'Filas'}),1,8,1,3)+SB.slider('c',T({en:'Columns',es:'Columnas'}),1,10,1,4)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var R=SB.val(el,'r'), C=SB.val(el,'c');
    el.querySelector('#v').innerHTML=SB.cells(C,R,function(i,j){ return j%2?'#fbb46b':'#f28a2e'; },{d:32});
    el.querySelector('#ro').innerHTML=R+' '+T({en:'rows of',es:'filas de'})+' '+C+'<br>'+R+' × '+C+' = <b class="big">'+R*C+'</b> '+T({en:'square units',es:'unidades cuadradas'})+'<br>'+T({en:'Not ',es:'No '})+(2*R+2*C)+' '+T({en:'(that adds the sides: perimeter)',es:'(eso suma los lados: perímetro)'}); }
  SB.bindSliders(el,['r','c'],draw); draw();
}
function gen(r){
  var k=r.int(0,1), R=r.int(2,6), C=r.int(3,9);
  if (k===0) return {q:{en:'Find the area of the rectangle.',es:'Halla el área del rectángulo.'}, visual:SB.cells(C,R,function(){ return '#fde3c8'; },{d:26}), steps:[
      SB.num(['Rows =','Filas ='],R,[['Count down the side.','Cuenta hacia abajo.']],[String(R),String(R)]),
      SB.num(['Area = ___ square units','Área = ___ unidades cuadradas'],R*C,[[R+' rows of '+C+': '+R+' × '+C,R+' filas de '+C+': '+R+' × '+C]],[R+' × '+C+' = '+R*C,R+' × '+C+' = '+R*C])]};
  var a=r.int(2,4), b=r.int(5,8), c2=r.int(2,4), d2=r.int(1,b-2);
  return {q:{en:'An L shape is made of a '+a+' by '+b+' rectangle and a '+c2+' by '+d2+' rectangle. Find the total area.',es:'Una figura en L está formada por un rectángulo de '+a+' por '+b+' y otro de '+c2+' por '+d2+'. Halla el área total.'}, visual:SB.cells(b,a+c2,function(i,j){ return j<a?'#f28a2e':(i<d2?'#2f4fa2':null); },{d:24}), steps:[
    SB.num(['Rectangle 1: '+a+' × '+b+' =','Rectángulo 1: '+a+' × '+b+' ='],a*b,[['Top part.','Parte de arriba.']],[String(a*b),String(a*b)]),
    SB.num(['Rectangle 2: '+c2+' × '+d2+' =','Rectángulo 2: '+c2+' × '+d2+' ='],c2*d2,[['Bottom part.','Parte de abajo.']],[String(c2*d2),String(c2*d2)]),
    SB.num(['Total area =','Área total ='],a*b+c2*d2,[['Add the two areas.','Suma las dos áreas.']],[a*b+' + '+c2*d2+' = '+(a*b+c2*d2),a*b+' + '+c2*d2+' = '+(a*b+c2*d2)])]};
}

var CFG={"tm": 8, "day": 10, "gk": "g3-", "grade": {"en": "Grade 3", "es": "Grado 3"}, "img": "cumbre-standing", "trail": {"en": "Area Meadow", "es": "Pradera del área"}, "topic": {"en": "Area of rectangles and composite figures", "es": "Área de rectángulos y figuras compuestas"}, "strategy": {"name": {"en": "Area table", "es": "Tabla del área"}, "steps": [{"en": "Area = how many squares cover the shape.", "es": "Área = cuántos cuadrados cubren la figura."}, {"en": "Count the rows and the squares in each row.", "es": "Cuenta las filas y los cuadrados de cada fila."}, {"en": "Multiply: rows × columns.", "es": "Multiplica: filas × columnas."}, {"en": "L shape: split it into 2 rectangles. Add the areas.", "es": "Figura en L: divídela en 2 rectángulos. Suma las áreas."}, {"en": "Write square units.", "es": "Escribe unidades cuadradas."}]}, "watch": [{"en": "Area multiplies. Adding the sides is perimeter.", "es": "El área multiplica. Sumar los lados es perímetro."}, {"en": "After you split, use the new side lengths.", "es": "Después de dividir, usa las nuevas medidas."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
