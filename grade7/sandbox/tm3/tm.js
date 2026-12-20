/* Grade 7 · Day 4 Trail marker · Percent Peak · Percent problems and percent change. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('w',T({en:'Number',es:'Número'}),20,200,10,80)+SB.slider('p',T({en:'Percent',es:'Porcentaje'}),5,100,5,25)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var W=SB.val(el,'w'), P=SB.val(el,'p'), part=W*P/100;
    var s='<svg viewBox="0 0 520 110" width="520" height="110" xmlns="http://www.w3.org/2000/svg" style="max-width:100%">';
    for (var i=0;i<10;i++) s+='<rect x="'+(10+i*50)+'" y="20" width="50" height="40" fill="'+(i<Math.floor(P/10)?'#f28a2e':'#fff')+'" stroke="#1c2541" stroke-width="2"/><text x="'+(35+i*50)+'" y="46" font-size="13" text-anchor="middle" font-family="Lexend">'+n(W/10)+'</text>';
    if (P%10) s+='<rect x="'+(10+Math.floor(P/10)*50)+'" y="20" width="'+(P%10*5)+'" height="40" fill="#f28a2e" opacity=".55"/>';
    s+='<text x="10" y="84" font-size="13" font-family="Lexend">0%</text><text x="510" y="84" font-size="13" text-anchor="end" font-family="Lexend">100% = '+W+'</text></svg>';
    el.querySelector('#v').innerHTML=s;
    el.querySelector('#ro').innerHTML='10% '+T({en:'of',es:'de'})+' '+W+' = '+n(W/10)+'<br>5% = '+n(W/20)+'<br>'+P+'% '+T({en:'of',es:'de'})+' '+W+' = <b class="big">'+n(part)+'</b><br>'+T({en:'Discount',es:'Descuento'})+': '+W+' − '+n(part)+' = '+n(W-part)+' · '+T({en:'Markup',es:'Aumento'})+': '+W+' + '+n(part)+' = '+n(W+part); }
  SB.bindSliders(el,['w','p'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var W=r.pick([20,40,60,80,120,140,160,200]), P=r.pick([15,20,25,30,35]);
    return {q:{en:'Find '+P+'% of '+W+'.',es:'Halla el '+P+'% de '+W+'.'}, steps:[
      SB.num(['10% of '+W+' =','10% de '+W+' ='],W/10,[['Move the decimal point one place left.','Mueve el punto decimal un lugar a la izquierda.']],['10% = '+n(W/10),'10% = '+n(W/10)]),
      SB.num([P+'% of '+W+' =',P+'% de '+W+' ='],W*P/100,[[P+'% = '+(P>=20?Math.floor(P/10)+' × 10%':'')+(P%10?(P>=20?' + ':'10% + ')+'5%':''),P+'% = '+(P>=20?Math.floor(P/10)+' × 10%':'')+(P%10?(P>=20?' + ':'10% + ')+'5%':'')]],[P+'% of '+W+' = '+n(W*P/100),P+'% de '+W+' = '+n(W*P/100)])]};
  }
  if (k===1){ var o=r.pick([20,25,40,50,60,80]), P2=r.pick([10,20,25,50]), up=r.int(0,1)===1, nw=up?o*(1+P2/100):o*(1-P2/100);
    return {q:{en:'A price changes from $'+o+' to $'+n(nw)+'. Find the percent change.',es:'Un precio cambia de $'+o+' a $'+n(nw)+'. Halla el cambio porcentual.'}, steps:[
      SB.num(['Amount of change = $','Cantidad del cambio = $'],Math.abs(nw-o),[['Subtract the smaller from the larger.','Resta el menor del mayor.']],['$'+n(Math.abs(nw-o)),'$'+n(Math.abs(nw-o))]),
      SB.num(['Percent change (%) =','Cambio porcentual (%) ='],P2,[['Divide by the ORIGINAL price $'+o+', then × 100.','Divide entre el precio ORIGINAL $'+o+' y luego × 100.']],['[['+n(Math.abs(nw-o))+'~'+o+']] = '+P2+'%','[['+n(Math.abs(nw-o))+'~'+o+']] = '+P2+'%']),
      SB.fixed(['Increase or decrease?','¿Aumento o disminución?'],[['increase','aumento'],['decrease','disminución']],up?0:1,[['Did the price go up or down?','¿El precio subió o bajó?']],[P2+'% '+(up?'increase':'decrease'),(up?'aumento':'disminución')+' del '+P2+'%'])]};
  }
  var pr=r.pick([40,60,80,120]), d=r.pick([25,50,10,20]), sale=pr*(1-d/100);
  return {q:{en:'A $'+pr+' jacket is '+d+'% off. Find the sale price.',es:'Una chaqueta de $'+pr+' tiene '+d+'% de descuento. Halla el precio de oferta.'}, steps:[
    SB.num(['Discount = $','Descuento = $'],pr*d/100,[[d+'% of '+pr+'.',d+'% de '+pr+'.']],['$'+n(pr*d/100),'$'+n(pr*d/100)]),
    SB.num(['Sale price = $','Precio de oferta = $'],sale,[['Subtract the discount.','Resta el descuento.']],['$'+pr+' − $'+n(pr*d/100)+' = $'+n(sale),'$'+pr+' − $'+n(pr*d/100)+' = $'+n(sale)])]};
}

var CFG={"tm": 3, "day": 4, "gk": "g7-", "grade": {"en": "Grade 7", "es": "Grado 7"}, "img": "cumbre-planting-flag", "trail": {"en": "Percent Peak", "es": "Pico del porcentaje"}, "topic": {"en": "Percent problems and percent change", "es": "Problemas de porcentaje y cambio porcentual"}, "strategy": {"name": {"en": "Percent benchmark table", "es": "Tabla de porcentajes de referencia"}, "steps": [{"en": "10% = move the decimal point one place left. 5% = half of 10%.", "es": "10% = mueve el punto decimal un lugar a la izquierda. 5% = la mitad del 10%."}, {"en": "Build other percents: 15% = 10% + 5%. 25% = [[1~4]].", "es": "Arma otros porcentajes: 15% = 10% + 5%. 25% = [[1~4]]."}, {"en": "Discount: subtract. Tax, tip, markup: add.", "es": "Descuento: resta. Impuesto, propina, aumento: suma."}, {"en": "Percent change = [[change~original]] × 100.", "es": "Cambio porcentual = [[cambio~original]] × 100."}, {"en": "Two changes? Do them one at a time, in order.", "es": "¿Dos cambios? Hazlos uno a la vez, en orden."}]}, "watch": [{"en": "Divide the change by the <b>original</b> amount, not the new one.", "es": "Divide el cambio entre la cantidad <b>original</b>, no la nueva."}, {"en": "Read the question: discount or sale price?", "es": "Lee la pregunta: ¿descuento o precio de oferta?"}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
