/* Grade 4 · Day 10 Trail marker · Measure Meadow · Perimeter, area and measurement. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('l',T({en:'Length',es:'Largo'}),1,10,1,6)+SB.slider('w',T({en:'Width',es:'Ancho'}),1,8,1,4)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var l=SB.val(el,'l'), w=SB.val(el,'w');
    el.querySelector('#v').innerHTML=SB.cells(l,w,function(){ return '#fde3c8'; },{d:30});
    el.querySelector('#ro').innerHTML=T({en:'Perimeter (around): ',es:'Perímetro (alrededor): '})+l+' + '+w+' + '+l+' + '+w+' = <b class="big">'+(2*l+2*w)+'</b><br>'+T({en:'Area (cover): ',es:'Área (cubrir): '})+l+' × '+w+' = <b class="big">'+l*w+'</b> '+T({en:'square units',es:'unidades cuadradas'}); }
  SB.bindSliders(el,['l','w'],draw); draw();
}
function gen(r){
  var k=r.int(0,3), l=r.int(3,12), w=r.int(2,9); if(l===w) l++;
  if (k===0){ var area=r.int(0,1)===1;
    return {q:{en:'A rectangle is '+l+' m long and '+w+' m wide. Find its '+(area?'area':'perimeter')+'.',es:'Un rectángulo mide '+l+' m de largo y '+w+' m de ancho. Halla su '+(area?'área':'perímetro')+'.'}, steps:[
      SB.fixed(['To find the '+(area?'area':'perimeter')+', I','Para hallar el '+(area?'área':'perímetro')+','],[['add all four sides','sumo los cuatro lados'],['multiply length × width','multiplico largo × ancho']],area?1:0,[['Perimeter goes around. Area covers.','El perímetro va alrededor. El área cubre.']],[area?'Area: length × width.':'Perimeter: add all four sides.',area?'Área: largo × ancho.':'Perímetro: suma los cuatro lados.']),
      SB.num([(area?'Area = ___ square meters':'Perimeter = ___ meters'),(area?'Área = ___ metros cuadrados':'Perímetro = ___ metros')],area?l*w:2*l+2*w,[[area?l+' × '+w:l+' + '+w+' + '+l+' + '+w,area?l+' × '+w:l+' + '+w+' + '+l+' + '+w]],[String(area?l*w:2*l+2*w),String(area?l*w:2*l+2*w)])]};
  }
  if (k===1) return {q:{en:'A rectangle has an area of '+l*w+' square cm. One side is '+l+' cm. Find its perimeter.',es:'Un rectángulo tiene un área de '+l*w+' cm cuadrados. Un lado mide '+l+' cm. Halla su perímetro.'}, steps:[
      SB.num(['Missing side = ___ cm','Lado que falta = ___ cm'],w,[['Area ÷ the side you know.','Área ÷ el lado que conoces.']],[l*w+' ÷ '+l+' = '+w,l*w+' ÷ '+l+' = '+w]),
      SB.num(['Perimeter = ___ cm','Perímetro = ___ cm'],2*l+2*w,[['Do not stop at the missing side. Add all four sides.','No te detengas en el lado que falta. Suma los cuatro lados.']],[l+' + '+w+' + '+l+' + '+w+' = '+(2*l+2*w),l+' + '+w+' + '+l+' + '+w+' = '+(2*l+2*w)])]};
  if (k===2){ var U=[[['feet','pies'],['inches','pulgadas'],12],[['yards','yardas'],['feet','pies'],3],[['kilograms','kilogramos'],['grams','gramos'],1000],[['hours','horas'],['minutes','minutos'],60],[['meters','metros'],['centimeters','centímetros'],100],[['gallons','galones'],['quarts','cuartos'],4]], u=r.pick(U), q=r.int(2,9);
    return {q:{en:q+' '+u[0][0]+' = ___ '+u[1][0],es:q+' '+u[0][1]+' = ___ '+u[1][1]}, steps:[
      SB.fixed(['Bigger unit to smaller unit: I','De unidad mayor a menor:'],[['multiply by '+SB.comma(u[2]),'multiplico por '+SB.comma(u[2])],['divide by '+SB.comma(u[2]),'divido entre '+SB.comma(u[2])]],0,[['Smaller units: you need more of them.','Unidades más pequeñas: necesitas más.']],['Multiply.','Multiplica.']),
      SB.num(['Answer =','Respuesta ='],q*u[2],[[q+' × '+SB.comma(u[2]),q+' × '+SB.comma(u[2])]],[SB.comma(q*u[2])+' '+u[1][0],SB.comma(q*u[2])+' '+u[1][1]])]};
  }
  var h=r.int(1,4), m0=r.pick([0,10,15,20,30]), dh=r.int(1,3), dm=r.pick([15,20,25,35,40]), sm=h*60+m0, em=sm+dh*60+dm, fmt=function(t){ var H=Math.floor(t/60), M2=t%60; return H+':'+(M2<10?'0':'')+M2; };
  return {q:{en:'Practice starts at '+fmt(sm)+' and lasts '+dh+' hours '+dm+' minutes. How many minutes after '+fmt(sm+dh*60)+' does it end?',es:'La práctica empieza a las '+fmt(sm)+' y dura '+dh+' horas '+dm+' minutos. ¿Cuántos minutos después de las '+fmt(sm+dh*60)+' termina?'}, steps:[
    SB.num(['Hours first: '+fmt(sm)+' + '+dh+' h → minutes past the hour =','Primero las horas: '+fmt(sm)+' + '+dh+' h → minutos después de la hora ='],m0,[['Adding whole hours keeps the minutes the same.','Sumar horas completas deja los minutos igual.']],[fmt(sm+dh*60),fmt(sm+dh*60)]),
    SB.num(['Minutes after '+fmt(sm+dh*60)+' =','Minutos después de las '+fmt(sm+dh*60)+' ='],dm,[['Then add the minutes. It ends at '+fmt(em)+'.','Luego suma los minutos. Termina a las '+fmt(em)+'.']],['Ends at '+fmt(em),'Termina a las '+fmt(em)])]};
}

var CFG={"tm": 8, "day": 10, "gk": "g4-", "grade": {"en": "Grade 4", "es": "Grado 4"}, "img": "cumbre-standing", "trail": {"en": "Measure Meadow", "es": "Pradera de medidas"}, "topic": {"en": "Perimeter, area and measurement", "es": "Perímetro, área y medición"}, "strategy": {"name": {"en": "Conversion table", "es": "Tabla de conversión"}, "steps": [{"en": "Perimeter: add all the sides.", "es": "Perímetro: suma todos los lados."}, {"en": "Area: length × width (square units).", "es": "Área: largo × ancho (unidades cuadradas)."}, {"en": "Missing side: area ÷ the side you know.", "es": "Lado que falta: área ÷ el lado que conoces."}, {"en": "Bigger unit → smaller unit: multiply by the unit fact.", "es": "Unidad mayor → menor: multiplica por la equivalencia."}, {"en": "Time: count on hours, then minutes.", "es": "Tiempo: cuenta las horas y luego los minutos."}]}, "watch": [{"en": "6 by 4: perimeter 20, area 24.", "es": "6 por 4: perímetro 20, área 24."}, {"en": "1 hour = 60 minutes, not 100.", "es": "1 hora = 60 minutos, no 100."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
