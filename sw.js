const CACHE_NAME = 'dama-8x8-clubs-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png',
  './algeria.png',
  './atleticomadrid.png',
  './barcelona.png',
  './bayernmunchen.png',
  './berkan.png',
  './manchestercity.png',
  './marocco.png',
  './psg.png',
  './realmadrid.png',
  './zalijmaroc-1.png',
  './zalijmaroc-2.png',
  './zalijmaroc-3.png',
  './zalijmaroc-4.png'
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
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
