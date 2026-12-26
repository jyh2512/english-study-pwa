const CACHE_NAME = 'family-english-pwa-v3';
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
  './js/data/cosmetics.js',
  './js/data/grade3.js',
  './js/data/grade5.js',
  './js/data/grade8.js',
  './js/components/feedback.js',
  './js/views/profileSelect.js',
  './js/views/pathMap.js',
  './js/views/customizeView.js',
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
  const reqUrl = new URL(event.request.url);
  // 외부 API(영어 발음 MP3 등)는 SW 캐시를 건너뛰어 바로 네트워크 사용
  if (reqUrl.origin !== self.location.origin) return;

  // 네트워크 우선 + 오프라인 시 캐시 폴백 (업데이트 즉시 반영)
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
