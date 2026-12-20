/* Grade 6 · Day 12 Trail marker · Median Meadow · Center, spread and shape of data. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var data=[8,12,7,15,10,8];
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl"><div class="muted">'+T({en:'Click the line to add a value. Click a dot to remove it.',es:'Haz clic en la recta para agregar un valor. Haz clic en un punto para quitarlo.'})+'</div><div id="ro" class="readout"></div></div></div>';
  function draw(){ var N=data.length, s=data.slice().sort(function(a,b){return a-b;}), sum=data.reduce(function(a,b){return a+b;},0), mean=N?sum/N:0, md=N?(N%2?s[(N-1)/2]:(s[N/2-1]+s[N/2])/2):0;
    var cnt={}, X=function(v){return 26+v/20*468;}, h='<svg viewBox="0 0 520 170" width="520" height="170" id="dp" xmlns="http://www.w3.org/2000/svg" style="max-width:100%"><line x1="16" y1="130" x2="504" y2="130" stroke="#1c2541" stroke-width="2"/>';
    for (var v=0;v<=20;v++) h+='<line x1="'+X(v)+'" y1="124" x2="'+X(v)+'" y2="136" stroke="#1c2541"/>'+(v%2?'':'<text x="'+X(v)+'" y="154" font-size="13" text-anchor="middle" font-family="Lexend">'+v+'</text>');
    data.forEach(function(x,i){ cnt[x]=(cnt[x]||0)+1; h+='<circle data-i="'+i+'" cx="'+X(x)+'" cy="'+(130-cnt[x]*15)+'" r="6.5" fill="#2f4fa2" style="cursor:pointer"/>'; });
    if (N) h+='<line x1="'+X(mean)+'" y1="16" x2="'+X(mean)+'" y2="128" stroke="#f28a2e" stroke-width="3" stroke-dasharray="6,4"/><line x1="'+X(md)+'" y1="30" x2="'+X(md)+'" y2="128" stroke="#6f9a6b" stroke-width="3"/>';
    el.querySelector('#v').innerHTML=h+'</svg>';
    var svg=el.querySelector('#dp'); svg.onclick=function(e){ var t=e.target; if(t.getAttribute('data-i')!=null) data.splice(+t.getAttribute('data-i'),1); else { var rc=svg.getBoundingClientRect(); var v=Math.round(((e.clientX-rc.left)/rc.width*520-26)/468*20); if(v>=0&&v<=20&&data.length<14) data.push(v); } draw(); };
    el.querySelector('#ro').innerHTML=N?('<span style="color:#c2410c">'+T({en:'Mean',es:'Media'})+'</span> = '+sum+' ÷ '+N+' = <b>'+n(Math.round(mean*100)/100)+'</b><br><span style="color:#3f6b3c">'+T({en:'Median',es:'Mediana'})+'</span> = <b>'+n(md)+'</b><br>'+T({en:'Range',es:'Rango'})+' = '+s[N-1]+' − '+s[0]+' = '+(s[N-1]-s[0])):''; }
  draw();
}
function gen(r){
  var c=r.pick([4,5,6]), d=[]; for (var i=0;i<c;i++) d.push(r.int(2,20));
  var sum=d.reduce(function(a,b){return a+b;},0); var fix=(c-sum%c)%c; d[0]+=fix; sum+=fix;
  var s=d.slice().sort(function(a,b){return a-b;}), md=c%2?s[(c-1)/2]:(s[c/2-1]+s[c/2])/2;
  return {q:{en:'Data: '+d.join(', ')+'.',es:'Datos: '+d.join(', ')+'.'}, steps:[
    SB.num(['Mean =','Media ='],sum/c,[['Add them ('+sum+') and divide by '+c+'.','Súmalos ('+sum+') y divide entre '+c+'.']],[sum+' ÷ '+c+' = '+sum/c,sum+' ÷ '+c+' = '+sum/c]),
    SB.num(['Median =','Mediana ='],md,[['Order first: '+s.join(', ')+'.'+(c%2?'':' Two middle values: go halfway.'),'Primero ordena: '+s.join(', ')+'.'+(c%2?'':' Dos valores en medio: toma la mitad.')]],['Median = '+n(md),'Mediana = '+n(md)]),
    SB.num(['Range =','Rango ='],s[c-1]-s[0],[['max − min','máximo − mínimo']],[s[c-1]+' − '+s[0]+' = '+(s[c-1]-s[0]),s[c-1]+' − '+s[0]+' = '+(s[c-1]-s[0])])]};
}

var CFG={"tm": 10, "day": 12, "gk": "g6-", "grade": {"en": "Grade 6", "es": "Grado 6"}, "img": "cumbre-climbing", "trail": {"en": "Median Meadow", "es": "Pradera de la mediana"}, "topic": {"en": "Center, spread and shape of data", "es": "Centro, dispersión y forma de los datos"}, "strategy": {"name": {"en": "Center and spread table", "es": "Tabla de centro y dispersión"}, "steps": [{"en": "Mean = sum ÷ number of values.", "es": "Media = suma ÷ número de datos."}, {"en": "Median = middle of the <b>ordered</b> list.", "es": "Mediana = el medio de la lista <b>ordenada</b>."}, {"en": "Range = max − min.", "es": "Rango = máximo − mínimo."}, {"en": "IQR = Q3 − Q1.", "es": "RIC = Q3 − Q1."}, {"en": "Shape: look for clusters, gaps, peaks and outliers.", "es": "Forma: busca grupos, huecos, picos y valores atípicos."}]}, "watch": [{"en": "Center (mean, median) is not spread (range, IQR).", "es": "El centro (media, mediana) no es la dispersión (rango, RIC)."}, {"en": "Divide by how many values there are.", "es": "Divide entre cuántos datos hay."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
