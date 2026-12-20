/* Grade 7 · Day 10 Trail marker · Composite Cliffs · Area of composite figures and angle equations. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('w',T({en:'Rectangle width',es:'Ancho del rectángulo'}),4,12,1,8)+SB.slider('h',T({en:'Rectangle height',es:'Altura del rectángulo'}),2,6,1,4)+SB.slider('t',T({en:'Triangle height',es:'Altura del triángulo'}),1,5,1,3)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var W=SB.val(el,'w'),H=SB.val(el,'h'),t=SB.val(el,'t'), u=24, x0=20, y0=20+t*u;
    var s='<svg viewBox="0 0 340 '+(y0+H*u+20)+'" width="340" height="'+(y0+H*u+20)+'" xmlns="http://www.w3.org/2000/svg"><rect x="'+x0+'" y="'+y0+'" width="'+W*u+'" height="'+H*u+'" fill="#dfe6f6" stroke="#2f4fa2" stroke-width="3"/><polygon points="'+x0+','+y0+' '+(x0+W*u/2)+','+(y0-t*u)+' '+(x0+W*u)+','+y0+'" fill="#fde6cf" stroke="#c2410c" stroke-width="3"/>'+
      '<text x="'+(x0+W*u/2)+'" y="'+(y0+H*u/2+5)+'" font-size="14" text-anchor="middle" font-family="Lexend">'+W*H+'</text><text x="'+(x0+W*u/2)+'" y="'+(y0-8)+'" font-size="14" text-anchor="middle" font-family="Lexend">'+n(W*t/2)+'</text></svg>';
    el.querySelector('#v').innerHTML=s;
    el.querySelector('#ro').innerHTML=T({en:'Rectangle',es:'Rectángulo'})+': '+W+' × '+H+' = '+W*H+'<br>'+T({en:'Triangle',es:'Triángulo'})+': '+M('[[1~2]]')+' × '+W+' × '+t+' = '+n(W*t/2)+'<br>'+T({en:'Total',es:'Total'})+' = <b class="big">'+n(W*H+W*t/2)+'</b>'; }
  SB.bindSliders(el,['w','h','t'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var W=r.pick([6,8,10,12]), H=r.int(3,7), t=r.int(2,6);
    return {q:{en:'A figure is a '+W+' by '+H+' rectangle with a triangle on top (base '+W+', height '+t+'). Find its area.',es:'Una figura es un rectángulo de '+W+' por '+H+' con un triángulo encima (base '+W+', altura '+t+'). Halla su área.'}, steps:[
      SB.num(['Rectangle area =','Área del rectángulo ='],W*H,[['length × width','largo × ancho']],[W+' × '+H+' = '+W*H,W+' × '+H+' = '+W*H]),
      SB.num(['Triangle area =','Área del triángulo ='],W*t/2,[['[[1~2]] × base × height','[[1~2]] × base × altura']],['[[1~2]] × '+W+' × '+t+' = '+W*t/2,'[[1~2]] × '+W+' × '+t+' = '+W*t/2]),
      SB.num(['Total area =','Área total ='],W*H+W*t/2,[['Add the pieces.','Suma las partes.']],[W*H+' + '+W*t/2+' = '+(W*H+W*t/2),W*H+' + '+W*t/2+' = '+(W*H+W*t/2)])]};
  }
  if (k===1){ var S=r.int(6,12), h=r.int(2,4);
    return {q:{en:'A '+S+' by '+S+' square has a '+h+' by '+h+' square hole. Find the area that is left.',es:'Un cuadrado de '+S+' por '+S+' tiene un hueco cuadrado de '+h+' por '+h+'. Halla el área que queda.'}, steps:[
      SB.num(['Big square =','Cuadrado grande ='],S*S,[[S+' × '+S,S+' × '+S]],[String(S*S),String(S*S)]),
      SB.num(['Area left =','Área que queda ='],S*S-h*h,[['Subtract the hole: '+h+' × '+h+' = '+h*h+'.','Resta el hueco: '+h+' × '+h+' = '+h*h+'.']],[S*S+' − '+h*h+' = '+(S*S-h*h),S*S+' − '+h*h+' = '+(S*S-h*h)])]};
  }
  var tot=r.pick([90,180]), c=r.pick([2,3,4]), add=r.pick([0,10,20]), x=r.int(10,40); var other=tot-(c*x+add); if(other<=0){ x=10; other=tot-(c*10+add); }
  var nm=tot===90?['complementary','complementarios']:['supplementary','suplementarios'];
  return {q:{en:'Two angles are '+nm[0]+'. One is '+other+'° and the other is ('+c+'x'+(add?' + '+add:'')+')°.',es:'Dos ángulos son '+nm[1]+'. Uno mide '+other+'° y el otro ('+c+'x'+(add?' + '+add:'')+')°.'}, steps:[
    SB.num(['The angles add to (°)','Los ángulos suman (°)'],tot,[[nm[0]==='complementary'?'Complementary angles make a right angle.':'Supplementary angles make a straight line.',nm[0]==='complementary'?'Los complementarios forman un ángulo recto.':'Los suplementarios forman una línea recta.']],[String(tot),String(tot)]),
    SB.num([c+'x'+(add?' + '+add:'')+' = '+tot+' − '+other+' =',c+'x'+(add?' + '+add:'')+' = '+tot+' − '+other+' ='],tot-other,[['Subtract the known angle.','Resta el ángulo conocido.']],[String(tot-other),String(tot-other)]),
    SB.num(['x =','x ='],x,[[(add?'Subtract '+add+', then ':'')+'divide by '+c+'.',(add?'Resta '+add+' y luego ':'')+'divide entre '+c+'.']],['x = '+x,'x = '+x])]};
}

var CFG={"tm": 8, "day": 10, "gk": "g7-", "grade": {"en": "Grade 7", "es": "Grado 7"}, "img": "cumbre-climbing", "trail": {"en": "Composite Cliffs", "es": "Acantilados compuestos"}, "topic": {"en": "Area of composite figures and angle equations", "es": "Área de figuras compuestas y ecuaciones con ángulos"}, "strategy": {"name": {"en": "Split it", "es": "Divídela"}, "steps": [{"en": "Split the figure into rectangles, triangles, trapezoids or semicircles.", "es": "Divide la figura en rectángulos, triángulos, trapecios o semicírculos."}, {"en": "Find each area. Triangle: [[1~2]]bh. Trapezoid: [[1~2]](b₁ + b₂)h.", "es": "Halla cada área. Triángulo: [[1~2]]bh. Trapecio: [[1~2]](b₁ + b₂)h."}, {"en": "Add the pieces. Subtract a hole.", "es": "Suma las partes. Resta un hueco."}, {"en": "Angles: complementary = 90°, supplementary = 180°, triangle = 180°, vertical angles are equal.", "es": "Ángulos: complementarios = 90°, suplementarios = 180°, triángulo = 180°, los opuestos por el vértice son iguales."}, {"en": "Solve for x, then find the angle the question asks for.", "es": "Resuelve para x y luego halla el ángulo que te piden."}]}, "watch": [{"en": "Triangles and trapezoids need the [[1~2]].", "es": "Los triángulos y trapecios necesitan el [[1~2]]."}, {"en": "Not every angle equation equals 180. Check the angle relationship.", "es": "No toda ecuación de ángulos es igual a 180. Revisa la relación."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
