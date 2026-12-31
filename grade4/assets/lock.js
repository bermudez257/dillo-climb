/* Dillo Climb · purchase-code lock. items.js holds only encrypted text. The code (typed once, or carried after # in the
   teacher's link, a part browsers never send to the web server) turns it back into questions, then the page starts.
   data-then on this script tag names the file to start next (default app.js; empty = the locked part starts itself). */
(function () {
  var L = window.DC_LOCK, app = document.getElementById('app'), enc = new TextEncoder(), KEY = 'dc-code', msgKey = '', then = document.currentScript.getAttribute('data-then');
  if (then === null) then = 'app.js';
  if (!(window.crypto && crypto.subtle)) { if (location.protocol === 'http:') { location.protocol = 'https:'; return; } }
  var lang = new URLSearchParams(location.search).get('lang') === 'es' ? 'es' : 'en', bEn = document.getElementById('lang-en'), bEs = document.getElementById('lang-es');
  if (!bEn) try { if (!/[?&]lang=/.test(location.search) && localStorage.getItem('dillo-lang') === 'es') lang = 'es'; } catch (e) {}
  var T = {
    en: { h: 'Enter your Dillo Climb code', st: 'Students: open the link or QR code your teacher gave you.', te: 'Teachers: your code is in the files you bought (Access Links page or How to Use page).', l: 'Code', b: 'Open', bad: "That code doesn't open this page. Check it and try again.", w: 'Opening…', net: 'This page did not finish loading. Check your internet and reload.' },
    es: { h: 'Escribe tu código de Dillo Climb', st: 'Estudiantes: abran el enlace o el código QR que les dio su maestro o maestra.', te: 'Maestros: el código está en los archivos de su compra (página Access Links o How to Use).', l: 'Código', b: 'Abrir', bad: 'Ese código no abre esta página. Revísalo e inténtalo de nuevo.', w: 'Abriendo…', net: 'La página no terminó de cargar. Revisa tu internet y vuelve a cargarla.' }
  };
  function norm(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function bytes(b) { return Uint8Array.from(atob(b), function (c) { return c.charCodeAt(0); }); }
  function dec(key, box) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(box.iv) }, key, bytes(box.ct)); }
  async function unlock(code) {
    var base = await crypto.subtle.importKey('raw', enc.encode(norm(code)), 'PBKDF2', false, ['deriveKey']);
    var k = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(L.salt), iterations: L.iter }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    for (var i = 0; i < L.keys.length; i++) {
      var raw; try { raw = await dec(k, L.keys[i]); } catch (e) { continue; }
      var ck = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
      return { src: new TextDecoder().decode(await dec(ck, L.data)), practice: !!L.keys[i].p };
    }
    return null;
  }
  function setLang(l) { lang = l; document.documentElement.lang = l; if (bEn) { bEn.setAttribute('aria-pressed', l === 'en'); bEs.setAttribute('aria-pressed', l === 'es'); } if (document.getElementById('dccode')) form(); }
  if (bEn) { bEn.onclick = function () { setLang('en'); }; bEs.onclick = function () { setLang('es'); }; }
  function form() {
    var t = T[lang], old = document.getElementById('dccode'), v = old ? old.value : '';
    app.innerHTML = '<section class="card" style="max-width:820px;margin:24px auto;background:#fff;border-radius:16px;padding:24px;box-shadow:0 1px 3px rgba(28,37,65,.15)"><h1></h1><p></p><p></p><label for="dccode"></label><div class="row"><input id="dccode" class="idin" autocomplete="off" autocapitalize="characters" spellcheck="false" style="width:100%;max-width:340px;font-size:20px;margin-top:6px;padding:8px 12px;border:2px solid #1c2541;border-radius:10px;letter-spacing:2px"><button type="button" class="btn pri"></button></div><p role="status" class="err" style="color:#a1300b;font-weight:600"></p>' + (bEn ? '' : '<p><button type="button" class="btn sm" id="dclang"></button></p>') + '</section>';
    var ps = app.querySelectorAll('p'), b = app.querySelector('button'), i = app.querySelector('input');
    app.querySelector('h1').textContent = t.h; ps[0].textContent = t.st; ps[1].textContent = t.te; app.querySelector('label').textContent = t.l; b.textContent = t.b; i.value = v;
    ps[2].textContent = msgKey ? t[msgKey] : '';
    var lb = document.getElementById('dclang'); if (lb) { lb.textContent = lang === 'es' ? 'English' : 'Español'; lb.onclick = function () { setLang(lang === 'es' ? 'en' : 'es'); }; }
    b.onclick = function () { ps[2].textContent = t.w; attempt([i.value], true); };
    i.onkeydown = function (e) { if (e.key === 'Enter') b.click(); }; i.focus();
  }
  async function attempt(list, shown) {
    var hit = null, used = '';
    if (!L) { msgKey = 'net'; form(); return; }
    for (var i = 0; i < list.length && !hit; i++) if (norm(list[i])) { used = norm(list[i]); hit = await unlock(used); }
    if (!hit) { msgKey = shown || (used && fromLink) ? 'bad' : ''; form(); return; }
    try { sessionStorage.setItem(KEY, used); } catch (e) {}
    if (hit.practice) { var q = new URLSearchParams(location.search); if (q.has('s')) { q.delete('s'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } } // free sampler: never sends to a Sheet
    if (lang === 'es') { var u = new URLSearchParams(location.search); if (u.get('lang') !== 'es') { u.set('lang', 'es'); history.replaceState(null, '', location.pathname + '?' + u + location.hash); } }
    app.innerHTML = ''; if (bEn) bEn.onclick = bEs.onclick = null;
    var s = document.createElement('script'); s.textContent = hit.src; document.body.appendChild(s);
    if (then) { var a = document.createElement('script'); a.src = then; document.body.appendChild(a); }
  }
  var link = new URLSearchParams(location.hash.slice(1)).get('k') || '', saved = '', fromLink = !!norm(link);
  try { saved = sessionStorage.getItem(KEY) || ''; } catch (e) {}
  attempt([link, saved], false);
})();
