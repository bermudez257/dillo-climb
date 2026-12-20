/* Grade 5 · Day 2 Trail marker · Place Value Pines · Decimal place value, comparing and rounding. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'First number (thousandths)',es:'Primer número (milésimos)'}),1000,9999,1,2500)+SB.slider('b',T({en:'Second number (thousandths)',es:'Segundo número (milésimos)'}),1000,9999,1,2470)+'<div id="ro" class="readout"></div></div></div>';
  function fx(v){ return (v/1000).toFixed(3); }
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b'), A=fx(a), B=fx(b), i=0;
    while(i<A.length && A[i]===B[i]) i++;
    var names=[['ones','unidades'],null,['tenths','décimos'],['hundredths','centésimos'],['thousandths','milésimos']];
    function hl(s){ return s.split('').map(function(c,j){ return j===i?'<b style="color:#c2410c;font-size:1.25em">'+c+'</b>':c; }).join(''); }
    el.querySelector('#v').innerHTML='<div style="font-family:Fredoka,Lexend;font-size:40px;text-align:center;line-height:1.5;padding:16px 0;letter-spacing:6px">'+hl(A)+'<br>'+hl(B)+'</div>';
    el.querySelector('#ro').innerHTML=(a===b?A+' = '+B:'<b class="big">'+A+(a>b?' &gt; ':' &lt; ')+B+'</b><br>'+T({en:'First different place: ',es:'Primer lugar diferente: '})+T({en:names[i][0],es:names[i][1]}))+'<br>'+T({en:'Expanded: ',es:'Desarrollada: '})+A[0]+' + 0.'+A[2]+' + 0.0'+A[3]+' + 0.00'+A[4]; }
  SB.bindSliders(el,['a','b'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var w=r.int(1,9), t=r.int(2,9), h=r.int(1,9), A=w+'.'+t, B=w+'.'+(t-1)+h, sw=r.int(0,1)===1, x=sw?B:A, y=sw?A:B;
    return {q:{en:'Compare '+x+' and '+y+'.',es:'Compara '+x+' y '+y+'.'}, steps:[
      SB.fixed(['Line them up. '+x+' ___ '+y,'Alinéalos. '+x+' ___ '+y],['&gt;','&lt;','='],sw?1:0,[['Write '+A+' as '+A+'0. Compare the tenths first.','Escribe '+A+' como '+A+'0. Compara primero los décimos.']],[A+'0 &gt; '+B+' (tenths: '+t+' &gt; '+(t-1)+')',A+'0 &gt; '+B+' (décimos: '+t+' &gt; '+(t-1)+')'])]};
  }
  if (k===1){ var d=[r.int(1,9)], pl=r.int(0,3);
    while(d.length<4){ var c=r.int(1,9); if(d.indexOf(c)<0) d.push(c); }
    var num=d[0]+'.'+d[1]+d[2]+d[3], dg=d[pl], vals=[String(dg),'0.'+dg,'0.0'+dg,'0.00'+dg];
    var nm=[['ones','unidades'],['tenths','décimos'],['hundredths','centésimos'],['thousandths','milésimos']][pl];
    return {q:{en:'What is the value of the digit '+dg+' in '+num+'?',es:'¿Cuál es el valor del dígito '+dg+' en '+num+'?'}, steps:[
      SB.fixed(['The '+dg+' is in the','El '+dg+' está en los'],[['ones','unidades'],['tenths','décimos'],['hundredths','centésimos'],['thousandths','milésimos']],pl,[['Count places after the decimal point: tenths, hundredths, thousandths.','Cuenta los lugares después del punto: décimos, centésimos, milésimos.']],['The '+nm[0]+' place.','El lugar de los '+nm[1]+'.']),
      SB.fixed(['Value =','Valor ='],vals,pl,[['Write the digit in its place and zeros before it.','Escribe el dígito en su lugar con ceros antes.']],[vals[pl],vals[pl]])]};
  }
  var N=r.int(1001,9999); if(N%10===5) N+=1; var x=(N/1000).toFixed(3), hun=r.int(0,1)===1;
  var ans=hun?Math.round(N/10)/100:Math.round(N/100)/10, nd=hun?x[4]:x[3];
  return {q:{en:'Round '+x+' to the nearest '+(hun?'hundredth':'tenth')+'.',es:'Redondea '+x+' al '+(hun?'centésimo':'décimo')+' más cercano.'}, steps:[
    SB.num(['The digit to the right of that place is','El dígito a la derecha de ese lugar es'],+nd,[['Circle the '+(hun?'hundredths':'tenths')+' digit, then look one place right.','Encierra el dígito de los '+(hun?'centésimos':'décimos')+' y mira un lugar a la derecha.']],[nd+(+nd>=5?': 5 or more, round up.':': less than 5, keep the digit.'),nd+(+nd>=5?': 5 o más, sube.':': menos de 5, se queda igual.')]),
    SB.num(['Rounded =','Redondeado ='],ans,[['Drop the digits after that place.','Quita los dígitos después de ese lugar.']],[x+' ≈ '+ans.toFixed(hun?2:1),x+' ≈ '+ans.toFixed(hun?2:1)],{show:ans.toFixed(hun?2:1),tol:1e-6})]};
}

var CFG={"tm": 1, "day": 2, "gk": "g5-", "grade": {"en": "Grade 5", "es": "Grado 5"}, "img": "cumbre-thinking", "trail": {"en": "Place Value Pines", "es": "Pinos del valor posicional"}, "topic": {"en": "Decimal place value, comparing and rounding", "es": "Valor posicional de decimales, comparar y redondear"}, "strategy": {"name": {"en": "Line-up table", "es": "Tabla de alinear"}, "steps": [{"en": "Line up the decimal points.", "es": "Alinea los puntos decimales."}, {"en": "Add zeros so every number has the same number of places: 2.5 = 2.50.", "es": "Agrega ceros para que todos tengan los mismos lugares: 2.5 = 2.50."}, {"en": "Compare from the left, one place at a time.", "es": "Compara desde la izquierda, un lugar a la vez."}, {"en": "Expanded form: 3.426 = 3 + 0.4 + 0.02 + 0.006.", "es": "Forma desarrollada: 3.426 = 3 + 0.4 + 0.02 + 0.006."}, {"en": "Round: circle the place, look one digit to the right. 5 or more rounds up.", "es": "Redondea: encierra el lugar y mira un dígito a la derecha. 5 o más sube."}]}, "watch": [{"en": "Longer is not bigger: 2.5 &gt; 2.47.", "es": "Más largo no es mayor: 2.5 &gt; 2.47."}, {"en": "The 3 in 4.003 is worth 0.003 (thousandths).", "es": "El 3 en 4.003 vale 0.003 (milésimos)."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
