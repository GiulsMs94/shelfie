// Shelfie works offline: this file keeps a copy of the app, never of your data.
// Change the number in the name whenever the list of files changes.
const CACHE = 'shelfie-v2';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-512.png', 'gabarito-500.woff2', 'gabarito-700.woff2'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('shelfie-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

// Network first, so updates arrive at once. With no signal, or a very slow one
// (more than 2.5 seconds, as in some supermarkets), the saved copy opens instead.
// Calls to Gemini go to another address and never pass through here.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const saved = () => caches.open(CACHE).then(c =>
    c.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? c.match('./') : undefined)));
  const net = fetch(e.request.url, { cache: 'no-cache' }).then(r => {
    if (!r.ok) return r;
    const copy = r.clone();
    return caches.open(CACHE).then(c => c.put(e.request, copy)).then(() => r, () => r);
  });
  e.waitUntil(net.catch(() => {}));
  const slow = new Promise(done => setTimeout(done, 2500)).then(saved);
  e.respondWith(Promise.race([net, slow.then(r => r || net)]).catch(() => saved().then(r => r || Response.error())));
});
