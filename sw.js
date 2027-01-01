const CACHE_NAME = 'tijdlijn-aarde-v3';
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/tijdlijn.html',
  '/opgravingen.html',
  '/uitdagingen.html',
  '/styles.css',
  '/manifest.json',
  '/js/data.js',
  '/js/shared.js',
  '/js/home.js',
  '/js/timeline.js',
  '/js/excavation.js',
  '/js/challenges.js',
  '/images/precambrium.jpg',
  '/images/paleozoicum.jpg',
  '/images/cambrium.jpg',
  '/images/carboon.jpg',
  '/images/perm.jpg',
  '/images/mesozoicum.jpg',
  '/images/trias.jpg',
  '/images/jura.jpg',
  '/images/krijt.jpg',
  '/images/kenozoicum.jpg',
  '/images/paleogeen.jpg',
  '/images/neogeen.jpg',
  '/images/kwartair.jpg',
  '/icons/icon.svg',
  '/icons/pwa-192x192.png',
  '/icons/pwa-512x512.png',
  '/icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // CacheFirst for Google Fonts (offline font persistence once loaded)
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open('tijdlijn-fonts-v1').then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && (res.ok || res.type === 'opaque')) {
              cache.put(req, res.clone());
            }
            return res;
          }).catch(() => cached || Response.error());
        })
      )
    );
    return;
  }

  // Only handle same-origin requests
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML pages so updates show quickly, falling back to cache offline
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('/index.html')))
    );
    return;
  }

  // Cache-first for static assets (JS, CSS, images, icons)
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
