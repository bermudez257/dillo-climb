/* Grade 5 · Day 4 Trail marker · Product Prairie · Multiplying whole numbers and decimals. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'Tenths in the first factor',es:'Décimos del primer factor'}),1,10,1,3)+SB.slider('b',T({en:'Tenths in the second factor',es:'Décimos del segundo factor'}),1,10,1,6)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b'), p=a*b;
    el.querySelector('#v').innerHTML=SB.cells(10,10,function(i,j){ return i<a&&j<b?'#f28a2e':(i<a?'#fde3c8':(j<b?'#dbe3f7':null)); },{d:30});
    el.querySelector('#ro').innerHTML=(a/10)+' × '+(b/10)+'<br>'+a+' × '+b+' = '+p+' '+T({en:'(dark squares)',es:'(cuadritos oscuros)'})+'<br>'+T({en:'2 decimal places → ',es:'2 lugares decimales → '})+'<b class="big">'+(p/100).toFixed(2)+'</b><br>'+T({en:'Each small square is 0.01.',es:'Cada cuadrito es 0.01.'}); }
  SB.bindSliders(el,['a','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,1);
  if (k===0){ var a=r.int(112,489), b=r.int(12,39), o=b%10||3, t=Math.floor(b/10); b=t*10+o;
    return {q:{en:'Find '+SB.comma(a)+' × '+b+'.',es:'Halla '+SB.comma(a)+' × '+b+'.'}, steps:[
      SB.num([a+' × '+o+' =',a+' × '+o+' ='],a*o,[['Multiply by the ones digit first.','Multiplica primero por el dígito de las unidades.']],[SB.comma(a*o),SB.comma(a*o)]),
      SB.num([a+' × '+(t*10)+' =',a+' × '+(t*10)+' ='],a*t*10,[['The tens row ends in 0: '+a+' × '+t+' × 10.','La fila de las decenas termina en 0: '+a+' × '+t+' × 10.']],[SB.comma(a*t*10),SB.comma(a*t*10)]),
      SB.num(['Product =','Producto ='],a*b,[['Add the two partial products.','Suma los dos productos parciales.']],[SB.comma(a*o)+' + '+SB.comma(a*t*10)+' = '+SB.comma(a*b),SB.comma(a*o)+' + '+SB.comma(a*t*10)+' = '+SB.comma(a*b)])]};
  }
  var a3=r.int(2,9), b3=r.int(2,9), pl=r.pick([[1,0],[1,1],[2,0]]), w=r.int(1,4);
  var A=w*10+a3; if(pl[0]===2) A=w*100+a3*10+r.int(1,9);
  var x=A/Math.pow(10,pl[0]), y=b3/Math.pow(10,pl[1]), pr=Math.round(x*y*1e6)/1e6, P=pl[0]+pl[1];
  return {q:{en:'Find '+x+' × '+y+'.',es:'Halla '+x+' × '+y+'.'}, steps:[
    SB.num(['Multiply as whole numbers: '+A+' × '+b3+' =','Multiplica como enteros: '+A+' × '+b3+' ='],A*b3,[['Ignore the decimal points for now.','Por ahora ignora los puntos decimales.']],[String(A*b3),String(A*b3)]),
    SB.num(['How many decimal places in all?','¿Cuántos lugares decimales en total?'],P,[['Count the digits after each decimal point and add.','Cuenta los dígitos después de cada punto decimal y súmalos.']],[pl[0]+' + '+pl[1]+' = '+P,pl[0]+' + '+pl[1]+' = '+P]),
    SB.num(['Product =','Producto ='],pr,[['Put the point so the answer has '+P+' decimal places. Estimate to check.','Pon el punto para que la respuesta tenga '+P+' lugares decimales. Estima para comprobar.']],[x+' × '+y+' = '+pr,x+' × '+y+' = '+pr],{tol:1e-9})]};
}

var CFG={"tm": 3, "day": 4, "gk": "g5-", "grade": {"en": "Grade 5", "es": "Grado 5"}, "img": "cumbre-planting-flag", "trail": {"en": "Product Prairie", "es": "Pradera de productos"}, "topic": {"en": "Multiplying whole numbers and decimals", "es": "Multiplicar números enteros y decimales"}, "strategy": {"name": {"en": "Decimal places table", "es": "Tabla de lugares decimales"}, "steps": [{"en": "Estimate first: 3.2 × 1.5 is about 3 × 2 = 6.", "es": "Estima primero: 3.2 × 1.5 es como 3 × 2 = 6."}, {"en": "Multiply as whole numbers: 32 × 15 = 480.", "es": "Multiplica como números enteros: 32 × 15 = 480."}, {"en": "Count the decimal places in both factors.", "es": "Cuenta los lugares decimales de los dos factores."}, {"en": "Put that many places in the product: 4.80.", "es": "Pon esa cantidad de lugares en el producto: 4.80."}, {"en": "Check with the estimate.", "es": "Comprueba con la estimación."}]}, "watch": [{"en": "0.2 × 0.4 = 0.08, not 0.8 (two places).", "es": "0.2 × 0.4 = 0.08, no 0.8 (dos lugares)."}, {"en": "346 × 27: the tens row starts with a 0.", "es": "346 × 27: la fila de las decenas empieza con 0."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
