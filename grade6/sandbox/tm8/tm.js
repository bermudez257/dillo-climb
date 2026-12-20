/* Grade 6 · Day 10 Trail marker · Area Arroyo · Area, volume and triangles. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.seg('sh',[['par',T({en:'Parallelogram',es:'Paralelogramo'})],['tri',T({en:'Triangle',es:'Triángulo'})],['trap',T({en:'Trapezoid',es:'Trapecio'})]],'tri')+SB.slider('b',T({en:'base',es:'base'}),2,10,1,6)+SB.slider('h',T({en:'height',es:'altura'}),1,8,1,4)+'<div id="ro" class="readout"></div></div></div>';
  var sh='tri';
  function draw(){ var b=SB.val(el,'b'), h=SB.val(el,'h'), u=26, x0=30, y0=30+h*u, s='<svg viewBox="0 0 360 '+(y0+30)+'" width="360" height="'+(y0+30)+'" xmlns="http://www.w3.org/2000/svg">', A;
    var top=sh==='trap'?Math.max(1,b-4):b;
    if (sh==='tri'){ s+='<polygon points="'+x0+','+y0+' '+(x0+b*u)+','+y0+' '+(x0+b*u*0.35)+','+(y0-h*u)+'" fill="#dfe6f6" stroke="#2f4fa2" stroke-width="3"/>'; A=b*h/2; }
    else if (sh==='par'){ s+='<polygon points="'+x0+','+y0+' '+(x0+b*u)+','+y0+' '+(x0+b*u+40)+','+(y0-h*u)+' '+(x0+40)+','+(y0-h*u)+'" fill="#dfe6f6" stroke="#2f4fa2" stroke-width="3"/>'; A=b*h; }
    else { s+='<polygon points="'+x0+','+y0+' '+(x0+b*u)+','+y0+' '+(x0+(b+top)/2*u)+','+(y0-h*u)+' '+(x0+(b-top)/2*u)+','+(y0-h*u)+'" fill="#dfe6f6" stroke="#2f4fa2" stroke-width="3"/>'; A=(b+top)*h/2; }
    var hx=x0+b*u*0.35; s+='<line x1="'+hx+'" y1="'+y0+'" x2="'+hx+'" y2="'+(y0-h*u)+'" stroke="#c2410c" stroke-width="2.5" stroke-dasharray="6,4"/><rect x="'+hx+'" y="'+(y0-12)+'" width="12" height="12" fill="none" stroke="#c2410c"/>';
    el.querySelector('#v').innerHTML=s+'</svg>';
    el.querySelector('#ro').innerHTML=(sh==='tri'?'A = '+M('[[1~2]]')+'bh = '+M('[[1~2]]')+' × '+b+' × '+h:sh==='par'?'A = bh = '+b+' × '+h:'A = '+M('[[1~2]]')+'(b₁ + b₂)h = '+M('[[1~2]]')+' × ('+b+' + '+top+') × '+h)+' = <b class="big">'+n(A)+'</b><br>'+T({en:'The height makes a square corner with the base.',es:'La altura forma un ángulo recto con la base.'}); }
  SB.bindSliders(el,['b','h'],draw); SB.bindSeg(el,'sh',function(v){sh=v;draw();}); draw();
}
function gen(r){
  var k=r.int(0,3), b=r.int(2,12), h=r.int(2,10);
  if (k===0) return {q:{en:'A triangle has base '+b+' and height '+h+'. Find its area.',es:'Un triángulo tiene base '+b+' y altura '+h+'. Halla su área.'}, steps:[
    SB.pick(r,['Formula:','Fórmula:'],'A = [[1~2]]bh',['A = bh','A = b + h'],[['A triangle is half of a parallelogram.','Un triángulo es la mitad de un paralelogramo.']],['A = [[1~2]]bh','A = [[1~2]]bh']),
    SB.num(['Area =','Área ='],b*h/2,[['[[1~2]] × '+b+' × '+h,'[[1~2]] × '+b+' × '+h]],[b*h/2+' square units',b*h/2+' unidades cuadradas'])]};
  if (k===1){ var s=h+r.int(1,3); return {q:{en:'A parallelogram has base '+b+', height '+h+' and slanted side '+s+'. Find its area.',es:'Un paralelogramo tiene base '+b+', altura '+h+' y lado inclinado '+s+'. Halla su área.'}, steps:[
    SB.fixed(['Which length is the height?','¿Qué longitud es la altura?'],[String(h),String(s)],0,[['The height makes a square corner with the base. The slanted side does not.','La altura forma un ángulo recto con la base. El lado inclinado no.']],['Height = '+h,'Altura = '+h]),
    SB.num(['Area =','Área ='],b*h,[['A = bh','A = bh']],[b+' × '+h+' = '+b*h,b+' × '+h+' = '+b*h])]}; }
  if (k===2){ var b1=r.int(2,8), b2=b1+r.int(2,6), hh=2*r.int(1,4); return {q:{en:'A trapezoid has bases '+b1+' and '+b2+' and height '+hh+'. Find its area.',es:'Un trapecio tiene bases '+b1+' y '+b2+' y altura '+hh+'. Halla su área.'}, steps:[
    SB.num(['b₁ + b₂ =','b₁ + b₂ ='],b1+b2,[['Add the bases.','Suma las bases.']],[String(b1+b2),String(b1+b2)]),
    SB.num(['Area = [[1~2]] × '+(b1+b2)+' × '+hh+' =','Área = [[1~2]] × '+(b1+b2)+' × '+hh+' ='],(b1+b2)*hh/2,[['Half of '+hh+' is '+hh/2+'.','La mitad de '+hh+' es '+hh/2+'.']],[String((b1+b2)*hh/2),String((b1+b2)*hh/2)])]}; }
  var l=r.int(2,8), w=r.int(2,6), d=r.int(2,6);
  return {q:{en:'A rectangular prism is '+l+' by '+w+' by '+d+'. Find its volume.',es:'Un prisma rectangular mide '+l+' por '+w+' por '+d+'. Halla su volumen.'}, steps:[
    SB.num(['B = '+l+' × '+w+' =','B = '+l+' × '+w+' ='],l*w,[['Area of the base.','Área de la base.']],[String(l*w),String(l*w)]),
    SB.num(['V = Bh =','V = Bh ='],l*w*d,[[l*w+' × '+d,l*w+' × '+d]],[l*w*d+' cubic units',l*w*d+' unidades cúbicas'])]};
}

var CFG={"tm": 8, "day": 10, "gk": "g6-", "grade": {"en": "Grade 6", "es": "Grado 6"}, "img": "cumbre-standing", "trail": {"en": "Area Arroyo", "es": "Arroyo del área"}, "topic": {"en": "Area, volume and triangles", "es": "Área, volumen y triángulos"}, "strategy": {"name": {"en": "Formula table", "es": "Tabla de fórmulas"}, "steps": [{"en": "Parallelogram: A = bh. Use the height that makes a square corner with the base.", "es": "Paralelogramo: A = bh. Usa la altura que forma un ángulo recto con la base."}, {"en": "Triangle: A = [[1~2]]bh (half of a parallelogram).", "es": "Triángulo: A = [[1~2]]bh (la mitad de un paralelogramo)."}, {"en": "Trapezoid: A = [[1~2]](b₁ + b₂)h.", "es": "Trapecio: A = [[1~2]](b₁ + b₂)h."}, {"en": "Rectangular prism: V = lwh = Bh, in cubic units.", "es": "Prisma rectangular: V = lwh = Bh, en unidades cúbicas."}, {"en": "Triangles: angles add to 180°. The longest side is across from the largest angle.", "es": "Triángulos: los ángulos suman 180°. El lado más largo está frente al ángulo mayor."}]}, "watch": [{"en": "The slanted side is not the height.", "es": "El lado inclinado no es la altura."}, {"en": "Triangles and trapezoids need the [[1~2]].", "es": "Los triángulos y trapecios necesitan el [[1~2]]."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
