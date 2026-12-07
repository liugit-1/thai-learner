// Service Worker: offline cache (PWA)
// Only registered on http/https; local file:// usage unaffected.
const CACHE = 'thai-learner-v3';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './data.js',
  './manifest.json',
  './audio/manifest.js',
  './audio/list.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon-180.png'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(ASSETS);
    // best-effort: precache all pronunciation audio for full offline use
    try {
      const list = await (await fetch('./audio/list.json')).json();
      await Promise.all(list.map(f => {
        const url = './audio/' + f;
        return fetch(url).then(r => (r.ok ? c.put(url, r) : null)).catch(() => null);
      }));
    } catch (err) { /* ignore, runtime cache will fill in */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => {
      if (e.request.mode === 'navigate') return caches.match('./index.html');
      return Promise.reject(new Error('offline and not cached'));
    }))
  );
});
