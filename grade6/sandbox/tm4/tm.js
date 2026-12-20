/* Grade 6 · Day 5 Trail marker · Ratio Ridge · Ratios, rates and unit conversion. Reteach sandbox. (c) Dillo Climb, original items. */
(function(){
var T=SB.T, M=SB.M, n=SB.n, pn=SB.pn, F=SB.frac;
function model(el){
  el.innerHTML='<div class="model"><div class="vis" id="v"></div><div class="ctl">'+SB.slider('a',T({en:'Blue',es:'Azul'}),1,6,1,3)+SB.slider('b',T({en:'Orange',es:'Anaranjado'}),1,6,1,4)+SB.slider('k',T({en:'Times',es:'Veces'}),1,5,1,2)+'<div id="ro" class="readout"></div></div></div>';
  function draw(){ var a=SB.val(el,'a'), b=SB.val(el,'b'), k=SB.val(el,'k'), rows=[];
    for (var i=1;i<=5;i++) rows.push([a*i,b*i]);
    el.querySelector('#v').innerHTML=SB.array(k,a+b,{d:24,color:function(i,j){return j<a?'#2f4fa2':'#f28a2e';}})+SB.table([T({en:'Blue',es:'Azul'}),T({en:'Orange',es:'Anaranjado'})],rows);
    el.querySelector('#ro').innerHTML=a+' : '+b+' = <b class="big">'+a*k+' : '+b*k+'</b><br>'+T({en:'Both parts × ',es:'Las dos partes × '})+k+'<br>'+T({en:'Unit rate',es:'Tasa unitaria'})+': '+M(F(b,a))+' '+T({en:'orange per blue',es:'anaranjado por azul'}); }
  SB.bindSliders(el,['a','b','k'],draw); draw();
}
var CONV=[['ft','in',12,'pies','pulg'],['yd','ft',3,'yd','pies'],['lb','oz',16,'lb','oz'],['gal','qt',4,'gal','ct'],['m','cm',100,'m','cm'],['kg','g',1000,'kg','g']];
function gen(r){
  var k=r.int(0,2);
  if (k===0){ var a=r.int(2,7), b=r.int(2,9), m=r.int(2,6);
    return {q:{en:'The ratio of cats to dogs is '+a+' : '+b+'. If there are '+a*m+' cats, how many dogs?',es:'La razón de gatos a perros es '+a+' : '+b+'. Si hay '+a*m+' gatos, ¿cuántos perros hay?'}, steps:[
      SB.num(['Scale factor: '+a+' × ___ = '+a*m,'Factor: '+a+' × ___ = '+a*m],m,[[a*m+' ÷ '+a,a*m+' ÷ '+a]],['× '+m,'× '+m]),
      SB.num(['Dogs =','Perros ='],b*m,[['Multiply the other part by the same number.','Multiplica la otra parte por el mismo número.']],[b+' × '+m+' = '+b*m,b+' × '+m+' = '+b*m])]};
  }
  if (k===1){ var c=r.pick(CONV), v=r.int(2,9), big=r.int(0,1)===1;
    if (big) return {q:{en:'Convert '+v+' '+c[0]+' to '+c[1]+'.',es:'Convierte '+v+' '+c[3]+' a '+c[4]+'.'}, steps:[
      SB.fixed(['Big unit → small unit:','Unidad grande → pequeña:'],[['multiply by '+c[2],'multiplicar por '+c[2]],['divide by '+c[2],'dividir entre '+c[2]]],0,[['1 '+c[0]+' = '+c[2]+' '+c[1]+', so you get more of the small unit.','1 '+c[3]+' = '+c[2]+' '+c[4]+', así que obtienes más de la unidad pequeña.']],['Multiply.','Multiplica.']),
      SB.num([c[1]+' =',c[4]+' ='],v*c[2],[[v+' × '+c[2],v+' × '+c[2]]],[v*c[2]+' '+c[1],v*c[2]+' '+c[4]])]};
    return {q:{en:'Convert '+v*c[2]+' '+c[1]+' to '+c[0]+'.',es:'Convierte '+v*c[2]+' '+c[4]+' a '+c[3]+'.'}, steps:[
      SB.fixed(['Small unit → big unit:','Unidad pequeña → grande:'],[['multiply by '+c[2],'multiplicar por '+c[2]],['divide by '+c[2],'dividir entre '+c[2]]],1,[['How many groups of '+c[2]+'?','¿Cuántos grupos de '+c[2]+'?']],['Divide.','Divide.']),
      SB.num([c[0]+' =',c[3]+' ='],v,[[v*c[2]+' ÷ '+c[2],v*c[2]+' ÷ '+c[2]]],[v+' '+c[0],v+' '+c[3]])]};
  }
  var n1=r.pick([2,4,5]), u1=r.pick([1.5,2,2.5,3]), n2=r.pick([3,6,8]), u2=u1+r.pick([-0.5,0.5]);
  return {q:{en:'Store A: '+n1+' cans for $'+n(n1*u1)+'. Store B: '+n2+' cans for $'+n(n2*u2)+'. Which is the better buy?',es:'Tienda A: '+n1+' latas por $'+n(n1*u1)+'. Tienda B: '+n2+' latas por $'+n(n2*u2)+'. ¿Cuál es la mejor compra?'}, steps:[
    SB.num(['Store A price per can = $','Tienda A, precio por lata = $'],u1,[[n(n1*u1)+' ÷ '+n1,n(n1*u1)+' ÷ '+n1]],['$'+n(u1),'$'+n(u1)]),
    SB.num(['Store B price per can = $','Tienda B, precio por lata = $'],u2,[[n(n2*u2)+' ÷ '+n2,n(n2*u2)+' ÷ '+n2]],['$'+n(u2),'$'+n(u2)]),
    SB.fixed(['Better buy:','Mejor compra:'],[['Store A','Tienda A'],['Store B','Tienda B']],u1<u2?0:1,[['Lower unit price wins.','Gana el precio unitario menor.']],[(u1<u2?'Store A':'Store B')+' costs less per can.',(u1<u2?'Tienda A':'Tienda B')+' cuesta menos por lata.'])]};
}

var CFG={"tm": 4, "day": 5, "gk": "g6-", "grade": {"en": "Grade 6", "es": "Grado 6"}, "img": "cumbre-standing", "trail": {"en": "Ratio Ridge", "es": "Cresta de razones"}, "topic": {"en": "Ratios, rates and unit conversion", "es": "Razones, tasas y conversión de unidades"}, "strategy": {"name": {"en": "Conversion table", "es": "Tabla de conversión"}, "steps": [{"en": "Ratio table: multiply or divide <b>both</b> parts by the same number.", "es": "Tabla de razones: multiplica o divide las <b>dos</b> partes por el mismo número."}, {"en": "Unit rate: divide to get \"per 1\".", "es": "Tasa unitaria: divide para obtener \"por 1\"."}, {"en": "Better buy: compare unit prices.", "es": "Mejor compra: compara precios unitarios."}, {"en": "Big unit → small unit: multiply. Small → big: divide.", "es": "Unidad grande → pequeña: multiplica. Pequeña → grande: divide."}, {"en": "Use the reference sheet: 12 in = 1 ft, 16 oz = 1 lb, 4 qt = 1 gal.", "es": "Usa la hoja de referencia: 12 pulg = 1 pie, 16 oz = 1 lb, 4 ct = 1 gal."}]}, "watch": [{"en": "3 : 4 = 6 : 8 (× 2), not 4 : 5 (+ 1).", "es": "3 : 4 = 6 : 8 (× 2), no 4 : 5 (+ 1)."}, {"en": "Customary units are not tens: 12 in, 16 oz, 4 qt.", "es": "Las unidades usuales no van de 10 en 10: 12 pulg, 16 oz, 4 ct."}]};
CFG.model=model; CFG.gen=gen; if (typeof playIntro!=="undefined") CFG.playIntro=playIntro;
SB.page(CFG);
})();
