/* Dillo Climb · Sign-up page (teacher script v10+). Students type name, period and a nickname once and get a Dillo ID.
   Class link: join/?s=<teacher's web app URL>   (&lang=es for Spanish, &preview=1 for a teacher preview)
   No district IDs are asked for. The teacher opens/closes sign-up and approves nicknames on the dashboard (Sign-ups page). */
(function () {
  var P = new URLSearchParams(location.search);
  var SERVER = P.get('s') || '';
  var PREVIEW = P.get('preview') === '1';
  if (PREVIEW) SERVER = '';
  var T = {
    en: { sub: 'Algebra I · Sign up', h: 'Get your Dillo ID', intro: 'Sign up once, on the first day. You get a Dillo ID that you type on every Dillo Climb page. Use your real name: only your teacher sees it. Everyone else sees your nickname.',
      tabJoin: 'Get my Dillo ID', tabNick: 'Change my nickname', first: 'First name', last: 'Last name', period: 'Class period', pick: 'Choose…', nick: 'Nickname for the leaderboard',
      nickHelp: '3 to 14 letters or numbers, no spaces. Don’t use your real name. Keep it school-friendly: your teacher checks every nickname.', go: 'Get my Dillo ID', sending: 'Signing you up…',
      checking: 'Checking with your teacher’s Sheet…', closed: 'Sign-up isn’t open right now. Your teacher will open it when it’s time. If you already signed up, ask your teacher for your Dillo ID.',
      nolink: 'This link isn’t connected to your teacher’s Sheet. Ask your teacher for the class sign-up link.', offline: 'Couldn’t reach your teacher’s Sheet. Check your internet and try again.',
      done: 'You’re signed up!', yourId: 'Your Dillo ID', write: 'Write this number on your goal sheet and inside your binder. You type it on every Dillo Climb page. If you forget it, ask your teacher.',
      yourNick: 'Your nickname', waits: 'Your teacher will OK it soon. Until then the leaderboard shows Climber', start: 'Start Base camp →', another: 'Sign up someone else on this device',
      idl: 'Your Dillo ID', newNick: 'New nickname', ask: 'Ask for this nickname', asked: 'Got it! Your teacher will check your new nickname. Until they OK it, you keep your old one.',
      pv: '<b>Teacher preview</b> · this is what students see. Nothing is sent to your Sheet.',
      err: { name: 'Type your first and last name using letters only.', period: 'Choose your class period.', already: 'You’re already signed up in this period. Ask your teacher for your Dillo ID.', full: 'Your teacher’s list is full. Tell your teacher.',
        closed: 'Sign-up just closed. Ask your teacher.', nick_len: 'Your nickname needs 3 to 14 letters or numbers.', nick_chars: 'Use only letters and numbers in your nickname: no spaces or symbols.', nick_taken: 'Someone already has that nickname. Try another one.',
        nick_name: 'Don’t use your real name in your nickname. Pick something else.', nick_bad: 'That nickname isn’t school-friendly. Pick another one.', nick_same: 'That’s already your nickname.', id: 'Type your Dillo ID (numbers only).',
        nomatch: 'That Dillo ID and first name don’t match. Check them, or ask your teacher.', server_error: 'Something went wrong. Try again, or ask your teacher.', bad_request: 'This page needs your teacher’s newest Sheet. Tell your teacher.' } },
    es: { sub: 'Álgebra I · Inscripción', h: 'Obtén tu número Dillo', intro: 'Inscríbete una sola vez, el primer día. Recibirás un número Dillo que escribirás en cada página de Dillo Climb. Usa tu nombre real: solo tu maestro(a) lo ve. Los demás ven tu apodo.',
      tabJoin: 'Obtener mi número Dillo', tabNick: 'Cambiar mi apodo', first: 'Nombre', last: 'Apellido', period: 'Periodo de clase', pick: 'Elige…', nick: 'Apodo para la tabla de posiciones',
      nickHelp: 'De 3 a 14 letras o números, sin espacios. No uses tu nombre real. Que sea apropiado para la escuela: tu maestro(a) revisa cada apodo.', go: 'Obtener mi número Dillo', sending: 'Inscribiéndote…',
      checking: 'Revisando con la hoja de tu maestro(a)…', closed: 'La inscripción no está abierta ahora. Tu maestro(a) la abrirá cuando sea el momento. Si ya te inscribiste, pídele tu número Dillo a tu maestro(a).',
      nolink: 'Este enlace no está conectado a la hoja de tu maestro(a). Pídele a tu maestro(a) el enlace de inscripción de la clase.', offline: 'No se pudo conectar con la hoja de tu maestro(a). Revisa tu conexión a internet e intenta otra vez.',
      done: '¡Ya estás inscrito(a)!', yourId: 'Tu número Dillo', write: 'Escribe este número en tu hoja de metas y dentro de tu carpeta. Lo escribirás en cada página de Dillo Climb. Si lo olvidas, pregúntale a tu maestro(a).',
      yourNick: 'Tu apodo', waits: 'Tu maestro(a) lo aprobará pronto. Mientras tanto, la tabla de posiciones muestra Climber', start: 'Empezar el Campamento base →', another: 'Inscribir a otra persona en este dispositivo',
      idl: 'Tu número Dillo', newNick: 'Apodo nuevo', ask: 'Pedir este apodo', asked: '¡Listo! Tu maestro(a) revisará tu apodo nuevo. Hasta que lo apruebe, conservas el anterior.',
      pv: '<b>Vista previa del maestro</b> · esto es lo que ven los estudiantes. No se envía nada a tu hoja.',
      err: { name: 'Escribe tu nombre y apellido usando solo letras.', period: 'Elige tu periodo de clase.', already: 'Ya estás inscrito(a) en este periodo. Pídele tu número Dillo a tu maestro(a).', full: 'La lista de tu maestro(a) está llena. Avísale a tu maestro(a).',
        closed: 'La inscripción acaba de cerrarse. Pregúntale a tu maestro(a).', nick_len: 'Tu apodo necesita de 3 a 14 letras o números.', nick_chars: 'Usa solo letras y números en tu apodo: sin espacios ni símbolos.', nick_taken: 'Alguien ya tiene ese apodo. Prueba otro.',
        nick_name: 'No uses tu nombre real en tu apodo. Elige otro.', nick_bad: 'Ese apodo no es apropiado para la escuela. Elige otro.', nick_same: 'Ese ya es tu apodo.', id: 'Escribe tu número Dillo (solo números).',
        nomatch: 'Ese número Dillo y ese nombre no coinciden. Revísalos o pregúntale a tu maestro(a).', server_error: 'Algo salió mal. Intenta otra vez o pregúntale a tu maestro(a).', bad_request: 'Esta página necesita la hoja más nueva de tu maestro(a). Avísale a tu maestro(a).' } }
  };
  var S = { lang: 'en', mode: 'join', state: 'checking', msg: '', msgCls: '', done: null, asked: false, f: {} };
  var app = document.getElementById('app');
  function t(k) { return T[S.lang][k]; }
  function errText(code) { return T[S.lang].err[code] || T[S.lang].err.server_error; }
  function el(tag, attrs, html) { var x = document.createElement(tag); if (attrs) for (var a in attrs) x.setAttribute(a, attrs[a]); if (html != null) x.innerHTML = html; return x; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function setLang(l) { keep(); S.lang = l; document.documentElement.lang = l; document.getElementById('lang-en').setAttribute('aria-pressed', l === 'en'); document.getElementById('lang-es').setAttribute('aria-pressed', l === 'es'); document.getElementById('subtitle').textContent = t('sub'); render(); }
  document.getElementById('lang-en').onclick = function () { setLang('en'); };
  document.getElementById('lang-es').onclick = function () { setLang('es'); };
  function keep() { ['first', 'last', 'period', 'nick', 'id', 'nfirst', 'nnick'].forEach(function (k) { var x = document.getElementById('f-' + k); if (x) S.f[k] = x.value; }); }
  function val(k) { return esc(S.f[k] || ''); }
  function field(k, label, attrs) { return '<label for="f-' + k + '" style="display:block;margin-top:12px;font-weight:600">' + label + '</label><input id="f-' + k + '" class="ti" style="width:100%;max-width:420px" value="' + val(k) + '" ' + (attrs || '') + '>'; }

  function render() {
    app.innerHTML = '';
    if (PREVIEW) app.appendChild(el('div', { 'class': 'idbar', role: 'note', style: 'background:#f28a2e;color:#1c2541' }, t('pv')));
    var c = el('section', { 'class': 'card' });
    if (S.done) { renderDone(c); app.appendChild(c); return; }
    c.appendChild(el('h1', null, t('h')));
    c.appendChild(el('p', null, t('intro')));
    if (!SERVER && !PREVIEW) { c.appendChild(el('p', { 'class': 'err' }, t('nolink'))); app.appendChild(c); return; }
    if (S.state === 'checking') { c.appendChild(el('p', { 'class': 'muted' }, t('checking'))); app.appendChild(c); return; }
    if (S.state === 'offline') { c.appendChild(el('p', { 'class': 'err' }, t('offline'))); var rb = el('button', { 'class': 'btn', type: 'button' }, '↻'); rb.onclick = checkOpen; c.appendChild(rb); app.appendChild(c); return; }
    var tabs = el('div', { 'class': 'seg', role: 'tablist', style: 'margin:6px 0 4px' });
    [['join', t('tabJoin')], ['nick', t('tabNick')]].forEach(function (x) {
      var b = el('button', { type: 'button', role: 'tab', 'aria-pressed': String(S.mode === x[0]) }, x[1]);
      b.onclick = function () { keep(); S.mode = x[0]; S.msg = ''; S.asked = false; render(); }; tabs.appendChild(b);
    });
    c.appendChild(tabs);
    var f = el('div');
    if (S.mode === 'join') {
      if (S.state === 'closed') { c.appendChild(el('p', { 'class': 'err' }, t('closed'))); app.appendChild(c); return; }
      var opts = '<option value="">' + t('pick') + '</option>'; for (var p = 1; p <= 8; p++) opts += '<option' + (String(S.f.period) === String(p) ? ' selected' : '') + '>' + p + '</option>';
      f.innerHTML = field('first', t('first'), 'autocomplete="off" maxlength="30"') + field('last', t('last'), 'autocomplete="off" maxlength="30"') +
        '<label for="f-period" style="display:block;margin-top:12px;font-weight:600">' + t('period') + '</label><select id="f-period" class="ti" style="width:auto">' + opts + '</select>' +
        field('nick', t('nick'), 'autocomplete="off" maxlength="14" spellcheck="false"') + '<p class="muted" style="margin:4px 0 0">' + t('nickHelp') + '</p>';
    } else {
      f.innerHTML = field('id', t('idl'), 'inputmode="numeric" autocomplete="off" maxlength="12"') + field('nfirst', t('first'), 'autocomplete="off" maxlength="30"') +
        field('nnick', t('newNick'), 'autocomplete="off" maxlength="14" spellcheck="false"') + '<p class="muted" style="margin:4px 0 0">' + t('nickHelp') + '</p>';
    }
    c.appendChild(f);
    var go = el('button', { 'class': 'btn pri', type: 'button', style: 'margin-top:16px' }, S.mode === 'join' ? t('go') : t('ask'));
    c.appendChild(go);
    var m = el('p', { 'class': S.asked ? 'ok' : (S.msgCls || 'muted'), role: 'status' }, S.asked ? t('asked') : (S.msg || '')); c.appendChild(m);
    go.onclick = function () { keep(); S.mode === 'join' ? submitJoin(go, m) : submitNick(go, m); };
    app.appendChild(c);
  }

  function renderDone(c) {
    var d = S.done, es = S.lang === 'es';
    c.appendChild(el('h1', null, t('done') + ' 🎉'));
    c.appendChild(el('div', { style: 'border:3px solid #f28a2e;border-radius:16px;padding:16px 20px;margin:12px 0;background:#fff8ef;text-align:center' },
      '<div style="font-weight:600">' + t('yourId') + '</div><div class="big" style="font-size:72px;line-height:1.1;letter-spacing:4px">' + esc(d.id) + '</div><p style="margin:6px 0 0">' + t('write') + '</p>'));
    c.appendChild(el('p', null, t('yourNick') + ': <b>' + esc(d.nick) + '</b><br><span class="muted">' + t('waits') + esc(d.id) + '.</span>'));
    var row = el('div', { 'class': 'row' });
    var bc = el('a', { 'class': 'btn pri', href: '../basecamp/?' + new URLSearchParams(Object.assign({ s: SERVER, id: String(d.id) }, es ? { lang: 'es' } : {})).toString() + location.hash, style: 'text-decoration:none' }, t('start'));
    var again = el('button', { 'class': 'btn', type: 'button' }, t('another'));
    again.onclick = function () { S.done = null; S.f = {}; S.msg = ''; render(); };
    row.appendChild(bc); row.appendChild(again); c.appendChild(row);
  }

  function post(body) {
    return fetch(SERVER, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); });
  }
  function nickLocal(n) { n = String(n || '').trim(); if (n.length < 3 || n.length > 14) return 'nick_len'; if (!/^[A-Za-z0-9]+$/.test(n)) return 'nick_chars'; return ''; }
  function submitJoin(go, m) {
    var f = S.f, bad = '';
    if (!String(f.first || '').trim() || !String(f.last || '').trim()) bad = 'name';
    else if (!f.period) bad = 'period';
    else bad = nickLocal(f.nick);
    if (bad) { S.msg = errText(bad); S.msgCls = 'err'; render(); return; }
    if (PREVIEW) { S.done = { id: Number(f.period) * 100 + 1, nick: String(f.nick).trim() }; render(); return; }
    go.disabled = true; m.className = 'muted'; m.textContent = t('sending');
    post({ action: 'register', first: f.first.trim(), last: f.last.trim(), period: Number(f.period), nick: String(f.nick).trim(), lang: S.lang })
      .then(function (j) {
        if (j && j.ok) { S.done = j; S.f = {}; render(); window.scrollTo(0, 0); return; }
        if (j && j.error === 'closed') S.state = 'closed';
        S.msg = errText(j && j.error); S.msgCls = 'err'; render();
      }).catch(function () { S.msg = t('offline'); S.msgCls = 'err'; render(); });
  }
  function submitNick(go, m) {
    var f = S.f, bad = '';
    if (!/^\d{1,12}$/.test(String(f.id || '').trim())) bad = 'id';
    else if (!String(f.nfirst || '').trim()) bad = 'name';
    else bad = nickLocal(f.nnick);
    if (bad) { S.msg = errText(bad); S.msgCls = 'err'; S.asked = false; render(); return; }
    if (PREVIEW) { S.asked = true; render(); return; }
    go.disabled = true; m.className = 'muted'; m.textContent = t('sending');
    post({ action: 'nick', id: String(f.id).trim(), first: String(f.nfirst).trim(), nick: String(f.nnick).trim() })
      .then(function (j) { if (j && j.ok) { S.asked = true; S.msg = ''; S.f.nnick = ''; } else { S.asked = false; S.msg = errText(j && j.error); S.msgCls = 'err'; } render(); })
      .catch(function () { S.asked = false; S.msg = t('offline'); S.msgCls = 'err'; render(); });
  }

  function checkOpen() {
    if (!SERVER) { S.state = PREVIEW ? 'open' : 'nolink'; render(); return; }
    S.state = 'checking'; render();
    fetch(SERVER + (SERVER.indexOf('?') < 0 ? '?' : '&') + 'action=check&a=JOIN')
      .then(function (r) { return r.json(); })
      .then(function (j) { S.state = j && j.open === true ? 'open' : 'closed'; render(); })   // closed unless the Sheet says open
      .catch(function () { S.state = 'offline'; render(); });
  }
  S.lang = P.get('lang') === 'es' ? 'es' : 'en';
  setLang(S.lang);
  checkOpen();
})();
