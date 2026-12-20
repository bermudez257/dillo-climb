/* Grade 8 · Day 12 Trail marker · Scatter Springs · Scatterplots, trend lines and mean absolute deviation. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var data=[2,4,6,8,10];
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl"><div class="muted">'+T({en:'Click the number line to add a value. Click a dot to remove it.',es:'Haz clic en la recta numérica para agregar un valor. Haz clic en un punto para quitarlo.'})+'</div><div id="ro" class="readout"></div></div></div>';
  function draw(){ var N=data.length, mean=N?data.reduce(function(a,b){return a+b;},0)/N:0, ds=data.map(function(x){return Math.abs(x-mean);}), mad=N?ds.reduce(function(a,b){return a+b;},0)/N:0;
    var cnt={}, s='<svg viewBox="0 0 520 170" width="520" height="170" xmlns="http://www.w3.org/2000/svg" style="max-width:100%" id="dp">';
    var X=function(v){return 26+v/15*468;}; s+='<line x1="16" y1="130" x2="504" y2="130" stroke="#1c2541" stroke-width="2"/>';
    for (var v=0; v<=15; v++) s+='<line x1="'+X(v)+'" y1="124" x2="'+X(v)+'" y2="136" stroke="#1c2541"/><text x="'+X(v)+'" y="154" font-size="13" text-anchor="middle" font-family="Lexend">'+v+'</text>';
    data.forEach(function(x,i){ cnt[x]=(cnt[x]||0)+1; s+='<circle data-i="'+i+'" cx="'+X(x)+'" cy="'+(130-cnt[x]*16)+'" r="7" fill="#2f4fa2" style="cursor:pointer"/>'; });
    if (N){ s+='<line x1="'+X(mean)+'" y1="20" x2="'+X(mean)+'" y2="130" stroke="#f28a2e" stroke-width="3" stroke-dasharray="6,4"/><text x="'+X(mean)+'" y="16" font-size="13" text-anchor="middle" fill="#c2410c" font-family="Lexend" font-weight="700">'+T({en:'mean',es:'media'})+' '+n(Math.round(mean*100)/100)+'</text>'; }
    el.querySelector('#v').innerHTML=s+'</svg>';
    var svg=el.querySelector('#dp'); svg.onclick=function(e){ var t=e.target; if(t.getAttribute('data-i')!=null){ data.splice(+t.getAttribute('data-i'),1); } else { var rc=svg.getBoundingClientRect(); var v=Math.round(((e.clientX-rc.left)/rc.width*520-26)/468*15); if(v>=0&&v<=15&&data.length<12) data.push(v); } draw(); };
    el.querySelector('#ro').innerHTML=T({en:'Data',es:'Datos'})+': '+data.join(', ')+'<br>'+T({en:'Mean',es:'Media'})+' = '+n(Math.round(mean*100)/100)+'<br>'+T({en:'Distances',es:'Distancias'})+': '+ds.map(function(d){return n(Math.round(d*100)/100);}).join(', ')+'<br>'+T({en:'MAD',es:'DAM'})+' = <b class="big">'+n(Math.round(mad*100)/100)+'</b>'; }
  draw();
}
function gen(r){
  if (r.int(0,1)===0){ var mean=r.int(4,12), offs=r.pick([[-2,0,2],[-3,-1,1,3],[-4,-2,0,2,4],[-3,0,3],[-1,0,1,2,-2]]), data=offs.map(function(o){return mean+o;}); var ds=offs.map(Math.abs), sum=ds.reduce(function(a,b){return a+b;},0), mad=sum/data.length;
    return {q:{en:'Find the mean absolute deviation (MAD) of '+data.join(', ')+'.',es:'Halla la desviación absoluta media (DAM) de '+data.join(', ')+'.'}, steps:[
      SB.num(['Mean =','Media ='],mean,[['Add the values and divide by '+data.length+'.','Suma los valores y divide entre '+data.length+'.']],[data.reduce(function(a,b){return a+b;},0)+' ÷ '+data.length+' = '+mean,data.reduce(function(a,b){return a+b;},0)+' ÷ '+data.length+' = '+mean]),
      SB.num(['Sum of the distances from the mean =','Suma de las distancias a la media ='],sum,[['Distances: '+ds.join(', ')+' (never negative).','Distancias: '+ds.join(', ')+' (nunca negativas).']],[ds.join(' + ')+' = '+sum,ds.join(' + ')+' = '+sum]),
      SB.num(['MAD =','DAM ='],Math.round(mad*100)/100,[['Divide by '+data.length+'.','Divide entre '+data.length+'.']],[sum+' ÷ '+data.length+' ≈ '+(Math.round(mad*100)/100),sum+' ÷ '+data.length+' ≈ '+(Math.round(mad*100)/100)],{tol:0.011})]};
  }
  var m=r.pick([-3,-2,2,3,4]), b=r.int(5,30), x=r.int(2,9), as=m>0?0:1;
  var pts=[]; for (var i=1;i<=8;i++) pts.push([i, m*i+b+r.int(-2,2)]);
  var lo=Math.min.apply(null,pts.map(function(p){return p[1];}))-4, hi=Math.max.apply(null,pts.map(function(p){return p[1];}))+4;
  return {q:{en:'The trend line for this scatterplot is y = '+m+'x + '+b+'.',es:'La línea de tendencia de este diagrama de dispersión es y = '+m+'x + '+b+'.'}, visual:'<div style="max-width:330px">'+SB.grid({xr:[0,10],yr:[lo,hi],w:330,h:260,ylab:Math.max(2,Math.round((hi-lo)/6)),ystep:Math.max(1,Math.round((hi-lo)/12)),pts:pts.map(function(p){return [p[0],p[1],'#2f4fa2',5];}),curves:[{f:function(x){return m*x+b;},color:'#f28a2e',width:2.5}]}).html+'</div>', steps:[
    SB.fixed(['The association is','La asociación es'],[['positive','positiva'],['negative','negativa'],['none','ninguna']],as,[['Read left to right: do the points go up or down?','Lee de izquierda a derecha: ¿los puntos suben o bajan?']],[as?'Points go down: negative.':'Points go up: positive.',as?'Los puntos bajan: negativa.':'Los puntos suben: positiva.']),
    SB.num(['Predict y when x = '+x+':','Predice y cuando x = '+x+':'],m*x+b,[['Put '+x+' into the trend line equation.','Sustituye '+x+' en la ecuación de la línea de tendencia.']],['y = '+m+'('+x+') + '+b+' = '+(m*x+b),'y = '+m+'('+x+') + '+b+' = '+(m*x+b)])]};
}

var CFG={"tm": 10, "day": 12, "gk": "g8-", "grade": {"en": "Grade 8", "es": "Grado 8"}, "img": "cumbre-thinking", "trail": {"en": "Scatter Springs", "es": "Manantial de dispersión"}, "topic": {"en": "Scatterplots, trend lines and mean absolute deviation", "es": "Diagramas de dispersión, líneas de tendencia y desviación media absoluta"}, "strategy": {"name": {"en": "MAD table", "es": "Tabla de la DAM"}, "steps": [{"en": "Scatterplot: read left to right. Up = positive, down = negative, no pattern = none.", "es": "Diagrama de dispersión: lee de izquierda a derecha. Sube = positiva, baja = negativa, sin patrón = ninguna."}, {"en": "Points close to a line → linear. A curve → non-linear.", "es": "Puntos cerca de una recta → lineal. Una curva → no lineal."}, {"en": "Predict with the trend line equation: put in x, find y.", "es": "Predice con la ecuación de la línea de tendencia: sustituye x y halla y."}, {"en": "MAD: find the mean, then each distance from the mean (always positive).", "es": "DAM: halla la media y luego la distancia de cada dato a la media (siempre positiva)."}, {"en": "Average the distances. Bigger MAD = more spread.", "es": "Promedia las distancias. Una DAM mayor = más dispersión."}]}, "watch": [{"en": "A falling pattern is a negative association, not \"no association\".", "es": "Un patrón que baja es una asociación negativa, no \"ninguna asociación\"."}, {"en": "Distances are never negative. Divide by how many values there are.", "es": "Las distancias nunca son negativas. Divide entre la cantidad de datos."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
