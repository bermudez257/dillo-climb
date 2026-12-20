/* Grade 4 · Day 12 Trail marker · Angle Arch · Measuring and finding angles. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('w',T({en:'Whole angle',es:'Ángulo total'}),30,180,5,90)+SB.slider('p',T({en:'Known part',es:'Parte conocida'}),5,175,5,35)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var W=SB.val(el,'w'), P=Math.min(SB.val(el,'p'),W-5), cx=180, cy=170, R=140, pt=function(a,rr){ var t=a*Math.PI/180; return (cx+rr*Math.cos(t)).toFixed(1)+','+(cy-rr*Math.sin(t)).toFixed(1); };
    var s='<svg viewBox="0 0 360 190" width="360" height="190" xmlns="http://www.w3.org/2000/svg"><path d="M'+(cx-R)+' '+cy+' A'+R+' '+R+' 0 0 1 '+(cx+R)+' '+cy+'" fill="none" stroke="#d8cfbb" stroke-width="2"/>';
    for (var a=0;a<=180;a+=10) s+='<line x1="'+pt(a,R).split(',')[0]+'" y1="'+pt(a,R).split(',')[1]+'" x2="'+pt(a,R-(a%30?6:12)).split(',')[0]+'" y2="'+pt(a,R-(a%30?6:12)).split(',')[1]+'" stroke="#9aa6c8"/>';
    s+='<path d="M'+cx+' '+cy+' L'+pt(0,60)+' A60 60 0 0 0 '+pt(P,60)+' Z" fill="#fbb46b" opacity=".8"/><path d="M'+cx+' '+cy+' L'+pt(P,48)+' A48 48 0 0 0 '+pt(W,48)+' Z" fill="#2f4fa2" opacity=".6"/>';
    [0,P,W].forEach(function(a){ s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+pt(a,R).split(',')[0]+'" y2="'+pt(a,R).split(',')[1]+'" stroke="#1c2541" stroke-width="3"/>'; });
    el.querySelector('#v').innerHTML=s+'</svg>';
    el.querySelector('#ro').innerHTML=T({en:'Whole: ',es:'Total: '})+W+'° '+(W===90?T({en:'(right)',es:'(recto)'}):W===180?T({en:'(straight)',es:'(llano)'}):W<90?T({en:'(acute)',es:'(agudo)'}):T({en:'(obtuse)',es:'(obtuso)'}))+'<br>'+T({en:'Known part: ',es:'Parte conocida: '})+P+'°<br>'+T({en:'Missing: ',es:'Falta: '})+W+'° − '+P+'° = <b class="big">'+(W-P)+'°</b>'; }
  SB.bindSliders(el,['w','p'],draw); draw();
}
function gen(r){
  var k=r.int(0,1);
  if (k===0){ var W=r.pick([90,180,r.int(10,17)*10]), P=r.int(2,W/5-1)*5, nm=W===90?['a right angle','un ángulo recto']:W===180?['a straight angle','un ángulo llano']:['an angle of '+W+'°','un ángulo de '+W+'°'];
    return {q:{en:'Two angles together make '+nm[0]+'. One is '+P+'°. Find the other.',es:'Dos ángulos juntos forman '+nm[1]+'. Uno mide '+P+'°. Halla el otro.'}, steps:[
      SB.num(['Whole angle = ___°','Ángulo total = ___°'],W,[['Right angle = 90°. Straight angle = 180°.','Ángulo recto = 90°. Ángulo llano = 180°.']],[W+'°',W+'°']),
      SB.num(['Missing angle = ___°','Ángulo que falta = ___°'],W-P,[['Subtract the known part from the whole.','Resta la parte conocida del total.']],[W+' − '+P+' = '+(W-P),W+' − '+P+' = '+(W-P)])]};
  }
  var a=r.int(2,16)*10+r.pick([0,5]); if(a===90) a=95; var ob=a>90;
  return {q:{en:'A protractor shows two numbers on the ray: '+a+' and '+(180-a)+'. The angle is '+(ob?'obtuse':'acute')+'. What does it measure?',es:'Un transportador muestra dos números en el rayo: '+a+' y '+(180-a)+'. El ángulo es '+(ob?'obtuso':'agudo')+'. ¿Cuánto mide?'}, steps:[
    SB.fixed(['An '+(ob?'obtuse':'acute')+' angle is','Un ángulo '+(ob?'obtuso':'agudo')+' es'],[['less than 90°','menor que 90°'],['more than 90°','mayor que 90°']],ob?1:0,[['Acute is smaller than a right angle.','Agudo es más pequeño que un ángulo recto.']],[ob?'More than 90°.':'Less than 90°.',ob?'Mayor que 90°.':'Menor que 90°.']),
    SB.num(['Measure = ___°','Medida = ___°'],a,[['Pick the number that fits.','Escoge el número que tiene sentido.']],[a+'°',a+'°'])]};
}

var CFG={"tm": 10, "day": 12, "gk": "g4-", "grade": {"en": "Grade 4", "es": "Grado 4"}, "img": "cumbre-climbing", "trail": {"en": "Angle Arch", "es": "Arco de ángulos"}, "topic": {"en": "Measuring and finding angles", "es": "Medir y hallar ángulos"}, "strategy": {"name": {"en": "Missing-part table", "es": "Tabla de la parte que falta"}, "steps": [{"en": "Put the protractor center on the vertex.", "es": "Pon el centro del transportador en el vértice."}, {"en": "Line up one ray with 0.", "es": "Alinea un rayo con el 0."}, {"en": "Read the scale that starts at that 0.", "es": "Lee la escala que empieza en ese 0."}, {"en": "Check: acute &lt; 90°, obtuse &gt; 90°.", "es": "Comprueba: agudo &lt; 90°, obtuso &gt; 90°."}, {"en": "Missing angle = whole − known part. Right = 90°, straight = 180°.", "es": "Ángulo que falta = total − parte conocida. Recto = 90°, llano = 180°."}]}, "watch": [{"en": "An obtuse angle cannot measure 60°: check the scale.", "es": "Un ángulo obtuso no puede medir 60°: revisa la escala."}, {"en": "Subtract to find the missing part. Do not add.", "es": "Resta para hallar la parte que falta. No sumes."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
