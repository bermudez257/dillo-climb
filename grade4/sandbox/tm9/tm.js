/* Grade 4 · Day 11 Trail marker · Line Lookout · Lines, angles and figures. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var S=[{n:['square','cuadrado'],p:'40,30 160,30 160,150 40,150',l:[[100,15,100,165],[25,90,175,90],[25,15,175,165],[175,15,25,165]],a:[2,4,4]},{n:['rectangle','rectángulo'],p:'20,50 200,50 200,140 20,140',l:[[110,35,110,155],[5,95,215,95]],a:[2,4,2]},{n:['rhombus','rombo'],p:'110,20 180,90 110,160 40,90',l:[[110,5,110,175],[25,90,195,90]],a:[2,0,2]},{n:['parallelogram','paralelogramo'],p:'50,50 200,50 170,140 20,140',l:[],a:[2,0,0]},{n:['trapezoid','trapecio'],p:'60,50 160,50 200,140 20,140',l:[[110,35,110,155]],a:[1,0,1]}];
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('s',T({en:'Figure',es:'Figura'}),0,4,1,0)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var f=S[SB.val(el,'s')];
    el.querySelector('#v').innerHTML='<svg viewBox="0 0 220 180" width="300" height="245" xmlns="http://www.w3.org/2000/svg"><polygon points="'+f.p+'" fill="#fde3c8" stroke="#1c2541" stroke-width="3"/>'+f.l.map(function(q){ return '<line x1="'+q[0]+'" y1="'+q[1]+'" x2="'+q[2]+'" y2="'+q[3]+'" stroke="#2f4fa2" stroke-width="2.5" stroke-dasharray="7,5"/>'; }).join('')+'</svg>';
    el.querySelector('#ro').innerHTML='<b class="big">'+T({en:f.n[0],es:f.n[1]})+'</b><br>'+T({en:'Pairs of parallel sides: ',es:'Pares de lados paralelos: '})+f.a[0]+'<br>'+T({en:'Right angles: ',es:'Ángulos rectos: '})+f.a[1]+'<br>'+T({en:'Lines of symmetry (dashed): ',es:'Ejes de simetría (punteados): '})+f.a[2]; }
  SB.bindSliders(el,['s'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var t=r.int(0,2), A, B, C;
    if (t===1){ A=90; B=r.int(20,70); } else if (t===2){ A=r.int(95,140); B=r.int(10,180-A-15); } else { A=r.int(50,80); B=r.int(Math.max(40,101-A),80); if(180-A-B>=90) B=95-A+40; }
    C=180-A-B; if(t===0 && (C>=90||C<=0)){ A=60; B=70; C=50; }
    var ang=[A,B,C]; r.int(0,1)&&ang.reverse();
    return {q:{en:'A triangle has angles of '+ang.join('°, ')+'°. Classify it.',es:'Un triángulo tiene ángulos de '+ang.join('°, ')+'°. Clasifícalo.'}, steps:[
      SB.num(['Largest angle = ___°','Ángulo mayor = ___°'],Math.max(A,B,C),[['Find the biggest angle.','Busca el ángulo más grande.']],[Math.max(A,B,C)+'°',Math.max(A,B,C)+'°']),
      SB.fixed(['The triangle is','El triángulo es'],[['acute','acutángulo'],['right','rectángulo'],['obtuse','obtusángulo']],t,[['One 90° angle → right. One angle more than 90° → obtuse. All less than 90° → acute.','Un ángulo de 90° → rectángulo. Uno mayor que 90° → obtusángulo. Todos menores que 90° → acutángulo.']],[['All angles are less than 90°: acute.','One 90° angle: right.','One angle more than 90°: obtuse.'][t],['Todos menores que 90°: acutángulo.','Un ángulo de 90°: rectángulo.','Un ángulo mayor que 90°: obtusángulo.'][t]])]};
  }
  if (k===1){ var F=[[['square','cuadrado'],4],[['rectangle that is not a square','rectángulo que no es cuadrado'],2],[['rhombus that is not a square','rombo que no es cuadrado'],2],[['parallelogram that is not a rectangle or rhombus','paralelogramo que no es rectángulo ni rombo'],0],[['equilateral triangle','triángulo equilátero'],3]], it=r.pick(F);
    return {q:{en:'How many lines of symmetry does a '+it[0][0]+' have?',es:'¿Cuántos ejes de simetría tiene un '+it[0][1]+'?'}, steps:[
      SB.fixed(['Lines of symmetry:','Ejes de simetría:'],['0','2','3','4'],[0,2,3,4].indexOf(it[1]),[['Fold it in your mind: do both halves match exactly? Diagonals of a rectangle do not work.','Dóblalo en tu mente: ¿las mitades coinciden exactamente? Las diagonales de un rectángulo no funcionan.']],[it[1]+' lines of symmetry.',it[1]+' ejes de simetría.'])]};
  }
  var L=[[['meet at a right angle','se cruzan formando un ángulo recto'],1],[['never meet','nunca se cruzan'],0],[['cross but not at a right angle','se cruzan pero no en ángulo recto'],2]], it2=r.pick(L);
  return {q:{en:'Two lines '+it2[0][0]+'. What are they?',es:'Dos rectas '+it2[0][1]+'. ¿Qué son?'}, steps:[
    SB.fixed(['They are','Son'],[['parallel','paralelas'],['perpendicular','perpendiculares'],['intersecting, not perpendicular','secantes, no perpendiculares']],it2[1],[['Parallel never meet. Perpendicular make a right angle.','Las paralelas nunca se cruzan. Las perpendiculares forman un ángulo recto.']],[['Parallel.','Perpendicular.','Intersecting only.'][it2[1]],['Paralelas.','Perpendiculares.','Solo secantes.'][it2[1]]])]};
}

var CFG={"tm": 9, "day": 11, "gk": "g4-", "grade": {"en": "Grade 4", "es": "Grado 4"}, "img": "cumbre-thinking", "trail": {"en": "Line Lookout", "es": "Mirador de rectas"}, "topic": {"en": "Lines, angles and figures", "es": "Rectas, ángulos y figuras"}, "strategy": {"name": {"en": "Figure checker", "es": "Comprobador de figuras"}, "steps": [{"en": "Parallel lines never meet.", "es": "Las rectas paralelas nunca se cruzan."}, {"en": "Perpendicular lines meet at a right angle (look for the box).", "es": "Las rectas perpendiculares forman un ángulo recto (busca el cuadrito)."}, {"en": "Segment: 2 endpoints. Ray: 1 endpoint and 1 arrow. Line: 2 arrows.", "es": "Segmento: 2 extremos. Rayo: 1 extremo y 1 flecha. Recta: 2 flechas."}, {"en": "Triangles: right (one 90°), obtuse (one more than 90°), acute (all less than 90°).", "es": "Triángulos: rectángulo (uno de 90°), obtusángulo (uno mayor que 90°), acutángulo (todos menores que 90°)."}, {"en": "Line of symmetry: fold and both halves match.", "es": "Eje de simetría: dobla y las dos mitades coinciden."}]}, "watch": [{"en": "Crossing lines are perpendicular only at a right angle.", "es": "Las rectas que se cruzan son perpendiculares solo con un ángulo recto."}, {"en": "A rectangle has 2 lines of symmetry, not the diagonals.", "es": "Un rectángulo tiene 2 ejes de simetría, no las diagonales."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
