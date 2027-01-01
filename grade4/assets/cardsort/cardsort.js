/* Dillo Climb digital card sort. One shared engine; each day's cards.js sets window.CS.
   Practice only: nothing is sent anywhere. Progress is kept in this browser (localStorage). */
(function () {
  var D = window.CS;
  var T = {
    en: { sub: 'Grade 4 · Day ' + D.day + ' · Digital card sort', blue: 'Blue cards', tray: 'Tan cards', trayNote: 'Drag a tan card onto its match, or tap a card and then tap a box.',
      extras: 'Extra cards (no match)', extrasNote: 'Two tan cards have no match. Put them here.', drop: 'Drop the match here', dropX: 'Drop an extra card here',
      check: 'Check my matches', reset: 'Start over', emptyTray: 'All cards are placed. Press Check.',
      good: function (n) { return n + ' of 8 cards are right. The cards that went back to the tray need another look.'; },
      none: 'Place at least one card first.', trapHint: 'One card you placed is a trap card. Trap cards look right but hide a common mistake. Check the details.',
      doneT: 'Sort complete!', doneS: function (k) { return 'You found every match and both trap cards' + (k > 1 ? ' in ' + k + ' checks.' : ' on the first check!'); },
      next: 'Now fill in your recording sheet with your partner. Write how you knew each match.', review: 'Trail notes: every match', card: 'Blue card', match: 'Match', why: 'How', trapRow: 'Trap card',
      lab: 'DILLO CLIMB · DAY ' + D.day, again: 'Do it again (shuffled)' },
    es: { sub: 'Grado 4 · Día ' + D.day + ' · Clasificación digital de tarjetas', blue: 'Tarjetas azules', tray: 'Tarjetas color café', trayNote: 'Arrastra una tarjeta color café a su pareja, o toca una tarjeta y luego toca un recuadro.',
      extras: 'Tarjetas que sobran (sin pareja)', extrasNote: 'Dos tarjetas color café no tienen pareja. Ponlas aquí.', drop: 'Suelta la pareja aquí', dropX: 'Suelta aquí una tarjeta que sobra',
      check: 'Revisar mis parejas', reset: 'Empezar de nuevo', emptyTray: 'Ya colocaste todas las tarjetas. Presiona Revisar.',
      good: function (n) { return n + ' de 8 tarjetas están bien. Las tarjetas que regresaron necesitan otra mirada.'; },
      none: 'Primero coloca al menos una tarjeta.', trapHint: 'Una tarjeta que colocaste es una trampa. Las trampas parecen correctas pero esconden un error común. Revisa los detalles.',
      doneT: '¡Clasificación completa!', doneS: function (k) { return 'Encontraste todas las parejas y las dos trampas' + (k > 1 ? ' en ' + k + ' revisiones.' : ' en la primera revisión.'); },
      next: 'Ahora completa tu hoja de registro con tu compañero. Escribe cómo supiste cada pareja.', review: 'Notas del sendero: todas las parejas', card: 'Tarjeta azul', match: 'Pareja', why: 'Cómo', trapRow: 'Trampa',
      lab: 'DILLO CLIMB · DÍA ' + D.day, again: 'Hacerlo otra vez (revuelto)' }
  };
  var qs = new URLSearchParams(location.search);
  var lang = qs.get('lang') === 'es' ? 'es' : 'en';
  var KEY = 'dillo-cs-day' + D.day;
  // tan ids: 0-5 match blue 0-5; 6-7 are traps
  var TAN = D.tan.concat(D.traps);
  var S = load() || fresh();
  var sel = null, app = document.getElementById('app');

  function fresh() { var o = [0, 1, 2, 3, 4, 5, 6, 7]; for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; } return { order: o, at: {}, ok: {}, checks: 0, done: false }; }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); return s && s.order ? s : null; } catch (e) { return null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function t(k) { return T[lang][k]; }
  function occupant(slot) { for (var k in S.at) if (S.at[k] === slot) return +k; return null; }
  function tx(c) { return lang === 'es' && c.h_es ? c.h_es : c.h; }   // Spanish card text when the card has words
  function nt(k, i) { var a = lang === 'es' && D[k + '_es'] || D[k]; return a[i] || ''; }
  function fs(c) { return 'font-size:' + c.fs + 'px'; }

  function tanCard(id) {
    var c = TAN[id], ok = S.ok[id];
    return '<div class="c tan' + (ok ? ' ok' : '') + (sel === id ? ' sel' : '') + '" data-tan="' + id + '" tabindex="' + (ok ? -1 : 0) + '" role="button" aria-pressed="' + (sel === id) + '" style="' + fs(c) + '"><span class="lab">' + t('lab') + '</span><div>' + tx(c) + '</div></div>';
  }
  function slot(name, label) {
    var o = occupant(name);
    return '<div class="slot' + (o === null ? ' empty' : '') + '" data-slot="' + name + '" tabindex="0" role="button" aria-label="' + label + '">' + (o === null ? label : tanCard(o)) + '</div>';
  }
  function render() {
    document.getElementById('subtitle').textContent = t('sub');
    document.documentElement.lang = lang;
    ['en', 'es'].forEach(function (l) { document.getElementById('lang-' + l).setAttribute('aria-pressed', String(l === lang)); });
    var title = lang === 'es' ? D.title_es : D.title;
    var h = '<h1>' + title + '</h1><div class="dir">' + D.dir_en + '<span class="es">' + D.dir_es + '</span></div>';
    h += '<div class="layout"><section aria-label="' + t('blue') + '"><h2>' + t('blue') + '</h2><div class="pairs">';
    D.blue.forEach(function (b, i) { h += '<div class="pair"><div class="c blue" style="' + fs(b) + '"><span class="lab">' + t('lab') + '</span><div>' + tx(b) + '</div></div>' + slot('b' + i, t('drop')) + '</div>'; });
    h += '</div><div class="bar"><button class="btn pri" id="chk"' + (S.done ? ' disabled' : '') + '>' + t('check') + '</button><button class="btn" id="rst">' + t('reset') + '</button><span class="msg" id="msg" role="status"></span></div><div id="hint"></div><div id="done"></div></section>';
    h += '<aside class="side"><h2>' + t('tray') + '</h2><p class="small">' + t('trayNote') + '</p><div class="tray" data-slot="tray" tabindex="-1">';
    var left = S.order.filter(function (id) { return S.at[id] === undefined; });
    h += left.length ? left.map(tanCard).join('') : '<div class="empty">' + t('emptyTray') + '</div>';
    h += '</div><h2>' + t('extras') + '</h2><p class="small">' + t('extrasNote') + '</p><div class="extras">' + slot('x0', t('dropX')) + slot('x1', t('dropX')) + '</div></aside></div>';
    app.innerHTML = h;
    if (S.done) showDone();
  }

  function place(id, target) {
    if (S.ok[id]) return;
    if (target === 'tray') { delete S.at[id]; }
    else {
      var o = occupant(target);
      if (o !== null && S.ok[o]) return;
      if (o !== null) { if (S.at[id] !== undefined) S.at[o] = S.at[id]; else delete S.at[o]; }
      S.at[id] = target;
    }
    sel = null; save(); render();
  }
  function correct(id, s) { return id < 6 ? s === 'b' + id : (s === 'x0' || s === 'x1'); }
  function check() {
    var placed = Object.keys(S.at).map(Number);
    var msg = document.getElementById('msg');
    if (!placed.length) { msg.className = 'msg warn'; msg.textContent = t('none'); return; }
    S.checks++;
    var wrong = [], trapInBlue = false;
    placed.forEach(function (id) { if (correct(id, S.at[id])) S.ok[id] = true; else { wrong.push(id); if (id >= 6 && S.at[id][0] === 'b') trapInBlue = true; delete S.at[id]; } });
    var n = Object.keys(S.ok).length;
    S.done = n === 8; save(); render();
    msg = document.getElementById('msg');
    if (S.done) { var dn = document.querySelector('.done'); if (dn) dn.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    msg.className = 'msg ' + (wrong.length ? 'warn' : 'good'); msg.textContent = t('good')(n);
    wrong.forEach(function (id) { var el = app.querySelector('[data-tan="' + id + '"]'); if (el) el.classList.add('bad'); });
    if (trapInBlue) document.getElementById('hint').innerHTML = '<div class="hint"><img src="../../assets/img/cumbre-thinking.png" alt="">' + t('trapHint') + '</div>';
  }
  function showDone() {
    var h = '<div class="done"><div class="hd"><img src="../../assets/img/cumbre-celebrating.png" alt="Cumbre celebrating"><div><h2>' + t('doneT') + '</h2><p>' + t('doneS')(S.checks) + '</p><p><b>' + t('next') + '</b></p></div></div>';
    h += '<h2 style="margin-top:12px">' + t('review') + '</h2><table class="rev"><tr><th>' + t('card') + '</th><th>' + t('match') + '</th><th>' + t('why') + '</th></tr>';
    D.blue.forEach(function (b, i) { h += '<tr><td class="mini">' + tx(b) + '</td><td class="mini">' + tx(D.tan[i]) + '</td><td>' + nt('how', i) + '</td></tr>'; });
    D.traps.forEach(function (c, i) { h += '<tr><td>' + t('trapRow') + '</td><td class="mini">' + tx(c) + '</td><td>' + nt('trap_how', i) + '</td></tr>'; });
    h += '</table><div class="bar"><button class="btn" id="again">' + t('again') + '</button></div></div>';
    document.getElementById('done').innerHTML = h;
  }

  // ---- tap / keyboard
  app.addEventListener('click', function (e) {
    if (e.target.closest('#chk')) return check();
    if (e.target.closest('#rst') || e.target.closest('#again')) { S = fresh(); sel = null; save(); return render(); }
    if (dragMoved) return;
    var c = e.target.closest('.c.tan'), sl = e.target.closest('[data-slot]');
    if (c && !S.ok[+c.dataset.tan]) {
      var id = +c.dataset.tan;
      if (sel !== null && sel !== id && sl && sl.dataset.slot !== 'tray') return place(sel, sl.dataset.slot);
      sel = sel === id ? null : id; render();
      var f = app.querySelector('[data-tan="' + id + '"]'); if (f) f.focus();
      return;
    }
    if (sl && sel !== null) place(sel, sl.dataset.slot);
  });
  app.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target.closest('.c.tan,[data-slot]'); if (!el) return;
    e.preventDefault(); el.click();
  });

  // ---- drag (mouse, pen, touch)
  var drag = null, dragMoved = false;
  app.addEventListener('pointerdown', function (e) {
    var c = e.target.closest('.c.tan'); if (!c || S.ok[+c.dataset.tan] || e.button > 0) return;
    drag = { id: +c.dataset.tan, el: c, x: e.clientX, y: e.clientY, ghost: null, r: c.getBoundingClientRect() };
    dragMoved = false;
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag) return;
    if (!drag.ghost) {
      if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) < 8) return;
      dragMoved = true;
      var g = drag.el.cloneNode(true); g.classList.add('ghost'); g.style.width = drag.r.width + 'px'; g.style.height = drag.r.height + 'px';
      document.body.appendChild(g); drag.ghost = g; drag.el.style.opacity = '.3';
    }
    drag.ghost.style.left = (e.clientX - drag.r.width / 2) + 'px'; drag.ghost.style.top = (e.clientY - 30) + 'px';
    app.querySelectorAll('.over').forEach(function (x) { x.classList.remove('over'); });
    var t2 = target(e); if (t2) t2.classList.add('over');
    if (e.clientY < 50) window.scrollBy(0, -14); else if (e.clientY > window.innerHeight - 50) window.scrollBy(0, 14);
    e.preventDefault();
  }, { passive: false });
  function target(e) { var u = document.elementFromPoint(e.clientX, e.clientY); return u && u.closest('[data-slot]'); }
  window.addEventListener('pointerup', function (e) {
    if (!drag) return;
    var d = drag; drag = null;
    if (!d.ghost) return;
    d.ghost.remove();
    var tg = target(e);
    if (tg) place(d.id, tg.dataset.slot); else { d.el.style.opacity = ''; }
    setTimeout(function () { dragMoved = false; }, 0);
  });

  document.getElementById('lang-en').onclick = function () { lang = 'en'; render(); };
  document.getElementById('lang-es').onclick = function () { lang = 'es'; render(); };
  render();
})();
