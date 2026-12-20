/* Grade 7 · Day 8 Trail marker · Scale Lookout · Similar figures, scale drawings and unit conversions. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="gv"></div><div class="ctl">'+SB.slider('k',T({en:'Scale factor',es:'Factor de escala'}),0.5,3,0.5,2)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var k=SB.val(el,'k'), T0=[[0,0],[3,0],[0,2]], I=T0.map(function(p){return [p[0]*k+4,p[1]*k];});
    var sg=function(P,c){return [0,1,2].map(function(i){var a=P[i],b=P[(i+1)%3];return [a[0],a[1],b[0],b[1],c,false,3];});};
    el.querySelector('#gv').innerHTML=SB.grid({xr:[-1,14],yr:[-1,7],w:440,h:220,segs:sg(T0,'#2f4fa2').concat(sg(I,'#f28a2e')),labels:[[1.5,-0.5,'3','#2f4fa2',13],[-0.5,1,'2','#2f4fa2',13],[4+1.5*k,-0.5,n(3*k),'#c2410c',13]]}).html;
    el.querySelector('#ro').innerHTML=T({en:'Sides',es:'Lados'})+': 3 → '+n(3*k)+', 2 → '+n(2*k)+' (× '+n(k)+')<br>'+T({en:'The right angle stays 90°. Angles never change.',es:'El ángulo recto sigue en 90°. Los ángulos nunca cambian.'}); }
  SB.bindSliders(el,['k'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var s=r.pick([2,3,4,5,6,8,10]), d=r.int(2,9), toAct=r.int(0,1)===1, u=r.pick([['ft','pies'],['m','m'],['mi','mi']]);
    if (toAct) return {q:{en:'Scale: 1 in. = '+s+' '+u[0]+'. A drawing length is '+d+' in. Find the actual length.',es:'Escala: 1 pulg = '+s+' '+u[1]+'. Una longitud en el dibujo mide '+d+' pulg. Halla la longitud real.'}, steps:[
      SB.fixed(['Drawing → actual: multiply or divide?','Dibujo → real: ¿multiplicas o divides?'],[['multiply','multiplicar'],['divide','dividir']],0,[['Each inch stands for '+s+' '+u[0]+'.','Cada pulgada representa '+s+' '+u[1]+'.']],['Multiply by '+s+'.','Multiplica por '+s+'.']),
      SB.num(['Actual length =','Longitud real ='],d*s,[[d+' × '+s,d+' × '+s]],[d*s+' '+u[0],d*s+' '+u[1]])]};
    return {q:{en:'Scale: 1 cm = '+s+' '+u[0]+'. The actual length is '+d*s+' '+u[0]+'. Find the drawing length in cm.',es:'Escala: 1 cm = '+s+' '+u[1]+'. La longitud real es '+d*s+' '+u[1]+'. Halla la longitud en el dibujo en cm.'}, steps:[
      SB.fixed(['Actual → drawing: multiply or divide?','Real → dibujo: ¿multiplicas o divides?'],[['multiply','multiplicar'],['divide','dividir']],1,[['How many groups of '+s+' are in '+d*s+'?','¿Cuántos grupos de '+s+' hay en '+d*s+'?']],['Divide by '+s+'.','Divide entre '+s+'.']),
      SB.num(['Drawing length (cm) =','Longitud en el dibujo (cm) ='],d,[[d*s+' ÷ '+s,d*s+' ÷ '+s]],[d+' cm',d+' cm'])]};
  }
  if (k===1){ var a=r.int(2,6), b=a+r.int(1,4), f=r.pick([2,3,4]);
    return {q:{en:'Two figures are similar. Sides '+a+' and '+b+' match sides '+a*f+' and x.',es:'Dos figuras son semejantes. Los lados '+a+' y '+b+' corresponden a los lados '+a*f+' y x.'}, steps:[
      SB.num(['Scale factor =','Factor de escala ='],f,[['New ÷ original: '+a*f+' ÷ '+a+'.','Nuevo ÷ original: '+a*f+' ÷ '+a+'.']],[a*f+' ÷ '+a+' = '+f,a*f+' ÷ '+a+' = '+f]),
      SB.num(['x =','x ='],b*f,[['Multiply '+b+' by the factor.','Multiplica '+b+' por el factor.']],[b+' × '+f+' = '+b*f,b+' × '+f+' = '+b*f])]};
  }
  var inch=r.int(2,6);
  return {q:{en:'1 inch = 2.54 cm. How many centimeters are in '+inch+' inches?',es:'1 pulgada = 2.54 cm. ¿Cuántos centímetros hay en '+inch+' pulgadas?'}, steps:[
    SB.fixed(['Multiply or divide?','¿Multiplicas o divides?'],[['multiply by 2.54','multiplicar por 2.54'],['divide by 2.54','dividir entre 2.54']],0,[['Each inch is 2.54 cm, so more inches → more cm.','Cada pulgada es 2.54 cm, así que más pulgadas → más cm.']],['Multiply.','Multiplica.']),
    SB.num(['Centimeters =','Centímetros ='],Math.round(inch*254)/100,[[inch+' × 2.54 = '+inch+' × 2 + '+inch+' × 0.54',inch+' × 2.54 = '+inch+' × 2 + '+inch+' × 0.54']],[inch+' × 2.54 = '+(Math.round(inch*254)/100)+' cm',inch+' × 2.54 = '+(Math.round(inch*254)/100)+' cm'])]};
}

var CFG={"tm": 6, "day": 8, "gk": "g7-", "grade": {"en": "Grade 7", "es": "Grado 7"}, "img": "cumbre-standing", "trail": {"en": "Scale Lookout", "es": "Mirador de la escala"}, "topic": {"en": "Similar figures, scale drawings and unit conversions", "es": "Figuras semejantes, dibujos a escala y conversiones de unidades"}, "strategy": {"name": {"en": "Scale table", "es": "Tabla de escala"}, "steps": [{"en": "Write the scale as a ratio: drawing : actual.", "es": "Escribe la escala como razón: dibujo : real."}, {"en": "Drawing → actual: multiply by the scale. Actual → drawing: divide.", "es": "Dibujo → real: multiplica por la escala. Real → dibujo: divide."}, {"en": "Scale factor = new length ÷ original length.", "es": "Factor de escala = longitud nueva ÷ longitud original."}, {"en": "Similar figures: sides multiply by the factor; angles stay the same.", "es": "Figuras semejantes: los lados se multiplican por el factor; los ángulos no cambian."}, {"en": "Convert units: multiply by the conversion (1 in. = 2.54 cm).", "es": "Convierte unidades: multiplica por la conversión (1 pulg = 2.54 cm)."}]}, "watch": [{"en": "Multiply every side by the factor. Do not add the same amount.", "es": "Multiplica cada lado por el factor. No sumes la misma cantidad."}, {"en": "Angles never change in similar figures.", "es": "Los ángulos nunca cambian en figuras semejantes."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
