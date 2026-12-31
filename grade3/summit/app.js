/* Dillo Climb · Grade 3 (built by grade3/docs/_build/mkpages.py patch3 from the Grade 5 runner).
   Dillo Climb · Summit post-test runner (Day 15, adapted from the Ridge check 1 and Base Camp runners). Form 'summit': 22 items, parallel to Base Camp;
   items 2k-1 and 2k = Trail marker k (TM1-TM11). No accounts: the student types the ID their teacher gave them.
   On Submit the teacher's web app writes one row per marker and replies with the student's Base Camp levels (base), so the results screen shows growth.
   Class link: index.html?s=<teacher's Apps Script web app URL>&t=<optional class label>
   Without ?s= the page runs in practice mode: the score shows on screen and nothing is saved.
   The results-file button appears only when sending to the Sheet fails (emergency backup; Mayra, Dec 18). */
(function () {
  var P = new URLSearchParams(location.search);
  var SERVER = P.get('s') || '';
  var PREVIEW = P.get('preview') === '1'; // teacher preview (dashboard link): no ID, nothing sent, no student's try used
  if (PREVIEW) SERVER = '';
  var CLASS = P.get('t') || '';
  var FORM = 'summit', DAY = 15, N = BC_ITEMS.length, NM = 11;
  var TM_NAMES = {
    en: ["Place value: build, compare and round numbers","Adding and subtracting within 1,000","Multiplication: groups, arrays and comparisons","Division: sharing and missing factors","Input-output tables and even and odd numbers","Fractions: models, number lines and equivalence","Comparing fractions and fair shares","Area of rectangles and composite figures","Perimeter, time, liquid volume and weight","Sorting 2-D and 3-D figures","Data displays, money, income and saving"],
    es: ["Valor posicional: formar, comparar y redondear números","Sumar y restar hasta 1,000","Multiplicación: grupos, arreglos y comparaciones","División: repartir y factores que faltan","Tablas de entrada y salida y números pares e impares","Fracciones: modelos, rectas numéricas y equivalencia","Comparar fracciones y repartos justos","Área de rectángulos y figuras compuestas","Perímetro, tiempo, volumen líquido y peso","Clasificar figuras de 2 y 3 dimensiones","Representaciones de datos, dinero, ingresos y ahorro"]
  };
  var T = {
    en: { sub: "Grade 3 · Day 15 · Summit", welcome: "Summit day", intro: "This is the last push to the top! The Summit has 22 questions, two for each Trail marker, just like Base Camp. Take your time and use the tips. When you submit, you will see how far you climbed on every Trail marker since Base Camp.",
      idl: "Type the student ID your teacher gave you", start: "Start the Summit", idbad: "Type your student ID (numbers only).", checking: "Checking your ID…",
      idunknown: "Your teacher's list doesn't have that ID. Check it and try again, or ask your teacher.", idoffline: "Couldn't reach your teacher's Sheet. You can still take the Summit and download your results file at the end.",
      practice: "Practice mode: this link isn't connected to a teacher's Sheet. You will see your score at the end, but it won't be saved.",
      resume: "Welcome back! Your answers so far were saved on this device.", you: "Student ID", q: "Question", of: "of", tm: "Trail marker",
      back: "Back", next: "Next", review: "Review and submit", reset: "Clear", type: "Your answer", how: "How it works: ",
      rvh: "Ready to submit?", rvall: "You answered all 22 questions.", rvmiss: "Not answered yet:", rvnote: "Blank answers count as wrong. Answer what you can, then submit.", submit: "Submit the Summit", keep: "Keep working",
      sending: "Sending your results to your teacher…", sent: "Your teacher has your results.", sendfail: "Your results did not reach your teacher. Download your results file and give it to your teacher.",
      download: "Download my results file", resh: "How far you climbed", overall: "Summit score", levels: ["Not yet","On the trail","Mastered"], marker: "Trail marker", lvl: "Level",
      resnote: "Write your Summit score in the Summit row of your goal sheet, then finish the reflection on the back. Your answers stay hidden until the whole class finishes.", done: "You reached the Summit!",
      solid: "Solid line", dashed: "Dashed line", shade: "Click a side of the line to shade it.", plot: "Click the grid to plot a point. Click a point again to remove it.",
      open: "Open point", closed: "Closed point", left: "Ray to the left", rgt: "Ray to the right", place: "Click the number line to place your point.", pool: "Tiles", partA: "Part A", partB: "Part B", choose: "Choose…", plotn: "Click the grid to plot {n} points. Click a point again to remove it.", right: "Correct", again: "✗ Not this time", pts: "Climb points so far:", pts2: "Your teacher's Sheet adds 10 more if you reached your goal band.", pts2nb: "(5 for finishing + 1 per correct). Your teacher's Sheet adds growth and mastery points for each Trail marker.", lvlh: "Your climb on each Trail marker", q2: "Questions", base: "Base camp", sum: "Summit", grow: "Growth", up: "Climbed", held: "Held the top", same: "Same", down: "Slipped", nobase: "Your Base camp levels are on your goal sheet. Circle every Trail marker where your Summit level is higher.", gained: "Base camp → Summit:", grownN: "Trail markers climbed:", masterN: "Trail markers mastered:", qh: "Every question" },
    es: { sub: "Grado 3 · Día 15 · La cumbre", welcome: "Día de la cumbre", intro: "¡Este es el último empujón hasta la cima! La cumbre tiene 22 preguntas, dos de cada Marca del sendero, igual que el Campamento base. Tómate tu tiempo y usa los consejos. Al entregar, verás cuánto subiste en cada Marca del sendero desde el Campamento base.",
      idl: "Escribe el número de estudiante que te dio tu maestro(a)", start: "Empezar la cumbre", idbad: "Escribe tu número de estudiante (solo números).", checking: "Revisando tu número…",
      idunknown: "La lista de tu maestro(a) no tiene ese número. Revísalo e intenta otra vez, o pregúntale a tu maestro(a).", idoffline: "No se pudo conectar con la hoja de tu maestro(a). Puedes hacer la cumbre y descargar tu archivo de resultados al final.",
      practice: "Modo de práctica: este enlace no está conectado a la hoja de un(a) maestro(a). Al final verás tu puntaje, pero no se guardará.",
      resume: "¡Bienvenido de nuevo! Tus respuestas se guardaron en este dispositivo.", you: "Número de estudiante", q: "Pregunta", of: "de", tm: "Marca del sendero",
      back: "Atrás", next: "Siguiente", review: "Revisar y entregar", reset: "Borrar", type: "Tu respuesta", how: "Cómo funciona: ",
      rvh: "¿Listo para entregar?", rvall: "Contestaste las 22 preguntas.", rvmiss: "Sin contestar:", rvnote: "Las respuestas en blanco cuentan como incorrectas. Contesta lo que puedas y luego entrega.", submit: "Entregar la cumbre", keep: "Seguir trabajando",
      sending: "Enviando tus resultados a tu maestro(a)…", sent: "Tu maestro(a) ya tiene tus resultados.", sendfail: "Tus resultados no llegaron a tu maestro(a). Descarga tu archivo de resultados y dáselo a tu maestro(a).",
      download: "Descargar mi archivo de resultados", resh: "Cuánto subiste", overall: "Puntaje de la cumbre", levels: ["Todavía no","En el sendero","Dominado"], marker: "Marca del sendero", lvl: "Nivel",
      resnote: "Escribe tu puntaje de la cumbre en la fila La cumbre de tu hoja de metas y luego termina la reflexión al reverso. Las respuestas se quedan ocultas hasta que todo el grupo termine.", done: "¡Llegaste a la cumbre!",
      solid: "Línea continua", dashed: "Línea punteada", shade: "Haz clic en un lado de la recta para sombrearlo.", plot: "Haz clic en la cuadrícula para marcar un punto. Haz clic otra vez en un punto para quitarlo.",
      open: "Punto abierto", closed: "Punto cerrado", left: "Rayo a la izquierda", rgt: "Rayo a la derecha", place: "Haz clic en la recta numérica para colocar tu punto.", pool: "Fichas", partA: "Parte A", partB: "Parte B", choose: "Elige…", plotn: "Haz clic en la cuadrícula para marcar {n} puntos. Haz clic otra vez en un punto para quitarlo.", right: "Correcta", again: "✗ Esta vez no", pts: "Puntos de escalada hasta ahora:", pts2: "La hoja de tu maestro(a) suma 10 más si alcanzaste tu banda meta.", pts2nb: "(5 por terminar + 1 por cada correcta). La hoja de tu maestro(a) suma los puntos de crecimiento y dominio de cada Marca del sendero.", lvlh: "Tu escalada en cada Marca del sendero", q2: "Preguntas", base: "Campamento base", sum: "Cumbre", grow: "Crecimiento", up: "Subiste", held: "Seguiste en la cima", same: "Igual", down: "Bajaste", nobase: "Tus niveles del Campamento base están en tu hoja de metas. Encierra cada Marca del sendero donde tu nivel de la cumbre es más alto.", gained: "Campamento base → Cumbre:", grownN: "Marcas del sendero que subiste:", masterN: "Marcas del sendero dominadas:", qh: "Cada pregunta" }
  };
  var TYPES = {
    en: { numpt:["Number line","Click the number line to place your point. Click another tick mark to move it. Zoom in on the tick marks: each small tick is one tenth."], graph_pts:["Graphing","Click the grid to plot each point. Click a point again to remove it. Check each point with the rule before you move on."], eqn:["Equation editor","Type your answer. For a fraction, use a slash, like 3/4. Don't type units."], dd_sort:["Drag and drop","Some boxes take several tiles. Drag a tile (or tap it, then tap a box). Drag it back to change your answer."], dd_slots:["Drag and drop","Some tiles are extras. Drag a tile into each box (or tap the tile, then the box). Tap a placed tile to send it back."],
      inline:["Inline choice","Fill every blank, then reread the whole sentence."], multi:["Multiselect","“Select ALL” never says how many. Judge each choice on its own."],
      multipart:["Multipart","Answer both parts. Part B usually builds on Part A."], text:["Text entry","Type a number only, no units. Use / for fractions, like 3/4."],
      grid:["Match table grid","Choose one answer in each row. A column can be used more than once or not at all."], graph_line:["Graphing","Plot two points exactly on the line. Check each one in the equation."],
      graph_ineq:["Graphing","Pick solid or dashed first, plot two points, then shade. Check the shading with a test point like (0, 0)."], numline:["Number line","Choose open or closed first, then place the point, then the direction."],
      hotspot:["Hot spot","Click a figure or point to choose it. Click it again to clear it. Select ALL never says how many."], mc:["Multiple choice","Read every choice before you pick one."], fracmodel:["Fraction model","Click a part to shade it. Click it again to clear it. Count the shaded parts before you move on."], bargraph:["Graphing","Click or drag in each column to set the bar. Check the scale: what does each line count by?"] },
    es: { numpt:["Recta numérica","Haz clic en la recta numérica para colocar tu punto. Haz clic en otra marca para moverlo. Fíjate en las marcas: cada marca pequeña es una décima."], graph_pts:["Gráfica","Haz clic en la cuadrícula para marcar cada punto. Haz clic otra vez en un punto para quitarlo. Comprueba cada punto con la regla antes de seguir."], eqn:["Editor de ecuaciones","Escribe tu respuesta. Para una fracción, usa una diagonal, como 3/4. No escribas unidades."], dd_sort:["Arrastrar y soltar","Algunas cajas llevan varias fichas. Arrastra una ficha (o tócala y luego toca una caja). Arrástrala de regreso para cambiar tu respuesta."], dd_slots:["Arrastrar y soltar","Algunas fichas sobran. Arrastra una ficha a cada caja (o toca la ficha y luego la caja). Toca una ficha colocada para regresarla."],
      inline:["Opción en línea","Llena cada espacio y vuelve a leer toda la oración."], multi:["Selección múltiple","“Selecciona TODAS” nunca dice cuántas. Juzga cada opción por separado."],
      multipart:["Varias partes","Contesta ambas partes. La parte B casi siempre usa la parte A."], text:["Respuesta escrita","Escribe solo el número, sin unidades. Usa / para fracciones, como 3/4."],
      grid:["Tabla de correspondencia","Elige una respuesta en cada fila. Una columna puede usarse más de una vez o ninguna."], graph_line:["Gráfica","Marca dos puntos exactamente sobre la recta. Comprueba cada uno en la ecuación."],
      graph_ineq:["Gráfica","Primero elige continua o punteada, marca dos puntos y luego sombrea. Comprueba el sombreado con un punto de prueba como (0, 0)."], numline:["Recta numérica","Primero elige abierto o cerrado, luego coloca el punto y después la dirección."],
      hotspot:["Punto activo","Haz clic en una figura o punto para elegirlo. Haz clic otra vez para quitarlo. “Selecciona TODAS” nunca dice cuántas."], mc:["Opción múltiple","Lee todas las opciones antes de elegir."], fracmodel:["Modelo de fracciones","Haz clic en una parte para sombrearla. Haz clic otra vez para quitar el sombreado. Cuenta las partes sombreadas antes de seguir."], bargraph:["Gráfica","Haz clic o arrastra en cada columna para ajustar la barra. Revisa la escala: ¿de cuánto en cuánto cuenta cada línea?"] }
  };

  var S = { lang: 'en', screen: 'start', id: '', i: 0, ans: {}, msg: '', msgCls: '', sendState: '', result: null, base: null };
  var app = document.getElementById('app');
  var t = function (k) { return T[S.lang][k]; };
  // ---------- teacher locks + one try (Sheet script v8). Older Sheets ignore the a= parameter and answer known only.
  var GATE = {
    en: { locked: "This one isn't open yet. Your teacher will open it when it's time.",
      done: "You already turned this one in. Only one try counts for Climb points. If you need another try, ask your teacher.",
      extdone: "You already finished this challenge and earned its points. Great climbing!",
      offline: "Couldn't reach your teacher's Sheet, so this can't start yet. Check your internet and try again, or ask your teacher.",
      already_submitted: "This try was not saved, because you already turned this one in. Ask your teacher if you need a retake.",
      closed: "Your teacher closed this one before it was turned in, so this try was not saved. Download your results file and give it to your teacher." },
    es: { locked: "Esta todavía no está abierta. Tu maestro(a) la abrirá cuando sea el momento.",
      done: "Ya entregaste esta. Solo cuenta un intento para los puntos de escalada. Si necesitas otro intento, pregúntale a tu maestro(a).",
      extdone: "Ya terminaste este reto y ganaste sus puntos. ¡Qué buena escalada!",
      offline: "No se pudo conectar con la hoja de tu maestro(a), así que todavía no puedes empezar. Revisa tu conexión a internet e intenta otra vez, o pregúntale a tu maestro(a).",
      already_submitted: "Este intento no se guardó porque ya habías entregado esta. Pregúntale a tu maestro(a) si necesitas otro intento.",
      closed: "Tu maestro(a) cerró esta antes de que la entregaras, así que este intento no se guardó. Descarga tu archivo de resultados y dáselo a tu maestro(a)." }
  };
  function gateMsg(k) { return GATE[S.lang][k]; }
  function pvMsg() { return S.lang === 'es' ? '<b>Vista previa del maestro</b> · no se envía nada a tu hoja y no se usa el intento de ningún estudiante.' : '<b>Teacher preview</b> · nothing is sent to your Sheet and no student\u2019s try is used.'; }

  function key() { return 'dillo-g3-sum-' + S.id; }
  function save() { try { localStorage.setItem(key(), JSON.stringify({ ans: S.ans, i: S.i, lang: S.lang })); } catch (e) {} }
  function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) for (var k in attrs) { if (k === 'on') { for (var ev in attrs.on) e.addEventListener(ev, attrs.on[ev]); } else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]); } if (html != null) e.innerHTML = html; return e; }
  function txt(it) { return it[S.lang] || it.en; }

  // ---------- language
  function setLang(l) { S.lang = l; document.documentElement.lang = l; document.getElementById('lang-en').setAttribute('aria-pressed', l === 'en'); document.getElementById('lang-es').setAttribute('aria-pressed', l === 'es');
    document.getElementById('subtitle').textContent = t('sub') + (CLASS ? ' · ' + CLASS : ''); if (S.id) save(); render(); }
  document.getElementById('lang-en').onclick = function () { setLang('en'); };
  document.getElementById('lang-es').onclick = function () { setLang('es'); };

  function render() { app.innerHTML = ''; ({ start: renderStart, item: renderItem, review: renderReview, results: renderResults })[S.screen](); idBar(); }
  // The student's ID stays on screen after the start screen (questions, review, results), so the teacher can check it at a glance.
  // ---- goal-sheet feedback (teacher script v9+): Base camp score and goal before starting, points after submitting
  function fbPct(x) { return Math.round(x * 100) + '%'; }
  function fbBar() {
    var c = S.chk || {}; if (typeof c.base !== 'number' || S.screen === 'results') return '';
    var es = S.lang === 'es';
    return ' <span style="margin-left:14px">' + (es ? 'Campamento base' : 'Base camp') + ' <b>' + fbPct(c.base) + '</b></span>' +
      (typeof c.goal === 'number' ? ' <span style="margin-left:14px">' + (es ? 'Meta de hoy' : 'Goal today') + ' <b>' + (c.goal >= 1 ? '100%' : fbPct(c.goal) + '+') + '</b></span>' : '');
  }
  function goalBox(c) {
    var f = S.fb; if (!f) return;
    var es = S.lang === 'es', rows = [], r = S.result || {};
    var base = typeof f.base === 'number' ? f.base : null, goal = typeof f.goal === 'number' ? f.goal : null;
    if (typeof r.pct === 'number' && FORM !== 'basecamp') rows.push([es ? 'Tu resultado de hoy' : 'Your score today', fbPct(r.pct)]);
    if (base !== null) rows.push([es ? 'Tu campamento base' : 'Your Base camp score', fbPct(base)]);
    if (goal !== null && typeof r.pct === 'number' && FORM === 'tm') rows.push([es ? 'Meta de hoy' : 'Goal today', (goal >= 1 ? '100%' : fbPct(goal) + '+') + (r.pct >= goal ? (es ? ' · ¡Lograda! ✓' : ' · Met! ✓') : (es ? ' · Todavía no' : ' · Not yet'))]);
    if (typeof f.points === 'number') rows.push([es ? 'Puntos de escalada ganados' : 'Climb points earned', '+' + f.points]);
    if (f.band) rows.push([es ? 'Tu nivel inicial' : 'Your starting band', f.band]);
    if (f.goalBand || f.suggested) rows.push([es ? 'Tu meta (nivel)' : 'Your goal band', f.goalBand || f.suggested]);
    if (!rows.length) return;
    var h = '<h2 style="margin:0 0 8px">' + (es ? 'Copia esto en tu hoja de metas' : 'Copy this onto your goal sheet') + '</h2><table class="res" style="margin:0">' +
      rows.map(function (x) { return '<tr><td>' + x[0] + '</td><td style="font-size:1.25em"><b>' + x[1] + '</b></td></tr>'; }).join('') + '</table>';
    c.appendChild(el('div', { role: 'note', style: 'border:3px solid #f28a2e;border-radius:14px;padding:14px 16px;margin:14px 0;background:#fff8ef' }, h));
  }
  function idBar() { if (PREVIEW) { app.insertBefore(el('div', { 'class': 'idbar', role: 'note', style: 'background:#f28a2e;color:#1c2541' }, pvMsg()), app.firstChild); return; } if (!S.id || S.screen === 'start') return; app.insertBefore(el('div', { 'class': 'idbar', role: 'note' }, '<span>' + t('you') + '</span> <b>' + S.id + '</b>' + fbBar()), app.firstChild); }

  // ---------- start
  function renderStart() {
    var c = el('section', { 'class': 'card' });
    c.appendChild(el('h1', null, t('welcome')));
    c.appendChild(el('p', null, t('intro')));
    if (!SERVER && !PREVIEW) c.appendChild(el('p', { 'class': 'muted' }, t('practice')));
    var lab = el('label', { 'for': 'sid' }, t('idl')); c.appendChild(lab);
    var row = el('div', { 'class': 'row' });
    var inp = el('input', { id: 'sid', 'class': 'idin', inputmode: 'numeric', autocomplete: 'off', value: S.id });
    var go = el('button', { 'class': 'btn pri', type: 'button' }, t('start'));
    row.appendChild(inp); row.appendChild(go); c.appendChild(row);
    if (PREVIEW) { lab.style.display = 'none'; inp.style.display = 'none'; }
    var m = el('p', { 'class': S.msgCls || 'muted', role: 'status' }, S.msg || ''); c.appendChild(m);
    function begin() {
      var v = PREVIEW ? '0' : inp.value.trim();
      if (!/^\d{1,12}$/.test(v)) { S.msg = t('idbad'); S.msgCls = 'err'; render(); return; }
      S.id = v;
      var startNow = function () {
        try { var saved = JSON.parse(localStorage.getItem(key()) || 'null'); if (saved && saved.ans) { S.ans = saved.ans; S.i = saved.i || 0; S.msg = t('resume'); } } catch (e) {}
        S.screen = 'item'; render();
      };
      if (!SERVER) { startNow(); return; }
      m.textContent = t('checking'); m.className = 'muted'; go.disabled = true;
      fetch(SERVER + (SERVER.indexOf('?') < 0 ? '?' : '&') + 'action=check&id=' + encodeURIComponent(v) + '&a=' + encodeURIComponent('SUMMIT'))
        .then(function (r) { return r.json(); })
        .then(function (j) { if (j && j.known === false) { S.msg = t('idunknown'); S.msgCls = 'err'; render(); } else if (j && j.open === false) { S.msg = gateMsg('locked'); S.msgCls = 'err'; render(); } else if (j && j.done === true) { S.msg = gateMsg(FORM === 'ext' ? 'extdone' : 'done'); S.msgCls = FORM === 'ext' ? 'ok' : 'err'; render(); } else { S.chk = j || {}; startNow(); } })
        .catch(function () { S.msg = gateMsg('offline'); S.msgCls = 'err'; render(); }); // locked unless the Sheet says open (Mayra, Dec 18)
    }
    go.onclick = begin; inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') begin(); });
    app.appendChild(c); inp.focus();
  }

  // ---------- items
  function answered(it) {
    var a = S.ans[it.n]; if (a == null) return false;
    switch (it.type) {
      case 'multi': return a.length > 0;
      case 'inline': case 'grid': case 'dd_slots': return a.every(function (x) { return x !== null && x !== '' && x !== undefined; });
      case 'dd_sort': return a.every(function (x) { return x !== null; });
      case 'multipart': return a.a != null && String(a.b || '').trim() !== '';
      case 'text': return String(a).trim() !== '';
      case 'graph_line': return a.pts && a.pts.length === 2;
      case 'graph_ineq': return a.pts && a.pts.length === 2 && a.shade != null && a.dashed != null;
      case 'numline': return a.x != null && a.closed != null && !!a.dir;
      case 'hotspot': return a.length > 0;
      case 'mc': return a != null;
      case 'numpt': return typeof a === 'number';
      case 'graph_pts': return a.pts && a.pts.length === it.answer.length;
      case 'eqn': return String(a).trim() !== '';
      case 'fracmodel': return a.length > 0;
      case 'bargraph': return a.some(function (v) { return v > 0; });
    }
    return false;
  }
  function setAns(it, v) { S.ans[it.n] = v; save(); var b = document.querySelector('.map button[data-i="' + (it.n - 1) + '"]'); if (b) b.classList.toggle('done', answered(it)); }

  function renderItem() {
    var it = BC_ITEMS[S.i], tx = txt(it), ty = TYPES[S.lang][it.type];
    var c = el('section', { 'class': 'card' });
    if (S.msg) { c.appendChild(el('p', { 'class': S.msgCls || 'ok', role: 'status' }, S.msg)); S.msg = ''; S.msgCls = ''; }
    var h = el('div', { 'class': 'qhead' });
    h.appendChild(el('div', { 'class': 'qnum' }, t('q') + ' ' + it.n + ' ' + t('of') + ' ' + N));
    h.appendChild(el('div', null, '<span class="chip">' + ty[0] + '</span>'));
    c.appendChild(h);
    c.appendChild(el('div', { 'class': 'tip' }, '<b>' + t('how') + '</b>' + ty[1]));
    var body = el('div');
    if (it.graph && it.type !== 'multi') body.appendChild(fnGraph(it.graph));
    ({ dd_sort: ddSort, dd_slots: ddSlots, inline: inline, multi: multi, multipart: multipart, text: textEntry, grid: grid, graph_line: graph, graph_ineq: graph, numline: numline, hotspot: hotspot, mc: mc, numpt: numpt, graph_pts: graphPts, eqn: eqn, fracmodel: fracModel, bargraph: barGraph })[it.type](it, tx, body);
    figure(it, body);
    c.appendChild(body);
    var nav = el('div', { 'class': 'nav' });
    var b1 = el('button', { 'class': 'btn', type: 'button' }, '← ' + t('back')); b1.disabled = S.i === 0;
    b1.onclick = function () { S.i--; save(); render(); };
    var b2 = S.i < N - 1 ? el('button', { 'class': 'btn dark', type: 'button' }, t('next') + ' →') : el('button', { 'class': 'btn pri', type: 'button' }, t('review'));
    b2.onclick = function () { if (S.i < N - 1) { S.i++; save(); render(); } else { S.screen = 'review'; render(); } };
    nav.appendChild(b1); nav.appendChild(b2); c.appendChild(nav);
    var map = el('nav', { 'class': 'map', 'aria-label': t('q') });
    BC_ITEMS.forEach(function (x, k) {
      var b = el('button', { type: 'button', 'data-i': k, 'aria-label': t('q') + ' ' + x.n, 'class': (answered(x) ? 'done ' : '') + (k === S.i ? 'cur' : '') }, x.n);
      b.onclick = function () { S.i = k; save(); render(); }; map.appendChild(b);
    });
    var rv = el('button', { 'class': 'btn', type: 'button', style: 'margin-left:auto;min-height:40px' }, t('review')); rv.onclick = function () { S.screen = 'review'; render(); };
    map.appendChild(rv);
    c.appendChild(map);
    app.appendChild(c);
  }

  function qtext(body, html) { body.appendChild(el('p', { 'class': 'q' }, html)); }

  function mc(it, tx, body) {
    qtext(body, tx.q); dataTable(it, tx, body); var opts = tx.opts || it.opts, box = el('div', { 'class': 'opts', role: 'radiogroup' });
    opts.forEach(function (o, k) { var id = 'o' + it.n + '_' + k;
      var lab = el('label', { 'class': 'opt', 'for': id }); var r = el('input', { type: 'radio', name: 'q' + it.n, id: id });
      r.checked = S.ans[it.n] === k; r.onchange = function () { setAns(it, k); };
      lab.appendChild(r); lab.appendChild(el('span', null, String.fromCharCode(65 + k) + '. ' + o)); box.appendChild(lab); });
    body.appendChild(box);
  }
  function multi(it, tx, body) {
    if (it.graph) body.appendChild(fnGraph(it.graph));
    qtext(body, tx.q); dataTable(it, tx, body); var opts = tx.opts || it.opts, cur = (S.ans[it.n] || []).slice(), box = el('div', { 'class': 'opts' });
    opts.forEach(function (o, k) { var id = 'o' + it.n + '_' + k;
      var lab = el('label', { 'class': 'opt', 'for': id }); var c = el('input', { type: 'checkbox', id: id });
      c.checked = cur.indexOf(k) >= 0;
      c.onchange = function () { var a = (S.ans[it.n] || []).filter(function (x) { return x !== k; }); if (c.checked) a.push(k); a.sort(); setAns(it, a); };
      lab.appendChild(c); lab.appendChild(el('span', null, String.fromCharCode(65 + k) + '. ' + o)); box.appendChild(lab); });
    body.appendChild(box);
  }
  function inline(it, tx, body) {
    qtext(body, tx.q); dataTable(it, tx, body);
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
    qtext(body, tx.q); var ROWS = tx.rows || it.rows, COLS = tx.cols || it.cols; var cur = S.ans[it.n] || new Array(ROWS.length).fill(null);
    var tb = el('table', { 'class': 'grid' }), th = el('tr'); th.appendChild(el('th', null, '')); var cols = COLS; cols.forEach(function (c) { th.appendChild(el('th', { scope: 'col' }, c)); });
    var thead = el('thead'); thead.appendChild(th); tb.appendChild(thead); var tbody = el('tbody');
    ROWS.forEach(function (r, i) { var tr = el('tr'); tr.appendChild(el('th', { scope: 'row' }, r));
      cols.forEach(function (c, j) { var td = el('td'); var x = el('input', { type: 'radio', name: 'g' + it.n + '_' + i, 'aria-label': r.replace(/<[^>]+>/g, '') + ' = ' + c.replace(/<[^>]+>/g, '') });
        x.checked = cur[i] === j; x.onchange = function () { var a = (S.ans[it.n] || new Array(ROWS.length).fill(null)).slice(); a[i] = j; setAns(it, a); };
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
    qtext(body, tx.q); var TPL = (S.lang === 'es' && it.template_es) || tx.template || it.template, TILES = tx.tiles || it.tiles; var nS = TPL.filter(function (x) { return typeof x === 'number'; }).length;
    var cur = S.ans[it.n] || new Array(nS).fill(null);
    var put = function (tile, slot) { var a = (S.ans[it.n] || new Array(nS).fill(null)).slice(); for (var i = 0; i < a.length; i++) if (a[i] === tile) a[i] = null; if (slot !== null) a[slot] = tile; setAns(it, a); render(); };
    var tap = function (k) { return function (b) { if (picked && picked.tile === k) { picked = null; b.classList.remove('sel'); } else { picked = { tile: k }; document.querySelectorAll('.tile.sel').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); } }; };
    var pool = el('div', { 'class': 'pool', role: 'group', 'aria-label': t('pool') });
    TILES.forEach(function (h, k) { if (cur.indexOf(k) < 0) pool.appendChild(makeTile(h, { tile: k }, tap(k))); });
    makeZone(pool, function (d) { put(d.tile, null); });
    body.appendChild(pool);
    var eq = el('p', { 'class': 'eq' });
    TPL.forEach(function (x) {
      if (typeof x === 'string') { eq.appendChild(el('span', null, x)); return; }
      var s = el('span', { 'class': 'slot', role: 'group', 'aria-label': 'box ' + (x + 1) });
      if (cur[x] !== null && cur[x] !== undefined) { var k = cur[x]; s.appendChild(makeTile(TILES[k], { tile: k }, function () { put(k, null); })); }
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
    var P = plane(400, 10, 2), s = P.svg;
    (it.lines || [{ fn: it.fn }]).forEach(function (L, j) { var f = L.fn ? new Function('x', 'return ' + L.fn) : function (x) { return L.m * x + L.b; }, d = '';
      for (var x = -10; x <= 10.001; x += 0.1) { var y = f(x); d += (d ? 'L' : 'M') + P.X(x).toFixed(1) + ' ' + Math.max(-40, Math.min(440, P.Y(y))).toFixed(1); }
      s.appendChild(sv('path', { d: d, fill: 'none', stroke: j ? '#6f9a6b' : '#2f4fa2', 'stroke-width': 3 })); });
    it.pts.forEach(function (p, k) { var on = cur.indexOf(k) >= 0;
      var c = sv('circle', { cx: P.X(p[0]), cy: P.Y(p[1]), r: on ? 11 : 8, fill: on ? '#f28a2e' : '#fff', stroke: '#1c2541', 'stroke-width': 2.5, tabindex: 0, role: 'button', 'aria-pressed': String(on), 'aria-label': '(' + p[0] + ', ' + p[1] + ')', style: 'cursor:pointer' });
      var tog = function () { var a = (S.ans[it.n] || []).filter(function (q) { return q !== k; }); if (!on) a.push(k); a.sort(); setAns(it, a); render(); };
      c.addEventListener('click', tog); c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
      s.appendChild(c); });
    var w = el('div', { 'class': 'tool' }); w.appendChild(s); body.appendChild(w);
  }


  // ---------- Grade 8 additions: figure, data table, number-line point, plot points, equation editor, two-line hot spot
  function figure(it, body) { if (!it.figure) return; var f = el('div', { 'class': 'fig', role: 'img', 'aria-label': it.figAlt || 'figure' }, (S.lang === 'es' && it.figure_es) || it.figure), q = body.querySelector('p.q'); if (q && q.nextSibling) body.insertBefore(f, q.nextSibling); else body.appendChild(f); } // figure goes right after the question text
  function dataTable(it, tx, body) { if (!it.table) return; var tb = el('table', { 'class': 'data' }); ((S.lang === 'es' && it.table_es) || it.table).forEach(function (r, k) { var tr = el('tr'); tr.appendChild(el('th', { scope: 'row' }, (tx.h || it.h || ['x', 'y'])[k])); r.forEach(function (v) { tr.appendChild(el('td', null, String(v).replace('-', '\u2212'))); }); tb.appendChild(tr); }); body.appendChild(tb); }
  function numpt(it, tx, body) {
    qtext(body, tx.q); var L = it.line, cur = S.ans[it.n];
    var n = Math.round((L.max - L.min) / L.step), W = 720, H = 100, pad = 34, u = (W - 2 * pad) / n, X = function (k) { return pad + k * u; };
    var s = sv('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'number line from ' + L.min + ' to ' + L.max });
    s.appendChild(sv('line', { x1: 8, y1: 50, x2: W - 8, y2: 50, stroke: '#1c2541', 'stroke-width': 2 }));
    s.appendChild(sv('path', { d: 'M8 50 l12 -7 v14 z M' + (W - 8) + ' 50 l-12 -7 v14 z', fill: '#1c2541' }));
    for (var k = 0; k <= n; k++) { var big = L.step >= 1 || k % 10 === 0, half = k % 5 === 0;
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

  // ---------- review + submit
  function renderReview() {
    var c = el('section', { 'class': 'card' }); c.appendChild(el('h2', null, t('rvh')));
    var miss = BC_ITEMS.filter(function (it) { return !answered(it); });
    if (!miss.length) c.appendChild(el('p', { 'class': 'ok' }, t('rvall')));
    else { c.appendChild(el('p', null, t('rvmiss'))); var m = el('div', { 'class': 'map' });
      miss.forEach(function (it) { var b = el('button', { type: 'button' }, it.n); b.onclick = function () { S.i = it.n - 1; S.screen = 'item'; render(); }; m.appendChild(b); });
      c.appendChild(m); c.appendChild(el('p', { 'class': 'muted' }, t('rvnote'))); }
    var nav = el('div', { 'class': 'nav' });
    var k = el('button', { 'class': 'btn', type: 'button' }, '← ' + t('keep')); k.onclick = function () { S.screen = 'item'; render(); };
    var s = el('button', { 'class': 'btn pri', type: 'button' }, t('submit')); s.onclick = submit;
    nav.appendChild(k); nav.appendChild(s); c.appendChild(nav); app.appendChild(c);
  }
  function submit() {
    var items = BC_ITEMS.map(score);
    var pct = items.reduce(function (s, x) { return s + x; }, 0) / N;
    S.result = { id: S.id, form: FORM, day: DAY, items: items, pct: pct, ts: new Date().toISOString(), lang: S.lang };
    S.screen = 'results'; S.sendState = SERVER ? 'sending' : 'none'; render();
    if (!SERVER) return;
    fetch(SERVER, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ action: 'submit' }, S.result)) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ok) S.fb = j; S.sendState = (j && j.ok) ? 'sent' : (j && (j.error === 'already_submitted' || j.error === 'locked') ? j.error : 'fail'); if (j && j.ok && Array.isArray(j.base) && j.base.length === NM) S.base = j.base.map(Number); render(); })
      .catch(function () { S.sendState = 'fail'; render(); });
  }
  function csv() {
    var r = S.result; var head = ['student_id', 'form', 'day', 'percent', 'submitted'].concat(r.items.map(function (_, k) { return 'item' + (k + 1); }));
    return head.join(',') + '\n' + [r.id, r.form, r.day, r.pct, r.ts].concat(r.items).join(',') + '\n';
  }
  function renderResults() {
    var r = S.result, c = el('section', { 'class': 'card' });
    c.appendChild(el('h1', null, t('done')));
    var st = { sending: ['muted', t('sending')], sent: ['ok', t('sent')], fail: ['err', t('sendfail')], already_submitted: ['err', gateMsg('already_submitted')], locked: ['err', gateMsg('closed')], none: ['muted', t('practice')] }[S.sendState];
    c.appendChild(el('p', { 'class': st[0], role: 'status' }, st[1]));
    goalBox(c);
    var dl = el('button', { 'class': 'btn pri', type: 'button' }, '⬇ ' + t('download'));
    dl.onclick = function () { var b = new Blob([csv()], { type: 'text/csv' }); var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'DilloClimb_Summit_' + r.id + '.csv'; document.body.appendChild(a); a.click(); a.remove(); };
    if (S.sendState === 'fail') c.appendChild(dl); // backup only when sending fails
    var total = r.items.reduce(function (s, x) { return s + x; }, 0), B = S.base, sumPct = Math.round(total / N * 100);
    c.insertBefore(el('img', { src: 'img/cumbre-planting-flag.png', alt: '', 'class': 'hero' }), c.firstChild);
    c.appendChild(el('h2', { style: 'margin-top:22px' }, t('resh')));
    var sc = el('div', { 'class': 'scores' });
    if (B) { var bt = B.reduce(function (s, x) { return s + x; }, 0);
      sc.appendChild(el('div', null, '<span class="muted">' + t('base') + '</span><div class="big dim">' + Math.round(bt / N * 100) + '%</div>'));
      sc.appendChild(el('div', { 'class': 'arrow', 'aria-hidden': 'true' }, '→')); }
    sc.appendChild(el('div', null, '<span class="muted">' + t('overall') + '</span><div class="big">' + sumPct + '%</div>'));
    c.appendChild(sc);
    var lv = el('table', { 'class': 'res' }), grown = 0, newM = 0, kept = 0, mastered = 0;
    lv.appendChild(el('tr', null, '<th scope="col">' + t('marker') + '</th>' + (B ? '<th scope="col">' + t('base') + '</th>' : '') + '<th scope="col">' + t('sum') + '</th>' + (B ? '<th scope="col">' + t('grow') + '</th>' : '')));
    for (var k = 0; k < NM; k++) { var pts = r.items[2 * k] + r.items[2 * k + 1], g = '';
      if (pts === 2) mastered++;
      if (B) { var b0 = B[k];
        if (pts > b0) grown++; if (pts === 2 && b0 < 2) newM++; if (pts === 2 && b0 === 2) kept++;
        g = pts > b0 ? '<span class="gr up">▲ ' + t('up') + '</span>' : (pts === 2 ? '<span class="gr hold">★ ' + t('held') + '</span>' : (pts === b0 ? '<span class="gr eq">= ' + t('same') + '</span>' : '<span class="gr dn">▼ ' + t('down') + '</span>')); }
      lv.appendChild(el('tr', null, '<td><b>' + (S.lang === 'es' ? 'Día ' : 'Day ') + [2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13][k] + '</b> · ' + TM_NAMES[S.lang][k] + '</td>' +
        (B ? '<td><span class="pill l' + B[k] + '">' + t('levels')[B[k]] + '</span></td>' : '') + '<td><span class="pill l' + pts + '">' + t('levels')[pts] + '</span></td>' + (B ? '<td>' + g + '</td>' : ''))); }
    c.appendChild(el('h2', { style: 'margin-top:18px' }, t('lvlh')));
    if (B) c.appendChild(el('p', null, t('grownN') + ' <b>' + grown + '</b> · ' + t('masterN') + ' <b>' + mastered + '</b>'));
    else c.appendChild(el('p', { 'class': 'muted' }, t('nobase')));
    c.appendChild(lv);
    if (B) { var climb = 5 + total + 5 * grown + 10 * newM + 3 * kept + (total > B.reduce(function (s, x) { return s + x; }, 0) ? 10 : 0);
      c.appendChild(el('p', null, t('pts') + ' <b>' + climb + '</b>. ' + t('pts2'))); }
    else c.appendChild(el('p', null, t('pts') + ' <b>' + (5 + total) + '</b> ' + t('pts2nb')));
    var tb = el('table', { 'class': 'res' }); tb.appendChild(el('tr', null, '<th scope="col">' + t('q') + '</th><th scope="col">TEKS</th><th scope="col"></th>'));
    BC_ITEMS.forEach(function (it, k) { var ok = r.items[k] === 1;
      tb.appendChild(el('tr', null, '<td><b>' + it.n + '</b> · ' + TYPES[S.lang][it.type][0] + '</td><td>' + it.teks + '</td><td><span class="pill ' + (ok ? 'l2' : 'l0') + '">' + (ok ? '✓ ' + t('right') : t('again')) + '</span></td>')); });
    var det = el('details', { 'class': 'more' }); det.appendChild(el('summary', null, t('qh'))); det.appendChild(tb); c.appendChild(det);
    c.appendChild(el('p', { 'class': 'muted' }, t('resnote')));
    app.appendChild(c);
    if (S.sendState === 'sent') { try { localStorage.removeItem(key()); } catch (e) {} }
  }

  window.__dillo = { S: S, score: score, items: BC_ITEMS, render: render, answered: answered };
  setLang(P.get('lang') === 'es' ? 'es' : 'en');
})();
