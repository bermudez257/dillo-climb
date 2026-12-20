/* Grade 7 · Day 12 Trail marker · Box Plot Basin · Comparing data, samples and inferences. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+['mn','q1','md','q3','mx'].map(function(id,i){return SB.slider(id,['min','Q1',T({en:'median',es:'mediana'}),'Q3','max'][i],0,100,5,[20,35,50,65,90][i]);}).join('')+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var v=['mn','q1','md','q3','mx'].map(function(id){return SB.val(el,id);}).sort(function(a,b){return a-b;});
    var X=function(x){return 20+x/100*480;}, s='<svg viewBox="0 0 520 120" width="520" height="120" xmlns="http://www.w3.org/2000/svg" style="max-width:100%"><line x1="'+X(v[0])+'" y1="45" x2="'+X(v[1])+'" y2="45" stroke="#1c2541" stroke-width="2"/><line x1="'+X(v[3])+'" y1="45" x2="'+X(v[4])+'" y2="45" stroke="#1c2541" stroke-width="2"/>'+
      '<rect x="'+X(v[1])+'" y="25" width="'+(X(v[3])-X(v[1]))+'" height="40" fill="#dfe6f6" stroke="#2f4fa2" stroke-width="3"/><line x1="'+X(v[2])+'" y1="25" x2="'+X(v[2])+'" y2="65" stroke="#c2410c" stroke-width="4"/>'+
      [0,4].map(function(i){return '<line x1="'+X(v[i])+'" y1="35" x2="'+X(v[i])+'" y2="55" stroke="#1c2541" stroke-width="2"/>';}).join('')+'<line x1="20" y1="90" x2="500" y2="90" stroke="#1c2541"/>';
    for (var t=0;t<=100;t+=10) s+='<line x1="'+X(t)+'" y1="86" x2="'+X(t)+'" y2="94" stroke="#1c2541"/><text x="'+X(t)+'" y="110" font-size="12" text-anchor="middle" font-family="Lexend">'+t+'</text>';
    el.querySelector('#v').innerHTML=s+'</svg>';
    el.querySelector('#ro').innerHTML=T({en:'Range',es:'Rango'})+' = '+v[4]+' − '+v[0]+' = <b>'+(v[4]-v[0])+'</b><br>'+T({en:'IQR',es:'RIC'})+' = '+v[3]+' − '+v[1]+' = <b>'+(v[3]-v[1])+'</b><br>'+T({en:'Each of the 4 parts holds about 25% of the data, long or short.',es:'Cada una de las 4 partes tiene cerca del 25% de los datos, sea larga o corta.'}); }
  SB.bindSliders(el,['mn','q1','md','q3','mx'],draw); draw();
}
function gen(r){
  if (r.int(0,1)===0){ var a=r.int(1,6)*5, b=a+r.int(1,4)*5, c=b+r.int(1,3)*5, d=c+r.int(1,4)*5, e=d+r.int(1,4)*5, ask=r.int(0,1);
    return {q:{en:'A box plot shows min '+a+', Q1 '+b+', median '+c+', Q3 '+d+', max '+e+'.',es:'Un diagrama de caja muestra mínimo '+a+', Q1 '+b+', mediana '+c+', Q3 '+d+', máximo '+e+'.'}, steps:[
      SB.num(['Range =','Rango ='],e-a,[['max − min','máximo − mínimo']],[e+' − '+a+' = '+(e-a),e+' − '+a+' = '+(e-a)]),
      SB.num(['IQR =','RIC ='],d-b,[['Q3 − Q1: the length of the box.','Q3 − Q1: el largo de la caja.']],[d+' − '+b+' = '+(d-b),d+' − '+b+' = '+(d-b)])]};
  }
  var s=r.pick([20,25,30,40,50]), part=r.pick([2,3,4,5,6,8]); if(part>=s) part=4; var P=r.pick([300,400,500,600,800,1000]);
  return {q:{en:'In a random sample of '+s+' students, '+part+' chose soccer. Predict how many of '+P+' students would choose soccer.',es:'En una muestra aleatoria de '+s+' estudiantes, '+part+' escogieron fútbol. Predice cuántos de '+P+' estudiantes escogerían fútbol.'}, steps:[
    SB.num(['Fraction of the sample =','Fracción de la muestra ='],part/s,[['Part over sample size. Type a fraction.','Parte sobre el tamaño de la muestra. Escribe una fracción.']],['[['+part+'~'+s+']] = '+F(part,s),'[['+part+'~'+s+']] = '+F(part,s)],{show:F(part,s)}),
    SB.num(['Prediction =','Predicción ='],part/s*P,[['Multiply the fraction by '+P+'.','Multiplica la fracción por '+P+'.']],[F(part,s)+' × '+P+' = '+(part/s*P),F(part,s)+' × '+P+' = '+(part/s*P)])]};
}

var CFG={"tm": 10, "day": 12, "gk": "g7-", "grade": {"en": "Grade 7", "es": "Grado 7"}, "img": "cumbre-thinking", "trail": {"en": "Box Plot Basin", "es": "Cuenca de los diagramas de caja"}, "topic": {"en": "Comparing data, samples and inferences", "es": "Comparar datos, muestras e inferencias"}, "strategy": {"name": {"en": "Five-number table", "es": "Tabla de los cinco números"}, "steps": [{"en": "Read the five numbers: minimum, Q1, median, Q3, maximum.", "es": "Lee los cinco números: mínimo, Q1, mediana, Q3, máximo."}, {"en": "Range = maximum − minimum.", "es": "Rango = máximo − mínimo."}, {"en": "IQR = Q3 − Q1 (the length of the box).", "es": "RIC = Q3 − Q1 (el largo de la caja)."}, {"en": "Compare centers with medians and spreads with IQRs.", "es": "Compara los centros con las medianas y la dispersión con los RIC."}, {"en": "Random sample: [[part~sample]] × population = prediction.", "es": "Muestra aleatoria: [[parte~muestra]] × población = predicción."}]}, "watch": [{"en": "Range uses the ends; IQR uses the box.", "es": "El rango usa los extremos; el RIC usa la caja."}, {"en": "Scale the sample up to the whole population.", "es": "Amplía la muestra a toda la población."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
