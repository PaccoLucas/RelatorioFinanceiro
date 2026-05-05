const CACHE_NAME = 'finance-pro-v1';
const urlsToCache = [
    './',
    './index.html',
    './manifest.json'
];

// Instala o Service Worker e salva arquivos no cache
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

// Responde às requisições do app
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Retorna o cache se encontrar, senão busca na rede
                return response || fetch(event.request);
            })
    );
});