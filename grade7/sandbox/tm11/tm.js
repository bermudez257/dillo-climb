/* Grade 7 · Day 13 Trail marker · Budget Bluff · Graphs, taxes, budgets and interest. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var cats=[['Rent','Renta'],['Food','Comida'],['Savings','Ahorro'],['Other','Otros']];
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('inc',T({en:'Monthly income ($)',es:'Ingreso mensual ($)'}),1000,4000,500,2000)+SB.slider('r',T({en:'Rent (%)',es:'Renta (%)'}),20,45,5,35)+SB.slider('f',T({en:'Food (%)',es:'Comida (%)'}),10,30,5,20)+SB.slider('s',T({en:'Savings (%)',es:'Ahorro (%)'}),5,25,5,15)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var I=SB.val(el,'inc'), p=[SB.val(el,'r'),SB.val(el,'f'),SB.val(el,'s')]; p.push(Math.max(0,100-p[0]-p[1]-p[2]));
    el.querySelector('#v').innerHTML=SB.bars(cats.map(function(c){return T({en:c[0],es:c[1]});}),p,60,10)+'<div class="muted" style="text-align:center">%</div>';
    el.querySelector('#ro').innerHTML=cats.map(function(c,i){return T({en:c[0],es:c[1]})+': '+p[i]+'% × '+SB.comma(I)+' = <b>'+SB.money(I*p[i]/100)+'</b>';}).join('<br>'); }
  SB.bindSliders(el,['inc','r','f','s'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var I=r.pick([1000,1500,2000,2500,3000]), P=r.pick([10,15,20,25,30,35]);
    return {q:{en:'A family budgets '+P+'% of its $'+SB.comma(I)+' monthly income for food. How many dollars is that?',es:'Una familia destina el '+P+'% de su ingreso mensual de $'+SB.comma(I)+' a comida. ¿Cuántos dólares son?'}, steps:[
      SB.num(['10% of $'+SB.comma(I)+' = $','10% de $'+SB.comma(I)+' = $'],I/10,[['Move the decimal point one place left.','Mueve el punto decimal un lugar a la izquierda.']],['$'+SB.comma(I/10),'$'+SB.comma(I/10)]),
      SB.num([P+'% = $',P+'% = $'],I*P/100,[[P+'% is '+(P/10)+' × 10%.',P+'% es '+(P/10)+' × 10%.']],['$'+SB.comma(I*P/100),'$'+SB.comma(I*P/100)])]};
  }
  if (k===1){ var A=r.pick([800,900,1200,1500,2000]), L=r.pick([150,200,300,450,600]);
    return {q:{en:'Assets: $'+SB.comma(A)+'. Liabilities: $'+L+'. Find the net worth.',es:'Activos: $'+SB.comma(A)+'. Pasivos: $'+L+'. Halla el patrimonio neto.'}, steps:[
      SB.fixed(['Net worth =','Patrimonio neto ='],[['assets − liabilities','activos − pasivos'],['assets + liabilities','activos + pasivos']],0,[['Liabilities are what you owe.','Los pasivos son lo que debes.']],['Subtract what you owe.','Resta lo que debes.']),
      SB.num(['Net worth = $','Patrimonio neto = $'],A-L,[[SB.comma(A)+' − '+L,SB.comma(A)+' − '+L]],['$'+SB.comma(A-L),'$'+SB.comma(A-L)])]};
  }
  var pr=r.pick([20,25,40,50,80]), tx=r.pick([5,6,8,10]);
  return {q:{en:'A $'+pr+' item has '+tx+'% sales tax. Find the total cost.',es:'Un artículo de $'+pr+' tiene '+tx+'% de impuesto sobre la venta. Halla el costo total.'}, steps:[
    SB.num(['Tax = $','Impuesto = $'],pr*tx/100,[[tx+'% of '+pr+' = '+tx+' × '+pr+' ÷ 100.',tx+'% de '+pr+' = '+tx+' × '+pr+' ÷ 100.']],['$'+n(pr*tx/100),'$'+n(pr*tx/100)]),
    SB.num(['Total = $','Total = $'],pr*(1+tx/100),[['Sales tax is added.','El impuesto se suma.']],['$'+pr+' + $'+n(pr*tx/100)+' = $'+n(pr*(1+tx/100)),'$'+pr+' + $'+n(pr*tx/100)+' = $'+n(pr*(1+tx/100))])]};
}

var CFG={"tm": 11, "day": 13, "gk": "g7-", "grade": {"en": "Grade 7", "es": "Grado 7"}, "img": "cumbre-celebrating", "trail": {"en": "Budget Bluff", "es": "Risco del presupuesto"}, "topic": {"en": "Graphs, taxes, budgets and interest", "es": "Gráficas, impuestos, presupuestos e interés"}, "strategy": {"name": {"en": "Budget table", "es": "Tabla de presupuesto"}, "steps": [{"en": "Percent of a budget: change the percent to a decimal and multiply.", "es": "Porcentaje de un presupuesto: convierte el porcentaje a decimal y multiplica."}, {"en": "Sales tax is added to the price. Income tax is taken out of pay.", "es": "El impuesto sobre la venta se suma al precio. El impuesto sobre la renta se resta del sueldo."}, {"en": "Net worth = assets − liabilities.", "es": "Patrimonio neto = activos − pasivos."}, {"en": "Simple interest I = Prt. Compound: interest earns interest.", "es": "Interés simple I = Prt. Compuesto: el interés gana interés."}, {"en": "Better deal: compare unit prices.", "es": "Mejor oferta: compara precios unitarios."}]}, "watch": [{"en": "A circle-graph percent is part of the total, not dollars.", "es": "Un porcentaje de la gráfica circular es parte del total, no dólares."}, {"en": "Liabilities are subtracted in net worth.", "es": "En el patrimonio neto los pasivos se restan."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
