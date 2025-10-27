const CACHE_NAME = 'matrix-chat-pwa-v1';
const urlsToCache = [
    './index.html',
    './manifest.json'
];

// Установка Service Worker
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => cache.addAll(urlsToCache))
    );
});

// Активація SW
self.addEventListener('activate', event => {
    console.log('Service Worker activated');
});

// Перехоплення запитів
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
        .then(response => response || fetch(event.request))
    );
});
