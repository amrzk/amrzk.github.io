const C = 'pmlp-1a86e01788', FILES = ['./', 'manifest.json', 'icon-192.png', 'icon-512.png'], P = 'photo-faces', PHOTOS = ["photos/dola-d0373050.webp","photos/hazem-b5fd4776.webp","photos/marzouk-ac95467f.webp","photos/reem-cbec593f.webp","photos/jaylan-2f90d5e9.webp","photos/salma-52dfe665.webp","photos/omar-e84539c0.webp","photos/alia-849186e1.webp","photos/dola2-aa4690f7.webp"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== C && n.startsWith('pmlp-')).map(n => caches.delete(n)))).then(() => caches.open(P)).then(c => c.keys().then(k => Promise.all(k.filter(q => !PHOTOS.some(f => q.url.endsWith('/' + f))).map(q => c.delete(q))))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  // photo faces: kept from the first time they are used, so they work offline after that
  if (PHOTOS.some(f => e.request.url.endsWith('/' + f))) return e.respondWith(caches.open(P).then(c => c.match(e.request.url).then(r => r || fetch(e.request.url).then(n => { if (n.ok) c.put(e.request.url, n.clone()); return n; }))));
  const what = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(C).then(c => c.match(what, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
