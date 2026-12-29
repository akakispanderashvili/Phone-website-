/* Gangster Barbershop: site behaviour (no dependencies)
   Content (prices, services, barbers, hours, contacts, gallery) comes from
   content/site.json, which the owner edits in Pages CMS (.pages.yml).
   If that file can't be loaded, js/content-fallback.js is used instead. */
(function () {
  'use strict';

  var CONTENT_URL = 'content/site.json';
  // ?admin=1: the page is the live preview inside admin/ and gets its content from there.
  var ADMIN = /[?&]admin=1(&|$)/.test(location.search);
  var FALLBACK = window.SITE_CONTENT_FALLBACK || {};
  var C = null; // filled in by loadContent()
  var T = window.TRANSLATIONS;
  var LANGS = ['ka', 'en'];
  var lang = 'ka';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  // Like $, but never null: a missing element can't crash the page.
  var el = function (s) { return $(s) || document.createElement('div'); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var t = function (key) { return (T[lang] && T[lang][key]) || T.ka[key] || key; };
  var pick = function (obj) { return obj && typeof obj === 'object' ? (obj[lang] || obj.ka || '') : (obj || ''); };
  var list = function (v) { return Array.isArray(v) ? v.filter(function (x) { return x && typeof x === 'object'; }) : []; };
  // Site-relative photo path: "/assets/x.jpg" would skip the /Phone-website-/ folder on GitHub Pages.
  var asset = function (p) { p = String(p || ''); return /^(https?:)?\/\//i.test(p) ? p : p.replace(/^\/+/, ''); };

  /* ---------- Language ---------- */
  function storedLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (LANGS.indexOf(q) > -1) return q;
      var s = localStorage.getItem('gb-lang');
      if (LANGS.indexOf(s) > -1) return s;
    } catch (e) { /* storage unavailable */ }
    return 'ka';
  }

  function setLang(next, save) {
    lang = LANGS.indexOf(next) > -1 ? next : 'ka';
    document.documentElement.lang = lang;
    if (save) { try { localStorage.setItem('gb-lang', lang); } catch (e) { /* ignore */ } }

    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    document.title = t('meta.title');
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.description'));

    $$('.lang__btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    renderDynamic();
  }

  /* ---------- Content from content/site.json ---------- */
  function priceItem(p) {
    return '<li class="menu__item">' +
      '<span class="menu__name">' + esc(pick(p.name)) + '</span>' +
      '<span class="menu__dots" aria-hidden="true"></span>' +
      '<span class="menu__price">' + money(p.price) + '</span>' +
      (p.minutes ? '<span class="menu__note">' + esc(p.minutes) + ' ' + esc(t('prices.min')) + '</span>' : '') +
      '</li>';
  }

  // Price categories open on phones. The first one starts open; the admin preview (an iframe) shows all.
  var openGroups = { 0: true };
  var inFrame = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
  el('#price-list').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.menu-group__toggle');
    if (!b) return;
    var g = b.closest('.menu-group');
    var open = !g.classList.contains('is-open');
    g.classList.toggle('is-open', open);
    b.setAttribute('aria-expanded', String(open));
    openGroups[b.getAttribute('data-group')] = open;
  });

  var two = function (n) { return ('0' + n).slice(-2); };
  var money = function (n) { return esc(n) + '&nbsp;' + esc(C.currency); };
  var bookLink = function (cls, label) {
    return '<a class="' + cls + '" href="' + esc(C.contacts.bookingUrl || el('.js-book').getAttribute('href') || '#') + '" target="_blank" rel="noopener">' + esc(label) + ' <span aria-hidden="true">→</span></a>';
  };

  function renderDynamic() {
    if (!C) return; // content not loaded yet
    // Signature services
    el('#services-grid').innerHTML = list(C.services).map(function (s, i) {
      var name = pick(s.name);
      return '<article class="service reveal" style="--d:' + (i * 90) + 'ms">' +
        '<div class="service__media"><img src="' + esc(asset(s.image)) + '" alt="' + esc(name) + '" loading="lazy" width="800" height="1000">' +
          '<span class="service__no">' + two(i + 1) + '</span></div>' +
        '<div class="service__body">' +
          '<div class="service__top"><h3 class="service__name">' + esc(name) + '</h3>' +
          '<p class="service__price">' + t('services.from').replace('{p}', money(s.priceFrom)) + '</p></div>' +
          '<p class="service__desc">' + esc(pick(s.desc)) + '</p>' +
          '<div class="service__foot"><span class="service__time">' + esc(pick(s.duration)) + '</span>' +
          bookLink('link-arrow', t('services.book')) + '</div>' +
        '</div></article>';
    }).join('');

    // Team
    el('#team-grid').innerHTML = list(C.barbers).map(function (b, i) {
      var name = pick(b.name), nick = pick(b.nickname);
      return '<article class="member reveal" style="--d:' + (i * 90) + 'ms">' +
        '<div class="member__photo">' +
          '<img src="' + esc(asset(b.image)) + '" alt="' + esc(name) + '" loading="lazy" width="720" height="900">' +
          '<span class="member__no">' + two(i + 1) + '</span>' +
          bookLink('member__book', t('team.book')) +
        '</div>' +
        (nick ? '<p class="member__nick">' + esc(nick) + '</p>' : '') +
        '<h3 class="member__name">' + esc(name) + '</h3>' +
        '<p class="member__spec">' + esc(pick(b.specialty)) + '</p>' +
        '</article>';
    }).join('');

    // Full price list
    // On phones each category folds open/closed (see .menu-group in style.css); on wide screens all are shown.
    el('#price-list').innerHTML = list(C.prices).map(function (g, i) {
      var open = inFrame || openGroups[i];
      var items = list(g.items);
      return '<div class="menu-group reveal' + (open ? ' is-open' : '') + '">' +
        '<h4 class="menu-group__title"><button type="button" class="menu-group__toggle" data-group="' + i + '" aria-expanded="' + open + '" aria-controls="price-group-' + i + '">' +
          '<span class="menu-group__name">' + esc(pick(g.category)) + '</span>' +
          '<span class="menu-group__count">' + items.length + '</span>' +
          '<span class="menu-group__icon" aria-hidden="true"></span></button></h4>' +
        '<div class="menu-group__body" id="price-group-' + i + '"><ul class="menu">' + items.map(priceItem).join('') + '</ul></div></div>';
    }).join('');

    // Gallery
    el('#gallery-grid').innerHTML = list(C.gallery).map(function (g, i) {
      var cap = pick(g.caption);
      return '<button type="button" class="gallery__item reveal" style="--d:' + (i % 4) * 70 + 'ms" data-index="' + i + '" aria-label="' + esc(t('gallery.open') + ': ' + cap) + '">' +
        '<img src="' + esc(asset(g.image)) + '" alt="' + esc(cap) + '" loading="lazy" width="600" height="600">' +
        '<span class="gallery__cap"><b>' + ('0' + (i + 1)).slice(-2) + '</b>' + esc(cap) + '</span></button>';
    }).join('');

    // Hours
    el('#hours').innerHTML = list(C.hours).map(function (h) {
      return '<div><dt>' + esc(pick(h.days)) + '</dt><dd>' + esc(h.time) + '</dd></div>';
    }).join('');

    el('#address').textContent = pick(C.contacts.address);

    observeReveals();
    if (lb.open) showLightbox(lb.index);
  }

  // Contacts. An empty field keeps the link that is already written in index.html.
  function applyStaticConfig() {
    var k = C.contacts;
    if (k.bookingUrl) $$('.js-book').forEach(function (a) { a.href = k.bookingUrl; a.target = '_blank'; a.rel = 'noopener'; });
    if (k.phone) {
      // "+995 558 121 611" is shown as typed; the tel: link keeps only + and digits.
      var tel = String(k.phone).replace(/[^\d+]/g, '');
      $$('.js-phone').forEach(function (a) { a.href = 'tel:' + tel; });
      $$('.js-phone-text').forEach(function (a) { a.textContent = k.phone; });
    }
    if (k.instagram) {
      $$('.js-instagram').forEach(function (a) { a.href = k.instagram; });
      // https://www.instagram.com/name/?hl=ka  ->  @name
      var handle = String(k.instagram).split(/[?#]/)[0].replace(/\/+$/, '').split('/').pop();
      var ig = $('.js-ig-text');
      if (ig && handle) ig.textContent = '@' + handle.replace(/^@/, '');
    }
    if (k.mapQuery) {
      var q = encodeURIComponent(k.mapQuery);
      $$('.js-directions').forEach(function (a) { a.href = 'https://www.google.com/maps/search/?api=1&query=' + q; });
      var map = $('#map');
      if (map && map.getAttribute('src') !== 'https://maps.google.com/maps?q=' + q + '&z=16&output=embed') {
        map.src = 'https://maps.google.com/maps?q=' + q + '&z=16&output=embed';
      }
    }
  }

  /* ---------- Loading content/site.json ---------- */
  // Missing sections (or a file that can't be read) fall back to js/content-fallback.js.
  function useContent(data) {
    var c = data && typeof data === 'object' && !Array.isArray(data) ? data : {};
    Object.keys(FALLBACK).forEach(function (key) {
      if (c[key] == null) c[key] = FALLBACK[key];
    });
    if (!c.contacts || typeof c.contacts !== 'object') c.contacts = {};
    if (c.currency == null) c.currency = '₾';
    var first = !C;
    C = c;
    applyStaticConfig();
    renderDynamic();
    // A link like .../#team was scrolled to before the content existed: scroll again now.
    var target = null;
    try { target = first && location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* bad hash */ }
    if (target && window.scrollY > 0) target.scrollIntoView({ block: 'start' });
  }

  function loadContent() {
    if (!window.fetch) { useContent(null); return; }
    // no-cache: the browser asks the server every time, so price changes show up right away.
    fetch(CONTENT_URL, { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(useContent)
      .catch(function (err) {
        // The file is missing or unreadable, or a value in it broke rendering.
        if (window.console) console.warn('content/site.json could not be used, showing js/content-fallback.js.', err);
        C = null;
        useContent(null);
      });
  }

  /* ---------- Navigation ---------- */
  function initNav() {
    var nav = $('.nav');
    var burger = $('.burger');
    var menu = $('#nav-menu');

    var setOpen = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
    };
    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

    var onScroll = function () {
      var y = window.scrollY;
      nav.classList.toggle('is-solid', y > 40);
      document.body.classList.toggle('show-fab', y > 160);
      if (y < window.innerHeight * 0.5) {
        $$('.nav__menu a.is-active').forEach(function (l) { l.classList.remove('is-active'); });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Highlight the current section in the nav
    if ('IntersectionObserver' in window) {
      var links = $$('.nav__menu a[href^="#"]');
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (l) {
            l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id);
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $$('main section[id]').forEach(function (s) { spy.observe(s); });
    }

    $$('.lang__btn').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
    });
  }

  /* ---------- Scroll-in animations ---------- */
  var revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); revealObserver.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    : null;

  function observeReveals() {
    $$('.reveal:not(.is-in)').forEach(function (el) {
      if (revealObserver) revealObserver.observe(el); else el.classList.add('is-in');
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = { open: false, index: 0, lastFocus: null };

  function showLightbox(i) {
    var items = C ? list(C.gallery) : [];
    var n = items.length;
    if (!n) return;
    lb.index = (i + n) % n;
    var g = items[lb.index];
    $('#lightbox-img').src = asset(g.image);
    $('#lightbox-img').alt = pick(g.caption);
    el('#lightbox-caption').textContent = pick(g.caption) + '  ·  ' + (lb.index + 1) + ' / ' + n;
  }

  function openLightbox(i) {
    lb.open = true;
    lb.lastFocus = document.activeElement;
    showLightbox(i);
    var box = $('#lightbox');
    box.hidden = false;
    requestAnimationFrame(function () { box.classList.add('is-open'); });
    document.body.classList.add('no-scroll');
    $('.lightbox__close').focus();
  }

  function closeLightbox() {
    lb.open = false;
    var box = $('#lightbox');
    box.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(function () { if (!lb.open) box.hidden = true; }, 250);
    if (lb.lastFocus) lb.lastFocus.focus();
  }

  function initLightbox() {
    var box = $('#lightbox');
    $('#gallery-grid').addEventListener('click', function (e) {
      var item = e.target.closest('.gallery__item');
      if (item) openLightbox(+item.getAttribute('data-index'));
    });
    $('.lightbox__close').addEventListener('click', closeLightbox);
    $('.lightbox__nav--prev').addEventListener('click', function () { showLightbox(lb.index - 1); });
    $('.lightbox__nav--next').addEventListener('click', function () { showLightbox(lb.index + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.open) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showLightbox(lb.index - 1);
      else if (e.key === 'ArrowRight') showLightbox(lb.index + 1);
      else if (e.key === 'Tab') {
        var f = $$('button', box);
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) showLightbox(lb.index + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- Boot ---------- */
  el('#year').textContent = new Date().getFullYear();
  initNav();
  initLightbox();
  setLang(storedLang(), false);
  // Used by admin/ to preview unsaved changes with the real page code.
  window.GangsterSite = {
    render: function (content) { C = null; useContent(JSON.parse(JSON.stringify(content || {}))); },
    setLang: function (l) { setLang(l, false); },
    getLang: function () { return lang; },
  };
  if (!ADMIN) loadContent();
  requestAnimationFrame(function () { document.body.classList.add('is-loaded'); });
})();
