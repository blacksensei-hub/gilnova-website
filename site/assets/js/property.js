/* Gilnova Properties · property page: renders one listing from data.js by its reference (?ref=GL-102). */
window.GL_PAGE_INIT = function (GL) {
  'use strict';
  var rootEl = GL.$('#prop-root');
  if (!rootEl) return;
  var esc = GL.esc, icon = GL.icon;
  var ref = new URLSearchParams(location.search).get('ref');
  var l = GL.byRef(ref);
  var phone = GL.primaryPhone();

  if (!l) {
    document.title = 'Listing not found | Gilnova Properties';
    rootEl.innerHTML =
      '<section class="wrap prop-top"><div class="notfound">' +
        '<p class="kicker">Listing ' + esc(ref || '') + '</p>' +
        '<h1 class="h2">We couldn’t find that listing.</h1>' +
        '<p class="lede">It may have been let or sold. Have a look at what’s available now, or tell us what you need and we’ll look for you.</p>' +
        '<div class="band-actions"><a class="btn btn-primary" href="listings.html">See all properties</a><a class="btn" href="contact.html#brief">Send your brief</a></div>' +
      '</div></section>';
    return;
  }

  var isRent = l.purpose === 'rent';
  var photos = l.photos || [];
  document.title = l.title + ', ' + l.area + ' | Gilnova Properties';
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', l.title + ' in ' + l.area + ', ' + (isRent ? 'for rent at ' + GL.money(l.price) + ' a month' : 'for sale at ' + GL.money(l.price)) + '. Ask Gilnova Properties about ' + l.ref + '.');

  function featIcon(f) {
    f = f.toLowerCase();
    if (/security|gated|walled/.test(f)) return 'shield';
    if (/generator|power|backup/.test(f)) return 'bolt';
    if (/pool|borehole|water/.test(f)) return 'water';
    if (/parking|garage/.test(f)) return 'garage';
    if (/furnish/.test(f)) return 'armchair';
    if (/site plan|indenture|title/.test(f)) return 'doc';
    if (/lift|reception/.test(f)) return 'buildings';
    if (/internet|wi-fi|fibre/.test(f)) return 'globe';
    if (/kitchen|closet|balcony|garden|quarters|gym|air/.test(f)) return 'home';
    return 'check';
  }

  var facts = [['Type', GL.typeLabel(l.type)]];
  if (l.beds != null) facts.push(['Bedrooms', l.beds === 0 ? 'Studio' : String(l.beds)]);
  if (l.baths != null) facts.push(['Bathrooms', String(l.baths)]);
  if (l.size) facts.push(['Floor area', l.size + ' m²']);
  if (l.plot) facts.push(['Plot', l.plot]);
  if (l.parking) facts.push(['Parking', l.parking + (l.parking === 1 ? ' space' : ' spaces')]);
  if (l.furnishing) facts.push(['Furnishing', l.furnishing]);
  if (isRent && l.advanceMonths) facts.push(['Rent advance', l.advanceMonths + ' months']);
  if (l.status) facts.push(['Status', l.status]);

  var checks = isRent ? [
    ['View it properly.', 'In person or on a video call, including the water supply and the meter.'],
    ['Meet the landlord.', 'Or see their written appointment of whoever is letting it.'],
    ['Read the tenancy agreement.', 'Before you pay the advance, not after.'],
    ['Get a receipt for every payment.', 'Rent, advance and any deposit, each one in writing.']
  ] : [
    ['Visit and walk the boundary.', 'Find the corner pillars and check they match the site plan.'],
    ['Ask for the papers.', 'The site plan, plus the indenture or the land title certificate.'],
    ['Search at the Lands Commission.', 'Your lawyer confirms who owns it before any deposit.'],
    ['Pay against a signed agreement.', 'Price, payment stages and handover, all in writing.']
  ];

  var shown = photos.slice(0, 5);
  var price = isRent
    ? GL.money(l.price) + ' <small>/ month</small>'
    : GL.money(l.price);
  var sub = isRent && l.advanceMonths ? 'Advance: ' + l.advanceMonths + ' months' : esc(l.status || '');
  var askText = 'Hello Gilnova Properties, is ' + l.ref + ' (' + l.title + ', ' + l.area + ') still available? I’d like to know more.';

  rootEl.innerHTML =
    '<div class="wrap prop-top">' +
      '<nav class="crumbs" aria-label="Breadcrumb">' +
        '<a href="listings.html">' + icon('chev-l') + 'All properties</a><span aria-hidden="true">/</span>' +
        '<a href="listings.html?purpose=' + l.purpose + '">' + (isRent ? 'For rent' : 'For sale') + '</a><span aria-hidden="true">/</span>' +
        '<span>' + esc(l.area) + '</span>' +
      '</nav>' +
      '<div class="prop-head">' +
        '<div>' +
          '<h1 data-split>' + esc(l.title) + '</h1>' +
          '<div class="prop-meta">' +
            '<span>' + icon('pin') + esc(l.area) + ', ' + esc(l.city) + '</span>' +
            '<span class="mono">' + esc(l.ref) + '</span>' +
            '<span class="tag ' + (isRent ? 'tag-rent' : '') + '">' + (isRent ? 'For rent' : 'For sale') + '</span>' +
            (GL.data.sampleMode ? '<span class="tag tag-sample">Sample</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="prop-price" data-reveal><p class="amt">' + price + '</p><p class="adv">' + sub + '</p></div>' +
      '</div>' +
      '<div class="gallery" data-count="' + shown.length + '" data-image-reveal>' +
        shown.map(function (p, i) {
          return '<button type="button" data-open="' + i + '" aria-label="Open photo ' + (i + 1) + ' of ' + photos.length + ': ' + esc(p.alt) + '">' +
            '<img src="' + GL.photoUrl(p, i === 0 ? 1600 : 800) + '" srcset="' + GL.photoSrcset(p, i === 0 ? [800, 1200, 1600, 2000] : [480, 800, 1100]) + '" sizes="' + (i === 0 ? '(max-width: 760px) 92vw, 62vw' : '(max-width: 760px) 46vw, 24vw') + '" alt="" ' + (i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">' +
          '</button>';
        }).join('') +
        '<span class="gallery-count" aria-hidden="true">' + icon('gallery', 'i-sm') + photos.length + ' photos</span>' +
      '</div>' +
    '</div>' +
    '<div class="wrap prop-body">' +
      '<div class="prop-main">' +
        '<section class="prop-block" aria-labelledby="facts-h" data-reveal>' +
          '<h2 id="facts-h">The details</h2>' +
          '<dl class="facts">' + facts.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
        '</section>' +
        '<section class="prop-block" aria-labelledby="about-h" data-reveal>' +
          '<h2 id="about-h">About this place</h2>' +
          '<p>' + esc(l.description) + '</p>' +
        '</section>' +
        (l.features && l.features.length ?
        '<section class="prop-block" aria-labelledby="feat-h" data-reveal>' +
          '<h2 id="feat-h">What’s included</h2>' +
          '<ul class="features">' + l.features.map(function (f) { return '<li>' + icon(featIcon(f)) + esc(f) + '</li>'; }).join('') + '</ul>' +
        '</section>' : '') +
        '<section class="prop-block" aria-labelledby="checks-h" data-reveal>' +
          '<h2 id="checks-h">Before you pay for this one</h2>' +
          '<ul class="mini-checks">' + checks.map(function (c) { return '<li>' + icon('check') + '<span><b>' + esc(c[0]) + '</b> ' + esc(c[1]) + '</span></li>'; }).join('') + '</ul>' +
        '</section>' +
      '</div>' +
      '<aside class="enquire" aria-labelledby="enq-h" data-reveal>' +
        '<p class="ref">' + esc(l.ref) + ' · ' + esc(l.area) + '</p>' +
        '<h2 id="enq-h">Interested in this one?</h2>' +
        '<p>Ask if it’s still available, or book a viewing in person or on video.</p>' +
        '<a class="btn btn-primary btn-block btn-lg" data-wa="' + esc(askText) + '" href="' + GL.waLink(askText) + '">' + icon('wa') + 'Ask on WhatsApp</a>' +
        '<a class="btn btn-block" href="tel:' + esc(phone.tel) + '">' + icon('phone') + 'Call ' + esc(phone.label) + '</a>' +
        '<button class="btn btn-block" type="button" id="share-btn">' + icon('share') + '<span>Share this listing</span></button>' +
        '<hr>' +
        '<form data-brief data-intent="' + (isRent ? 'rent' : 'buy') + '" novalidate>' +
          '<input type="hidden" name="ref" value="' + esc(l.ref) + '">' +
          '<input type="hidden" name="listing" value="' + esc(l.title + ', ' + l.area) + '">' +
          '<div class="fgrid">' +
            '<div class="f"><label for="v-name">Your name</label><input id="v-name" name="name" type="text" autocomplete="name" required aria-describedby="v-name-err"><p class="f-error" id="v-name-err">Add your name so we know who to ask for.</p></div>' +
            '<div class="f"><label for="v-phone">Phone or WhatsApp</label><input id="v-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="024 000 0000" required aria-describedby="v-phone-err"><p class="f-error" id="v-phone-err">Add a number we can reach you on.</p></div>' +
            '<div class="f"><label for="v-day">Preferred day <span class="hint">(optional)</span></label><input id="v-day" name="day" type="date" min="' + new Date().toISOString().slice(0, 10) + '"></div>' +
          '</div>' +
          '<div class="form-foot">' +
            '<button class="btn btn-primary btn-block" type="submit">' + icon('calendar') + 'Book a viewing</button>' +
            '<p class="form-note">' + icon('shield') + 'Opens WhatsApp with your request ready. Nothing is sent until you press send.</p>' +
            '<div class="form-success" role="status"><b>WhatsApp should be open with your request.</b><span>If it didn’t open, call us on <a href="tel:' + esc(phone.tel) + '">' + esc(phone.label) + '</a>.</span></div>' +
          '</div>' +
        '</form>' +
      '</aside>' +
    '</div>' +
    similarHTML() +
    '<div class="actionbar" id="actionbar">' +
      '<a class="btn btn-primary" data-wa="' + esc(askText) + '" href="' + GL.waLink(askText) + '">' + icon('wa') + 'WhatsApp</a>' +
      '<a class="btn" href="tel:' + esc(phone.tel) + '">' + icon('phone') + 'Call</a>' +
    '</div>';

  function similarHTML() {
    var pool = (GL.data.listings || []).filter(function (o) { return o.ref !== l.ref && o.purpose === l.purpose; });
    pool.sort(function (a, b) {
      var ta = a.type === l.type ? 0 : 1, tb = b.type === l.type ? 0 : 1;
      if (ta !== tb) return ta - tb;
      return Math.abs(a.price - l.price) - Math.abs(b.price - l.price);
    });
    var list = pool.slice(0, 3);
    if (!list.length) return '';
    return '<section class="similar" aria-labelledby="sim-h"><div class="wrap">' +
      '<div class="section-head"><div class="stack"><p class="kicker">More like this</p><h2 class="h2" id="sim-h" data-split>Similar places</h2></div>' +
      '<a class="text-link" href="listings.html?purpose=' + l.purpose + '">See all ' + (isRent ? 'rentals' : 'homes for sale') + icon('arrow') + '</a></div>' +
      '<div class="grid-cards" data-reveal-group>' + list.map(function (o) { return GL.cardHTML(o, { reveal: true }); }).join('') + '</div>' +
      '</div></section>';
  }

  /* share */
  var shareBtn = GL.$('#share-btn');
  if (shareBtn) shareBtn.addEventListener('click', function () {
    var data = { title: l.title + ' | Gilnova Properties', text: l.ref + ': ' + l.title + ', ' + l.area, url: location.href };
    var label = shareBtn.querySelector('span');
    if (navigator.share) { navigator.share(data).catch(function () { }); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () {
      label.textContent = 'Link copied';
      setTimeout(function () { label.textContent = 'Share this listing'; }, 2200);
    });
  });

  /* lightbox with swipe, rubber-banding at the ends and velocity projection */
  var lb = GL.$('#lightbox'), track = GL.$('#lb-track'), stage = GL.$('#lb-stage');
  var countEl = GL.$('#lb-count'), cap = GL.$('#lb-cap');
  var btnClose = GL.$('#lb-close'), btnPrev = GL.$('#lb-prev'), btnNext = GL.$('#lb-next');
  if (!lb || !track) return;
  track.innerHTML = photos.map(function (p) {
    return '<div class="lb-slide"><img src="' + GL.photoUrl(p, 1800) + '" srcset="' + GL.photoSrcset(p, [900, 1400, 1800, 2400]) + '" sizes="92vw" alt="' + esc(p.alt) + '" loading="lazy" decoding="async" draggable="false"></div>';
  }).join('');
  var n = photos.length, index = 0, opener = null, isOpen = false;
  var RM = GL.reducedMotion;
  function width() { return stage.clientWidth || window.innerWidth; }
  function setX(px, animate) {
    track.style.transition = animate && !RM.matches ? 'transform .6s var(--ease-spring)' : 'none';
    track.style.transform = 'translate3d(' + px + 'px,0,0)';
  }
  function go(i, animate) {
    index = Math.max(0, Math.min(n - 1, i));
    setX(-index * width(), animate);
    countEl.textContent = (index + 1) + ' / ' + n;
    cap.textContent = photos[index].alt;
    btnPrev.disabled = index === 0; btnNext.disabled = index === n - 1;
  }
  function open(i, from) {
    opener = from || document.activeElement;
    isOpen = true;
    lb.classList.add('is-open'); lb.removeAttribute('inert'); lb.setAttribute('aria-hidden', 'false');
    GL.lockScroll(true);
    go(i, false);
    setTimeout(function () { btnClose.focus(); }, 40);
  }
  function close() {
    isOpen = false;
    lb.classList.remove('is-open'); lb.setAttribute('inert', ''); lb.setAttribute('aria-hidden', 'true');
    GL.lockScroll(false);
    if (opener && opener.focus) opener.focus();
  }
  GL.$$('[data-open]', rootEl).forEach(function (b) {
    b.addEventListener('click', function () { open(+b.getAttribute('data-open'), b); });
  });
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', function () { go(index - 1, true); });
  btnNext.addEventListener('click', function () { go(index + 1, true); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') go(index + 1, true);
    else if (e.key === 'ArrowLeft') go(index - 1, true);
    else if (e.key === 'Tab') GL.trapFocus(lb, e);
  });
  window.addEventListener('resize', function () { if (isOpen) go(index, false); });

  var drag = null;
  stage.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || e.target.closest('button')) return;
    drag = { x0: e.clientX, base: -index * width(), dx: 0, samples: [[e.clientX, e.timeStamp]] };
    try { stage.setPointerCapture(e.pointerId); } catch (_) { }
    track.style.transition = 'none';
  });
  stage.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x0;
    if ((index === 0 && dx > 0) || (index === n - 1 && dx < 0)) dx = dx * 0.32;   // rubber band at the ends
    drag.dx = dx;
    drag.samples.push([e.clientX, e.timeStamp]);
    if (drag.samples.length > 5) drag.samples.shift();
    setX(drag.base + dx, false);
  });
  function endDrag() {
    if (!drag) return;
    var s = drag.samples, v = 0;
    if (s.length > 1) { var a = s[0], b = s[s.length - 1]; v = (b[0] - a[0]) / Math.max(1, b[1] - a[1]); }  // px per ms
    var projected = drag.dx + v * 220;          // where the flick would carry it
    var w = width();
    var flickNext = v < -0.45 && drag.dx < -24, flickPrev = v > 0.45 && drag.dx > 24;   // a quick flick counts even if short
    var dist = Math.min(w * 0.25, 220);         // a deliberate drag of a quarter of the screen (at most 220px) also counts
    if (projected < -dist || flickNext) go(index + 1, true);
    else if (projected > dist || flickPrev) go(index - 1, true);
    else go(index, true);
    drag = null;
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
};
