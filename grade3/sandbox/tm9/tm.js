/* Grade 3 · Day 11 Trail marker · Perimeter Peak · Perimeter, elapsed time, liquid volume and weight. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('l',T({en:'Length',es:'Largo'}),1,10,1,5)+SB.slider('w',T({en:'Width',es:'Ancho'}),1,8,1,2)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var l=SB.val(el,'l'), w=SB.val(el,'w'), u=34;
    el.querySelector('#v').innerHTML='<svg viewBox="0 0 '+(l*u+60)+' '+(w*u+60)+'" width="'+(l*u+60)+'" height="'+(w*u+60)+'" style="max-width:100%" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="30" width="'+l*u+'" height="'+w*u+'" fill="#fff" stroke="#f28a2e" stroke-width="5"/><text x="'+(30+l*u/2)+'" y="22" text-anchor="middle" font-family="Fredoka" font-size="16">'+l+'</text><text x="'+(30+l*u/2)+'" y="'+(w*u+52)+'" text-anchor="middle" font-family="Fredoka" font-size="16">'+l+'</text><text x="16" y="'+(34+w*u/2)+'" text-anchor="middle" font-family="Fredoka" font-size="16">'+w+'</text><text x="'+(l*u+44)+'" y="'+(34+w*u/2)+'" text-anchor="middle" font-family="Fredoka" font-size="16">'+w+'</text></svg>';
    el.querySelector('#ro').innerHTML=T({en:'Perimeter: add all 4 sides',es:'Perímetro: suma los 4 lados'})+'<br>'+l+' + '+w+' + '+l+' + '+w+' = <b class="big">'+(2*l+2*w)+'</b><br>'+T({en:'Area would be ',es:'El área sería '})+l+' × '+w+' = '+l*w; }
  SB.bindSliders(el,['l','w'],draw); draw();
}
function gen(r){
  var k=r.int(0,2), l=r.int(3,9), w=r.int(1,6); if(l===w) l++;
  if (k===0) return {q:{en:'A rectangle is '+l+' ft long and '+w+' ft wide. Find its perimeter.',es:'Un rectángulo mide '+l+' pies de largo y '+w+' pies de ancho. Halla su perímetro.'}, steps:[
      SB.num(['How many sides does a rectangle have?','¿Cuántos lados tiene un rectángulo?'],4,[['Add all of them, not just the 2 labeled sides.','Súmalos todos, no solo los 2 lados con número.']],['4: '+l+', '+w+', '+l+', '+w,'4: '+l+', '+w+', '+l+', '+w]),
      SB.num(['Perimeter = ___ ft','Perímetro = ___ pies'],2*l+2*w,[[l+' + '+w+' + '+l+' + '+w,l+' + '+w+' + '+l+' + '+w]],[l+' + '+w+' + '+l+' + '+w+' = '+(2*l+2*w),l+' + '+w+' + '+l+' + '+w+' = '+(2*l+2*w)])]};
  if (k===1){ var s=[r.int(2,6),r.int(2,6),r.int(2,6)], m=r.int(2,7), P=s[0]+s[1]+s[2]+m;
    return {q:{en:'A shape has 4 sides. Three sides are '+s.join(' cm, ')+' cm. The perimeter is '+P+' cm. Find the missing side.',es:'Una figura tiene 4 lados. Tres lados miden '+s.join(' cm, ')+' cm. El perímetro es '+P+' cm. Halla el lado que falta.'}, steps:[
      SB.num(['Known sides added =','Suma de los lados conocidos ='],s[0]+s[1]+s[2],[[s.join(' + '),s.join(' + ')]],[s.join(' + ')+' = '+(s[0]+s[1]+s[2]),s.join(' + ')+' = '+(s[0]+s[1]+s[2])]),
      SB.num(['Missing side = ___ cm','Lado que falta = ___ cm'],m,[['Perimeter − known sides.','Perímetro − lados conocidos.']],[P+' − '+(s[0]+s[1]+s[2])+' = '+m,P+' − '+(s[0]+s[1]+s[2])+' = '+m])]};
  }
  var h=r.int(1,11), m0=r.pick([0,5,10,15,20,25,30]), dm=r.pick([10,15,20,25,30,35,40,45]); if(m0+dm>=60) m0=r.pick([0,5,10]); var fmt=function(H,M2){ return H+':'+(M2<10?'0':'')+M2; };
  return {q:{en:'Recess starts at '+fmt(h,m0)+' and ends at '+fmt(h,m0+dm)+'. How many minutes long is recess?',es:'El recreo empieza a las '+fmt(h,m0)+' y termina a las '+fmt(h,m0+dm)+'. ¿Cuántos minutos dura el recreo?'}, visual:SB.nl({min:0,max:60,step:5,lab:15,w:460,pts:[[m0,'#2f4fa2',fmt(h,m0)],[m0+dm,'#f28a2e',fmt(h,m0+dm)]],jumps:[[m0,m0+dm,'#f28a2e','+'+dm]],fmt:function(v){ return v>=60?fmt(h%12+1,v-60):fmt(h,v); }}).html, steps:[
    SB.fixed(['Both times are in the same hour, so I','Las dos horas están en la misma hora, así que'],[['count on the minutes','cuento los minutos hacia adelante'],['add the two times','sumo las dos horas']],0,[['Count on from the start time.','Cuenta hacia adelante desde la hora de inicio.']],['Count on.','Cuenta hacia adelante.']),
    SB.num(['Minutes =','Minutos ='],dm,[[(m0+dm)+' − '+m0,(m0+dm)+' − '+m0]],[dm+' minutes',dm+' minutos'])]};
}

var CFG={"tm": 9, "day": 11, "gk": "g3-", "grade": {"en": "Grade 3", "es": "Grado 3"}, "img": "cumbre-thinking", "trail": {"en": "Perimeter Peak", "es": "Pico del perímetro"}, "topic": {"en": "Perimeter, elapsed time, liquid volume and weight", "es": "Perímetro, tiempo transcurrido, volumen líquido y peso"}, "strategy": {"name": {"en": "Perimeter table", "es": "Tabla del perímetro"}, "steps": [{"en": "Perimeter = the distance around.", "es": "Perímetro = la distancia alrededor."}, {"en": "List every side. A rectangle has 4.", "es": "Escribe cada lado. Un rectángulo tiene 4."}, {"en": "Add all the sides. Write the unit.", "es": "Suma todos los lados. Escribe la unidad."}, {"en": "Missing side: perimeter − the sides you know.", "es": "Lado que falta: perímetro − los lados que conoces."}, {"en": "Elapsed time: count on by hours, then minutes.", "es": "Tiempo transcurrido: cuenta las horas y luego los minutos."}]}, "watch": [{"en": "5 by 2 rectangle: perimeter 14, not 7 or 10.", "es": "Rectángulo de 5 por 2: perímetro 14, no 7 ni 10."}, {"en": "1 hour = 60 minutes.", "es": "1 hora = 60 minutos."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
