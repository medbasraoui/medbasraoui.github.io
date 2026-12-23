/* ==========================================================================
   Mohammed Basraoui — Portfolio
   main.js — language switching, rendering, filters, modal, form, interactions
   Loaded after i18n.js and data.js
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var data = window.MB_DATA || {};
  var DICT = window.MB_I18N || { en: {}, fr: {}, ar: {} };
  /* Default to the active language so callers that omit `lang` stay localised. */
  var t = function (key, lang) {
    var l = lang || state.lang;
    var k = getPastKey(key);
    return window.mbT(k, l);
  };
  var tf = function (key, vars, lang) {
    var l = lang || state.lang;
    var k = getPastKey(key);
    return window.mbTF(k, vars, l);
  };
  var reducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  var STORAGE_KEY = 'mb-portfolio-lang';
  var EMAIL = data.EMAIL || 'basraoui.mohammed1997@gmail.com';
  var WHATSAPP = data.WHATSAPP || '212680239370';
  var CV = data.CV || { en: 'assets/docs/Mohammed-Basraoui-CV.pdf', fr: 'assets/docs/Mohammed-Basraoui-CV-FR.pdf' };
  var OG_LOCALES = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA' };

  /* Pick a localised data variant, falling back to English (e.g. Arabic CV). */
  function pick(obj, lang) {
    if (!obj) return '';
    return obj[lang] != null ? obj[lang] : (obj.en != null ? obj.en : '');
  }

  function cvHref(lang) { return CV[lang] || CV.en; }

  function isRtl() { return state.lang === 'ar'; }

  var state = {
    lang: 'en',
    filter: 'all',
    activeProject: null,
    galleryIndex: 0
  };

  function escAttr(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function setOgAlternates(lang) {
    var alts = $$('meta[property="og:locale:alternate"]');
    var others = ['en_US', 'fr_FR', 'ar_MA'].filter(function (loc) { return loc !== OG_LOCALES[lang]; });
    others.forEach(function (loc, i) {
      var m = alts[i];
      if (!m) { m = document.createElement('meta'); m.setAttribute('property', 'og:locale:alternate'); document.head.appendChild(m); }
      m.setAttribute('content', loc);
    });
  }

  function getProject(id) {
    var list = data.PROJECTS || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function lookup(key) {
    var d = DICT[state.lang] || {};
    var v = d[key];
    if (v == null) v = DICT.en[key];
    return v;
  }

  /* ---------- Contract-end auto-switch (Dec 31, 2026) ---------- */
  var CONTRACT_END = new Date('2026-12-31T23:59:59');
  function isContractEnded() {
    return new Date() > CONTRACT_END;
  }

  function getPastKey(key) {
    if (!isContractEnded()) return key;
    // Map present-tense keys to their past-tense variants
    var pastMap = {
      'hero.currentPrefix': 'hero.currentPrefix.past',
      'hero.current': 'hero.current.past',
      'exp.date': 'exp.date.past',
      'exp.badge': 'exp.badge.past',
      'about.glance.currentLabel': 'about.glance.currentLabel.past',
      'about.glance.currentValue': 'about.glance.currentValue.past',
      'about.p1': 'about.p1.past',
      'qf.4.value': 'qf.4.value.past',
      'exp.desc': 'exp.desc.past',
      'con.about.now': 'con.about.now.past',
      'con.experience.current': 'con.experience.current.past',
      'tour.6.text': 'tour.6.text.past',
      'tour.10.text': 'tour.10.text.past',
    };
    return pastMap[key] || key;
  }

  function setMetaName(name, content) {
    var m = document.querySelector('meta[name="' + name + '"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', name); document.head.appendChild(m); }
    m.setAttribute('content', content);
  }

  function setMetaProp(prop, content) {
    var m = document.querySelector('meta[property="' + prop + '"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('property', prop); document.head.appendChild(m); }
    m.setAttribute('content', content);
  }

  /* ========================================================================
     PROJECT RENDERING
     ======================================================================== */
  function projectArt(p, lang) {
    var fn = data.ART && data.ART[p.id];
    return fn ? fn(lang) : '';
  }

  function projectCardHTML(p, lang, i) {
    var card = pick(p.card, lang);
    var aria = escAttr(tf('card.caseAria', { title: p.title }, lang));
    var stackHTML = p.stack.map(function (s) { return '<span>' + s + '</span>'; }).join('');
    return '' +
    '<article class="project-card' + (p.span === 5 ? ' span-5' : '') + '" data-project="' + p.id + '" data-cat="' + p.cat + '" style="--i:' + i + '">' +
      '<div class="project-media">' +
        '<div class="project-media-inner">' + projectArt(p, lang) + '</div>' +
        '<button type="button" class="media-hit" data-open-case="' + p.id + '" aria-label="' + aria + '">' +
          '<span class="media-hint" aria-hidden="true"><svg class="icon"><use href="#i-arrow-up-right"></use></svg></span>' +
        '</button>' +
      '</div>' +
      '<div class="project-body">' +
        '<div class="project-top">' +
          '<span class="project-cat">' + t('work.cat_' + p.cat, lang) + '</span>' +
          '<span class="project-year">' + pick(p.meta, lang) + '</span>' +
        '</div>' +
        '<h3 class="project-title"><button type="button" data-open-case="' + p.id + '" aria-label="' + aria + '">' + p.title + '</button></h3>' +
        '<p class="project-tagline">' + card.tagline + '</p>' +
        '<span class="project-proof"><svg class="icon" aria-hidden="true"><use href="#i-spark"></use></svg>' + card.proof + '</span>' +
        '<div class="project-footer">' +
          '<div class="project-stack">' + stackHTML + '</div>' +
          '<button type="button" class="case-btn" data-open-case="' + p.id + '" aria-label="' + aria + '">' + t('card.case', lang) +
            '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg></button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function moreCardHTML(lang) {
    var items = (data.MORE && data.MORE.items ? data.MORE.items : []).map(function (item) {
      return '<li>' +
        '<div class="more-item-head"><strong>' + item.name + '</strong><span class="more-tag">' + item.tag + '</span></div>' +
        '<p>' + pick(item.desc, lang) + '</p>' +
        (item.link
          ? '<a class="more-link" href="' + item.link + '" target="_blank" rel="noopener">' + t('more.linkRepo', lang) +
            '<svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg></a>'
          : '') +
      '</li>';
    }).join('');
    return '' +
    '<aside class="more-card">' +
      '<div class="more-intro">' +
        '<span class="project-cat">' + t('more.kicker', lang) + '</span>' +
        '<h3>' + t('more.title', lang) + '</h3>' +
        '<a class="btn btn-ghost btn-sm" href="https://github.com/medbasraoui" target="_blank" rel="noopener">' +
          '<svg class="icon icon-brand" aria-hidden="true"><use href="#i-github"></use></svg>' +
          '<span>' + t('more.cta', lang) + '</span>' +
        '</a>' +
      '</div>' +
      '<ul class="more-list">' + items + '</ul>' +
    '</aside>';
  }

  function conceptsHTML(lang) {
    var items = (data.CONCEPTS || []).map(function (c, i) {
      var num = (i + 1 < 10 ? '0' : '') + (i + 1);
      return '<li class="concept-item">' +
        '<div class="concept-top"><span class="concept-num">' + num + '</span><span class="concept-tag">' + t('concepts.badge', lang) + '</span></div>' +
        '<strong class="concept-name">' + c.name + '</strong>' +
        '<span class="concept-stack">' + c.tag + '</span>' +
        '<p>' + pick(c.desc, lang) + '</p>' +
      '</li>';
    }).join('');
    return '' +
    '<aside class="concepts-strip" aria-labelledby="conceptsTitle">' +
      '<div class="concepts-head">' +
        '<div>' +
          '<span class="project-cat">' + t('concepts.kicker', lang) + '</span>' +
          '<h3 id="conceptsTitle">' + t('concepts.title', lang) + '</h3>' +
        '</div>' +
        '<p>' + t('concepts.desc', lang) + '</p>' +
      '</div>' +
      '<ul class="concepts-list">' + items + '</ul>' +
    '</aside>';
  }

  function renderProjects(grid) {
    var lang = state.lang;
    var html = (data.PROJECTS || []).map(function (p, i) { return projectCardHTML(p, lang, i); }).join('');
    html += moreCardHTML(lang);
    html += conceptsHTML(lang);
    grid.innerHTML = html;
  }

  function replayAnimation(el, index) {
    el.style.animation = 'none';
    el.style.animationDelay = '';
    void el.offsetWidth;
    el.style.animation = '';
    if (index > 0) el.style.animationDelay = (index * 55) + 'ms';
  }

  function applyFilter(grid, filter, opts) {
    opts = opts || {};
    var valid = ['all', 'platforms', 'ai', 'backend'];
    if (valid.indexOf(filter) === -1) filter = 'all';
    state.filter = filter;
    grid.setAttribute('data-filter', filter);

    $$('.filter-btn').forEach(function (btn) {
      var on = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    var visible = 0;
    var shown = [];
    $$('.project-card', grid).forEach(function (card) {
      var show = filter === 'all' || card.getAttribute('data-cat') === filter;
      card.classList.toggle('is-hidden', !show);
      card.classList.remove('is-wide');
      if (show) {
        visible++;
        shown.push(card);
        if (opts.animate && !reducedMotion.matches) replayAnimation(card, visible - 1);
      }
    });

    /* In a filtered view cards sit two per row; an odd last card spans the row. */
    if (filter !== 'all' && visible % 2 === 1 && shown.length) shown[shown.length - 1].classList.add('is-wide');

    var more = $('.more-card', grid);
    if (more) {
      more.classList.toggle('is-hidden', filter !== 'all');
      if (filter === 'all' && opts.animate && !reducedMotion.matches) replayAnimation(more, visible);
    }
    var concepts = $('.concepts-strip', grid);
    if (concepts) {
      concepts.classList.toggle('is-hidden', filter !== 'all');
      if (filter === 'all' && opts.animate && !reducedMotion.matches) replayAnimation(concepts, visible + 1);
    }
    grid.setAttribute('data-visible', String(visible));

    var live = $('#filterStatus');
    if (live && opts.announce) live.textContent = tf('work.filterStatus', { count: visible });
  }

  /* ========================================================================
     CASE STUDY MODAL
     ======================================================================== */
  function linkHTML(l, lang) {
    return '<a class="btn btn-sm modal-link-dark" href="' + l.href + '"' +
      (l.external ? ' target="_blank" rel="noopener"' : '') + '>' +
      (l.icon ? '<svg class="icon icon-brand" aria-hidden="true"><use href="#i-' + l.icon + '"></use></svg>' : '') +
      '<span>' + pick(l.label, lang) + '</span>' +
      '<svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg></a>';
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  function init() {
    var doc = document.documentElement;
    var header = $('#siteHeader');
    var scrollBar = $('#scrollBar');
    var toTop = $('#toTop');
    var toast = $('#toast');
    var menuToggle = $('#menuToggle');
    var mobileMenu = $('#mobileMenu');
    var grid = $('#projectGrid');
    var stats = $('#stats');
    var localTimeEl = $('#localTime');
    var copyEmailBtn = $('#copyEmailBtn');
    var form = $('#contactForm');
    var formStatus = $('#formStatus');
    var marqueeTrack = $('#marqueeTrack');
    var hero = $('.hero');
    var heroGlow = $('#heroGlow');

    var modal = $('#projectModal');
    var modalShell = modal ? $('.modal-shell', modal) : null;
    var modalPanel = $('#modalPanel');
    var modalCloseBtn = modal ? $('.modal-close', modal) : null;
    var modalHero = $('#modalHero');
    var modalMeta = $('#modalMeta');
    var modalTitle = $('#modalTitle');
    var modalTagline = $('#modalTagline');
    var modalChallenge = $('#modalChallenge');
    var modalBuilt = $('#modalBuilt');
    var modalOutcome = $('#modalOutcome');
    var modalHighlights = $('#modalHighlights');
    var modalStack = $('#modalStack');
    var modalRole = $('#modalRole');
    var modalYear = $('#modalYear');
    var modalLinks = $('#modalLinks');
    var modalNote = $('#modalNote');
    var modalGalleryWrap = $('#modalGalleryWrap');
    var galleryMain = $('#galleryMain');
    var galleryPrev = $('#galleryPrev');
    var galleryNext = $('#galleryNext');
    var galleryCaption = $('#galleryCaption');
    var galleryThumbs = $('#galleryThumbs');
    var galleryNavBtns = [galleryPrev, galleryNext];
    var galleryZoom = $('#galleryZoom');
    var copyLinkBtn = $('#modalCopyLink');
    var lightbox = $('#lightbox');
    var lightboxShell = lightbox ? $('.lightbox-shell', lightbox) : null;
    var lightboxCloseBtn = lightbox ? $('.lightbox-close', lightbox) : null;
    var lightboxImg = $('#lightboxImg');
    var lightboxCaption = $('#lightboxCaption');
    var lightboxCount = $('#lightboxCount');
    var lightboxPrev = $('#lightboxPrev');
    var lightboxNext = $('#lightboxNext');

    var menuOpen = false;
    var lastFocused = null;
    var toastTimer = null;
    var copyTimer = null;
    var caseHistoryPushed = false;
    var caseCopyTimer = null;
    var lightboxOpen = false;
    var lightboxReturnFocus = null;
    var lightboxTimer = null;

    /* ---------------- Language ---------------- */
    function detectLang() {
      try {
        var q = new URLSearchParams(window.location.search).get('lang');
        if (q === 'en' || q === 'fr' || q === 'ar') return q;
      } catch (e) { /* ignore */ }
      try {
        var s = window.localStorage.getItem(STORAGE_KEY);
        if (s === 'en' || s === 'fr' || s === 'ar') return s;
      } catch (e) { /* ignore */ }
      var nav = String(navigator.language || navigator.userLanguage || 'en').toLowerCase();
      if (nav.indexOf('ar') === 0) return 'ar';
      return nav.indexOf('fr') === 0 ? 'fr' : 'en';
    }

    function setLang(lang, opts) {
      opts = opts || {};
      if (!DICT[lang]) lang = 'en';
      state.lang = lang;
      doc.lang = lang;
      doc.setAttribute('lang', lang);
      doc.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      doc.setAttribute('data-lang', lang);

      updateDocumentTitle(lang);
      setMetaName('description', t('meta.desc', lang));
      setMetaProp('og:title', t('meta.title', lang));
      setMetaProp('og:description', t('meta.desc', lang));
      setMetaProp('og:locale', OG_LOCALES[lang] || 'en_US');
      setOgAlternates(lang);

      $$('[data-i18n]').forEach(function (el) {
        var v = lookup(el.getAttribute('data-i18n'));
        if (v != null) el.textContent = v;
      });
      $$('[data-i18n-html]').forEach(function (el) {
        var v = lookup(el.getAttribute('data-i18n-html'));
        if (v != null) el.innerHTML = v;
      });
      $$('[data-i18n-aria]').forEach(function (el) {
        var v = lookup(el.getAttribute('data-i18n-aria'));
        if (v != null) el.setAttribute('aria-label', v);
      });
      $$('[data-i18n-alt]').forEach(function (el) {
        var v = lookup(el.getAttribute('data-i18n-alt'));
        if (v != null) el.setAttribute('alt', v);
      });
      $$('[data-i18n-placeholder]').forEach(function (el) {
        var v = lookup(el.getAttribute('data-i18n-placeholder'));
        if (v != null) el.setAttribute('placeholder', v);
      });
      $$('[data-i18n-title]').forEach(function (el) {
        var v = lookup(el.getAttribute('data-i18n-title'));
        if (v != null) el.setAttribute('title', v);
      });

      // CV download follows the active language
      $$('[data-cv-link]').forEach(function (a) {
        a.setAttribute('href', cvHref(lang));
        a.setAttribute('download', '');
      });

      // WhatsApp prefilled message follows the active language
      $$('[data-whatsapp-link]').forEach(function (a) {
        a.setAttribute('href', 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t('contact.whatsappPrefill', lang)));
      });

      // Language switch state
      $$('[data-lang-btn]').forEach(function (btn) {
        var on = btn.getAttribute('data-lang-btn') === lang;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', String(on));
      });

      updateMenuAria();

      // Reset copy button feedback
      window.clearTimeout(copyTimer);
      if (copyEmailBtn) copyEmailBtn.classList.remove('is-copied');

      clearFormState();

      // Re-render dynamic content
      if (grid) {
        renderProjects(grid);
        applyFilter(grid, state.filter, { animate: false, announce: false });
      }
      if (state.activeProject) {
        var p = getProject(state.activeProject);
        if (p) populateModal(p, true);
      }

      if (opts.persist !== false) {
        try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
      }
    }

    /* ---------------- Toast ---------------- */
    function showToast(msg) {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add('is-visible');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(function () { toast.classList.remove('is-visible'); }, 2600);
    }

    /* ---------------- CV links & email links ---------------- */
    $$('[data-cv-link]').forEach(function (a) {
      a.setAttribute('href', cvHref(state.lang));
      a.setAttribute('download', '');
    });
    $$('[data-email-link]').forEach(function (a) {
      a.setAttribute('href', 'mailto:' + EMAIL);
    });
    var emailText = $('#emailLink');
    if (emailText) emailText.textContent = EMAIL;

    /* ---------------- Mobile menu ---------------- */
    function updateMenuAria() {
      if (!menuToggle) return;
      menuToggle.setAttribute('aria-label', t(menuOpen ? 'a11y.closeMenu' : 'a11y.openMenu'));
      menuToggle.setAttribute('aria-expanded', String(menuOpen));
    }

    function openMenu() {
      if (!mobileMenu || !menuToggle) return;
      menuOpen = true;
      mobileMenu.classList.add('is-open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      updateMenuAria();
      var first = $('.mobile-nav a', mobileMenu);
      if (first) {
        window.requestAnimationFrame(function () { if (menuOpen) first.focus({ preventScroll: true }); });
      }
    }

    function closeMenu(restoreFocus) {
      if (!menuOpen) return;
      menuOpen = false;
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      if (!modal || !modal.classList.contains('is-open')) document.body.classList.remove('is-locked');
      updateMenuAria();
      if (restoreFocus && menuToggle) menuToggle.focus({ preventScroll: true });
    }

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', function () {
        if (menuOpen) closeMenu(true); else openMenu();
      });
      $$('[data-mobile-link]', mobileMenu).forEach(function (a) {
        a.addEventListener('click', function () { closeMenu(false); });
      });
    }

    /* ---------------- Deep links, clipboard & lightbox helpers ---------------- */
    function pad2(n) { return (n < 10 ? '0' : '') + n; }

    function updateDocumentTitle(lang) {
      lang = lang || state.lang;
      var base = t('meta.title', lang);
      var p = state.activeProject ? getProject(state.activeProject) : null;
      document.title = p ? p.title + ' — ' + base : base;
    }

    var CASE_HASH_RE = /^#case\/([A-Za-z0-9_-]+)$/;
    function caseIdFromHash() {
      var m = CASE_HASH_RE.exec(window.location.hash || '');
      if (!m) return null;
      var id = m[1];
      try { id = decodeURIComponent(id); } catch (e) { /* keep raw */ }
      var p = getProject(id);
      return p ? p.id : null;
    }

    function pushCaseEntry(id) {
      try {
        window.history.pushState({ mbCase: id }, '', '#case/' + encodeURIComponent(id));
        return true;
      } catch (e) {
        try {
          window.location.hash = 'case/' + encodeURIComponent(id);
          return true;
        } catch (e2) { return false; }
      }
    }

    function clearCaseEntry() {
      try {
        window.history.replaceState(null, '', window.location.href.split('#')[0]);
        return true;
      } catch (e) { return false; }
    }

    function syncCaseFromLocation() {
      if (!modal) return;
      var id = caseIdFromHash();
      if (id) {
        if (modal.classList.contains('is-open') && state.activeProject === id) return;
        caseHistoryPushed = false;
        openCase(id, { fromHistory: true });
      } else {
        caseHistoryPushed = false;
        if (modal.classList.contains('is-open')) closeCase({ fromHistory: true });
      }
    }

    function copyToClipboard(text, done) {
      var finish = function (ok) { if (typeof done === 'function') done(!!ok); };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        finish(ok);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { finish(true); }, fallback);
      } else {
        fallback();
      }
    }

    function caseShareUrl() {
      if (!state.activeProject) return '';
      return window.location.href.split('#')[0] + '#case/' + encodeURIComponent(state.activeProject);
    }

    function copyCaseLink() {
      if (!state.activeProject) return;
      copyToClipboard(caseShareUrl(), function (ok) {
        if (ok) {
          showToast(t('modal.linkCopied'));
          if (copyLinkBtn) {
            copyLinkBtn.classList.add('is-copied');
            copyLinkBtn.setAttribute('aria-label', t('modal.linkCopied'));
            var use = copyLinkBtn.querySelector('use');
            if (use) use.setAttribute('href', '#i-check');
            window.clearTimeout(caseCopyTimer);
            caseCopyTimer = window.setTimeout(function () {
              if (!copyLinkBtn) return;
              copyLinkBtn.classList.remove('is-copied');
              copyLinkBtn.setAttribute('aria-label', t('modal.copyLink'));
              var u = copyLinkBtn.querySelector('use');
              if (u) u.setAttribute('href', '#i-link');
            }, 2200);
          }
        } else {
          showToast(t('modal.linkFail'));
        }
      });
    }

    function renderLightbox() {
      if (!lightboxOpen) return;
      var p = getProject(state.activeProject);
      if (!p || !p.gallery || !p.gallery.length) return;
      var g = p.gallery;
      var len = g.length;
      var i = ((state.galleryIndex % len) + len) % len;
      var item = g[i];
      var lang = state.lang;
      if (lightboxImg) {
        lightboxImg.src = item.src;
        lightboxImg.alt = pick(item.alt, lang);
      }
      if (lightboxCaption) lightboxCaption.textContent = pick(item.caption, lang);
      if (lightboxCount) lightboxCount.textContent = pad2(i + 1) + ' / ' + pad2(len);
      if (lightboxPrev) lightboxPrev.hidden = len < 2;
      if (lightboxNext) lightboxNext.hidden = len < 2;
    }

    function openLightbox() {
      if (!lightbox || lightboxOpen) return;
      var p = getProject(state.activeProject);
      if (!p || !p.gallery || !p.gallery.length) return;
      lightboxReturnFocus = document.activeElement && typeof document.activeElement.focus === 'function' ? document.activeElement : null;
      window.clearTimeout(lightboxTimer);
      lightboxOpen = true;
      renderLightbox();
      lightbox.hidden = false;
      void lightbox.offsetWidth; // reflow so the opening transition plays
      lightbox.classList.add('is-open');
      if (lightboxCloseBtn) {
        try { lightboxCloseBtn.focus({ preventScroll: true }); } catch (e) { lightboxCloseBtn.focus(); }
      }
    }

    function closeLightbox(opts) {
      opts = opts || {};
      if (!lightboxOpen) return;
      lightboxOpen = false;
      if (lightbox) lightbox.classList.remove('is-open');
      window.clearTimeout(lightboxTimer);
      lightboxTimer = window.setTimeout(function () {
        if (!lightboxOpen && lightbox) lightbox.hidden = true;
      }, reducedMotion.matches ? 0 : 260);
      var rf = lightboxReturnFocus;
      lightboxReturnFocus = null;
      if (opts.restore !== false && rf && document.contains(rf) && typeof rf.focus === 'function') {
        try { rf.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
    }

    /* ---------------- Modal ---------------- */
    function setGallery(index) {
      var p = getProject(state.activeProject);
      if (!p || !p.gallery || !p.gallery.length) return;
      var g = p.gallery;
      var len = g.length;
      var i = ((index % len) + len) % len;
      state.galleryIndex = i;
      var item = g[i];
      var lang = state.lang;

      galleryMain.src = item.src;
      galleryMain.alt = pick(item.alt, lang);
      galleryCaption.textContent = pick(item.caption, lang);

      var thumbs = $$('.gallery-thumb', galleryThumbs);
      thumbs.forEach(function (b, idx) {
        var on = idx === i;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });

      var activeThumb = thumbs[i];
      if (activeThumb && galleryThumbs.scrollWidth > galleryThumbs.clientWidth) {
        var contRect = galleryThumbs.getBoundingClientRect();
        var thumbRect = activeThumb.getBoundingClientRect();
        var delta = (thumbRect.left + thumbRect.width / 2) - (contRect.left + contRect.width / 2);
        var maxScroll = galleryThumbs.scrollWidth - galleryThumbs.clientWidth;
        var targetLeft = galleryThumbs.scrollLeft + delta;
        if (isRtl()) targetLeft = Math.max(-maxScroll, Math.min(0, targetLeft));
        else targetLeft = Math.max(0, Math.min(maxScroll, targetLeft));
        try {
          galleryThumbs.scrollTo({ left: targetLeft, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
        } catch (err) {
          galleryThumbs.scrollLeft = targetLeft;
        }
      }
      if (lightboxOpen) renderLightbox();
    }

    function populateModal(p, keepGalleryIndex) {
      var lang = state.lang;
      var c = pick(p.case, lang);
      var card = pick(p.card, lang);

      modalHero.innerHTML = projectArt(p, lang);
      modalMeta.innerHTML =
        '<span class="modal-cat">' + t('work.cat_' + p.cat, lang) + '</span>' +
        '<span class="modal-meta-item">' + pick(p.meta, lang) + '</span>';
      modalTitle.textContent = p.title;
      modalTagline.textContent = c.tagline || card.tagline;
      modalChallenge.textContent = c.challenge;
      modalBuilt.textContent = c.built;
      modalOutcome.textContent = c.outcome;
      modalHighlights.innerHTML = c.highlights.map(function (h) { return '<li>' + h + '</li>'; }).join('');
      modalStack.innerHTML = p.stack.map(function (s) { return '<span>' + s + '</span>'; }).join('');
      modalRole.textContent = c.role;
      modalYear.textContent = pick(p.meta, lang);
      modalLinks.innerHTML = (p.links || []).map(function (l) { return linkHTML(l, lang); }).join('');
      modalNote.textContent = c.note || '';

      if (p.gallery && p.gallery.length) {
        modalGalleryWrap.hidden = false;
        galleryThumbs.innerHTML = p.gallery.map(function (g, i) {
          return '<button type="button" class="gallery-thumb" data-gallery-index="' + i + '" aria-label="' + escAttr(pick(g.alt, lang)) + '" aria-pressed="false">' +
            '<img src="' + g.src + '" alt="" loading="lazy"></button>';
        }).join('');
        galleryNavBtns.forEach(function (b) { if (b) b.hidden = p.gallery.length < 2; });
        setGallery(keepGalleryIndex ? Math.min(state.galleryIndex, p.gallery.length - 1) : 0);
      } else {
        if (lightboxOpen) closeLightbox({ restore: false });
        modalGalleryWrap.hidden = true;
        galleryThumbs.innerHTML = '';
        galleryMain.removeAttribute('src');
        galleryMain.alt = '';
        state.galleryIndex = 0;
      }
    }

    function openCase(id, opts) {
      opts = opts || {};
      var p = getProject(id);
      if (!p || !modal) return;
      var wasOpen = modal.classList.contains('is-open');
      if (!wasOpen) {
        lastFocused = document.activeElement && typeof document.activeElement.focus === 'function' ? document.activeElement : null;
      }
      state.activeProject = id;
      populateModal(p, false);
      modalPanel.scrollTop = 0;
      if (!wasOpen) {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('is-locked');
      }
      updateDocumentTitle();
      if (!opts.fromHistory) {
        var sameHash = window.location.hash === '#case/' + encodeURIComponent(id);
        if (!sameHash && pushCaseEntry(id)) caseHistoryPushed = true;
      }
      // Move focus into the dialog once it is rendered (rAF + short fallback)
      var idToOpen = id;
      var focusClose = function () {
        if (state.activeProject === idToOpen && modal.classList.contains('is-open') && modalCloseBtn && !modalShell.contains(document.activeElement)) {
          modalCloseBtn.focus({ preventScroll: true });
        }
      };
      window.requestAnimationFrame(focusClose);
      window.setTimeout(focusClose, 90);
    }

    function closeCase(opts) {
      opts = opts || {};
      if (!modal || !modal.classList.contains('is-open')) return;
      if (lightboxOpen) closeLightbox({ restore: false });
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      state.activeProject = null;
      if (!menuOpen) document.body.classList.remove('is-locked');
      updateDocumentTitle();
      window.clearTimeout(caseCopyTimer);
      if (copyLinkBtn) {
        copyLinkBtn.classList.remove('is-copied');
        copyLinkBtn.setAttribute('aria-label', t('modal.copyLink'));
        var copyUse = copyLinkBtn.querySelector('use');
        if (copyUse) copyUse.setAttribute('href', '#i-link');
      }
      var target = lastFocused;
      lastFocused = null;
      if (target && document.contains(target)) {
        try { target.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
      if (!opts.fromHistory) {
        if (caseHistoryPushed) {
          caseHistoryPushed = false;
          try { window.history.back(); } catch (e) { /* ignore */ }
        } else if (CASE_HASH_RE.test(window.location.hash || '')) {
          if (!clearCaseEntry()) {
            try { window.location.hash = ''; } catch (e2) { /* ignore */ }
          }
        }
      }
    }

    function trapFocus(e, root) {
      var focusable = $$('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
        .filter(function (el) { return el.getClientRects().length > 0; });
      if (!focusable.length) { e.preventDefault(); return; }
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      var active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !root.contains(active)) { e.preventDefault(); last.focus(); }
      } else if (active === last || !root.contains(active)) {
        e.preventDefault(); first.focus();
      }
    }

    if (grid) {
      grid.addEventListener('click', function (e) {
        var trigger = e.target.closest ? e.target.closest('[data-open-case]') : null;
        if (trigger && grid.contains(trigger)) openCase(trigger.getAttribute('data-open-case'));
      });
    }

    if (modal) {
      modal.addEventListener('click', function (e) {
        var closer = e.target.closest ? e.target.closest('[data-modal-close]') : null;
        if (closer) closeCase();
      });
    }

    if (copyLinkBtn) copyLinkBtn.addEventListener('click', copyCaseLink);
    if (galleryZoom) galleryZoom.addEventListener('click', openLightbox);
    if (galleryMain) galleryMain.addEventListener('click', openLightbox);

    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        var closer = e.target.closest ? e.target.closest('[data-lightbox-close]') : null;
        if (closer) closeLightbox();
      });
    }
    if (lightboxPrev) lightboxPrev.addEventListener('click', function () { setGallery(state.galleryIndex - 1); });
    if (lightboxNext) lightboxNext.addEventListener('click', function () { setGallery(state.galleryIndex + 1); });

    if (galleryPrev) galleryPrev.addEventListener('click', function () { setGallery(state.galleryIndex - 1); });
    if (galleryNext) galleryNext.addEventListener('click', function () { setGallery(state.galleryIndex + 1); });
    if (galleryThumbs) {
      galleryThumbs.addEventListener('click', function (e) {
        var thumb = e.target.closest ? e.target.closest('[data-gallery-index]') : null;
        if (!thumb) return;
        setGallery(parseInt(thumb.getAttribute('data-gallery-index'), 10) || 0);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (lightboxOpen) {
        if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); closeLightbox(); return; }
        if (e.key === 'Tab') { trapFocus(e, lightboxShell || lightbox); return; }
        if (state.activeProject) {
          var lp = getProject(state.activeProject);
          if (lp && lp.gallery && lp.gallery.length > 1) {
            var lstep = e.key === 'ArrowLeft' ? (isRtl() ? 1 : -1) : (e.key === 'ArrowRight' ? (isRtl() ? -1 : 1) : 0);
            if (lstep) { e.preventDefault(); setGallery(state.galleryIndex + lstep); }
          }
        }
        return;
      }
      if (modal && modal.classList.contains('is-open')) {
        if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); closeCase(); return; }
        if (e.key === 'Tab') { trapFocus(e, modalShell); return; }
        if (state.activeProject) {
          var p = getProject(state.activeProject);
          if (p && p.gallery && p.gallery.length > 1) {
            var gstep = e.key === 'ArrowLeft' ? (isRtl() ? 1 : -1) : (e.key === 'ArrowRight' ? (isRtl() ? -1 : 1) : 0);
            if (gstep) { e.preventDefault(); setGallery(state.galleryIndex + gstep); }
          }
        }
        return;
      }
      if (menuOpen && (e.key === 'Escape' || e.key === 'Esc')) {
        e.preventDefault();
        closeMenu(true);
      }
    });

    /* ---------------- Filters ---------------- */
    if (grid) {
      var liveRegion = document.createElement('p');
      liveRegion.id = 'filterStatus';
      liveRegion.className = 'sr-only';
      liveRegion.setAttribute('role', 'status');
      liveRegion.setAttribute('aria-live', 'polite');
      grid.parentNode.insertBefore(liveRegion, grid);

      $$('.filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyFilter(grid, btn.getAttribute('data-filter'), { animate: true, announce: true });
        });
      });
    }

    /* ---------------- Marquee ---------------- */
    function renderMarquee() {
      if (!marqueeTrack) return;
      var items = (data.MARQUEE || []).map(function (x) {
        return '<span class="marquee-item">' + x + '</span>';
      }).join('');
      marqueeTrack.innerHTML =
        '<div class="marquee-group">' + items + '</div>' +
        '<div class="marquee-group" aria-hidden="true">' + items + '</div>';
    }
    renderMarquee();

    /* ---------------- Reveal on scroll ---------------- */
    function initReveal() {
      var els = $$('.reveal');
      if (!('IntersectionObserver' in window) || reducedMotion.matches) {
        els.forEach(function (el) { el.classList.add('in'); });
        return;
      }
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            obs.unobserve(en.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -7% 0px' });
      els.forEach(function (el) { obs.observe(el); });
    }

    /* ---------------- Count-up stats ---------------- */
    function initCounters() {
      if (!stats) return;
      var run = function () {
        $$('[data-count]', stats).forEach(function (el) {
          var target = parseInt(el.getAttribute('data-count'), 10);
          if (isNaN(target)) return;
          if (reducedMotion.matches) { el.textContent = String(target); return; }
          var duration = 1500;
          var start = null;
          var step = function (ts) {
            if (start === null) start = ts;
            var p = Math.min(1, (ts - start) / duration);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) window.requestAnimationFrame(step);
            else el.textContent = String(target);
          };
          el.textContent = '0';
          window.requestAnimationFrame(step);
        });
      };
      if (!('IntersectionObserver' in window)) { run(); return; }
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { run(); obs.disconnect(); }
        });
      }, { threshold: 0.3 });
      obs.observe(stats);
    }

    /* ---------------- Active nav link ---------------- */
    function initNavSpy() {
      var links = $$('.desktop-nav a[data-nav]');
      if (!links.length || !('IntersectionObserver' in window)) return;
      var sections = links.map(function (l) { return document.getElementById(l.getAttribute('data-nav')); })
        .filter(function (s) { return !!s; });
      var setActive = function (id) {
        links.forEach(function (l) {
          var on = l.getAttribute('data-nav') === id;
          l.classList.toggle('is-active', on);
          if (on) l.setAttribute('aria-current', 'location');
          else l.removeAttribute('aria-current');
        });
      };
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) setActive(en.target.id);
        });
      }, { rootMargin: '-38% 0px -58% 0px', threshold: 0 });
      sections.forEach(function (s) { spy.observe(s); });
    }

    /* ---------------- Local time in Oujda ---------------- */
    function updateClock() {
      if (!localTimeEl) return;
      var now = new Date();
      var time = '';
      var tz = 'UTC+1';
      try {
        time = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Casablanca', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
        }).format(now);
        try {
          var parts = new Intl.DateTimeFormat('en-US', {
            timeZone: 'Africa/Casablanca', timeZoneName: 'shortOffset'
          }).formatToParts(now);
          var tzName = '';
          parts.forEach(function (p) { if (p.type === 'timeZoneName') tzName = p.value; });
          // Handle both "GMT+1" and "UTC+1" formats
          var m = tzName.match(/(?:GMT|UTC)([+-])(\d{1,2})(?::(\d{2}))?/i);
          if (m) {
            tz = 'UTC' + m[1] + parseInt(m[2], 10) + (m[3] && m[3] !== '00' ? ':' + m[3] : '');
          } else if (/^(?:GMT|UTC)$/i.test(tzName)) {
            tz = 'UTC+0';
          }
        } catch (err2) { /* keep default */ }
      } catch (err) {
        try { time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e2) { time = '--:--'; }
      }
      localTimeEl.textContent = time;
      var tzEl = $('.local-time .tz');
      if (tzEl) tzEl.textContent = tz;
    }

    /* ---------------- Copy email ---------------- */
    function copyEmail() {
      copyToClipboard(EMAIL, function (ok) {
        if (ok) {
          copyEmailBtn.classList.add('is-copied');
          copyEmailBtn.setAttribute('aria-label', t('contact.copied'));
          showToast(t('contact.copied'));
          window.clearTimeout(copyTimer);
          copyTimer = window.setTimeout(function () {
            copyEmailBtn.classList.remove('is-copied');
            copyEmailBtn.setAttribute('aria-label', t('contact.copyEmail'));
          }, 2200);
        } else {
          showToast(t('contact.copyFail'));
        }
      });
    }
    if (copyEmailBtn) copyEmailBtn.addEventListener('click', copyEmail);

    /* ---------------- Contact form (mailto, no backend) ---------------- */
    var fieldList = [];
    function makeField(inputId, errorId, key, validate) {
      var input = $('#' + inputId);
      var error = $('#' + errorId);
      if (!input || !error) return;
      fieldList.push({
        input: input,
        box: input.closest('.field'),
        error: error,
        key: key,
        validate: validate
      });
    }
    makeField('formName', 'nameError', 'form.errName', function (v) { return v.trim().length >= 2; });
    makeField('formEmail', 'emailError', 'form.errEmail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); });
    makeField('formMessage', 'messageError', 'form.errMessage', function (v) { return v.trim().length >= 10; });

    function clearFormState() {
      fieldList.forEach(function (f) {
        f.box.classList.remove('has-error');
        f.input.removeAttribute('aria-invalid');
        f.error.textContent = '';
      });
      if (formStatus) {
        formStatus.textContent = '';
        formStatus.classList.remove('is-error');
      }
    }

    function validateField(f) {
      var ok = f.validate(f.input.value);
      f.box.classList.toggle('has-error', !ok);
      if (ok) f.input.removeAttribute('aria-invalid');
      else f.input.setAttribute('aria-invalid', 'true');
      f.error.textContent = ok ? '' : t(f.key);
      return ok;
    }

    fieldList.forEach(function (f) {
      f.input.addEventListener('input', function () {
        if (f.box.classList.contains('has-error')) validateField(f);
        if (formStatus) { formStatus.textContent = ''; formStatus.classList.remove('is-error'); }
      });
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var firstInvalid = null;
        var valid = true;
        fieldList.forEach(function (f) {
          if (!validateField(f)) {
            valid = false;
            if (!firstInvalid) firstInvalid = f.input;
          }
        });
        if (!valid) {
          if (formStatus) { formStatus.textContent = ''; formStatus.classList.remove('is-error'); }
          if (firstInvalid) firstInvalid.focus();
          return;
        }
        var name = $('#formName').value.trim();
        var email = $('#formEmail').value.trim();
        var companyEl = $('#formCompany');
        var company = companyEl ? companyEl.value.trim() : '';
        var message = $('#formMessage').value.trim();

        var subject = t('form.mailSubject') + ' — ' + name;
        var lines = [
          t('form.mailFrom') + ' : ' + name,
          t('form.mailEmail') + ' : ' + email
        ];
        if (company) lines.push(t('form.mailCompany') + ' : ' + company);
        lines.push('', message);
        var href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));

        var link = document.createElement('a');
        link.href = href;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        if (formStatus) {
          formStatus.classList.remove('is-error');
          formStatus.textContent = t('form.success');
        }
      });
    }

    /* ---------------- Header, scroll progress, back-to-top ---------------- */
    var ticking = false;
    function updateOnScroll() {
      ticking = false;
      var y = window.pageYOffset || doc.scrollTop || 0;
      var max = doc.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.max(0, Math.min(1, y / max)) : 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (scrollBar) scrollBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (toTop) toTop.classList.toggle('is-visible', y > 720);
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      onScroll();
      if (window.innerWidth > 1040 && menuOpen) closeMenu(false);
    }, { passive: true });

    if (toTop) {
      toTop.addEventListener('click', function () {
        try { window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' }); }
        catch (e) { window.scrollTo(0, 0); }
      });
    }

    /* ---------------- Hero pointer glow ---------------- */
    if (hero && heroGlow && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      hero.addEventListener('pointermove', function (e) {
        if (reducedMotion.matches) return;
        var r = hero.getBoundingClientRect();
        heroGlow.style.transform = 'translate(' + (e.clientX - r.left) + 'px,' + (e.clientY - r.top) + 'px) translate(-50%,-50%)';
      }, { passive: true });
    }

    /* ---------------- Language buttons ---------------- */
    $$('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang-btn');
        if (lang === state.lang) return;
        setLang(lang);
      });
    });

    /* ---------------- Deep links (history) ---------------- */
    window.addEventListener('popstate', syncCaseFromLocation);
    window.addEventListener('hashchange', syncCaseFromLocation);

    /* ---------------- Initial paint ---------------- */
    state.lang = detectLang();
    setLang(state.lang, { persist: false });
    syncCaseFromLocation();
    initReveal();
    initCounters();
    initNavSpy();
    updateClock();
    window.setInterval(updateClock, 15000);
    updateOnScroll();
    // Make sure elements already in view are revealed once observers have run
    window.setTimeout(function () {
      $$('.reveal').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) el.classList.add('in');
      });
    }, 60);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
