/* HiFi Radio: Live AM FM Tuner — Wave-20 Obsidian Gold / Alabaster Theme, Zero-Firebase Play Attribution, 25s Live Tuner CRO, Lazy Multi-Device Gallery & Lightweight PWA (v20) */
(function () {
  if (window.__FM_APP_INIT_DONE) { return; }
  window.__FM_APP_INIT_DONE = true;

  var THEME_KEY = 'fmradio_theme';
  var THEME_COLORS = { sapphire: '#08090C', riviera: '#F8F7F4' };

  // Local Windows file:/// double-click convenience (100% no-op on http/https):
  // resolves directory links like "./", "../", "zh/" directly to ".../index.html" across ALL pages including /guide/.
  function initLocalFilePreview() {
    if (location.protocol !== 'file:') { return; }
    if (document.documentElement.dataset.fmFileBound === '1') { return; }
    document.documentElement.dataset.fmFileBound = '1';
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

  // Google Search Central compliant non-blocking language suggestion banner:
  // Zero automatic URL redirection; preserves stable HTTP 200 URLs for all search crawlers and users.
  function initLanguageSuggestionBanner() {
    try {
      var body = document.body;
      if (!body) { return; }
      if (navigator.webdriver || /bot|crawl|spider|slurp|google|bing|duckduck|applebot|yandex|baidu|lighthouse|inspectiontool/i.test(navigator.userAgent || '')) {
        return;
      }
      var curPage = body.getAttribute('data-page') || '';
      var curLang = (body.getAttribute('data-lang') || 'en').toLowerCase();
      var isPartialEnOnly = (curPage.indexOf('guide/') === 0 || (location.pathname || '').indexOf('/guide/') !== -1);
      if (isPartialEnOnly) { return; }

      var search = location.search || '';
      if (search.indexOf('noredirect=1') !== -1 || /[?&](hl|lang)=/i.test(search)) { return; }

      try {
        if (localStorage.getItem('fmradio_lang_banner_dismissed') === '1') { return; }
        if (localStorage.getItem('fmradio_lang_manual')) { return; }
      } catch (e) {}

      var LANG_META = {
        en: ['View this page in English?', 'Switch to English'],
        zh: ['检测到浏览器语言为简体中文，切换至中文版？', '切换简体中文'],
        'zh-tw': ['偵測到瀏覽器語言為繁體中文，切換至繁體中文版？', '切換繁體中文'],
        hi: ['क्या आप इस पेज को हिन्दी में देखना चाहते हैं?', 'हिन्दी में देखें'],
        id: ['Lihat halaman ini dalam Bahasa Indonesia?', 'Ganti ke Indonesia'],
        es: ['¿Prefieres ver esta página en Español?', 'Cambiar a Español'],
        pt: ['Prefere ver esta página em Português?', 'Mudar para Português'],
        de: ['Diese Seite auf Deutsch anzeigen?', 'Auf Deutsch wechseln'],
        fr: ['Afficher cette page en Français ?', 'Passer en Français'],
        ja: ['このページを日本語で表示しますか？', '日本語に切替'],
        ko: ['이 페이지를 한국어로 보시겠습니까?', '한국어로 전환'],
        ru: ['Открыть эту страницу на русском языке?', 'Перейти на русский'],
        ar: ['هل تفضل عرض هذه الصفحة باللغة العربية؟', 'التبديل للعربية'],
        vi: ['Xem trang này bằng Tiếng Việt?', 'Chuyển sang Tiếng Việt'],
        tr: ['Bu sayfayı Türkçe görüntülemek ister misiniz?', 'Türkçeye geç'],
        bn: ['এই পৃষ্ঠাটি বাংলায় দেখতে চান?', 'বাংলায় দেখুন'],
        ur: ['کیا آپ یہ صفحہ اردو میں دیکھنا چاہتے ہیں؟', 'اردو میں دیکھیں'],
        fa: ['آیا می‌خواهید این صفحه را به فارسی ببینید؟', 'تغییر به فارسی'],
        mr: ['हे पृष्ठ मराठीत पाहायचे आहे का?', 'मराठीत पहा'],
        te: ['ఈ పేజీని తెలుగులో చూడాలా?', 'తెలుగులోకి మార్చండి'],
        ta: ['இந்தப் பக்கத்தைத் தமிழில் பார்க்கவா?', 'தமிழில் பார்க்க'],
        gu: ['આ પેજ ગુજરાતીમાં જોવું છે?', 'ગુજરાતીમાં જુઓ'],
        kn: ['ಈ ಪುಟವನ್ನು ಕನ್ನಡದಲ್ಲಿ ನೋಡಬೇಕೇ?', 'ಕನ್ನಡಕ್ಕೆ ಬದಲಿಸಿ'],
        pa: ['ਕੀ ਤੁਸੀਂ ਇਹ ਪੰਨਾ ਪੰਜਾਬੀ ਵਿੱਚ ਦੇਖਣਾ ਚਾਹੁੰਦੇ ਹੋ?', 'ਪੰਜਾਬੀ ਵਿੱਚ ਦੇਖੋ'],
        th: ['ต้องการดูหน้านี้เป็นภาษาไทยหรือไม่?', 'เปลี่ยนเป็นภาษาไทย'],
        ms: ['Lihat halaman ini dalam Bahasa Melayu?', 'Tukar ke Melayu'],
        fil: ['Tingnan ang pahinang ito sa Filipino?', 'Lumipat sa Filipino'],
        it: ['Vuoi visualizzare questa pagina in Italiano?', 'Passa a Italiano'],
        pl: ['Wyświetlić tę stronę po polsku?', 'Przełącz na polski'],
        uk: ['Переглянути цю сторінку українською?', 'Перейти на українську'],
        nl: ['Deze pagina in het Nederlands bekijken?', 'Naar Nederlands'],
        sw: ['Tazama ukurasa huu kwa Kiswahili?', 'Badili kwa Kiswahili']
      };
      var LEGACY_ALIAS = { 'in': 'id', iw: 'he', ji: 'yi', mo: 'ro', no: 'nb', nn: 'nb', tl: 'fil' };

      function normalizeTagToSiteSlug(rawTag) {
        var tag = String(rawTag || '').trim().toLowerCase().replace(/_/g, '-');
        if (!tag) { return ''; }
        var parts = tag.split('-');
        var base = parts[0];
        if (!base) { return ''; }
        if (base === 'zh') {
          var isHant = parts.indexOf('hant') !== -1 || parts.indexOf('tw') !== -1 ||
                       parts.indexOf('hk') !== -1 || parts.indexOf('mo') !== -1;
          return isHant ? 'zh-tw' : 'zh';
        }
        var canonical = LEGACY_ALIAS[base] || base;
        return LANG_META[canonical] ? canonical : '';
      }

      function detectSystemSlug() {
        var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
        for (var i = 0; i < list.length; i++) {
          var matched = normalizeTagToSiteSlug(list[i]);
          if (matched) { return matched; }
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
        return prefix + slugFile + (location.hash || '');
      }

      var preferred = detectSystemSlug();
      if (!preferred || preferred === curLang || !LANG_META[preferred]) { return; }
      if (document.getElementById('fmLangBanner')) { return; }

      var copy = LANG_META[preferred];
      var banner = document.createElement('aside');
      banner.id = 'fmLangBanner';
      banner.className = 'fm-lang-banner';
      banner.setAttribute('role', 'region');
      banner.setAttribute('aria-label', copy[0]);
      if (preferred === 'ar' || preferred === 'ur' || preferred === 'fa') {
        banner.setAttribute('dir', 'rtl');
      }

      var msg = document.createElement('span');
      msg.className = 'fm-lang-banner__text';
      msg.textContent = copy[0];

      var actions = document.createElement('div');
      actions.className = 'fm-lang-banner__actions';

      var link = document.createElement('a');
      link.className = 'fm-lang-banner__cta';
      link.href = buildRelativeTarget(preferred);
      link.textContent = copy[1];
      link.addEventListener('click', function () {
        try { localStorage.setItem('fmradio_lang_manual', preferred); } catch (e) {}
      });

      var closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'fm-lang-banner__close';
      closeBtn.setAttribute('aria-label', 'Dismiss');
      closeBtn.textContent = '\u00D7';
      closeBtn.addEventListener('click', function () {
        try { localStorage.setItem('fmradio_lang_banner_dismissed', '1'); } catch (e) {}
        if (banner.parentNode) { banner.parentNode.removeChild(banner); }
      });

      actions.appendChild(link);
      actions.appendChild(closeBtn);
      banner.appendChild(msg);
      banner.appendChild(actions);
      body.appendChild(banner);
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

    if (btn && btn.dataset.fmBound !== '1') {
      btn.dataset.fmBound = '1';
      btn.addEventListener('click', function () {
        var cur = html.getAttribute('data-theme') === 'riviera' ? 'riviera' : 'sapphire';
        applyTheme(cur === 'sapphire' ? 'riviera' : 'sapphire', true);
      });
    }
    drawerOpts.forEach(function (opt) {
      if (opt.dataset.fmBound === '1') { return; }
      opt.dataset.fmBound = '1';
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

    // Lazy multi-device gallery hydration (keeps initial homepage HTML lean for SEO while preserving 100% of all 39 items on interaction)
    var extraHydrated = false;
    var extraScript = document.getElementById('gpExtraData');
    function hydrateExtraGallery() {
      if (extraHydrated || !extraScript) { return; }
      extraHydrated = true;
      try {
        var extraList = JSON.parse(extraScript.textContent || '[]');
        if (!Array.isArray(extraList) || !extraList.length) { return; }
        var frag = document.createDocumentFragment();
        var clsByCat = { tablet: 'gp-item--wide', chromebook: 'gp-item--wide', xr: 'gp-item--xr', wear: 'gp-item--wear' };
        var dimByCat = { tablet: [960, 540], chromebook: [960, 540], xr: [960, 600], wear: [454, 454] };
        for (var k = 0; k < extraList.length; k++) {
          var row = extraList[k];
          if (!row || row.length < 3) { continue; }
          var cat = row[0], src = row[1], cap = row[2];
          var dims = dimByCat[cat] || [960, 540];
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'gp-item ' + (clsByCat[cat] || 'gp-item--wide');
          btn.setAttribute('data-cat', cat);
          btn.setAttribute('aria-label', cap);
          var imgEl = document.createElement('img');
          imgEl.src = src;
          imgEl.setAttribute('data-cap', cap);
          imgEl.alt = cap;
          imgEl.width = dims[0];
          imgEl.height = dims[1];
          imgEl.loading = 'lazy';
          imgEl.decoding = 'async';
          var cue = document.createElement('span');
          cue.className = 'gp-zoom-cue';
          cue.setAttribute('aria-hidden', 'true');
          cue.innerHTML = '<svg aria-hidden="true"><use href="#i-zoom"/></svg>';
          btn.appendChild(imgEl);
          btn.appendChild(cue);
          frag.appendChild(btn);
        }
        rail.appendChild(frag);
      } catch (e) {}
    }

    function syncArrows() {
      if (!prev || !next) { return; }
      var maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
      var pos = Math.abs(rail.scrollLeft);
      prev.classList.toggle('is-hidden', pos <= 8);
      next.classList.toggle('is-hidden', !extraScript && pos >= maxScroll - 8);
    }

    if (filterBar) {
      var filterTabs = Array.prototype.slice.call(filterBar.querySelectorAll('.gp-tab'));
      filterTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var cat = tab.getAttribute('data-cat') || 'all';
          if (cat !== 'phone') { hydrateExtraGallery(); }
          var allItems = Array.prototype.slice.call(rail.querySelectorAll('.gp-item'));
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
    if (next) { next.addEventListener('click', function () { hydrateExtraGallery(); rail.scrollBy({ left: Math.max(280, rail.clientWidth * 0.72), behavior: 'smooth' }); }); }
    rail.addEventListener('scroll', function () {
      if (!extraHydrated && extraScript && Math.abs(rail.scrollLeft) > 220) { hydrateExtraGallery(); }
      syncArrows();
    }, { passive: true });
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
      hydrateExtraGallery();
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
    var langModal = document.getElementById('langModal');
    var langBtn = document.getElementById('langModalBtn');
    var langClose = document.getElementById('langModalClose');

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
    }

    if (menuBtn && drawer && menuBtn.dataset.fmBound !== '1') {
      menuBtn.dataset.fmBound = '1';
      menuBtn.addEventListener('click', function (e) {
        e.preventDefault();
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
    }

    if (langBtn && langBtn.dataset.fmBound !== '1') {
      langBtn.dataset.fmBound = '1';
      langBtn.addEventListener('click', function (e) {
        e.preventDefault();
        setDrawer(false);
        setLangModal(true);
      });
    }
    if (langClose && langClose.dataset.fmBound !== '1') {
      langClose.dataset.fmBound = '1';
      langClose.addEventListener('click', function () { setLangModal(false); });
    }
    if (langModal && langModal.dataset.fmBound !== '1') {
      langModal.dataset.fmBound = '1';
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
  }

  function initHubPillars() {
    var groups = document.querySelectorAll('.hub-pillar');
    if (!groups.length) { return; }
    if ((window.innerWidth || 0) >= 860) {
      groups.forEach(function (g) { g.setAttribute('open', ''); });
    }
  }

  // Zero-Firebase Search-Engine Referrer Attribution for Google Play Console Acquisition Reports:
  // Preserves session-first external source in sessionStorage (zero cookies, zero PII) and maps to 5 macro utm_campaign pillars.
  function initPlayAttribution() {
    try {
      var STORE_KEY = 'fmradio_acq_src';
      var src = '';
      try { src = sessionStorage.getItem(STORE_KEY) || ''; } catch (e) {}

      if (!src) {
        var ref = (document.referrer || '').toLowerCase();
        if (ref) {
          var host = '';
          try { host = (new URL(ref)).hostname.toLowerCase(); } catch (e) { host = ref; }
          if (host.indexOf('hifiradio.app') !== -1 || host.indexOf('fm-radio-hifi.github.io') !== -1) {
            src = 'web_direct';
          } else if (/(^|\.)google\./.test(host) || ref.indexOf('com.google.android.googlequicksearchbox') !== -1) {
            src = 'web_google';
          } else if (/(^|\.)bing\.com$/.test(host) || host.indexOf('.bing.') !== -1) {
            src = 'web_bing';
          } else if (/(chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|copilot\.microsoft\.com|gemini\.google\.com|you\.com|phind\.com)/.test(host)) {
            src = 'web_ai';
          } else if (/(youtube\.com|youtu\.be)$/.test(host)) {
            src = 'web_youtube';
          } else if (/(alternativeto\.net|saashub\.com|uptodown\.com|reddit\.com|github\.com|producthunt\.com|xdaforums\.com|news\.ycombinator\.com|t\.co|x\.com|facebook\.com)/.test(host)) {
            src = 'web_ref';
          } else if (host) {
            src = 'web_ref';
          }
        }
        if (!src) { src = 'web_direct'; }
        try { sessionStorage.setItem(STORE_KEY, src); } catch (e) {}
      }

      var pageId = (document.body && document.body.getAttribute('data-page')) || 'index';
      function macroCampaign(rawCamp) {
        var k = String(rawCamp || pageId || 'tuner').toLowerCase();
        if (k === 'tuner' || k === 'eq_flac' || k === 'subtitles' || k === 'multidevice' || k === 'guide') { return k; }
        if (k.indexOf('guide/') === 0 || k.indexOf('alternative') !== -1 || k.indexOf('replacement') !== -1 || k.indexOf('smartwatch') !== -1 || k.indexOf('chromebook') !== -1) { return 'guide'; }
        if (k.indexOf('subtitle') !== -1 || k.indexOf('bilingual') !== -1 || k.indexOf('learn-english') !== -1) { return 'subtitles'; }
        if (k.indexOf('equalizer') !== -1 || k.indexOf('flac') !== -1 || k.indexOf('lrc') !== -1 || k.indexOf('acoustic') !== -1 || k.indexOf('mastering') !== -1 || k.indexOf('lossless') !== -1) { return 'eq_flac'; }
        if (k.indexOf('auto') !== -1 || k.indexOf('dlna') !== -1 || k.indexOf('cast') !== -1 || k.indexOf('podcast') !== -1 || k.indexOf('sleep') !== -1) { return 'multidevice'; }
        return 'tuner';
      }

      var links = document.querySelectorAll('a[href*="play.google.com/store/apps/details?id=com.hifiradio.fmradio"]');
      links.forEach(function (a) {
        try {
          var u = new URL(a.getAttribute('href'), location.href);
          u.searchParams.delete('hl');
          var existingRef = u.searchParams.get('referrer') || '';
          var refParams = new URLSearchParams(existingRef);
          var camp = macroCampaign(refParams.get('utm_campaign') || pageId);
          u.searchParams.set('referrer', 'utm_source=' + src + '&utm_campaign=' + camp);
          a.setAttribute('href', u.toString());
        } catch (e) {}
      });
    } catch (e) {}
  }

  // Contextual 25-second active listening conversion highlight (zero blocking popups)
  function initTunerConversionNudge() {
    try {
      var playBtn = document.getElementById('tunerPlayBtn');
      var ctaStrip = document.getElementById('consoleGpCta');
      var ctaHook = document.getElementById('consoleGpHook');
      if (!playBtn || !ctaStrip) { return; }

      var ENGAGED_COPY = {
        en: 'Enjoying live radio? Unlock 32-Band EQ, Offline AI Subtitles & Screen-Off Background Play free',
        zh: '听得尽兴？前往 Android 版解锁 32 段均衡器、离线 AI 双语字幕与息屏省电后台播放',
        'zh-tw': '聽得盡興？前往 Android 版解鎖 32 段等化器、離線 AI 雙語字幕與息屏省電背景播放',
        es: '¿Te gusta la radio en vivo? Desbloquea EQ de 32 bandas, subtítulos IA y audio en segundo plano',
        pt: 'Curtindo a rádio ao vivo? Desbloqueie EQ de 32 bandas, legendas IA e reprodução em segundo plano',
        de: 'Gefällt Ihnen das Live-Radio? 32-Band-EQ, Offline-KI-Untertitel & Hintergrundwiedergabe kostenlos',
        fr: 'Vous aimez la radio en direct ? Débloquez EQ 32 bandes, sous-titres IA et écoute écran éteint',
        ja: 'ライブ放送を楽しんでいますか？32バンドEQ・オフラインAI字幕・バックグラウンド再生を無料で',
        ko: '라이브 라디오가 마음에 드시나요? 32밴드 EQ · 오프라인 AI 자막 · 화면 끄고 백그라운드 재생 무료',
        ru: 'Нравится прямой эфир? Откройте 32-полосный EQ, офлайн ИИ-субтитры и фоновое воспроизведение',
        ar: 'هل تستمتع بالبث المباشر؟ افتح معادل 32 نطاقاً والترجمة الفورية والتشغيل في الخلفية مجاناً',
        tr: 'Canlı radyoyu beğendiniz mi? 32 Bant EQ, Çevrimdışı AI Altyazı ve Arka Planda Çalmayı açın',
        id: 'Suka radio langsung ini? Buka EQ 32-Band, Subtitle AI Offline & Putar Latar Belakang gratis',
        hi: 'लाइव रेडियो पसंद आया? 32-बैंड EQ, ऑफलाइन AI सबटाइटल और बैकग्राउंड प्ले मुफ्त अनलॉक करें',
        fa: 'از رادیو زنده لذت می‌برید؟ اکولایزر ۳۲ بانده، زیرنویس آفلاین و پخش پس‌زمینه را رایگان باز کنید'
      };

      var listenedSec = 0;
      var triggered = false;
      var timerId = null;

      function stopTicker() {
        if (timerId) { clearInterval(timerId); timerId = null; }
      }

      function startTicker() {
        if (triggered || timerId) { return; }
        timerId = setInterval(function () {
          if (document.hidden) { return; }
          var isPlaying = playBtn.getAttribute('aria-pressed') === 'true' || playBtn.classList.contains('is-playing');
          if (!isPlaying) { stopTicker(); return; }
          listenedSec += 1;
          if (listenedSec >= 25 && !triggered) {
            triggered = true;
            stopTicker();
            ctaStrip.classList.add('is-engaged');
            var lang = ((document.body && document.body.getAttribute('data-lang')) || 'en').toLowerCase();
            if (ctaHook && ENGAGED_COPY[lang]) {
              ctaHook.textContent = ENGAGED_COPY[lang];
            }
          }
        }, 1000);
      }

      window.addEventListener('fm:tuner-play', startTicker);
      window.addEventListener('fm:pause-tuner', stopTicker);
    } catch (e) {}
  }

  // Lightweight static-shell PWA registration + subtle non-blocking Home-Screen Install chip (zero APK, zero cloaking)
  function initPwaSupport() {
    try {
      if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
        return;
      }
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
      }
      var isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
      if (isStandalone) { return; }

      var deferredPrompt = null;
      var legalBar = document.querySelector('.tuner-legal-micro');
      var lang = ((document.body && document.body.getAttribute('data-lang')) || 'en').toLowerCase();
      var PWA_LABELS = {
        zh: '添加到主屏幕',
        'zh-tw': '加入主畫面',
        ja: 'ホーム画面に追加',
        ko: '홈 화면에 추가',
        es: 'Añadir acceso',
        pt: 'Adicionar à tela',
        de: 'Zum Startbildschirm',
        fr: 'Ajouter à l’écran',
        ru: 'На экран «Домой»'
      };

      window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        deferredPrompt = e;
        if (!legalBar || document.getElementById('fmPwaInstallBtn')) { return; }
        var btn = document.createElement('button');
        btn.id = 'fmPwaInstallBtn';
        btn.type = 'button';
        btn.className = 'tuner-pwa-btn';
        btn.textContent = PWA_LABELS[lang] || 'Add Web App';
        btn.addEventListener('click', function () {
          if (!deferredPrompt) { return; }
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then(function () {
            deferredPrompt = null;
            if (btn.parentNode) { btn.parentNode.removeChild(btn); }
          }).catch(function () {});
        });
        legalBar.appendChild(btn);
      });
    } catch (e) {}
  }

  function bootApp() {
    initLocalFilePreview();
    initPlayAttribution();
    initLanguageSuggestionBanner();
    initDualTheme();
    initHeroVideo();
    initConsole();
    initTunerConversionNudge();
    initPwaSupport();
    initGallery();
    initHubPillars();
    initNavigation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootApp);
  } else {
    bootApp();
  }
})();
