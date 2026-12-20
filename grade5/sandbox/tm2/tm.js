/* Grade 5 · Day 3 Trail marker · Combine Canyon · Adding and subtracting fractions and decimals. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('b',T({en:'First denominator',es:'Primer denominador'}),2,6,1,2)+SB.slider('d',T({en:'Second denominator',es:'Segundo denominador'}),2,6,1,3)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var b=SB.val(el,'b'), d=SB.val(el,'d'), L=b*d/SB.gcd(b,d), A=L/b, C=L/d, s=A+C;
    el.querySelector('#v').innerHTML=SB.fbar(b,1,{w:420,h:34,label:M('[[1~'+b+']]')})+'<div style="height:6px"></div>'+SB.fbar(d,1,{w:420,h:34,color:'#fbb46b',label:M('[[1~'+d+']]')})+'<div style="height:10px"></div>'+SB.fbar(L,Math.min(s,L),{w:420,h:34,color:'#2f4fa2'})+(s>L?'<div style="height:6px"></div>'+SB.fbar(L,s-L,{w:420,h:34,color:'#2f4fa2'}):'');
    el.querySelector('#ro').innerHTML=T({en:'Common denominator: ',es:'Denominador común: '})+L+'<br>'+M('[[1~'+b+']] + [[1~'+d+']] = ['+'['+A+'~'+L+']] + [['+C+'~'+L+']] = ')+'<b class="big">'+M(F(s,L))+'</b>'; }
  SB.bindSliders(el,['b','d'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k<2){ var ds=[2,3,4,5,6,8,10,12], b=r.pick(ds), d=r.pick(ds); while(d===b) d=r.pick(ds);
    var a=r.int(1,b-1), c=r.int(1,d-1), L=b*d/SB.gcd(b,d), A=a*L/b, C=c*L/d, sub=k===1;
    if (sub && A<C){ var t=a; a=c; c=t; t=b; b=d; d=t; t=A; A=C; C=t; }
    if (sub && A===C){ a=b-1; A=a*L/b; if(A===C){ c=Math.max(1,c-1); C=c*L/d; } }
    var op=sub?' − ':' + ', v=sub?A-C:A+C;
    return {q:{en:'Find [['+a+'~'+b+']]'+op+'[['+c+'~'+d+']].',es:'Halla [['+a+'~'+b+']]'+op+'[['+c+'~'+d+']].'}, steps:[
      SB.num(['Least common denominator =','Mínimo común denominador ='],L,[['The smallest number that both '+b+' and '+d+' go into.','El número más pequeño que '+b+' y '+d+' dividen.']],['['+'['+a+'~'+b+']] = [['+A+'~'+L+']], [['+c+'~'+d+']] = [['+C+'~'+L+']]','['+'['+a+'~'+b+']] = [['+A+'~'+L+']], [['+c+'~'+d+']] = [['+C+'~'+L+']]']),
      SB.num([sub?'Difference =':'Sum =',sub?'Diferencia =':'Suma ='],v/L,[['Keep the denominator '+L+'. '+A+op+C+' = '+v+'. Type a fraction like 7/12.','Deja el denominador '+L+'. '+A+op+C+' = '+v+'. Escribe una fracción como 7/12.']],['[['+A+'~'+L+']]'+op+'[['+C+'~'+L+']] = '+F(v,L),'[['+A+'~'+L+']]'+op+'[['+C+'~'+L+']] = '+F(v,L)],{show:F(v,L)})]};
  }
  var X=r.int(41,99), Y=r.int(101,X*10-11); X=X/10; Y=Y/100; var D=Math.round((X-Y)*100)/100;
  if (D<=0){ X=9.5; Y=4.86; D=4.64; }
  return {q:{en:'Find '+X.toFixed(1)+' − '+Y.toFixed(2)+'.',es:'Halla '+X.toFixed(1)+' − '+Y.toFixed(2)+'.'}, steps:[
    SB.fixed(['First, write '+X.toFixed(1)+' as','Primero, escribe '+X.toFixed(1)+' como'],[X.toFixed(2),X.toFixed(1)+'1','0'+X.toFixed(1)],0,[['Add a zero so both numbers have hundredths.','Agrega un cero para que los dos tengan centésimos.']],['Line up the points: '+X.toFixed(2)+' − '+Y.toFixed(2),'Alinea los puntos: '+X.toFixed(2)+' − '+Y.toFixed(2)]),
    SB.num(['Difference =','Diferencia ='],D,[['Subtract from the right and regroup when you need to.','Resta desde la derecha y reagrupa cuando lo necesites.']],[X.toFixed(2)+' − '+Y.toFixed(2)+' = '+D.toFixed(2),X.toFixed(2)+' − '+Y.toFixed(2)+' = '+D.toFixed(2)],{tol:1e-6})]};
}

var CFG={"tm": 2, "day": 3, "gk": "g5-", "grade": {"en": "Grade 5", "es": "Grado 5"}, "img": "cumbre-climbing", "trail": {"en": "Combine Canyon", "es": "Cañón de sumas y restas"}, "topic": {"en": "Adding and subtracting fractions and decimals", "es": "Sumar y restar fracciones y decimales"}, "strategy": {"name": {"en": "Common denominator table", "es": "Tabla del denominador común"}, "steps": [{"en": "Find a common denominator: a number both denominators go into.", "es": "Busca un denominador común: un número que los dos denominadores dividen."}, {"en": "Rewrite each fraction. Multiply top and bottom by the same number.", "es": "Reescribe cada fracción. Multiplica arriba y abajo por el mismo número."}, {"en": "Add or subtract the numerators. Keep the denominator.", "es": "Suma o resta los numeradores. Deja el denominador."}, {"en": "Mixed numbers: regroup 1 whole when you need more parts.", "es": "Números mixtos: reagrupa 1 entero si necesitas más partes."}, {"en": "Decimals: line up the points, then estimate to check.", "es": "Decimales: alinea los puntos y estima para comprobar."}]}, "watch": [{"en": "[[1~2]] + [[1~3]] is not [[2~5]]. It is [[3~6]] + [[2~6]] = [[5~6]].", "es": "[[1~2]] + [[1~3]] no es [[2~5]]. Es [[3~6]] + [[2~6]] = [[5~6]]."}, {"en": "5.30 − 2.67 = 2.63. Regroup, do not flip digits.", "es": "5.30 − 2.67 = 2.63. Reagrupa, no inviertas dígitos."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
