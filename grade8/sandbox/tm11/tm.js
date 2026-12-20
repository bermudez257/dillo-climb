/* Grade 8 · Day 13 Trail marker · Money Mesa · Simple and compound interest, the cost of credit and saving for college. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('p',T({en:'Principal ($)',es:'Capital ($)'}),500,5000,500,1000)+SB.slider('rt',T({en:'Rate (%)',es:'Tasa (%)'}),1,12,1,10)+SB.slider('y',T({en:'Years',es:'Años'}),1,10,1,4)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var P=SB.val(el,'p'), r=SB.val(el,'rt')/100, Y=SB.val(el,'y'), rows=[], cats=[], s=[], c=[];
    for (var t=1;t<=Y;t++){ var sb=P*(1+r*t), cb=P*Math.pow(1+r,t); rows.push([t,SB.money(sb),SB.money(cb),SB.money(cb-sb)]); }
    el.querySelector('#v').innerHTML=SB.table([T({en:'Year',es:'Año'}),T({en:'Simple',es:'Simple'}),T({en:'Compound',es:'Compuesto'}),T({en:'Difference',es:'Diferencia'})],rows);
    el.querySelector('#ro').innerHTML=T({en:'Simple',es:'Simple'})+': I = Prt = '+P+' · '+r+' · '+Y+' = '+SB.money(P*r*Y)+'<br>'+T({en:'Compound',es:'Compuesto'})+': '+P+' · (1 + '+r+')<sup>'+Y+'</sup> = <b>'+SB.money(P*Math.pow(1+r,Y))+'</b>'; }
  SB.bindSliders(el,['p','rt','y'],draw); draw();
}
function gen(r){
  var t=r.int(0,2);
  if (t===0){ var P=r.pick([200,400,500,800,1000,1500,2000]), R=r.pick([2,3,4,5,6,8]), Y=r.int(2,5), I=P*R/100*Y;
    return {q:{en:'$'+SB.comma(P)+' earns '+R+'% simple interest for '+Y+' years.',es:'$'+SB.comma(P)+' gana '+R+'% de interés simple por '+Y+' años.'}, steps:[
      SB.num(['The rate as a decimal =','La tasa como decimal ='],R/100,[['Divide the percent by 100.','Divide el porcentaje entre 100.']],[R+'% = '+R/100,R+'% = '+R/100]),
      SB.num(['Interest I = Prt = $','Interés I = Prt = $'],I,[['Multiply '+P+' · '+R/100+' · '+Y+'.','Multiplica '+P+' · '+R/100+' · '+Y+'.']],['I = $'+SB.comma(I),'I = $'+SB.comma(I)]),
      SB.num(['Balance after '+Y+' years = $','Saldo después de '+Y+' años = $'],P+I,[['Balance = principal + interest.','Saldo = capital + interés.']],['$'+SB.comma(P)+' + $'+SB.comma(I)+' = $'+SB.comma(P+I),'$'+SB.comma(P)+' + $'+SB.comma(I)+' = $'+SB.comma(P+I)])]};
  }
  if (t===1){ var P2=r.pick([1000,2000,500,4000]), R2=r.pick([5,10]), b1=P2*(1+R2/100), b2=Math.round(b1*(1+R2/100)*100)/100;
    return {q:{en:'$'+SB.comma(P2)+' earns '+R2+'% interest compounded yearly.',es:'$'+SB.comma(P2)+' gana '+R2+'% de interés compuesto cada año.'}, steps:[
      SB.num(['Balance after year 1 = $','Saldo después del año 1 = $'],b1,[['Multiply by 1 + '+R2/100+' = '+(1+R2/100)+'.','Multiplica por 1 + '+R2/100+' = '+(1+R2/100)+'.']],[P2+' × '+(1+R2/100)+' = '+SB.money(b1),P2+' × '+(1+R2/100)+' = '+SB.money(b1)]),
      SB.num(['Balance after year 2 = $','Saldo después del año 2 = $'],b2,[['Multiply the NEW balance by '+(1+R2/100)+'. Interest earns interest.','Multiplica el saldo NUEVO por '+(1+R2/100)+'. El interés gana interés.']],[b1+' × '+(1+R2/100)+' = '+SB.money(b2),b1+' × '+(1+R2/100)+' = '+SB.money(b2)]),
      SB.fixed(['Compared with simple interest, the compound balance is','Comparado con el interés simple, el saldo compuesto es'],[['more','mayor'],['the same','igual'],['less','menor']],0,[['Simple would be $'+SB.comma(P2+2*P2*R2/100)+'.','Con interés simple sería $'+SB.comma(P2+2*P2*R2/100)+'.']],['Compound earns more after year 1.','El compuesto gana más después del año 1.'])]};
  }
  var L=r.pick([1000,2000,3000,5000]), mo=r.pick([12,24,36]), pay=Math.ceil(L*(1+r.pick([0.08,0.1,0.12,0.15]))/mo);
  return {q:{en:'A $'+SB.comma(L)+' loan is paid back with '+mo+' monthly payments of $'+pay+'.',es:'Un préstamo de $'+SB.comma(L)+' se paga con '+mo+' pagos mensuales de $'+pay+'.'}, steps:[
    SB.num(['Total paid = $','Total pagado = $'],pay*mo,[['Payment times number of payments.','Pago por número de pagos.']],[pay+' × '+mo+' = $'+SB.comma(pay*mo),pay+' × '+mo+' = $'+SB.comma(pay*mo)]),
    SB.num(['Cost of credit = $','Costo del crédito = $'],pay*mo-L,[['Total paid − amount borrowed.','Total pagado − cantidad prestada.']],['$'+SB.comma(pay*mo)+' − $'+SB.comma(L)+' = $'+SB.comma(pay*mo-L),'$'+SB.comma(pay*mo)+' − $'+SB.comma(L)+' = $'+SB.comma(pay*mo-L)])]};
}

var CFG={"tm": 11, "day": 13, "gk": "g8-", "grade": {"en": "Grade 8", "es": "Grado 8"}, "img": "cumbre-celebrating", "trail": {"en": "Money Mesa", "es": "Meseta del dinero"}, "topic": {"en": "Simple and compound interest, the cost of credit and saving for college", "es": "Interés simple y compuesto, el costo del crédito y el ahorro para la universidad"}, "strategy": {"name": {"en": "Growth table", "es": "Tabla de crecimiento"}, "steps": [{"en": "Change the percent to a decimal: 5% = 0.05.", "es": "Convierte el porcentaje a decimal: 5% = 0.05."}, {"en": "Simple interest I = Prt. The interest is the same every year.", "es": "Interés simple I = Prt. El interés es el mismo cada año."}, {"en": "Compound: multiply by (1 + r) each year. Interest earns interest.", "es": "Compuesto: multiplica por (1 + r) cada año. El interés gana interés."}, {"en": "Balance = principal + interest. Read which one the question wants.", "es": "Saldo = capital + interés. Lee cuál te piden."}, {"en": "Cost of credit = total paid − amount borrowed.", "es": "Costo del crédito = total pagado − cantidad prestada."}]}, "watch": [{"en": "Use 0.05, not 5, for 5%.", "es": "Usa 0.05, no 5, para 5%."}, {"en": "Compound interest grows faster than simple after year 1.", "es": "El interés compuesto crece más rápido que el simple después del año 1."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
