/* Grade 5 · Day 13 Trail marker · Paycheck Path · Multi-step money problems, taxes and budgets. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('g',T({en:'Gross income ($)',es:'Ingreso bruto ($)'}),200,900,10,400)+SB.slider('t',T({en:'Taxes ($)',es:'Impuestos ($)'}),0,150,5,60)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var g=SB.val(el,'g'), t=SB.val(el,'t');
    el.querySelector('#v').innerHTML=SB.table([{en:'Pay stub',es:'Talón de pago'},'$'],[[{en:'Gross income',es:'Ingreso bruto'},SB.money(g)],[{en:'Taxes',es:'Impuestos'},'− '+SB.money(t)],[{en:'<b>Net income</b>',es:'<b>Ingreso neto</b>'},'<b>'+SB.money(g-t)+'</b>']]);
    el.querySelector('#ro').innerHTML=T({en:'Net = gross − taxes',es:'Neto = bruto − impuestos'})+'<br>'+g+' − '+t+' = <b class="big">'+SB.money(g-t)+'</b><br>'+T({en:'Not ',es:'No '})+SB.money(g+t)+' '+T({en:'(that adds the taxes)',es:'(eso suma los impuestos)'}); }
  SB.bindSliders(el,['g','t'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var g=r.int(30,90)*10, t1=r.int(20,90), t2=r.int(10,60), T2=t1+t2;
    return {q:{en:'Gross income is '+SB.money(g)+'. Taxes are '+SB.money(t1)+' and '+SB.money(t2)+'. Find the net income.',es:'El ingreso bruto es '+SB.money(g)+'. Los impuestos son '+SB.money(t1)+' y '+SB.money(t2)+'. Halla el ingreso neto.'}, steps:[
      SB.num(['Total taxes = $','Impuestos totales = $'],T2,[['Add both taxes.','Suma los dos impuestos.']],[t1+' + '+t2+' = '+T2,t1+' + '+t2+' = '+T2]),
      SB.num(['Net income = $','Ingreso neto = $'],g-T2,[['Net = gross − taxes. Subtract, do not add.','Neto = bruto − impuestos. Resta, no sumes.']],[g+' − '+T2+' = '+(g-T2),g+' − '+T2+' = '+(g-T2)])]};
  }
  if (k===1){ var a=r.int(3,9), b=r.int(4,9), c=r.int(5,a*b-1), sub=r.int(0,1)===1, e=sub?'m = '+a+' × '+b+' − '+c:'m = '+c+' + '+a+' × '+b, v=sub?a*b-c:c+a*b;
    return {q:{en:'Find m. '+e,es:'Halla m. '+e}, steps:[
      SB.num(['First: '+a+' × '+b+' =','Primero: '+a+' × '+b+' ='],a*b,[['Multiply before you add or subtract.','Multiplica antes de sumar o restar.']],[String(a*b),String(a*b)]),
      SB.num(['m =','m ='],v,[[sub?a*b+' − '+c:c+' + '+a*b,sub?a*b+' − '+c:c+' + '+a*b]],['m = '+v,'m = '+v])]};
  }
  var inc=r.int(6,12)*10, e1=r.int(2,5)*10, e2=r.int(1,4)*5, e3=inc-e1-e2+r.pick([0,0,5,-5,10]), E=e1+e2+e3, bal=E===inc;
  return {q:{en:'Income: '+SB.money(inc)+'. Expenses: '+SB.money(e1)+', '+SB.money(e2)+', '+SB.money(e3)+'. Is the budget balanced?',es:'Ingresos: '+SB.money(inc)+'. Gastos: '+SB.money(e1)+', '+SB.money(e2)+', '+SB.money(e3)+'. ¿El presupuesto está equilibrado?'}, steps:[
    SB.num(['Total expenses = $','Gastos totales = $'],E,[['Add every expense.','Suma cada gasto.']],[e1+' + '+e2+' + '+e3+' = '+E,e1+' + '+e2+' + '+e3+' = '+E]),
    SB.fixed(['The budget is','El presupuesto'],[['balanced','está equilibrado'],['not balanced','no está equilibrado']],bal?0:1,[['Balanced means income = expenses.','Equilibrado significa ingresos = gastos.']],[bal?'Income = expenses.':E+' ≠ '+inc,bal?'Ingresos = gastos.':E+' ≠ '+inc])]};
}

var CFG={"tm": 11, "day": 13, "gk": "g5-", "grade": {"en": "Grade 5", "es": "Grado 5"}, "img": "cumbre-celebrating", "trail": {"en": "Paycheck Path", "es": "Sendero del sueldo"}, "topic": {"en": "Multi-step money problems, taxes and budgets", "es": "Problemas de dinero de varios pasos, impuestos y presupuestos"}, "strategy": {"name": {"en": "Pay stub table", "es": "Tabla del talón de pago"}, "steps": [{"en": "Gross income = all the money you earn.", "es": "Ingreso bruto = todo el dinero que ganas."}, {"en": "Add up the taxes taken out.", "es": "Suma los impuestos que se descuentan."}, {"en": "Net income = gross income − taxes.", "es": "Ingreso neto = ingreso bruto − impuestos."}, {"en": "Four taxes: income, payroll, sales, property.", "es": "Cuatro impuestos: sobre la renta, sobre la nómina, sobre las ventas, sobre la propiedad."}, {"en": "Balanced budget: income = expenses. Add every expense.", "es": "Presupuesto equilibrado: ingresos = gastos. Suma cada gasto."}]}, "watch": [{"en": "Subtract taxes. Do not add them to gross income.", "es": "Resta los impuestos. No los sumes al ingreso bruto."}, {"en": "In 40 − 3 × 8, multiply first: 40 − 24 = 16.", "es": "En 40 − 3 × 8, multiplica primero: 40 − 24 = 16."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
