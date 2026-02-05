
const CACHE_NAME = 'creator-studio-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  // Note: In a real build, you would list your specific JS/CSS bundles.
  // For this esbuild-like setup, caching the root and html is the main goal.
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});