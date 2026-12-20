/* Grade 8 · Day 9 Trail marker · Zoom Overlook · Dilations, similar figures and angle facts. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="gv"></div><div class="ctl">'+SB.slider('k',T({en:'Scale factor k',es:'Factor de escala k'}),0.5,3,0.5,2)+'<div id="ro" class="readout"></div></div></div>';
  var R=[[1,1],[3,1],[3,2],[1,2]];
  function draw(){ var k=SB.val(el,'k'), I=R.map(function(p){return [p[0]*k,p[1]*k];});
    var seg=function(P,c){ return [0,1,2,3].map(function(i){var a=P[i],b=P[(i+1)%4];return [a[0],a[1],b[0],b[1],c,false,3];}); };
    el.querySelector('#gv').innerHTML=SB.grid({xr:[-1,10],yr:[-1,7],w:400,h:300,segs:seg(R,'#2f4fa2').concat(seg(I,'#f28a2e'))}).html;
    el.querySelector('#ro').innerHTML='(x, y) → ('+n(k)+'x, '+n(k)+'y)<br>(3, 2) → ('+n(3*k)+', '+n(2*k)+')<br>'+T({en:'Sides',es:'Lados'})+': 2 × 1 → '+n(2*k)+' × '+n(k)+'<br>'+T({en:'Area',es:'Área'})+': 2 → <b>'+n(2*k*k)+'</b> (× '+n(k*k)+' = k^2)'.replace('k^2','k²')+'<br>'+(k>1?T({en:'enlargement',es:'ampliación'}):k<1?T({en:'reduction',es:'reducción'}):T({en:'same size',es:'mismo tamaño'})); }
  SB.bindSliders(el,['k'],draw); draw();
}
function gen(r){
  var t=r.int(0,2);
  if (t===0){ var k=r.pick([2,3,4,0.5]), p=k===0.5?[r.int(1,5)*2,r.int(1,5)*2]:[r.int(-5,5),r.int(-5,5)];
    return {q:{en:'Dilate ('+n(p[0])+', '+n(p[1])+') by a scale factor of '+n(k)+' from the origin.',es:'Dilata ('+n(p[0])+', '+n(p[1])+') con un factor de escala de '+n(k)+' desde el origen.'}, steps:[
      SB.num(['New x =','Nueva x ='],p[0]*k,[['Multiply x by '+n(k)+'.','Multiplica x por '+n(k)+'.']],[n(p[0])+' × '+n(k)+' = '+n(p[0]*k),n(p[0])+' × '+n(k)+' = '+n(p[0]*k)]),
      SB.num(['New y =','Nueva y ='],p[1]*k,[['Multiply y by '+n(k)+' too.','Multiplica también y por '+n(k)+'.']],['('+n(p[0]*k)+', '+n(p[1]*k)+')','('+n(p[0]*k)+', '+n(p[1]*k)+')']),
      SB.fixed(['This dilation is','Esta dilatación es'],[['an enlargement','una ampliación'],['a reduction','una reducción']],k>1?0:1,[['k &gt; 1 enlarges; k &lt; 1 reduces.','k &gt; 1 amplía; k &lt; 1 reduce.']],[k>1?'k &gt; 1: enlargement.':'k &lt; 1: reduction.',k>1?'k &gt; 1: ampliación.':'k &lt; 1: reducción.'])]};
  }
  if (t===1){ var s=r.int(2,6), k2=r.pick([2,3]), A=s*s;
    return {q:{en:'A square has side '+s+' cm. It is dilated by a scale factor of '+k2+'.',es:'Un cuadrado tiene lado de '+s+' cm. Se dilata con un factor de escala de '+k2+'.'}, steps:[
      SB.num(['New side length (cm) =','Nueva longitud del lado (cm) ='],s*k2,[['Sides multiply by k.','Los lados se multiplican por k.']],[s+' × '+k2+' = '+s*k2,s+' × '+k2+' = '+s*k2]),
      SB.num(['New area (cm²) =','Nueva área (cm²) ='],A*k2*k2,[['Area multiplies by k^2 = '+k2*k2+'.','El área se multiplica por k^2 = '+k2*k2+'.']],[A+' × '+k2*k2+' = '+A*k2*k2+' (or '+s*k2+' × '+s*k2+')',A+' × '+k2*k2+' = '+A*k2*k2+' (o '+s*k2+' × '+s*k2+')'])]};
  }
  var a=r.int(30,75), b=r.int(30,75);
  return {q:{en:'A triangle has angles of '+a+'° and '+b+'°.',es:'Un triángulo tiene ángulos de '+a+'° y '+b+'°.'}, steps:[
    SB.num(['The third interior angle (°) =','El tercer ángulo interior (°) ='],180-a-b,[['The angles of a triangle add to 180°.','Los ángulos de un triángulo suman 180°.']],['180 − '+a+' − '+b+' = '+(180-a-b),'180 − '+a+' − '+b+' = '+(180-a-b)]),
    SB.num(['The exterior angle next to the third angle (°) =','El ángulo exterior junto al tercer ángulo (°) ='],a+b,[['Exterior angle = sum of the two far interior angles.','Ángulo exterior = suma de los dos ángulos interiores lejanos.']],[a+' + '+b+' = '+(a+b)+' (or 180 − '+(180-a-b)+')',a+' + '+b+' = '+(a+b)+' (o 180 − '+(180-a-b)+')'])]};
}

var CFG={"tm": 7, "day": 9, "gk": "g8-", "grade": {"en": "Grade 8", "es": "Grado 8"}, "img": "cumbre-planting-flag", "trail": {"en": "Zoom Overlook", "es": "Mirador del zoom"}, "topic": {"en": "Dilations, similar figures and angle facts", "es": "Dilataciones, figuras semejantes y datos de ángulos"}, "strategy": {"name": {"en": "Scale factor rule", "es": "Regla del factor de escala"}, "steps": [{"en": "Dilation from the origin: (x, y) → (kx, ky). Multiply <b>both</b> coordinates.", "es": "Dilatación desde el origen: (x, y) → (kx, ky). Multiplica las <b>dos</b> coordenadas."}, {"en": "k &gt; 1 → enlargement. 0 &lt; k &lt; 1 → reduction.", "es": "k &gt; 1 → ampliación. 0 &lt; k &lt; 1 → reducción."}, {"en": "Find k: new side ÷ original side.", "es": "Halla k: lado nuevo ÷ lado original."}, {"en": "Perimeter × k. Area × k^2.", "es": "Perímetro × k. Área × k^2."}, {"en": "Angles: triangle sum 180°. Exterior angle = sum of the two far interior angles.", "es": "Ángulos: la suma en un triángulo es 180°. Ángulo exterior = suma de los dos ángulos interiores lejanos."}]}, "watch": [{"en": "Scale factor 3 means × 3, not + 3.", "es": "Factor de escala 3 significa × 3, no + 3."}, {"en": "Doubling the sides makes the area 4 times as big, not 2.", "es": "Duplicar los lados hace el área 4 veces mayor, no 2."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
