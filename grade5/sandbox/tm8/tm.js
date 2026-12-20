/* Grade 5 · Day 10 Trail marker · Cube Cavern · Volume, perimeter and area. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('l',T({en:'Length',es:'Largo'}),1,8,1,4)+SB.slider('w',T({en:'Width',es:'Ancho'}),1,6,1,3)+SB.slider('h',T({en:'Height (layers)',es:'Altura (capas)'}),1,6,1,2)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var l=SB.val(el,'l'), w=SB.val(el,'w'), h=SB.val(el,'h'), s='';
    for (var i=0;i<h;i++) s+='<div style="display:inline-block;margin:4px;vertical-align:top;text-align:center">'+SB.cells(l,w,function(){return i===0?'#f28a2e':'#fbb46b';},{d:22})+'<div class="muted">'+T({en:'layer ',es:'capa '})+(i+1)+'</div></div>';
    el.querySelector('#v').innerHTML=s;
    el.querySelector('#ro').innerHTML=T({en:'One layer: ',es:'Una capa: '})+l+' × '+w+' = '+l*w+'<br>'+h+' '+T({en:'layers',es:'capas'})+': '+l*w+' × '+h+' = <b class="big">'+l*w*h+'</b> '+T({en:'cubic units',es:'unidades cúbicas'})+'<br>'+T({en:'Base: P = ',es:'Base: P = '})+(2*l+2*w)+', A = '+l*w; }
  SB.bindSliders(el,['l','w','h'],draw); draw();
}
function gen(r){
  var k=r.int(0,2), l=r.int(2,9), w=r.int(2,6), h=r.int(2,6);
  if (k===0) return {q:{en:'Find the volume of a rectangular prism '+l+' units long, '+w+' units wide and '+h+' units tall.',es:'Halla el volumen de un prisma rectangular de '+l+' unidades de largo, '+w+' de ancho y '+h+' de alto.'}, steps:[
      SB.num(['Cubes in one layer: '+l+' × '+w+' =','Cubos en una capa: '+l+' × '+w+' ='],l*w,[['The bottom layer is a '+l+'-by-'+w+' rectangle.','La capa de abajo es un rectángulo de '+l+' por '+w+'.']],[String(l*w),String(l*w)]),
      SB.num(['Volume = ___ cubic units','Volumen = ___ unidades cúbicas'],l*w*h,[['Multiply by the number of layers ('+h+').','Multiplica por el número de capas ('+h+').']],[l*w+' × '+h+' = '+l*w*h,l*w+' × '+h+' = '+l*w*h])]};
  if (k===1){ var c=r.int(0,2), ctx=[['A fence goes around a garden '+l+' m by '+w+' m.','Una cerca rodea un jardín de '+l+' m por '+w+' m.'],['Tiles cover a floor '+l+' ft by '+w+' ft.','Unas losetas cubren un piso de '+l+' pies por '+w+' pies.'],['Cubes fill a box '+l+' in. by '+w+' in. by '+h+' in.','Unos cubos llenan una caja de '+l+' pulg por '+w+' pulg por '+h+' pulg.']][c];
    var v=[2*l+2*w,l*w,l*w*h][c], how=[['2 × '+l+' + 2 × '+w,'2 × '+l+' + 2 × '+w],[l+' × '+w,l+' × '+w],[l+' × '+w+' × '+h,l+' × '+w+' × '+h]][c];
    return {q:{en:ctx[0]+' How much?',es:ctx[1]+' ¿Cuánto?'}, steps:[
      SB.fixed(['This needs','Esto necesita'],[['perimeter','perímetro'],['area','área'],['volume','volumen']],c,[['Around → perimeter. Cover → area. Fill → volume.','Alrededor → perímetro. Cubrir → área. Llenar → volumen.']],[['Perimeter: around the outside.','Area: covers the surface.','Volume: fills the box.'][c],['Perímetro: alrededor del borde.','Área: cubre la superficie.','Volumen: llena la caja.'][c]]),
      SB.num(['Answer =','Respuesta ='],v,[[how[0],how[1]]],[how[0]+' = '+v,how[1]+' = '+v])]};
  }
  var V=l*w*h;
  return {q:{en:'A prism has a volume of '+V+' cubic units. Its base is '+l+' by '+w+'. Find its height.',es:'Un prisma tiene un volumen de '+V+' unidades cúbicas. Su base mide '+l+' por '+w+'. Halla su altura.'}, steps:[
    SB.num(['Base area: '+l+' × '+w+' =','Área de la base: '+l+' × '+w+' ='],l*w,[['Cubes in one layer.','Cubos en una capa.']],[String(l*w),String(l*w)]),
    SB.num(['Height =','Altura ='],h,[['How many layers? '+V+' ÷ '+l*w+'.','¿Cuántas capas? '+V+' ÷ '+l*w+'.']],[V+' ÷ '+l*w+' = '+h,V+' ÷ '+l*w+' = '+h])]};
}

var CFG={"tm": 8, "day": 10, "gk": "g5-", "grade": {"en": "Grade 5", "es": "Grado 5"}, "img": "cumbre-standing", "trail": {"en": "Cube Cavern", "es": "Caverna de los cubos"}, "topic": {"en": "Volume, perimeter and area", "es": "Volumen, perímetro y área"}, "strategy": {"name": {"en": "Measure table", "es": "Tabla de medidas"}, "steps": [{"en": "Around the outside → perimeter. Add all the sides.", "es": "Alrededor del borde → perímetro. Suma todos los lados."}, {"en": "Cover a flat surface → area. A = l × w (square units).", "es": "Cubrir una superficie → área. A = l × w (unidades cuadradas)."}, {"en": "Fill a box → volume. V = l × w × h (cubic units).", "es": "Llenar una caja → volumen. V = l × w × h (unidades cúbicas)."}, {"en": "Volume = cubes in one layer × number of layers.", "es": "Volumen = cubos en una capa × número de capas."}, {"en": "Always write the unit.", "es": "Siempre escribe la unidad."}]}, "watch": [{"en": "Volume multiplies: 3 × 2 × 4 = 24, not 9.", "es": "El volumen multiplica: 3 × 2 × 4 = 24, no 9."}, {"en": "Count the hidden cubes too.", "es": "Cuenta también los cubos escondidos."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
