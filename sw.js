// Barakah Circle offline service worker.
// The app shell is saved on install; translations, audio and the recitation model are saved the first time they are used.
const V = 'barakah-v1.4.0';
const SHELL = ['./', 'index.html', 'adhan.js', 'astro.js', 'geo/index.json', 'amiri-quran.woff2', 'quran.json', 'english.json', 'fonts/fonts.css', 'i18n/keys.json', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  // Pages: network first so updates arrive, cached copy when offline
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put('index.html', c)); return res; })
      .catch(() => caches.match('index.html')));
    return;
  }
  // Everything else: cached copy first, then the network (and keep a copy)
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => {
    if (res.ok && res.type === 'basic') { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); }
    return res;
  })));
});
