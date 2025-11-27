const CACHE_NAME = 'my-pwa-cache-v1';
const ASSETS = ['/', '/favicon.ico', '/manifest.json'];


self.addEventListener('install', (event) => {
event.waitUntil(
caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
);
self.skipWaiting();
});


self.addEventListener('activate', (event) => {
event.waitUntil(self.clients.claim());
});


self.addEventListener('fetch', (event) => {
const { request } = event;
if (request.method !== 'GET') return;
event.respondWith(
caches.match(request).then((cached) => cached || fetch(request).catch(() => caches.match('/')))
);
});