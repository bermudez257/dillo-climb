/* Grade 3 · Day 2 Trail marker · Place Value Pines · Place value, comparing and rounding whole numbers. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  var PL=[['ones','unidades'],['tens','decenas'],['hundreds','centenas'],['thousands','millares'],['ten thousands','decenas de millar']];
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('n',T({en:'Number',es:'Número'}),100,999,1,362)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var n0=SB.val(el,'n'), lo=Math.floor(n0/100)*100, hi=lo+100, r=n0-lo>=50?hi:lo;
    el.querySelector('#v').innerHTML=SB.nl({min:lo,max:hi,step:10,lab:50,w:520,pts:[[n0,'#f28a2e',String(n0)]],jumps:[]}).html;
    el.querySelector('#ro').innerHTML=T({en:'Between ',es:'Entre '})+lo+T({en:' and ',es:' y '})+hi+'. '+T({en:'Halfway: ',es:'Mitad: '})+(lo+50)+'<br>'+n0+(n0-lo>=50?T({en:' is at or past halfway → ',es:' llega o pasa la mitad → '}):T({en:' is before halfway → ',es:' no llega a la mitad → '}))+'<b class="big">'+r+'</b><br>'+T({en:'Expanded: ',es:'Desarrollada: '})+[Math.floor(n0/100)*100,Math.floor(n0/10)%10*10,n0%10].filter(function(x){return x;}).join(' + '); }
  SB.bindSliders(el,['n'],draw); draw();
}
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var ds=[]; while(ds.length<5){ var c=r.int(1,9); if(ds.indexOf(c)<0) ds.push(c); } var N=+ds.join(''), p=r.int(1,4), dg=+String(N)[4-p];
    var vals=[String(dg),SB.comma(dg*Math.pow(10,p)),SB.comma(dg*Math.pow(10,p===4?2:p+1))];
    return {q:{en:'What is the value of the '+dg+' in '+SB.comma(N)+'?',es:'¿Cuál es el valor del '+dg+' en '+SB.comma(N)+'?'}, steps:[
      SB.num(['How many digits come after the '+dg+'?','¿Cuántos dígitos hay después del '+dg+'?'],p,[['Count them.','Cuéntalos.']],[p+', so write '+p+' zeros.',p+', así que escribe '+p+' ceros.']),
      SB.fixed(['Value =','Valor ='],vals,1,[['The digit, then a zero for each place after it.','El dígito y un cero por cada lugar después.']],[vals[1],vals[1]])]};
  }
  if (k===1){ var a=r.int(1001,9899), b, d=r.int(1,2); var s=String(a).split(''); var t=s[d]; s[d]=s[d+1]; s[d+1]=t; b=+s.join(''); if(b===a) b=a+100;
    var x=r.int(0,1)?a:b, y=x===a?b:a;
    return {q:{en:'Compare '+SB.comma(x)+' and '+SB.comma(y)+'.',es:'Compara '+SB.comma(x)+' y '+SB.comma(y)+'.'}, steps:[
      SB.fixed([SB.comma(x)+' ___ '+SB.comma(y),SB.comma(x)+' ___ '+SB.comma(y)],['&gt;','&lt;','='],x>y?0:1,[['Line them up. Start at the LEFT. Find the first place that is different.','Alinéalos. Empieza por la IZQUIERDA. Busca el primer lugar diferente.']],[SB.comma(Math.max(x,y))+' is greater.',SB.comma(Math.max(x,y))+' es mayor.'])]};
  }
  var hund=r.int(0,1)===1, N2=hund?r.int(101,989):r.int(11,989); if(hund&&N2%100===50) N2++; if(!hund&&N2%10===5) N2++;
  var u=hund?100:10, lo=Math.floor(N2/u)*u, ans=N2-lo>=u/2?lo+u:lo;
  return {q:{en:'Round '+N2+' to the nearest '+(hund?'hundred':'ten')+'.',es:'Redondea '+N2+' a la '+(hund?'centena':'decena')+' más cercana.'}, visual:SB.nl({min:lo,max:lo+u,step:u/10,lab:u/2,w:460,pts:[[N2,'#f28a2e',String(N2)]]}).html, steps:[
    SB.num(['Halfway number =','Número de la mitad ='],lo+u/2,[[N2+' is between '+lo+' and '+(lo+u)+'.',N2+' está entre '+lo+' y '+(lo+u)+'.']],[String(lo+u/2),String(lo+u/2)]),
    SB.num(['Rounded =','Redondeado ='],ans,[['Past halfway → round up. Before halfway → round down.','Pasa la mitad → sube. No llega → baja.']],[N2+' → '+ans,N2+' → '+ans])]};
}

var CFG={"tm": 1, "day": 2, "gk": "g3-", "grade": {"en": "Grade 3", "es": "Grado 3"}, "img": "cumbre-thinking", "trail": {"en": "Place Value Pines", "es": "Pinos del valor posicional"}, "topic": {"en": "Place value, comparing and rounding whole numbers", "es": "Valor posicional, comparar y redondear números enteros"}, "strategy": {"name": {"en": "Line-up table", "es": "Tabla de alinear"}, "steps": [{"en": "Line up the numbers by place.", "es": "Alinea los números por lugar."}, {"en": "Compare from the left. Find the first place that is different.", "es": "Compara desde la izquierda. Busca el primer lugar diferente."}, {"en": "The value of a digit: the 3 in 23,840 is 3,000.", "es": "El valor de un dígito: el 3 en 23,840 es 3,000."}, {"en": "Expanded form: 40,605 = 40,000 + 600 + 5.", "es": "Forma desarrollada: 40,605 = 40,000 + 600 + 5."}, {"en": "Round: find the halfway number. 362 is past 350, so it rounds to 400.", "es": "Redondea: busca el número de la mitad. 362 pasa de 350, así que redondea a 400."}]}, "watch": [{"en": "7,081 &gt; 7,018. Start at the left, not the right.", "es": "7,081 &gt; 7,018. Empieza por la izquierda, no por la derecha."}, {"en": "The 6 in 1,624 is worth 600.", "es": "El 6 en 1,624 vale 600."}], "typeNum": {"en": "Type a number. Use / for fractions, like 3/4.", "es": "Escribe un número. Usa / para fracciones, como 3/4."}};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
