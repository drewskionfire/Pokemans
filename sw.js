'use strict';

// Service worker for 1v1 Pocket Battle.
// Chrome on Android needs a service worker with a fetch handler to install the
// game as an app with its real icon. Without it, Chrome adds a plain shortcut
// with a white tile and a small Chrome badge. This handler leaves every request
// to the network, so the game always loads the current files.

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('fetch', function () {});
