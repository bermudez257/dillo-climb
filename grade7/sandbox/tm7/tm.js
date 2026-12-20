/* Grade 7 · Day 9 Trail marker · Circle Cirque · Circumference and area of circles. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('r',T({en:'radius r',es:'radio r'}),1,10,1,5)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var R=SB.val(el,'r'), s=R*11;
    el.querySelector('#v').innerHTML='<svg viewBox="0 0 260 260" width="260" height="260" xmlns="http://www.w3.org/2000/svg"><circle cx="130" cy="130" r="'+s+'" fill="#dfe6f6" stroke="#2f4fa2" stroke-width="3"/><line x1="'+(130-s)+'" y1="130" x2="'+(130+s)+'" y2="130" stroke="#1c2541" stroke-width="2" stroke-dasharray="6,4"/><line x1="130" y1="130" x2="'+(130+s)+'" y2="130" stroke="#c2410c" stroke-width="4"/><circle cx="130" cy="130" r="4" fill="#1c2541"/><text x="'+(130+s/2)+'" y="122" font-size="14" text-anchor="middle" fill="#c2410c" font-family="Lexend" font-weight="700">r = '+R+'</text></svg>';
    el.querySelector('#ro').innerHTML='d = 2 × '+R+' = '+2*R+'<br>C = πd ≈ 3.14 × '+2*R+' = <b>'+n(Math.round(314*2*R)/100)+'</b><br>A = πr² ≈ 3.14 × '+R+' × '+R+' = <b>'+n(Math.round(314*R*R)/100)+'</b><br>'+T({en:'Circumference ÷ diameter is always π.',es:'Circunferencia ÷ diámetro siempre es π.'}); }
  SB.bindSliders(el,['r'],draw); draw();
}
function gen(r){
  var R=r.int(1,10), useD=r.int(0,1)===1, ask=r.int(0,1)===1;
  var g=useD?{en:'diameter '+2*R,es:'diámetro '+2*R}:{en:'radius '+R,es:'radio '+R};
  var st=[useD?SB.num(['radius =','radio ='],R,[['Half the diameter.','La mitad del diámetro.']],['r = '+2*R+' ÷ 2 = '+R,'r = '+2*R+' ÷ 2 = '+R]):SB.num(['diameter =','diámetro ='],2*R,[['Two radii.','Dos radios.']],['d = 2 × '+R+' = '+2*R,'d = 2 × '+R+' = '+2*R])];
  if (ask) st.push(SB.num(['Area ≈ 3.14 × '+R+' × '+R+' =','Área ≈ 3.14 × '+R+' × '+R+' ='],Math.round(314*R*R)/100,[['A = πr², and r² = '+R+' × '+R+' = '+R*R+'.','A = πr², y r² = '+R+' × '+R+' = '+R*R+'.']],['3.14 × '+R*R+' = '+n(Math.round(314*R*R)/100),'3.14 × '+R*R+' = '+n(Math.round(314*R*R)/100)]));
  else st.push(SB.num(['Circumference ≈ 3.14 × '+2*R+' =','Circunferencia ≈ 3.14 × '+2*R+' ='],Math.round(628*R)/100,[['C = πd. Use the diameter.','C = πd. Usa el diámetro.']],['3.14 × '+2*R+' = '+n(Math.round(628*R)/100),'3.14 × '+2*R+' = '+n(Math.round(628*R)/100)]));
  return {q:{en:'A circle has '+g.en+'. Use 3.14 for π. Find its '+(ask?'area':'circumference')+'.',es:'Un círculo tiene '+g.es+'. Usa 3.14 para π. Halla su '+(ask?'área':'circunferencia')+'.'}, steps:st};
}

var CFG={"tm": 7, "day": 9, "gk": "g7-", "grade": {"en": "Grade 7", "es": "Grado 7"}, "img": "cumbre-thinking", "trail": {"en": "Circle Cirque", "es": "Circo de los círculos"}, "topic": {"en": "Circumference and area of circles", "es": "Circunferencia y área de círculos"}, "strategy": {"name": {"en": "Circle table", "es": "Tabla de círculos"}, "steps": [{"en": "Find r. The diameter is 2 radii: d = 2r.", "es": "Halla r. El diámetro es 2 radios: d = 2r."}, {"en": "Circumference: C = πd (or 2πr).", "es": "Circunferencia: C = πd (o 2πr)."}, {"en": "Area: A = πr^2 = π × r × r.", "es": "Área: A = πr^2 = π × r × r."}, {"en": "Use 3.14 or [[22~7]] for π, as the question says.", "es": "Usa 3.14 o [[22~7]] para π, según diga la pregunta."}, {"en": "Semicircle: take half. π = C ÷ d for every circle.", "es": "Semicírculo: toma la mitad. π = C ÷ d en todos los círculos."}]}, "watch": [{"en": "r^2 is r × r, not r × 2.", "es": "r^2 es r × r, no r × 2."}, {"en": "Area uses the radius. Halve the diameter first.", "es": "El área usa el radio. Primero divide el diámetro entre 2."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
