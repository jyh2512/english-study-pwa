const CACHE_NAME = 'family-english-pwa-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
  './css/theme.css',
  './css/app.css',
  './js/storage.js',
  './js/speech.js',
  './js/sound.js',
  './js/data/badges.js',
  './js/data/grade3.js',
  './js/data/grade5.js',
  './js/data/grade8.js',
  './js/components/feedback.js',
  './js/views/profileSelect.js',
  './js/views/pathMap.js',
  './js/views/boardView.js',
  './js/views/grade3View.js',
  './js/views/grade5View.js',
  './js/views/grade8View.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return res;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
