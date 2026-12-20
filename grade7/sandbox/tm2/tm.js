/* Grade 7 · Day 3 Trail marker · Unit Rate Rise · Unit rates, constant rate and y = mx + b. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="gv"></div><div class="ctl">'+SB.slider('k',T({en:'Price per pound k ($)',es:'Precio por libra k ($)'}),0.5,5,0.5,3)+SB.slider('b',T({en:'Fee b ($)',es:'Cuota b ($)'}),0,6,1,0)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var k=SB.val(el,'k'), b=SB.val(el,'b'); var rows=[0,1,2,3,4].map(function(x){return [x,SB.money(k*x+b)];});
    el.querySelector('#gv').innerHTML=SB.grid({xr:[0,6],yr:[0,24],w:340,h:320,ystep:2,ylab:4,curves:[{f:function(x){return k*x+b;},dom:[0,6]}],pts:[[1,k+b,'#f28a2e']]}).html+SB.table([T({en:'Pounds',es:'Libras'}),T({en:'Cost',es:'Costo'})],rows);
    el.querySelector('#ro').innerHTML='<b class="big">y = '+n(k)+'x'+(b?' + '+b:'')+'</b><br>'+(b===0?T({en:'Starts at (0, 0): proportional, k = '+n(k)+'.',es:'Empieza en (0, 0): proporcional, k = '+n(k)+'.'}):T({en:'Starts at $'+b+': not proportional.',es:'Empieza en $'+b+': no es proporcional.'})); }
  SB.bindSliders(el,['k','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var u=r.pick([2,3,4,5,6,7,8,1.5,2.5]), q=r.pick([2,3,4,5,6]), tot=u*q, it=r.pick([['pounds','libras','pound','libra'],['tickets','boletos','ticket','boleto'],['bags','bolsas','bag','bolsa']]);
    return {q:{en:'$'+n(tot)+' for '+q+' '+it[0]+'. Find the unit price.',es:'$'+n(tot)+' por '+q+' '+it[1]+'. Halla el precio unitario.'}, steps:[
      SB.pick(r,['Which division?','¿Qué división?'],n(tot)+' ÷ '+q,[q+' ÷ '+n(tot),n(tot)+' × '+q],[['Dollars per '+it[2]+': dollars on top.','Dólares por '+it[3]+': los dólares arriba.']],['Dollars ÷ '+it[0]+'.','Dólares ÷ '+it[1]+'.']),
      SB.num(['Unit price = $','Precio unitario = $'],u,[[n(tot)+' ÷ '+q,n(tot)+' ÷ '+q]],['$'+n(u)+' per '+it[2],'$'+n(u)+' por '+it[3]])]};
  }
  if (k===1){ var kk=r.pick([2,3,4,5,1.5,2.5]), x0=r.pick([2,4,6]); var xs=[x0,2*x0,3*x0];
    return {q:{en:'The table shows a proportional relationship. Find k and write the equation.',es:'La tabla muestra una relación proporcional. Halla k y escribe la ecuación.'}, visual:SB.table(['x','y'],xs.map(function(x){return [x,n(kk*x)];})), steps:[
      SB.num(['k = [[y~x]] =','k = [[y~x]] ='],kk,[['Divide any y by its x: '+n(kk*x0)+' ÷ '+x0+'.','Divide cualquier y entre su x: '+n(kk*x0)+' ÷ '+x0+'.']],['k = '+n(kk*x0)+' ÷ '+x0+' = '+n(kk),'k = '+n(kk*x0)+' ÷ '+x0+' = '+n(kk)]),
      SB.pick(r,['The equation is','La ecuación es'],'y = '+n(kk)+'x',['y = x + '+n(kk),'x = '+n(kk)+'y','y = '+n(kk*x0)+'x'],[['Proportional: y = kx.','Proporcional: y = kx.']],['y = '+n(kk)+'x','y = '+n(kk)+'x'])]};
  }
  var sp=r.pick([30,40,45,50,60,65]), t=r.pick([2,3,4,1.5,2.5]);
  return {q:{en:'A car drives at '+sp+' miles per hour for '+n(t)+' hours. How far does it go?',es:'Un carro va a '+sp+' millas por hora durante '+n(t)+' horas. ¿Qué distancia recorre?'}, steps:[
    SB.pick(r,['Which formula?','¿Qué fórmula?'],'d = rt',['d = r + t','d = [[r~t]]'],[['Distance = rate × time.','Distancia = rapidez × tiempo.']],['d = rt','d = rt']),
    SB.num(['d = '+sp+' × '+n(t)+' =','d = '+sp+' × '+n(t)+' ='],sp*t,[['Multiply: '+sp+' × '+Math.floor(t)+(t%1?' + half of '+sp:'')+'.','Multiplica: '+sp+' × '+Math.floor(t)+(t%1?' + la mitad de '+sp:'')+'.']],[n(sp*t)+' miles',n(sp*t)+' millas'])]};
}

var CFG={"tm": 2, "day": 3, "gk": "g7-", "grade": {"en": "Grade 7", "es": "Grado 7"}, "img": "cumbre-climbing", "trail": {"en": "Unit Rate Rise", "es": "Subida de la tasa unitaria"}, "topic": {"en": "Unit rates, constant rate and y = mx + b", "es": "Tasas unitarias, razón constante y y = mx + b"}, "strategy": {"name": {"en": "Unit-rate table", "es": "Tabla de tasa unitaria"}, "steps": [{"en": "Write the rate as a fraction with the \"per\" unit on the bottom.", "es": "Escribe la tasa como fracción con la unidad del \"por\" abajo."}, {"en": "Unit rate: divide so the bottom is 1. $12 for 4 lb → $3 per lb.", "es": "Tasa unitaria: divide para que abajo quede 1. $12 por 4 lb → $3 por lb."}, {"en": "Constant of proportionality k = [[y~x]]. Proportional: y = kx.", "es": "Constante de proporcionalidad k = [[y~x]]. Proporcional: y = kx."}, {"en": "A start value or fee makes it y = mx + b (not proportional).", "es": "Un valor inicial o una cuota hace que sea y = mx + b (no proporcional)."}, {"en": "Distance: d = rt.", "es": "Distancia: d = rt."}]}, "watch": [{"en": "Divide the right way: dollars ÷ pounds gives dollars per pound.", "es": "Divide en el orden correcto: dólares ÷ libras da dólares por libra."}, {"en": "y = 3x + 2 is a line but not proportional.", "es": "y = 3x + 2 es una recta, pero no es proporcional."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
