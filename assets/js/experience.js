/* ==========================================================================
   Mohammed Basraoui — Portfolio
   experience.js — systems console, live QA audit, command palette & tour
   Loaded after main.js. Everything runs client-side, including from file://.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var data = window.MB_DATA || {};
  var dict = window.MB_I18N || { en: {}, fr: {}, ar: {} };
  var EMAIL = data.EMAIL || 'basraoui.mohammed1997@gmail.com';
  var PHONE = data.PHONE || '+212 6 80 23 93 70';
  var PHONE_HREF = data.PHONE_HREF || 'tel:+212680239370';
  var WHATSAPP = data.WHATSAPP || '212680239370';
  var VCARD = data.VCARD || 'assets/docs/Mohammed-Basraoui.vcf';
  var CV = data.CV || { en: 'assets/docs/Mohammed-Basraoui-CV.pdf', fr: 'assets/docs/Mohammed-Basraoui-CV-FR.pdf' };
  var PROJECTS = data.PROJECTS || [];
  var reducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var docEl = document.documentElement;

  /* ========================================================================
     Shared helpers
     ======================================================================== */
  function currentLang() {
    var l = docEl.getAttribute('data-lang') || docEl.lang || 'en';
    return dict[l] ? l : 'en';
  }
  function t(key, vars) {
    return window.mbTF ? window.mbTF(key, vars || {}, currentLang()) : key;
  }
  function pick(obj, lang) {
    if (!obj) return '';
    return obj[lang] != null ? obj[lang] : (obj.en != null ? obj.en : '');
  }
  function isRtl() { return currentLang() === 'ar'; }
  function cvHref(lang) { return CV[lang] || CV.en; }
  /* Language names as written in their own language (for the shell reset note). */
  var LANG_LABELS = { en: 'English', fr: 'français', ar: 'العربية' };
  var LANG_CYCLE = ['en', 'fr', 'ar'];
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function normalize(str) {
    var s = String(str == null ? '' : str).toLowerCase();
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/\s+/g, ' ').trim();
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function prefersReduced() { return !!reducedMotion.matches; }
  function scrollBehavior() { return prefersReduced() ? 'auto' : 'smooth'; }
  function findProject(id) {
    var key = normalize(id);
    for (var i = 0; i < PROJECTS.length; i++) {
      if (normalize(PROJECTS[i].id) === key) return PROJECTS[i];
    }
    return null;
  }

  /* ---------------- Toast ---------------- */
  var toastEl = $('#toast');
  var toastTimer = 0;
  function toast(msg) {
    if (!toastEl || !msg) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('is-visible'); }, 2800);
  }

  /* ---------------- Clipboard ---------------- */
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function copyText(text, done) {
    function finish(ok) { if (typeof done === 'function') done(!!ok); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { finish(true); }, function () { finish(fallbackCopy(text)); });
    } else {
      finish(fallbackCopy(text));
    }
  }

  /* ---------------- CV & contact card download ---------------- */
  function downloadHref(href) {
    var a = document.createElement('a');
    a.href = href;
    a.download = '';
    a.style.display = 'none';
    document.body.appendChild(a);
    try { a.click(); } catch (e) { /* ignore */ }
    window.setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 0);
  }
  function downloadCV(lang) {
    var key = (lang === 'fr' || lang === 'ar') ? lang : 'en';
    var href = cvHref(key);
    downloadHref(href);
    if (key === 'ar' && !CV.ar) toast(t('con.cv.arFallback'));
    else toast(t('con.cv.downloading', { file: href.split('/').pop() }));
  }
  function downloadVCard() {
    downloadHref(VCARD);
    toast(t('con.cv.downloading', { file: VCARD.split('/').pop() }));
  }
  function whatsappUrl() {
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t('contact.whatsappPrefill'));
  }

  /* ---------------- Section navigation ---------------- */
  function goToSection(id, focusHeading) {
    var el = document.getElementById(id);
    if (!el) return false;
    if (id === 'top') window.scrollTo({ top: 0, left: 0, behavior: scrollBehavior() });
    else el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    if (focusHeading) {
      var target = el.querySelector('.section-title, h1, h2') || el;
      // Headings are not focusable by default, so focus() would silently fail
      // and leave keyboard users on <body>. Make the heading a programmatic
      // focus target (-1 keeps it out of the Tab order).
      if (!target.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) {
        target.setAttribute('tabindex', '-1');
      }
      try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
    }
    return true;
  }

  /* ---------------- Body scroll lock (shared with main.js) ---------------- */
  function anyLayerOpen() {
    return !!$('#projectModal.is-open') || !!$('#mobileMenu.is-open') || !!(paletteState && paletteState.open) || !!(shortcutsState && shortcutsState.open);
  }
  function unlockBodyIfFree() {
    if (!anyLayerOpen()) document.body.classList.remove('is-locked');
  }

  /* ========================================================================
     SYSTEMS CONSOLE — tabs
     ======================================================================== */
  var consoleTabs = $$('[data-console-tab]');
  var consoleWindow = $('.console-window');

  function setConsoleTab(name, opts) {
    opts = opts || {};
    consoleTabs.forEach(function (btn) {
      var on = btn.getAttribute('data-console-tab') === name;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (name === 'audit' && !auditState.started) {
      auditState.started = true;
      runAudit();
    }
  }

  function onTablistKey(e) {
    if (!consoleTabs.length) return;
    var idx = -1;
    for (var i = 0; i < consoleTabs.length; i++) {
      if (consoleTabs[i].getAttribute('aria-selected') === 'true') { idx = i; break; }
    }
    var next = -1;
    if (e.key === 'ArrowDown' || e.key === (isRtl() ? 'ArrowLeft' : 'ArrowRight')) next = (idx + 1) % consoleTabs.length;
    else if (e.key === 'ArrowUp' || e.key === (isRtl() ? 'ArrowRight' : 'ArrowLeft')) next = (idx - 1 + consoleTabs.length) % consoleTabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = consoleTabs.length - 1;
    if (next === -1) return;
    e.preventDefault();
    var target = consoleTabs[next];
    setConsoleTab(target.getAttribute('data-console-tab'));
    target.focus();
  }

  function scrollConsoleIntoView() {
    if (!consoleWindow) return;
    consoleWindow.scrollIntoView({ behavior: scrollBehavior(), block: 'center' });
  }

  function launchAudit(opts) {
    opts = opts || {};
    if (!auditState.started) auditState.started = true;
    setConsoleTab('audit');
    runAudit({ force: true });
    if (opts.scroll !== false) scrollConsoleIntoView();
  }

  /* ========================================================================
     TERMINAL
     ======================================================================== */
  var tLog = $('#terminalLog');
  var tForm = $('#terminalForm');
  var tInput = $('#terminalInput');
  var tHistory = [];
  var tHistIndex = -1;
  var tDraft = '';

  function tPrint(html, cls) {
    if (!tLog) return;
    var div = document.createElement('div');
    div.className = 't-line' + (cls ? ' ' + cls : '');
    div.innerHTML = html;
    tLog.appendChild(div);
    tLog.scrollTop = tLog.scrollHeight;
  }
  function tBlank() { tPrint('&nbsp;'); }

  function tEcho(raw) {
    tPrint(
      '<span class="tp-user">' + esc(t('console.promptUser')) + '</span>' +
      '<span class="tp-at">@</span>' +
      '<span class="tp-host">' + esc(t('console.promptHost')) + '</span>' +
      '<span class="tp-path">:~</span><span class="tp-sign">$</span> ' +
      '<span class="t-arg">' + esc(raw) + '</span>',
      't-cmd'
    );
  }

  function printBoot(withLangNote) {
    if (!tLog) return;
    tLog.innerHTML = '';
    tPrint(esc(t('console.boot1')), 't-boot');
    tPrint(esc(t('console.boot2')), 't-dim');
    tPrint(esc(t('console.boot3')), 't-dim');
    if (withLangNote) {
      tBlank();
      tPrint(esc(t('console.langReset', { lang: LANG_LABELS[currentLang()] || currentLang() })), 't-ok');
    }
  }

  function tPushHistory(raw) {
    if (!raw) return;
    if (tHistory[tHistory.length - 1] !== raw) tHistory.push(raw);
    if (tHistory.length > 80) tHistory.shift();
    tHistIndex = -1;
    tDraft = '';
  }

  var CMD_ALIAS = {
    'help': 'help', 'aide': 'help', '?': 'help', 'مساعدة': 'help', 'اوامر': 'help', 'أوامر': 'help',
    'whoami': 'whoami', 'qui': 'whoami', 'من': 'whoami', 'من-أنا': 'whoami',
    'about': 'about', 'apropos': 'about', 'نبذة': 'about', 'عني': 'about',
    'projects': 'projects', 'projets': 'projects', 'ls': 'projects', 'مشاريع': 'projects', 'اعمال': 'projects', 'أعمال': 'projects',
    'project': 'project', 'مشروع': 'project',
    'open': 'open', 'افتح': 'open', 'إفتح': 'open',
    'go': 'go', 'cd': 'go', 'اذهب': 'go', 'إذهب': 'go', 'انتقل': 'go',
    'skills': 'skills', 'competences': 'skills', 'مهارات': 'skills',
    'experience': 'experience', 'parcours': 'experience', 'خبرة': 'experience', 'تجربة': 'experience',
    'education': 'education', 'formation': 'education', 'تعليم': 'education', 'تكوين': 'education',
    'certs': 'certs', 'certifications': 'certs', 'شهادات': 'certs',
    'contact': 'contact', 'تواصل': 'contact', 'اتصال': 'contact', 'إتصال': 'contact',
    'email': 'email', 'mail': 'email', 'بريد': 'email', 'ايميل': 'email',
    'cv': 'cv', 'سيرة': 'cv',
    'lang': 'lang', 'langue': 'lang', 'لغة': 'lang',
    'audit': 'audit', 'تدقيق': 'audit',
    'tour': 'tour', 'visite': 'tour', 'جولة': 'tour',
    'clear': 'clear', 'effacer': 'clear', 'cls': 'clear', 'مسح': 'clear',
    'sudo': 'sudo'
  };

  var GO_ALIASES = {
    'work': 'work', 'projects': 'work', 'project': 'work', 'projets': 'work', 'realisations': 'work', 'portfolio': 'work', 'أعمال': 'work', 'اعمال': 'work', 'مشاريع': 'work',
    'about': 'about', 'apropos': 'about', 'profil': 'about', 'profile': 'about', 'نبذة': 'about', 'عني': 'about',
    'experience': 'experience', 'experiences': 'experience', 'parcours': 'experience', 'خبرة': 'experience', 'تجربة': 'experience',
    'expertise': 'expertise', 'expertises': 'expertise', 'skills': 'expertise', 'competences': 'expertise', 'skill': 'expertise', 'مهارات': 'expertise', 'كفاءات': 'expertise',
    'console': 'console', 'terminal': 'console', 'system': 'console', 'systems': 'console', 'طرفية': 'console', 'وحدة': 'console',
    'contact': 'contact', 'تواصل': 'contact', 'اتصال': 'contact', 'إتصال': 'contact',
    'top': 'top', 'home': 'top', 'accueil': 'top', 'debut': 'top', 'start': 'top', 'اعلى': 'top', 'أعلى': 'top', 'بداية': 'top', 'رئيسية': 'top'
  };

  function cmdHelp() {
    tBlank();
    tPrint(esc(t('con.help.title')), 't-title');
    var rows = [
      ['help · aide · ?', 'help'],
      ['whoami · qui', 'whoami'],
      ['projects · ls · projets', 'projects'],
      ['project <id>', 'project'],
      ['open <id>', 'open'],
      ['skills · competences', 'skills'],
      ['experience · parcours', 'experience'],
      ['education · formation', 'education'],
      ['certs · certifications', 'certs'],
      ['contact', 'contact'],
      ['email', 'email'],
      ['cv [en|fr|ar]', 'cv'],
      ['lang [en|fr|ar]', 'lang'],
      ['audit', 'audit'],
      ['tour', 'tour'],
      ['go <section>', 'go'],
      ['clear · effacer', 'clear'],
      ['sudo hire-me', 'hire']
    ];
    rows.forEach(function (r) {
      tPrint('<span class="t-key t-pad">' + esc(r[0]) + '</span><span>' + esc(t('con.help.' + r[1])) + '</span>');
    });
    tPrint(esc(t('con.help.tip')), 't-dim');
  }

  function cmdWhoami() {
    tBlank();
    tPrint('<span class="t-title">Mohammed Basraoui</span> <span class="t-dim">— ' + esc(t('hero.role')) + '</span>');
    tPrint('<span class="t-key t-pad">' + esc(t('con.about.based')) + '</span><span>' + esc(t('hero.loc')) + '</span>');
    tPrint('<span class="t-key t-pad">' + esc(t('con.about.now')) + '</span><span>' + esc(t('hero.current')) + '</span>');
    tPrint('<span class="t-dim">' + esc(t('con.about.stats')) + '</span>');
  }

  function cmdAbout() {
    tBlank();
    tPrint(esc(t('about.lead')), 't-value');
    ['about.p1', 'about.p2', 'about.p3'].forEach(function (k) { tPrint(esc(t(k))); });
    tBlank();
    tPrint('<span class="t-key t-pad">' + esc(t('about.glance.currentLabel')) + '</span><span>' + esc(t('about.glance.currentValue')) + '</span>');
    tPrint('<span class="t-key t-pad">' + esc(t('about.glance.basedLabel')) + '</span><span>' + esc(t('about.glance.basedValue')) + '</span>');
    tPrint('<span class="t-key t-pad">' + esc(t('about.glance.langLabel')) + '</span><span>' + esc(t('about.glance.langValue')) + '</span>');
    tPrint('<span class="t-key t-pad">' + esc(t('about.glance.eduLabel')) + '</span><span>' + esc(t('about.glance.eduValue')) + '</span>');
  }

  function cmdProjects() {
    var lang = currentLang();
    tBlank();
    tPrint(esc(t('con.projects.title')), 't-title');
    PROJECTS.forEach(function (p) {
      var card = p.card[lang] || p.card.en;
      tPrint('<span class="t-key">' + esc(p.id) + '</span>  <span class="t-value">' + esc(p.title) + '</span>  <span class="t-dim">· ' + esc(p.meta[lang] || p.meta.en) + '</span>');
      tPrint('  <span class="t-dim">' + esc(card.proof) + '</span>');
    });
    tPrint(esc(t('con.projects.hint')), 't-dim');
  }

  function cmdProject(arg) {
    if (!arg) { tPrint(esc(t('con.project.usage')), 't-warn'); return; }
    var p = findProject(arg);
    if (!p) { tPrint(esc(t('con.project.unknown', { id: arg })), 't-err'); return; }
    var lang = currentLang();
    var c = p.case[lang] || p.case.en;
    tBlank();
    tPrint('<span class="t-title">' + esc(p.title) + '</span> <span class="t-dim">· ' + esc(p.meta[lang] || p.meta.en) + '</span>');
    tPrint('<span class="t-key t-pad">' + esc(t('con.project.stack')) + '</span><span>' + esc(p.stack.join(' · ')) + '</span>');
    tPrint('<span class="t-key t-pad">' + esc(t('con.project.outcome')) + '</span><span>' + esc(c.outcome) + '</span>');
    tPrint('<span class="t-key t-pad">' + esc(t('con.project.role')) + '</span><span>' + esc(c.role) + '</span>');
    tPrint('<span class="t-ok">' + esc(t('con.project.tip', { id: p.id })) + '</span>');
  }

  function cmdOpen(arg) {
    if (!arg) { tPrint(esc(t('con.open.usage')), 't-warn'); return; }
    var p = findProject(arg);
    if (!p) { tPrint(esc(t('con.open.unknown', { id: arg })), 't-err'); return; }
    tPrint(esc(t('con.open.opening', { title: p.title })), 't-dim');
    var trigger = $('.project-card[data-project="' + p.id + '"] [data-open-case="' + p.id + '"]');
    if (trigger) trigger.click();
  }

  function cmdSkills() {
    tBlank();
    tPrint(esc(t('con.skills.title')), 't-title');
    $$('.cap-card').forEach(function (card) {
      var title = $('h3', card);
      var chips = $$('.chip-row .chip', card).map(function (c) { return c.textContent.trim(); });
      if (!title) return;
      tPrint('<span class="t-key">' + esc(title.textContent.trim()) + '</span>');
      if (chips.length) tPrint('  <span class="t-dim">' + esc(chips.join(' · ')) + '</span>');
    });
  }

  function cmdExperience() {
    tBlank();
    tPrint(esc(t('con.experience.title')), 't-title');
    tPrint('<span class="t-key">' + esc(t('con.experience.current')) + '</span>');
    tPrint('<span class="t-value">' + esc(t('exp.role')) + '</span> <span class="t-dim">· ' + esc(t('exp.org')) + '</span>');
    tPrint('  <span class="t-dim">' + esc(t('exp.date')) + '</span>');
    for (var i = 1; i <= 7; i++) tPrint('<span class="t-dim">•</span> ' + esc(t('exp.b' + i)));
    tPrint('<span class="t-ok">70+</span> ' + esc(t('exp.mentor')));
    tBlank();
    tPrint('<span class="t-key">' + esc(t('exp.volTitle')) + '</span> <span class="t-dim">· ' + esc(t('exp.volDate')) + '</span>');
    tPrint('  ' + esc(t('exp.volText')), 't-dim');
    tBlank();
    tPrint('<span class="t-key">' + esc(t('con.experience.earlier')) + '</span>');
    ['midi', 'yassin', 'onee'].forEach(function (k) {
      tPrint('<span>' + esc(t('exp.mini.' + k + 'Title')) + '</span> <span class="t-dim">· ' + esc(t('exp.mini.' + k + 'Date')) + '</span>');
    });
  }

  function cmdEducation() {
    tBlank();
    tPrint(esc(t('con.education.title')), 't-title');
    $$('.edu-item').forEach(function (item) {
      var years = $('.edu-years', item), deg = $('h3', item), school = $('.edu-school', item);
      tPrint('<span class="t-key">' + esc(years ? years.textContent.trim() : '') + '</span>  <span class="t-title">' + esc(deg ? deg.textContent.trim() : '') + '</span>');
      if (school) tPrint('  <span class="t-dim">' + esc(school.textContent.trim()) + '</span>');
    });
  }

  function cmdCerts() {
    tBlank();
    tPrint(esc(t('con.certs.title')) + ' <span class="t-dim">· ' + esc(t('cert.total')) + '</span>', 't-title');
    $$('.cert-list li').forEach(function (li) {
      var org = $('.cert-org', li), items = $('.cert-items', li);
      if (!org) return;
      tPrint('<span class="t-key">' + esc(org.textContent.trim()) + '</span>');
      if (items) tPrint('  <span>' + esc(items.textContent.trim()) + '</span>');
    });
  }

  function cmdContact() {
    tBlank();
    tPrint(esc(t('con.contact.title')), 't-title');
    tPrint('<span class="t-key t-pad">' + esc(t('con.contact.email')) + '</span><a class="t-link" href="mailto:' + esc(EMAIL) + '">' + esc(EMAIL) + '</a>');
    tPrint('<span class="t-key t-pad">' + esc(t('con.contact.phone')) + '</span><a class="t-link" href="' + esc(PHONE_HREF) + '">' + esc(PHONE) + '</a>');
    tPrint('<span class="t-key t-pad">' + esc(t('con.contact.location')) + '</span><span>' + esc(t('hero.loc')) + '</span>');
    tPrint('<span class="t-key t-pad">' + esc(t('con.contact.links')) + '</span><a class="t-link" href="https://github.com/medbasraoui" target="_blank" rel="noopener">github.com/medbasraoui</a> · <a class="t-link" href="https://www.linkedin.com/in/mohammed-basraoui-0422b622a" target="_blank" rel="noopener">linkedin.com/in/mohammed-basraoui-0422b622a</a>');
  }

  function cmdEmail() {
    copyText(EMAIL, function (ok) {
      var msg = t(ok ? 'con.contact.copied' : 'con.contact.copyFail');
      tPrint(esc(msg), ok ? 't-ok' : 't-err');
      toast(msg);
    });
  }

  function cmdCv(arg) {
    var target = arg || currentLang();
    if (target !== 'en' && target !== 'fr' && target !== 'ar') { tPrint(esc(t('con.cv.usage')), 't-warn'); return; }
    var href = cvHref(target);
    if (target === 'ar' && !CV.ar) tPrint(esc(t('con.cv.arFallback')), 't-warn');
    else tPrint(esc(t('con.cv.downloading', { file: href.split('/').pop() })), 't-ok');
    downloadCV(target);
  }

  function cmdLang(arg) {
    if (arg !== 'en' && arg !== 'fr' && arg !== 'ar') { tPrint(esc(t('con.lang.usage')), 't-warn'); return; }
    var label = arg.toUpperCase();
    if (arg === currentLang()) { tPrint(esc(t('con.lang.already', { lang: label })), 't-dim'); return; }
    tPrint(esc(t('con.lang.switching', { lang: label })), 't-dim');
    var btn = $('[data-lang-btn="' + arg + '"]');
    if (btn) btn.click();
  }

  function cmdGo(arg) {
    if (!arg) { tPrint(esc(t('con.go.usage')), 't-warn'); return; }
    var target = GO_ALIASES[arg];
    if (!target) { tPrint(esc(t('con.go.unknown', { name: arg })), 't-err'); return; }
    tPrint(esc(t('con.go.moving', { name: arg })), 't-dim');
    goToSection(target, false);
  }

  function cmdAudit() {
    tPrint(esc(t('con.audit.switching')), 't-ok');
    launchAudit();
  }

  function cmdTour() {
    tPrint(esc(t('con.tour.starting')), 't-ok');
    window.setTimeout(function () { startTour(); }, prefersReduced() ? 0 : 180);
  }

  function cmdHire() {
    tBlank();
    tPrint('<span class="t-ok">' + esc(t('con.hire.1')) + '</span>');
    tPrint('<span class="t-value">' + esc(t('con.hire.2')) + '</span>');
    tPrint(esc(t('con.hire.3')), 't-dim');
  }

  function runCommand(raw) {
    raw = String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim();
    if (!raw) return;
    tEcho(raw);
    tPushHistory(raw);
    var normRaw = normalize(raw);
    if (normRaw === 'sudo hire-me' || normRaw === 'sudo hire me' || normRaw === 'hire' || normRaw === 'hire-me' || normRaw === 'hireme') {
      cmdHire();
      return;
    }
    var parts = raw.split(' ');
    var argRaw = parts.length > 1 ? parts.slice(1).join(' ') : '';
    var cmd = CMD_ALIAS[normalize(parts[0])] || '';
    var arg = normalize(argRaw);
    switch (cmd) {
      case 'help': cmdHelp(); break;
      case 'whoami': cmdWhoami(); break;
      case 'about': cmdAbout(); break;
      case 'projects': cmdProjects(); break;
      case 'project': cmdProject(arg); break;
      case 'open': cmdOpen(arg); break;
      case 'skills': cmdSkills(); break;
      case 'experience': cmdExperience(); break;
      case 'education': cmdEducation(); break;
      case 'certs': cmdCerts(); break;
      case 'contact': cmdContact(); break;
      case 'email': cmdEmail(); break;
      case 'cv': cmdCv(arg); break;
      case 'lang': cmdLang(arg); break;
      case 'go': cmdGo(arg); break;
      case 'audit': cmdAudit(); break;
      case 'tour': cmdTour(); break;
      case 'clear': if (tLog) tLog.innerHTML = ''; break;
      case 'sudo': tPrint(esc(t('con.sudo.denied')), 't-warn'); break;
      default: tPrint(esc(t('con.unknown', { cmd: raw })), 't-err');
    }
  }

  var BASE_COMMANDS = ['help', 'whoami', 'about', 'projects', 'project', 'open', 'go', 'skills', 'experience', 'education', 'certs', 'contact', 'email', 'cv', 'lang', 'audit', 'tour', 'clear', 'sudo hire-me'];
  var COMPLETIONS = null;
  function completionList() {
    if (COMPLETIONS) return COMPLETIONS;
    var list = BASE_COMMANDS.slice();
    PROJECTS.forEach(function (p) { list.push('project ' + p.id); list.push('open ' + p.id); });
    ['work', 'about', 'experience', 'expertise', 'console', 'contact', 'top'].forEach(function (s) { list.push('go ' + s); });
    ['cv en', 'cv fr', 'cv ar', 'lang en', 'lang fr', 'lang ar'].forEach(function (s) { list.push(s); });
    COMPLETIONS = list;
    return list;
  }
  function moveCaretEnd() {
    try { var n = tInput.value.length; tInput.setSelectionRange(n, n); } catch (e) { /* ignore */ }
  }
  function handleTab(e) {
    if (e.shiftKey) return;
    var val = normalize(tInput.value);
    if (!val) return; // empty input: let Tab move focus naturally
    var matches = completionList().filter(function (c) { return c.indexOf(val) === 0; });
    if (!matches.length) return;
    e.preventDefault();
    if (matches.length === 1) {
      var m = matches[0];
      tInput.value = /^(project|open|go|cv|lang)$/.test(m) ? m + ' ' : m;
      moveCaretEnd();
      return;
    }
    var prefix = matches[0];
    matches.forEach(function (c) {
      while (c.indexOf(prefix) !== 0) prefix = prefix.slice(0, -1);
    });
    if (prefix.length > val.length) { tInput.value = prefix; moveCaretEnd(); return; }
    tPrint(esc(matches.join('   ')), 't-dim');
  }
  function handleTerminalKey(e) {
    var key = e.key;
    if (key === 'Tab') { handleTab(e); return; }
    if ((e.ctrlKey || e.metaKey) && (key === 'l' || key === 'L')) {
      e.preventDefault();
      if (tLog) tLog.innerHTML = '';
      return;
    }
    if (key === 'ArrowUp') {
      if (!tHistory.length) return;
      e.preventDefault();
      if (tHistIndex === -1) { tDraft = tInput.value; tHistIndex = tHistory.length - 1; }
      else if (tHistIndex > 0) tHistIndex--;
      tInput.value = tHistory[tHistIndex];
      moveCaretEnd();
      return;
    }
    if (key === 'ArrowDown') {
      if (tHistIndex === -1) return;
      e.preventDefault();
      tHistIndex++;
      if (tHistIndex >= tHistory.length) { tHistIndex = -1; tInput.value = tDraft; tDraft = ''; }
      else tInput.value = tHistory[tHistIndex];
      moveCaretEnd();
    }
  }

  function initTerminal() {
    if (!tLog || !tForm || !tInput) return;
    printBoot(false);
    tForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = tInput.value;
      tInput.value = '';
      tHistIndex = -1;
      tDraft = '';
      runCommand(raw);
    });
    tInput.addEventListener('keydown', handleTerminalKey);
    $$('.t-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var cmd = chip.getAttribute('data-cmd');
        if (!cmd) return;
        runCommand(cmd);
        var termPanel = $('#panelTerminal');
        if (tInput && termPanel && !termPanel.hidden) {
          try { tInput.focus({ preventScroll: true }); } catch (e) { tInput.focus(); }
        }
      });
    });
  }

  /* ========================================================================
     LIVE QA AUDIT — 14 real checks executed against the rendered page
     ======================================================================== */
  var AUDIT_TOTAL = 14;
  var auditList = $('#auditList');
  var auditSummary = $('#auditSummary');
  var auditSummaryText = $('#auditSummaryText');
  var auditBar = $('#auditProgressBar');
  var auditProgress = $('#auditProgress');
  var auditRunBtn = $('#auditRunBtn');
  var auditRunLabel = $('#auditRunLabel');
  var auditBadge = $('#auditTabBadge');
  var auditState = { started: false, hasRun: false, running: false, results: [], ms: 0, timers: [] };

  function res(pass, ok, fail) {
    return { pass: !!pass, ok: ok || {}, fail: fail || {} };
  }

  /* 1 — document language matches the active dictionary */
  function testLangMatch() {
    var lang = currentLang();
    var htmlLang = docEl.lang || '';
    var dataLang = docEl.getAttribute('data-lang') || '';
    var pass = (lang === 'en' || lang === 'fr' || lang === 'ar') && htmlLang === lang && dataLang === lang && !!dict[lang];
    return res(pass, { lang: lang }, { lang: htmlLang || '(none)' });
  }

  /* 2 — landmarks & skip link */
  function testLandmarks() {
    var missing = [];
    if (!document.querySelector('header')) missing.push('header');
    if (!document.querySelector('header nav, nav')) missing.push('nav');
    if (!document.querySelector('main#main')) missing.push('main');
    if (!document.querySelector('footer')) missing.push('footer');
    var skip = document.querySelector('a.skip-link');
    if (!skip || skip.getAttribute('href') !== '#main') missing.push('.skip-link');
    return res(missing.length === 0, {}, { list: missing.join(', ') });
  }

  /* 3 — heading structure */
  function testHeadings() {
    var h1 = $$('h1').length;
    var h2 = $$('h2').length;
    return res(h1 === 1 && h2 >= 1, { h1: h1, h2: h2 }, { h1: h1 });
  }

  /* 4 — every internal anchor resolves to an element on the page */
  function testAnchors() {
    var links = $$('a[href^="#"]');
    var broken = [];
    var n = 0;
    links.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var id = href.slice(1);
      if (!id) return;
      n++;
      try { id = decodeURIComponent(id); } catch (e) { /* keep raw */ }
      if (!document.getElementById(id)) broken.push('#' + id);
    });
    return res(broken.length === 0 && n > 0, { n: n }, { n: broken.length, list: broken.slice(0, 4).join(', ') });
  }

  /* 5 — every image declares an alt attribute */
  function testImages() {
    var imgs = $$('img');
    var bad = 0;
    imgs.forEach(function (img) { if (!img.hasAttribute('alt')) bad++; });
    return res(bad === 0, { n: imgs.length }, { n: bad });
  }

  /* 6 — every link and button exposes an accessible name */
  function hasAccessibleName(el) {
    var aria = el.getAttribute('aria-label');
    if (aria && aria.trim()) return true;
    var lb = el.getAttribute('aria-labelledby');
    if (lb) {
      var ok = lb.split(/\s+/).some(function (id) {
        var ref = document.getElementById(id);
        return !!(ref && ref.textContent.trim());
      });
      if (ok) return true;
    }
    var title = el.getAttribute('title');
    if (title && title.trim()) return true;
    if (el.textContent && el.textContent.trim()) return true;
    var img = el.querySelector('img[alt]');
    if (img && img.getAttribute('alt').trim()) return true;
    return false;
  }
  function testControls() {
    var els = $$('a[href], button');
    var bad = 0;
    els.forEach(function (el) { if (!hasAccessibleName(el)) bad++; });
    return res(bad === 0, { n: els.length }, { n: bad });
  }

  /* 7 — every i18n binding on the page resolves in the active language */
  function testI18nBindings() {
    var lang = currentLang();
    var d = dict[lang] || {};
    var attrs = ['data-i18n', 'data-i18n-html', 'data-i18n-aria', 'data-i18n-alt', 'data-i18n-placeholder', 'data-i18n-title'];
    var total = 0;
    var missing = [];
    $$('[' + attrs.join('],[') + ']').forEach(function (el) {
      attrs.forEach(function (attr) {
        var key = el.getAttribute(attr);
        if (!key) return;
        total++;
        var v = d[key];
        if (v == null || v === '') { if (missing.indexOf(key) === -1) missing.push(key); }
      });
    });
    return res(missing.length === 0, { n: total }, { n: missing.length, list: missing.slice(0, 5).join(', ') });
  }

  /* 8 — EN, FR and AR dictionaries carry exactly the same keys (all non-empty) */
  function testDictParity() {
    var en = dict.en || {};
    var fr = dict.fr || {};
    var ar = dict.ar || {};
    var enKeys = Object.keys(en);
    var frKeys = Object.keys(fr);
    var arKeys = Object.keys(ar);
    var all = {};
    [en, fr, ar].forEach(function (d) { Object.keys(d).forEach(function (k) { all[k] = true; }); });
    var keys = Object.keys(all);
    var bad = [];
    keys.forEach(function (k) {
      if (!(k in en) || !(k in fr) || !(k in ar)) bad.push(k);
    });
    var pass = bad.length === 0 && enKeys.length === frKeys.length && enKeys.length === arKeys.length && enKeys.length > 0;
    return res(pass, { n: enKeys.length }, { en: enKeys.length, fr: frKeys.length, ar: arKeys.length, n: bad.length });
  }

  /* 9 — mailto / tel links agree with data.js */
  function testContactLinks() {
    var mail = 0;
    var tel = 0;
    var bad = [];
    $$('a[href^="mailto:"]').forEach(function (a) {
      var raw = a.getAttribute('href') || '';
      var addr = raw.slice(7).split('?')[0];
      try { addr = decodeURIComponent(addr); } catch (e) { /* keep raw */ }
      if (addr.toLowerCase() === EMAIL.toLowerCase()) mail++;
      else bad.push('mailto:' + addr);
    });
    $$('a[href^="tel:"]').forEach(function (a) {
      var raw = a.getAttribute('href') || '';
      if (raw === PHONE_HREF) tel++;
      else bad.push(raw);
    });
    if (mail === 0) bad.push('mailto:*');
    if (tel === 0) bad.push('tel:*');
    return res(bad.length === 0, { mail: mail, tel: tel }, { n: bad.length, list: bad.slice(0, 3).join(', ') });
  }

  /* 10 — JSON-LD parses as a Person with email, phone and credentials */
  function testJsonLd() {
    var scripts = $$('script[type="application/ld+json"]');
    var person = null;
    var problems = [];
    if (!scripts.length) problems.push('no JSON-LD');
    scripts.forEach(function (s) {
      try {
        var json = JSON.parse(s.textContent || '');
        var nodes = Array.isArray(json) ? json : (json && json['@graph'] ? json['@graph'] : [json]);
        nodes.forEach(function (node) {
          if (node && node['@type'] === 'Person') person = node;
        });
      } catch (e) { problems.push('invalid JSON'); }
    });
    var creds = 0;
    if (!person) {
      problems.push('no Person');
    } else {
      if (!person.email) problems.push('email');
      if (!person.telephone) problems.push('telephone');
      creds = Array.isArray(person.hasCredential) ? person.hasCredential.length : 0;
      if (!creds) problems.push('hasCredential');
    }
    return res(problems.length === 0, { n: creds }, { list: problems.join(', ') });
  }

  /* 11 — title, description, viewport and Open Graph / Twitter tags */
  function metaContent(sel) {
    var el = $(sel);
    return el ? (el.getAttribute('content') || '').trim() : '';
  }
  function testMetadata() {
    var missing = [];
    if (!document.title || !document.title.trim()) missing.push('title');
    if (!metaContent('meta[name="description"]')) missing.push('description');
    if (!metaContent('meta[name="viewport"]')) missing.push('viewport');
    var social = [
      metaContent('meta[property="og:title"]'),
      metaContent('meta[property="og:description"]'),
      metaContent('meta[property="og:image"]'),
      metaContent('meta[property="og:type"]'),
      metaContent('meta[property="og:locale"]'),
      metaContent('meta[name="twitter:card"]')
    ];
    var labels = ['og:title', 'og:description', 'og:image', 'og:type', 'og:locale', 'twitter:card'];
    var count = 0;
    social.forEach(function (v, i) { if (v) count++; else missing.push(labels[i]); });
    return res(missing.length === 0, { n: count }, { list: missing.join(', ') });
  }

  /* 12 — every project in data.js is rendered with a case-study trigger */
  function testProjects() {
    var cards = $$('.project-card');
    var bad = 0;
    PROJECTS.forEach(function (p) {
      var card = $('.project-card[data-project="' + p.id + '"]');
      if (!card || !card.querySelector('[data-open-case="' + p.id + '"]')) bad++;
    });
    var pass = PROJECTS.length > 0 && cards.length === PROJECTS.length && bad === 0;
    return res(pass, { n: cards.length, total: PROJECTS.length }, { n: cards.length, total: PROJECTS.length, bad: bad });
  }

  /* 13 — EN and FR CV files are linked from the page (AR falls back to the EN file) */
  function testCvLinks() {
    var enFound = false;
    var frFound = false;
    var n = 0;
    $$('a[download]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (!/\.pdf(\?|$)/i.test(href) || !/CV/i.test(href)) return;
      if (href === CV.en) enFound = true;
      if (href === CV.fr) frFound = true;
      if (href === CV.en || href === CV.fr) n++;
    });
    var missing = [];
    if (!enFound) missing.push('EN');
    if (!frFound) missing.push('FR');
    return res(missing.length === 0, { n: n }, { list: missing.join(', ') });
  }

  /* 14 — the page does not overflow horizontally at the current viewport */
  function testOverflow() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    var root = document.documentElement;
    var overflow = Math.max(root.scrollWidth, document.body ? document.body.scrollWidth : 0) - root.clientWidth;
    overflow = Math.max(0, Math.round(overflow));
    return res(overflow <= 0, { w: w, h: h }, { n: overflow, w: w });
  }

  var AUDIT_TESTS = [
    { id: 1, fn: testLangMatch },
    { id: 2, fn: testLandmarks },
    { id: 3, fn: testHeadings },
    { id: 4, fn: testAnchors },
    { id: 5, fn: testImages },
    { id: 6, fn: testControls },
    { id: 7, fn: testI18nBindings },
    { id: 8, fn: testDictParity },
    { id: 9, fn: testContactLinks },
    { id: 10, fn: testJsonLd },
    { id: 11, fn: testMetadata },
    { id: 12, fn: testProjects },
    { id: 13, fn: testCvLinks },
    { id: 14, fn: testOverflow }
  ];

  function auditName(id) { return t('audit.t' + id + '.name'); }
  function auditDetail(id, r) {
    return t('audit.t' + id + (r.pass ? '.ok' : '.fail'), r.pass ? r.ok : r.fail);
  }
  function fmtMs(ms) { return (ms < 10 ? ms.toFixed(1) : String(Math.round(ms))) + ' ms'; }

  function buildAuditRows() {
    var rows = [];
    if (!auditList) return rows;
    auditList.innerHTML = '';
    AUDIT_TESTS.forEach(function (test) {
      var li = document.createElement('li');
      li.className = 'audit-row';
      li.setAttribute('data-audit', String(test.id));
      li.innerHTML =
        '<span class="audit-ico" aria-hidden="true"><span class="ico-wait"></span><svg class="icon"><use href="#i-check"></use></svg></span>' +
        '<span class="audit-main"><span class="audit-name"></span><span class="audit-detail"></span></span>' +
        '<span class="audit-ms"></span>';
      $('.audit-name', li).textContent = auditName(test.id);
      auditList.appendChild(li);
      rows.push(li);
    });
    return rows;
  }

  function applyAuditRow(row, id, r) {
    if (!row) return;
    row.classList.toggle('is-pass', !!r.pass);
    row.classList.toggle('is-fail', !r.pass);
    var use = row.querySelector('.audit-ico use');
    if (use) use.setAttribute('href', r.pass ? '#i-check' : '#i-close');
    var detail = $('.audit-detail', row);
    if (detail) detail.textContent = auditDetail(id, r);
    var ms = $('.audit-ms', row);
    if (ms) ms.textContent = fmtMs(r.ms);
  }

  function renderAuditIdle() {
    buildAuditRows();
  }

  function clearAuditTimers() {
    auditState.timers.forEach(function (id) { window.clearTimeout(id); });
    auditState.timers = [];
  }

  function runAudit(opts) {
    opts = opts || {};
    if (!auditList) return;
    if (auditState.running) {
      if (!opts.force) return;
      clearAuditTimers();
      auditState.running = false;
    }

    /* Execute every test for real, synchronously, against the live DOM. */
    var results = [];
    var start = performance.now();
    AUDIT_TESTS.forEach(function (test) {
      var t0 = performance.now();
      var r;
      try {
        r = test.fn();
      } catch (err) {
        r = { pass: false, ok: {}, fail: { list: String(err && err.message ? err.message : err) } };
      }
      r.ms = Math.max(0.05, performance.now() - t0);
      results.push(r);
    });
    var total = results.length;
    var passed = 0;
    results.forEach(function (r) { if (r.pass) passed++; });
    var failed = total - passed;
    auditState.results = results;
    auditState.ms = Math.max(0, Math.round(performance.now() - start));
    auditState.hasRun = true;
    auditState.running = true;

    var rows = buildAuditRows();
    var instant = !!opts.instant || prefersReduced();

    if (auditSummary) auditSummary.setAttribute('aria-live', 'off');
    if (auditSummaryText) auditSummaryText.textContent = t('console.running') + ' · 0/' + total;
    if (auditBar) auditBar.style.width = '0%';
    if (auditProgress) auditProgress.setAttribute('aria-valuenow', '0');
    if (auditRunBtn) { auditRunBtn.classList.add('is-running'); auditRunBtn.setAttribute('aria-disabled', 'true'); }
    if (auditRunLabel) auditRunLabel.textContent = t('console.running');
    if (auditBadge) auditBadge.hidden = true;

    function finish() {
      auditState.running = false;
      clearAuditTimers();
      if (auditRunBtn) { auditRunBtn.classList.remove('is-running'); auditRunBtn.removeAttribute('aria-disabled'); }
      if (auditRunLabel) auditRunLabel.textContent = t('console.rerun');
      if (auditBar) auditBar.style.width = '100%';
      if (auditProgress) auditProgress.setAttribute('aria-valuenow', String(total));
      if (auditSummary) auditSummary.setAttribute('aria-live', 'polite');
      if (auditSummaryText) {
        auditSummaryText.innerHTML =
          '<span class="' + (failed ? 'as-fail' : 'as-pass') + '">' +
            esc(t('console.auditSummary', { passed: passed, failed: failed, ms: auditState.ms })) +
          '</span><span class="as-ok-label">' +
            esc(t(failed ? 'console.auditSomeFailed' : 'console.auditAllPassed')) +
          '</span>';
      }
      if (auditBadge) {
        auditBadge.hidden = false;
        auditBadge.classList.toggle('is-fail', failed > 0);
        auditBadge.textContent = (failed ? '✕ ' : '✓ ') + passed + '/' + total;
      }
    }

    if (instant) {
      for (var k = 0; k < total; k++) applyAuditRow(rows[k], AUDIT_TESTS[k].id, results[k]);
      finish();
      return;
    }

    var i = 0;
    function step() {
      if (!auditState.running) return;
      applyAuditRow(rows[i], AUDIT_TESTS[i].id, results[i]);
      i++;
      if (auditSummaryText) auditSummaryText.textContent = t('console.running') + ' · ' + i + '/' + total;
      if (auditBar) auditBar.style.width = ((i / total) * 100) + '%';
      if (auditProgress) auditProgress.setAttribute('aria-valuenow', String(i));
      if (i >= total) { finish(); return; }
      auditState.timers.push(window.setTimeout(step, 110));
    }
    auditState.timers.push(window.setTimeout(step, 110));
  }

  /* ========================================================================
     COMMAND PALETTE (Ctrl / ⌘ + K)
     ======================================================================== */
  var paletteRoot = $('#palette');
  var paletteInput = $('#paletteInput');
  var paletteList = $('#paletteList');
  var paletteKbd = $('#paletteKbd');
  var paletteState = { open: false, index: 0, query: '', items: [], returnFocus: null, token: 0 };

  var NAV_ITEMS = [
    { id: 'top', labelKey: 'palette.navTop', sub: '/', icon: 'i-arrow-up-right', kw: 'top home start back up haut accueil debut أعلى اعلى بداية رئيسية فوق' },
    { id: 'work', labelKey: 'nav.work', sub: '#work', icon: 'i-layers', kw: 'work projects portfolio projets realisations case studies أعمال اعمال مشاريع' },
    { id: 'about', labelKey: 'nav.about', sub: '#about', icon: 'i-users', kw: 'about profile bio apropos profil presentation نبذة عني تعريف' },
    { id: 'experience', labelKey: 'nav.experience', sub: '#experience', icon: 'i-briefcase', kw: 'experience career jobs parcours carriere emploi خبرة تجربة مسار' },
    { id: 'expertise', labelKey: 'nav.expertise', sub: '#expertise', icon: 'i-cpu', kw: 'expertise skills competences stack technologies خبرات مهارات كفاءات' },
    { id: 'console', labelKey: 'palette.navConsole', sub: '#console', icon: 'i-terminal', kw: 'console terminal audit qa test system systems طرفية وحدة تحكم تدقيق' },
    { id: 'contact', labelKey: 'nav.contact', sub: '#contact', icon: 'i-mail', kw: 'contact email phone hire embaucher recrutement message تواصل اتصال بريد هاتف' }
  ];

  function bothLabels(key) {
    return ['en', 'fr', 'ar'].map(function (l) { return dict[l] && dict[l][key] ? dict[l][key] : ''; }).join(' ');
  }

  function paletteCatalog() {
    var lang = currentLang();
    var items = [];
    NAV_ITEMS.forEach(function (n) {
      items.push({
        group: 'nav', id: 'nav:' + n.id, label: t(n.labelKey), sub: n.sub, icon: n.icon,
        hay: normalize([n.id, t(n.labelKey), bothLabels(n.labelKey), n.kw, n.sub].join(' '))
      });
    });
    PROJECTS.forEach(function (p) {
      var card = p.card[lang] || p.card.en;
      var icon = p.cat === 'ai' ? 'i-spark' : (p.cat === 'backend' ? 'i-server' : 'i-layers');
      items.push({
        group: 'projects', id: 'project:' + p.id, label: p.title,
        sub: (p.meta[lang] || p.meta.en) + ' · ' + card.proof, icon: icon,
        hay: normalize([
          p.id, p.title, bothLabels('work.cat_' + p.cat), p.stack.join(' '), p.meta[lang] || '', p.meta.en || '',
          card.tagline, (p.card.en && p.card.en.tagline) || '', (p.card.fr && p.card.fr.tagline) || '', (p.card.ar && p.card.ar.tagline) || '', card.proof
        ].join(' '))
      });
    });
    var nextLang = LANG_CYCLE[(LANG_CYCLE.indexOf(lang) + 1) % LANG_CYCLE.length];
    var nextLangKey = nextLang === 'fr' ? 'palette.actToFr' : (nextLang === 'ar' ? 'palette.actToAr' : 'palette.actToEn');
    [
      { id: 'act:tour', key: 'palette.actTour', sub: 'tour', icon: 'i-play', kw: 'tour visit visite guidee guided 60 seconds presentation جولة زيارة' },
      { id: 'act:audit', key: 'palette.actAudit', sub: 'audit', icon: 'i-shield', kw: 'audit qa test tests live verification verifier controler تدقيق فحص' },
      { id: 'act:cv:en', key: 'palette.actCvEn', sub: CV.en, icon: 'i-download', kw: 'cv resume english anglais pdf download telecharger سيرة' },
      { id: 'act:cv:fr', key: 'palette.actCvFr', sub: CV.fr, icon: 'i-download', kw: 'cv resume french francais pdf download telecharger سيرة' },
      { id: 'act:cv:ar', key: 'palette.actCvAr', sub: cvHref('ar'), icon: 'i-download', kw: 'cv resume arabic arabe عربية سيرة pdf download telecharger' },
      { id: 'act:copyEmail', key: 'palette.actCopyEmail', sub: EMAIL, icon: 'i-copy', kw: 'copy email mail copier adresse نسخ بريد' },
      { id: 'act:compose', key: 'palette.actCompose', sub: 'mailto', icon: 'i-mail', kw: 'email write mail composer ecrire message بريد كتابة رسالة' },
      { id: 'act:copyPhone', key: 'palette.actCopyPhone', sub: PHONE, icon: 'i-phone', kw: 'copy phone call telephone copier appeler numero نسخ هاتف اتصال' },
      { id: 'act:linkedin', key: 'palette.actLinkedin', sub: 'linkedin.com/in/mohammed-basraoui-0422b622a', icon: 'i-linkedin', kw: 'linkedin profile profil social لينكدإن' },
      { id: 'act:github', key: 'palette.actGithub', sub: 'github.com/medbasraoui', icon: 'i-github', kw: 'github code repos repository depot مستودع كود' },
      { id: 'act:whatsapp', key: 'palette.actWhatsapp', sub: 'wa.me/' + WHATSAPP, icon: 'i-whatsapp', kw: 'whatsapp message chat discuter ecrire contacter wa.me واتساب رسالة' },
      { id: 'act:vcard', key: 'palette.actVcard', sub: 'Mohammed-Basraoui.vcf', icon: 'i-download', kw: 'vcard vcf contact card carte coordonnees enregistrer save telecharger بطاقة اتصال حفظ' },
      { id: 'act:shortcuts', key: 'palette.actShortcuts', sub: '?', icon: 'i-keyboard', kw: 'shortcuts keyboard raccourcis clavier keys touches aide help اختصارات لوحة مفاتيح' },
      { id: 'act:lang', key: nextLangKey, sub: nextLang.toUpperCase(), icon: 'i-globe', kw: 'language langue switch changer english french francais anglais arabic arabe لغة تبديل تغيير' }
    ].forEach(function (a) {
      items.push({
        group: 'actions', id: a.id, label: t(a.key), sub: a.sub, icon: a.icon,
        hay: normalize([a.key, t(a.key), bothLabels(a.key), a.kw, a.sub].join(' '))
      });
    });
    return items;
  }

  function paletteMatches(item, tokens) {
    for (var i = 0; i < tokens.length; i++) {
      if (item.hay.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function highlightPaletteItem(index, scroll) {
    if (!paletteList) return;
    var items = $$('.pal-item', paletteList);
    if (!items.length) { paletteState.index = -1; if (paletteInput) paletteInput.setAttribute('aria-activedescendant', ''); return; }
    if (index < 0) index = 0;
    if (index >= items.length) index = items.length - 1;
    paletteState.index = index;
    items.forEach(function (el, i) {
      var on = i === index;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-selected', String(on));
    });
    var active = items[index];
    if (paletteInput) paletteInput.setAttribute('aria-activedescendant', active.id);
    if (scroll && active.scrollIntoView) {
      try { active.scrollIntoView({ block: 'nearest' }); } catch (e) { /* ignore */ }
    }
  }

  function renderPalette(resetIndex) {
    if (!paletteList) return;
    var tokens = normalize(paletteState.query).split(' ').filter(Boolean);
    var filtered = paletteCatalog().filter(function (it) { return paletteMatches(it, tokens); });
    paletteState.items = filtered;
    if (resetIndex) paletteState.index = 0;
    if (!filtered.length) {
      paletteState.index = -1;
      paletteList.innerHTML = '<div class="pal-empty">' + esc(t('palette.empty', { q: paletteState.query.trim() })) + '</div>';
      if (paletteInput) paletteInput.setAttribute('aria-activedescendant', '');
      return;
    }
    var groups = [
      { key: 'nav', labelKey: 'palette.groupNav' },
      { key: 'projects', labelKey: 'palette.groupProjects' },
      { key: 'actions', labelKey: 'palette.groupActions' }
    ];
    var html = '';
    var flat = 0;
    groups.forEach(function (g) {
      var groupItems = filtered.filter(function (it) { return it.group === g.key; });
      if (!groupItems.length) return;
      html += '<div class="pal-group" role="group" aria-labelledby="palGrp-' + g.key + '">' +
        '<div class="pal-group-label" id="palGrp-' + g.key + '">' + esc(t(g.labelKey)) + '</div>';
      groupItems.forEach(function (it) {
        var brand = (it.icon === 'i-github' || it.icon === 'i-linkedin' || it.icon === 'i-whatsapp') ? ' icon-brand' : '';
        html += '<button type="button" class="pal-item" role="option" id="pal-opt-' + flat + '" data-pal-index="' + flat + '" aria-selected="false" tabindex="-1">' +
          '<span class="pal-ico" aria-hidden="true"><svg class="icon' + brand + '"><use href="#' + it.icon + '"></use></svg></span>' +
          '<span class="pal-text"><span class="pal-label">' + esc(it.label) + '</span><span class="pal-sub" dir="auto">' + esc(it.sub || '') + '</span></span>' +
          '<span class="pal-enter" aria-hidden="true">↵</span>' +
          '</button>';
        flat++;
      });
      html += '</div>';
    });
    paletteList.innerHTML = html;
    highlightPaletteItem(Math.max(0, paletteState.index), true);
  }

  function openPalette() {
    if (!paletteRoot || paletteState.open) return;
    if (tourState && tourState.open) return;
    if ($('#projectModal.is-open')) return;
    if ($('#mobileMenu.is-open')) {
      var toggle = $('#menuToggle');
      if (toggle) toggle.click();
    }
    paletteState.returnFocus = document.activeElement && typeof document.activeElement.focus === 'function' ? document.activeElement : null;
    paletteState.query = '';
    paletteState.index = 0;
    paletteState.token++;
    if (paletteInput) paletteInput.value = '';
    renderPalette(true);
    paletteRoot.hidden = false;
    void paletteRoot.offsetWidth; // reflow so the opening transition plays
    paletteState.open = true;
    paletteRoot.classList.add('is-open');
    document.body.classList.add('is-locked');
    if (paletteInput) {
      try { paletteInput.focus({ preventScroll: true }); } catch (e) { paletteInput.focus(); }
      if (paletteInput.select) { try { paletteInput.select(); } catch (e) { /* ignore */ } }
    }
  }

  function closePalette(opts) {
    opts = opts || {};
    if (!paletteState.open) return;
    paletteState.open = false;
    if (paletteRoot) paletteRoot.classList.remove('is-open');
    unlockBodyIfFree();
    var token = ++paletteState.token;
    window.setTimeout(function () {
      if (!paletteState.open && token === paletteState.token && paletteRoot) paletteRoot.hidden = true;
    }, prefersReduced() ? 0 : 190);
    if (opts.restore !== false) {
      var rf = paletteState.returnFocus;
      paletteState.returnFocus = null;
      if (rf && document.contains(rf) && typeof rf.focus === 'function') {
        try { rf.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
    }
  }

  function openExternal(url) {
    var a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    try { a.click(); } catch (e) { window.open(url, '_blank', 'noopener'); }
    window.setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 0);
  }

  function openMailto() {
    var a = document.createElement('a');
    a.href = 'mailto:' + EMAIL;
    a.style.display = 'none';
    document.body.appendChild(a);
    try { a.click(); } catch (e) { window.location.href = 'mailto:' + EMAIL; }
    window.setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 0);
  }

  function execPaletteItem(item) {
    if (!item) return;
    var id = item.id;
    if (id.indexOf('nav:') === 0) {
      closePalette({ restore: false });
      goToSection(id.slice(4), true);
      return;
    }
    if (id.indexOf('project:') === 0) {
      var pid = id.slice(8);
      closePalette({ restore: false });
      var trigger = $('.project-card[data-project="' + pid + '"] [data-open-case="' + pid + '"]');
      if (trigger) {
        try { trigger.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
        trigger.click();
      }
      return;
    }
    switch (id) {
      case 'act:tour':
        closePalette(); // restores focus to the opener, which the tour then remembers
        startTour();
        break;
      case 'act:audit':
        closePalette();
        launchAudit();
        break;
      case 'act:cv:en': closePalette(); downloadCV('en'); break;
      case 'act:cv:fr': closePalette(); downloadCV('fr'); break;
      case 'act:cv:ar': closePalette(); downloadCV('ar'); break;
      case 'act:copyEmail':
        closePalette();
        copyText(EMAIL, function (ok) { toast(t(ok ? 'con.contact.copied' : 'con.contact.copyFail')); });
        break;
      case 'act:compose':
        closePalette();
        openMailto();
        break;
      case 'act:copyPhone':
        closePalette();
        copyText(PHONE, function (ok) { toast(t(ok ? 'palette.copiedPhone' : 'palette.copyPhoneFail')); });
        break;
      case 'act:linkedin': closePalette(); openExternal('https://www.linkedin.com/in/mohammed-basraoui-0422b622a'); break;
      case 'act:github': closePalette(); openExternal('https://github.com/medbasraoui'); break;
      case 'act:whatsapp': closePalette(); openExternal(whatsappUrl()); break;
      case 'act:vcard': closePalette(); downloadVCard(); break;
      case 'act:shortcuts': closePalette(); openShortcuts(); break;
      case 'act:lang': {
        var next = LANG_CYCLE[(LANG_CYCLE.indexOf(currentLang()) + 1) % LANG_CYCLE.length];
        closePalette();
        var btn = $('[data-lang-btn="' + next + '"]');
        if (btn) btn.click();
        break;
      }
    }
  }

  function onPaletteKey(e) {
    if (!paletteState.open) return;
    var key = e.key;
    var count = paletteState.items.length;
    if (key === 'ArrowDown') {
      e.preventDefault();
      if (count) highlightPaletteItem((paletteState.index + 1) % count, true);
    } else if (key === 'ArrowUp') {
      e.preventDefault();
      if (count) highlightPaletteItem((paletteState.index - 1 + count) % count, true);
    } else if (key === 'Home' && count) {
      e.preventDefault();
      highlightPaletteItem(0, true);
    } else if (key === 'End' && count) {
      e.preventDefault();
      highlightPaletteItem(count - 1, true);
    } else if (key === 'Enter') {
      e.preventDefault();
      if (count && paletteState.index >= 0) execPaletteItem(paletteState.items[paletteState.index]);
    } else if (key === 'Escape' || key === 'Esc') {
      e.preventDefault();
      closePalette();
    } else if (key === 'Tab') {
      e.preventDefault(); // single focusable control: keep focus in the search field
    }
  }

  /* ========================================================================
     60-SECOND RECRUITER TOUR
     ======================================================================== */
  var tourRoot = $('#tourLayer');
  var tourHole = $('#tourHole');
  var tourCard = $('#tourCard');
  var tourScrims = $$('.tour-scrim', tourRoot || document);
  var tourCount = $('#tourCount');
  var tourBar = $('#tourBar');
  var tourStepKicker = $('#tourStepKicker');
  var tourTitle = $('#tourTitle');
  var tourText = $('#tourText');
  var tourBack = $('#tourBack');
  var tourNext = $('#tourNext');
  var tourEmail = $('#tourEmail');
  var tourClose = $('#tourClose');

  var TOUR_STEPS = [
    { target: '.hero-copy' },
    { target: '.quickfacts' },
    { target: '.project-card[data-project="smart-expertise"]' },
    { target: '.project-card[data-project="storymotion"]' },
    { target: '.concepts-strip' },
    { target: '.exp-card' },
    { target: '.cert-card' },
    { target: '.cap-grid' },
    { target: '.console-window' },
    { target: '.contact-head' }
  ];

  var tourState = { open: false, index: 0, returnFocus: null, raf: 0, last: '', closingTimer: 0, prevFilter: '' };

  function tourStepVisible(step) {
    if (!step) return false;
    var el = $(step.target);
    if (!el || el.getClientRects().length === 0) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  function findTourStep(from, dir) {
    for (var i = from; i >= 0 && i < TOUR_STEPS.length; i += dir) {
      if (tourStepVisible(TOUR_STEPS[i])) return i;
    }
    return -1;
  }

  function scrollTourTarget(selector, instant) {
    var el = $(selector);
    if (!el) return;
    var rect = el.getBoundingClientRect();
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var header = $('.site-header');
    var headerH = header ? Math.min(header.getBoundingClientRect().height, 110) : 0;
    var cardH = tourCard ? tourCard.getBoundingClientRect().height : 0;
    var safeTop = headerH + 12;
    var safeBottom = Math.max(safeTop + 80, vh - cardH - 36);
    var safeH = safeBottom - safeTop;
    var desiredY;
    if (rect.height <= safeH) {
      desiredY = window.pageYOffset + (rect.top + rect.height / 2) - (safeTop + safeBottom) / 2;
    } else {
      desiredY = window.pageYOffset + rect.top - (safeTop + 8);
    }
    var maxScroll = Math.max(0, (docEl.scrollHeight || 0) - vh);
    desiredY = Math.max(0, Math.min(maxScroll, Math.round(desiredY)));
    // A long hop (e.g. starting the tour from the console section) would
    // otherwise leave the spotlight empty while the page glides across several
    // sections. Jump instantly in that case so the highlighted area is visible
    // from the very first frame; short moves still animate smoothly.
    var far = Math.abs(desiredY - window.pageYOffset) > vh * 1.25;
    if (instant || far) {
      var prevBehavior = docEl.style.scrollBehavior;
      docEl.style.scrollBehavior = 'auto';
      window.scrollTo({ top: desiredY, left: 0, behavior: 'auto' });
      docEl.style.scrollBehavior = prevBehavior;
    } else {
      window.scrollTo({ top: desiredY, left: 0, behavior: scrollBehavior() });
    }
  }

  function setTourScrims(vw, vh, rect) {
    var topS = tourScrims[0], leftS = tourScrims[1], rightS = tourScrims[2], bottomS = tourScrims[3];
    if (!topS || !leftS || !rightS || !bottomS) return;
    if (!rect) {
      topS.style.cssText = 'left:0;top:0;width:' + vw + 'px;height:' + vh + 'px;';
      leftS.style.cssText = 'left:0;top:0;width:0;height:0;';
      rightS.style.cssText = 'left:' + vw + 'px;top:0;width:0;height:0;';
      bottomS.style.cssText = 'left:0;top:' + vh + 'px;width:0;height:0;';
      return;
    }
    var w = rect.right - rect.left;
    var h = rect.bottom - rect.top;
    topS.style.cssText = 'left:0;top:0;width:' + vw + 'px;height:' + rect.top + 'px;';
    leftS.style.cssText = 'left:0;top:' + rect.top + 'px;width:' + rect.left + 'px;height:' + h + 'px;';
    rightS.style.cssText = 'left:' + rect.right + 'px;top:' + rect.top + 'px;width:' + Math.max(0, vw - rect.right) + 'px;height:' + h + 'px;';
    bottomS.style.cssText = 'left:0;top:' + rect.bottom + 'px;width:' + vw + 'px;height:' + Math.max(0, vh - rect.bottom) + 'px;';
  }

  function updateTourHole(force) {
    if (!tourState.open || !tourHole) return;
    var step = TOUR_STEPS[tourState.index];
    var target = step ? $(step.target) : null;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var cardTop = tourCard ? tourCard.getBoundingClientRect().top : vh;
    var rect = null;
    if (target) {
      var r = target.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw) {
        var pad = 10;
        var left = Math.max(8, r.left - pad);
        var top = Math.max(8, r.top - pad);
        var right = Math.min(vw - 8, r.right + pad);
        var bottom = Math.min(vh - 8, r.bottom + pad);
        // Keep the spotlight above the tour card so the card never covers the hole
        var cardCeiling = cardTop - 10;
        if (bottom > cardCeiling) bottom = cardCeiling;
        if (bottom - top < 28) {
          bottom = Math.min(top + 28, cardCeiling);
          top = Math.max(8, bottom - 28);
        }
        if (right - left >= 24 && bottom - top >= 16) {
          rect = { left: Math.round(left), top: Math.round(top), right: Math.round(right), bottom: Math.round(bottom) };
        }
      }
    }
    var key = rect ? [rect.left, rect.top, rect.right, rect.bottom, vw, vh].join(',') : 'none,' + vw + ',' + vh;
    if (!force && key === tourState.last) return;
    tourState.last = key;
    if (!rect) {
      tourHole.classList.add('is-empty');
      tourHole.style.left = '50%';
      tourHole.style.top = '40%';
      tourHole.style.width = '0px';
      tourHole.style.height = '0px';
      setTourScrims(vw, vh, null);
      return;
    }
    tourHole.classList.remove('is-empty');
    tourHole.style.left = rect.left + 'px';
    tourHole.style.top = rect.top + 'px';
    tourHole.style.width = (rect.right - rect.left) + 'px';
    tourHole.style.height = (rect.bottom - rect.top) + 'px';
    setTourScrims(vw, vh, rect);
  }

  function tourTick() {
    if (!tourState.open) return;
    updateTourHole(false);
    tourState.raf = window.requestAnimationFrame(tourTick);
  }

  function renderTourStep(opts) {
    opts = opts || {};
    var total = TOUR_STEPS.length;
    var idx = Math.min(Math.max(tourState.index, 0), total - 1);
    // Never spotlight a card that a filter (or layout change) has hidden: skip
    // forward to the next visible step, falling back to the previous one.
    if (!tourStepVisible(TOUR_STEPS[idx])) {
      var nextVisible = findTourStep(idx, 1);
      if (nextVisible < 0) nextVisible = findTourStep(idx, -1);
      if (nextVisible >= 0) idx = nextVisible;
    }
    tourState.index = idx;
    var n = idx + 1;
    var last = idx === total - 1;
    if (tourStepKicker) tourStepKicker.textContent = t('tour.' + n + '.kicker');
    if (tourTitle) tourTitle.textContent = t('tour.' + n + '.title');
    if (tourText) tourText.textContent = t('tour.' + n + '.text');
    if (tourCount) {
      tourCount.textContent = pad2(n) + ' / ' + pad2(total);
      tourCount.setAttribute('aria-label', t('tour.stepLabel', { n: n, total: total }));
    }
    if (tourBar) tourBar.style.width = ((n / total) * 100) + '%';
    if (tourBack) tourBack.disabled = idx === 0;
    if (tourNext) tourNext.hidden = last;
    if (tourEmail) tourEmail.hidden = !last;
    if (opts.scroll !== false) scrollTourTarget(TOUR_STEPS[idx].target);
    updateTourHole(true);
    if (opts.focus !== false && tourCard) {
      try { tourCard.focus({ preventScroll: true }); } catch (e) { tourCard.focus(); }
    }
  }

  function startTour() {
    if (!tourRoot || tourState.open) return;
    if ($('#projectModal.is-open')) return;
    if (paletteState.open) closePalette();
    if ($('#mobileMenu.is-open')) {
      var toggle = $('#menuToggle');
      if (toggle) toggle.click();
    }
    // The tour's flagship step spotlights the Smart-Expertise card. If a
    // project filter hides it, switch the grid back to "All" for the duration
    // of the tour and restore the visitor's filter when the tour closes.
    var allFilterBtn = $('.filter-btn[data-filter="all"]');
    var activeFilterBtn = $('.filter-btn.is-active');
    tourState.prevFilter = '';
    if (allFilterBtn && !allFilterBtn.classList.contains('is-active')) {
      tourState.prevFilter = activeFilterBtn ? (activeFilterBtn.getAttribute('data-filter') || '') : '';
      allFilterBtn.click();
    }
    tourState.returnFocus = document.activeElement && typeof document.activeElement.focus === 'function' ? document.activeElement : null;
    tourState.open = true;
    tourState.index = Math.max(0, findTourStep(0, 1));
    tourState.last = '';
    window.clearTimeout(tourState.closingTimer);
    if (tourEmail) tourEmail.setAttribute('href', 'mailto:' + EMAIL);
    tourRoot.hidden = false;
    void tourRoot.offsetWidth; // reflow for the opening transition
    tourRoot.classList.add('is-open');
    renderTourStep({ scroll: true, focus: true });
    if (tourState.raf) window.cancelAnimationFrame(tourState.raf);
    tourState.raf = window.requestAnimationFrame(tourTick);
  }

  function tourGo(delta) {
    if (!tourState.open) return;
    var next = findTourStep(tourState.index + delta, delta);
    if (next < 0 || next === tourState.index) return;
    tourState.index = next;
    renderTourStep({ scroll: true, focus: true });
  }

  function closeTour(opts) {
    opts = opts || {};
    if (!tourState.open) return;
    tourState.open = false;
    if (tourState.raf) { window.cancelAnimationFrame(tourState.raf); tourState.raf = 0; }
    if (tourState.prevFilter) {
      var restoreBtn = $('.filter-btn[data-filter="' + tourState.prevFilter + '"]');
      tourState.prevFilter = '';
      if (restoreBtn) restoreBtn.click();
    }
    if (tourRoot) tourRoot.classList.remove('is-open');
    window.clearTimeout(tourState.closingTimer);
    tourState.closingTimer = window.setTimeout(function () {
      if (!tourState.open && tourRoot) tourRoot.hidden = true;
    }, prefersReduced() ? 0 : 300);
    if (tourHole) tourHole.classList.add('is-empty');
    if (opts.restore !== false) {
      var rf = tourState.returnFocus;
      tourState.returnFocus = null;
      if (rf && document.contains(rf) && typeof rf.focus === 'function') {
        try { rf.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
    }
  }

  function trapTourFocus(e) {
    if (!tourCard) return;
    var focusables = $$('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])', tourCard).filter(function (el) {
      return !el.hidden && el.getClientRects().length > 0;
    });
    if (!focusables.length) { e.preventDefault(); tourCard.focus(); return; }
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var active = document.activeElement;
    if (e.shiftKey) {
      if (active === first || active === tourCard || !tourCard.contains(active)) { e.preventDefault(); last.focus(); }
    } else if (active === last) {
      e.preventDefault();
      tourCard.focus();
    } else if (!tourCard.contains(active)) {
      e.preventDefault();
      first.focus();
    }
  }

  function onTourKey(e) {
    if (!tourState.open) return;
    var key = e.key;
    if (key === 'Escape' || key === 'Esc') { e.preventDefault(); closeTour(); return; }
    if (key === 'Tab') { trapTourFocus(e); return; }
    var active = document.activeElement;
    var interactive = !!(active && tourCard && active !== tourCard && tourCard.contains(active) &&
      /^(A|BUTTON|INPUT|TEXTAREA|SELECT)$/.test(active.tagName) && !active.disabled);
    if (key === 'PageDown' || key === (isRtl() ? 'ArrowLeft' : 'ArrowRight')) { e.preventDefault(); tourGo(1); return; }
    if (key === 'PageUp' || key === (isRtl() ? 'ArrowRight' : 'ArrowLeft')) { e.preventDefault(); tourGo(-1); return; }
    if (key === 'Enter' || key === ' ') {
      if (interactive) return; // let native button / link activation run
      e.preventDefault();
      tourGo(1);
      return;
    }
    if (key === 'Home' || key === 'End' || key === 'ArrowUp' || key === 'ArrowDown') e.preventDefault();
  }

  function blockTourScroll(e) {
    if (!tourState.open) return;
    if (tourCard && tourCard.contains(e.target) && tourCard.scrollHeight > tourCard.clientHeight + 1) return;
    e.preventDefault();
  }

  function initTour() {
    if (!tourRoot) return;
    $$('[data-tour-start]').forEach(function (btn) {
      btn.addEventListener('click', function () { startTour(); });
    });
    if (tourClose) tourClose.addEventListener('click', function () { closeTour(); });
    if (tourNext) tourNext.addEventListener('click', function () { tourGo(1); });
    if (tourBack) tourBack.addEventListener('click', function () { tourGo(-1); });
    if (tourEmail) tourEmail.addEventListener('click', function () { closeTour(); });
    tourRoot.addEventListener('wheel', blockTourScroll, { passive: false });
    tourRoot.addEventListener('touchmove', blockTourScroll, { passive: false });
  }

  /* ========================================================================
     KEYBOARD SHORTCUTS SHEET (?)
     ======================================================================== */
  var shortcutsRoot = $('#shortcuts');
  var shortcutsPanel = $('#shortcutsPanel');
  var shortcutsState = { open: false, returnFocus: null, timer: 0, token: 0 };

  function openShortcuts() {
    if (!shortcutsRoot || shortcutsState.open) return;
    if (anyLayerOpen()) return;
    shortcutsState.returnFocus = document.activeElement && typeof document.activeElement.focus === 'function' ? document.activeElement : null;
    shortcutsState.token++;
    window.clearTimeout(shortcutsState.timer);
    shortcutsRoot.hidden = false;
    void shortcutsRoot.offsetWidth; // reflow so the opening transition plays
    shortcutsState.open = true;
    shortcutsRoot.classList.add('is-open');
    document.body.classList.add('is-locked');
    if (shortcutsPanel) {
      try { shortcutsPanel.focus({ preventScroll: true }); } catch (e) { shortcutsPanel.focus(); }
    }
  }

  function closeShortcuts(opts) {
    opts = opts || {};
    if (!shortcutsRoot || !shortcutsState.open) return;
    shortcutsState.open = false;
    shortcutsRoot.classList.remove('is-open');
    unlockBodyIfFree();
    var token = ++shortcutsState.token;
    window.clearTimeout(shortcutsState.timer);
    shortcutsState.timer = window.setTimeout(function () {
      if (!shortcutsState.open && token === shortcutsState.token) shortcutsRoot.hidden = true;
    }, prefersReduced() ? 0 : 200);
    if (opts.restore !== false) {
      var rf = shortcutsState.returnFocus;
      shortcutsState.returnFocus = null;
      if (rf && document.contains(rf) && typeof rf.focus === 'function') {
        try { rf.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
    }
  }

  function trapShortcutsFocus(e) {
    if (!shortcutsPanel) return;
    var focusables = $$('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])', shortcutsPanel).filter(function (el) {
      return !el.hidden && el.getClientRects().length > 0;
    });
    if (!focusables.length) { e.preventDefault(); shortcutsPanel.focus(); return; }
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var active = document.activeElement;
    if (e.shiftKey) {
      if (active === first || active === shortcutsPanel || !shortcutsPanel.contains(active)) { e.preventDefault(); last.focus(); }
    } else if (active === last || !shortcutsPanel.contains(active)) {
      e.preventDefault();
      shortcutsPanel.focus();
    }
  }

  function onShortcutsKey(e) {
    if (!shortcutsState.open) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); closeShortcuts(); return; }
    if (e.key === 'Tab') trapShortcutsFocus(e);
  }

  function isEditableTarget(t) {
    if (!t) return false;
    var tag = t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (t.isContentEditable) return true;
    return !!(t.closest && t.closest('[contenteditable="true"]'));
  }

  function initShortcuts() {
    if (!shortcutsRoot) return;
    $$('[data-shortcuts-open]').forEach(function (btn) {
      btn.addEventListener('click', function () { openShortcuts(); });
    });
    $$('[data-shortcuts-close]', shortcutsRoot).forEach(function (el) {
      el.addEventListener('click', function () { closeShortcuts(); });
    });
  }

  /* ========================================================================
     LANGUAGE SYNCHRONISATION
     ======================================================================== */
  var lastLang = currentLang();

  function onLanguageChange() {
    // Terminal: clear and re-boot in the new language
    if (tLog) {
      printBoot(true);
      if (tInput) tInput.value = '';
    }
    // Audit: recompute every check so results and labels match the new language
    if (auditState.hasRun) runAudit({ instant: true, force: true });
    else renderAuditIdle();
    // Palette: rebuild labels and search index in place
    if (paletteState.open) renderPalette(false);
    // Tour: refresh copy without moving the step
    if (tourState.open) renderTourStep({ scroll: false, focus: false });
  }

  function initLanguageObserver() {
    if (typeof MutationObserver === 'undefined') return;
    var mo = new MutationObserver(function () {
      var lang = currentLang();
      if (lang === lastLang) return;
      lastLang = lang;
      onLanguageChange();
    });
    mo.observe(docEl, { attributes: true, attributeFilter: ['data-lang'] });
  }

  /* ========================================================================
     INITIALISATION
     ======================================================================== */
  function initConsole() {
    consoleTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setConsoleTab(btn.getAttribute('data-console-tab'));
      });
    });
    var tablist = $('.console-tabs');
    if (tablist) tablist.addEventListener('keydown', onTablistKey);
    if (auditRunBtn) {
      auditRunBtn.addEventListener('click', function () {
        if (auditState.running) return;
        runAudit({ force: false });
      });
    }
    $$('[data-run-audit-top]').forEach(function (btn) {
      btn.addEventListener('click', function () { launchAudit(); });
    });
    renderAuditIdle();
  }

  function initPalette() {
    if (paletteKbd) {
      var isMac = /Mac|iPhone|iPad|iPod/i.test((navigator.platform || '') + ' ' + (navigator.userAgent || ''));
      paletteKbd.textContent = isMac ? '⌘ K' : 'Ctrl K';
    }
    $$('[data-palette-open]').forEach(function (btn) {
      btn.addEventListener('click', function () { openPalette(); });
    });
    if (paletteRoot) {
      $$('[data-palette-close]', paletteRoot).forEach(function (el) {
        el.addEventListener('click', function () { closePalette(); });
      });
    }
    if (paletteInput) {
      paletteInput.addEventListener('input', function () {
        paletteState.query = paletteInput.value;
        renderPalette(true);
      });
      paletteInput.addEventListener('keydown', onPaletteKey);
    }
    if (paletteList) {
      paletteList.addEventListener('click', function (e) {
        var el = e.target.closest ? e.target.closest('.pal-item') : null;
        if (!el) return;
        var idx = parseInt(el.getAttribute('data-pal-index'), 10);
        if (!isNaN(idx) && paletteState.items[idx]) execPaletteItem(paletteState.items[idx]);
      });
      paletteList.addEventListener('mousemove', function (e) {
        var el = e.target.closest ? e.target.closest('.pal-item') : null;
        if (!el) return;
        var idx = parseInt(el.getAttribute('data-pal-index'), 10);
        if (!isNaN(idx) && idx !== paletteState.index) highlightPaletteItem(idx, false);
      });
    }
  }

  function onGlobalKey(e) {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === 'k' || e.key === 'K')) {
      if (tourState.open || shortcutsState.open || $('#projectModal.is-open')) return;
      e.preventDefault();
      if (paletteState.open) closePalette(); else openPalette();
      return;
    }
    if (shortcutsState.open) { onShortcutsKey(e); return; }
    if (tourState.open) { onTourKey(e); return; }
    if (paletteState.open) {
      if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); closePalette(); }
      return;
    }
    if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (isEditableTarget(e.target) || anyLayerOpen()) return;
      e.preventDefault();
      openShortcuts();
    }
  }

  function init() {
    initTerminal();
    initConsole();
    initPalette();
    initTour();
    initShortcuts();
    initLanguageObserver();
    document.addEventListener('keydown', onGlobalKey);
  }

  init();
})();
