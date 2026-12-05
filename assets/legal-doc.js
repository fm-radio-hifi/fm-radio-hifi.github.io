/* FM Radio: HiFi Radio AM FM — Official Legal Trust Center Controller (v1) */
(function () {
  var LEGAL_THEME_KEY = 'fmradio_legal_theme';
  var html = document.documentElement;
  var themeBtn = document.getElementById('legalThemeBtn');
  var themeLbl = document.getElementById('legalThemeLabel');
  var drawerOpts = document.querySelectorAll('[data-set-theme]');

  function applyLegalTheme(mode, persist) {
    var m = (mode === 'sapphire') ? 'sapphire' : 'riviera';
    html.setAttribute('data-theme', m);
    if (persist) {
      try { localStorage.setItem(LEGAL_THEME_KEY, m); } catch (e) {}
    }
    var mt = document.querySelector('meta[name="theme-color"]');
    if (mt) { mt.setAttribute('content', m === 'sapphire' ? '#0B0E14' : '#FFFFFF'); }
    var mc = document.querySelector('meta[name="color-scheme"]');
    if (mc) { mc.setAttribute('content', m === 'sapphire' ? 'dark' : 'light'); }
    if (themeLbl) { themeLbl.textContent = (m === 'sapphire') ? 'Dark' : 'Light'; }
    drawerOpts.forEach(function (opt) {
      opt.classList.toggle('is-active', opt.getAttribute('data-set-theme') === m);
    });
  }

  var initial = (html.getAttribute('data-theme') === 'sapphire') ? 'sapphire' : 'riviera';
  applyLegalTheme(initial, false);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var cur = html.getAttribute('data-theme') === 'sapphire' ? 'sapphire' : 'riviera';
      applyLegalTheme(cur === 'sapphire' ? 'riviera' : 'sapphire', true);
    });
  }
  drawerOpts.forEach(function (opt) {
    opt.addEventListener('click', function () {
      applyLegalTheme(opt.getAttribute('data-set-theme'), true);
    });
  });

  /* Language Modal */
  var langModal = document.getElementById('langModal');
  var langBtn = document.getElementById('langModalBtn');
  var langClose = document.getElementById('langModalClose');
  function setLangModal(open) {
    if (!langModal) { return; }
    langModal.classList.toggle('show', open);
    langModal.setAttribute('aria-hidden', open ? 'false' : 'true');
  }
  if (langBtn) { langBtn.addEventListener('click', function () { setLangModal(true); }); }
  if (langClose) { langClose.addEventListener('click', function () { setLangModal(false); }); }
  if (langModal) {
    langModal.addEventListener('click', function (e) { if (e.target === langModal) { setLangModal(false); } });
    langModal.querySelectorAll('a[data-lang-slug]').forEach(function (a) {
      a.addEventListener('click', function () {
        try { localStorage.setItem('fmradio_lang_manual', a.getAttribute('data-lang-slug') || 'en'); } catch (e) {}
      });
    });
  }

  /* Navigation Drawer */
  var menuBtn = document.getElementById('menuBtn');
  var drawer = document.getElementById('siteDrawer');
  function setDrawer(open) {
    if (!menuBtn || !drawer) { return; }
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { drawer.removeAttribute('hidden'); } else { drawer.setAttribute('hidden', ''); }
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setDrawer(drawer && drawer.hasAttribute('hidden'));
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setLangModal(false);
      setDrawer(false);
    }
  });

  /* Sticky Sidebar TOC Scroll-Spy */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.ldoc-sidebar a[data-toc-link]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var linkMap = {};
    var sections = [];
    tocLinks.forEach(function (a) {
      var id = a.getAttribute('data-toc-link');
      var el = id && document.getElementById(id);
      if (el) {
        linkMap[id] = a;
        sections.push(el);
      }
    });
    function setActive(id) {
      tocLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-toc-link') === id); });
    }
    if (sections.length) { setActive(sections[0].id); }
    var io = new IntersectionObserver(function (entries) {
      var best = null;
      entries.forEach(function (en) {
        if (en.isIntersecting && (!best || en.boundingClientRect.top < best.boundingClientRect.top)) {
          best = en;
        }
      });
      if (best && best.target && best.target.id) {
        setActive(best.target.id);
      }
    }, { rootMargin: '-84px 0px -65% 0px', threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  }
})();
