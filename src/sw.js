// Service worker. Mobile coverage on the fäbod can be weak, so pages are cached on the
// first visit. Critical assets are cached atomically; HTML pages are cached in small batches
// with allSettled so one dropped request on poor signal never aborts installation.
// Pages: network first, cache if the network is slow or gone. Everything else: cache first.

const CACHE = '__CACHE__';
const CRITICAL = __CRITICAL__;
const PRECACHE = __PRECACHE__;
const SLOW_MS = 3500;
const BATCH = 6;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(async (cache) => {
        await cache.addAll(CRITICAL);
        for (let i = 0; i < PRECACHE.length; i += BATCH) {
          await Promise.allSettled(PRECACHE.slice(i, i + BATCH).map((url) => cache.add(url)));
        }
      })
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('arterasen-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.includes('/intern/') || url.pathname.includes('/skyltar/')) return;
  event.respondWith(req.mode === 'navigate' ? page(req) : asset(req));
});

async function page(req) {
  const cache = await caches.open(CACHE);
  const network = fetch(req).then((res) => {
    if (res.ok) cache.put(req, res.clone());
    return res;
  });
  // Prevent an unhandled rejection if the slow timeout wins and the fetch rejects later.
  network.catch(() => {});
  const slow = new Promise((resolve) => setTimeout(resolve, SLOW_MS, 'slow'));
  try {
    const first = await Promise.race([network, slow]);
    if (first !== 'slow') return first;
    const cached = await cache.match(req, { ignoreSearch: true });
    return cached || (await network);
  } catch (_) {
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    return (await cache.match('./')) || Response.error();
  }
}

async function asset(req) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(req);
  if (cached) return cached;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}
