/* Grade 7 · Day 11 Trail marker · Pyramid Pass · Volume and surface area of prisms and pyramids. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('l',T({en:'base length',es:'largo de la base'}),1,8,1,4)+SB.slider('w',T({en:'base width',es:'ancho de la base'}),1,6,1,3)+SB.slider('h',T({en:'height',es:'altura'}),1,9,1,6)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var l=SB.val(el,'l'),w=SB.val(el,'w'),h=SB.val(el,'h'), B=l*w, u=16, ox=40, oy=40+h*u+w*u*0.5;
    var bx=l*u, dx=w*u*0.7, dy=w*u*0.5, hh=h*u;
    var s='<svg viewBox="0 0 320 '+(oy+20)+'" width="320" height="'+(oy+20)+'" xmlns="http://www.w3.org/2000/svg">'+
      '<polygon points="'+ox+','+oy+' '+(ox+bx)+','+oy+' '+(ox+bx+dx)+','+(oy-dy)+' '+(ox+dx)+','+(oy-dy)+'" fill="#f5ebd7" stroke="#8a5a2b" stroke-width="2"/>'+
      '<polygon points="'+ox+','+(oy-hh)+' '+(ox+bx)+','+(oy-hh)+' '+(ox+bx+dx)+','+(oy-dy-hh)+' '+(ox+dx)+','+(oy-dy-hh)+'" fill="none" stroke="#2f4fa2" stroke-width="2" stroke-dasharray="5,4"/>'+
      [[0,0],[bx,0],[bx+dx,-dy],[dx,-dy]].map(function(p){return '<line x1="'+(ox+p[0])+'" y1="'+(oy+p[1])+'" x2="'+(ox+p[0])+'" y2="'+(oy+p[1]-hh)+'" stroke="#2f4fa2" stroke-width="2" stroke-dasharray="5,4"/>';}).join('')+
      [[0,0],[bx,0],[bx+dx,-dy],[dx,-dy]].map(function(p){return '<line x1="'+(ox+p[0])+'" y1="'+(oy+p[1])+'" x2="'+(ox+bx/2+dx/2)+'" y2="'+(oy-dy/2-hh)+'" stroke="#c2410c" stroke-width="2.5"/>';}).join('')+'</svg>';
    el.querySelector('#v').innerHTML=s;
    el.querySelector('#ro').innerHTML='B = '+l+' × '+w+' = '+B+'<br>'+T({en:'Prism',es:'Prisma'})+': V = Bh = '+B+' × '+h+' = <b>'+B*h+'</b><br>'+T({en:'Pyramid',es:'Pirámide'})+': V = '+M('[[1~3]]')+'Bh = <b class="big">'+M(F(B*h,3))+'</b><br>'+T({en:'cubic units',es:'unidades cúbicas'}); }
  SB.bindSliders(el,['l','w','h'],draw); draw();
}
function gen(r){
  var l=r.int(2,8), w=r.int(2,6), h=3*r.int(1,4), pyr=r.int(0,1)===1, tri=r.int(0,3)===0;
  var B=tri?l*w/2:l*w, Bt=tri?{en:'a triangle with base '+l+' and height '+w,es:'un triángulo con base '+l+' y altura '+w}:{en:'a '+l+' by '+w+' rectangle',es:'un rectángulo de '+l+' por '+w};
  var st=[SB.num(['B (area of the base) =','B (área de la base) ='],B,[[tri?'[[1~2]] × '+l+' × '+w:l+' × '+w,tri?'[[1~2]] × '+l+' × '+w:l+' × '+w]],['B = '+n(B),'B = '+n(B)]),
          SB.num(['Bh =','Bh ='],B*h,[[n(B)+' × '+h,n(B)+' × '+h]],[n(B)+' × '+h+' = '+n(B*h),n(B)+' × '+h+' = '+n(B*h)])];
  if (pyr) st.push(SB.num(['Pyramid volume = [[1~3]]Bh =','Volumen de la pirámide = [[1~3]]Bh ='],B*h/3,[['Divide by 3.','Divide entre 3.']],[n(B*h)+' ÷ 3 = '+n(B*h/3)+' cubic units',n(B*h)+' ÷ 3 = '+n(B*h/3)+' unidades cúbicas']));
  return {q:{en:'A '+(pyr?'pyramid':'prism')+' has a base that is '+Bt.en+'. Its height is '+h+'. Find its volume.',es:'Un'+(pyr?'a pirámide':' prisma')+' tiene una base que es '+Bt.es+'. Su altura es '+h+'. Halla su volumen.'}, steps:st};
}

var CFG={"tm": 9, "day": 11, "gk": "g7-", "grade": {"en": "Grade 7", "es": "Grado 7"}, "img": "cumbre-planting-flag", "trail": {"en": "Pyramid Pass", "es": "Paso de la pirámide"}, "topic": {"en": "Volume and surface area of prisms and pyramids", "es": "Volumen y área de la superficie de prismas y pirámides"}, "strategy": {"name": {"en": "Solid table", "es": "Tabla de cuerpos"}, "steps": [{"en": "B is the <b>area</b> of the base, not a side length.", "es": "B es el <b>área</b> de la base, no la longitud de un lado."}, {"en": "Prism: V = Bh.", "es": "Prisma: V = Bh."}, {"en": "Pyramid: V = [[1~3]]Bh (one third of the prism).", "es": "Pirámide: V = [[1~3]]Bh (un tercio del prisma)."}, {"en": "Surface area: add the area of every face. Use the net.", "es": "Área total: suma el área de cada cara. Usa la red."}, {"en": "Volume is in cubic units. Area is in square units.", "es": "El volumen va en unidades cúbicas. El área en unidades cuadradas."}]}, "watch": [{"en": "Pyramids need the [[1~3]].", "es": "Las pirámides necesitan el [[1~3]]."}, {"en": "A square pyramid has 4 triangles and 1 square.", "es": "Una pirámide cuadrada tiene 4 triángulos y 1 cuadrado."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
