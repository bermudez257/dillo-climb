/* Grade 4 · Day 3 Trail marker · Decimal Dock · Decimals, fractions and number lines. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('h',T({en:'Hundredths shaded',es:'Centésimos sombreados'}),0,100,1,53)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var h=SB.val(el,'h'), t=Math.floor(h/10), o=h%10;
    el.querySelector('#v').innerHTML=SB.cells(10,10,function(i,j){ var idx=i*10+j; return idx<h?(i<t?'#f28a2e':'#fbb46b'):null; },{d:26});
    el.querySelector('#ro').innerHTML='<b class="big">'+(h/100).toFixed(2)+'</b> = '+M('[['+h+'~100]]')+'<br>'+t+' '+T({en:'tenths',es:'décimos'})+' + '+o+' '+T({en:'hundredths',es:'centésimos'})+'<br>'+T({en:'Money: ',es:'Dinero: '})+t+' '+T({en:'dimes',es:'monedas de 10¢'})+' + '+o+' '+T({en:'pennies',es:'centavos'})+' = '+SB.money(h/100); }
  SB.bindSliders(el,['h'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var hun=r.int(0,1)===1, v=hun?r.int(1,99):r.int(1,9); if(hun&&v%10===0) v+=1; var dec=hun?(v/100).toFixed(2):(v/10).toFixed(1), den=hun?100:10;
    return {q:{en:'Write '+dec+' as a fraction.',es:'Escribe '+dec+' como fracción.'}, steps:[
      SB.fixed(['The last digit is in the','El último dígito está en los'],[['tenths','décimos'],['hundredths','centésimos']],hun?1:0,[['One place after the point: tenths. Two places: hundredths.','Un lugar después del punto: décimos. Dos lugares: centésimos.']],[hun?'Two places: hundredths.':'One place: tenths.',hun?'Dos lugares: centésimos.':'Un lugar: décimos.']),
      SB.pick(r,[dec+' =',dec+' ='],'[['+v+'~'+den+']]',hun?['[['+v+'~10]]','[['+v+'~1000]]']:['[['+v+'~100]]','[[1~'+v+']]'],[['Say it out loud.','Dilo en voz alta.']],[dec+' = [['+v+'~'+den+']]',dec+' = [['+v+'~'+den+']]'])]};
  }
  if (k===1){ var v2=r.int(1,9), hun2=r.int(0,1)===1, ans=hun2?v2/100:v2/10;
    return {q:{en:'Write [['+v2+'~'+(hun2?100:10)+']] as a decimal.',es:'Escribe [['+v2+'~'+(hun2?100:10)+']] como decimal.'}, steps:[
      SB.num(['How many places after the decimal point?','¿Cuántos lugares después del punto decimal?'],hun2?2:1,[[hun2?'Hundredths: two places.':'Tenths: one place.',hun2?'Centésimos: dos lugares.':'Décimos: un lugar.']],[hun2?'2':'1',hun2?'2':'1']),
      SB.num(['Decimal =','Decimal ='],ans,[[hun2?'Hold the tenths place with a 0: 0.0'+v2+'.':'0.'+v2,hun2?'Usa un 0 en los décimos: 0.0'+v2+'.':'0.'+v2]],[ans.toFixed(hun2?2:1),ans.toFixed(hun2?2:1)],{show:ans.toFixed(hun2?2:1),tol:1e-6})]};
  }
  var t=r.int(2,8), h=r.int(10,99); while(Math.floor(h/10)===t||h%10===0) h=r.int(10,99); var A=(t/10).toFixed(1), B=(h/100).toFixed(2), sw=r.int(0,1)===1, X=sw?B:A, Y=sw?A:B, big=t*10>h;
  return {q:{en:'Compare '+X+' and '+Y+'.',es:'Compara '+X+' y '+Y+'.'}, steps:[
    SB.fixed(['Write '+A+' as hundredths:','Escribe '+A+' en centésimos:'],[A+'0',A+'1','0'+A],0,[['Add a zero: tenths become hundredths.','Agrega un cero: los décimos se vuelven centésimos.']],[A+' = '+A+'0 = '+t*10+' hundredths',A+' = '+A+'0 = '+t*10+' centésimos']),
    SB.fixed([X+' ___ '+Y,X+' ___ '+Y],['&gt;','&lt;','='],(big!==sw)?0:1,[['Compare '+t*10+' hundredths and '+h+' hundredths.','Compara '+t*10+' centésimos y '+h+' centésimos.']],[(big?A+'0 &gt; '+B:A+'0 &lt; '+B),(big?A+'0 &gt; '+B:A+'0 &lt; '+B)])]};
}

var CFG={"tm": 2, "day": 3, "gk": "g4-", "grade": {"en": "Grade 4", "es": "Grado 4"}, "img": "cumbre-climbing", "trail": {"en": "Decimal Dock", "es": "Muelle de decimales"}, "topic": {"en": "Decimals, fractions and number lines", "es": "Decimales, fracciones y rectas numéricas"}, "strategy": {"name": {"en": "Say-it table", "es": "Tabla de decirlo"}, "steps": [{"en": "Read the decimal out loud: 0.4 is \"four tenths\".", "es": "Lee el decimal en voz alta: 0.4 es \"cuatro décimos\"."}, {"en": "Tenths: one place after the point. [[4~10]] = 0.4.", "es": "Décimos: un lugar después del punto. [[4~10]] = 0.4."}, {"en": "Hundredths: two places. [[7~100]] = 0.07.", "es": "Centésimos: dos lugares. [[7~100]] = 0.07."}, {"en": "Money: 1 dime = $0.10, 1 penny = $0.01.", "es": "Dinero: 1 moneda de 10¢ = $0.10, 1 centavo = $0.01."}, {"en": "Number line: count the spaces between whole numbers, not the tick marks.", "es": "Recta numérica: cuenta los espacios entre los enteros, no las marcas."}]}, "watch": [{"en": "0.05 = [[5~100]], not [[5~10]].", "es": "0.05 = [[5~100]], no [[5~10]]."}, {"en": "0.5 &gt; 0.45, because 0.50 is 50 hundredths.", "es": "0.5 &gt; 0.45, porque 0.50 son 50 centésimos."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
