/* Keeps the games on the device after the first visit, so they open without internet.
   Online, the newest version always comes first. */
const CACHE = 'tiny-games-v11';
const FILES = ['./', 'index.html', 'icon.png', 'balloon-math/index.html', 'peekaboo-pairs/index.html', 'bunny-mart/index.html', 'letter-garden/index.html', 'magic-fishing/index.html', 'balloon-party/index.html', 'tidy-up/index.html', 'bunny-piano/index.html', 'jingle-plane/index.html'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tiny-games-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const url = r.url.split(/[?#]/)[0];
    const saved = (await cache.match(url)) || (url.endsWith('/') ? await cache.match(url + 'index.html') : undefined);
    /* no-cache: always ask the site whether there is a newer version, never trust an old browser copy */
    const net = fetch(r.url, { cache: 'no-cache' }).then(x => {
      if (x.redirected) return Response.redirect(x.url);
      if (x.ok) cache.put(url, x.clone());
      return x;
    });
    if (!saved) return net;
    net.catch(() => {});
    return Promise.race([net, new Promise(ok => setTimeout(ok, 3500, saved.clone()))]).catch(() => saved);
  })());
});
