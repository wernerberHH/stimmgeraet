// Service worker of the Stimmgerät (scope: the stimmgeraet/ directory only).
// Keeps the page usable without network: on install it stores the page, the
// manifest and the icons; requests go to the network first (fresh version when
// online) and fall back to the stored copy after NETWORK_TIMEOUT_MS or on error.
// Outside the home network the server's address may hang instead of failing,
// hence the timeout. CACHE changes with every build of the page, so a new
// version replaces the old cache on the next start with network.
const CACHE = 'stimmgeraet-0.4.0-593c7df6c8f5';
const FILES = ['./', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];
const NETWORK_TIMEOUT_MS = 2500;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('stimmgeraet-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(fromNetworkOrCache(request));
});

async function fromNetworkOrCache(request) {
  const cache = await caches.open(CACHE);
  const key = request.mode === 'navigate' ? './' : request;
  try {
    const response = await Promise.race([
      fetch(request, { cache: 'no-store' }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), NETWORK_TIMEOUT_MS)),
    ]);
    if (response.ok && request.mode === 'navigate') await cache.put('./', response.clone());
    return response;
  } catch (error) {
    const stored = await cache.match(key, { ignoreSearch: true });
    if (stored) return stored;
    throw error;
  }
}
