/* HiFi Radio: Live AM FM Tuner — Lightweight Static-Shell PWA Service Worker (v20)
 * Zero audio stream caching; zero API caching; zero tracking.
 * Caches only same-origin static UI shell assets for fast repeat visits & standalone home-screen launch.
 */
'use strict';

var CACHE_NAME = 'hifiradio-shell-v20';
var SHELL_ASSETS = [
  '/assets/site.css?v=26',
  '/assets/app.js?v=20',
  '/assets/tuner-engine.min.js?v=11',
  '/favicon-192x192-v2.png',
  '/favicon-v2.svg',
  '/manifest.webmanifest'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(SHELL_ASSETS).catch(function () {});
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE_NAME && k.indexOf('hifiradio-shell-') === 0) {
          return caches.delete(k);
        }
        return Promise.resolve();
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (!req || req.method !== 'GET') { return; }
  var url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }
  // Never intercept cross-origin requests (radio streams, edge API, YouTube, Play links)
  if (url.origin !== self.location.origin) { return; }
  // Never cache audio/video media files
  if (/\.(mp3|aac|m3u8|flac|wav|ogg|mp4|webm)(\?|$)/i.test(url.pathname)) { return; }

  // Network-first for HTML documents so SEO & UI updates always arrive immediately
  if (req.mode === 'navigate' || url.pathname.slice(-5) === '.html' || url.pathname.slice(-1) === '/') {
    event.respondWith(
      fetch(req).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match('/404.html');
        });
      })
    );
    return;
  }

  // Stale-while-revalidate for same-origin static CSS/JS/icons only
  if (/^\/(assets\/(site\.css|app\.js|tuner-engine\.min\.js)|favicon|icon-512|manifest\.webmanifest)/.test(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(function (cache) {
        return cache.match(req).then(function (cached) {
          var net = fetch(req).then(function (resp) {
            if (resp && resp.status === 200 && resp.type === 'basic') {
              cache.put(req, resp.clone());
            }
            return resp;
          }).catch(function () { return cached; });
          return cached || net;
        });
      })
    );
  }
});
