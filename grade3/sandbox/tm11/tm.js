/* Grade 3 · Day 13 Trail marker · Market Mesa · Data displays, coins and bills, income and saving. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('q',T({en:'Quarters (25¢)',es:'Monedas de 25¢'}),0,4,1,2)+SB.slider('d',T({en:'Dimes (10¢)',es:'Monedas de 10¢'}),0,5,1,1)+SB.slider('n',T({en:'Nickels (5¢)',es:'Monedas de 5¢'}),0,5,1,0)+SB.slider('p',T({en:'Pennies (1¢)',es:'Monedas de 1¢'}),0,5,1,3)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var c=[SB.val(el,'q'),SB.val(el,'d'),SB.val(el,'n'),SB.val(el,'p')], v=[25,10,5,1], col=['#9aa6c8','#c9cfdd','#b7bcc8','#d08a4a'], rad=[24,17,20,16], s='', run=0, cnt=[];
    for (var i=0;i<4;i++) for (var j=0;j<c[i];j++){ run+=v[i]; cnt.push(run); s+='<svg width="'+(rad[i]*2+6)+'" height="56" style="vertical-align:middle" xmlns="http://www.w3.org/2000/svg"><circle cx="'+(rad[i]+3)+'" cy="28" r="'+rad[i]+'" fill="'+col[i]+'" stroke="#1c2541" stroke-width="2"/><text x="'+(rad[i]+3)+'" y="33" text-anchor="middle" font-family="Fredoka" font-size="13">'+v[i]+'¢</text></svg>'; }
    el.querySelector('#v').innerHTML='<div style="padding:10px">'+(s||'—')+'</div>';
    el.querySelector('#ro').innerHTML=T({en:'Count from the greatest: ',es:'Cuenta desde la mayor: '})+(cnt.join(', ')||'0')+'<br>'+T({en:'Total: ',es:'Total: '})+'<b class="big">'+run+'¢</b>'; }
  SB.bindSliders(el,['q','d','n','p'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var q=r.int(1,3), d=r.int(1,4), p=r.int(0,4), tot=q*25+d*10+p;
    return {q:{en:'How much money? '+q+' quarter'+(q>1?'s':'')+', '+d+' dime'+(d>1?'s':'')+(p?', '+p+' penn'+(p>1?'ies':'y'):''),es:'¿Cuánto dinero? '+q+' moneda'+(q>1?'s':'')+' de 25¢, '+d+' de 10¢'+(p?', '+p+' de 1¢':'')}, steps:[
      SB.num(['Quarters first: '+q+' × 25 = ___¢','Primero las de 25¢: '+q+' × 25 = ___¢'],q*25,[['Count by 25s.','Cuenta de 25 en 25.']],[q*25+'¢',q*25+'¢']),
      SB.num(['Total = ___¢','Total = ___¢'],tot,[['Then count on by 10s'+(p?', then by 1s.':'.'),'Luego cuenta de 10 en 10'+(p?' y de 1 en 1.':'.')]],[tot+'¢',tot+'¢'])]};
  }
  if (k===1){ var key=r.pick([2,5,10]), st=r.int(2,6);
    return {q:{en:'In a pictograph, each ★ = '+key+' votes. Pizza has '+st+' stars. How many votes for pizza?',es:'En una pictografía, cada ★ = '+key+' votos. Pizza tiene '+st+' estrellas. ¿Cuántos votos tiene pizza?'}, visual:'<div style="font-size:28px;color:#f28a2e;padding:8px">'+Array(st+1).join('★')+'</div>', steps:[
      SB.fixed(['Each star is worth','Cada estrella vale'],[String(key),'1',String(st)].filter(function(x,i,s){ return s.indexOf(x)===i; }),0,[['Read the key.','Lee la clave.']],['★ = '+key,'★ = '+key]),
      SB.num(['Votes =','Votos ='],st*key,[[st+' × '+key,st+' × '+key]],[st+' × '+key+' = '+st*key,st+' × '+key+' = '+st*key])]};
  }
  var stp=r.pick([2,5]), v=[r.int(1,8)*stp,r.int(1,8)*stp,r.int(1,8)*stp]; while(v[1]===v[0]) v[1]=r.int(1,8)*stp; var i=v[0]>v[1]?0:1, j=1-i, cats=[{en:'Dogs',es:'Perros'},{en:'Cats',es:'Gatos'},{en:'Fish',es:'Peces'}];
  return {q:{en:'How many more students chose '+cats[i].en+' than '+cats[j].en+'?',es:'¿Cuántos estudiantes más eligieron '+cats[i].es+' que '+cats[j].es+'?'}, visual:SB.bars(cats,v,8*stp,stp,{w:360,h:220}), steps:[
    SB.num(['Each grid line counts by','Cada línea cuenta de'],stp,[['Read the numbers on the side.','Lee los números del lado.']],['The scale counts by '+stp+'.','La escala cuenta de '+stp+' en '+stp+'.']),
    SB.num(['How many more =','Cuántos más ='],v[i]-v[j],[['"How many more" means subtract.','"Cuántos más" significa restar.']],[v[i]+' − '+v[j]+' = '+(v[i]-v[j]),v[i]+' − '+v[j]+' = '+(v[i]-v[j])])]};
}

var CFG={"tm": 11, "day": 13, "gk": "g3-", "grade": {"en": "Grade 3", "es": "Grado 3"}, "img": "cumbre-celebrating", "trail": {"en": "Market Mesa", "es": "Meseta del mercado"}, "topic": {"en": "Data displays, coins and bills, income and saving", "es": "Gráficas de datos, monedas y billetes, ingresos y ahorro"}, "strategy": {"name": {"en": "Money table", "es": "Tabla del dinero"}, "steps": [{"en": "Count from the greatest value.", "es": "Cuenta desde el valor mayor."}, {"en": "Quarter 25¢, dime 10¢, nickel 5¢, penny 1¢.", "es": "Moneda de 25¢, de 10¢, de 5¢ y de 1¢."}, {"en": "Graphs: read the scale. It may count by 2 or 5.", "es": "Gráficas: lee la escala. Puede contar de 2 en 2 o de 5 en 5."}, {"en": "Pictograph: use the key. 1 star may be 2.", "es": "Pictografía: usa la clave. 1 estrella puede valer 2."}, {"en": "Saving: keep money for later. Credit: borrowed money you pay back.", "es": "Ahorrar: guardar dinero para después. Crédito: dinero prestado que devuelves."}]}, "watch": [{"en": "4 stars × 2 = 8, not 4.", "es": "4 estrellas × 2 = 8, no 4."}, {"en": "Count cents, not coins.", "es": "Cuenta centavos, no monedas."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
