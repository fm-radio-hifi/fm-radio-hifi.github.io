/* FM Radio: HiFi Radio AM FM — Obsidian Gold / Alabaster Theme Switcher, Video Facade, Console, Multi-Device Gallery & Smart Dock (v9) */
(function () {
  var THEME_KEY = 'fmradio_theme';
  var THEME_COLORS = { sapphire: '#08090C', riviera: '#F8F7F4' };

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
        card.classList.add('is-playing');
        card.innerHTML = '';

        if (ytId) {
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
            if (msg.event === 'onStateChange' && msg.info === 0) {
              restoreFacade();
              return;
            }
            if (msg.event === 'infoDelivery' && msg.info && typeof msg.info === 'object') {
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
                playLocalMp4(videoSrc, posterSrc);
              }
            }, 5500));
          }

          activeCleanup = function () {
            window.removeEventListener('message', onYtMessage);
            timers.forEach(function (t) { clearTimeout(t); });
            timers = [];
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
      });
    });

    var band = 'FM';
    var slider = document.getElementById('tunerSlider');
    var freqOut = document.getElementById('tunerFreqOut');
    var unitOut = document.getElementById('tunerUnitOut');
    var stOut = document.getElementById('tunerStationOut');
    var kbpsOut = document.getElementById('tunerKbpsOut');
    var scaleBox = document.getElementById('tunerScale');
    var presetBox = document.getElementById('tunerPresets');
    var bandBtns = root.querySelectorAll('.band-pill');

    function updateTunerDisplay(val) {
      var num = parseFloat(val);
      if (band === 'FM') {
        if (freqOut) { freqOut.textContent = num.toFixed(1); }
        if (unitOut) { unitOut.textContent = 'MHz'; }
        var nearest = FM_PRESETS.reduce(function (a, b) {
          return Math.abs(b.freq - num) < Math.abs(a.freq - num) ? b : a;
        });
        if (stOut) { stOut.textContent = nearest.label; }
        if (kbpsOut) { kbpsOut.textContent = nearest.kbps; }
      } else {
        var amVal = Math.round(num);
        if (freqOut) { freqOut.textContent = String(amVal); }
        if (unitOut) { unitOut.textContent = 'kHz'; }
        var nearestAm = AM_PRESETS.reduce(function (a, b) {
          return Math.abs(b.freq - amVal) < Math.abs(a.freq - amVal) ? b : a;
        });
        if (stOut) { stOut.textContent = nearestAm.label; }
        if (kbpsOut) { kbpsOut.textContent = nearestAm.kbps; }
      }
    }

    function renderPresets() {
      if (!presetBox || !slider) { return; }
      var list = band === 'FM' ? FM_PRESETS : AM_PRESETS;
      presetBox.innerHTML = '';
      list.forEach(function (item, idx) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip-btn' + (idx === 0 ? ' is-active' : '');
        b.textContent = band === 'FM' ? (item.freq.toFixed(1) + ' FM') : (item.freq + ' AM');
        b.addEventListener('click', function () {
          slider.value = String(item.freq);
          updateTunerDisplay(item.freq);
          presetBox.querySelectorAll('.chip-btn').forEach(function (x) { x.classList.remove('is-active'); });
          b.classList.add('is-active');
        });
        presetBox.appendChild(b);
      });
      if (scaleBox) {
        scaleBox.innerHTML = band === 'FM'
          ? '<span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span>'
          : '<span>530</span><span>750</span><span>980</span><span>1200</span><span>1450</span><span>1710</span>';
      }
    }

    bandBtns.forEach(function (bb) {
      bb.addEventListener('click', function () {
        band = bb.getAttribute('data-band') || 'FM';
        bandBtns.forEach(function (x) { x.classList.toggle('is-active', x === bb); });
        if (slider) {
          if (band === 'FM') {
            slider.min = '87.5'; slider.max = '108.0'; slider.step = '0.1'; slider.value = '98.5';
          } else {
            slider.min = '530'; slider.max = '1710'; slider.step = '10'; slider.value = '710';
          }
          renderPresets();
          updateTunerDisplay(slider.value);
        }
      });
    });

    if (slider) {
      slider.addEventListener('input', function () { updateTunerDisplay(slider.value); });
      renderPresets();
      updateTunerDisplay(slider.value);
    }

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
    initDualTheme();
    initHeroVideo();
    initConsole();
    initGallery();
    initHubPillars();
    initNavigation();
    initRelatedAppDetection();
  });
})();
