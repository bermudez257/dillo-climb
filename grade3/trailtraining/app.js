/* Dillo Climb · Trail Training runner (Day 1 warm-up before Base camp). Same item engine as Base camp and the Trail markers.
   Practice only: no student ID, nothing is sent to the teacher's Sheet. Progress is saved on this device.
   Each item teaches the tool (how), lets the student check, gives a hint after a miss, and a "Show me" answer after two misses.
   Optional: ?lang=es opens in Spanish. */
(function () {
  var P = new URLSearchParams(location.search);
  var BC_ITEMS = TT_ITEMS, N = BC_ITEMS.length, KEY = 'dillo-tt-g3';
  BC_ITEMS.forEach(function (it) { if (it.esTemplate) { it.en.template = it.template; it.es.template = it.esTemplate; } });
  var T = {
    en: { sub: "Grade 3 · Day 1 · Trail Training", welcome: "Trail Training", intro: "Before Base camp, check your gear. STAAR uses many kinds of questions, and many points are lost on the tools, not the math. Each question here is easy math so you can learn how the tool works. Read the “How it works” box, try it, then click Check.",
      note: "This is practice. You don't need a student ID, and nothing is sent to your teacher.", start: "Start Trail Training", resume: "Welcome back! Your progress was saved on this device.",
      gear: "Gear", of: "of", how: "How it works", check: "Check my answer", next: "Next", back: "Back", finish: "Finish", showme: "Show me", tryagain: "Not yet. Try again!", got: "Got it!", shown: "Here is the answer. Try it on the screen, then go on.",
      blank: "Answer the question first, then click Check.", hint: "Hint: ", reset: "Clear", type: "Your answer", choose: "Choose…", pool: "Tiles",
      solid: "Solid line", dashed: "Dashed line", shade: "Click a side of the line to shade it.", plot: "Click the grid to plot a point. Click a point again to remove it.",
      open: "Open point", closed: "Closed point", left: "Ray to the left", rgt: "Ray to the right", place: "Click the number line to place your point.", partA: "Part A", partB: "Part B",
      doneh: "Gear check complete!", donep: "You practiced every STAAR question type. You are ready for Base camp.", first: "first try", later: "got it", seen: "practice again",
      donenext: "Your teacher will share the Base camp link next. Use these tips there:", tips: ["“Select ALL” never says how many.","Fill every box and every part. Partial answers can still earn points.","On bar graphs, check what each line counts by before you set a bar.","Type numbers only. Use / for fractions, like 3/4."],
      again: "Practice again", q: "Question", keypad: "Keypad", plotn: "Click the grid to plot {n} points. Click a point again to remove it." },
    es: { sub: "Grado 3 · Día 1 · Entrenamiento del sendero", welcome: "Entrenamiento del sendero", intro: "Antes del Campamento base, revisa tu equipo. STAAR usa muchos tipos de preguntas, y muchos puntos se pierden por las herramientas, no por las matemáticas. Cada pregunta aquí tiene matemáticas fáciles para que aprendas cómo funciona la herramienta. Lee el cuadro “Cómo funciona”, inténtalo y luego haz clic en Revisar.",
      note: "Esto es práctica. No necesitas número de estudiante y no se envía nada a tu maestro(a).", start: "Empezar el entrenamiento", resume: "¡Bienvenido de nuevo! Tu progreso se guardó en este dispositivo.",
      gear: "Equipo", of: "de", how: "Cómo funciona", check: "Revisar mi respuesta", next: "Siguiente", back: "Atrás", finish: "Terminar", showme: "Muéstrame", tryagain: "Todavía no. ¡Intenta otra vez!", got: "¡Lo lograste!", shown: "Aquí está la respuesta. Hazla en la pantalla y luego sigue.",
      blank: "Primero contesta la pregunta y luego haz clic en Revisar.", hint: "Pista: ", reset: "Borrar", type: "Tu respuesta", choose: "Elige…", pool: "Fichas",
      solid: "Línea continua", dashed: "Línea punteada", shade: "Haz clic en un lado de la recta para sombrearlo.", plot: "Haz clic en la cuadrícula para marcar un punto. Haz clic otra vez en un punto para quitarlo.",
      open: "Punto abierto", closed: "Punto cerrado", left: "Rayo a la izquierda", rgt: "Rayo a la derecha", place: "Haz clic en la recta numérica para colocar tu punto.", partA: "Parte A", partB: "Parte B",
      doneh: "¡Revisión de equipo completa!", donep: "Practicaste todos los tipos de preguntas de STAAR. Ya estás listo(a) para el Campamento base.", first: "al primer intento", later: "lo lograste", seen: "practica otra vez",
      donenext: "Tu maestro(a) compartirá el enlace del Campamento base. Usa estos consejos ahí:", tips: ["“Selecciona TODAS” nunca dice cuántas.","Llena cada caja y cada parte. Las respuestas parciales pueden ganar puntos.","En las gráficas de barras, revisa de cuánto en cuánto cuenta cada línea antes de ajustar una barra.","Escribe solo números. Usa / para fracciones, como 3/4."],
      again: "Practicar otra vez", q: "Pregunta", keypad: "Teclado", plotn: "Haz clic en la cuadrícula para marcar {n} puntos. Haz clic otra vez en un punto para quitarlo." }
  };
  var TYPES = { en: {}, es: {} };
  var S = { lang: 'en', screen: 'start', i: 0, ans: {}, st: {}, msg: '', msgCls: '' };
  // st[n] = { tries, ok, shown, first }
  var app = document.getElementById('app');
  var t = function (k) { return T[S.lang][k]; };
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ ans: S.ans, st: S.st, i: S.i, lang: S.lang })); } catch (e) {} }
  function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) for (var k in attrs) { if (k === 'on') { for (var ev in attrs.on) e.addEventListener(ev, attrs.on[ev]); } else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]); } if (html != null) e.innerHTML = html; return e; }
  function txt(it) { return it[S.lang] || it.en; }
  function setLang(l) { S.lang = l; document.documentElement.lang = l; document.getElementById('lang-en').setAttribute('aria-pressed', l === 'en'); document.getElementById('lang-es').setAttribute('aria-pressed', l === 'es');
    document.getElementById('subtitle').textContent = t('sub'); save(); render(); }
  document.getElementById('lang-en').onclick = function () { setLang('en'); };
  document.getElementById('lang-es').onclick = function () { setLang('es'); };
  function render() { app.innerHTML = ''; ({ start: renderStart, item: renderItem, results: renderResults })[S.screen](); }

  function answered(it) {
    var a = S.ans[it.n]; if (a == null) return false;
    switch (it.type) {
      case 'multi': case 'hotspot': return a.length > 0;
      case 'inline': case 'grid': case 'dd_slots': return a.every(function (x) { return x !== null && x !== '' && x !== undefined; });
      case 'dd_sort': return a.every(function (x) { return x !== null; });
      case 'multipart': return a.a != null && String(a.b || '').trim() !== '';
      case 'text': case 'expr': return String(a).trim() !== '';
      case 'graph_line': return a.pts && a.pts.length === 2;
      case 'graph_ineq': return a.pts && a.pts.length === 2 && a.shade != null && a.dashed != null;
      case 'numline': return a.x != null && a.closed != null && !!a.dir;
      case 'numpt': return typeof a === 'number';
      case 'graph_pts': return a.pts && a.pts.length === it.answer.length;
      case 'eqn': return String(a).trim() !== '';
      case 'fracmodel': return a.length > 0;
      case 'bargraph': return a.some(function (v) { return v > 0; });
    }
    return false;
  }
  function setAns(it, v) { S.ans[it.n] = v; var s = S.st[it.n]; if (s && !s.ok) s.fb = ''; save(); }
  function qtext(body, html) { body.appendChild(el('p', { 'class': 'q' }, html)); }

  function mc(it, tx, body) {
    qtext(body, tx.q); var opts = tx.opts || it.opts, box = el('div', { 'class': 'opts', role: 'radiogroup' });
    opts.forEach(function (o, k) { var id = 'o' + it.n + '_' + k;
      var lab = el('label', { 'class': 'opt', 'for': id }); var r = el('input', { type: 'radio', name: 'q' + it.n, id: id });
      r.checked = S.ans[it.n] === k; r.onchange = function () { setAns(it, k); };
      lab.appendChild(r); lab.appendChild(el('span', null, String.fromCharCode(65 + k) + '. ' + o)); box.appendChild(lab); });
    body.appendChild(box);
  }
  function multi(it, tx, body) {
    if (it.graph) body.appendChild(fnGraph(it.graph));
    qtext(body, tx.q); var opts = tx.opts || it.opts, cur = (S.ans[it.n] || []).slice(), box = el('div', { 'class': 'opts' });
    opts.forEach(function (o, k) { var id = 'o' + it.n + '_' + k;
      var lab = el('label', { 'class': 'opt', 'for': id }); var c = el('input', { type: 'checkbox', id: id });
      c.checked = cur.indexOf(k) >= 0;
      c.onchange = function () { var a = (S.ans[it.n] || []).filter(function (x) { return x !== k; }); if (c.checked) a.push(k); a.sort(); setAns(it, a); };
      lab.appendChild(c); lab.appendChild(el('span', null, String.fromCharCode(65 + k) + '. ' + o)); box.appendChild(lab); });
    body.appendChild(box);
  }
  function inline(it, tx, body) {
    qtext(body, tx.q);
    var parts = tx.parts || it.parts, p = el('p', { 'class': 'inline-q' }), slot = 0, cur = S.ans[it.n] || [];
    var nSel = parts.filter(function (x) { return typeof x !== 'string'; }).length;
    if (cur.length !== nSel) cur = new Array(nSel).fill(null);
    parts.forEach(function (x) {
      if (typeof x === 'string') { p.appendChild(el('span', null, x)); return; }
      var k = slot++, s = el('select', { 'aria-label': (k + 1) + '' });
      s.appendChild(el('option', { value: '' }, t('choose')));
      x.opts.forEach(function (o, j) { var op = el('option', { value: it.byIndex ? j : o }, o); s.appendChild(op); });
      s.value = cur[k] == null ? '' : String(cur[k]);
      s.onchange = function () { var a = (S.ans[it.n] || new Array(nSel).fill(null)).slice(); a[k] = s.value === '' ? null : (it.byIndex ? +s.value : s.value); setAns(it, a); };
      if (x.sup) { var su = el('sup', { 'class': 'supsel' }); su.appendChild(s); p.appendChild(su); } else p.appendChild(s);
    });
    body.appendChild(p);
  }
  function textBox(cur, onv, label) {
    var w = el('div', { 'class': 'row' }); var id = 'ti' + Math.random().toString(36).slice(2);
    w.appendChild(el('label', { 'for': id }, label || t('type')));
    var i = el('input', { id: id, 'class': 'ti', inputmode: 'decimal', autocomplete: 'off' }); i.value = cur == null ? '' : cur;
    i.oninput = function () { onv(i.value); }; w.appendChild(i); return w;
  }
  function textEntry(it, tx, body) {
    qtext(body, tx.q);
    if (it.table) { var tb = el('table', { 'class': 'data' }); it.table.forEach(function (r, k) { var tr = el('tr'); tr.appendChild(el('th', { scope: 'row' }, tx.h[k])); r.forEach(function (v) { tr.appendChild(el('td', null, v)); }); tb.appendChild(tr); }); body.appendChild(tb); }
    body.appendChild(textBox(S.ans[it.n], function (v) { setAns(it, v); }));
  }
  function multipart(it, tx, body) {
    qtext(body, tx.q); var cur = S.ans[it.n] || { a: null, b: '' };
    body.appendChild(el('p', { 'class': 'q' }, '<b>' + tx.a + '</b>'));
    var box = el('div', { 'class': 'opts' });
    (tx.opts || it.opts).forEach(function (o, k) { var id = 'o' + it.n + '_' + k; var lab = el('label', { 'class': 'opt', 'for': id }); var r = el('input', { type: 'radio', name: 'q' + it.n, id: id });
      r.checked = cur.a === k; r.onchange = function () { var a = Object.assign({ a: null, b: '' }, S.ans[it.n]); a.a = k; setAns(it, a); };
      lab.appendChild(r); lab.appendChild(el('span', null, String.fromCharCode(65 + k) + '. ' + o)); box.appendChild(lab); });
    body.appendChild(box);
    body.appendChild(el('p', { 'class': 'q', style: 'margin-top:16px' }, '<b>' + tx.b + '</b>'));
    body.appendChild(textBox(cur.b, function (v) { var a = Object.assign({ a: null, b: '' }, S.ans[it.n]); a.b = v; setAns(it, a); }));
  }
  function grid(it, tx, body) {
    qtext(body, tx.q); var cur = S.ans[it.n] || new Array(it.rows.length).fill(null);
    var tb = el('table', { 'class': 'grid' }), th = el('tr'); th.appendChild(el('th', null, '')); var cols = tx.cols || it.cols; cols.forEach(function (c) { th.appendChild(el('th', { scope: 'col' }, c)); });
    var thead = el('thead'); thead.appendChild(th); tb.appendChild(thead); var tbody = el('tbody');
    (tx.rows || it.rows).forEach(function (r, i) { var tr = el('tr'); tr.appendChild(el('th', { scope: 'row' }, r));
      cols.forEach(function (c, j) { var td = el('td'); var x = el('input', { type: 'radio', name: 'g' + it.n + '_' + i, 'aria-label': r.replace(/<[^>]+>/g, '') + ' = ' + c.replace(/<[^>]+>/g, '') });
        x.checked = cur[i] === j; x.onchange = function () { var a = (S.ans[it.n] || new Array(it.rows.length).fill(null)).slice(); a[i] = j; setAns(it, a); };
        td.appendChild(x); tr.appendChild(td); });
      tbody.appendChild(tr); });
    tb.appendChild(tbody); body.appendChild(tb);
  }

  // drag and drop (pointer drag via HTML5 + tap-to-place)
  var picked = null;
  function makeTile(html, data, onTap) {
    var b = el('button', { type: 'button', 'class': 'tile', draggable: 'true' }, html);
    b.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', JSON.stringify(data)); });
    b.onclick = function (e) { e.stopPropagation(); onTap(b); };
    return b;
  }
  function makeZone(node, onDrop) {
    node.addEventListener('dragover', function (e) { e.preventDefault(); node.classList.add('drop-hint'); });
    node.addEventListener('dragleave', function () { node.classList.remove('drop-hint'); });
    node.addEventListener('drop', function (e) { e.preventDefault(); node.classList.remove('drop-hint'); try { onDrop(JSON.parse(e.dataTransfer.getData('text/plain'))); } catch (x) {} });
    node.addEventListener('click', function () { if (picked) { var p = picked; picked = null; onDrop(p); } });
  }
  function ddSort(it, tx, body) {
    qtext(body, tx.q); var cur = S.ans[it.n] || new Array(it.tiles.length).fill(null);
    var put = function (tile, where) { var a = (S.ans[it.n] || new Array(it.tiles.length).fill(null)).slice(); a[tile] = where; setAns(it, a); render(); };
    function zone(label, where) {
      var wrap = el('div'); if (label) wrap.appendChild(el('div', { 'class': 'boxl' }, label));
      var z = el('div', { 'class': where === null ? 'pool' : 'box', role: 'group', 'aria-label': label || t('pool') });
      it.tiles.forEach(function (h, k) { if (cur[k] === where) z.appendChild(makeTile(h, { tile: k }, function (b) { if (picked && picked.tile === k) { picked = null; b.classList.remove('sel'); } else { picked = { tile: k }; document.querySelectorAll('.tile.sel').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); } })); });
      makeZone(z, function (d) { put(d.tile, where); }); wrap.appendChild(z); return wrap;
    }
    body.appendChild(zone(t('pool'), null));
    var bx = el('div', { 'class': 'boxes' }); bx.appendChild(zone(tx.boxes[0], 0)); bx.appendChild(zone(tx.boxes[1], 1)); body.appendChild(bx);
  }
  function ddSlots(it, tx, body) {
    qtext(body, tx.q); var nS = (tx.template || it.template).filter(function (x) { return typeof x === 'number'; }).length;
    var cur = S.ans[it.n] || new Array(nS).fill(null);
    var put = function (tile, slot) { var a = (S.ans[it.n] || new Array(nS).fill(null)).slice(); for (var i = 0; i < a.length; i++) if (a[i] === tile) a[i] = null; if (slot !== null) a[slot] = tile; setAns(it, a); render(); };
    var tap = function (k) { return function (b) { if (picked && picked.tile === k) { picked = null; b.classList.remove('sel'); } else { picked = { tile: k }; document.querySelectorAll('.tile.sel').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); } }; };
    var pool = el('div', { 'class': 'pool', role: 'group', 'aria-label': t('pool') });
    it.tiles.forEach(function (h, k) { if (cur.indexOf(k) < 0) pool.appendChild(makeTile(h, { tile: k }, tap(k))); });
    makeZone(pool, function (d) { put(d.tile, null); });
    body.appendChild(pool);
    var eq = el('p', { 'class': 'eq' });
    (tx.template || it.template).forEach(function (x) {
      if (typeof x === 'string') { eq.appendChild(el('span', null, x)); return; }
      var s = el('span', { 'class': 'slot', role: 'group', 'aria-label': 'box ' + (x + 1) });
      if (cur[x] !== null && cur[x] !== undefined) { var k = cur[x]; s.appendChild(makeTile(it.tiles[k], { tile: k }, function () { put(k, null); })); }
      makeZone(s, function (d) { put(d.tile, x); }); eq.appendChild(s);
    });
    body.appendChild(eq);
  }

  // coordinate plane tools
  var NS = 'http://www.w3.org/2000/svg';
  function sv(tag, a) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function plane(size, r, step) {
    var s = sv('svg', { width: size, height: size, viewBox: '0 0 ' + size + ' ' + size, role: 'img' }), u = size / (2 * r);
    for (var i = -r; i <= r; i++) { var p = (i + r) * u;
      s.appendChild(sv('line', { x1: p, y1: 0, x2: p, y2: size, stroke: i === 0 ? '#1c2541' : '#e2dccd', 'stroke-width': i === 0 ? 2 : 1 }));
      s.appendChild(sv('line', { x1: 0, y1: p, x2: size, y2: p, stroke: i === 0 ? '#1c2541' : '#e2dccd', 'stroke-width': i === 0 ? 2 : 1 }));
      if (i !== 0 && Math.abs(i) < r && i % step === 0) { var tx = sv('text', { x: p, y: size / 2 + 14, 'font-size': 11, 'text-anchor': 'middle', fill: '#555' }); tx.textContent = i; s.appendChild(tx);
        var ty = sv('text', { x: size / 2 - 6, y: size - p + 4, 'font-size': 11, 'text-anchor': 'end', fill: '#555' }); ty.textContent = i; s.appendChild(ty); } }
    return { svg: s, X: function (x) { return (x + r) * u; }, Y: function (y) { return (r - y) * u; }, inv: function (px, py) { return [px / u - r, r - py / u]; }, r: r };
  }
  function graph(it, tx, body) {
    qtext(body, tx.q); var ineq = it.type === 'graph_ineq';
    var cur = S.ans[it.n] || { pts: [] }; cur = { pts: (cur.pts || []).slice(), dashed: cur.dashed, shade: cur.shade };
    var wrap = el('div', { 'class': 'tool' }), P = plane(400, 10, 2), svg = P.svg;
    svg.setAttribute('aria-label', 'coordinate grid');
    var a = cur.pts;
    if (a.length === 2 && (a[0][0] !== a[1][0] || a[0][1] !== a[1][1])) {
      var x1 = a[0][0], y1 = a[0][1], x2 = a[1][0], y2 = a[1][1], R = P.r, ends;
      if (x1 === x2) ends = [[x1, -R], [x1, R]]; else { var m = (y2 - y1) / (x2 - x1), b = y1 - m * x1; ends = [[-R, m * -R + b], [R, m * R + b]]; }
      if (ineq && cur.shade != null) {
        var big = 1000, poly;
        if (x1 === x2) poly = cur.shade > 0 ? [[x1, -big], [big, -big], [big, big], [x1, big]] : [[x1, -big], [-big, -big], [-big, big], [x1, big]];
        else { var m2 = (y2 - y1) / (x2 - x1), b2 = y1 - m2 * x1, yy = function (x) { return m2 * x + b2; }; var off = cur.shade > 0 ? big : -big;
          poly = [[-R, yy(-R)], [R, yy(R)], [R, yy(R) + off], [-R, yy(-R) + off]]; }
        svg.appendChild(sv('polygon', { points: poly.map(function (p) { return P.X(p[0]) + ',' + P.Y(p[1]); }).join(' '), fill: 'rgba(47,79,162,.22)' }));
      }
      svg.appendChild(sv('line', { x1: P.X(ends[0][0]), y1: P.Y(ends[0][1]), x2: P.X(ends[1][0]), y2: P.Y(ends[1][1]), stroke: '#2f4fa2', 'stroke-width': 3, 'stroke-dasharray': (ineq && cur.dashed) ? '10 7' : 'none' }));
    }
    a.forEach(function (p) { svg.appendChild(sv('circle', { cx: P.X(p[0]), cy: P.Y(p[1]), r: 7, fill: '#f28a2e', stroke: '#1c2541', 'stroke-width': 2 })); });
    var two = a.length === 2;
    svg.addEventListener('click', function (e) {
      var rc = svg.getBoundingClientRect(), sc = 400 / rc.width, q = P.inv((e.clientX - rc.left) * sc, (e.clientY - rc.top) * sc);
      var gx = Math.round(q[0]), gy = Math.round(q[1]);
      if (ineq && two && !a.some(function (p) { return p[0] === gx && p[1] === gy; })) {
        var X1 = a[0][0], Y1 = a[0][1], X2 = a[1][0], Y2 = a[1][1];
        cur.shade = X1 === X2 ? Math.sign(q[0] - X1) : Math.sign(q[1] - (Y1 + (Y2 - Y1) / (X2 - X1) * (q[0] - X1))) || null;
      } else {
        var idx = a.findIndex(function (p) { return p[0] === gx && p[1] === gy; });
        if (idx >= 0) a.splice(idx, 1); else if (a.length < 2) a.push([gx, gy]); else return;
        cur.shade = null;
      }
      setAns(it, cur); render();
    });
    wrap.appendChild(svg);
    var tb = el('div', { 'class': 'toolbar' });
    if (ineq) { var seg = el('div', { 'class': 'seg', role: 'group' });
      [['solid', false], ['dashed', true]].forEach(function (o) { var b = el('button', { type: 'button', 'aria-pressed': String(cur.dashed === o[1]) }, t(o[0])); b.onclick = function () { cur.dashed = o[1]; setAns(it, cur); render(); }; seg.appendChild(b); });
      tb.appendChild(seg); }
    tb.appendChild(el('p', { 'class': 'muted' }, (ineq && two) ? t('shade') : t('plot')));
    tb.appendChild(el('p', { 'class': 'muted' }, a.map(function (p) { return '(' + p[0] + ', ' + p[1] + ')'; }).join('  ')));
    var clr = el('button', { 'class': 'btn', type: 'button' }, t('reset')); clr.onclick = function () { setAns(it, null); delete S.ans[it.n]; save(); render(); }; tb.appendChild(clr);
    wrap.appendChild(tb); body.appendChild(wrap);
  }
  function numline(it, tx, body) {
    qtext(body, tx.q); var cur = Object.assign({ x: null, closed: null, dir: null }, S.ans[it.n]);
    var W = 720, H = 110, R = 10, u = (W - 60) / (2 * R), X = function (x) { return 30 + (x + R) * u; };
    var s = sv('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'number line' });
    s.appendChild(sv('line', { x1: 10, y1: 55, x2: W - 10, y2: 55, stroke: '#1c2541', 'stroke-width': 2 }));
    s.appendChild(sv('path', { d: 'M10 55 l12 -7 v14 z M' + (W - 10) + ' 55 l-12 -7 v14 z', fill: '#1c2541' }));
    for (var i = -R; i <= R; i++) { s.appendChild(sv('line', { x1: X(i), y1: 47, x2: X(i), y2: 63, stroke: '#1c2541', 'stroke-width': 1.5 }));
      var lb = sv('text', { x: X(i), y: 85, 'font-size': 14, 'text-anchor': 'middle', fill: '#1c2541' }); lb.textContent = i; s.appendChild(lb); }
    if (cur.x != null) {
      if (cur.dir) s.appendChild(sv('line', { x1: X(cur.x), y1: 55, x2: cur.dir === 'left' ? 16 : W - 16, y2: 55, stroke: '#2f4fa2', 'stroke-width': 6 }));
      s.appendChild(sv('circle', { cx: X(cur.x), cy: 55, r: 9, fill: cur.closed === false ? '#fff' : (cur.closed ? '#2f4fa2' : '#f28a2e'), stroke: '#2f4fa2', 'stroke-width': 3 }));
    }
    s.addEventListener('click', function (e) { var rc = s.getBoundingClientRect(), px = (e.clientX - rc.left) * (W / rc.width); var x = Math.round((px - 30) / u - R); if (x < -R || x > R) return; cur.x = x; setAns(it, cur); render(); });
    var wrap = el('div', { 'class': 'tool' }); var box = el('div', { style: 'max-width:100%;overflow-x:auto' }); box.appendChild(s); wrap.appendChild(box);
    var tb = el('div', { 'class': 'toolbar' });
    var s1 = el('div', { 'class': 'seg' }); [['open', false], ['closed', true]].forEach(function (o) { var b = el('button', { type: 'button', 'aria-pressed': String(cur.closed === o[1]) }, t(o[0])); b.onclick = function () { cur.closed = o[1]; setAns(it, cur); render(); }; s1.appendChild(b); });
    var s2 = el('div', { 'class': 'seg' }); [['left', 'left'], ['rgt', 'right']].forEach(function (o) { var b = el('button', { type: 'button', 'aria-pressed': String(cur.dir === o[1]) }, (o[1] === 'left' ? '← ' : '') + t(o[0]) + (o[1] === 'right' ? ' →' : '')); b.onclick = function () { cur.dir = o[1]; setAns(it, cur); render(); }; s2.appendChild(b); });
    tb.appendChild(s1); tb.appendChild(el('p', { 'class': 'muted' }, t('place'))); tb.appendChild(s2);
    var clr = el('button', { 'class': 'btn', type: 'button' }, t('reset')); clr.onclick = function () { delete S.ans[it.n]; save(); render(); }; tb.appendChild(clr);
    wrap.appendChild(tb); body.appendChild(wrap);
  }
  function fnGraph(g) {
    var W = 400, H = 300, sx = W / (g.xmax - g.xmin), sy = H / (g.ymax - g.ymin), X = function (x) { return (x - g.xmin) * sx; }, Y = function (y) { return H - (y - g.ymin) * sy; };
    var xs = g.xstep || 2, ys = g.ystep || 2, gx = g.xgrid || 1, gy = g.ygrid || 1, near = function (v, k) { return Math.abs(v / k - Math.round(v / k)) < 1e-9; };
    var s = sv('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': g.label.replace(/<[^>]+>/g, '') });
    for (var x = Math.ceil(g.xmin / gx) * gx; x <= g.xmax + 1e-9; x += gx) { s.appendChild(sv('line', { x1: X(x), y1: 0, x2: X(x), y2: H, stroke: near(x, 1e9) ? '#1c2541' : '#e2dccd', 'stroke-width': near(x, 1e9) ? 2 : 1 }));
      if (!near(x, 1e9) && near(x, xs) && x > g.xmin + 1e-9 && x < g.xmax - 1e-9) { var a = sv('text', { x: X(x), y: Y(0) + 14, 'font-size': 11, 'text-anchor': 'middle', fill: '#555' }); a.textContent = Math.round(x * 100) / 100; s.appendChild(a); } }
    for (var y = Math.ceil(g.ymin / gy) * gy; y <= g.ymax + 1e-9; y += gy) { s.appendChild(sv('line', { x1: 0, y1: Y(y), x2: W, y2: Y(y), stroke: near(y, 1e9) ? '#1c2541' : '#e2dccd', 'stroke-width': near(y, 1e9) ? 2 : 1 }));
      if (!near(y, 1e9) && near(y, ys) && y > g.ymin + 1e-9 && y < g.ymax - 1e-9) { var b = sv('text', { x: X(0) - 5, y: Y(y) + 4, 'font-size': 11, 'text-anchor': 'end', fill: '#555' }); b.textContent = Math.round(y * 100) / 100; s.appendChild(b); } }
    var seg2 = function (fn) { var f = new Function('x', 'return ' + fn); return 'M' + X(g.xmin) + ' ' + Y(f(g.xmin)) + 'L' + X(g.xmax) + ' ' + Y(f(g.xmax)); };
    if (g.ineqs) { // [{fn, dash, shade:+1 above / -1 below}]; g.overlap shades only the region all of them share
      var half = function (q) { var f = new Function('x', 'return ' + q.fn), yb = q.shade > 0 ? -H : 2 * H;
        return X(g.xmin) + ',' + Y(f(g.xmin)) + ' ' + X(g.xmax) + ',' + Y(f(g.xmax)) + ' ' + X(g.xmax) + ',' + yb + ' ' + X(g.xmin) + ',' + yb; };
      if (g.overlap) { var inner = sv('rect', { x: 0, y: 0, width: W, height: H, fill: 'rgba(47,79,162,.26)' }), defs = sv('defs', {});
        s.appendChild(defs);
        g.ineqs.forEach(function (q, k) { var id = 'cp' + Math.random().toString(36).slice(2); var cp = sv('clipPath', { id: id }); cp.appendChild(sv('polygon', { points: half(q) })); defs.appendChild(cp);
          var gg = sv('g', { 'clip-path': 'url(#' + id + ')' }); gg.appendChild(inner); inner = gg; });
        s.appendChild(inner);
      } else g.ineqs.forEach(function (q) { s.appendChild(sv('polygon', { points: half(q), fill: 'rgba(47,79,162,.22)' })); });
      g.ineqs.forEach(function (q) { s.appendChild(sv('path', { d: seg2(q.fn), fill: 'none', stroke: '#2f4fa2', 'stroke-width': 3, 'stroke-dasharray': q.dash ? '10 7' : 'none' })); });
    }
    (g.lines || []).forEach(function (q) { s.appendChild(sv('path', { d: seg2(q.fn), fill: 'none', stroke: q.color || '#2f4fa2', 'stroke-width': 3, 'stroke-dasharray': q.dash ? '10 7' : 'none' })); });
    if (g.fn) { var f = new Function('x', 'return ' + g.fn), d = '', x0 = g.dom ? g.dom[0] : g.xmin, x1 = g.dom ? g.dom[1] : g.xmax;
      for (var px = X(x0); px <= X(x1) + 0.01; px += 2) { var xx = g.xmin + px / sx, yy = f(xx); d += (d ? 'L' : 'M') + px.toFixed(1) + ' ' + Math.max(-50, Math.min(H + 50, Y(yy))).toFixed(1); }
      s.appendChild(sv('path', { d: d, fill: 'none', stroke: '#2f4fa2', 'stroke-width': 3, 'stroke-dasharray': g.dash ? '10 7' : 'none' })); }
    (g.labels || []).forEach(function (L) { var lt = sv('text', { x: X(L[0]), y: Y(L[1]) + 6, 'font-size': 18, 'font-weight': 700, 'text-anchor': 'middle', fill: '#c2410c', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' }); lt.textContent = L[2]; s.appendChild(lt); });
    (g.pts || []).forEach(function (p) { s.appendChild(sv('circle', { cx: X(p[0]), cy: Y(p[1]), r: 5, fill: '#f28a2e', stroke: '#1c2541', 'stroke-width': 2 })); });
    if (g.xl) { var tx = sv('text', { x: W - 6, y: Y(0) + 30 < H ? Y(0) + 30 : Y(0) - 8, 'font-size': 12, 'font-weight': 600, 'text-anchor': 'end', fill: '#1c2541' }); tx.textContent = S.lang === 'es' && g.xles ? g.xles : g.xl; s.appendChild(tx); }
    if (g.yl) { var ty = sv('text', { x: X(0) + 8, y: 14, 'font-size': 12, 'font-weight': 600, 'text-anchor': 'start', fill: '#1c2541' }); ty.textContent = S.lang === 'es' && g.yles ? g.yles : g.yl; s.appendChild(ty); }
    var w = el('figure', { style: 'margin:0 0 12px' }); w.appendChild(s); w.appendChild(el('figcaption', { 'class': 'muted' }, S.lang === 'es' && g.labeles ? g.labeles : g.label)); return w;
  }
  function hotspot(it, tx, body) {
    if (it.regions) return hsRegions(it, tx, body);
    qtext(body, tx.q); var cur = (S.ans[it.n] || []).slice();
    var P = plane(400, 10, 2), s = P.svg, f = new Function('x', 'return ' + it.fn), d = '';
    for (var x = -10; x <= 10; x += 0.1) { var y = f(x); d += (d ? 'L' : 'M') + P.X(x).toFixed(1) + ' ' + Math.max(-40, Math.min(440, P.Y(y))).toFixed(1); }
    s.appendChild(sv('path', { d: d, fill: 'none', stroke: '#2f4fa2', 'stroke-width': 3 }));
    it.pts.forEach(function (p, k) { var on = cur.indexOf(k) >= 0;
      var c = sv('circle', { cx: P.X(p[0]), cy: P.Y(p[1]), r: on ? 11 : 8, fill: on ? '#f28a2e' : '#fff', stroke: '#1c2541', 'stroke-width': 2.5, tabindex: 0, role: 'button', 'aria-pressed': String(on), 'aria-label': '(' + p[0] + ', ' + p[1] + ')', style: 'cursor:pointer' });
      var tog = function () { var a = (S.ans[it.n] || []).filter(function (q) { return q !== k; }); if (!on) a.push(k); a.sort(); setAns(it, a); render(); };
      c.addEventListener('click', tog); c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
      s.appendChild(c); });
    var w = el('div', { 'class': 'tool' }); w.appendChild(s); body.appendChild(w);
  }


  // ---------- Grade 8 additions: figure, data table, number-line point, plot points, equation editor, two-line hot spot
  function figure(it, body) { if (!it.figure) return; var f = el('div', { 'class': 'fig', role: 'img', 'aria-label': it.figAlt || 'figure' }, it.figure), q = body.querySelector('p.q'); if (q && q.nextSibling) body.insertBefore(f, q.nextSibling); else body.appendChild(f); } // figure goes right after the question text
  function dataTable(it, tx, body) { if (!it.table) return; var tb = el('table', { 'class': 'data' }); it.table.forEach(function (r, k) { var tr = el('tr'); tr.appendChild(el('th', { scope: 'row' }, (tx.h || it.h || ['x', 'y'])[k])); r.forEach(function (v) { tr.appendChild(el('td', null, String(v).replace('-', '\u2212'))); }); tb.appendChild(tr); }); body.appendChild(tb); }
  function numpt(it, tx, body) {
    qtext(body, tx.q); var L = it.line, cur = S.ans[it.n];
    var n = Math.round((L.max - L.min) / L.step), W = 720, H = 100, pad = 34, u = (W - 2 * pad) / n, X = function (k) { return pad + k * u; };
    var s = sv('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'number line from ' + L.min + ' to ' + L.max });
    s.appendChild(sv('line', { x1: 8, y1: 50, x2: W - 8, y2: 50, stroke: '#1c2541', 'stroke-width': 2 }));
    s.appendChild(sv('path', { d: 'M8 50 l12 -7 v14 z M' + (W - 8) + ' 50 l-12 -7 v14 z', fill: '#1c2541' }));
    for (var k = 0; k <= n; k++) { var big = k % 10 === 0, half = k % 5 === 0;
      s.appendChild(sv('line', { x1: X(k), y1: big ? 38 : (half ? 41 : 44), x2: X(k), y2: big ? 62 : (half ? 59 : 56), stroke: '#1c2541', 'stroke-width': big ? 2 : 1.2 }));
      if (big) { var lb = sv('text', { x: X(k), y: 84, 'font-size': 15, 'text-anchor': 'middle', fill: '#1c2541' }); lb.textContent = Math.round(L.min + k * L.step); s.appendChild(lb); } }
    if (cur != null) { var kk = Math.round((cur - L.min) / L.step); s.appendChild(sv('circle', { cx: X(kk), cy: 50, r: 9, fill: '#f28a2e', stroke: '#1c2541', 'stroke-width': 2.5 })); }
    s.addEventListener('click', function (e) { var rc = s.getBoundingClientRect(), px = (e.clientX - rc.left) * (W / rc.width), k = Math.round((px - pad) / u); if (k < 0 || k > n) return;
      setAns(it, Math.round((L.min + k * L.step) * 1000) / 1000); render(); });
    var wrap = el('div', { 'class': 'tool' }), box = el('div', { style: 'max-width:100%;overflow-x:auto' }); box.appendChild(s); wrap.appendChild(box);
    var tb = el('div', { 'class': 'toolbar' }); tb.appendChild(el('p', { 'class': 'muted' }, cur != null ? '<b>' + String(cur) + '</b>' : t('place')));
    var clr = el('button', { 'class': 'btn', type: 'button' }, t('reset')); clr.onclick = function () { delete S.ans[it.n]; save(); render(); }; tb.appendChild(clr);
    wrap.appendChild(tb); body.appendChild(wrap);
  }
  function graphPts(it, tx, body) {
    qtext(body, tx.q); var need = it.answer.length, a = ((S.ans[it.n] || {}).pts || []).slice();
    dataTable(it, tx, body); var R = it.r || 10, ST = it.step || 1, P = it.q1 ? plane1(400, R) : plane(400, R, R <= 6 ? 1 : 2), svg = P.svg;
    if (ST < 1) { for (var hv = -R + ST; hv < R; hv += 1) { svg.insertBefore(sv('line', { x1: P.X(hv), y1: 0, x2: P.X(hv), y2: 400, stroke: '#efe9dc', 'stroke-width': 1, 'stroke-dasharray': '3 3' }), svg.firstChild); svg.insertBefore(sv('line', { x1: 0, y1: P.Y(hv), x2: 400, y2: P.Y(hv), stroke: '#efe9dc', 'stroke-width': 1, 'stroke-dasharray': '3 3' }), svg.firstChild); } } svg.setAttribute('aria-label', 'coordinate grid');
    if (it.poly) { svg.appendChild(sv('polygon', { points: it.poly.map(function (p) { return P.X(p[0]) + ',' + P.Y(p[1]); }).join(' '), fill: 'rgba(47,79,162,.15)', stroke: '#2f4fa2', 'stroke-width': 2.5 }));
      it.poly.forEach(function (p, k) { svg.appendChild(sv('circle', { cx: P.X(p[0]), cy: P.Y(p[1]), r: 4, fill: '#2f4fa2' })); if (it.plabels) { var l = sv('text', { x: P.X(p[0]) + 7, y: P.Y(p[1]) - 7, 'font-size': 14, 'font-weight': 700, fill: '#2f4fa2' }); l.textContent = it.plabels[k]; svg.appendChild(l); } }); }
    if (a.length === need && need > 2 && !it.nopoly) svg.appendChild(sv('polygon', { points: a.map(function (p) { return P.X(p[0]) + ',' + P.Y(p[1]); }).join(' '), fill: 'rgba(242,138,46,.18)', stroke: '#f28a2e', 'stroke-width': 2, 'stroke-dasharray': '6 4' }));
    a.forEach(function (p) { svg.appendChild(sv('circle', { cx: P.X(p[0]), cy: P.Y(p[1]), r: 7, fill: '#f28a2e', stroke: '#1c2541', 'stroke-width': 2 })); });
    svg.addEventListener('click', function (e) { var rc = svg.getBoundingClientRect(), sc = 400 / rc.width, q = P.inv((e.clientX - rc.left) * sc, (e.clientY - rc.top) * sc), gx = Math.round(q[0] / ST) * ST, gy = Math.round(q[1] / ST) * ST;
      if (it.q1 && (gx < 0 || gy < 0 || gx > R || gy > R)) return;
      var idx = a.findIndex(function (p) { return p[0] === gx && p[1] === gy; }); if (idx >= 0) a.splice(idx, 1); else if (a.length < need) a.push([gx, gy]); else return;
      setAns(it, { pts: a }); render(); });
    var wrap = el('div', { 'class': 'tool' }); wrap.appendChild(svg);
    var tb = el('div', { 'class': 'toolbar' }); tb.appendChild(el('p', { 'class': 'muted' }, t('plotn').replace('{n}', need) + ' (' + a.length + '/' + need + ')'));
    tb.appendChild(el('p', { 'class': 'muted' }, a.map(function (p) { return '(' + p[0] + ', ' + p[1] + ')'; }).join('  ').replace(/-/g, '\u2212')));
    var clr = el('button', { 'class': 'btn', type: 'button' }, t('reset')); clr.onclick = function () { delete S.ans[it.n]; save(); render(); }; tb.appendChild(clr);
    wrap.appendChild(tb); body.appendChild(wrap);
  }
  function eqn(it, tx, body) {
    qtext(body, tx.q); var w = el('div', { 'class': 'row' }), id = 'eq' + it.n;
    w.appendChild(el('label', { 'for': id }, t('type')));
    var i = el('input', { id: id, 'class': 'ti', inputmode: 'text', autocomplete: 'off', spellcheck: 'false' }); i.value = S.ans[it.n] == null ? '' : S.ans[it.n];
    i.oninput = function () { setAns(it, i.value); }; w.appendChild(i);
    var pb = el('button', { type: 'button', 'class': 'btn', 'aria-label': 'pi' }, '\u03c0');
    pb.onclick = function () { var s0 = i.selectionStart == null ? i.value.length : i.selectionStart, s1 = i.selectionEnd == null ? s0 : i.selectionEnd; i.value = i.value.slice(0, s0) + '\u03c0' + i.value.slice(s1); setAns(it, i.value); i.focus(); i.setSelectionRange(s0 + 1, s0 + 1); };
    if (it.answer && it.answer.pi != null) w.appendChild(pb); body.appendChild(w);
  }
  function eqnScore(a, ans) {
    var mx1 = String(a).trim().replace(/[−–]/g, '-').match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/); if (mx1 && ans.num != null) return Math.abs(+mx1[1] + (+mx1[2]) / (+mx1[3]) - ans.num) < 1e-6 ? 1 : 0;
    var s = String(a).toLowerCase().replace(/\s+/g, '').replace(/pi/g, '\u03c0').replace(/[−–]/g, '-').replace(/,/g, '').replace(/[×*·]/g, '');
    if (ans.num != null) { var mp = s.match(/^(-?\d+(?:\.\d+)?)\u03c0$/) || s.match(/^\u03c0(-?\d+(?:\.\d+)?)$/); if (mp) return (ans.pi != null && Math.abs(+mp[1] - ans.pi) < 1e-9) ? 1 : 0;
      var vn = num(s.replace(/^\$/, '')); return (!isNaN(vn) && Math.abs(vn - ans.num) < (ans.frac ? 1e-6 : 0.006)) ? 1 : 0; }
    var m = s.match(/^(-?\d+(?:\.\d+)?)\u03c0$/) || s.match(/^\u03c0(-?\d+(?:\.\d+)?)$/);
    if (m) return Math.abs(+m[1] - ans.pi) < 1e-9 ? 1 : 0;
    var v = num(s); if (isNaN(v)) return 0;
    return (v >= ans.approx[0] - 0.011 && v <= ans.approx[1] + 0.011) ? 1 : 0;
  }


  // ---------- Grade 7 additions: hot spot on figure regions (e.g. two box plots)
  function hsRegions(it, tx, body) {
    qtext(body, tx.q); var cur = (S.ans[it.n] || []).slice();
    var w = el('div', { 'class': 'tool fig' }, (S.lang === 'es' && it.hsfig_es) || it.hsfig); body.appendChild(w);
    var names = (S.lang === 'es' && it.regions_es) || it.regions;
    Array.prototype.forEach.call(w.querySelectorAll('[data-r]'), function (g) {
      var k = +g.getAttribute('data-r'), on = cur.indexOf(k) >= 0, hit = g.querySelector('.hit');
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-pressed', String(on)); g.setAttribute('aria-label', names[k]); g.style.cursor = 'pointer';
      if (hit && on) { hit.setAttribute('fill', 'rgba(242,138,46,.22)'); hit.setAttribute('stroke', '#f28a2e'); hit.setAttribute('stroke-width', '3'); }
      var tog = function () { var a = it.multi ? cur.filter(function (q) { return q !== k; }) : []; if (!on) a.push(k); a.sort(function (x, y) { return x - y; }); setAns(it, a); render(); };
      g.addEventListener('click', tog); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
    });
    body.appendChild(el('p', { 'class': 'muted' }, (it.hsnote ? (S.lang === 'es' ? it.hsnote[1] : it.hsnote[0]) : (S.lang === 'es' ? 'Haz clic en un diagrama para seleccionarlo. Haz clic otra vez para quitarlo.' : 'Click a plot to select it. Click it again to clear it.'))));
  }


  // ---------- Grade 5 additions (kept for Grade 3): fraction model (click parts of a bar to shade them)
  function fracModel(it, tx, body) {
    qtext(body, tx.q); var n = it.parts, cur = (S.ans[it.n] || []).slice(), W = 640, H = 90, pad = 20, w = (W - 2 * pad) / n;
    var s = sv('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': S.lang === 'es' ? 'barra de fracciones' : 'fraction bar' });
    for (var k = 0; k < n; k++) (function (k) {
      var on = cur.indexOf(k) >= 0, r = sv('rect', { x: pad + k * w, y: 14, width: w, height: 60, fill: on ? '#2f4fa2' : '#ffffff', stroke: '#1c2541', 'stroke-width': 2.5, tabindex: 0, role: 'button', 'aria-pressed': String(on), 'aria-label': (S.lang === 'es' ? 'parte ' : 'part ') + (k + 1) });
      r.style.cursor = 'pointer';
      var tog = function () { var a = cur.filter(function (q) { return q !== k; }); if (!on) a.push(k); a.sort(function (x, y) { return x - y; }); setAns(it, a); render(); };
      r.addEventListener('click', tog); r.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
      s.appendChild(r); })(k);
    var wrap = el('div', { 'class': 'tool' }), box = el('div', { style: 'max-width:100%;overflow-x:auto' }); box.appendChild(s); wrap.appendChild(box);
    var tb = el('div', { 'class': 'toolbar' }); tb.appendChild(el('p', { 'class': 'muted' }, S.lang === 'es' ? 'Partes sombreadas: ' + cur.length : 'Parts shaded: ' + cur.length));
    var clr = el('button', { 'class': 'btn', type: 'button' }, t('reset')); clr.onclick = function () { delete S.ans[it.n]; save(); render(); }; tb.appendChild(clr);
    wrap.appendChild(tb); body.appendChild(wrap);
  }
  function plane1(size, r) {
    var pad = 30, u = (size - 2 * pad) / r, s = sv('svg', { width: size, height: size, viewBox: '0 0 ' + size + ' ' + size, role: 'img' });
    for (var i = 0; i <= r; i++) { var p = pad + i * u;
      s.appendChild(sv('line', { x1: p, y1: pad, x2: p, y2: size - pad, stroke: i === 0 ? '#1c2541' : '#e2dccd', 'stroke-width': i === 0 ? 2 : 1 }));
      s.appendChild(sv('line', { x1: pad, y1: size - p, x2: size - pad, y2: size - p, stroke: i === 0 ? '#1c2541' : '#e2dccd', 'stroke-width': i === 0 ? 2 : 1 }));
      var tx = sv('text', { x: p, y: size - pad + 16, 'font-size': 12, 'text-anchor': 'middle', fill: '#555' }); tx.textContent = i; s.appendChild(tx);
      if (i > 0) { var ty = sv('text', { x: pad - 6, y: size - p + 4, 'font-size': 12, 'text-anchor': 'end', fill: '#555' }); ty.textContent = i; s.appendChild(ty); } }
    var lx = sv('text', { x: size - pad + 8, y: size - pad + 4, 'font-size': 14, 'font-style': 'italic', fill: '#1c2541' }); lx.textContent = 'x'; s.appendChild(lx);
    var ly = sv('text', { x: pad - 4, y: pad - 10, 'font-size': 14, 'font-style': 'italic', fill: '#1c2541' }); ly.textContent = 'y'; s.appendChild(ly);
    return { svg: s, X: function (x) { return pad + x * u; }, Y: function (y) { return size - pad - y * u; }, inv: function (px, py) { return [(px - pad) / u, (size - pad - py) / u]; }, r: r };
  }

  // ---------- Grade 3 additions: scaled bar graph (click or drag in a column to set the bar height)
  function barGraph(it, tx, body) {
    qtext(body, tx.q); dataTable(it, tx, body);
    var es = S.lang === 'es', cats = (es && it.cats_es) || it.cats, n = cats.length, top = it.top, st = it.step, cur = (S.ans[it.n] || cats.map(function () { return 0; })).slice();
    var W = 560, H = 380, pl = 64, pb = 60, pt = 36, bw = (W - pl - 16) / n, u = (H - pb - pt) / top, Yv = function (v) { return H - pb - v * u; };
    var s = sv('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': (es && it.title_es) || it.title });
    var tt = sv('text', { x: (pl + W) / 2, y: 20, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#1c2541' }); tt.textContent = (es && it.title_es) || it.title; s.appendChild(tt);
    for (var v = 0; v <= top; v += st) { s.appendChild(sv('line', { x1: pl, y1: Yv(v), x2: W - 16, y2: Yv(v), stroke: '#e2dccd' }));
      var ty = sv('text', { x: pl - 8, y: Yv(v) + 4, 'font-size': 12, 'text-anchor': 'end', fill: '#555' }); ty.textContent = v; s.appendChild(ty); }
    s.appendChild(sv('line', { x1: pl, y1: pt - 6, x2: pl, y2: H - pb, stroke: '#1c2541', 'stroke-width': 2 }));
    s.appendChild(sv('line', { x1: pl, y1: H - pb, x2: W - 16, y2: H - pb, stroke: '#1c2541', 'stroke-width': 2 }));
    var xl = sv('text', { x: (pl + W) / 2, y: H - 10, 'text-anchor': 'middle', 'font-size': 13, fill: '#1c2541' }); xl.textContent = (es && it.xl_es) || it.xl; s.appendChild(xl);
    var yl = sv('text', { transform: 'translate(16,' + ((H - pb + pt) / 2) + ') rotate(-90)', 'text-anchor': 'middle', 'font-size': 13, fill: '#1c2541' }); yl.textContent = (es && it.yl_es) || it.yl; s.appendChild(yl);
    var info = el('p', { 'class': 'muted' }), bars = [], show = function () { info.textContent = cats.map(function (c, k) { return c + ': ' + cur[k]; }).join('   '); };
    cats.forEach(function (c, k) {
      var x0 = pl + k * bw, bar = sv('rect', { x: x0 + bw * .2, y: Yv(cur[k]), width: bw * .6, height: cur[k] * u, fill: '#6f9a6b', stroke: '#1c2541', 'stroke-width': 2 });
      var cap = sv('rect', { x: x0 + bw * .2 - 4, y: Yv(cur[k]) - 4, width: bw * .6 + 8, height: 8, rx: 3, fill: '#f28a2e' });
      var hit = sv('rect', { x: x0 + 2, y: pt - 6, width: bw - 4, height: H - pb - pt + 6, fill: 'rgba(0,0,0,0)', tabindex: 0, role: 'slider', 'aria-label': c, 'aria-valuemin': 0, 'aria-valuemax': top, 'aria-valuenow': cur[k] });
      hit.style.cursor = 'ns-resize'; hit.style.touchAction = 'none';
      var lab = sv('text', { x: x0 + bw / 2, y: H - pb + 18, 'text-anchor': 'middle', 'font-size': 13, fill: '#1c2541' }); lab.textContent = c;
      var setv = function (v) { v = Math.max(0, Math.min(top, v)); cur[k] = v; bar.setAttribute('y', Yv(v)); bar.setAttribute('height', v * u); cap.setAttribute('y', Yv(v) - 4); hit.setAttribute('aria-valuenow', v); setAns(it, cur.slice()); show(); };
      var fromEvt = function (e) { var rc = s.getBoundingClientRect(), py = (e.clientY - rc.top) * (H / rc.height); return Math.round((H - pb - py) / u / st) * st; };
      var down = false;
      hit.addEventListener('pointerdown', function (e) { down = true; try { hit.setPointerCapture(e.pointerId); } catch (x) {} setv(fromEvt(e)); });
      hit.addEventListener('pointermove', function (e) { if (down) setv(fromEvt(e)); });
      hit.addEventListener('pointerup', function () { down = false; });
      hit.addEventListener('keydown', function (e) { if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { e.preventDefault(); setv(cur[k] + st); } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { e.preventDefault(); setv(cur[k] - st); } });
      s.appendChild(bar); s.appendChild(cap); s.appendChild(lab); s.appendChild(hit); bars.push(bar);
    });
    var wrap = el('div', { 'class': 'tool' }), box = el('div', { style: 'max-width:100%;overflow-x:auto' }); box.appendChild(s); wrap.appendChild(box);
    var tb = el('div', { 'class': 'toolbar' }); show(); tb.appendChild(info);
    var clr = el('button', { 'class': 'btn', type: 'button' }, t('reset')); clr.onclick = function () { delete S.ans[it.n]; save(); render(); }; tb.appendChild(clr);
    wrap.appendChild(tb); body.appendChild(wrap);
  }
  // ---------- scoring
  function num(v) { if (v == null) return NaN; var mx0 = String(v).trim().replace(/[−–]/g, '-').match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/); if (mx0) return +mx0[1] + (+mx0[2]) / (+mx0[3]); var s = String(v).replace(/[\s$,]/g, '').replace(/[−–]/g, '-'); if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) { var p = s.split('/'); return +p[0] / +p[1]; } return s === '' ? NaN : Number(s); }
  function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function onLine(p, L) { return Math.abs(p[1] - (L.m * p[0] + L.b)) < 1e-9; }
  function score(it) {
    var a = S.ans[it.n]; if (!answered(it)) return 0;
    switch (it.type) {
      case 'mc': return a === it.answer ? 1 : 0;
      case 'multi': case 'hotspot': return same(a.slice().sort(), it.answer) ? 1 : 0;
      case 'inline': return same(a, it.answer) ? 1 : 0;
      case 'grid': case 'dd_sort': case 'dd_slots': return same(a, it.answer) ? 1 : 0;
      case 'text': return Math.abs(num(a) - it.answer) < 1e-9 ? 1 : 0;
      case 'multipart': return (a.a === it.answer.a && Math.abs(num(a.b) - it.answer.b) < 1e-9) ? 1 : 0;
      case 'graph_line': return (!same(a.pts[0], a.pts[1]) && onLine(a.pts[0], it.line) && onLine(a.pts[1], it.line)) ? 1 : 0;
      case 'graph_ineq': return (!same(a.pts[0], a.pts[1]) && onLine(a.pts[0], it.line) && onLine(a.pts[1], it.line) && a.dashed === it.dashed && a.shade === (it.below ? -1 : 1)) ? 1 : 0;
      case 'numline': return (a.x === it.answer.x && a.closed === it.answer.closed && a.dir === it.answer.dir) ? 1 : 0;
      case 'numpt': return Math.abs(a - it.answer) < 1e-6 ? 1 : 0;
      case 'graph_pts': return same(a.pts.map(String).sort(), it.answer.map(String).sort()) ? 1 : 0;
      case 'eqn': return eqnScore(a, it.answer);
      case 'fracmodel': return a.length === it.answer.shaded ? 1 : 0;
      case 'bargraph': return same(a, it.answer) ? 1 : 0;
    }
    return 0;
  }


  // ---------- equation editor (expr): typed expression with a keypad, graded by checking equivalence at several x values
  function toJs(s) {
    s = String(s || '').replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/\s+/g, '').toLowerCase();
    if (!s || /[^0-9x+\-*/().^]/.test(s)) return null;
    s = s.replace(/(\d|\))(?=x|\()/g, '$1*').replace(/x(?=\d|x|\()/g, 'x*').replace(/\^/g, '**');
    try { return new Function('x', 'return (' + s + ');'); } catch (e) { return null; }
  }
  function exprOk(it, v) { var f = toJs(v), g = new Function('x', 'return ' + it.expr); if (!f) return false;
    return [-2, 0, 1, 2.5, 7].every(function (x) { var a; try { a = f(x); } catch (e) { return false; } return typeof a === 'number' && isFinite(a) && Math.abs(a - g(x)) < 1e-9; }); }
  function expr(it, tx, body) {
    qtext(body, tx.q);
    var w = el('div', { 'class': 'row' }); var id = 'ex' + it.n;
    w.appendChild(el('label', { 'for': id }, t('type')));
    var i = el('input', { id: id, 'class': 'ti', autocomplete: 'off', spellcheck: 'false', style: 'min-width:220px;font-size:20px' }); i.value = S.ans[it.n] || '';
    i.oninput = function () { setAns(it, i.value); }; w.appendChild(i); body.appendChild(w);
    var kp = el('div', { 'class': 'seg', role: 'group', 'aria-label': t('keypad'), style: 'margin-top:10px;flex-wrap:wrap' });
    ['x', 'x²', '^', '(', ')', '+', '−', '·', '/'].forEach(function (k) {
      var b = el('button', { type: 'button', style: 'min-width:48px;font-size:18px' }, k);
      b.onclick = function () { var ins = { 'x²': 'x^2', '−': '-', '·': '*' }[k] || k; var p = i.selectionStart == null ? i.value.length : i.selectionStart, e2 = i.selectionEnd == null ? p : i.selectionEnd;
        i.value = i.value.slice(0, p) + ins + i.value.slice(e2); i.focus(); i.setSelectionRange(p + ins.length, p + ins.length); setAns(it, i.value); };
      kp.appendChild(b); });
    var c = el('button', { type: 'button', style: 'min-width:60px' }, t('reset')); c.onclick = function () { i.value = ''; setAns(it, ''); i.focus(); }; kp.appendChild(c);
    body.appendChild(kp);
  }
  function grade(it) { if (it.type === 'expr') return exprOk(it, S.ans[it.n]) ? 1 : 0; return score(it); }

  // ---------- start
  function renderStart() {
    var c = el('section', { 'class': 'card' });
    c.appendChild(el('h1', null, t('welcome')));
    c.appendChild(el('p', null, t('intro')));
    c.appendChild(el('p', { 'class': 'muted' }, t('note')));
    var ul = el('div', { 'class': 'map', 'aria-hidden': 'true', style: 'flex-wrap:wrap;gap:6px' });
    BC_ITEMS.forEach(function (it) { ul.appendChild(el('span', { 'class': 'chip' }, (S.lang === 'es' ? GEAR_ES[it.gear] : it.gear))); });
    c.appendChild(ul);
    var go = el('button', { 'class': 'btn pri', type: 'button', style: 'margin-top:16px' }, t('start'));
    go.onclick = function () { S.screen = 'item'; render(); };
    c.appendChild(go); app.appendChild(c); go.focus();
  }
  var GEAR_ES = { "Graphing (bar graph)": "Gráfica (barras)", "Equation editor (fraction)": "Editor de ecuaciones (fracción)", "Fraction model": "Modelo de fracciones", "Equation editor (number)": "Editor de ecuaciones (número)", "Hot spot (figures)": "Zona activa (figuras)", "Graphing (points)": "Gráfica (puntos)", "Equation editor (π)": "Editor de ecuaciones (π)", "Multiselect": "Selección múltiple", "Inline choice": "Opción en línea", "Drag and drop (sort)": "Arrastrar y soltar (clasificar)", "Drag and drop (fill in)": "Arrastrar y soltar (completar)",
    "Text entry": "Respuesta escrita", "Equation editor": "Editor de ecuaciones", "Match table grid": "Tabla de correspondencia", "Multipart": "Varias partes", "Hot spot": "Punto activo",
    "Graphing (line)": "Gráfica (recta)", "Graphing (inequality)": "Gráfica (desigualdad)", "Number line": "Recta numérica" };

  // ---------- item
  function renderItem() {
    var it = BC_ITEMS[S.i], tx = txt(it), st = S.st[it.n] || (S.st[it.n] = { tries: 0, ok: false, shown: false, first: false, fb: '' });
    var c = el('section', { 'class': 'card' });
    if (S.msg) { c.appendChild(el('p', { 'class': S.msgCls || 'ok', role: 'status' }, S.msg)); S.msg = ''; S.msgCls = ''; }
    var h = el('div', { 'class': 'qhead' });
    h.appendChild(el('div', { 'class': 'qnum' }, t('gear') + ' ' + it.n + ' ' + t('of') + ' ' + N));
    h.appendChild(el('div', null, '<span class="chip">' + (S.lang === 'es' ? GEAR_ES[it.gear] : it.gear) + '</span>'));
    c.appendChild(h);
    c.appendChild(el('div', { 'class': 'tip' }, '<b>' + t('how') + '</b><ol style="margin:6px 0 0 1.2em;padding:0">' + tx.how.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>'));
    var body = el('div');
    ({ dd_sort: ddSort, dd_slots: ddSlots, inline: inline, multi: multi, multipart: multipart, text: textEntry, expr: expr, grid: grid, graph_line: graph, graph_ineq: graph, numline: numline, hotspot: hotspot, numpt: numpt, graph_pts: graphPts, eqn: eqn, fracmodel: fracModel, bargraph: barGraph })[it.type](it, tx, body);
    c.appendChild(body);
    var fb = el('div', { role: 'status', 'aria-live': 'polite' });
    if (st.ok) fb.innerHTML = '<p class="ok"><b>✓ ' + t('got') + '</b> ' + tx.why + '</p>';
    else if (st.shown) fb.innerHTML = '<p class="muted"><b>' + t('shown') + '</b><br>' + tx.why + '</p>';
    else if (st.fb) fb.innerHTML = st.fb;
    c.appendChild(fb);
    var nav = el('div', { 'class': 'nav' });
    var b1 = el('button', { 'class': 'btn', type: 'button' }, '← ' + t('back')); b1.disabled = S.i === 0;
    b1.onclick = function () { S.i--; save(); render(); };
    var mid = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap' });
    if (!st.ok) {
      var ck = el('button', { 'class': 'btn pri', type: 'button' }, t('check'));
      ck.onclick = function () {
        if (!answered(it)) { st.fb = '<p class="err">' + t('blank') + '</p>'; save(); render(); return; }
        st.tries++;
        if (grade(it) === 1) { st.ok = true; st.first = st.tries === 1 && !st.shown; st.fb = ''; }
        else st.fb = '<p class="err"><b>' + t('tryagain') + '</b> ' + t('hint') + tx.hint + '</p>';
        save(); render();
      };
      mid.appendChild(ck);
      if (st.tries >= 2 && !st.shown) { var sm = el('button', { 'class': 'btn', type: 'button' }, t('showme')); sm.onclick = function () { st.shown = true; st.fb = ''; save(); render(); }; mid.appendChild(sm); }
    }
    var last = S.i === N - 1;
    var b2 = el('button', { 'class': 'btn ' + (st.ok || st.shown ? 'pri' : 'dark'), type: 'button' }, last ? t('finish') : t('next') + ' →');
    b2.onclick = function () { if (last) { S.screen = 'results'; } else S.i++; save(); render(); };
    nav.appendChild(b1); nav.appendChild(mid); nav.appendChild(b2); c.appendChild(nav);
    var map = el('nav', { 'class': 'map', 'aria-label': t('q') });
    BC_ITEMS.forEach(function (x, k) { var s2 = S.st[x.n] || {};
      var b = el('button', { type: 'button', 'data-i': k, 'aria-label': t('q') + ' ' + x.n, 'class': (s2.ok ? 'done ' : '') + (k === S.i ? 'cur' : '') }, s2.ok ? '✓' : x.n);
      b.onclick = function () { S.i = k; save(); render(); }; map.appendChild(b); });
    c.appendChild(map);
    app.appendChild(c);
  }

  // ---------- results
  function renderResults() {
    var c = el('section', { 'class': 'card' });
    c.appendChild(el('h1', null, t('doneh')));
    c.appendChild(el('p', null, t('donep')));
    var tb = el('table', { 'class': 'res' });
    BC_ITEMS.forEach(function (it) { var s = S.st[it.n] || {}, cls = s.first ? 'l2' : s.ok ? 'l1' : 'l0', lab = s.first ? '★ ' + t('first') : s.ok ? '✓ ' + t('later') : t('seen');
      tb.appendChild(el('tr', null, '<td><b>' + it.n + '</b> · ' + (S.lang === 'es' ? GEAR_ES[it.gear] : it.gear) + '</td><td><span class="pill ' + cls + '">' + lab + '</span></td>')); });
    c.appendChild(tb);
    c.appendChild(el('p', { style: 'margin-top:16px' }, '<b>' + t('donenext') + '</b>'));
    c.appendChild(el('ul', null, t('tips').map(function (x) { return '<li>' + x + '</li>'; }).join('')));
    var again = el('button', { 'class': 'btn', type: 'button' }, '↺ ' + t('again'));
    again.onclick = function () { var k = BC_ITEMS.findIndex(function (it) { return !(S.st[it.n] || {}).first; }); S.i = k < 0 ? 0 : k; S.screen = 'item'; render(); };
    c.appendChild(again);
    app.appendChild(c);
  }

  try { var sv0 = JSON.parse(localStorage.getItem(KEY) || 'null'); if (sv0 && sv0.ans) { S.ans = sv0.ans; S.st = sv0.st || {}; S.i = sv0.i || 0; if (Object.keys(S.ans).length) S.msg = T[sv0.lang || 'en'].resume; } } catch (e) {}
  window.__dillo = { S: S, grade: grade, items: BC_ITEMS, render: render, answered: answered, exprOk: exprOk };
  setLang(P.get('lang') === 'es' ? 'es' : ((function () { try { return JSON.parse(localStorage.getItem(KEY) || '{}').lang; } catch (e) { return 'en'; } })() || 'en'));
})();
