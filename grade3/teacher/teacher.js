/* Dillo Climb teacher tools (static, no scripts on the Sheet). */
(function () {
  // Site root = the folder above /teacher/
  var SITE = location.href.replace(/teacher\/[^\/]*([?#].*)?$/, '');
  // Keep in sync with DC_PAGES in DilloClimb_Code.gs
  var PAGES = [
    { day: 1, en: 'Trail Training (warm-up)', path: 'trailtraining/' },
    { day: 1, en: 'Base Camp (pre-test)', path: 'basecamp/' },
    { day: 2, en: 'Trail marker 1', path: 'day02/trailmarker/', ext: 'day02/extension/', sort: 'day02/cardsort/' },
    { day: 3, en: 'Trail marker 2', path: 'day03/trailmarker/', ext: 'day03/extension/', sort: 'day03/cardsort/' },
    { day: 4, en: 'Trail marker 3', path: 'day04/trailmarker/', ext: 'day04/extension/', sort: 'day04/cardsort/' },
    { day: 5, en: 'Trail marker 4', path: 'day05/trailmarker/', ext: 'day05/extension/', sort: 'day05/cardsort/' },
    { day: 6, en: 'Trail marker 5', path: 'day06/trailmarker/', ext: 'day06/extension/', sort: 'day06/cardsort/' },
    { day: 7, en: 'Ridge check 1', path: 'ridgecheck1/' },
    { day: 8, en: 'Trail marker 6', path: 'day08/trailmarker/', ext: 'day08/extension/', sort: 'day08/cardsort/' },
    { day: 9, en: 'Trail marker 7', path: 'day09/trailmarker/', ext: 'day09/extension/', sort: 'day09/cardsort/' },
    { day: 10, en: 'Trail marker 8', path: 'day10/trailmarker/', ext: 'day10/extension/', sort: 'day10/cardsort/' },
    { day: 11, en: 'Trail marker 9', path: 'day11/trailmarker/', ext: 'day11/extension/', sort: 'day11/cardsort/' },
    { day: 12, en: 'Trail marker 10', path: 'day12/trailmarker/', ext: 'day12/extension/', sort: 'day12/cardsort/' },
    { day: 13, en: 'Trail marker 11', path: 'day13/trailmarker/', ext: 'day13/extension/', sort: 'day13/cardsort/' },
    { day: 14, en: 'Ridge check 2', path: 'ridgecheck2/' },
    { day: 15, en: 'Summit (post-test)', path: 'summit/' }
  ];
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  // tabs
  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.onclick = function () { document.querySelectorAll('.tabs button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); $('p-' + x.dataset.p).hidden = x !== b; }); };
  });

  // ---- class links
  // Exit tickets and tests open only with a purchase code, carried after # in the link.
  var DAYS = window.DC_CODE_DAYS, GRADE = window.DC_GRADE;
  function codes() { return $('code').value.toUpperCase().split(/[\s,;]+/).filter(function (c) { return new RegExp('^' + GRADE + '-(' + Object.keys(DAYS).join('|') + ')(-[2-9A-Z]{4}){3}$').test(c); }); }
  function codeFor(path) {
    if (/cardsort|trailtraining|sandbox/.test(path)) return '';
    var m = /^day(\d\d)/.exec(path), d = m ? Number(m[1]) : { 'basecamp/': 1, 'ridgecheck1/': 7, 'ridgecheck2/': 14, 'summit/': 15 }[path], hit = '';
    codes().forEach(function (c) { if (DAYS[c.split('-')[1]].indexOf(d) >= 0 && (!hit || /-DAY2-/.test(hit))) hit = c; });
    return hit ? '#k=' + hit : '';
  }
  function link(path) { var q = [], s = $('srv').value.trim(); if (s) q.push('s=' + encodeURIComponent(s)); if ($('es').checked) q.push('lang=es'); return SITE + path + (q.length ? '?' + q.join('&') : '') + codeFor(path); }
  function qr(u) { try { var c = qrcode(0, 'M'); c.addData(u); c.make(); return c.createSvgTag(3, 2); } catch (e) { return ''; } }
  function drawLinks() {
    $('codemsg').textContent = codes().length ? '\u2713 Your code is in the links below.' : 'Without your code, students can\u2019t open the exit tickets and tests.'; $('codemsg').className = codes().length ? 'ok' : 'err';
    var h = '';
    PAGES.forEach(function (p) { [[p.en, p.path]].concat(p.ext ? [[p.en + ' · extension', p.ext]] : []).concat(p.sort ? [['Day ' + p.day + ' · digital card sort', p.sort]] : []).forEach(function (r) { var u = link(r[1]);
      h += '<tr><td>' + p.day + '</td><td>' + esc(r[0]) + '</td><td><input type="text" readonly value="' + esc(u) + '" onclick="this.select()" aria-label="Link for ' + esc(r[0]) + '"></td><td class="qr">' + qr(u) + '</td></tr>'; }); });
    $('links').innerHTML = h;
  }
  try { $('srv').value = localStorage.getItem('dc-srv') || ''; } catch (e) {}
  $('srv').oninput = function () { try { localStorage.setItem('dc-srv', $('srv').value.trim()); } catch (e) {} drawLinks(); };
  try { $('code').value = localStorage.getItem('dc-codes-' + GRADE) || ''; } catch (e) {}
  $('code').oninput = function () { try { localStorage.setItem('dc-codes-' + GRADE, $('code').value.trim()); } catch (e) {} drawLinks(); };
  $('es').onchange = drawLinks; $('printLinks').onclick = function () { window.print(); };
  drawLinks();

  // ---- result files -> paste rows (same rules as the Sheet script's writeResult_)
  var CHECKS = { rc1: { label: 'RC1', day: 7, first: 1, n: 5 }, rc2: { label: 'RC2', day: 14, first: 6, n: 6 }, summit: { label: 'SUMMIT', day: 15, first: 1, n: 11 } };
  function stamp(iso) { var d = new Date(iso); if (isNaN(d)) d = new Date(); var z = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()) + ':' + z(d.getSeconds()); }
  function parseCsv(text) {
    var L = text.split(/\r?\n/).filter(function (x) { return x.trim() !== ''; }); if (L.length < 2) return [];
    var h = L[0].split(',').map(function (x) { return x.trim(); });
    return L.slice(1).map(function (l) { var c = l.split(','), o = { items: [] };
      h.forEach(function (k, i) { if (/^item\d+$/.test(k)) o.items.push(Number(c[i]) === 1 ? 1 : 0); else o[k] = (c[i] || '').trim(); }); return o; });
  }
  function convert(recs) {
    var bc = {}, tm = [], skipped = [];
    recs.forEach(function (r) {
      var id = r.student_id, form = String(r.form || '').toLowerCase(), ts = stamp(r.submitted);
      if (!/^\d{1,12}$/.test(id || '')) { skipped.push((r.student_id || '?') + ' (no ID)'); return; }
      if (form === 'basecamp') { if (r.items.length !== 22) { skipped.push(id + ' basecamp'); return; } if (!bc[id] || bc[id].ts < ts) bc[id] = { ts: ts, items: r.items }; }
      else if (form === 'tm') { var m = String(r.marker || '').toUpperCase(); if (!/^TM([1-9]|1[01])$/.test(m) || !r.items.length) { skipped.push(id + ' tm'); return; }
        tm.push([ts, id, r.day || '', 'TM', m, r.items.reduce(function (s, x) { return s + x; }, 0) / r.items.length]); }
      else if (CHECKS[form]) { var c = CHECKS[form]; if (r.items.length !== 2 * c.n) { skipped.push(id + ' ' + form); return; }
        for (var k = 0; k < c.n; k++) tm.push([ts, id, r.day || c.day, c.label, 'TM' + (c.first + k), (r.items[2 * k] + r.items[2 * k + 1]) / 2]); }
      else if (form === 'ext') { tm.push([ts, id, r.day || '', 'EXT', String(r.marker || '').toUpperCase(), '']); }
      else skipped.push(id + ' (' + (form || 'unknown') + ')');
    });
    var bcRows = Object.keys(bc).map(function (id) { return [id, bc[id].ts].concat(bc[id].items); });
    tm.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
    return { bc: bcRows, tm: tm, skipped: skipped };
  }
  function tsv(rows) { return rows.map(function (r) { return r.join('\t'); }).join('\n'); }
  function handleFiles(files) {
    files = [].slice.call(files); if (!files.length) return; var recs = [], left = files.length;
    $('fmsg').textContent = 'Reading ' + left + ' file(s)…'; $('fmsg').className = 'muted';
    files.forEach(function (f) { var rd = new FileReader(); rd.onload = function () { recs = recs.concat(parseCsv(rd.result)); if (--left === 0) done(); }; rd.readAsText(f); });
    function done() {
      var r = convert(recs); $('out').hidden = false;
      $('bcOut').value = tsv(r.bc); $('tmOut').value = tsv(r.tm);
      $('bcN').textContent = '(' + r.bc.length + ' students)'; $('tmN').textContent = '(' + r.tm.length + ' rows)';
      $('fmsg').textContent = 'Read ' + files.length + ' file(s).' + (r.skipped.length ? ' Skipped: ' + r.skipped.join(', ') + '.' : '');
      $('fmsg').className = r.skipped.length ? 'err' : 'ok';
    }
  }
  $('files').onchange = function (e) { handleFiles(e.target.files); };
  var dz = $('drop'); dz.addEventListener('dragover', function (e) { e.preventDefault(); });
  dz.addEventListener('drop', function (e) { e.preventDefault(); handleFiles(e.dataTransfer.files); });
  document.querySelectorAll('[data-copy]').forEach(function (b) { b.onclick = function () { var t = $(b.dataset.copy); t.select();
    (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(function () { b.textContent = 'Copied ✓'; }, function () { document.execCommand('copy'); b.textContent = 'Copied ✓'; }); }; });

  // ---- goal sheets from a downloaded Goal Sheet Data CSV
  var TM_TAB = [["TM1",2,"3.2A, 3.2D","3.2B, 3.2C","Place value: build, compare and round numbers","Valor posicional: formar, comparar y redondear números"],["TM2",3,"3.4A, 3.5A","3.4B","Adding and subtracting within 1,000","Sumar y restar hasta 1,000"],["TM3",4,"3.4K","3.4D, 3.4E, 3.4G, 3.5C","Multiplication: groups, arrays and comparisons","Multiplicación: grupos, arreglos y comparaciones"],["TM4",5,"3.5B","3.4F, 3.4H, 3.4J, 3.5D","Division: sharing and missing factors","División: repartir y factores que faltan"],["TM5",6,"3.5E","3.4I","Input-output tables and even and odd numbers","Tablas de entrada y salida y números pares e impares"],["TM6",8,"3.3F","3.3A, 3.3B, 3.3C, 3.3D, 3.7A","Fractions: models, number lines and equivalence","Fracciones: modelos, rectas numéricas y equivalencia"],["TM7",9,"3.3H","3.3E, 3.3G, 3.6E","Comparing fractions and fair shares","Comparar fracciones y repartos justos"],["TM8",10,"3.6C","3.6D","Area of rectangles and composite figures","Área de rectángulos y figuras compuestas"],["TM9",11,"3.7B","3.7C, 3.7D, 3.7E","Perimeter, time, liquid volume and weight","Perímetro, tiempo, volumen líquido y peso"],["TM10",12,"3.6A","3.6B","Sorting 2-D and 3-D figures","Clasificar figuras de 2 y 3 dimensiones"],["TM11",13,"3.8A","3.8B, 3.4C, 3.9A, 3.9B, 3.9D, 3.9E","Data displays, money, income and saving","Representaciones de datos, dinero, ingresos y ahorro"]];
  var BANDS = [["L DNM","","NO ALCANZA B"],["H DNM","","NO ALCANZA A"],["L APP","","APROX. B"],["H APP","","APROX. A"],["L MEETS","","CUMPLE B"],["H MEETS","","CUMPLE A"],["L MASTERS","","DOMINA B"],["H MASTERS","","DOMINA A"]];
  function csvRows(text) { // handles quoted cells (Sheets quotes names with commas)
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) { var ch = text[i];
      if (q) { if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; }
      else if (ch === '"') q = true; else if (ch === ',') { row.push(cell); cell = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; } else cell += ch; }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); } return rows;
  }
  function val(v) { v = (v || '').trim(); if (/^-?\d+(\.\d+)?%$/.test(v)) return parseFloat(v) / 100; if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v); return v; }
  $('gsd').onchange = function (e) {
    var f = e.target.files[0]; if (!f) return; var rd = new FileReader();
    rd.onload = function () {
      var rows = csvRows(rd.result), h = rows.findIndex(function (r) { return (r[0] || '').trim() === 'Student ID'; });
      if (h < 0) { $('gmsg').textContent = 'This file doesn\u2019t look like the Goal Sheet Data tab. Download that tab as .csv and try again.'; $('gmsg').className = 'err'; return; }
      var gsd = rows.slice(h + 1).filter(function (r) { return (r[0] || '').trim() !== ''; }).map(function (r) { var o = []; for (var i = 0; i < 54; i++) o.push(val(r[i])); return o; });
      var info = [$('school').value, $('teacher').value, 'Grade 3 Math', $('staar').value, $('last').value];
      var model = buildModel_(gsd, TM_TAB, info, BANDS, $('period').value.trim(), function (x) { return String(x || ''); });
      if (!model.students.length) { $('gmsg').textContent = 'No students found' + ($('period').value ? ' for that period.' : '.'); $('gmsg').className = 'err'; return; }
      var fr = $('sheets'); fr.hidden = false; fr.srcdoc = renderGoalSheets_(model, true, new URL('../assets/fonts/fonts.css', location.href).href);
      $('gmsg').textContent = model.students.length + ' goal sheet(s) ready. Use the orange Print button above the first page.'; $('gmsg').className = 'ok';
    };
    rd.readAsText(f);
  };
})();
