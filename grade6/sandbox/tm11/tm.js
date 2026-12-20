/* Grade 6 · Day 13 Trail marker · Checkbook Canyon · Percent bar graphs and money sense. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var rows=[['Start','Inicio',200]];
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('amt',T({en:'Amount ($)',es:'Cantidad ($)'}),5,100,5,40)+'<div class="seg" id="ty"><button data-v="dep">'+T({en:'Deposit',es:'Depósito'})+'</button><button data-v="chk">'+T({en:'Write a check',es:'Escribir un cheque'})+'</button><button data-v="deb">'+T({en:'Debit card',es:'Tarjeta de débito'})+'</button><button data-v="rs">'+T({en:'Start over',es:'Empezar de nuevo'})+'</button></div><div id="ro" class="readout"></div></div></div>';
  function draw(){ var bal=0, tr=rows.map(function(x,i){ bal+= x[2]; return [T({en:x[0],es:x[1]}), i?(x[2]>0?'+ ':'− ')+SB.money(Math.abs(x[2])):'', SB.money(bal)]; });
    el.querySelector('#v').innerHTML=SB.table([T({en:'Entry',es:'Movimiento'}),T({en:'Amount',es:'Cantidad'}),T({en:'Balance',es:'Saldo'})],tr);
    el.querySelector('#ro').innerHTML=T({en:'Deposit: add. Check or debit card: subtract.',es:'Depósito: suma. Cheque o tarjeta de débito: resta.'})+'<br>'+T({en:'Balance',es:'Saldo'})+': <b class="big">'+SB.money(bal)+'</b>'; }
  el.querySelectorAll('#ty button').forEach(function(b){ b.onclick=function(){ var v=b.getAttribute('data-v'), a=SB.val(el,'amt');
    if(v==='rs') rows=[['Start','Inicio',200]]; else if(rows.length<9) rows.push(v==='dep'?['Deposit','Depósito',a]:v==='chk'?['Check','Cheque',-a]:['Debit card','Tarjeta de débito',-a]); draw(); }; });
  SB.bindSliders(el,['amt'],function(){}); draw();
}
function gen(r){
  if (r.int(0,1)===0){ var st=r.pick([100,150,200,250]), dep=r.pick([20,35,50,60]), ch=r.pick([15,25,40,45]), db=r.pick([12.5,8.25,20,30.75]);
    return {q:{en:'Start: $'+st+'. Deposit $'+dep+', write a check for $'+ch+', then a debit card purchase of $'+n(db)+'.',es:'Inicio: $'+st+'. Depósito de $'+dep+', un cheque de $'+ch+' y luego una compra con tarjeta de débito de $'+n(db)+'.'}, steps:[
      SB.num(['After the deposit: $','Después del depósito: $'],st+dep,[['A deposit is added.','Un depósito se suma.']],['$'+st+' + $'+dep+' = $'+(st+dep),'$'+st+' + $'+dep+' = $'+(st+dep)]),
      SB.num(['After the check: $','Después del cheque: $'],st+dep-ch,[['A check is subtracted.','Un cheque se resta.']],['$'+(st+dep)+' − $'+ch+' = $'+(st+dep-ch),'$'+(st+dep)+' − $'+ch+' = $'+(st+dep-ch)]),
      SB.num(['After the debit card: $','Después de la tarjeta de débito: $'],st+dep-ch-db,[['Debit cards take money right from the account.','Las tarjetas de débito sacan el dinero directo de la cuenta.']],[SB.money(st+dep-ch-db),SB.money(st+dep-ch-db)])]};
  }
  var tot=r.pick([20,40,50,80,200]), p=r.pick([10,20,25,30,40,50]);
  return {q:{en:'A percent bar graph shows that '+p+'% of '+tot+' students chose soccer. How many students is that?',es:'Una gráfica de barra de porcentajes muestra que el '+p+'% de '+tot+' estudiantes escogió fútbol. ¿Cuántos estudiantes son?'}, steps:[
    SB.num(['10% of '+tot+' =','10% de '+tot+' ='],tot/10,[['Divide by 10.','Divide entre 10.']],[String(tot/10),String(tot/10)]),
    SB.num(['Students =','Estudiantes ='],tot*p/100,[[p===25?'25% = [[1~4]].':p+'% = '+p/10+' × 10%.',p===25?'25% = [[1~4]].':p+'% = '+p/10+' × 10%.']],[p+'% of '+tot+' = '+tot*p/100,p+'% de '+tot+' = '+tot*p/100])]};
}

var CFG={"tm": 11, "day": 13, "gk": "g6-", "grade": {"en": "Grade 6", "es": "Grado 6"}, "img": "cumbre-celebrating", "trail": {"en": "Checkbook Canyon", "es": "Cañón de la chequera"}, "topic": {"en": "Percent bar graphs and money sense", "es": "Gráficas de barra de porcentajes y finanzas personales"}, "strategy": {"name": {"en": "Check register", "es": "Registro de cheques"}, "steps": [{"en": "Start with the balance.", "es": "Empieza con el saldo."}, {"en": "Deposit: add. Check, debit card or withdrawal: subtract.", "es": "Depósito: suma. Cheque, tarjeta de débito o retiro: resta."}, {"en": "Keep a running balance on every line.", "es": "Lleva el saldo en cada línea."}, {"en": "Percent bar graph: the parts add to 100%. Number = percent × total.", "es": "Gráfica de barra de porcentajes: las partes suman 100%. Cantidad = porcentaje × total."}, {"en": "Debit uses your own money. Credit is a loan that can charge interest.", "es": "El débito usa tu propio dinero. El crédito es un préstamo que puede cobrar interés."}]}, "watch": [{"en": "A payment is subtracted, never added.", "es": "Un pago se resta, nunca se suma."}, {"en": "Read the question: a percent or a number of people?", "es": "Lee la pregunta: ¿un porcentaje o un número de personas?"}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
