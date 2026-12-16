'use strict';

// Service worker for 1v1 Pocket Battle.
// Chrome on Android needs a service worker with a fetch handler to install the
// game as an app with its real icon. Without it, Chrome adds a plain shortcut
// with a white tile and a small Chrome badge.
//
// The page registers this file as sw.js?v=<build>, with the same number as the
// asset queries in index.html (for example js/game.js?v=87). Each build gets its
// own cache, named with that number. The cache holds fresh copies of the page,
// code, icons and sprites, with the build number on every asset URL.
// Online page loads go to the network first, so a new build starts at once.
// The cache is the offline fallback. A new build saves its own cache, takes
// over, and deletes older caches, so old files do not stay in use.

const VERSION = new URL(self.location.href).searchParams.get('v') || '';
const PREFIX = 'pocket-battle-';
const CACHE_NAME = PREFIX + (VERSION || 'dev');

const SPRITES = [
  'Bulbasaur001B.png', 'Bulbasaur001F.png',
  'Charmander004B.png', 'Charmander004F.png',
  'Gengar094B.png', 'Gengar094F.png',
  'Machop066B.png', 'Machop066F.png',
  'MegaBlastoise009B.png', 'MegaBlastoise009F.png',
  'Mew151B.png', 'Mew151F.png',
  'Misdreavus200B.png', 'Misdreavus200F.png',
  'Oddish043B.png', 'Oddish043F.png',
  'Pikachu025B.png', 'Pikachu025F.png',
  'Psyduck054B.png', 'Psyduck054F.png',
  'Sandshrew027B.png', 'Sandshrew027F.png',
  'Snorunt361B.png', 'Snorunt361F.png',
  'Snubbull209B.png', 'Snubbull209F.png',
  'Squirtle007B.png', 'Squirtle007F.png',
  'Steelix208B.png', 'Steelix208F.png',
  'Tyranitar248B.png', 'Tyranitar248F.png',
  'Vulpix037B.png', 'Vulpix037F.png'
];

function versioned(path) {
  return VERSION ? path + '?v=' + encodeURIComponent(VERSION) : path;
}

function pageUrl(path) {
  return new URL(path, self.location.href).href;
}

// The page, styles, scripts, icons and sprites for this build.
const PRECACHE = [
  'index.html',
  versioned('css/styles.css'),
  versioned('js/sprites.js'),
  versioned('js/game.js'),
  'manifest.webmanifest?v=2',
  'assets/icon-192.png?v=2',
  'assets/icon-512.png?v=2',
  'assets/icon-maskable-192.png?v=2',
  'assets/icon-maskable-512.png?v=2',
  'assets/icon-180.png?v=2',
  'assets/favicon.ico',
  'assets/favicon.svg',
  'assets/favicon-32.png'
].concat(SPRITES.map(function (name) { return versioned('sprites/' + name); }));

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      // "reload" skips the browser's HTTP cache, so the saved copy is fresh.
      return cache.addAll(PRECACHE.map(function (url) {
        return new Request(pageUrl(url), { cache: 'reload' });
      }));
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE_NAME && key.indexOf(PREFIX) === 0) return caches.delete(key);
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // A page load goes to the network first, so an online player gets the newest
  // build at once. The saved page is the offline fallback.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request, { cache: 'no-cache' }).catch(function () {
        return caches.open(CACHE_NAME).then(function (cache) {
          return cache.match(pageUrl('index.html'));
        });
      }).then(function (response) {
        return response || Response.error();
      })
    );
    return;
  }

  // Other files come from this build's cache first, keyed by the full URL with
  // its ?v= query. A new build has new URLs, so it cannot match old files.
  event.respondWith(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.match(request).then(function (cached) {
        return cached || fetch(request);
      });
    })
  );
});
