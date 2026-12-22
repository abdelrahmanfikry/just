/* folio-plus.js — محرّك البورتفوليو: شبكة الأعمال والفلتر، صفحة لكل مشروع (#/work/id)، عارض صور بالكيبورد،
   وتواصل من غير سيرفر (واتساب/إيميل/نسخ). المحتوى كله في content.js، والشكل في style.css. */
(function () {
  'use strict';
  if (!window.Kit || !window.SITE || window.FolioPlus) return;
  var S = window.SITE, W = S.projects || [], G = Kit.get, esc = Kit.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var C = window.SITE_CONTACT || {}, EMAIL = String(C.email || '').trim(), WA = String(C.whatsapp || '').replace(/[^\d]/g, '');
  var by = function (id) { return W.filter(function (p) { return p.id === id; })[0]; };
  var arrow = function (d) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var LEFT = 'M20 12H4m6-6-6 6 6 6', RIGHT = 'M4 12h16m-6-6 6 6-6 6', X = 'M5 5l14 14M19 5L5 19';

  /* ---------- صورة المشروع: الصورة الحقيقية، ولو مفيش أو ماحمّلتش ← اللوحة المرسومة ---------- */
  function pic(p, i, eager) {
    var u = (p.images || [])[i], alt = p.title + (i ? ', image ' + (i + 1) : ''), art = S.plate(p, i);
    if (!u) return '<span class="pic">' + art + '</span>';
    return '<span class="pic">' + art + '<img src="' + esc(u) + '" alt="' + esc(alt) + '" decoding="async"' + (eager ? '' : ' loading="lazy"') + '></span>';
  }
  document.addEventListener('error', function (e) { if (e.target.matches && e.target.matches('.pic img')) e.target.remove(); }, true);
  function count(p) { return Math.max(1, (p.images || []).length); }

  /* ---------- الشبكة والفلتر ---------- */
  var grid = $('#grid'), filters = $('#filters'), cat = 'all';
  function card(p, i) { return '<a class="work w' + (i % 6) + '" href="#/work/' + p.id + '">' + pic(p, 0, i < 2) + '<span class="cap"><b>' + esc(p.title) + '</b><i>' + esc(p.type) + '</i>' + (p.sample ? '<em>' + esc(S.sampleLabel) + '</em>' : '') + '</span></a>'; }
  function draw() {
    var l = W.filter(function (p) { return cat === 'all' || p.cat === cat; });
    grid.innerHTML = l.length ? l.map(card).join('') : '<p class="empty">Nothing here yet.</p>'; grid.dataset.n = l.length;
    $$('button', filters).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === cat); });
    $('#gridNote').textContent = l.length + (l.length === 1 ? ' project' : ' projects');
  }
  filters.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { cat = b.dataset.f; draw(); } });

  /* ---------- صفحة المشروع ---------- */
  var home = $('#homeView'), view = $('#projectView'), backY = -1, baseTitle = document.title;
  function route() {
    var m = /^#\/work\/([\w-]+)$/.exec(location.hash), p = m && by(m[1]);
    closeBox();
    if (!p) {
      if (!view.hidden) {
        view.hidden = true; home.hidden = false; document.title = baseTitle; var t = location.hash.length > 1 && !m && document.getElementById(location.hash.slice(1));
        if (t && (t.id !== 'portfolio' || backY < 0)) t.scrollIntoView(); else window.scrollTo({ top: backY, behavior: 'instant' });
        var a = view.dataset.id && $('.work[href="#/work/' + view.dataset.id + '"]'); if (a && (!t || t.id === 'portfolio')) a.focus({ preventScroll: true });
      }
      return;
    }
    if (view.hidden && booted) backY = window.scrollY;
    var i = W.indexOf(p), prev = W[(i - 1 + W.length) % W.length], next = W[(i + 1) % W.length], shots = '';
    for (var k = 0; k < count(p); k++) shots += '<button type="button" class="shot" data-i="' + k + '" aria-label="Enlarge image ' + (k + 1) + ' of ' + count(p) + '">' + pic(p, k, k < 1) + '</button>';
    var part = function (h, t) { return t ? '<section><h2>' + h + '</h2><p>' + esc(t) + '</p></section>' : ''; };
    view.innerHTML = '<p class="back"><a href="#portfolio">' + arrow(LEFT) + 'All work</a></p><header><h1 tabindex="-1">' + esc(p.title) + '</h1><p class="type">' + esc(p.type) + '</p>' + (p.sample ? '<p class="sample">' + esc(S.sampleNote) + '</p>' : '') + '</header>' +
      '<div class="shots n' + count(p) + '">' + shots + '</div><div class="story">' + part('Overview', p.description) + part('Process', p.process) + part('Results', p.results) + '</div>' +
      '<nav class="pn" aria-label="More projects"><a href="#/work/' + prev.id + '">' + arrow(LEFT) + '<span>Previous<b>' + esc(prev.title) + '</b></span></a><a href="#/work/' + next.id + '"><span>Next<b>' + esc(next.title) + '</b></span>' + arrow(RIGHT) + '</a></nav>';
    view.dataset.id = p.id; home.hidden = true; view.hidden = false; document.title = p.title + ' | ' + S.name;
    window.scrollTo({ top: 0, behavior: 'instant' }); $('h1', view).focus({ preventScroll: true });
  }
  view.addEventListener('click', function (e) { var b = e.target.closest('.shot'); if (b) openBox(by(view.dataset.id), +b.dataset.i); });
  window.addEventListener('hashchange', route);

  /* ---------- عارض الصور ---------- */
  var box = null, booted = false, bp = null, bi = 0;
  function paintBox() { $('.lb-pic', box).innerHTML = pic(bp, bi, true).replace('xMidYMid slice', 'xMidYMid meet'); $('.lb-n', box).textContent = bp.title + ', ' + (bi + 1) + ' of ' + count(bp); }
  function step(d) { bi = (bi + d + count(bp)) % count(bp); paintBox(); }
  function closeBox() { if (box) box.close(); }
  function openBox(p, i) {
    bp = p; bi = i; var d = box = document.createElement('dialog'); d.className = 'lb'; d.setAttribute('aria-label', p.title);
    d.innerHTML = '<div class="lb-pic"></div><div class="lb-bar"><p class="lb-n" aria-live="polite"></p>' + (count(p) > 1 ? '<button type="button" data-d="-1" aria-label="Previous image">' + arrow(LEFT) + '</button><button type="button" data-d="1" aria-label="Next image">' + arrow(RIGHT) + '</button>' : '') + '<button type="button" data-x aria-label="Close">' + arrow(X) + '</button></div>';
    document.body.appendChild(d); paintBox(); d.showModal(); $('[data-x]', d).focus();
    d.addEventListener('close', function () { d.remove(); box = null; var s = $$('.shot', view)[bi]; if (s) s.focus({ preventScroll: true }); });
    d.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (b) step(+b.dataset.d); else if (e.target.closest('[data-x]') || e.target === d || e.target.classList.contains('lb-pic')) d.close(); });
    d.addEventListener('keydown', function (e) { var k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); step(k); } else if (e.key === 'Home') { bi = 0; paintBox(); } else if (e.key === 'End') { bi = count(bp) - 1; paintBox(); } });
    var x0 = null; d.addEventListener('pointerdown', function (e) { x0 = e.target.closest('button') ? null : e.clientX; }); d.addEventListener('pointerup', function (e) { if (x0 !== null && Math.abs(e.clientX - x0) > 45) step(e.clientX < x0 ? 1 : -1); x0 = null; });
  }

  /* ---------- آراء العملاء: القسم يظهر بس لو فيه آراء في content.js ---------- */
  var q = S.testimonials || [], qs = $('#testimonials');
  if (qs) { qs.hidden = !q.length; $('#quotes').innerHTML = q.map(function (t) { return '<figure><blockquote>' + esc(t.text) + '</blockquote><figcaption><b>' + esc(t.name) + '</b> ' + esc(t.role) + (t.sample ? '<em>' + esc(S.quoteLabel || S.sampleLabel) + '</em>' : '') + '</figcaption></figure>'; }).join(''); }
  $$('[data-needs-quotes]').forEach(function (e) { e.hidden = !q.length; });

  /* ---------- التواصل: مفيش سيرفر، الرسالة بتتفتح جاهزة في واتساب أو الإيميل ---------- */
  var form = $('#contactForm'), direct = $('#direct'), links = '';
  if (EMAIL) links += '<li><a href="mailto:' + esc(EMAIL) + '">' + esc(EMAIL) + '</a></li>';
  if (WA) links += '<li><a href="https://wa.me/' + WA + '" target="_blank" rel="noopener">WhatsApp +' + WA + '</a></li>';
  Object.keys(C.links || {}).forEach(function (k) { if (/^https:\/\//.test(C.links[k])) links += '<li><a href="' + esc(C.links[k]) + '" target="_blank" rel="noopener">' + esc(k) + '</a></li>'; });
  direct.innerHTML = links; direct.hidden = !links;
  form.hidden = !(EMAIL || WA); $('#noContact').hidden = !form.hidden;
  $$('button[name=via]', form).forEach(function (b) { b.hidden = b.value === 'whatsapp' ? !WA : b.value === 'email' ? !EMAIL : false; });
  function compose() {
    var fd = new FormData(form), L = [];
    $$('[name]', form).forEach(function (el) { if (el.tagName === 'BUTTON') return; var v = String(fd.get(el.name) || '').trim(); if (!v) return; if (el.tagName === 'SELECT') v = el.selectedOptions[0].textContent.trim(); L.push(el.name === 'message' ? '\n' + v : el.name.charAt(0).toUpperCase() + el.name.slice(1) + ': ' + v); });
    return { subject: String(fd.get('subject') || '').trim() || 'New message from ' + String(fd.get('name') || '').trim(), text: L.join('\n') };
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var m = compose(), via = e.submitter && e.submitter.value || (WA ? 'whatsapp' : 'email'), note = $('#formNote');
    if (via === 'whatsapp') { window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(m.text), '_blank', 'noopener'); note.textContent = 'WhatsApp is opening with your message. Press send there to deliver it.'; }
    else if (via === 'email') { location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(m.text.replace(/\n/g, '\r\n')); note.textContent = 'Your email app is opening with the message. Press send there to deliver it.'; }
    else if (navigator.clipboard) navigator.clipboard.writeText(m.text).then(function () { note.textContent = 'Message copied. It has not been sent.'; }, function () { note.textContent = 'Couldn’t copy. Select your text and copy it by hand.'; });
  });

  /* ---------- الإعدادات ---------- */
  if (G('theme') === undefined && G('bright') === true) Kit.set('theme', 'light'); // المفتاح القديم «وضع فاتح»
  Kit.define({ title: 'Display settings', look: { theme: { default: 'auto', metaDark: S.metaDark }, scale: { mode: 'rem' }, motion: true }, install: true });
  Kit.attach('#setBtn');
  if ('IntersectionObserver' in window) { var nl = $$('.site-nav a[href^="#"]'); var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) nl.forEach(function (a) { if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }); }, { rootMargin: '-45% 0px -50% 0px' }); $$('#homeView > section[id]').forEach(function (s) { io.observe(s); }); }
  draw(); route(); booted = true; Kit.pwa('sw.js');
  window.FolioPlus = { contact: { email: EMAIL, whatsapp: WA }, compose: compose };
})();
