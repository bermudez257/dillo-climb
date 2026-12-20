/* Grade 4 · Day 2 Trail marker · Digit Dunes · Place value, expanded form, comparing and rounding. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var PL=[['ones','unidades'],['tens','decenas'],['hundreds','centenas'],['thousands','millares'],['ten thousands','decenas de millar'],['hundred thousands','centenas de millar'],['millions','millones']];
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('d',T({en:'Digit',es:'Dígito'}),1,9,1,4)+SB.slider('p',T({en:'Place (0 = ones)',es:'Lugar (0 = unidades)'}),0,6,1,5)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var d=SB.val(el,'d'), p=SB.val(el,'p'), cells='';
    for (var i=6;i>=0;i--) cells+='<td style="width:58px;font-size:26px;text-align:center;'+(i===p?'background:#fde3c8;color:#c2410c;font-weight:700':'')+'">'+(i===p?d:(i<p?'0':''))+'</td>';
    var hd=''; for (var j=6;j>=0;j--) hd+='<th style="font-size:10px">'+T({en:PL[j][0],es:PL[j][1]})+'</th>';
    el.querySelector('#v').innerHTML='<table class="t">'+'<tr>'+hd+'</tr><tr>'+cells+'</tr></table>';
    el.querySelector('#ro').innerHTML=T({en:'The '+d+' is in the '+PL[p][0]+' place.',es:'El '+d+' está en el lugar de las '+PL[p][1]+'.'})+'<br>'+T({en:'Value: ',es:'Valor: '})+'<b class="big">'+SB.comma(d*Math.pow(10,p))+'</b><br>'+T({en:'Write a 0 for every place after it.',es:'Escribe un 0 por cada lugar después.'}); }
  SB.bindSliders(el,['d','p'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var ds=[]; while(ds.length<6){ var c=r.int(1,9); if(ds.indexOf(c)<0) ds.push(c); } var N=+ds.join(''), p=r.int(1,5), dg=+String(N)[5-p];
    var vals=[String(dg),SB.comma(dg*Math.pow(10,p)),SB.comma(dg*Math.pow(10,p+1)),SB.comma(dg*Math.pow(10,p-1))];
    if (p===1) vals[3]=SB.comma(dg*1000);
    return {q:{en:'What is the value of the digit '+dg+' in '+SB.comma(N)+'?',es:'¿Cuál es el valor del dígito '+dg+' en '+SB.comma(N)+'?'}, steps:[
      SB.num(['How many places are to the right of the '+dg+'?','¿Cuántos lugares hay a la derecha del '+dg+'?'],p,[['Count the digits after it.','Cuenta los dígitos que siguen.']],[p+' places, so write '+p+' zeros.',p+' lugares, así que escribe '+p+' ceros.']),
      SB.fixed(['Value =','Valor ='],vals,1,[['The digit, then a zero for each place after it.','El dígito y un cero por cada lugar después.']],[vals[1],vals[1]])]};
  }
  if (k===1){ var a=r.int(10001,99999), b=r.int(100001,199999), sw=r.int(0,1)===1, x=sw?b:a, y=sw?a:b;
    return {q:{en:'Compare '+SB.comma(x)+' and '+SB.comma(y)+'.',es:'Compara '+SB.comma(x)+' y '+SB.comma(y)+'.'}, steps:[
      SB.num(['How many digits does '+SB.comma(b)+' have?','¿Cuántos dígitos tiene '+SB.comma(b)+'?'],6,[['Count them.','Cuéntalos.']],['6 digits; '+SB.comma(a)+' has only 5.','6 dígitos; '+SB.comma(a)+' solo tiene 5.']),
      SB.fixed([SB.comma(x)+' ___ '+SB.comma(y),SB.comma(x)+' ___ '+SB.comma(y)],['&gt;','&lt;','='],sw?0:1,[['Line up the places. More digits means greater.','Alinea los lugares. Más dígitos significa mayor.']],[SB.comma(b)+' is greater.',SB.comma(b)+' es mayor.'])]};
  }
  var N2=r.int(10001,99999); if (Math.floor(N2/100)%10===5) N2+=100; var th=r.int(0,1)===1, u=th?1000:100, nd=Math.floor(N2/(u/10))%10, ans=Math.round(N2/u)*u;
  return {q:{en:'Round '+SB.comma(N2)+' to the nearest '+(th?'thousand':'hundred')+'.',es:'Redondea '+SB.comma(N2)+' a la '+(th?'unidad de millar':'centena')+' más cercana.'}, steps:[
    SB.num(['The digit to the right of that place is','El dígito a la derecha de ese lugar es'],nd,[['Circle the '+(th?'thousands':'hundreds')+' digit, then look one place right.','Encierra el dígito de las '+(th?'unidades de millar':'centenas')+' y mira un lugar a la derecha.']],[nd+(nd>=5?': 5 or more, round up.':': less than 5, keep the digit.'),nd+(nd>=5?': 5 o más, sube.':': menos de 5, se queda igual.')]),
    SB.num(['Rounded =','Redondeado ='],ans,[['The later digits become 0.','Los dígitos siguientes se vuelven 0.']],[SB.comma(ans),SB.comma(ans)])]};
}

var CFG={"tm": 1, "day": 2, "gk": "g4-", "grade": {"en": "Grade 4", "es": "Grado 4"}, "img": "cumbre-thinking", "trail": {"en": "Digit Dunes", "es": "Dunas de dígitos"}, "topic": {"en": "Place value, expanded form, comparing and rounding", "es": "Valor posicional, forma desarrollada, comparar y redondear"}, "strategy": {"name": {"en": "Place-value table", "es": "Tabla de valor posicional"}, "steps": [{"en": "Name the place of the digit: ones, tens, hundreds, thousands...", "es": "Nombra el lugar del dígito: unidades, decenas, centenas, millares..."}, {"en": "Value = the digit with zeros for every place after it: the 4 in 3,408,215 is 400,000.", "es": "Valor = el dígito con ceros en cada lugar después: el 4 en 3,408,215 vale 400,000."}, {"en": "Expanded form: 5,020 = 5,000 + 20. Skip places that are 0.", "es": "Forma desarrollada: 5,020 = 5,000 + 20. Salta los lugares en 0."}, {"en": "Compare: line up the places. More digits → greater whole number.", "es": "Compara: alinea los lugares. Más dígitos → número entero mayor."}, {"en": "Round: circle the place, look one digit right. 5 or more rounds up. Later digits become 0.", "es": "Redondea: encierra el lugar y mira un dígito a la derecha. 5 o más sube. Los demás se vuelven 0."}]}, "watch": [{"en": "The 6 in 608,000 is worth 600,000, not 6.", "es": "El 6 en 608,000 vale 600,000, no 6."}, {"en": "102,345 &gt; 98,765: it has more digits.", "es": "102,345 &gt; 98,765: tiene más dígitos."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
