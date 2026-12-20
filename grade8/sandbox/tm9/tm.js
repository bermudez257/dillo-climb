/* Grade 8 · Day 11 Trail marker · Volume Valley · Volume of cylinders, cones and spheres; surface area. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.seg('sh',[['cyl',T({en:'Cylinder',es:'Cilindro'})],['cone',T({en:'Cone',es:'Cono'})],['sph',T({en:'Sphere',es:'Esfera'})]],'cyl')+SB.slider('r',T({en:'radius r',es:'radio r'}),1,6,1,3)+SB.slider('h',T({en:'height h',es:'altura h'}),1,10,1,4)+'<div id="ro" class="readout"></div></div></div>';
  var shp='cyl';
  function draw(){ var r=SB.val(el,'r'), h=SB.val(el,'h'), W=64*0+r*22, H=h*18, s='<svg viewBox="0 0 300 260" width="300" height="260" xmlns="http://www.w3.org/2000/svg">', cx=150, by=230;
    if (shp==='sph'){ s+='<circle cx="150" cy="130" r="'+(r*18)+'" fill="#dfe6f6" stroke="#2f4fa2" stroke-width="3"/><ellipse cx="150" cy="130" rx="'+(r*18)+'" ry="'+(r*5)+'" fill="none" stroke="#2f4fa2" stroke-dasharray="6,5"/><line x1="150" y1="130" x2="'+(150+r*18)+'" y2="130" stroke="#c2410c" stroke-width="3"/>'; }
    else { s+='<ellipse cx="'+cx+'" cy="'+by+'" rx="'+W+'" ry="'+(W/4)+'" fill="#dfe6f6" stroke="#2f4fa2" stroke-width="3"/>';
      if (shp==='cyl') s+='<rect x="'+(cx-W)+'" y="'+(by-H)+'" width="'+(2*W)+'" height="'+H+'" fill="#dfe6f6" stroke="none"/><line x1="'+(cx-W)+'" y1="'+(by-H)+'" x2="'+(cx-W)+'" y2="'+by+'" stroke="#2f4fa2" stroke-width="3"/><line x1="'+(cx+W)+'" y1="'+(by-H)+'" x2="'+(cx+W)+'" y2="'+by+'" stroke="#2f4fa2" stroke-width="3"/><ellipse cx="'+cx+'" cy="'+(by-H)+'" rx="'+W+'" ry="'+(W/4)+'" fill="#eef2fb" stroke="#2f4fa2" stroke-width="3"/>';
      else s+='<polygon points="'+(cx-W)+','+by+' '+cx+','+(by-H)+' '+(cx+W)+','+by+'" fill="#dfe6f6" stroke="#2f4fa2" stroke-width="3"/>';
      s+='<line x1="'+cx+'" y1="'+by+'" x2="'+(cx+W)+'" y2="'+by+'" stroke="#c2410c" stroke-width="3"/><line x1="'+cx+'" y1="'+by+'" x2="'+cx+'" y2="'+(by-H)+'" stroke="#1c2541" stroke-dasharray="5,4" stroke-width="2"/>'; }
    el.querySelector('#v').innerHTML=s+'</svg>';
    var txt = shp==='cyl' ? 'V = πr^2h = π · '+r*r+' · '+h+' = <b class="big">'+(r*r*h)+'π</b>' : shp==='cone' ? 'V = [[1~3]]πr^2h = [[1~3]] · π · '+r*r+' · '+h+' = <b class="big">'+F(r*r*h,3)+'π</b>' : 'V = [[4~3]]πr^3 = [[4~3]] · π · '+r*r*r+' = <b class="big">'+F(4*r*r*r,3)+'π</b>';
    el.querySelector('#ro').innerHTML=M(txt)+(shp==='cone'?'<br>'+T({en:'A cone holds one third of the matching cylinder.',es:'Un cono contiene un tercio del cilindro correspondiente.'}):''); }
  SB.bindSliders(el,['r','h'],draw); SB.bindSeg(el,'sh',function(v){shp=v; draw();}); draw();
}
function gen(r){
  var t=r.int(0,2), R=r.int(1,6), H=r.int(2,10), useD=r.int(0,1)===1;
  var given=useD?{en:'diameter '+(2*R),es:'diámetro '+(2*R)}:{en:'radius '+R,es:'radio '+R};
  var s0=SB.num(['r =','r ='],R,[[useD?'The radius is half the diameter.':'The radius is given.',useD?'El radio es la mitad del diámetro.':'Te dan el radio.']],['r = '+R,'r = '+R]);
  if (t===0) return {q:{en:'A cylinder has '+given.en+' and height '+H+'. Find its volume in terms of π. Type the number in front of π.',es:'Un cilindro tiene '+given.es+' y altura '+H+'. Halla su volumen en términos de π. Escribe el número que va antes de π.'}, steps:[s0,
    SB.num(['r^2 =','r^2 ='],R*R,[['r times r.','r por r.']],[R+' · '+R+' = '+R*R,R+' · '+R+' = '+R*R]),
    SB.num(['V = π · '+R*R+' · '+H+' = ___π','V = π · '+R*R+' · '+H+' = ___π'],R*R*H,[['V = πr^2h','V = πr^2h']],['V = '+R*R*H+'π','V = '+R*R*H+'π'])]};
  if (t===1){ H=3*r.int(1,4); return {q:{en:'A cone has '+given.en+' and height '+H+'. Find its volume in terms of π. Type the number in front of π.',es:'Un cono tiene '+given.es+' y altura '+H+'. Halla su volumen en términos de π. Escribe el número que va antes de π.'}, steps:[s0,
    SB.num(['Cylinder with the same base and height: π · '+R*R+' · '+H+' = ___π','Cilindro con la misma base y altura: π · '+R*R+' · '+H+' = ___π'],R*R*H,[['πr^2h first.','Primero πr^2h.']],[R*R*H+'π',R*R*H+'π']),
    SB.num(['Cone = one third of that = ___π','Cono = un tercio de eso = ___π'],R*R*H/3,[['Divide by 3.','Divide entre 3.']],[R*R*H+' ÷ 3 = '+(R*R*H/3)+'π',R*R*H+' ÷ 3 = '+(R*R*H/3)+'π'])]}; }
  R=r.pick([3,6]); given=useD?{en:'diameter '+(2*R),es:'diámetro '+(2*R)}:{en:'radius '+R,es:'radio '+R}; s0.ans=R; s0.why={en:'r = '+R,es:'r = '+R};
  return {q:{en:'A sphere has '+given.en+'. Find its volume in terms of π. Type the number in front of π.',es:'Una esfera tiene '+given.es+'. Halla su volumen en términos de π. Escribe el número que va antes de π.'}, steps:[s0,
    SB.num(['r^3 =','r^3 ='],R*R*R,[['r · r · r','r · r · r']],[R+' · '+R+' · '+R+' = '+R*R*R,R+' · '+R+' · '+R+' = '+R*R*R]),
    SB.num(['V = [[4~3]] · π · '+R*R*R+' = ___π','V = [[4~3]] · π · '+R*R*R+' = ___π'],4*R*R*R/3,[['Divide by 3, then multiply by 4.','Divide entre 3 y luego multiplica por 4.']],[R*R*R+' ÷ 3 × 4 = '+(4*R*R*R/3)+'π',R*R*R+' ÷ 3 × 4 = '+(4*R*R*R/3)+'π'])]};
}

var CFG={"tm": 9, "day": 11, "gk": "g8-", "grade": {"en": "Grade 8", "es": "Grado 8"}, "img": "cumbre-standing", "trail": {"en": "Volume Valley", "es": "Valle del volumen"}, "topic": {"en": "Volume of cylinders, cones and spheres; surface area", "es": "Volumen de cilindros, conos y esferas; área de superficie"}, "strategy": {"name": {"en": "Formula table", "es": "Tabla de fórmulas"}, "steps": [{"en": "Name the solid and write its formula from the reference sheet.", "es": "Nombra el cuerpo y escribe su fórmula de la hoja de referencia."}, {"en": "Find r. If you are given the diameter, halve it.", "es": "Halla r. Si te dan el diámetro, divídelo entre 2."}, {"en": "Cylinder V = πr^2h. Cone V = [[1~3]]πr^2h. Sphere V = [[4~3]]πr^3.", "es": "Cilindro V = πr^2h. Cono V = [[1~3]]πr^2h. Esfera V = [[4~3]]πr^3."}, {"en": "Square (or cube) r <b>before</b> you multiply.", "es": "Eleva r al cuadrado (o al cubo) <b>antes</b> de multiplicar."}, {"en": "Surface area = lateral area + <b>2</b> bases. Read which one the question asks for.", "es": "Área total = área lateral + <b>2</b> bases. Lee cuál te piden."}]}, "watch": [{"en": "Diameter 10 means r = 5.", "es": "Diámetro 10 significa r = 5."}, {"en": "A cone is one third of the cylinder with the same base and height.", "es": "Un cono es un tercio del cilindro con la misma base y altura."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
