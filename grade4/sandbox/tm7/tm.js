/* Grade 4 · Day 9 Trail marker · Profit Pass · Patterns, tables and money. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('m',T({en:'Rule: 0 = add, 1 = multiply',es:'Regla: 0 = sumar, 1 = multiplicar'}),0,1,1,1)+SB.slider('k',T({en:'By',es:'Por'}),2,9,1,5)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var mul=SB.val(el,'m')===1, k=SB.val(el,'k'), f=function(x){ return mul?x*k:x+k; };
    el.querySelector('#v').innerHTML=SB.table([{en:'Input',es:'Entrada'},{en:'Output',es:'Salida'}],[1,2,3,4].map(function(x){ return [x,f(x)]; }),'big');
    el.querySelector('#ro').innerHTML=T({en:'Rule: ',es:'Regla: '})+'<b class="big">'+T(mul?{en:'multiply by '+k,es:'multiplica por '+k}:{en:'add '+k,es:'suma '+k})+'</b><br>'+T({en:'Check every pair: ',es:'Comprueba cada par: '})+[1,2,3,4].map(function(x){ return x+(mul?' × ':' + ')+k+' = '+f(x); }).join(', '); }
  SB.bindSliders(el,['m','k'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var mul=r.int(0,1)===1, c=r.int(2,9), x0=r.int(1,4), f=function(x){ return mul?x*c:x+c; }, xs=[x0,x0+1,x0+2], miss=r.int(8,12);
    var w=mul?'add '+(f(x0)-x0):'multiply by '+(f(x0)/x0), wes=mul?'suma '+(f(x0)-x0):'multiplica por '+(f(x0)/x0);
    var R=[mul?'multiply by '+c:'add '+c, mul?'multiplica por '+c:'suma '+c];
    var wr=mul?[['add '+(c+1),'suma '+(c+1)],['multiply by '+(c+1),'multiplica por '+(c+1)]]:[['multiply by '+(c+1),'multiplica por '+(c+1)],['add '+(c+1),'suma '+(c+1)]];
    if ((mul && f(x0)-x0===c+1)) wr[0]=['add '+(c+2),'suma '+(c+2)];
    return {q:{en:'Find the rule. Then find the output for '+miss+'.',es:'Halla la regla. Luego halla la salida para '+miss+'.'}, visual:SB.table([{en:'Input',es:'Entrada'},{en:'Output',es:'Salida'}],xs.map(function(x){ return [x,f(x)]; }).concat([[miss,'?']])), steps:[
      SB.pick(r,['The rule is','La regla es'],R,wr,[['Test the rule on EVERY pair, not just the first.','Prueba la regla en CADA par, no solo en el primero.']],[R[0]+' works for every pair.',R[1]+' funciona en cada par.']),
      SB.num(['Output for '+miss+' =','Salida para '+miss+' ='],f(miss),[['Use the rule on '+miss+'.','Usa la regla con '+miss+'.']],[miss+(mul?' × ':' + ')+c+' = '+f(miss),miss+(mul?' × ':' + ')+c+' = '+f(miss)])]};
  }
  if (k===1){ var inc=r.int(8,20)*5, e1=r.int(2,8)*5, e2=r.int(1,4)*5;
    return {q:{en:'A lemonade stand earns '+SB.money(inc)+'. Expenses: cups '+SB.money(e1)+', lemons '+SB.money(e2)+'. Find the profit.',es:'Un puesto de limonada gana '+SB.money(inc)+'. Gastos: vasos '+SB.money(e1)+', limones '+SB.money(e2)+'. Halla la ganancia.'}, steps:[
      SB.num(['Total expenses = $','Gastos totales = $'],e1+e2,[['Add the expenses.','Suma los gastos.']],[e1+' + '+e2+' = '+(e1+e2),e1+' + '+e2+' = '+(e1+e2)]),
      SB.num(['Profit = $','Ganancia = $'],inc-e1-e2,[['Profit = income − expenses.','Ganancia = ingresos − gastos.']],[inc+' − '+(e1+e2)+' = '+(inc-e1-e2),inc+' − '+(e1+e2)+' = '+(inc-e1-e2)])]};
  }
  var L=[[['rent for the stand each month','la renta del puesto cada mes'],0],[['a phone plan that costs the same each month','un plan de teléfono que cuesta lo mismo cada mes'],0],[['lemons: more cups sold, more lemons','limones: más vasos vendidos, más limones'],1],[['paper cups for each drink','vasos de papel para cada bebida'],1],[['a yearly permit fee','una licencia anual'],0],[['electricity that changes with use','la electricidad que cambia según el uso'],1]];
  var it=r.pick(L);
  return {q:{en:'Is this a fixed or a variable expense? '+it[0][0],es:'¿Es un gasto fijo o variable? '+it[0][1]}, steps:[
    SB.fixed(['It is','Es'],[['fixed','fijo'],['variable','variable']],it[1],[['Fixed stays the same each time. Variable changes.','Fijo no cambia. Variable cambia.']],[it[1]?'It changes, so it is variable.':'It stays the same, so it is fixed.',it[1]?'Cambia, así que es variable.':'No cambia, así que es fijo.'])]};
}

var CFG={"tm": 7, "day": 9, "gk": "g4-", "grade": {"en": "Grade 4", "es": "Grado 4"}, "img": "cumbre-planting-flag", "trail": {"en": "Profit Pass", "es": "Paso de ganancias"}, "topic": {"en": "Patterns, tables and money", "es": "Patrones, tablas y dinero"}, "strategy": {"name": {"en": "Rule checker", "es": "Comprobador de reglas"}, "steps": [{"en": "Go from input to output.", "es": "Ve de la entrada a la salida."}, {"en": "Try a rule on the first pair: add? multiply?", "es": "Prueba una regla con el primer par: ¿sumar? ¿multiplicar?"}, {"en": "Check the rule on EVERY pair.", "es": "Comprueba la regla en CADA par."}, {"en": "Use the rule to find the missing value.", "es": "Usa la regla para hallar el valor que falta."}, {"en": "Profit = income − expenses. Fixed expenses stay the same; variable expenses change.", "es": "Ganancia = ingresos − gastos. Los gastos fijos no cambian; los variables cambian."}]}, "watch": [{"en": "\"Add 6\" works for 2 → 8 but not 3 → 12.", "es": "\"Suma 6\" funciona para 2 → 8 pero no para 3 → 12."}, {"en": "Subtract expenses from income. Do not add them.", "es": "Resta los gastos de los ingresos. No los sumes."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
