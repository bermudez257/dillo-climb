/* Grade 5 · Day 12 Trail marker · Graph Gulch · Solving problems with data displays. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'Hikes',es:'Caminatas'}),0,20,2,12)+SB.slider('b',T({en:'Swims',es:'Nados'}),0,20,2,8)+SB.slider('c',T({en:'Bikes',es:'Bicis'}),0,20,2,6)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b'), c=SB.val(el,'c');
    el.querySelector('#v').innerHTML=SB.bars([{en:'Hike',es:'Caminar'},{en:'Swim',es:'Nadar'},{en:'Bike',es:'Bici'}],[a,b,c],20,2);
    el.querySelector('#ro').innerHTML=T({en:'In all: ',es:'En total: '})+a+' + '+b+' + '+c+' = <b class="big">'+(a+b+c)+'</b><br>'+T({en:'Hike − Swim: ',es:'Caminar − Nadar: '})+a+' − '+b+' = <b>'+(a-b)+'</b><br>'+T({en:'Scale: each line is 2.',es:'Escala: cada línea vale 2.'}); }
  SB.bindSliders(el,['a','b','c'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var v=[r.int(2,9)*2,r.int(1,9)*2,r.int(1,9)*2]; while(v[1]===v[0]) v[1]=r.int(1,9)*2;
    var cats=[{en:'Red',es:'Rojo'},{en:'Blue',es:'Azul'},{en:'Green',es:'Verde'}], i=v[0]>v[1]?0:1, j=1-i;
    return {q:{en:'How many more votes did '+cats[i].en+' get than '+cats[j].en+'?',es:'¿Cuántos votos más recibió '+cats[i].es+' que '+cats[j].es+'?'}, visual:SB.bars(cats,v,20,2,{w:360,h:220}), steps:[
      SB.fixed(['"How many more" means','"Cuántos más" significa'],[['subtract','restar'],['add','sumar'],['multiply','multiplicar']],0,[['Compare two amounts: find the difference.','Compara dos cantidades: halla la diferencia.']],['Subtract the smaller from the larger.','Resta el menor del mayor.']),
      SB.num(['Difference =','Diferencia ='],v[i]-v[j],[['Read each bar on the scale (each line is 2).','Lee cada barra en la escala (cada línea vale 2).']],[v[i]+' − '+v[j]+' = '+(v[i]-v[j]),v[i]+' − '+v[j]+' = '+(v[i]-v[j])])]};
  }
  if (k===1){ var s=r.int(2,7), L=[]; while(L.length<4){ var x=r.int(0,9); if(L.indexOf(x)<0) L.push(x); } L.sort();
    return {q:{en:'The stem-and-leaf plot shows scores. Stem '+s+' | leaves '+L.join(' ')+'. What is the greatest score?',es:'El diagrama de tallo y hojas muestra puntajes. Tallo '+s+' | hojas '+L.join(' ')+'. ¿Cuál es el puntaje mayor?'}, visual:SB.table([{en:'Stem',es:'Tallo'},{en:'Leaf',es:'Hojas'}],[[s,L.join(' ')]]), steps:[
      SB.fixed(['The stem '+s+' is the','El tallo '+s+' es el dígito de las'],[['tens digit','decenas'],['ones digit','unidades']],0,[['Key: '+s+' | '+L[0]+' = '+s+L[0]+'.','Clave: '+s+' | '+L[0]+' = '+s+L[0]+'.']],['Tens digit.','Decenas.']),
      SB.num(['Greatest score =','Puntaje mayor ='],s*10+L[3],[['Use the greatest leaf with the stem.','Usa la hoja mayor con el tallo.']],[s+' | '+L[3]+' = '+(s*10+L[3]),s+' | '+L[3]+' = '+(s*10+L[3])])]};
  }
  var f=[r.int(3,12),r.int(3,12),r.int(3,12)], t=f[0]+f[1]+f[2];
  return {q:{en:'The frequency table shows how many students chose each trail. How many students in all?',es:'La tabla de frecuencias muestra cuántos estudiantes eligieron cada sendero. ¿Cuántos estudiantes en total?'}, visual:SB.table([{en:'Trail',es:'Sendero'},{en:'Frequency',es:'Frecuencia'}],[['A',f[0]],['B',f[1]],['C',f[2]]]), steps:[
    SB.fixed(['"In all" means','"En total" significa'],[['add','sumar'],['subtract','restar'],['count the rows','contar las filas']],0,[['Put all the groups together.','Junta todos los grupos.']],['Add every frequency.','Suma cada frecuencia.']),
    SB.num(['Total =','Total ='],t,[[f.join(' + '),f.join(' + ')]],[f.join(' + ')+' = '+t,f.join(' + ')+' = '+t])]};
}

var CFG={"tm": 10, "day": 12, "gk": "g5-", "grade": {"en": "Grade 5", "es": "Grado 5"}, "img": "cumbre-climbing", "trail": {"en": "Graph Gulch", "es": "Barranca de las gráficas"}, "topic": {"en": "Solving problems with data displays", "es": "Resolver problemas con representaciones de datos"}, "strategy": {"name": {"en": "Read the display table", "es": "Tabla de leer la gráfica"}, "steps": [{"en": "Read the title, labels and scale.", "es": "Lee el título, las etiquetas y la escala."}, {"en": "Find the numbers you need.", "es": "Busca los números que necesitas."}, {"en": "\"In all\" → add. \"How many more\" → subtract.", "es": "\"En total\" → suma. \"Cuántos más\" → resta."}, {"en": "Stem-and-leaf: stem = tens, leaf = ones. 3 | 6 = 36.", "es": "Tallo y hojas: tallo = decenas, hoja = unidades. 3 | 6 = 36."}, {"en": "Two steps? Do step 1, then step 2.", "es": "¿Dos pasos? Haz el paso 1 y luego el paso 2."}]}, "watch": [{"en": "Count dots for \"how many values\". Add values for a total.", "es": "Cuenta puntos para \"cuántos valores\". Suma valores para un total."}, {"en": "Check the scale: one square may be worth 2.", "es": "Revisa la escala: un cuadrito puede valer 2."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
