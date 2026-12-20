/* Dillo Climb goal sheet renderer. Same code as DilloClimb_Code.gs (buildModel_, DC_TEXT, renderGoalSheets_) so printed sheets match with or without scripts. */
function buildModel_(gsd, tm, info, bands, period, fmt) {
  var students = [];
  gsd.forEach(function (r) {
    if (r[0] === '' || r[0] === null) return;
    if (period && String(r[2]) !== String(period)) return;
    var markers = [];
    for (var k = 0; k < 11; k++) {
      var c = 7 + 4 * k;
      markers.push({ base: r[c], level: r[c + 1], goal: r[c + 2], score: r[c + 3] });
    }
    students.push({ id: r[0], name: r[1], period: r[2], lang: r[3] === 'ES' ? 'es' : 'en',
      pct: r[4], band: r[5], sugg: r[6], markers: markers, ridge1: r[51], ridge2: r[52], summit: r[53] });
  });
  return {
    school: info[0], teacher: info[1], course: info[2] || 'Grade 7 Math', staar: fmt(info[3]), lastDay: fmt(info[4]),
    markers: tm.map(function (r) { return { id: r[0], day: r[1], ready: r[2], supp: r[3], en: r[4], es: r[5] }; }),
    bandsEn: bands.map(function (b) { return b[0]; }), bandsEs: bands.map(function (b) { return b[2]; }),
    students: students
  };
}

var DC_TEXT = {
  en: { brand: 'Trail Map', tosum: 'Your Base camp', id: 'ID', period: 'Period', review: 'STAAR',
    cols: ['Trail marker', 'TEKS', 'Lesson', 'Base camp', 'Level', 'My goal', 'Score'],
    leg1: 'Leg 1 · Lower trail', leg1d: 'Days 2–6', leg2: 'Leg 2 · Upper trail', leg2d: 'Days 8–13', tm: 'Day', dayw: 'Day',
    ridge: 'Ridge check', r1: 'Day 7 · 10 items · Trail markers for Days 2–6', r2: 'Day 14 · 12 items · Trail markers for Days 8–13',
    summit: 'Summit', sinfo: 'Day 15 · Post-test · 22 items, parallel to Base camp',
    legend: 'Level (2 Base camp items per marker): Mastered 2 of 2 · On the trail 1 of 2 · Not yet 0 of 2. TEKS in bold are readiness standards. My goal shows a suggested target.',
    goalh: 'Set your STAAR goal: circle your target band', sugg: 'Suggested next step',
    commit: 'I, {name}, commit to reaching my goal by {date}.', sig: 'Student signature', date: 'Date', ext: 'Extension' },
  es: { brand: 'Mapa del sendero', tosum: 'Tu Campamento base', id: 'ID', period: 'Periodo', review: 'STAAR',
    cols: ['Marca', 'TEKS', 'Lección', 'Campamento base', 'Nivel', 'Mi meta', 'Puntaje'],
    leg1: 'Tramo 1 · Sendero bajo', leg1d: 'Días 2–6', leg2: 'Tramo 2 · Sendero alto', leg2d: 'Días 8–13', tm: 'Día', dayw: 'Día',
    ridge: 'Cresta', r1: 'Día 7 · 10 preguntas · Marcas de los días 2–6', r2: 'Día 14 · 12 preguntas · Marcas de los días 8–13',
    summit: 'La cumbre', sinfo: 'Día 15 · Prueba final · 22 preguntas, paralela al Campamento base',
    legend: 'Nivel (2 preguntas por marca): Dominado 2 de 2 · En el sendero 1 de 2 · Todavía no 0 de 2. Los TEKS en negrita son de preparación. Mi meta muestra una meta sugerida.',
    goalh: 'Mi meta de STAAR: encierra tu banda', sugg: 'Paso sugerido',
    commit: 'Yo, {name}, me comprometo a alcanzar mi meta para el {date}.', sig: 'Firma del estudiante', date: 'Fecha', ext: 'Extensión' }
};

function esc_(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function pct_(v) { return (typeof v === 'number') ? Math.round(v * 100) + '%' : ''; }

function renderGoalSheets_(m, withPrintButton, fontCssUrl) {
  var NAVY = '#1c2541', BLUE = '#2f4fa2', ORG = '#f28a2e', SAGE = '#6f9a6b', LIME = '#f5ebd7';
  var LV = { 0: 'background:#fde6cf;border:1px solid ' + ORG, 0.5: 'background:#dfe6f6;border:1px solid ' + BLUE, 1: 'background:#dcebd9;border:1px solid ' + SAGE };
  var css = '@page{size:letter;margin:0.35in}' +
    'body{margin:0;font-family:Lexend,Arial,sans-serif;color:' + NAVY + ';-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '.page{width:7.8in;height:10.28in;box-sizing:border-box;padding:0.05in 0.1in;page-break-after:always;overflow:hidden;background:#fff}' +
    '.page:last-child{page-break-after:auto}' +
    '.fr{font-family:Fredoka,Arial,sans-serif}' +
    'table{border-collapse:collapse;width:100%}' +
    '.t td,.t th{font-size:9pt;line-height:1.25;padding:2.5px 4px;border-bottom:1px solid #d9cdb4;text-align:left;vertical-align:middle;font-weight:400}' +
    '.t thead th{background:' + NAVY + ';color:#fff;font-weight:600}' +
    '.c{text-align:center!important}.pct{font-weight:600}' +
    '.mk{font-family:Fredoka,Arial,sans-serif;font-weight:600;color:#fff;background:' + BLUE + ';border-radius:5px;padding:2px 0;text-align:center}' +
    '.rg td{background:#fbf6ea}.rgl{font-family:Fredoka,Arial,sans-serif;font-weight:600;font-size:9pt}' +
    '.pill{border-radius:999px;padding:1px 4px;font-size:8.5pt;white-space:nowrap;text-align:center}' +
    '.ln{border-bottom:1px solid ' + NAVY + ';height:13px;font-weight:600;color:#3f6b3b}' +
    '.leg{font-family:Fredoka,Arial,sans-serif;font-weight:600;font-size:11pt;color:#fff;padding:3px 8px;border-radius:5px;margin:5px 0 3px}' +
    '.bands{border-collapse:separate;border-spacing:5px 0;margin:5px -5px}.band{width:16.6%;text-align:center;padding:5px 0;border:1.5px solid ' + NAVY + ';border-radius:999px;font-family:Fredoka,Arial,sans-serif;font-weight:600;font-size:9.5pt}' +
    '.band.s{background:#fde6cf;border-color:' + ORG + '}' +
    '.small{font-size:8.5pt;color:#555}' +
    '@media screen{body{background:#ddd}.page{margin:12px auto;box-shadow:0 1px 4px rgba(0,0,0,.2)}#bar{position:sticky;top:0;background:' + NAVY + ';padding:8px;text-align:center;z-index:2}}' +
    '@media print{#bar{display:none}}';
  var logo = '<svg width="48" height="48" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="' + NAVY + '"/><path d="M8 46 L26 18 L34 30 L40 22 L56 46 Z" fill="' + LIME + '"/><rect x="16" y="40" width="5" height="6" fill="' + ORG + '"/><rect x="23" y="36" width="5" height="10" fill="' + ORG + '"/><rect x="30" y="32" width="5" height="14" fill="' + ORG + '"/><rect x="37" y="28" width="5" height="18" fill="' + ORG + '"/><path d="M40 22 L40 12 L48 15 L40 18" fill="' + ORG + '"/></svg>';
  var W = [10, 22, 31, 9, 12, 8, 8];

  function row(s, T, k, first) {
    var mk = m.markers[k], st = s.markers[k], lang = s.lang;
    var w = function (i) { return first ? ' style="width:' + W[i] + '%"' : ''; };
    var teks = (mk.ready && mk.ready !== '(none)' ? '<b>' + esc_(String(mk.ready).replace(/,/g, '')) + '</b> ' : '') + esc_(String(mk.supp).replace(/,/g, ''));
    var goal = st.base === 1 ? '<b>★ ' + T.ext + '</b>' : '<div class="ln"></div><div class="small">' + esc_(st.goal) + '</div>';
    var grew = (typeof st.score === 'number' && typeof st.base === 'number' && st.score > st.base);
    var score = pct_(st.score) + (grew ? ' ▲' : '');
    return '<tr><td' + w(0) + '><div class="mk">' + T.dayw + ' ' + esc_(mk.day) + '</div></td><td' + w(1) + '>' + teks + '</td><td' + w(2) + '>' + esc_(lang === 'es' ? mk.es : mk.en) + '</td><td class="c pct"' + w(3) + '>' + pct_(st.base) +
      '</td><td class="c"' + w(4) + '>' + (st.level ? '<div class="pill" style="' + (LV[st.base] || '') + '">' + esc_(st.level) + '</div>' : '') +
      '</td><td class="c"' + w(5) + '>' + goal + '</td><td class="c"' + w(6) + '><div class="ln">' + score + '</div></td></tr>';
  }
  function check(label, info, day, v) {
    return '<tr class="rg"><td class="rgl" colspan="2">' + label + '</td><td>' + info + '</td><td class="c">–</td><td class="c">–</td><td class="c"><div class="ln"></div></td><td class="c"><div class="ln">' + pct_(v) + '</div></td></tr>';
  }
  var pages = m.students.map(function (s) {
    var T = DC_TEXT[s.lang], bands = (s.lang === 'es' ? m.bandsEs : m.bandsEn).slice(2, 8);
    var sub = esc_(m.course) + ' · ' + esc_(m.school) + ' · ' + esc_(m.teacher) + (m.staar ? ' · ' + T.review + ' ' + esc_(m.staar) : '');
    var head = '<tr>' + T.cols.map(function (c, i) { return '<th style="width:' + W[i] + '%">' + c + '</th>'; }).join('') + '</tr>';
    var r1 = '', r2 = '';
    for (var k = 0; k < 5; k++) r1 += row(s, T, k, k === 0);
    for (k = 5; k < 11; k++) r2 += row(s, T, k, k === 5);
    var bandHtml = '<table class="bands"><tr>' + bands.map(function (b) { return '<td class="band' + (b === s.sugg ? ' s' : '') + '">' + esc_(b) + '</td>'; }).join('') + '</tr></table>';
    return '<div class="page">' +
      '<table style="border-bottom:3px solid ' + ORG + ';margin-bottom:6px"><tr><td style="width:56px;padding-bottom:6px">' + logo + '</td>' +
      '<td style="padding-bottom:6px"><div class="fr" style="font-weight:700;font-size:19pt;line-height:1">DILLO CLIMB <span style="color:' + BLUE + '">· ' + T.brand + '</span></div><div class="small">' + sub + '</div></td>' +
      '<td style="width:150px;padding-bottom:6px"><div class="fr" style="background:' + NAVY + ';color:#fff;border-radius:10px;padding:5px 8px;text-align:center"><div style="font-size:8.5pt;color:' + LIME + '">' + T.tosum + '</div><div style="font-size:14pt;font-weight:700">' + pct_(s.pct) + ' · ' + esc_(s.band) + '</div></div></td></tr></table>' +
      '<div><span class="fr" style="font-weight:700;font-size:18pt">' + esc_(s.name) + '</span>&nbsp;&nbsp;&nbsp;<span style="font-size:10pt">' + T.id + ': <b>' + esc_(s.id) + '</b>&nbsp;&nbsp;&nbsp;' + T.period + ': <b>' + esc_(s.period) + '</b></span></div>' +
      '<div class="leg" style="background:' + BLUE + '">' + T.leg1 + ' <span style="font-weight:500">· ' + T.leg1d + '</span></div>' +
      '<table class="t"><thead>' + head + '</thead><tbody>' + r1 + check(T.ridge + ' 1', T.r1, 7, s.ridge1) + '</tbody></table>' +
      '<div class="leg" style="background:#4f6f4c">' + T.leg2 + ' <span style="font-weight:500">· ' + T.leg2d + '</span></div>' +
      '<table class="t"><tbody>' + r2 + check(T.ridge + ' 2', T.r2, 14, s.ridge2) + check('▲ ' + T.summit, T.sinfo, 15, s.summit) + '</tbody></table>' +
      '<div class="small" style="margin:3px 0 6px">' + T.legend + '</div>' +
      '<div style="border:2px solid ' + NAVY + ';border-radius:10px;padding:7px 10px">' +
      '<table><tr><td class="fr" style="font-weight:700;font-size:11.5pt">' + T.goalh + '</td><td style="text-align:right;font-size:8.5pt"><span style="display:inline-block;width:9px;height:9px;border-radius:5px;background:#fde6cf;border:1px solid ' + ORG + '"></span> ' + T.sugg + '</td></tr></table>' +
      bandHtml +
      '<div style="font-size:10pt">' + T.commit.replace('{name}', '<b>' + esc_(s.name) + '</b>').replace('{date}', esc_(m.lastDay || '________')) + '</div>' +
      '<table style="margin-top:16px"><tr><td style="width:62%;border-top:1px solid ' + NAVY + ';font-size:8.5pt;padding-top:2px">' + T.sig + '</td><td style="width:8%"></td><td style="border-top:1px solid ' + NAVY + ';font-size:8.5pt;padding-top:2px">' + T.date + '</td></tr></table>' +
      '</div></div>';
  });
  var bar = withPrintButton ? '<div id="bar"><button onclick="window.print()" style="font:600 15px Arial;padding:8px 20px;border-radius:8px;border:0;background:' + ORG + ';color:#1c2541;cursor:pointer">Print class set (' + m.students.length + ' pages)</button></div>' : '';
  var fontHref = fontCssUrl || 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Lexend:wght@400;500;600&display=swap';
  return '<!DOCTYPE html><html><head><meta charset="utf-8"><link href="' + fontHref + '" rel="stylesheet"><style>' + css + '</style></head><body>' + bar + pages.join('') + '</body></html>';
}

