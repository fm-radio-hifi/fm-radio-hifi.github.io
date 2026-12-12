/* FM Radio: HiFi Radio AM FM — Obsidian Gold / Alabaster Theme Switcher, Zero-UA Language Auto-Sync, Video Facade, Console, Multi-Device Gallery & Smart Dock (v16) */
(function () {
  var THEME_KEY = 'fmradio_theme';
  var THEME_COLORS = { sapphire: '#08090C', riviera: '#F8F7F4' };

  function initLanguageSync() {
    try {
      var body = document.body;
      if (!body) { return; }
      var curPage = body.getAttribute('data-page') || '';
      var curLang = (body.getAttribute('data-lang') || 'en').toLowerCase();
      if (curPage.indexOf('guide/') === 0 || (location.pathname || '').indexOf('/guide/') !== -1) {
        return;
      }
      var search = location.search || '';
      if (search.indexOf('noredirect=1') !== -1) { return; }
      if (/[?&](hl|lang)=en(?=&|$|-)/i.test(search)) {
        try { localStorage.setItem('fmradio_lang_manual', 'en'); } catch (e) {}
        return;
      }

      var VALID = {
        en: 1, zh: 1, 'zh-tw': 1, hi: 1, id: 1, es: 1, pt: 1, de: 1, fr: 1, ja: 1, ko: 1,
        ru: 1, ar: 1, vi: 1, tr: 1, bn: 1, ur: 1, fa: 1, mr: 1, te: 1, ta: 1, gu: 1, kn: 1,
        pa: 1, th: 1, ms: 1, fil: 1, it: 1, pl: 1, uk: 1, nl: 1, sw: 1
      };
      var MAP = {
        en: 'en', hi: 'hi', id: 'id', 'in': 'id', es: 'es', pt: 'pt', de: 'de', fr: 'fr',
        ja: 'ja', ko: 'ko', ru: 'ru', ar: 'ar', vi: 'vi', tr: 'tr', bn: 'bn', ur: 'ur',
        fa: 'fa', mr: 'mr', te: 'te', ta: 'ta', gu: 'gu', kn: 'kn', pa: 'pa', th: 'th',
        ms: 'ms', fil: 'fil', tl: 'fil', it: 'it', pl: 'pl', uk: 'uk', nl: 'nl', sw: 'sw'
      };

      function detectSystemSlug() {
        var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
        for (var i = 0; i < list.length; i++) {
          var tag = String(list[i] || '').toLowerCase().replace(/_/g, '-');
          if (!tag) { continue; }
          var base = tag.split('-')[0];
          if (base === 'en') { return 'en'; }
          if (base === 'zh') {
            return (tag.indexOf('tw') !== -1 || tag.indexOf('hk') !== -1 || tag.indexOf('mo') !== -1 || tag.indexOf('hant') !== -1) ? 'zh-tw' : 'zh';
          }
          if (MAP[base]) { return MAP[base]; }
        }
        return 'en';
      }

      function buildRelativeTarget(targetSlug) {
        var isFile = location.protocol === 'file:';
        var slugFile = (curPage && curPage !== 'index') ? (curPage + '.html') : (isFile ? 'index.html' : '');
        var prefix = '';
        if (curLang === 'en') {
          prefix = (targetSlug === 'en') ? './' : (targetSlug + '/');
        } else {
          prefix = (targetSlug === 'en') ? '../' : ('../' + targetSlug + '/');
        }
        return prefix + slugFile + (location.search || '') + (location.hash || '');
      }

      // Local Windows file:/// double-click convenience (100% no-op on http/https):
      // resolves directory links like "./", "../", "zh/" directly to ".../index.html" so Chrome renders the page instead of a folder listing.
      if (location.protocol === 'file:') {
        document.addEventListener('click', function (ev) {
          var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
          if (!a) { return; }
          var raw = a.getAttribute('href') || '';
          if (!raw || raw.charAt(0) === '#' || /^(https?:|mailto:|tel:|javascript:)/i.test(raw)) { return; }
          var hashIdx = raw.indexOf('#');
          var hashPart = hashIdx >= 0 ? raw.slice(hashIdx) : '';
          var noHash = hashIdx >= 0 ? raw.slice(0, hashIdx) : raw;
          var qIdx = noHash.indexOf('?');
          var qPart = qIdx >= 0 ? noHash.slice(qIdx) : '';
          var pathPart = qIdx >= 0 ? noHash.slice(0, qIdx) : noHash;
          if (pathPart === '.' || pathPart === '..' || pathPart.slice(-1) === '/') {
            ev.preventDefault();
            var dir = pathPart.slice(-1) === '/' ? pathPart : (pathPart + '/');
            location.href = dir + 'index.html' + qPart + hashPart;
          }
        });
      }

      var initialSys = detectSystemSlug();
      var lastSys = initialSys;
      try {
        var storedSys = localStorage.getItem('fmradio_sys_lang_last') || '';
        if (storedSys && storedSys !== initialSys) {
          localStorage.removeItem('fmradio_lang_manual');
        }
        localStorage.setItem('fmradio_sys_lang_last', initialSys);
      } catch (e) {}

      var sameOriginRef = false;
      try {
        if (document.referrer) {
          var refHost = new URL(document.referrer).hostname;
          if (refHost && refHost === location.hostname) { sameOriginRef = true; }
        }
      } catch (e) {}

      if (curLang === 'en' && !sameOriginRef) {
        var manual = '';
        try { manual = localStorage.getItem('fmradio_lang_manual') || ''; } catch (e) {}
        if (manual !== 'en') {
          var target = (manual && VALID[manual]) ? manual : initialSys;
          if (target && target !== 'en') {
            location.replace(buildRelativeTarget(target));
            return;
          }
        }
      }

      function syncOnSystemChange() {
        var nextSys = detectSystemSlug();
        if (nextSys === lastSys) { return; }
        lastSys = nextSys;
        try {
          localStorage.setItem('fmradio_sys_lang_last', nextSys);
          localStorage.removeItem('fmradio_lang_manual');
        } catch (e) {}
        if (nextSys !== curLang && VALID[nextSys]) {
          location.replace(buildRelativeTarget(nextSys));
        }
      }

      window.addEventListener('languagechange', syncOnSystemChange);
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') { syncOnSystemChange(); }
      });
      window.addEventListener('pageshow', syncOnSystemChange);
    } catch (e) {}
  }

  var FM_PRESETS = [
    { freq: 98.5, label: 'Skyline Acoustic FM', kbps: '320 kbps' },
    { freq: 101.7, label: 'Metro Jazz Lounge', kbps: '256 kbps' },
    { freq: 89.9, label: 'World News Live', kbps: '192 kbps' },
    { freq: 104.3, label: 'Pacific Pop Hits', kbps: '320 kbps' }
  ];
  var AM_PRESETS = [
    { freq: 710, label: 'National News AM', kbps: '128 kbps' },
    { freq: 880, label: 'Morning Talk AM', kbps: '128 kbps' },
    { freq: 1010, label: 'Sports & Traffic AM', kbps: '128 kbps' },
    { freq: 1130, label: 'Global Finance AM', kbps: '160 kbps' }
  ];

  var EQ_PRESETS = {
    master: { dr: '+4.2 dB', sw: '124%', mode: 'PRO', bars: [52,58,64,68,66,60,55,50,48,47,48,50,53,56,60,64,66,64,60,56,54,56,60,65,70,74,76,74,70,66,62,58] },
    pop:    { dr: '+3.8 dB', sw: '118%', mode: 'PRO', bars: [66,72,76,72,64,54,48,46,48,52,56,60,62,60,56,52,50,52,56,62,68,72,74,72,68,64,60,58,56,54,52,50] },
    jazz:   { dr: '+4.8 dB', sw: '132%', mode: 'PRO', bars: [46,50,56,62,64,62,58,56,58,62,66,68,66,62,58,56,58,62,66,68,66,62,58,56,58,62,64,62,58,54,50,48] },
    tutor:  { dr: '+2.4 dB', sw: '100%', mode: 'PRO', bars: [24,26,28,32,36,42,50,60,72,80,86,88,88,86,82,78,74,70,66,60,54,48,44,40,38,36,34,32,30,28,26,24] },
    bass:   { dr: '+5.4 dB', sw: '120%', mode: 'PRO', bars: [92,90,88,84,78,70,60,52,46,44,44,46,48,50,52,54,54,52,50,50,52,54,58,62,64,62,58,54,50,46,44,42] },
    sleep:  { dr: '+1.2 dB', sw: '108%', mode: 'ECO', bars: [42,46,48,48,46,44,42,40,38,36,36,36,38,40,40,38,36,34,32,30,28,26,24,22,20,20,18,18,18,16,16,16] }
  };

  function initDualTheme() {
    var html = document.documentElement;
    var btn = document.getElementById('themeToggleBtn');
    var labelEl = document.getElementById('themeToggleLabel');
    var toastEl = document.getElementById('themeToast');
    var toastText = document.getElementById('themeToastText');
    var drawerOpts = document.querySelectorAll('[data-set-theme]');
    var toastTimer = null;

    var names = {
      sapphire: (btn && btn.getAttribute('data-name-sapphire')) || 'Obsidian Gold',
      riviera: (btn && btn.getAttribute('data-name-riviera')) || 'Studio Alabaster'
    };

    function applyTheme(theme, notify) {
      var mode = (theme === 'riviera') ? 'riviera' : 'sapphire';
      html.setAttribute('data-theme', mode);
      try { localStorage.setItem(THEME_KEY, mode); } catch (e) {}
      var metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) { metaTheme.setAttribute('content', THEME_COLORS[mode]); }
      var metaScheme = document.querySelector('meta[name="color-scheme"]');
      if (metaScheme) { metaScheme.setAttribute('content', mode === 'riviera' ? 'light' : 'only dark'); }
      if (labelEl) { labelEl.textContent = names[mode]; }
      if (btn) {
        var next = mode === 'sapphire' ? 'riviera' : 'sapphire';
        btn.setAttribute('title', names[mode] + ' -> ' + names[next]);
        btn.setAttribute('aria-label', names[mode]);
      }
      drawerOpts.forEach(function (opt) {
        opt.classList.toggle('is-active', opt.getAttribute('data-set-theme') === mode);
      });
      if (notify && toastEl && toastText) {
        toastText.textContent = names[mode];
        toastEl.classList.add('is-shown');
        if (toastTimer) { clearTimeout(toastTimer); }
        toastTimer = setTimeout(function () { toastEl.classList.remove('is-shown'); }, 1700);
      }
    }

    var initial = html.getAttribute('data-theme') === 'riviera' ? 'riviera' : 'sapphire';
    applyTheme(initial, false);

    if (btn) {
      btn.addEventListener('click', function () {
        var cur = html.getAttribute('data-theme') === 'riviera' ? 'riviera' : 'sapphire';
        applyTheme(cur === 'sapphire' ? 'riviera' : 'sapphire', true);
      });
    }
    drawerOpts.forEach(function (opt) {
      opt.addEventListener('click', function () {
        applyTheme(opt.getAttribute('data-set-theme'), true);
      });
    });
  }

  function initHeroVideo() {
    var cards = document.querySelectorAll('.fm-hero-video');
    if (!cards.length) { return; }

    // Dual-insurance video reachability detector (0ms instant local MP4 when YouTube is unavailable)
    // Layer 1: Edge region policy via fm:geo-policy (`yt: 0 | 1`)
    // Layer 2: Silent 1.2s local reachability probe if timezone is restricted OR edge signal did not arrive
    var ytAllowed = (typeof window.__FM_YT_ALLOWED === 'boolean') ? window.__FM_YT_ALLOWED : null;
    var probeStarted = false;
    var VIDEO_TAB_ID = 'v_' + Math.random().toString(36).slice(2) + '_' + Date.now();
    var videoFocusBc = null;
    try {
      if (typeof BroadcastChannel === 'function') {
        videoFocusBc = new BroadcastChannel('fm_radio_audio_focus');
      }
    } catch (e) { videoFocusBc = null; }

    function claimVideoAudioFocus() {
      try { window.dispatchEvent(new CustomEvent('fm:pause-tuner')); } catch (e) {}
      var payload = { type: 'focus', source: 'video', tabId: VIDEO_TAB_ID, ts: Date.now() };
      if (videoFocusBc) {
        try { videoFocusBc.postMessage(payload); } catch (e) {}
      }
      try { localStorage.setItem('fm_audio_focus_ping', JSON.stringify(payload)); } catch (e) {}
    }

    function isRestrictedTimezone() {
      try {
        var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        return /^(Asia\/Shanghai|Asia\/Chongqing|Asia\/Harbin|Asia\/Urumqi|Asia\/Kashgar|Asia\/Tehran|Asia\/Ashgabat|Asia\/Pyongyang)$/i.test(tz);
      } catch (e) {
        return false;
      }
    }

    function runSilentYtProbe() {
      if (probeStarted || ytAllowed !== null) { return; }
      probeStarted = true;
      if (typeof fetch !== 'function') { return; }
      var ctrl = (typeof AbortController === 'function') ? new AbortController() : null;
      var done = false;
      var tid = setTimeout(function () {
        if (done) { return; }
        done = true;
        if (ctrl) { try { ctrl.abort(); } catch (e) {} }
        if (ytAllowed === null) { ytAllowed = false; }
      }, 1200);
      try {
        var opts = { mode: 'no-cors', cache: 'no-store' };
        if (ctrl) { opts.signal = ctrl.signal; }
        fetch('https://www.youtube.com/favicon.ico', opts).then(function () {
          if (done) { return; }
          done = true;
          clearTimeout(tid);
          if (ytAllowed === null) { ytAllowed = true; }
        }).catch(function () {
          if (done) { return; }
          done = true;
          clearTimeout(tid);
          if (ytAllowed === null) { ytAllowed = false; }
        });
      } catch (e) {
        clearTimeout(tid);
        if (ytAllowed === null) { ytAllowed = false; }
      }
    }

    window.addEventListener('fm:geo-policy', function (ev) {
      if (ev && ev.detail && typeof ev.detail.yt === 'boolean') {
        ytAllowed = ev.detail.yt;
      }
    });

    if (ytAllowed === null) {
      if (isRestrictedTimezone()) {
        setTimeout(runSilentYtProbe, 240);
      } else {
        setTimeout(function () {
          if (ytAllowed === null) { runSilentYtProbe(); }
        }, 1150);
      }
    }

    cards.forEach(function (card, idx) {
      var facadeHtml = card.innerHTML;
      var activeCleanup = null;

      function restoreFacade() {
        if (activeCleanup) {
          var fn = activeCleanup;
          activeCleanup = null;
          try { fn(); } catch (e) {}
        }
        card.classList.remove('is-playing');
        card.innerHTML = facadeHtml;
      }

      // Bidirectional Audio Focus Arbiter: if radio starts on this page or another tab claims audio, silence & restore video immediately!
      window.addEventListener('fm:tuner-play', function () {
        if (card.classList.contains('is-playing')) {
          restoreFacade();
        }
      });
      if (videoFocusBc) {
        videoFocusBc.addEventListener('message', function (ev) {
          var d = ev && ev.data;
          if (d && d.tabId && d.tabId !== VIDEO_TAB_ID && card.classList.contains('is-playing')) {
            restoreFacade();
          }
        });
      }
      window.addEventListener('storage', function (ev) {
        if (ev && ev.key === 'fm_audio_focus_ping' && ev.newValue && card.classList.contains('is-playing')) {
          try {
            var d = JSON.parse(ev.newValue);
            if (d && d.tabId && d.tabId !== VIDEO_TAB_ID) { restoreFacade(); }
          } catch (e) {}
        }
      });

      function mountPosterUnderlay(posterSrc) {
        if (!posterSrc) { return; }
        var bg = document.createElement('img');
        bg.className = 'fm-hero-video__poster';
        bg.src = posterSrc;
        bg.alt = '';
        bg.setAttribute('aria-hidden', 'true');
        card.appendChild(bg);
      }

      function playLocalMp4(videoSrc, posterSrc) {
        if (!videoSrc) { restoreFacade(); return; }
        if (activeCleanup) {
          var prev = activeCleanup;
          activeCleanup = null;
          try { prev(); } catch (e) {}
        }
        card.innerHTML = '';
        mountPosterUnderlay(posterSrc);
        var vid = document.createElement('video');
        vid.className = 'fm-hero-video__media';
        vid.style.background = 'transparent';
        vid.src = videoSrc;
        if (posterSrc) { vid.poster = posterSrc; }
        vid.controls = true;
        vid.autoplay = true;
        vid.playsInline = true;
        vid.setAttribute('playsinline', '');
        vid.setAttribute('controlsList', 'nodownload');
        var finished = false;
        function onDone() {
          if (finished) { return; }
          finished = true;
          try { vid.pause(); } catch (e) {}
          restoreFacade();
        }
        vid.addEventListener('play', claimVideoAudioFocus);
        vid.addEventListener('ended', onDone);
        vid.addEventListener('timeupdate', function () {
          if (vid.duration && isFinite(vid.duration) && vid.duration > 10 && vid.currentTime >= vid.duration - 0.65) {
            onDone();
          }
        });
        vid.addEventListener('error', onDone);
        activeCleanup = function () {
          try { vid.pause(); vid.removeAttribute('src'); vid.load(); } catch (e) {}
        };
        card.appendChild(vid);
        var p = vid.play();
        if (p && typeof p.catch === 'function') { p.catch(function () {}); }
      }

      card.addEventListener('click', function () {
        if (card.classList.contains('is-playing')) { return; }
        var ytId = card.getAttribute('data-yt-id') || '';
        var videoSrc = card.getAttribute('data-video-src') || '';
        var posterSrc = card.getAttribute('data-poster-src') || '';
        if (!ytId && !videoSrc) { return; }
        claimVideoAudioFocus();
        card.classList.add('is-playing');
        card.innerHTML = '';

        // 0ms seamless local MP4 switch when visitor is in CN / YouTube-restricted region (zero YouTube requests!)
        var forceLocalMp4 = !!(videoSrc && (ytAllowed === false || window.__FM_YT_ALLOWED === false || (ytAllowed === null && isRestrictedTimezone())));
        if (ytId && !forceLocalMp4) {
          mountPosterUnderlay(posterSrc);
          var playerId = 'fmYtHero_' + idx;
          var originParam = '';
          if (window.location && (window.location.protocol === 'https:' || window.location.protocol === 'http:')) {
            originParam = '&origin=' + encodeURIComponent(window.location.origin);
          }
          var frame = document.createElement('iframe');
          frame.id = playerId;
          frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) +
            '?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1' + originParam;
          frame.title = card.getAttribute('aria-label') || 'FM Radio Official Demo';
          frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
          frame.allowFullscreen = true;
          frame.className = 'fm-hero-video__media';
          frame.style.background = 'transparent';

          var ytConnected = false;
          var timers = [];
          var lastDuration = 0;

          function sendHandshake() {
            if (!frame.contentWindow) { return; }
            try {
              frame.contentWindow.postMessage(JSON.stringify({
                event: 'listening', id: playerId, channel: 'widget'
              }), '*');
              frame.contentWindow.postMessage(JSON.stringify({
                event: 'command', func: 'addEventListener', args: ['onStateChange']
              }), '*');
            } catch (e) {}
          }

          function onYtMessage(ev) {
            if (!frame.contentWindow || ev.source !== frame.contentWindow) { return; }
            var msg = null;
            try {
              msg = (typeof ev.data === 'string') ? JSON.parse(ev.data) : ev.data;
            } catch (e) { return; }
            if (!msg || typeof msg !== 'object') { return; }
            ytConnected = true;

            if (msg.event === 'onError') {
              if (videoSrc) { playLocalMp4(videoSrc, posterSrc); } else { restoreFacade(); }
              return;
            }
            if (msg.event === 'onStateChange' && (msg.info === 1 || msg.info === 3)) {
              claimVideoAudioFocus();
              return;
            }
            if (msg.event === 'onStateChange' && msg.info === 0) {
              restoreFacade();
              return;
            }
            if (msg.event === 'infoDelivery' && msg.info && typeof msg.info === 'object') {
              if (msg.info.playerState === 1) {
                claimVideoAudioFocus();
              }
              if (typeof msg.info.duration === 'number' && msg.info.duration > 10) {
                lastDuration = msg.info.duration;
              }
              if (msg.info.playerState === 0) {
                restoreFacade();
                return;
              }
              if (typeof msg.info.currentTime === 'number' && lastDuration > 10 &&
                  msg.info.currentTime >= lastDuration - 0.65 && msg.info.playerState !== 2) {
                restoreFacade();
              }
            }
          }

          window.addEventListener('message', onYtMessage);
          frame.addEventListener('load', function () {
            sendHandshake();
            timers.push(setTimeout(sendHandshake, 350));
            timers.push(setTimeout(sendHandshake, 1100));
          });
          frame.addEventListener('error', function () {
            if (videoSrc) { playLocalMp4(videoSrc, posterSrc); } else { restoreFacade(); }
          });

          if (videoSrc) {
            timers.push(setTimeout(function () {
              if (!ytConnected && card.classList.contains('is-playing')) {
                ytAllowed = false;
                playLocalMp4(videoSrc, posterSrc);
              }
            }, 3200));
          }

          activeCleanup = function () {
            window.removeEventListener('message', onYtMessage);
            timers.forEach(function (t) { clearTimeout(t); });
            timers = [];
            if (frame.contentWindow) {
              try {
                frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'stopVideo', args: [] }), '*');
                frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*');
              } catch (e) {}
            }
          };
          card.appendChild(frame);
        } else {
          playLocalMp4(videoSrc, posterSrc);
        }
      });
    });
  }

  function initConsole() {
    var root = document.getElementById('hifiConsole');
    if (!root) { return; }

    var tabs = root.querySelectorAll('.console-tab');
    var panels = root.querySelectorAll('.console-panel');
    var gpCta = document.getElementById('consoleGpCta');
    var gpHook = document.getElementById('consoleGpHook');
    function syncConsoleCtaHook(key) {
      if (!gpCta || !gpHook) { return; }
      var txt = gpCta.getAttribute('data-hook-' + key);
      if (txt) { gpHook.textContent = txt; }
    }
    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-panel');
        tabs.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.classList.toggle('is-active', p.getAttribute('data-panel') === key);
        });
        syncConsoleCtaHook(key);
      });
    });

    var eqStage = document.getElementById('eqStage32');
    var eqDr = document.getElementById('eqDrOut');
    var eqSw = document.getElementById('eqSwOut');
    var eqMode = document.getElementById('eqModeOut');
    if (eqStage) {
      eqStage.innerHTML = '';
      var bars = [];
      for (var i = 0; i < 32; i++) {
        var bar = document.createElement('span');
        bar.className = 'eq-bar';
        bar.style.height = '50%';
        eqStage.appendChild(bar);
        bars.push(bar);
      }
      function applyEqPreset(key) {
        var cfg = EQ_PRESETS[key] || EQ_PRESETS.master;
        bars.forEach(function (bar, idx) {
          bar.style.height = (cfg.bars[idx] || 50) + '%';
        });
        if (eqDr) { eqDr.textContent = cfg.dr; }
        if (eqSw) { eqSw.textContent = cfg.sw; }
        if (eqMode) { eqMode.textContent = cfg.mode; }
      }
      root.querySelectorAll('[data-eq-preset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          root.querySelectorAll('[data-eq-preset]').forEach(function (x) { x.classList.remove('is-active'); });
          btn.classList.add('is-active');
          applyEqPreset(btn.getAttribute('data-eq-preset'));
        });
      });
      applyEqPreset('master');
    }

    var ccWords = root.querySelectorAll('.cc-word');
    var ccLookup = document.getElementById('ccLookupOut');
    ccWords.forEach(function (w) {
      w.addEventListener('click', function () {
        ccWords.forEach(function (x) { x.classList.remove('is-picked'); });
        w.classList.add('is-picked');
        if (ccLookup) { ccLookup.textContent = w.getAttribute('data-def') || w.textContent; }
      });
    });
  }

  function initGallery() {
    var rail = document.getElementById('gpRail');
    var filterBar = document.getElementById('gpFilterBar');
    var prev = document.getElementById('gpPrev');
    var next = document.getElementById('gpNext');
    var modal = document.getElementById('lbModal');
    var lbImg = document.getElementById('lbImg');
    var lbTitle = document.getElementById('lbTitle');
    var lbCounter = document.getElementById('lbCounter');
    var lbClose = document.getElementById('lbClose');
    var lbPrev = document.getElementById('lbPrev');
    var lbNext = document.getElementById('lbNext');
    if (!rail || !modal) { return; }

    function items() { return Array.prototype.slice.call(rail.querySelectorAll('.gp-item:not(.is-filtered-out)')); }
    function syncArrows() {
      if (!prev || !next) { return; }
      var maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
      var pos = Math.abs(rail.scrollLeft);
      prev.classList.toggle('is-hidden', pos <= 8);
      next.classList.toggle('is-hidden', pos >= maxScroll - 8);
    }

    if (filterBar) {
      var filterTabs = Array.prototype.slice.call(filterBar.querySelectorAll('.gp-tab'));
      var allItems = Array.prototype.slice.call(rail.querySelectorAll('.gp-item'));
      filterTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var cat = tab.getAttribute('data-cat') || 'all';
          filterTabs.forEach(function (t) {
            var active = t === tab;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          allItems.forEach(function (el) {
            var elCat = el.getAttribute('data-cat') || 'phone';
            var visible = (cat === 'all') || (elCat === cat) || (cat === 'phone' && elCat === 'feature');
            el.classList.toggle('is-filtered-out', !visible);
          });
          if (typeof tab.scrollIntoView === 'function') {
            try { tab.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' }); } catch (e) {}
          }
          rail.scrollTo({ left: 0, behavior: 'smooth' });
          setTimeout(syncArrows, 120);
        });
      });
    }
    if (prev) { prev.addEventListener('click', function () { rail.scrollBy({ left: -Math.max(280, rail.clientWidth * 0.72), behavior: 'smooth' }); }); }
    if (next) { next.addEventListener('click', function () { rail.scrollBy({ left: Math.max(280, rail.clientWidth * 0.72), behavior: 'smooth' }); }); }
    rail.addEventListener('scroll', syncArrows, { passive: true });
    window.addEventListener('resize', syncArrows, { passive: true });
    syncArrows();

    var isDown = false, dragX = 0, dragScroll = 0, moved = false;
    rail.addEventListener('mousedown', function (e) {
      if (e.button !== 0) { return; }
      isDown = true; moved = false; dragX = e.pageX; dragScroll = rail.scrollLeft;
      rail.classList.add('is-dragging');
    });
    window.addEventListener('mousemove', function (e) {
      if (!isDown) { return; }
      var dx = e.pageX - dragX;
      if (Math.abs(dx) > 6) { moved = true; e.preventDefault(); rail.scrollLeft = dragScroll - dx; }
    });
    window.addEventListener('mouseup', function () {
      if (!isDown) { return; }
      isDown = false; rail.classList.remove('is-dragging');
      setTimeout(function () { moved = false; }, 40);
    });

    var cur = 0;
    function show(idx) {
      var list = items();
      if (!list.length) { return; }
      cur = (idx + list.length) % list.length;
      var img = list[cur].querySelector('img');
      if (img && lbImg) {
        lbImg.src = img.getAttribute('src') || img.src;
        lbImg.alt = img.alt || '';
        if (lbTitle) { lbTitle.textContent = img.getAttribute('data-cap') || img.alt || ''; }
      }
      if (lbCounter) { lbCounter.textContent = (cur + 1) + ' / ' + list.length; }
    }
    function open(idx) {
      show(idx);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.documentElement.style.overflow = 'hidden';
    }
    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.documentElement.style.overflow = '';
    }

    rail.addEventListener('click', function (e) {
      if (moved) { return; }
      var btn = e.target.closest ? e.target.closest('.gp-item') : null;
      if (!btn) { return; }
      var idx = items().indexOf(btn);
      if (idx >= 0) { open(idx); }
    });
    if (lbClose) { lbClose.addEventListener('click', close); }
    if (lbPrev) { lbPrev.addEventListener('click', function (e) { e.stopPropagation(); show(cur - 1); }); }
    if (lbNext) { lbNext.addEventListener('click', function (e) { e.stopPropagation(); show(cur + 1); }); }
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.classList.contains('lb-stage')) { close(); }
    });
    window.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) { return; }
      if (e.key === 'Escape') { close(); }
      else if (e.key === 'ArrowLeft') { show(cur - 1); }
      else if (e.key === 'ArrowRight') { show(cur + 1); }
    });

    var sx = 0, sy = 0;
    modal.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
    }, { passive: true });
    modal.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) { return; }
      var dx = e.changedTouches[0].clientX - sx;
      var dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)) { show(dx < 0 ? cur + 1 : cur - 1); }
      else if (dy > 76 && Math.abs(dy) > Math.abs(dx)) { close(); }
    }, { passive: true });
  }

  function initNavigation() {
    var menuBtn = document.getElementById('menuBtn');
    var drawer = document.getElementById('siteDrawer');
    var dock = document.getElementById('mobileDock');
    var heroCta = document.getElementById('heroCta');
    var footer = document.getElementById('siteFooter');
    var langModal = document.getElementById('langModal');
    var langBtn = document.getElementById('langModalBtn');
    var langClose = document.getElementById('langModalClose');

    function syncDock() {
      if (!dock) { return; }
      var vw = window.innerWidth || 390;
      var vh = window.innerHeight || 800;
      if (vw >= 640 || vh <= 520) {
        dock.classList.remove('is-visible');
        return;
      }
      var scrollY = window.pageYOffset || window.scrollY || 0;
      var drawerOpen = drawer && !drawer.hasAttribute('hidden');
      var modalOpen = langModal && langModal.classList.contains('show');
      var heroVisible = false;
      if (heroCta) {
        var hr = heroCta.getBoundingClientRect();
        heroVisible = hr.bottom > 0 && hr.top < vh;
      }
      var footerVisible = false;
      if (footer) {
        var fr = footer.getBoundingClientRect();
        footerVisible = fr.top < vh + 24;
      }
      var docH = Math.max(document.body ? document.body.scrollHeight : 0, document.documentElement ? document.documentElement.scrollHeight : 0);
      var nearBottom = (vh + scrollY) >= (docH - 120);
      dock.classList.toggle('is-visible', scrollY > 180 && !drawerOpen && !modalOpen && !heroVisible && !footerVisible && !nearBottom);
    }

    function setDrawer(open) {
      if (!menuBtn || !drawer) { return; }
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        drawer.removeAttribute('hidden');
        var tEl = document.getElementById('themeToast');
        if (tEl) { tEl.classList.remove('is-shown'); }
      } else {
        drawer.setAttribute('hidden', '');
      }
      syncDock();
    }

    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        setDrawer(menuBtn.getAttribute('aria-expanded') !== 'true');
      });
      drawer.addEventListener('click', function (e) {
        if (e.target && e.target.closest('a')) { setDrawer(false); }
      });
    }

    function setLangModal(open) {
      if (!langModal) { return; }
      langModal.classList.toggle('show', open);
      langModal.setAttribute('aria-hidden', open ? 'false' : 'true');
      syncDock();
    }

    if (langBtn) { langBtn.addEventListener('click', function () { setLangModal(true); }); }
    if (langClose) { langClose.addEventListener('click', function () { setLangModal(false); }); }
    if (langModal) {
      langModal.addEventListener('click', function (e) {
        if (e.target === langModal) { setLangModal(false); return; }
        var opt = e.target && e.target.closest ? e.target.closest('.lang-opt') : null;
        if (opt) {
          var chosen = opt.getAttribute('data-lang-slug') || '';
          if (chosen) {
            try { localStorage.setItem('fmradio_lang_manual', chosen); } catch (err) {}
          }
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setDrawer(false);
        setLangModal(false);
      }
    });

    if (dock) {
      window.addEventListener('scroll', syncDock, { passive: true });
      window.addEventListener('resize', syncDock);
      syncDock();
    }
  }

  function initRelatedAppDetection() {
    if (!navigator || typeof navigator.getInstalledRelatedApps !== 'function') { return; }
    navigator.getInstalledRelatedApps().then(function (apps) {
      var installed = Array.isArray(apps) && apps.some(function (a) {
        return a && a.id === 'com.hifiradio.fmradio';
      });
      if (!installed) { return; }
      var dockBtn = document.getElementById('dockActionBtn');
      var dockLabel = document.getElementById('dockActionLabel');
      if (dockBtn) {
        var openHref = dockBtn.getAttribute('data-open-href');
        var openLabel = dockBtn.getAttribute('data-open-label');
        if (openHref) {
          dockBtn.setAttribute('href', openHref);
          dockBtn.removeAttribute('target');
        }
        if (dockLabel && openLabel) {
          dockLabel.textContent = openLabel;
        }
      }
    }).catch(function () {});
  }

  function initHubPillars() {
    var groups = document.querySelectorAll('.hub-pillar');
    if (!groups.length) { return; }
    if ((window.innerWidth || 0) >= 860) {
      groups.forEach(function (g) { g.setAttribute('open', ''); });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLanguageSync();
    initDualTheme();
    initHeroVideo();
    initConsole();
    initGallery();
    initHubPillars();
    initNavigation();
    initRelatedAppDetection();
  });
})();
