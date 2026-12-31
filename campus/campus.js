/* Dillo Climb · Campus Climb: one leaderboard across grades and teachers.
 * Whoever runs the board (a coach or any teacher in the group) adds one link per teacher and picks who competes. This page asks each teacher's own Google Sheet for a small summary
 * (class averages by review day, plus top nicknames if that teacher allows it) and ranks them here, in the browser.
 * Nothing is saved anywhere except this browser. Teacher links travel after #, which is never sent to the web server. */
(function () {
  'use strict';
  var KEY = 'dilloCampus1', CACHE = 'dilloCampusData1', EVERY = 5 * 60000, TOPN = 8;
  var ORDER = ['G3', 'G4', 'G5', 'G6', 'G7', 'G8', 'A1'];
  var T = {
    en: { G3: 'Grade 3', G4: 'Grade 4', G5: 'Grade 5', G6: 'Grade 6', G7: 'Grade 7', G8: 'Grade 8', A1: 'Algebra I',
      vs: 'vs.', teachers: 'Teacher vs. teacher', grades: 'Grade vs. grade', gradesS: 'Average Climb points per student', classes: 'Class vs. class', classesS: 'Average Climb points per student',
      mi: 'Most Improved class', miS: 'growth points per student', top: 'Top climbers', topS: 'Climb points, by nickname', campus: 'Whole campus', each: 'Best of each grade',
      day: 'Through Day', of: 'of 15 review days', same: 'Every class is compared at this same day.', pts: 'pts', growth: 'growth', students: 'students', cls: 'classes', cl1: 'class', period: 'Period', small: 'Small classes',
      none: 'The climb starts with the Day 2 exit ticket. Scores show up here after that.', tie: 'More climbers are tied for the last spot.', noTop: 'No nicknames shared yet.', upd: 'Updated', rule: 'Growth points count the most. Nicknames only.', lang: 'Español', setup: 'Setup', fin: 'Final results', board: 'Back to the board', finT: 'Final standings', sofar: 'Standings so far', finS: 'The winning classes, by average Climb points per student', place: ['First place', 'Second place', 'Third place'], wg: 'Winning grade', wt: 'Winning teacher', tc: 'Top climber', all: 'All classes', print: 'Print', notyet: 'The final results come on Day 15, after the Summit.', ref: 'Refresh', full: 'Full screen', ex: 'Example with invented classes and students.', load: 'Loading the classes…' },
    es: { G3: '3.er grado', G4: '4.º grado', G5: '5.º grado', G6: '6.º grado', G7: '7.º grado', G8: '8.º grado', A1: 'Álgebra I',
      vs: 'contra', teachers: 'Maestro contra maestro', grades: 'Grado contra grado', gradesS: 'Promedio de puntos de escalada por estudiante', classes: 'Clase contra clase', classesS: 'Promedio de puntos de escalada por estudiante',
      mi: 'Clase con mayor progreso', miS: 'puntos de progreso por estudiante', top: 'Mejores escaladores', topS: 'Puntos de escalada, por apodo', campus: 'Toda la escuela', each: 'Mejor de cada grado',
      day: 'Hasta el Día', of: 'de 15 días de repaso', same: 'Todas las clases se comparan en este mismo día.', pts: 'pts', growth: 'progreso', students: 'estudiantes', cls: 'clases', cl1: 'clase', period: 'Período', small: 'Clases pequeñas',
      none: 'La escalada empieza con el boleto de salida del Día 2. Después verás aquí los puntos.', tie: 'Hay más escaladores empatados en el último lugar.', noTop: 'Todavía no hay apodos compartidos.', upd: 'Actualizado', rule: 'Los puntos de progreso valen más. Solo apodos.', lang: 'English', setup: 'Configurar', fin: 'Resultados finales', board: 'Volver al tablero', finT: 'Resultados finales', sofar: 'Resultados hasta ahora', finS: 'Las clases ganadoras, por promedio de puntos de escalada por estudiante', place: ['Primer lugar', 'Segundo lugar', 'Tercer lugar'], wg: 'Grado ganador', wt: 'Maestro ganador', tc: 'Mejor escalador', all: 'Todas las clases', print: 'Imprimir', notyet: 'Los resultados finales llegan el Día 15, después de la cumbre.', ref: 'Actualizar', full: 'Pantalla completa', ex: 'Ejemplo con clases y estudiantes inventados.', load: 'Cargando las clases…' }
  };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var read = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  var write = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  var PATH = /^(a\/[A-Za-z0-9.\-]+\/)?macros\/s\/[A-Za-z0-9_-]{10,200}\/exec$/, CK = /^[a-f0-9]{32}$/;
  var cfg = { school: '', day: 'auto', lang: 'en', t: [], x: [] }, shared = false, demo = false, view = 'board', data = read(CACHE, {}), status = {}, topTab = 'campus', busy = false, lastTry = 0;
  var t = function (k) { return T[cfg.lang === 'es' ? 'es' : 'en'][k]; };

  // ---- links
  function parseLinks(text) { // finds every teacher link in pasted text
    var out = [], re = /#join=([^~\s]+)~([a-f0-9]{32})(?![a-f0-9])/g, m;
    while ((m = re.exec(text))) { var p = ''; try { p = decodeURIComponent(m[1]); } catch (e) {} if (PATH.test(p)) out.push([p, m[2]]); }
    return out;
  }
  function addTeachers(list) { // a new link for the same Sheet replaces the old one
    var added = 0, changed = 0;
    list.forEach(function (x) {
      var at = -1; cfg.t.forEach(function (y, i) { if (y[0] === x[0]) at = i; });
      if (at < 0) { cfg.t.push(x); added++; } else if (cfg.t[at][1] !== x[1]) { cfg.t[at] = x; changed++; }
    });
    return { added: added, changed: changed, same: list.length - added - changed };
  }
  function b64(s) { return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64(s) { return decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))); }
  function playing() { return cfg.t.filter(function (x) { return cfg.x.indexOf(x[0]) < 0; }); } // x = teachers sitting this one out
  function displayLink() { return location.href.replace(/[?#].*$/, '') + '#show=' + b64(JSON.stringify({ s: cfg.school, d: cfg.day, l: cfg.lang, t: playing() })); }
  function clean(c) {
    return { school: String(c.school || '').slice(0, 60), day: c.day >= 2 && c.day <= 15 ? Number(c.day) : 'auto', lang: c.lang === 'es' ? 'es' : 'en',
      t: (Array.isArray(c.t) ? c.t : []).filter(function (x) { return Array.isArray(x) && PATH.test(x[0]) && CK.test(x[1]); }).slice(0, 80), x: (Array.isArray(c.x) ? c.x : []).filter(function (p) { return typeof p === 'string' && PATH.test(p); }) };
  }
  function save() { if (demo || shared) return; if (!write(KEY, cfg)) toast('This browser blocks saving. Use the display link to keep your setup.'); }

  // ---- asking each Sheet
  function ask(x) {
    var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 45000);
    return fetch('https://script.google.com/' + x[0] + '?action=campus&ck=' + x[1], { credentials: 'omit', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.text(); }).then(function (s) {
        clearTimeout(tm); var j; try { j = JSON.parse(s); } catch (e) { throw 'page'; }
        if (j.kind === 'campus' && j.ok) { var ok = check(j); if (!ok) throw 'page'; return ok; }
        throw j.error === 'campus_off' ? 'off' : j.error ? 'server' : 'old';
      }, function () { clearTimeout(tm); throw 'net'; });
  }
  function nums(a) { return Array.isArray(a) && a.length === 15 && a.every(function (x) { return typeof x === 'number' && isFinite(x); }); }
  function check(j) { // only well-formed summaries are used
    if (ORDER.indexOf(j.grade) < 0 || !Array.isArray(j.classes)) return null;
    return { sid: String(j.sid), grade: j.grade, teacher: String(j.teacher || '').slice(0, 30), same: j.sameRules !== false, at: Date.now(),
      classes: j.classes.filter(function (c) { return nums(c.avg) && nums(c.grow) && c.n > 0; }).map(function (c) { return { p: String(c.p).slice(0, 20), n: Number(c.n), reached: Number(c.reached) || 0, avg: c.avg, grow: c.grow }; }),
      top: Array.isArray(j.top) && j.top.length === 15 ? j.top.map(function (d) { return (Array.isArray(d) ? d : []).slice(0, 5).map(function (r) { return [String(r[0]).slice(0, 24), Number(r[1]) || 0, Number(r[2]) || 0]; }); }) : [] };
  }
  function refresh(only) {
    if (demo || busy) return Promise.resolve();
    busy = true; lastTry = Date.now();
    var q = cfg.t.filter(function (x) { return !only || only.indexOf(x[0]) >= 0; });
    q.forEach(function (x) { status[x[0]] = 'load'; }); draw(true);
    var next = function () {
      var x = q.shift(); if (!x) return Promise.resolve();
      return ask(x).then(function (d) { data[x[0]] = d; status[x[0]] = 'ok'; }, function (why) {
        status[x[0]] = why; if (why === 'off') delete data[x[0]]; // sharing stopped or link replaced: forget what we had
      }).then(function () { draw(true); return next(); });
    };
    var keep = {}; cfg.t.forEach(function (x) { if (data[x[0]]) keep[x[0]] = data[x[0]]; });
    return Promise.all([next(), next(), next(), next()]).then(function () {
      busy = false; keep = {}; cfg.t.forEach(function (x) { if (data[x[0]]) keep[x[0]] = data[x[0]]; });
      data = keep; if (!demo) write(CACHE, data); draw(true);
    });
  }

  // ---- ranking
  function sheets() {
    var seen = {}, out = [];
    playing().forEach(function (x) { var d = data[x[0]]; if (!d || seen[d.sid]) return; seen[d.sid] = 1; out.push(d); });
    return out;
  }
  function classes() {
    var out = [];
    sheets().forEach(function (d) { d.classes.forEach(function (c) { out.push({ grade: d.grade, teacher: d.teacher, p: c.p, many: d.classes.length > 1, n: c.n, reached: c.reached, avg: c.avg, grow: c.grow }); }); });
    return out;
  }
  function autoDay(cs) { var on = cs.filter(function (c) { return c.reached >= 2; }); return on.length ? Math.min.apply(null, on.map(function (c) { return c.reached; })) : 0; }
  function ranked(list, key) { // equal scores share a rank
    list.sort(function (a, b) { return b[key] - a[key]; });
    list.forEach(function (x, i) { x.rk = i && list[i - 1][key] === x[key] ? list[i - 1].rk : i + 1; });
    return list;
  }
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function model() {
    var cs = classes(), day = cfg.day === 'auto' ? autoDay(cs) : cfg.day, i = day - 1;
    var inn = day ? cs.filter(function (c) { return c.reached >= day; }) : [];
    var cl = ranked(inn.map(function (c) { return { grade: c.grade, teacher: c.teacher, p: c.p, many: c.many, n: c.n, pts: c.avg[i], gr: c.grow[i] }; }), 'pts');
    var by = {};
    cl.forEach(function (c) { var g = by[c.grade] = by[c.grade] || { grade: c.grade, n: 0, k: 0, a: 0, b: 0 }; g.n += c.n; g.k++; g.a += c.pts * c.n; g.b += c.gr * c.n; });
    var solo = Object.keys(by).length === 1 && sheets().length > 1; // one grade only: its teachers compete
    if (solo) { by = {}; cl.forEach(function (c) { var k = c.teacher || '?', g = by[k] = by[k] || { n: 0, k: 0, a: 0, b: 0 }; g.n += c.n; g.k++; g.a += c.pts * c.n; g.b += c.gr * c.n; }); }
    var gr = ranked(Object.keys(by).map(function (k) { var g = by[k]; return { name: solo ? k : t(k), grade: k, n: g.n, k: g.k, pts: r1(g.a / g.n), gr: r1(g.b / g.n) }; }), 'pts');
    var best = Math.max.apply(null, [0].concat(cl.map(function (c) { return c.gr; }))), mi = best > 0 ? cl.filter(function (c) { return c.gr === best; }) : [];
    var top = [], each = [];
    if (day) {
      sheets().forEach(function (d) { (d.top[i] || []).forEach(function (r) { top.push({ nick: r[0], pts: r[1], gr: r[2], grade: d.grade }); }); });
      ranked(top, 'pts');
      ORDER.forEach(function (g) { var x = top.filter(function (r) { return r.grade === g; }); if (!x.length) return; x = x.filter(function (r) { return r.pts === x[0].pts; }); // ties share one row
        each.push({ nick: x.slice(0, 2).map(function (r) { return r.nick; }).join(', ') + (x.length > 2 ? ' +' + (x.length - 2) : ''), pts: x[0].pts, gr: Math.max.apply(null, x.map(function (r) { return r.gr; })), grade: g }); });
    }
    return { all: cs, solo: solo, day: day, classes: cl, grades: gr, mi: mi, top: top, each: each };
  }
  function cname(c) { var per = c.p === '*' ? t('small') : /^\d+$/.test(c.p) ? t('period') + ' ' + c.p : c.p; return c.teacher ? c.teacher + (c.many && per ? ' · ' + per : '') : per || t(c.grade); }

  // ---- board
  function subtitle() { // a challenge between 2 or 3 grades says who is playing
    var g = ORDER.filter(function (k) { return sheets().some(function (d) { return d.grade === k; }); });
    return [cfg.school, g.length === 2 || g.length === 3 ? g.map(t).join(' ' + t('vs') + ' ') : 'Dillo Climb'].filter(Boolean).join(' · ');
  }
  function draw(keepFocus) {
    document.documentElement.lang = cfg.lang;
    $('bLang').textContent = t('lang'); $('bSetup').textContent = view === 'setup' ? 'Show the board' : t('setup'); $('bFin').textContent = t(view === 'final' ? 'board' : 'fin'); $('bRef').textContent = t('ref'); $('bFull').textContent = t('full');
    $('sub').textContent = subtitle();
    document.body.classList.toggle('show', view !== 'setup' && shared);
    if (view === 'setup') { drawSetup(keepFocus); return; }
    var m = model(), h = '';
    document.body.classList.toggle('six', m.grades.length > 5);
    draw.tops = null; $('daybox').innerHTML = m.day ? '<b>' + t('day') + ' ' + m.day + '</b><small>' + t('of') + '</small>' : '';
    if (demo) h += '<div class="demo">' + t('ex') + '</div>';
    if (!m.classes.length) { $('main').innerHTML = h + '<div class="panel" style="text-align:center;padding:3em"><img src="assets/img/cumbre-climbing.png" alt="" style="height:12em"><p style="font-size:1.4em">' + (busy ? t('load') : t('none')) + '</p></div>'; return; }
    var max = m.grades[0].pts || 1;
    var row = function (r, name, sub) { return '<div class="row r' + r.rk + '"><div class="n">' + r.rk + '</div><div class="w">' + esc(name) + '<small>' + esc(sub) + '</small></div><div class="v"><b>' + r.pts + '</b> ' + t('pts') + '<small class="up">+' + r.gr + ' ' + t('growth') + '</small></div></div>'; };
    if (view === 'final') { drawFinal(m, h); return; }
    h += '<div class="board"><section class="panel big"><h2>' + t('classes') + '</h2><p class="s">' + t('classesS') + '</p>' + m.classes.slice(0, TOPN).map(function (c) { return row(c, cname(c), t(c.grade)); }).join('') + '</section>' +
      '<section class="panel' + (m.grades.length < 4 ? ' few' : '') + '"><h2>' + t(m.solo ? 'teachers' : 'grades') + '</h2><p class="s">' + t('gradesS') + '</p>' + m.grades.map(function (g) {
      return '<div class="gr' + (g.rk === 1 ? ' first' : '') + '"><div class="t"><div class="rk">' + g.rk + '</div><div class="nm">' + esc(g.name) + '</div><div class="pt">' + g.pts + ' ' + t('pts') + '</div></div><div class="bar"><i style="width:' + Math.max(4, 100 * g.pts / max) + '%"></i></div><div class="m"><span class="up">+' + g.gr + ' ' + t('growth') + '</span> · ' + g.k + ' ' + t(g.k === 1 ? 'cl1' : 'cls') + ' · ' + g.n + ' ' + t('students') + '</div></div>'; }).join('') + '</section><div class="col">' +
      (m.mi.length ? '<section class="panel mi"><img src="assets/img/cumbre-planting-flag.png" alt=""><div><h2>' + t('mi') + '</h2>' + m.mi.slice(0, 2).map(function (c) { return '<div class="who">' + esc(cname(c)) + '</div><div>' + t(c.grade) + '</div>'; }).join('') + '<div><b>+' + m.mi[0].gr + '</b> ' + t('miS') + '</div></div></section>' : '') +
      '<section class="panel"><h2>' + t('top') + '</h2><p class="s" style="margin-bottom:0">' + t('topS') + '</p><div class="tabs"><button type="button" data-tab="campus" aria-pressed="' + (topTab === 'campus') + '">' + t('campus') + '</button><button type="button" data-tab="each" aria-pressed="' + (topTab === 'each') + '">' + t('each') + '</button></div><div id="top"></div></section></div></div>' +
      '<div class="foot"><span>' + t('same') + ' ' + t('rule') + '</span><span>' + updated() + '</span></div>';
    $('main').innerHTML = h;
    var tops = function () {
      var list = topTab === 'each' ? m.each : m.top.slice(0, 5);
      $('top').innerHTML = list.length ? list.map(function (s) { return row(topTab === 'each' ? { rk: '★', pts: s.pts, gr: s.gr } : s, s.nick, t(s.grade)); }).join('') + (topTab === 'campus' && m.top[5] && m.top[5].pts === m.top[4].pts ? '<p class="empty">' + t('tie') + '</p>' : '') : '<p class="empty">' + t('noTop') + '</p>';
      [].forEach.call(document.querySelectorAll('[data-tab]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tab') === topTab); });
    };
    tops();
    [].forEach.call(document.querySelectorAll('[data-tab]'), function (b) { b.onclick = function () { topTab = b.getAttribute('data-tab'); held = Date.now(); tops(); }; });
    draw.tops = tops;
  }
  // ---- final standings: names the winning classes (ties share a place)
  function drawFinal(m, h) {
    var done = m.day === 15, step = function (k) {
      var w = m.classes.filter(function (c) { return c.rk === k; }); if (!w.length) return '<div class="st s' + k + '"></div>';
      return '<div class="st s' + k + '"><div class="who">' + w.map(function (c) { return '<div><b>' + esc(cname(c)) + '</b><span>' + t(c.grade) + '</span></div>'; }).join('') + '</div><div class="blk"><em>' + t('place')[k - 1] + '</em><strong>' + w[0].pts + ' ' + t('pts') + '</strong><span>+' + Math.max.apply(null, w.map(function (c) { return c.gr; })) + ' ' + t('growth') + '</span></div></div>'; };
    var award = function (a, b, c) { return '<div class="panel aw"><h3>' + a + '</h3><b>' + esc(b) + '</b><span>' + esc(c) + '</span></div>'; };
    var g1 = m.grades.filter(function (g) { return g.rk === 1; }), t1 = m.top.filter(function (x) { return x.rk === 1; });
    $('main').innerHTML = h + '<div class="fin"><h2>' + t(done ? 'finT' : 'sofar') + '</h2><p class="s">' + t(done ? 'finS' : 'notyet') + '</p><div class="steps">' + step(2) + step(1) + step(3) + '</div><div class="aws">' +
      (m.grades.length > 1 ? award(t(m.solo ? 'wt' : 'wg'), g1.map(function (g) { return g.name; }).join(', '), g1[0].pts + ' ' + t('pts')) : '') +
      (m.mi.length ? award(t('mi'), m.mi.slice(0, 2).map(cname).join(', '), t(m.mi[0].grade) + ' · +' + m.mi[0].gr + ' ' + t('growth')) : '') +
      (t1.length ? award(t('tc'), t1.slice(0, 3).map(function (x) { return x.nick; }).join(', ') + (t1.length > 3 ? ' +' + (t1.length - 3) : ''), t1[0].pts + ' ' + t('pts')) : '') + '</div>' +
      '<div class="full"><h3>' + t('all') + ' · ' + t('day') + ' ' + m.day + '</h3><table>' + m.classes.map(function (c) { return '<tr><td>' + c.rk + '</td><td>' + esc(cname(c)) + '</td><td>' + t(c.grade) + '</td><td>' + c.pts + ' ' + t('pts') + '</td><td>+' + c.gr + ' ' + t('growth') + '</td></tr>'; }).join('') + '</table></div>' +
      '<p class="np"><button type="button" class="btn" id="fPrint">' + t('print') + '</button></p></div>';
    $('fPrint').onclick = function () { window.print(); };
  }
  var held = 0;
  function updated() {
    if (demo) return '';
    var a = sheets().map(function (d) { return d.at; }); if (!a.length) return '';
    var o = new Date(Math.min.apply(null, a)), now = new Date(), day = o.toDateString() === now.toDateString() ? '' : o.toLocaleDateString(cfg.lang === 'es' ? 'es-US' : 'en-US', { month: 'short', day: 'numeric' }) + ', ';
    return t('upd') + ' ' + day + o.toLocaleTimeString(cfg.lang === 'es' ? 'es-US' : 'en-US', { hour: 'numeric', minute: '2-digit' });
  }

  // ---- setup (for whoever runs the board; English)
  var WHY = { net: 'Couldn’t reach this Sheet. Check the internet connection, then try again.', page: 'Google showed a page instead of scores. Ask the teacher to open Set up student links and press Check.',
    off: 'This link stopped working. The teacher turned sharing off or made a new link. Ask for the new one.', old: 'This Sheet’s student links use an older version. Ask the teacher to run Set up student links again.', server: 'The Sheet answered with an error. Try again in a minute.' };
  function drawSetup(keep) {
    $('daybox').innerHTML = '';
    if (keep && $('sList')) { $('sList').innerHTML = listHtml(); wireList(); return; }
    $('main').innerHTML = '<div class="setup">' +
      (shared ? '<div class="info">You opened a display link. Changes here aren’t saved on this computer. <button type="button" class="btn sm" id="sKeep">Save this setup on this computer</button></div>' : '') +
      '<div class="panel"><h2>1. Collect one link from each teacher</h2><p>In their Teacher Sheet, each teacher opens <b>Dillo Climb › Teacher dashboard › Leaderboard</b>, presses <b>Join Campus Climb</b>, and sends you the link. Running the board yourself? Add your own link too. A teacher with two grades has two Sheets, so they send two links.</p>' +
      '<p>Paste the links here, all at once or one at a time:</p><textarea id="sPaste" rows="3" aria-label="Teacher links"></textarea><p><button type="button" class="btn pri" id="sAdd">Add</button></p></div>' +
      '<div id="sList">' + listHtml() + '</div>' +
      '<div class="panel"><h2>3. Show the board</h2><p><label for="sSchool"><b>School name</b> (optional)</label></p><input type="text" id="sSchool" maxlength="60" style="max-width:420px" value="' + esc(cfg.school) + '">' +
      '<p style="margin-top:14px"><b>Display link</b> for the hallway, cafeteria or office computer. It opens this same board there, with only the grades and teachers you checked, and updates every 5 minutes.</p><div class="flex"><button type="button" class="btn pri" id="sCopy">Copy display link</button><button type="button" class="btn" id="sBoard">Show the board here</button></div>' +
      '<p class="small muted">Share the display link with staff only: it holds the teachers’ private links. Bookmark it too. If this browser’s data is cleared, it brings that setup back. Copy it again after you change who competes. You can keep several, such as one for the whole campus and one for a Grade 6 vs. Grade 8 challenge.</p></div>' +
      '<div class="panel"><h2>4. Name the winners</h2><p>After the Day 15 Summit, press <b>Final results</b> at the top. It names the first, second and third place classes, the winning grade and the Most Improved class, and it prints with the full list for your principal. Wait until make-up tests are in, because late scores can still change the order.</p></div>' +
      '<div class="panel small"><h2>What this board can and can’t see</h2><p>It gets class averages by review day and, if the teacher allows it, up to 5 nicknames with their points. It never gets real names, student IDs, single scores, or any class with fewer than 5 students. This page keeps that summary only in this browser. Follow your campus rules for showing student nicknames in public places.</p></div></div>';
    $('sAdd').onclick = function () {
      var found = parseLinks($('sPaste').value); if (!found.length) { toast('No Campus Climb link found. It has /campus/#join= in it. Paste the whole link.'); return; }
      var r = addTeachers(found); save(); $('sPaste').value = ''; tellAdded(r); refresh(found.map(function (x) { return x[0]; }));
    };
    $('sSchool').oninput = function () { cfg.school = this.value.slice(0, 60); save(); $('sub').textContent = subtitle(); };
    $('sCopy').onclick = function () { if (!playing().length) { toast('Check at least one teacher first.'); return; } copy(displayLink()); };
    $('sBoard').onclick = function () { view = 'board'; draw(); };
    if ($('sKeep')) $('sKeep').onclick = function () { var c = read(KEY, null); if (c && c.t && c.t.length && !confirmTwice(this)) return; shared = false; save(); history.replaceState(null, '', location.pathname); drawSetup(); toast('Saved on this computer.'); };
    wireList();
  }
  function confirmTwice(b) { if (b.getAttribute('data-sure')) return true; b.setAttribute('data-sure', 1); b.textContent = 'This replaces the setup already saved here. Press again to replace it'; return false; }
  function listHtml() {
    var cs = classes(), auto = autoDay(cs), started = cs.filter(function (c) { return c.reached >= 2; }), far = started.length ? Math.max.apply(null, started.map(function (c) { return c.reached; })) : 0;
    var day = cfg.day === 'auto' ? auto : cfg.day, h = '<div class="panel"><h2>2. Choose who competes</h2>';
    if (!cfg.t.length) return h + '<p class="muted">No links yet. Want to see how it looks first? <a href="?demo=1">Open the example board</a>.</p></div>';
    var gs = ORDER.filter(function (g) { return cfg.t.some(function (x) { return data[x[0]] && data[x[0]].grade === g; }); });
    var inn = function (g) { return cfg.t.filter(function (x) { return data[x[0]] && data[x[0]].grade === g && cfg.x.indexOf(x[0]) < 0; }).length; };
    if (cfg.t.length > 1) h += '<p>Everyone you check is on the board. For a challenge, such as Grade 6 vs. Grade 8, check only those grades or teachers.</p>' + (gs.length > 1 ? '<p class="flex">' + gs.map(function (g) { return '<label class="pick"><input type="checkbox" data-g="' + g + '"' + (inn(g) ? ' checked' : '') + '> ' + T.en[g] + '</label>'; }).join('') + '</p>' : '');
    h += '<div class="scroll"><table><thead><tr><th>In</th><th>Grade</th><th>Teacher</th><th>Classes</th><th>Status</th><th></th></tr></thead><tbody>' + cfg.t.map(function (x, i) {
      var d = data[x[0]], st = status[x[0]], s;
      if (st === 'load') s = 'Loading…'; else if (st && st !== 'ok') s = '<span class="bad">' + esc(WHY[st] || WHY.server) + '</span>' + (d ? '<br><span class="muted small">Showing its last scores, ' + new Date(d.at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + '.</span>' : ''); else s = d ? '<span class="ok">Connected</span>' : 'Not loaded yet';
      if (d && !d.same) s += '<br><span class="bad">Uses different point values (Settings tab), so the comparison isn’t even.</span>';
      return '<tr><td><input type="checkbox" data-x="' + i + '" aria-label="Competes"' + (cfg.x.indexOf(x[0]) < 0 ? ' checked' : '') + '></td><td>' + (d ? T.en[d.grade] : '') + '</td><td>' + (d ? esc(d.teacher || '(no name)') : 'Teacher ' + (i + 1)) + '</td><td>' + (d ? d.classes.map(function (c) { return esc(c.p === '*' ? 'Small classes' : /^\d+$/.test(c.p) ? 'Period ' + c.p : c.p || 'Class') + ': ' + c.n + ' students, ' + (c.reached >= 2 ? 'Day ' + c.reached : 'not started'); }).join('<br>') || 'No class with 5 or more students yet' : '') + '</td><td>' + s + '</td><td><button type="button" class="btn sm" data-rm="' + i + '">Remove</button></td></tr>'; }).join('') + '</tbody></table></div>';
    h += '<p style="margin-top:14px"><label for="sDay"><b>Compare classes through</b></label> <select id="sDay"><option value="auto">Automatic: the latest day every class has reached' + (auto ? ' (Day ' + auto + ')' : '') + '</option>';
    for (var d = 2; d <= 15; d++) h += '<option value="' + d + '"' + (cfg.day === d ? ' selected' : '') + '>Day ' + d + '</option>';
    h += '</select></p><p class="small muted">A class reaches a day when at least half of its students turn in that day’s exit ticket or test. Classes that haven’t started aren’t ranked yet.</p>';
    if (cfg.day === 'auto' && far - auto >= 3) h += '<div class="warn">' + started.filter(function (c) { return c.reached === auto; }).map(function (c) { return '<b>' + esc(T.en[c.grade] + ', ' + (c.teacher || 'no name') + (c.p && c.p !== '*' ? ', Period ' + c.p : '')) + '</b>'; }).join(' and ') + ' is holding the board at Day ' + auto + ' while others are at Day ' + far + '. To move on, pick a later day above. Classes behind that day come back when they reach it.</div>';
    var out = started.filter(function (c) { return c.reached < day; });
    if (out.length) h += '<div class="info">Not on the board until they reach Day ' + day + ': ' + out.map(function (c) { return esc(T.en[c.grade] + ', ' + (c.teacher || 'no name') + (c.p && c.p !== '*' ? ', Period ' + c.p : '') + ' (Day ' + c.reached + ')'); }).join('; ') + '.</div>';
    return h + '<p><button type="button" class="btn sm" id="sTry"' + (busy ? ' disabled' : '') + '>Check all again</button></p></div>';
  }
  function wireList() {
    var flip = function (p, on) { cfg.x = cfg.x.filter(function (y) { return y !== p; }); if (!on) cfg.x.push(p); };
    [].forEach.call(document.querySelectorAll('[data-x]'), function (b) { b.onchange = function () { flip(cfg.t[Number(b.getAttribute('data-x'))][0], b.checked); save(); draw(true); }; });
    [].forEach.call(document.querySelectorAll('[data-g]'), function (b) { b.onchange = function () { cfg.t.forEach(function (x) { if (data[x[0]] && data[x[0]].grade === b.getAttribute('data-g')) flip(x[0], b.checked); }); save(); draw(true); }; });
    if ($('sDay')) $('sDay').onchange = function () { cfg.day = this.value === 'auto' ? 'auto' : Number(this.value); save(); draw(true); };
    if ($('sTry')) $('sTry').onclick = function () { refresh(); };
    [].forEach.call(document.querySelectorAll('[data-rm]'), function (b) { b.onclick = function () { var x = cfg.t.splice(Number(b.getAttribute('data-rm')), 1)[0]; cfg.x = cfg.x.filter(function (y) { return y !== x[0]; }); delete data[x[0]]; delete status[x[0]]; save(); if (!shared) write(CACHE, data); draw(true); toast('Removed.'); }; });
  }
  function tellAdded(r) { toast([r.added ? r.added + ' link' + (r.added > 1 ? 's' : '') + ' added.' : '', r.changed ? r.changed + ' updated.' : '', r.same ? r.same + ' already here.' : ''].filter(Boolean).join(' ')); }
  function copy(s) {
    var old = function () { var a = document.createElement('textarea'); a.value = s; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); toast(ok ? 'Display link copied.' : 'Couldn’t copy. Try another browser.'); };
    if (navigator.clipboard) navigator.clipboard.writeText(s).then(function () { toast('Display link copied.'); }, old); else old();
  }
  var tt; function toast(s) { $('toast').textContent = s; $('toast').className = 'on'; clearTimeout(tt); tt = setTimeout(function () { $('toast').className = ''; }, 4500); }

  // ---- example data (invented)
  function demoData() {
    var W = [0, 0, 32, 33, 34, 38, 38, 34, 34, 38, 38, 38, 38, 38, 44, 92], mk = function (g, who, per, n, k, gk, day) { var a = [], b = [], s = 0; for (var d = 1; d <= 15; d++) { if (d <= day) s += W[d] * k * (1 + ((d * 7 + n) % 5 - 2) / 40); a.push(r1(s)); b.push(r1(s * gk)); } return { p: per, n: n, reached: day, avg: a, grow: b }; };
    var S = [['G6', 'Ms. Rivera', [['1', 24, .84, .43], ['2', 22, .78, .39]], ['TrailFox', 'NovaOwl7', 'PeakBear']], ['G6', 'Mr. Cole', [['4', 26, .74, .4]], ['CometWolf', 'RockStar9', 'SkyHopper']], ['G7', 'Mr. Okafor', [['1', 28, .72, .41], ['3', 26, .8, .47]], ['RidgeRunner', 'BlueComet', 'StarOwl3']],
      ['G8', 'Ms. Lee', [['2', 25, .81, .4], ['5', 19, .69, .36]], ['SummitFox', 'RocketJay', 'MapleBear']], ['A1', 'Ms. Santos', [['3', 30, .76, .35], ['5', 27, .82, .38]], ['PicoAlto', 'GraphHero', 'SlopeStar']]];
    S.forEach(function (s, i) {
      var p = 'macros/s/EXAMPLE000' + i + '/exec', cl = s[2].map(function (c) { return mk(s[0], s[1], c[0], c[1], c[2], c[3], /[?&]day=15/.test(location.search) ? 15 : 6 + (c[1] % 3)); }), top = [];
      for (var d = 0; d < 15; d++) top.push(s[3].map(function (nm, j) { var v = cl[0].avg[d] * (1.52 - j * .09 - i * .021); return [nm, Math.round(v), Math.round(v * .42)]; }).filter(function (x) { return x[1] > 0; }));
      cfg.t.push([p, '']); data[p] = { sid: 'x' + i, grade: s[0], teacher: s[1], same: true, at: Date.now(), classes: cl, top: top }; status[p] = 'ok';
    });
    cfg.school = 'Example Middle School';
  }

  // ---- start
  function start() {
    var hash = location.hash, m, saved = clean(read(KEY, {}));
    demo = /[?&]demo=1/.test(location.search); shared = false; view = 'board';
    if (demo) { cfg = clean({}); data = {}; demoData(); draw(); return; }
    cfg = saved;
    if ((m = /^#show=([A-Za-z0-9_-]+)$/.exec(hash))) {
      try { var c = JSON.parse(unb64(m[1])); cfg = clean({ school: c.s, day: c.d, lang: c.l, t: c.t }); shared = true; } catch (e) { toast('This display link is incomplete. Copy it again from Setup.'); }
    } else if (/^#join=/.test(hash)) {
      var found = parseLinks(hash); history.replaceState(null, '', location.pathname); // keep the private part out of the address bar
      view = 'setup';
      if (found.length) { var r = addTeachers(found); save(); draw(); tellAdded(r); refresh(); return; }
      draw(); toast('That link is incomplete. Ask the teacher to copy it again.'); return;
    }
    if (!cfg.t.length) view = 'setup';
    draw(); if (cfg.t.length) refresh();
  }
  $('bSetup').onclick = function () { view = view === 'setup' ? 'board' : 'setup'; draw(); };
  $('bFin').onclick = function () { view = view === 'final' ? 'board' : 'final'; draw(); };
  $('bRef').onclick = function () { if (demo) return; toast(cfg.lang === 'es' ? 'Actualizando…' : 'Refreshing…'); refresh(); };
  $('bLang').onclick = function () { cfg.lang = cfg.lang === 'es' ? 'en' : 'es'; save(); draw(); };
  $('bFull').onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); };
  setInterval(function () { if (cfg.t.length && Date.now() - lastTry >= EVERY) refresh(); }, 20000);
  setInterval(function () { if (view === 'board' && draw.tops && $('top') && Date.now() - held > 60000) { topTab = topTab === 'campus' ? 'each' : 'campus'; draw.tops(); } }, 20000);
  window.addEventListener('hashchange', start);
  start();
})();
