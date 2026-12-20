/* Grade 6 · Day 3 Trail marker · Fraction Ford · Multiplying and dividing fractions and decimals. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('w',T({en:'Whole number',es:'Número entero'}),1,6,1,3)+SB.slider('d',T({en:'Divide by unit fraction 1/d: d =',es:'Divide entre la fracción unitaria 1/d: d ='}),2,6,1,4)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var W=SB.val(el,'w'), d=SB.val(el,'d'), h='';
    for (var i=0;i<W;i++) h+=SB.fbar(d,d,{w:400,h:34,color:i%2?'#f28a2e':'#fbb46b'});
    el.querySelector('#v').innerHTML=h;
    el.querySelector('#ro').innerHTML=M(W+' ÷ [[1~'+d+']] = '+W+' × '+d+' = ')+'<b class="big">'+W*d+'</b><br>'+T({en:'Each whole has '+d+' pieces of size ',es:'Cada entero tiene '+d+' partes de tamaño '})+M('[[1~'+d+']]')+'. '+T({en:'Count them all.',es:'Cuéntalas todas.'}); }
  SB.bindSliders(el,['w','d'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var a=r.int(1,5), b=r.int(a+1,8), c=r.int(1,5), d=r.int(c+1,8);
    return {q:{en:'Find [['+a+'~'+b+']] ÷ [['+c+'~'+d+']].',es:'Halla [['+a+'~'+b+']] ÷ [['+c+'~'+d+']].'}, steps:[
      SB.pick(r,['Keep, change, flip: [['+a+'~'+b+']] × ___','Deja, cambia, invierte: [['+a+'~'+b+']] × ___'],'[['+d+'~'+c+']]',['[['+c+'~'+d+']]','[['+b+'~'+a+']]'],[['Flip only the second fraction.','Invierte solo la segunda fracción.']],['[['+a+'~'+b+']] × [['+d+'~'+c+']]','[['+a+'~'+b+']] × [['+d+'~'+c+']]']),
      SB.num(['Value =','Valor ='],a*d/(b*c),[['Tops × tops: '+a*d+'. Bottoms × bottoms: '+b*c+'. Type a fraction like 7/6.','Arriba × arriba: '+a*d+'. Abajo × abajo: '+b*c+'. Escribe una fracción como 7/6.']],['[['+a*d+'~'+b*c+']] = '+F(a*d,b*c),'[['+a*d+'~'+b*c+']] = '+F(a*d,b*c)],{show:F(a*d,b*c)})]};
  }
  if (k===1){ var w=r.int(1,3), p=1, q=r.pick([2,3,4]), m=q*r.int(1,3);
    var imp=w*q+p;
    return {q:{en:'Find '+w+'[['+p+'~'+q+']] × '+m+'.',es:'Halla '+w+'[['+p+'~'+q+']] × '+m+'.'}, steps:[
      SB.pick(r,[w+'[['+p+'~'+q+']] as an improper fraction:',w+'[['+p+'~'+q+']] como fracción impropia:'],'[['+imp+'~'+q+']]',['[['+(w+p)+'~'+q+']]','[['+(w*p)+'~'+q+']]','[['+imp+'~'+(q+1)+']]'],[['Whole × bottom + top: '+w+' × '+q+' + '+p+'.','Entero × abajo + arriba: '+w+' × '+q+' + '+p+'.']],['[['+imp+'~'+q+']]','[['+imp+'~'+q+']]']),
      SB.num(['Product =','Producto ='],imp*m/q,[['[['+imp+'~'+q+']] × '+m+' = '+imp+' × '+m+' ÷ '+q+'.','[['+imp+'~'+q+']] × '+m+' = '+imp+' × '+m+' ÷ '+q+'.']],[F(imp*m,q),F(imp*m,q)])]};
  }
  var a3=r.int(2,9), b3=r.int(2,9), pl=r.pick([[1,1],[1,2],[2,1]]); var x=a3/Math.pow(10,pl[0]), y=b3/Math.pow(10,pl[1]), pr=Math.round(x*y*1e6)/1e6;
  return {q:{en:'Find '+x+' × '+y+'.',es:'Halla '+x+' × '+y+'.'}, steps:[
    SB.num(['Multiply as whole numbers: '+a3+' × '+b3+' =','Multiplica como enteros: '+a3+' × '+b3+' ='],a3*b3,[['Ignore the decimal points for now.','Por ahora ignora los puntos decimales.']],[String(a3*b3),String(a3*b3)]),
    SB.num(['How many decimal places in all?','¿Cuántos lugares decimales en total?'],pl[0]+pl[1],[['Count the digits after each decimal point and add.','Cuenta los dígitos después de cada punto decimal y súmalos.']],[pl[0]+' + '+pl[1]+' = '+(pl[0]+pl[1]),pl[0]+' + '+pl[1]+' = '+(pl[0]+pl[1])]),
    SB.num(['Product =','Producto ='],pr,[['Put the point so the answer has '+(pl[0]+pl[1])+' decimal places.','Pon el punto para que la respuesta tenga '+(pl[0]+pl[1])+' lugares decimales.']],[x+' × '+y+' = '+pr,x+' × '+y+' = '+pr],{tol:1e-9})]};
}

var CFG={"tm": 2, "day": 3, "gk": "g6-", "grade": {"en": "Grade 6", "es": "Grado 6"}, "img": "cumbre-climbing", "trail": {"en": "Fraction Ford", "es": "Vado de fracciones"}, "topic": {"en": "Multiplying and dividing fractions and decimals", "es": "Multiplicar y dividir fracciones y decimales"}, "strategy": {"name": {"en": "Keep, change, flip", "es": "Deja, cambia, invierte"}, "steps": [{"en": "Multiply fractions: tops × tops, bottoms × bottoms.", "es": "Multiplica fracciones: arriba × arriba, abajo × abajo."}, {"en": "Divide: keep the first, change ÷ to ×, flip the second.", "es": "Divide: deja la primera, cambia ÷ por × e invierte la segunda."}, {"en": "Mixed numbers: change to improper fractions first.", "es": "Números mixtos: primero conviértelos en fracciones impropias."}, {"en": "Decimals: multiply as whole numbers, then count the decimal places.", "es": "Decimales: multiplica como números enteros y luego cuenta los lugares decimales."}, {"en": "Times a fraction less than 1 → smaller. Times more than 1 → bigger.", "es": "Por una fracción menor que 1 → menor. Por más de 1 → mayor."}]}, "watch": [{"en": "2[[1~2]] × 4 = [[5~2]] × 4 = 10, not 8[[1~2]].", "es": "2[[1~2]] × 4 = [[5~2]] × 4 = 10, no 8[[1~2]]."}, {"en": "Flip only the second fraction (the divisor).", "es": "Invierte solo la segunda fracción (el divisor)."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
