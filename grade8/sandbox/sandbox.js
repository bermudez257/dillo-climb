/* Dillo Climb · Grades 3-8 · Reteach sandbox engine (Tier 3). Same engine as Algebra I; grade label, storage key and typing hint come from the page config.
   Practice only: no points, no login, nothing is sent anywhere. Progress stays in this browser.
   (c) Dillo Climb. Original items. */
(function(){
'use strict';
var SB = window.SB = {};
var L = 'en';
try { L = localStorage.getItem('dillo-lang') || 'en'; } catch(e){}
try { var q = new URLSearchParams(location.search).get('lang'); if(q==='es'||q==='en') L=q; } catch(e){}
SB.lang = function(){ return L; };
/* text helpers */
var T = SB.T = function(o){ if(o==null) return ''; if(typeof o==='string'||typeof o==='number') return String(o); return o[L]!=null ? o[L] : o.en; };
SB.esc = function(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
/* math markup: [[a~b]] stacked fraction, ^(..) and ^n exponents, √(..) radicals, - to minus sign */
var M = SB.M = function(s){
  s = String(s);
  s = s.replace(/\[\[([^\]~]+)~([^\]]+)\]\]/g,'<span class="fr"><span>$1</span><span>$2</span></span>');
  s = s.replace(/\^\(([^)]*)\)/g,'<sup>$1</sup>');
  s = s.replace(/\^(−?\d+|[a-z])/g,'<sup>$1</sup>');
  s = s.replace(/<sup><span class="fr">/g,'<sup class="sf"><span class="fr">');
  s = s.replace(/√\(([^)]*)\)/g,'√<span class="rad">$1</span>');
  return s;
};
SB.n = function(v){ /* number to display string with real minus sign */
  if (typeof v !== 'number') return String(v);
  var r = Math.round(v*1000)/1000; return (r<0?'−':'')+String(Math.abs(r));
};
SB.pn = function(v){ return v<0 ? '('+SB.n(v)+')' : SB.n(v); };
SB.gcd = function(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ var t=b; b=a%b; a=t; } return a||1; };
/* fraction as markup: frac(3,6) -> 1/2 stacked */
SB.frac = function(p,q){
  if (q<0){ p=-p; q=-q; }
  var g=SB.gcd(p,q); p/=g; q/=g;
  if (q===1) return SB.n(p);
  return (p<0?'−':'')+'[['+Math.abs(p)+'~'+q+']]';
};
/* signed term helpers: term(3,'x',true) -> "+ 3x" */
SB.coef = function(a,v){ if(a===1) return v; if(a===-1) return '−'+v; return SB.n(a)+v; };
SB.term = function(a,v,lead){ if(a===0) return ''; var s=Math.abs(a)===1&&v?v:(SB.n(Math.abs(a))+(v||'')); if(lead) return (a<0?'−':'')+s; return (a<0?' − ':' + ')+s; };
SB.poly = function(cs,vars){ /* cs=[a,b,c], vars=['x^2','x',''] */
  var out='', first=true;
  for (var i=0;i<cs.length;i++){ if(cs[i]===0) continue; out+=SB.term(cs[i],vars[i],first); first=false; }
  return out||'0';
};
/* seeded random */
SB.rng = function(seed){ var a=seed>>>0; var f=function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
  f.int=function(lo,hi){ return lo+Math.floor(f()*(hi-lo+1)); };
  f.nz=function(lo,hi){ var v; do{ v=f.int(lo,hi);}while(v===0); return v; };
  f.pick=function(arr){ return arr[Math.floor(f()*arr.length)]; };
  f.shuffle=function(arr){ arr=arr.slice(); for(var i=arr.length-1;i>0;i--){ var j=Math.floor(f()*(i+1)); var t=arr[i]; arr[i]=arr[j]; arr[j]=t; } return arr; };
  return f; };
/* parse a typed number: -3, −3, 3/4, -1.5, 2 1/2 not supported */
SB.parse = function(s){
  s = String(s).trim().replace(/−/g,'-').replace(/\s+/g,'').replace(/,/g,'.');
  if (s==='') return NaN;
  var m = s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);
  if (m) return parseFloat(m[1])/parseFloat(m[2]);
  if (!/^-?\d*\.?\d+$/.test(s)) return NaN;
  return parseFloat(s);
};
/* choices builder: opts may be strings or {en,es}; returns shuffled list with the right index */
SB.choices = function(rng, right, wrongs){
  var all=[right].concat(wrongs.filter(function(w){ return T(w)!==T(right); }));
  var seen={}, uniq=[]; all.forEach(function(o){ var k=JSON.stringify(o); if(!seen[k]){ seen[k]=1; uniq.push(o);} });
  var sh = rng.shuffle(uniq); return { opts: sh, ans: sh.indexOf(uniq[0]) };
};
/* ---------- coordinate grid (SVG string + mapping) ---------- */
SB.grid = function(o){
  var W=o.w||420, H=o.h||420, x0=o.xr[0], x1=o.xr[1], y0=o.yr[0], y1=o.yr[1];
  var sx=o.xstep||1, sy=o.ystep||1, lx=o.xlab||sx*2, ly=o.ylab||sy*2;
  var X=function(x){ return (x-x0)/(x1-x0)*W; }, Y=function(y){ return H-(y-y0)/(y1-y0)*H; };
  var s=['<svg class="g" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+SB.esc(o.label||'graph')+'" xmlns="http://www.w3.org/2000/svg">'];
  var v;
  for (v=Math.ceil(x0/sx)*sx; v<=x1+1e-9; v+=sx) s.push('<line x1="'+X(v)+'" y1="0" x2="'+X(v)+'" y2="'+H+'" stroke="#e2dccd"/>');
  for (v=Math.ceil(y0/sy)*sy; v<=y1+1e-9; v+=sy) s.push('<line x1="0" y1="'+Y(v)+'" x2="'+W+'" y2="'+Y(v)+'" stroke="#e2dccd"/>');
  var clip = 'cl'+Math.floor(Math.random()*1e9);
  (o.shade||[]).forEach(function(sh,i){
    var pts=[], n=60; for(var k=0;k<=n;k++){ var x=x0+(x1-x0)*k/n; pts.push(X(x).toFixed(1)+','+Y(Math.max(Math.min(sh.f(x),y1+99),y0-99)).toFixed(1)); }
    var yb = sh.side>0 ? y1+(y1-y0) : y0-(y1-y0);
    pts.push(X(x1)+','+Y(yb)); pts.push(X(x0)+','+Y(yb));
    s.push('<clipPath id="'+clip+i+'"><polygon points="'+pts.join(' ')+'"/></clipPath>');
  });
  if (o.shade && o.shade.length){ var g='<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="#2f4fa2" fill-opacity=".22"/>'; o.shade.forEach(function(_,i){ g='<g clip-path="url(#'+clip+i+')">'+g+'</g>'; }); s.push(g); }
  if (y0<=0&&0<=y1) s.push('<line x1="0" y1="'+Y(0)+'" x2="'+W+'" y2="'+Y(0)+'" stroke="#1c2541" stroke-width="2"/>');
  if (x0<=0&&0<=x1) s.push('<line x1="'+X(0)+'" y1="0" x2="'+X(0)+'" y2="'+H+'" stroke="#1c2541" stroke-width="2"/>');
  var ax = (x0<=0&&0<=x1)?X(0):0, ay=(y0<=0&&0<=y1)?Y(0):H;
  for (v=Math.ceil(x0/lx)*lx; v<=x1+1e-9; v+=lx){ if(Math.abs(v)>1e-9 && v>x0 && v<x1) s.push('<text x="'+X(v)+'" y="'+Math.min(H-4,ay+16)+'" font-size="13" text-anchor="middle" fill="#555" font-family="Lexend">'+SB.n(v)+'</text>'); }
  for (v=Math.ceil(y0/ly)*ly; v<=y1+1e-9; v+=ly){ if(Math.abs(v)>1e-9 && v>y0 && v<y1) s.push('<text x="'+(ax>24?ax-5:ax+5)+'" y="'+(Y(v)+5)+'" font-size="13" text-anchor="'+(ax>24?'end':'start')+'" fill="#555" font-family="Lexend">'+SB.n(v)+'</text>'); }
  (o.curves||[]).forEach(function(c){
    var d=[], pen=false, n=c.n||160, a=c.dom?c.dom[0]:x0, b=c.dom?c.dom[1]:x1;
    for (var k=0;k<=n;k++){ var x=a+(b-a)*k/n, y=c.f(x); if(!isFinite(y)||y<y0-(y1-y0)||y>y1+(y1-y0)){ pen=false; continue; } d.push((pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1)); pen=true; }
    s.push('<path d="'+d.join(' ')+'" fill="none" stroke="'+(c.color||'#2f4fa2')+'" stroke-width="'+(c.width||3.5)+'" stroke-linecap="round"'+(c.dash?' stroke-dasharray="10,7"':'')+'/>');
  });
  (o.vlines||[]).forEach(function(c){ s.push('<line x1="'+X(c.x)+'" y1="0" x2="'+X(c.x)+'" y2="'+H+'" stroke="'+(c.color||'#2f4fa2')+'" stroke-width="'+(c.width||3)+'"'+(c.dash?' stroke-dasharray="8,6"':'')+'/>'); });
  (o.segs||[]).forEach(function(c){ s.push('<line x1="'+X(c[0])+'" y1="'+Y(c[1])+'" x2="'+X(c[2])+'" y2="'+Y(c[3])+'" stroke="'+(c[4]||'#f28a2e')+'" stroke-width="'+(c[6]||3.5)+'"'+(c[5]?' stroke-dasharray="7,5"':'')+' stroke-linecap="round"/>'); });
  (o.pts||[]).forEach(function(p){ s.push('<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="'+(p[3]||7)+'" fill="'+(p[2]||'#f28a2e')+'" stroke="#1c2541" stroke-width="2"/>'); });
  (o.labels||[]).forEach(function(p){ s.push('<text x="'+X(p[0])+'" y="'+(Y(p[1])+6)+'" font-size="'+(p[4]||17)+'" font-weight="700" text-anchor="'+(p[5]||'middle')+'" fill="'+(p[3]||'#c2410c')+'" font-family="Fredoka, Lexend" stroke="#fff" stroke-width="4" paint-order="stroke">'+p[2]+'</text>'); });
  s.push('</svg>');
  return { html: s.join(''), X:X, Y:Y,
    /* click position (snapped) from an event on the rendered svg */
    at: function(evt, svgEl, snap){ var r=svgEl.getBoundingClientRect(); var px=(evt.clientX-r.left)/r.width*W, py=(evt.clientY-r.top)/r.height*H;
      var x=x0+px/W*(x1-x0), y=y0+(H-py)/H*(y1-y0); if(snap!==false){ x=Math.round(x); y=Math.round(y);} return [x,y]; } };
};
/* compact step builders: texts are [en, es] pairs (or plain strings for both) */
function P2(x){ if(x==null) return x; if(Array.isArray(x)) return {en:x[0],es:x[1]}; return x; }
SB.num = function(ask, ans, hints, why, o){ o=o||{}; return {ask:P2(ask),kind:'num',ans:ans,hints:(hints||[]).map(P2),why:P2(why),tol:o.tol,show:o.show}; };
SB.pick = function(rng, ask, right, wrongs, hints, why){ var c=SB.choices(rng, P2(right), (wrongs||[]).map(P2)); return {ask:P2(ask),kind:'choice',opts:c.opts,ans:c.ans,hints:(hints||[]).map(P2),why:P2(why)}; };
SB.fixed = function(ask, opts, ans, hints, why){ return {ask:P2(ask),kind:'choice',opts:opts.map(P2),ans:ans,hints:(hints||[]).map(P2),why:P2(why)}; };
SB.Q = P2;
/* ---------- page ---------- */
var CFG, state = { tab: 'play', seed: 0, solved: 0 };
function key(){ return 'dillo-sandbox-'+(CFG.gk||'')+'tm'+CFG.tm; }
/* Trail markers are named by their day ("Day 4 Trail marker" / "Marca del sendero del Día 4"); CFG.tm stays the hidden code. */
function tmName(){ return L==='es' ? 'Marca del sendero del Día '+CFG.day : 'Day '+CFG.day+' Trail marker'; }
function load(){ try { var s=JSON.parse(localStorage.getItem(key())||'{}'); state.solved=s.solved||0; } catch(e){} }
function save(){ try { localStorage.setItem(key(), JSON.stringify({solved:state.solved})); } catch(e){} }
var UI = {
  title:{en:'Reteach sandbox',es:'Práctica guiada (sandbox)'},
  tm:{en:'Trail marker',es:'Marca del sendero'}, day:{en:'Day',es:'Día'},
  note:{en:'Practice only. No points, nothing is sent to your teacher. Take your time and try as many times as you want.',es:'Solo práctica. No hay puntos y no se envía nada a tu maestro. Tómate tu tiempo e inténtalo las veces que quieras.'},
  tabs:[{en:'Play with it',es:'Explora'},{en:'Watch one',es:'Mira un ejemplo'},{en:'Your turn',es:'Tu turno'},{en:'Ready check',es:'¿Estás listo?'}],
  strat:{en:'The strategy',es:'La estrategia'}, watch:{en:'Watch for',es:'Cuidado con'},
  check:{en:'Check',es:'Revisar'}, hint:{en:'Hint',es:'Pista'}, show:{en:'Show me',es:'Muéstrame'},
  right:{en:'Yes! That is right.',es:'¡Sí! Es correcto.'}, notyet:{en:'Not yet. Try again.',es:'Todavía no. Inténtalo otra vez.'},
  shown:{en:'Here is the answer. Read why, then keep going.',es:'Aquí está la respuesta. Lee por qué y sigue adelante.'},
  typeNum:{en:'Type a number. Use - for negatives and / for fractions.',es:'Escribe un número. Usa - para negativos y / para fracciones.'},
  newp:{en:'New problem',es:'Problema nuevo'}, nextStep:{en:'Next step',es:'Siguiente paso'}, another:{en:'Show another example',es:'Ver otro ejemplo'},
  solved:{en:'Problems solved here',es:'Problemas resueltos aquí'},
  great:{en:'You solved it! Every step is right.',es:'¡Lo resolviste! Todos los pasos están bien.'},
  start:{en:'Start the ready check',es:'Empezar la prueba de preparación'},
  rcIntro:{en:'3 problems. No hints this time, one try per step. Get all 3 right and you are ready to ask your teacher about a Trail marker retake.',es:'3 problemas. Esta vez no hay pistas y tienes un intento por paso. Si contestas los 3 bien, estás listo para pedirle a tu maestro volver a intentar la Marca del sendero.'},
  rcOf:{en:'Problem',es:'Problema'}, of:{en:'of',es:'de'},
  ready:{en:'Ready! Show this screen to your teacher.',es:'¡Listo! Muéstrale esta pantalla a tu maestro.'},
  readySub:{en:'You got 3 of 3 on the ready check. Ask your teacher if you can retake the Trail marker.',es:'Obtuviste 3 de 3 en la prueba de preparación. Pregúntale a tu maestro si puedes volver a intentar la Marca del sendero.'},
  notReady:{en:'Almost there. Go back to "Your turn" for a few more, then try again.',es:'Ya casi. Regresa a "Tu turno" para practicar un poco más y vuelve a intentarlo.'},
  again:{en:'Try the ready check again',es:'Intentar otra vez'},
  back:{en:'All sandboxes',es:'Todas las prácticas'},
  foot:{en:'original practice items · practice only, nothing is sent',es:'ejercicios originales · solo práctica, no se envía nada'},
  step:{en:'Step',es:'Paso'}
};
SB.UI = UI;
SB.page = function(cfg){ CFG=cfg; SB._cfg=cfg; if(cfg.typeNum) UI.typeNum=cfg.typeNum; load(); state.seed = Math.floor(Math.random()*1e9); render(); };
function render(){
  document.documentElement.lang = L;
  document.title = 'Dillo Climb · '+T(UI.title)+' · '+tmName();
  var app=document.getElementById('app');
  var h='';
  h+='<header class="top"><div class="brand"><img src="../img/logo.png" alt="" height="44"><div><div class="bt">Dillo Climb</div><div class="bs">'+T(CFG.grade)+' · '+T(UI.title)+'</div></div></div>';
  h+='<div class="row"><a class="btn sm" href="../'+location.hash.replace(/[^#=\w-]/g,'')+'">'+T(UI.back)+'</a><div class="lang" role="group" aria-label="Language / Idioma"><button data-l="en" aria-pressed="'+(L==='en')+'">English</button> <button data-l="es" aria-pressed="'+(L==='es')+'">Español</button></div></div></header>';
  h+='<main><section class="card hero"><img src="../img/'+(CFG.img||'cumbre-thinking')+'.png" alt=""><div><div class="kick">'+tmName()+' · '+T(CFG.trail)+'</div><h1>'+T(CFG.topic)+'</h1><div class="note">'+T(UI.note)+'</div></div></section>';
  h+='<details class="card" open><summary><h2 style="display:inline">'+T(UI.strat)+': <span style="color:#c2410c">'+T(CFG.strategy.name)+'</span></h2></summary><ol class="strat">'+CFG.strategy.steps.map(function(s){return '<li>'+M(T(s))+'</li>';}).join('')+'</ol>';
  h+='<div class="watch"><h3>'+T(UI.watch)+'</h3><ul>'+CFG.watch.map(function(s){return '<li>'+M(T(s))+'</li>';}).join('')+'</ul></div></details>';
  h+='<section class="card"><div class="tabs" role="tablist">'+UI.tabs.map(function(t,i){ var id=['play','watch','turn','ready'][i]; return '<button role="tab" data-tab="'+id+'" aria-selected="'+(state.tab===id)+'"><span class="n">'+(i+1)+'</span>'+T(t)+'</button>'; }).join('')+'</div><div id="pane"></div></section>';
  h+='<div class="foot">Dillo Climb · '+T(CFG.grade)+' · '+T(UI.foot)+'</div></main>';
  app.innerHTML=h;
  app.querySelectorAll('.lang button').forEach(function(b){ b.onclick=function(){ L=b.getAttribute('data-l'); try{localStorage.setItem('dillo-lang',L);}catch(e){} render(); }; });
  app.querySelectorAll('[data-tab]').forEach(function(b){ b.onclick=function(){ state.tab=b.getAttribute('data-tab'); render(); }; });
  pane();
}
function pane(){
  var p=document.getElementById('pane');
  if (state.tab==='play'){ p.innerHTML='<p class="muted">'+T(CFG.playIntro||{en:'Move the sliders and buttons. Watch what changes.',es:'Mueve los controles. Observa qué cambia.'})+'</p><div id="model"></div>'; CFG.model(document.getElementById('model'), SB); }
  else if (state.tab==='watch') watchOne(p);
  else if (state.tab==='turn') yourTurn(p);
  else readyCheck(p);
}
function probHead(pr){ return '<div class="pq">'+M(T(pr.q))+'</div>'+(pr.visual?'<div style="margin:6px 0 10px">'+pr.visual+'</div>':''); }
function watchOne(p){
  var rng=SB.rng(state.seed+777), pr=CFG.gen(rng), shown=0;
  function draw(){
    var h='<div class="prob">'+probHead(pr);
    for (var i=0;i<shown;i++){ var s=pr.steps[i]; h+='<div class="step"><div class="ask"><span class="sn">'+T(UI.step)+' '+(i+1)+'</span>'+M(T(s.ask))+'</div><div class="big">'+M(ansText(s))+'</div><div class="why">'+M(T(s.why))+'</div></div>'; }
    h+='</div><div class="row" style="margin-top:12px">';
    if (shown<pr.steps.length) h+='<button class="btn pri" id="nx">'+T(UI.nextStep)+' ('+(shown+1)+' '+T(UI.of)+' '+pr.steps.length+')</button>';
    else h+='<div class="done">'+M(T(pr.wrap||{en:'That is the whole climb. Now try one in "Your turn".',es:'Esa es toda la escalada. Ahora intenta uno en "Tu turno".'}))+'</div>';
    h+='<button class="btn" id="an">'+T(UI.another)+'</button></div>';
    p.innerHTML=h;
    var nx=document.getElementById('nx'); if(nx) nx.onclick=function(){ shown++; draw(); };
    document.getElementById('an').onclick=function(){ state.seed++; watchOne(p); };
  }
  draw();
}
function ansText(s){ if (s.kind==='choice') return T(s.opts[s.ans]); return s.show!=null ? T(s.show) : SB.n(s.ans); }
/* runs one problem; opts: {strict:true} for ready check. cb(allRightFirstTry) when finished */
function runProblem(host, pr, opts, cb){
  var i=0, clean=true;
  host.innerHTML='<div class="prob">'+probHead(pr)+'<div class="steps"></div></div>';
  var box=host.querySelector('.steps');
  function step(){
    if (i>=pr.steps.length){ cb(clean); return; }
    var s=pr.steps[i], tries=0, hints=0, d=document.createElement('div'); d.className='step'; SB._step=s;
    var h='<div class="ask"><span class="sn">'+T(UI.step)+' '+(i+1)+' '+T(UI.of)+' '+pr.steps.length+'</span>'+M(T(s.ask))+'</div>';
    if (s.kind==='choice') h+='<div class="choices">'+s.opts.map(function(o,k){ return '<button class="choice" data-k="'+k+'">'+M(T(o))+'</button>'; }).join('')+'</div>';
    else h+='<div class="row"><input class="ni" inputmode="text" autocomplete="off" aria-label="'+SB.esc(T(UI.typeNum))+'"><button class="btn pri ck">'+T(UI.check)+'</button></div><div class="muted">'+T(UI.typeNum)+'</div>';
    if (!opts.strict) h+='<div class="row" style="margin-top:6px"><button class="btn sm hb">'+T(UI.hint)+'</button><button class="btn sm sb" style="display:none">'+T(UI.show)+'</button></div>';
    h+='<div class="fb" aria-live="polite"></div><div class="hs"></div>';
    d.innerHTML=h; box.appendChild(d);
    var fb=d.querySelector('.fb'), hs=d.querySelector('.hs');
    function finish(ok, reveal){
      d.querySelectorAll('button,input').forEach(function(b){ b.disabled=true; });
      if (s.kind==='choice') d.querySelector('[data-k="'+s.ans+'"]').classList.add('right');
      else if (reveal) d.querySelector('.ni').value = ansText(s).replace(/<[^>]+>/g,'');
      fb.className='fb '+(ok?'ok':'no'); fb.innerHTML = ok ? '✓ '+T(UI.right) : (opts.strict ? '✗ '+M(ansText(s)) : T(UI.shown));
      if (!opts.strict || !ok) hs.insertAdjacentHTML('beforeend','<div class="why">'+M(T(s.why))+'</div>');
      if (!ok) clean=false;
      i++; setTimeout(step, opts.strict?350:150);
    }
    function wrong(el){
      tries++; if (el) el.classList.add('wrong');
      if (opts.strict){ finish(false,true); return; }
      fb.className='fb no'; fb.textContent=T(UI.notyet);
      if (hints<1) showHint();
      if (tries>=2) d.querySelector('.sb').style.display='';
    }
    function showHint(){ var hl=s.hints||[]; if (hints<hl.length){ hs.insertAdjacentHTML('beforeend','<div class="hint">💡 '+M(T(hl[hints]))+'</div>'); hints++; } if (hints>=hl.length && !opts.strict){ var hb=d.querySelector('.hb'); if(hb) hb.disabled=true; } }
    if (s.kind==='choice') d.querySelectorAll('.choice').forEach(function(b){ b.onclick=function(){ var k=+b.getAttribute('data-k'); if(k===s.ans) finish(tries===0||!opts.strict); else wrong(b); }; });
    else {
      var inp=d.querySelector('.ni'), go=function(){ var v=SB.parse(inp.value); if(isNaN(v)){ fb.className='fb no'; fb.textContent=T(UI.typeNum); return; } if(Math.abs(v-s.ans)<=(s.tol!=null?s.tol:(Math.abs(s.ans-Math.round(s.ans))>1e-9?0.006:1e-6))) finish(true); else wrong(null); };
      d.querySelector('.ck').onclick=go; inp.onkeydown=function(e){ if(e.key==='Enter') go(); }; setTimeout(function(){ try{ inp.focus({preventScroll:true}); }catch(e){} },30);
    }
    if (!opts.strict){ d.querySelector('.hb').onclick=showHint; d.querySelector('.sb').onclick=function(){ finish(false,true); }; }
  }
  step();
}
function yourTurn(p){
  p.innerHTML='<div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="counter">'+T(UI.solved)+': '+state.solved+'</span><button class="btn" id="np">'+T(UI.newp)+'</button></div><div id="ph"></div><div id="pd"></div>';
  var rng=SB.rng(state.seed), pr=CFG.gen(rng);
  document.getElementById('np').onclick=function(){ state.seed++; yourTurn(p); };
  runProblem(document.getElementById('ph'), pr, {}, function(){
    state.solved++; save();
    document.getElementById('pd').innerHTML='<div class="done">🎉 '+T(UI.great)+' <button class="btn pri" id="np2">'+T(UI.newp)+'</button></div>';
    p.querySelector('.counter').textContent=T(UI.solved)+': '+state.solved;
    document.getElementById('np2').onclick=function(){ state.seed++; yourTurn(p); };
  });
}
function readyCheck(p){
  p.innerHTML='<p>'+T(UI.rcIntro)+'</p><button class="btn pri" id="rs">'+T(UI.start)+'</button>';
  document.getElementById('rs').onclick=function(){
    var base=Math.floor(Math.random()*1e9), k=0, score=0;
    function next(){
      if (k>=3){
        var ok=score===3, d=new Date();
        p.innerHTML = ok ? '<div class="ready"><img src="../img/cumbre-celebrating.png" alt=""><div class="score">3 '+T(UI.of)+' 3</div><h2>'+T(UI.ready)+'</h2><p>'+T(UI.readySub)+'</p><p class="muted">'+tmName()+' · '+d.toLocaleString(L==='es'?'es-US':'en-US')+'</p></div>'
          : '<div class="notyet"><div class="score">'+score+' '+T(UI.of)+' 3</div><p>'+T(UI.notReady)+'</p><button class="btn pri" id="ra">'+T(UI.again)+'</button></div>';
        var ra=document.getElementById('ra'); if(ra) ra.onclick=function(){ readyCheck(p); };
        return;
      }
      p.innerHTML='<div class="counter">'+T(UI.rcOf)+' '+(k+1)+' '+T(UI.of)+' 3</div><div id="rh"></div><div id="rd"></div>';
      var pr=CFG.gen(SB.rng(base+k*101));
      runProblem(document.getElementById('rh'), pr, {strict:true}, function(clean){ if(clean) score++; k++;
        document.getElementById('rd').innerHTML='<div class="row" style="margin-top:10px"><button class="btn pri" id="rn">'+T(UI.nextStep)+' →</button></div>';
        document.getElementById('rn').onclick=next; });
    }
    next();
  };
}
/* ---------- small UI helpers for models ---------- */
SB.slider = function(id, label, min, max, step, val){ return '<label>'+label+' <span class="val" id="'+id+'v">'+SB.n(val)+'</span><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></label>'; };
SB.seg = function(id, opts, cur){ return '<div class="seg" id="'+id+'">'+opts.map(function(o){ return '<button data-v="'+o[0]+'" aria-pressed="'+(o[0]===cur)+'">'+o[1]+'</button>'; }).join('')+'</div>'; };
SB.bindSeg = function(root, id, fn){ root.querySelectorAll('#'+id+' button').forEach(function(b){ b.onclick=function(){ root.querySelectorAll('#'+id+' button').forEach(function(x){ x.setAttribute('aria-pressed', x===b); }); fn(b.getAttribute('data-v')); }; }); };
SB.bindSliders = function(root, ids, fn){ ids.forEach(function(id){ var e=root.querySelector('#'+id); e.oninput=function(){ root.querySelector('#'+id+'v').textContent=SB.n(+e.value); fn(); }; }); };
SB.val = function(root,id){ return +root.querySelector('#'+id).value; };
})();
/* ---------- extra drawing helpers for grades 3-8 ---------- */
(function(){
var SB=window.SB;
/* number line: o={min,max,step,lab(label every),w,pts:[[x,color,label]],jumps:[[a,b,color,text]],open:[x],ray:[x,dir,color],fmt:fn} */
SB.nl = function(o){
  var W=o.w||520, H=o.h||(o.jumps&&o.jumps.length?110:80), pad=26, a=o.min, b=o.max, st=o.step||1, lab=o.lab||st;
  var X=function(v){ return pad+(v-a)/(b-a)*(W-2*pad); }, y=H-36, fmt=o.fmt||SB.n;
  var s=['<svg class="nl" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" style="max-width:100%">'];
  s.push('<line x1="'+(pad-14)+'" y1="'+y+'" x2="'+(W-pad+14)+'" y2="'+y+'" stroke="#1c2541" stroke-width="2"/>');
  s.push('<polygon points="'+(W-pad+18)+','+y+' '+(W-pad+8)+','+(y-5)+' '+(W-pad+8)+','+(y+5)+'" fill="#1c2541"/><polygon points="'+(pad-18)+','+y+' '+(pad-8)+','+(y-5)+' '+(pad-8)+','+(y+5)+'" fill="#1c2541"/>');
  var k=0; for (var v=a; v<=b+1e-9; v=a+(++k)*st){ var big=Math.abs((v-a)/lab-Math.round((v-a)/lab))<1e-6;
    s.push('<line x1="'+X(v)+'" y1="'+(y-(big?9:5))+'" x2="'+X(v)+'" y2="'+(y+(big?9:5))+'" stroke="#1c2541" stroke-width="'+(big?2:1.2)+'"/>');
    if (big) s.push('<text x="'+X(v)+'" y="'+(y+26)+'" font-size="14" text-anchor="middle" font-family="Lexend" fill="#1c2541">'+fmt(Math.round(v*1e6)/1e6)+'</text>'); }
  (o.jumps||[]).forEach(function(j){ var x1=X(j[0]), x2=X(j[1]), mx=(x1+x2)/2, hh=Math.min(42,Math.abs(x2-x1)/2+12);
    s.push('<path d="M'+x1+' '+(y-4)+' Q'+mx+' '+(y-4-hh*1.6)+' '+x2+' '+(y-4)+'" fill="none" stroke="'+(j[2]||'#f28a2e')+'" stroke-width="2.5"/>');
    s.push('<polygon points="'+x2+','+(y-4)+' '+(x2-(x2>x1?9:-9))+','+(y-12)+' '+(x2-(x2>x1?3:-3))+','+(y-15)+'" fill="'+(j[2]||'#f28a2e')+'"/>');
    if (j[3]) s.push('<text x="'+mx+'" y="'+(y-hh*0.9-8)+'" font-size="13" font-weight="700" text-anchor="middle" font-family="Lexend" fill="#c2410c" stroke="#fff" stroke-width="3" paint-order="stroke">'+j[3]+'</text>'); });
  if (o.ray){ var rx=X(o.ray[0]), ex=o.ray[1]>0?W-pad+10:pad-10; s.push('<line x1="'+rx+'" y1="'+y+'" x2="'+ex+'" y2="'+y+'" stroke="'+(o.ray[2]||'#2f4fa2')+'" stroke-width="6"/>'); }
  (o.pts||[]).forEach(function(p){ var op=p[3]==='open'; s.push('<circle cx="'+X(p[0])+'" cy="'+y+'" r="7" fill="'+(op?'#fff':(p[1]||'#f28a2e'))+'" stroke="'+(op?(p[1]||'#2f4fa2'):'#1c2541')+'" stroke-width="'+(op?3:2)+'"/>');
    if (p[2]) s.push('<text x="'+X(p[0])+'" y="'+(y-14)+'" font-size="14" font-weight="700" text-anchor="middle" font-family="Fredoka, Lexend" fill="#c2410c" stroke="#fff" stroke-width="3" paint-order="stroke">'+p[2]+'</text>'); });
  s.push('</svg>');
  return {html:s.join(''), X:X, at:function(evt,svgEl){ var r=svgEl.getBoundingClientRect(); var px=(evt.clientX-r.left)/r.width*W; var v=a+(px-pad)/(W-2*pad)*(b-a); return Math.max(a,Math.min(b,Math.round(v/st)*st)); }};
};
/* fraction bar: n parts, k shaded; o={w,h,color,label} */
SB.fbar = function(n,k,o){ o=o||{}; var W=o.w||360, H=o.h||46, s='<svg viewBox="0 0 '+(W+4)+' '+(H+4)+'" width="'+(W+4)+'" height="'+(H+4)+'" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;display:block">';
  for (var i=0;i<n;i++){ s+='<rect data-i="'+i+'" x="'+(2+i*W/n)+'" y="2" width="'+(W/n)+'" height="'+H+'" fill="'+(i<k?(o.color||'#f28a2e'):'#fff')+'" stroke="#1c2541" stroke-width="2"/>'; }
  if (o.label) s+='<text x="'+(W/2+2)+'" y="'+(H/2+8)+'" font-size="16" text-anchor="middle" font-family="Fredoka, Lexend" font-weight="700">'+o.label+'</text>';
  return s+'</svg>'; };
/* dot array r x c */
SB.array = function(r,c,o){ o=o||{}; var d=o.d||26, s='<svg viewBox="0 0 '+(c*d+8)+' '+(r*d+8)+'" width="'+(c*d+8)+'" height="'+(r*d+8)+'" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;display:block">';
  for (var i=0;i<r;i++) for (var j=0;j<c;j++) s+='<circle cx="'+(4+d/2+j*d)+'" cy="'+(4+d/2+i*d)+'" r="'+(d*0.36)+'" fill="'+(o.color&&o.color(i,j)||'#2f4fa2')+'"/>';
  return s+'</svg>'; };
/* unit grid rectangle(s): cells [[x,y]] shaded on a w x h grid */
SB.cells = function(w,h,on,o){ o=o||{}; var d=o.d||28, s='<svg viewBox="0 0 '+(w*d+4)+' '+(h*d+4)+'" width="'+(w*d+4)+'" height="'+(h*d+4)+'" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;display:block">';
  for (var i=0;i<w;i++) for (var j=0;j<h;j++){ var f=on(i,j); s+='<rect x="'+(2+i*d)+'" y="'+(2+j*d)+'" width="'+d+'" height="'+d+'" fill="'+(f||'#fff')+'" stroke="'+(f?'#1c2541':'#d8cfbb')+'" stroke-width="'+(f?1.5:1)+'"/>'; }
  return s+'</svg>'; };
/* simple table */
SB.table = function(head, rows, cls){ return '<table class="t'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+SB.M(SB.T(h))+'</th>';}).join('')+'</tr>':'')+rows.map(function(r){ return '<tr>'+r.map(function(c){return '<td>'+SB.M(SB.T(c))+'</td>';}).join('')+'</tr>'; }).join('')+'</table>'; };
/* bar graph: cats [{en,es}|str], vals, max, step */
SB.bars = function(cats, vals, max, step, o){ o=o||{}; var W=o.w||420, H=o.h||240, L=40, B=30, n=cats.length, bw=(W-L-10)/n;
  var Y=function(v){ return H-B-(v/max)*(H-B-12); }, s='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;display:block">';
  for (var v=0; v<=max+1e-9; v+=step){ s+='<line x1="'+L+'" y1="'+Y(v)+'" x2="'+(W-6)+'" y2="'+Y(v)+'" stroke="#e2dccd"/><text x="'+(L-6)+'" y="'+(Y(v)+5)+'" font-size="13" text-anchor="end" font-family="Lexend">'+v+'</text>'; }
  s+='<line x1="'+L+'" y1="'+Y(0)+'" x2="'+(W-6)+'" y2="'+Y(0)+'" stroke="#1c2541" stroke-width="2"/><line x1="'+L+'" y1="8" x2="'+L+'" y2="'+Y(0)+'" stroke="#1c2541" stroke-width="2"/>';
  for (var i=0;i<n;i++){ s+='<rect x="'+(L+i*bw+bw*0.18)+'" y="'+Y(vals[i])+'" width="'+(bw*0.64)+'" height="'+(Y(0)-Y(vals[i]))+'" fill="'+((o.hl===i)?'#f28a2e':'#2f4fa2')+'"/><text x="'+(L+i*bw+bw/2)+'" y="'+(H-10)+'" font-size="13" text-anchor="middle" font-family="Lexend">'+SB.T(cats[i])+'</text>'; }
  return s+'</svg>'; };
SB.money = function(v){ var neg=v<0; v=Math.abs(Math.round(v*100)/100); var p=v.toFixed(2).split('.'); return (neg?'−':'')+'$'+p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',')+'.'+p[1]; };
SB.comma = function(v){ return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,','); };
})();
