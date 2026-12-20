/* Grade 4 · Day 8 Trail marker · Quotient Cove · Dividing and multi-step problems. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('d',T({en:'Divisor',es:'Divisor'}),2,9,1,4)+SB.slider('n',T({en:'Dividend',es:'Dividendo'}),100,999,1,852)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var d=SB.val(el,'d'), N=SB.val(el,'n'), s=String(N), rem=0, q='', rows=[];
    for (var i=0;i<s.length;i++){ var cur=rem*10+(+s[i]), qd=Math.floor(cur/d); rem=cur-qd*d; q+=qd; rows.push([[{en:'hundreds',es:'centenas'},{en:'tens',es:'decenas'},{en:'ones',es:'unidades'}][i],cur+' ÷ '+d+' = '+qd+(rem?' R'+rem:'')]); }
    el.querySelector('#v').innerHTML=SB.table([{en:'Place',es:'Lugar'},{en:'Divide',es:'Divide'}],rows);
    el.querySelector('#ro').innerHTML=SB.comma(N)+' ÷ '+d+' = <b class="big">'+(+q)+(rem?' R'+rem:'')+'</b><br>'+T({en:'Check: ',es:'Comprueba: '})+d+' × '+(+q)+(rem?' + '+rem:'')+' = '+SB.comma(N); }
  SB.bindSliders(el,['d','n'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k<2){ var d=r.int(3,9), q=k===0?r.int(101,309):r.int(112,999), rm=k===1?r.int(1,d-1):0; if(k===0){ q=Math.floor(q/100)*100+r.int(1,9); } var N=d*q+rm;
    return {q:{en:'Find '+SB.comma(N)+' ÷ '+d+'.',es:'Halla '+SB.comma(N)+' ÷ '+d+'.'}, steps:[
      SB.num(['Quotient (whole part) =','Cociente (parte entera) ='],q,[['Divide one place at a time. If a place is too small, write 0 in the quotient.','Divide un lugar a la vez. Si un lugar es muy pequeño, escribe 0 en el cociente.']],[d+' × '+q+' = '+SB.comma(d*q),d+' × '+q+' = '+SB.comma(d*q)]),
      SB.num(['Remainder =','Residuo ='],rm,[['What is left? It must be less than '+d+'.','¿Cuánto queda? Debe ser menor que '+d+'.']],[SB.comma(N)+' − '+SB.comma(d*q)+' = '+rm,SB.comma(N)+' − '+SB.comma(d*q)+' = '+rm])]};
  }
  var b=r.int(3,8), per=r.int(6,12), e=r.int(2,per);
  return {q:{en:'Ana has '+b+' boxes of '+per+' crayons. She gives away '+e+' crayons. Which equation shows c, the crayons left?',es:'Ana tiene '+b+' cajas de '+per+' crayones. Regala '+e+' crayones. ¿Qué ecuación muestra c, los crayones que quedan?'}, steps:[
    SB.pick(r,['Equation:','Ecuación:'],'c = '+b+' × '+per+' − '+e,['c = '+b+' + '+per+' − '+e,'c = '+e+' − '+b+' × '+per,'c = '+b+' × '+per+' + '+e],[['First find all the crayons, then take away what she gives.','Primero halla todos los crayones y luego quita los que regala.']],['c = '+b+' × '+per+' − '+e,'c = '+b+' × '+per+' − '+e]),
    SB.num(['c =','c ='],b*per-e,[[b+' × '+per+' = '+b*per,b+' × '+per+' = '+b*per]],[b*per+' − '+e+' = '+(b*per-e),b*per+' − '+e+' = '+(b*per-e)])]};
}

var CFG={"tm": 6, "day": 8, "gk": "g4-", "grade": {"en": "Grade 4", "es": "Grado 4"}, "img": "cumbre-climbing", "trail": {"en": "Quotient Cove", "es": "Caleta de cocientes"}, "topic": {"en": "Dividing and multi-step problems", "es": "Dividir y problemas de varios pasos"}, "strategy": {"name": {"en": "Place-value division table", "es": "Tabla de división por lugares"}, "steps": [{"en": "Divide the biggest place first.", "es": "Divide primero el lugar más grande."}, {"en": "Write the digit in the quotient. Multiply and subtract.", "es": "Escribe el dígito en el cociente. Multiplica y resta."}, {"en": "Bring down the next digit. If it is too small, write 0.", "es": "Baja el siguiente dígito. Si es muy pequeño, escribe 0."}, {"en": "The remainder must be less than the divisor.", "es": "El residuo debe ser menor que el divisor."}, {"en": "Multi-step: draw a strip diagram and write an equation with a letter.", "es": "Varios pasos: dibuja un diagrama de tiras y escribe una ecuación con una letra."}]}, "watch": [{"en": "1,624 ÷ 8 = 203, not 23. Keep the 0.", "es": "1,624 ÷ 8 = 203, no 23. Deja el 0."}, {"en": "57 ÷ 6 = 9 R3, not 8 R9.", "es": "57 ÷ 6 = 9 R3, no 8 R9."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
