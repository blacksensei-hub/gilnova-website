/* Gilnova Properties · site.js
   Shared behaviour for every page: header, menu, motion (GSAP + ScrollTrigger + Lenis),
   search, the WhatsApp brief form, the services index and spotlight,
   and the listing card renderer used by the home, listings and property pages. */
(function () {
  'use strict';

  var G = window.GILNOVA || { listings: [], business: {} };
  var doc = document;
  var root = doc.documentElement;
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  var FINE = window.matchMedia('(pointer: fine)');
  var hasGSAP = !!(window.gsap && window.ScrollTrigger);
  var lenis = null;

  /* ---------------------------------------------------------------- utils */
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function icon(name, cls) { return '<svg class="i ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function img(id, w, q) { return 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=' + w + '&q=' + (q || 70); }
  function photoUrl(p, w) { return p.src ? p.src : img(p.id, w); }
  function photoSrcset(p, widths) {
    if (p.src) return '';
    return widths.map(function (w) { return img(p.id, w) + ' ' + w + 'w'; }).join(', ');
  }
  function money(n) { return 'GH₵ ' + Number(n).toLocaleString('en-GB'); }
  function shortMoney(n) {
    if (n >= 1000000) return 'GH₵ ' + (n / 1000000).toLocaleString('en-GB', { maximumFractionDigits: 2 }) + 'm';
    return money(n);
  }
  function typeLabel(t) {
    return { house: 'House', apartment: 'Apartment', townhouse: 'Townhouse', land: 'Land', office: 'Office or shop' }[t] || t;
  }
  function bedsLabel(l) {
    if (l.beds == null) return '';
    if (l.beds === 0) return 'Studio';
    return l.beds + (l.beds === 1 ? ' bed' : ' beds');
  }
  function bathsLabel(l) { return l.baths == null ? '' : l.baths + (l.baths === 1 ? ' bath' : ' baths'); }
  function waLink(text) { return 'https://wa.me/' + (G.business.whatsapp || '') + '?text=' + encodeURIComponent(text); }
  function primaryPhone() { return (G.business.phones && G.business.phones[0]) || { label: '', tel: '' }; }
  function byRef(ref) { return (G.listings || []).filter(function (l) { return l.ref.toLowerCase() === String(ref || '').toLowerCase(); })[0]; }

  /* ---------------------------------------------------------- listing card */
  function cardHTML(l, opts) {
    opts = opts || {};
    var p = l.photos[0];
    var sizes = '(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 30vw';
    var facts = [];
    if (l.beds != null) facts.push('<li>' + icon('bed') + esc(bedsLabel(l)) + '</li>');
    if (l.baths != null) facts.push('<li>' + icon('bath') + esc(bathsLabel(l)) + '</li>');
    if (l.size) facts.push('<li>' + icon('ruler') + esc(l.size) + ' m²</li>');
    else if (l.plot) facts.push('<li>' + icon('ruler') + esc(l.plot) + '</li>');
    var price = l.period
      ? money(l.price) + ' <small>/ ' + esc(l.period) + '</small>'
      : money(l.price);
    var advance = l.purpose === 'rent' && l.advanceMonths
      ? '<p class="card-advance">Advance: ' + l.advanceMonths + ' months</p>'
      : '<p class="card-advance">' + esc(l.status || '') + '</p>';
    return '' +
      '<article class="card"' + (opts.reveal ? ' data-reveal' : '') + '>' +
        '<a class="card-link" href="property.html?ref=' + encodeURIComponent(l.ref) + '"><span class="sr-only">' + esc(l.title) + ', ' + esc(l.area) + ', ' + (l.purpose === 'rent' ? 'for rent' : 'for sale') + '</span></a>' +
        '<figure class="card-media">' +
          '<img src="' + photoUrl(p, 800) + '" srcset="' + photoSrcset(p, [480, 640, 800, 1100]) + '" sizes="' + sizes + '" alt="' + esc(p.alt) + '" loading="' + (opts.eager ? 'eager' : 'lazy') + '" decoding="async" width="800" height="600">' +
          '<div class="card-tags">' +
            '<span class="tag ' + (l.purpose === 'rent' ? 'tag-rent' : '') + '">' + (l.purpose === 'rent' ? 'For rent' : 'For sale') + '</span>' +
            (G.sampleMode ? '<span class="tag tag-sample">Sample</span>' : '') +
          '</div>' +
        '</figure>' +
        '<div class="card-body">' +
          '<p class="card-ref">' + esc(l.ref) + ' · ' + esc(l.area) + '</p>' +
          '<h3 class="card-title">' + esc(l.title) + '</h3>' +
          '<p class="card-price">' + price + '</p>' +
          advance +
          (facts.length ? '<ul class="card-facts">' + facts.join('') + '</ul>' : '') +
        '</div>' +
      '</article>';
  }

  /* ----------------------------------------------------------- header/nav
     The navbar stays fixed at the top at all times. Over the home hero it is
     transparent; once the page scrolls it becomes a solid bar with a soft shadow. */
  function initHeader() {
    var header = $('.header');
    if (!header) return;
    var hasHero = doc.body.classList.contains('has-hero');
    if (hasHero) header.classList.add('is-over-hero');
    var ticking = false, scrolled = null, waOn = null;
    var wa = $('.wa-float');
    function update() {
      ticking = false;
      var y = window.scrollY;
      var s = y > 24;
      if (s !== scrolled) { scrolled = s; header.classList.toggle('is-scrolled', s); }
      var w = y > 640;
      if (wa && w !== waOn) { waOn = w; wa.classList.toggle('is-on', w); }
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  function setActiveNav() {
    var page = doc.body.getAttribute('data-page');
    var purpose = new URLSearchParams(location.search).get('purpose');
    $$('[data-nav]').forEach(function (a) {
      var key = a.getAttribute('data-nav');
      var on = (page === 'listings' && ((key === 'buy' && purpose === 'sale') || (key === 'rent' && purpose === 'rent'))) ||
               (page === 'about' && key === 'about') || (page === 'contact' && key === 'contact') ||
               (page === 'services' && key === 'services');
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function lockScroll(on) {
    doc.body.classList.toggle('menu-open', on);
    if (lenis) { if (on) lenis.stop(); else lenis.start(); }
    doc.body.style.overflow = on ? 'hidden' : '';
  }

  function trapFocus(container, e) {
    var f = $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.offsetParent !== null || el === doc.activeElement; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function initMenu() {
    var btn = $('.menu-btn'), menu = $('#menu');
    if (!btn || !menu) return;
    var closeBtn = $('.menu-close', menu);
    function open() {
      menu.classList.add('is-open'); menu.removeAttribute('inert'); menu.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true'); lockScroll(true);
      setTimeout(function () { (closeBtn || menu).focus(); }, 60);
    }
    function close(returnFocus) {
      menu.classList.remove('is-open'); menu.setAttribute('inert', ''); menu.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false'); lockScroll(false);
      if (returnFocus !== false) btn.focus();
    }
    btn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', function () { close(); });
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') trapFocus(menu, e);
    });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { close(false); }); });
    window.matchMedia('(min-width: 981px)').addEventListener('change', function (m) { if (m.matches && menu.classList.contains('is-open')) close(false); });
  }

  /* ---------------------------------------------------------- anchors */
  function initAnchors() {
    doc.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a) return;
      var url = new URL(a.href, location.href);
      var norm = function (p) { return p.replace(/index\.html$/, ''); };
      if (norm(url.pathname) !== norm(location.pathname) || url.search !== location.search && url.search !== '' || !url.hash || url.hash === '#') return;
      var target = doc.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      var offset = -($('.header') ? $('.header').offsetHeight : 76) - 16;
      if (lenis) lenis.scrollTo(target, { offset: offset, duration: 1.2 });
      else target.scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', url.hash);
      var preset = a.getAttribute('data-preset');
      var service = a.getAttribute('data-service');
      if (preset) presetBrief(preset, service);
      setTimeout(function () {
        if (target.id !== 'brief') return;
        var focusable = (service && $('select[name=service]', target)) || $('input[name=intent]:checked', target) ||
          $('input:not([type=hidden]),select,textarea,button', target);
        if (focusable) focusable.focus({ preventScroll: true });
      }, RM.matches || !lenis ? 50 : 1100);
    });
  }

  /* ---------------------------------------------------------- motion */
  function splitWords(el) {
    if (el.getAttribute('data-split-done')) return [];
    var text = el.textContent.replace(/\s+/g, ' ').trim();
    var words = text.split(' ');
    el.innerHTML = '<span class="sr-only">' + esc(text) + '</span><span aria-hidden="true">' +
      words.map(function (w) { return '<span class="split-word"><span>' + esc(w) + '</span></span>'; }).join(' ') + '</span>';
    el.setAttribute('data-split-done', '1');
    return $$('.split-word > span', el);
  }
  // every word of a heading is in place: let go of the boxes that clipped them (.split-word in site.css)
  function landed(el) { el.classList.add('is-landed'); }

  function initMotion() {
    var motionOK = hasGSAP && !RM.matches;
    if (!motionOK) {
      root.classList.remove('motion-pending');
      var hero = $('.hero'); if (hero) hero.classList.add('is-in');
      return;
    }
    var gsap = window.gsap, ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);
    gsap.defaults({ ease: 'power3.out', duration: 0.9 });

    if (window.Lenis) {
      lenis = new window.Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 0.95, syncTouch: false });
      lenis.on('scroll', ST.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      root.classList.add('lenis');
    }

    // hand every choreographed element to GSAP in the same frame the pending class goes
    var splitTargets = $$('[data-split]');
    var singles = $$('[data-reveal]').filter(function (el) { return !el.closest('[data-reveal-group]'); });
    var groups = $$('[data-reveal-group]');
    var images = $$('[data-image-reveal]');
    splitTargets.forEach(function (el) { var w = splitWords(el); if (w.length) gsap.set(w, { yPercent: 115 }); gsap.set(el, { opacity: 1 }); });
    if (singles.length) gsap.set(singles, { opacity: 0, y: 28 });
    groups.forEach(function (g) { var items = $$('[data-reveal]', g); if (items.length) gsap.set(items, { opacity: 0, y: 30 }); });
    if (images.length) gsap.set(images, { clipPath: 'inset(100% 0% 0% 0%)' });
    images.forEach(function (f) { var i = $('.rh', f) || $('img', f); if (i) gsap.set(i, { scale: 1.14 }); });
    root.classList.remove('motion-pending');
    root.classList.add('motion-ok');

    // hero intro
    var hero = $('.hero');
    var heroSplit = hero ? $$('[data-split]', hero) : [];
    splitTargets.forEach(function (el) {
      if (hero && hero.contains(el)) return;
      gsap.to($$('.split-word > span', el), { yPercent: 0, duration: 1.05, ease: 'power4.out', stagger: 0.055, onComplete: landed, onCompleteParams: [el], scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
    });
    if (hero) {
      requestAnimationFrame(function () { hero.classList.add('is-in'); });
      var tl = gsap.timeline({ delay: 0.15 });
      var heroSingles = $$('[data-reveal]', hero);
      heroSplit.forEach(function (el) { tl.to($$('.split-word > span', el), { yPercent: 0, duration: 1.15, ease: 'power4.out', stagger: 0.07, onComplete: landed, onCompleteParams: [el] }, 0.1); });
      if (heroSingles.length) tl.to(heroSingles, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.09 }, 0.35);
      // slow drift of the photo as the hero scrolls away
      var heroImg = $('.hero-media img', hero);
      if (heroImg) gsap.to(heroImg, { yPercent: 9, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 } });
    }

    singles.forEach(function (el) {
      if (hero && hero.contains(el)) return;
      gsap.to(el, { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    groups.forEach(function (g) {
      var items = $$('[data-reveal]', g);
      if (!items.length) return;
      gsap.to(items, { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: g, start: 'top 86%', once: true } });
    });
    images.forEach(function (f) {
      var tl2 = gsap.timeline({ scrollTrigger: { trigger: f, start: 'top 85%', once: true } });
      tl2.to(f, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut' });
      var i = $('.rh', f) || $('img', f);
      if (i) tl2.to(i, { scale: 1, duration: 1.6, ease: 'power3.out' }, 0);
    });

    // parallax bands
    $$('[data-parallax]').forEach(function (el) {
      gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
    });

    // the how-it-works boundary line draws with scroll and reaches each pillar
    var steps = $('.steps');
    if (steps) {
      var line = $('.steps-line', steps), items = $$('.step', steps);
      ST.create({
        trigger: steps, start: 'top 78%', end: 'bottom 55%', scrub: 0.6,
        onUpdate: function (self) {
          var d = self.progress;
          if (line) line.style.setProperty('--draw', d.toFixed(3));
          items.forEach(function (it, n) { var on = d >= n / Math.max(1, items.length - 1) - 0.001; if (it.classList.contains('is-reached') !== on) it.classList.toggle('is-reached', on); });
        }
      });
    }

    // magnetic primary actions, fine pointers only
    if (FINE.matches) {
      $$('[data-magnetic]').forEach(function (el) {
        var xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
        var yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
        el.addEventListener('pointermove', function (e) {
          var r = el.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.18);
          yTo((e.clientY - r.top - r.height / 2) * 0.28);
        });
        el.addEventListener('pointerleave', function () { xTo(0); yTo(0); });
      });
    }

    // keyboard users can tab into content that hasn't scrolled into view yet: show it at once
    doc.addEventListener('focusin', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var el = t.closest('[data-reveal],[data-image-reveal]');
      while (el) {
        if (parseFloat(getComputedStyle(el).opacity) < 1 || el.hasAttribute('data-image-reveal')) {
          gsap.to(el, { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3, overwrite: true });
        }
        el = el.parentElement && el.parentElement.closest('[data-reveal],[data-image-reveal]');
      }
    });

    window.addEventListener('load', function () { ST.refresh(); });
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { ST.refresh(); });
  }

  // animate cards that arrive later (filters, similar listings)
  function enter(nodes) {
    nodes = Array.prototype.slice.call(nodes || []);
    if (!nodes.length) return;
    if (hasGSAP && !RM.matches) {
      window.gsap.fromTo(nodes, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
    }
    if (hasGSAP && window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  /* ---------------------------------------------------------- hero search */
  var BUDGETS = {
    rent: [[5000, 'Up to GH₵ 5,000 a month'], [10000, 'Up to GH₵ 10,000 a month'], [20000, 'Up to GH₵ 20,000 a month'], [40000, 'Up to GH₵ 40,000 a month'], [80000, 'Up to GH₵ 80,000 a month']],
    sale: [[1000000, 'Up to GH₵ 1 million'], [2500000, 'Up to GH₵ 2.5 million'], [5000000, 'Up to GH₵ 5 million'], [10000000, 'Up to GH₵ 10 million'], [20000000, 'Up to GH₵ 20 million']]
  };
  function areas() {
    var seen = {};
    return (G.listings || []).map(function (l) { return l.area; }).filter(function (a) { if (seen[a]) return false; seen[a] = 1; return true; }).sort();
  }
  function fillBudget(select, purpose, selected) {
    if (!select) return;
    var list = BUDGETS[purpose] || [];
    select.innerHTML = '<option value="">Any budget</option>' + list.map(function (b) {
      return '<option value="' + b[0] + '"' + (String(selected) === String(b[0]) ? ' selected' : '') + '>' + b[1] + '</option>';
    }).join('');
    select.disabled = !list.length;
  }
  function fillAreas(select, selected) {
    if (!select) return;
    select.innerHTML = '<option value="">Any area</option>' + areas().map(function (a) {
      return '<option' + (a === selected ? ' selected' : '') + '>' + esc(a) + '</option>';
    }).join('');
  }
  function initSearch() {
    var form = $('#hero-search');
    if (!form) return;
    var budget = $('select[name=max]', form);
    fillAreas($('select[name=area]', form));
    function current() { var r = $('input[name=purpose]:checked', form); return r ? r.value : 'rent'; }
    fillBudget(budget, current());
    $$('input[name=purpose]', form).forEach(function (r) { r.addEventListener('change', function () { fillBudget(budget, current()); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = new URLSearchParams();
      q.set('purpose', current());
      ['area', 'type', 'max'].forEach(function (k) { var el = form.elements[k]; if (el && el.value) q.set(k, el.value); });
      location.href = 'listings.html?' + q.toString();
    });
  }

  /* ---------------------------------------------------------- brief form */
  var BRIEF_BUDGETS = {
    buy: ['Under GH₵ 1 million', 'GH₵ 1 to 2.5 million', 'GH₵ 2.5 to 5 million', 'GH₵ 5 to 10 million', 'Above GH₵ 10 million'],
    rent: ['Under GH₵ 5,000 a month', 'GH₵ 5,000 to 10,000 a month', 'GH₵ 10,000 to 20,000 a month', 'GH₵ 20,000 to 40,000 a month', 'Above GH₵ 40,000 a month']
  };
  function presetBrief(value, service) {
    var form = $('#brief-form');
    if (!form) return;
    var r = $('input[name=intent][value="' + value + '"]', form);
    if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
    var sel = form.elements.service;
    if (sel && service) {
      var match = Array.prototype.filter.call(sel.options, function (o) { return o.text === service; })[0];
      if (match) sel.value = match.value || match.text;
    }
  }
  function initBrief() {
    $$('form[data-brief]').forEach(function (form) {
      var budgetWrap = $('[data-budget-field]', form), budget = $('select[name=budget]', form);
      var askWrap = $('[data-ask-field]', form);
      var bedsWrap = $('[data-beds-field]', form);
      var serviceWrap = $('[data-service-field]', form);
      var whenLabel = $('[data-when-label]', form);
      var areaLabel = $('[data-area-label]', form);
      var success = $('.form-success', form);
      function intent() { var r = $('input[name=intent]:checked', form); return r ? r.value : (form.getAttribute('data-intent') || 'rent'); }
      function sync() {
        var it = intent();
        var sell = it === 'sell', svc = it === 'service';
        if (budgetWrap) budgetWrap.hidden = sell || svc;
        if (askWrap) askWrap.hidden = !sell;
        if (bedsWrap) bedsWrap.hidden = svc;
        if (serviceWrap) serviceWrap.hidden = !svc;
        if (budget && BRIEF_BUDGETS[it]) {
          var prev = budget.value;
          budget.innerHTML = '<option value="">Choose a range</option>' + BRIEF_BUDGETS[it].map(function (b) { return '<option' + (b === prev ? ' selected' : '') + '>' + b + '</option>'; }).join('');
        }
        if (whenLabel) whenLabel.textContent = svc ? 'When do you need it?' : sell ? 'When do you want to sell or let?' : (it === 'buy' ? 'When do you want to buy?' : 'When do you want to move?');
        if (areaLabel) areaLabel.textContent = svc ? 'Where is the property or land?' : sell ? 'Where is the property?' : 'Which area?';
      }
      $$('input[name=intent]', form).forEach(function (r) { r.addEventListener('change', sync); });
      sync();

      function setInvalid(name, bad) {
        var f = form.elements[name] && form.elements[name].closest('.f');
        if (!f) return;
        if (bad) f.setAttribute('data-invalid', ''); else f.removeAttribute('data-invalid');
        form.elements[name].setAttribute('aria-invalid', bad ? 'true' : 'false');
      }
      ['name', 'phone'].forEach(function (n) {
        var el = form.elements[n];
        if (el) el.addEventListener('input', function () { if (el.value.trim()) setInvalid(n, false); });
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = form.elements.name.value.trim();
        var phone = form.elements.phone.value.trim();
        var phoneOk = phone.replace(/[^\d]/g, '').length >= 9;
        setInvalid('name', !name);
        setInvalid('phone', !phoneOk);
        if (!name) { form.elements.name.focus(); return; }
        if (!phoneOk) { form.elements.phone.focus(); return; }
        var it = intent();
        var get = function (k) { var el = form.elements[k]; return el && !el.closest('[hidden]') ? String(el.value || '').trim() : ''; };
        var ref = get('ref');
        var lines = [];
        if (it === 'sell') lines.push('Hello Gilnova Properties, I would like to sell or let my property.');
        else if (it === 'service') lines.push('Hello Gilnova Properties, I would like help with: ' + (get('service') || 'one of your services') + '.');
        else if (ref) lines.push('Hello Gilnova Properties, I would like to book a viewing for ' + ref + '.');
        else lines.push('Hello Gilnova Properties, I would like help to ' + (it === 'buy' ? 'buy' : 'rent') + ' a property.');
        lines.push('');
        var rows = [
          ['Property', ref ? ref + (get('listing') ? ' (' + get('listing') + ')' : '') : ''],
          ['Type', get('type')],
          [it === 'sell' || it === 'service' ? 'Location' : 'Area', get('area')],
          ['Budget', get('budget')],
          ['Asking price', get('ask')],
          ['Bedrooms', get('beds')],
          ['When', get('when')],
          ['Preferred day', get('day')],
          ['Name', name],
          ['Phone', phone],
          ['Notes', get('notes')]
        ];
        rows.forEach(function (r) { if (r[1]) lines.push('- ' + r[0] + ': ' + r[1]); });
        var url = waLink(lines.join('\n'));
        var win = window.open(url, '_blank', 'noopener');
        if (!win) location.href = url;
        if (success) { success.classList.add('is-on'); success.setAttribute('tabindex', '-1'); success.focus({ preventScroll: false }); }
      });
    });
  }

  /* ------------------------------------------- home: services index list
     A preview pane beside the list shows the service under the pointer (or under
     keyboard focus) and glides to line up with that row, so it never covers text.
     Phones, touch screens and reduced motion get small inline thumbnails instead. */
  function initServiceIndex() {
    var list = $('[data-svcx]');
    if (!list) return;
    var wrap = list.closest('.svcx-wrap');
    var aside = $('.svcx-aside', wrap || doc), floatEl = $('.svcx-float', wrap || doc), floatImg = floatEl && $('img', floatEl);
    var rows = $$('.svcx-row', list);
    var wide = window.matchMedia('(min-width: 761px)');
    if (!(FINE.matches && !RM.matches && hasGSAP && floatEl && wide.matches)) {
      list.classList.add('svcx-static'); if (wrap) wrap.classList.add('is-static');
      return;
    }
    var gsap = window.gsap;
    var yTo = gsap.quickTo(floatEl, 'y', { duration: 0.7, ease: 'power3.out' });
    var current = null;
    function align(row, instant) {
      var a = aside.getBoundingClientRect(), rr = row.getBoundingClientRect();
      var y = rr.top - a.top + rr.height / 2 - floatEl.offsetHeight / 2;
      y = Math.max(0, Math.min(y, a.height - floatEl.offsetHeight));
      if (instant) gsap.set(floatEl, { y: y }); else yTo(y);
    }
    function show(row, instant) {
      var src = row.getAttribute('data-img');
      if (src && current !== src) {
        floatImg.src = src; current = src;
        floatEl.classList.remove('is-swap'); void floatEl.offsetWidth; floatEl.classList.add('is-swap');
      }
      floatEl.classList.add('is-on');
      align(row, instant);
    }
    rows.forEach(function (row) {
      row.addEventListener('pointerenter', function () { show(row); });
      row.addEventListener('focus', function () { show(row); });
      var pre = new Image(); pre.src = row.getAttribute('data-img');
    });
    // start on the first service so the pane is never empty
    show(rows[0], true);
    window.addEventListener('resize', function () { var on = rows.filter(function (r) { return r.getAttribute('data-img') === current; })[0]; if (on) align(on, true); });
  }

  /* --------------------------------- services page: colour spotlight on photos
     The photo sits in a muted survey-print tone and the true
     colour shows through a soft spotlight that eases after the pointer. */
  function initRevealHover() {
    var els = $$('[data-rh]');
    if (!els.length) return;
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    els.forEach(function (el) {
      if (!fine.matches || RM.matches) { el.classList.add('rh-off'); return; }
      var st = { x: 0, y: 0, tx: 0, ty: 0, r: 0, tr: 0, cx: 0, cy: 0, inside: false, frame: 0, last: 0 };
      function radius() { return Math.min(260, Math.max(140, el.clientWidth * 0.24)); }
      function target(cx, cy) { var b = el.getBoundingClientRect(); st.cx = cx; st.cy = cy; st.tx = cx - b.left; st.ty = cy - b.top; }
      function schedule() { if (!st.frame) st.frame = requestAnimationFrame(tick); }
      function tick(now) {
        st.frame = 0;
        var dt = Math.min(100, now - (st.last || now)); st.last = now;
        var kp = 1 - Math.pow(1 - 0.1, dt / 16.667 || 1), kr = 1 - Math.pow(1 - 0.14, dt / 16.667 || 1);
        st.x += (st.tx - st.x) * kp; st.y += (st.ty - st.y) * kp; st.r += (st.tr - st.r) * kr;
        el.style.setProperty('--rx', st.x.toFixed(1) + 'px');
        el.style.setProperty('--ry', st.y.toFixed(1) + 'px');
        el.style.setProperty('--rr', Math.max(0, st.r).toFixed(1) + 'px');
        if (Math.abs(st.tx - st.x) > 0.1 || Math.abs(st.ty - st.y) > 0.1 || Math.abs(st.tr - st.r) > 0.1) schedule();
        else st.last = 0;
      }
      function enter(e) { st.inside = true; target(e.clientX, e.clientY); if (st.r < 0.5) { st.x = st.tx; st.y = st.ty; } st.tr = radius(); schedule(); }
      el.addEventListener('pointerenter', enter);
      el.addEventListener('pointermove', function (e) { if (!st.inside) { enter(e); return; } target(e.clientX, e.clientY); schedule(); });
      el.addEventListener('pointerleave', function () { st.inside = false; st.tr = 0; schedule(); });
      window.addEventListener('scroll', function () { if (st.inside) { target(st.cx, st.cy); schedule(); } }, { passive: true });
    });
  }

  /* ------------------------------------------- services page: section index */
  function initToc() {
    var toc = $('[data-toc]');
    if (!toc || !('IntersectionObserver' in window)) return;
    var pairs = $$('a[href^="#"]', toc).map(function (a) { return [a, doc.getElementById(a.getAttribute('href').slice(1))]; })
      .filter(function (p) { return p[1]; });
    var active = null;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var pair = pairs.filter(function (p) { return p[1] === en.target; })[0];
        if (pair && active !== pair[0]) {
          if (active) active.removeAttribute('aria-current');
          pair[0].setAttribute('aria-current', 'true');
          active = pair[0];
        }
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    pairs.forEach(function (p) { io.observe(p[1]); });
  }

  /* ---------------------------------------------------------- featured */
  function renderFeatured() {
    var grid = $('#featured-grid');
    if (!grid) return;
    var list = (G.listings || []).filter(function (l) { return l.featured; })
      .sort(function (a, b) { return b.listed.localeCompare(a.listed); }).slice(0, 6);
    grid.innerHTML = list.map(function (l) { return cardHTML(l, { reveal: true }); }).join('');
    grid.setAttribute('data-reveal-group', '');
  }

  /* ---------------------------------------------------------- footer + misc */
  function initMisc() {
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    $$('[data-sample-note]').forEach(function (el) { el.hidden = !G.sampleMode; });
    $$('[data-wa]').forEach(function (a) {
      var msg = a.getAttribute('data-wa') || 'Hello Gilnova Properties, I found you on your website.';
      a.href = waLink(msg);
      a.target = '_blank'; a.rel = 'noopener';
    });
    doc.addEventListener('visibilitychange', function () { doc.body.classList.toggle('paused', doc.hidden); });
    // pause the environment drift and pillar breathing while off-screen sections are hidden is handled by CSS;
    // stop the environment layer entirely when the tab is hidden (body.paused).
  }

  /* ---------------------------------------------------------- boot */
  window.GL = {
    data: G, $: $, $$: $$, esc: esc, icon: icon, img: img, photoUrl: photoUrl, photoSrcset: photoSrcset,
    money: money, shortMoney: shortMoney, typeLabel: typeLabel, bedsLabel: bedsLabel, bathsLabel: bathsLabel,
    waLink: waLink, primaryPhone: primaryPhone, byRef: byRef, cardHTML: cardHTML, enter: enter,
    fillBudget: fillBudget, fillAreas: fillAreas, areas: areas, BUDGETS: BUDGETS, setActiveNav: setActiveNav,
    lenis: function () { return lenis; }, lockScroll: lockScroll, trapFocus: trapFocus, reducedMotion: RM
  };

  renderFeatured();
  if (typeof window.GL_PAGE_INIT === 'function') { try { window.GL_PAGE_INIT(window.GL); } catch (err) { console.error(err); } }
  initHeader();
  setActiveNav();
  initMenu();
  initMisc();
  initSearch();
  initBrief();
  initMotion();
  initAnchors();
  initServiceIndex();
  initRevealHover();
  initToc();
  if (location.hash === '#brief') {
    var qp = new URLSearchParams(location.search);
    var pre = qp.get('intent');
    if (pre) presetBrief(pre, qp.get('service'));
  }
})();
