
const CACHE_NAME = 'vin-finder-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  // Note: In a real build, you'd add paths to your JS/CSS assets.
  // The CDN for Tailwind is fetched from an external source and won't be cached by this service worker.
];

self.addEventListener('install', (event: any) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', (event: any) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});
