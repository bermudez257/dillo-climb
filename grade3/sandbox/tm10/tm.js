/* Grade 3 · Day 12 Trail marker · Shape Quarry · 2-D and 3-D figures and quadrilaterals. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var S=[{n:['triangle','triángulo'],p:'110,20 190,160 30,160',s:3},{n:['square','cuadrado'],p:'45,25 175,25 175,155 45,155',s:4},{n:['rectangle','rectángulo'],p:'20,50 200,50 200,140 20,140',s:4},{n:['rhombus','rombo'],p:'110,15 180,90 110,165 40,90',s:4},{n:['trapezoid','trapecio'],p:'60,50 160,50 200,140 20,140',s:4},{n:['pentagon','pentágono'],p:'110,15 190,75 160,165 60,165 30,75',s:5},{n:['hexagon','hexágono'],p:'65,20 155,20 200,90 155,160 65,160 20,90',s:6}];
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('s',T({en:'Shape',es:'Figura'}),0,6,1,1)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var f=S[SB.val(el,'s')];
    el.querySelector('#v').innerHTML='<svg viewBox="0 0 220 180" width="300" height="245" xmlns="http://www.w3.org/2000/svg"><polygon points="'+f.p+'" fill="#fde3c8" stroke="#1c2541" stroke-width="3"/>'+f.p.split(' ').map(function(q){ var c=q.split(','); return '<circle cx="'+c[0]+'" cy="'+c[1]+'" r="6" fill="#f28a2e" stroke="#1c2541" stroke-width="1.5"/>'; }).join('')+'</svg>';
    el.querySelector('#ro').innerHTML='<b class="big">'+T({en:f.n[0],es:f.n[1]})+'</b><br>'+T({en:'Sides: ',es:'Lados: '})+f.s+'<br>'+T({en:'Vertices (dots): ',es:'Vértices (puntos): '})+f.s+(f.s===4?'<br>'+T({en:'It is a quadrilateral.',es:'Es un cuadrilátero.'}):''); }
  SB.bindSliders(el,['s'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var P=[[['triangle','triángulo'],3],[['quadrilateral','cuadrilátero'],4],[['pentagon','pentágono'],5],[['hexagon','hexágono'],6],[['octagon','octágono'],8]], it=r.pick(P);
    return {q:{en:'How many sides and vertices does a '+it[0][0]+' have?',es:'¿Cuántos lados y vértices tiene un '+it[0][1]+'?'}, steps:[
      SB.num(['Sides =','Lados ='],it[1],[['tri = 3, quad = 4, penta = 5, hexa = 6, octa = 8','tri = 3, cuadri = 4, penta = 5, hexa = 6, octa = 8']],[String(it[1]),String(it[1])]),
      SB.num(['Vertices =','Vértices ='],it[1],[['A flat shape has as many vertices as sides.','Una figura plana tiene tantos vértices como lados.']],[String(it[1]),String(it[1])])]};
  }
  if (k===1){ var Sd=[[['cube','cubo'],6,12,8],[['rectangular prism','prisma rectangular'],6,12,8],[['triangular prism','prisma triangular'],5,9,6],[['square pyramid','pirámide cuadrangular'],5,8,5]], s=r.pick(Sd), w=r.int(0,2), nm=[['faces','caras'],['edges','aristas'],['vertices','vértices']][w];
    return {q:{en:'How many '+nm[0]+' does a '+s[0][0]+' have?',es:'¿Cuántas '+nm[1]+' tiene un '+s[0][1]+'?'}, steps:[
      SB.num([nm[0].charAt(0).toUpperCase()+nm[0].slice(1)+' =',nm[1].charAt(0).toUpperCase()+nm[1].slice(1)+' ='],s[w+1],[['Face = flat side. Edge = where 2 faces meet. Vertex = corner. Count the ones you cannot see.','Cara = lado plano. Arista = donde se juntan 2 caras. Vértice = esquina. Cuenta las que no ves.']],[s[0][0]+': '+s[1]+' faces, '+s[2]+' edges, '+s[3]+' vertices',s[0][1]+': '+s[1]+' caras, '+s[2]+' aristas, '+s[3]+' vértices'])]};
  }
  var Q=[[['square','cuadrado'],['rectangle','rectángulo'],1,['it has 4 right angles','tiene 4 ángulos rectos']],[['square','cuadrado'],['rhombus','rombo'],1,['it has 4 equal sides','tiene 4 lados iguales']],[['rectangle','rectángulo'],['square','cuadrado'],0,['its sides may not be equal','sus lados pueden no ser iguales']],[['trapezoid','trapecio'],['quadrilateral','cuadrilátero'],1,['it has 4 sides','tiene 4 lados']],[['rhombus','rombo'],['square','cuadrado'],0,['its angles may not be right angles','sus ángulos pueden no ser rectos']]], it2=r.pick(Q), yes=it2[2]===1;
  return {q:{en:'Is every '+it2[0][0]+' a '+it2[1][0]+'?',es:'¿Todo '+it2[0][1]+' es un '+it2[1][1]+'?'}, steps:[
    SB.fixed(['Answer:','Respuesta:'],[['yes, always','sí, siempre'],['no, not always','no, no siempre']],yes?0:1,[['Think about what a '+it2[1][0]+' needs.','Piensa en lo que necesita un '+it2[1][1]+'.']],[(yes?'Yes: ':'No: ')+it2[3][0]+'.',(yes?'Sí: ':'No: ')+it2[3][1]+'.'])]};
}

var CFG={"tm": 10, "day": 12, "gk": "g3-", "grade": {"en": "Grade 3", "es": "Grado 3"}, "img": "cumbre-climbing", "trail": {"en": "Shape Quarry", "es": "Cantera de figuras"}, "topic": {"en": "2-D and 3-D figures and quadrilaterals", "es": "Figuras de 2 y 3 dimensiones y cuadriláteros"}, "strategy": {"name": {"en": "Attribute table", "es": "Tabla de atributos"}, "steps": [{"en": "Count the sides and vertices of a flat shape.", "es": "Cuenta los lados y los vértices de una figura plana."}, {"en": "Count the faces, edges and vertices of a solid.", "es": "Cuenta las caras, las aristas y los vértices de un cuerpo geométrico."}, {"en": "Quadrilateral: 4 sides, 4 vertices.", "es": "Cuadrilátero: 4 lados, 4 vértices."}, {"en": "A square is a rectangle and a rhombus too.", "es": "Un cuadrado también es rectángulo y rombo."}, {"en": "Count the faces you cannot see.", "es": "Cuenta las caras que no ves."}]}, "watch": [{"en": "A tilted square is still a square.", "es": "Un cuadrado inclinado sigue siendo cuadrado."}, {"en": "A cube is a solid, not a square.", "es": "Un cubo es un cuerpo geométrico, no un cuadrado."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
