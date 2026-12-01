// Service worker de Caprichos de Sevilla: la guía funciona sin conexión.
// - Páginas: primero la red; sin cobertura, la última copia guardada.
// - Código, estilos e imágenes (/assets/, con nombre único): se guardan al usarse.
// - Audios de Rocío: se guardan al escucharse. Audioguías y /api/: siempre por red.
const CACHE = 'cs-v1';
const SHELL = ['/', '/manifest.webmanifest', '/favicon.png', '/icon-512.png', '/og-image.jpg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// La app avisa de los archivos que ya ha cargado, para guardarlos también.
self.addEventListener('message', (e) => {
  const urls = (e.data && e.data.type === 'cache-urls' && e.data.urls) || [];
  if (!urls.length) return;
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(urls.map((u) => c.match(u, { ignoreVary: true }).then((hit) => hit || c.add(u).catch(() => null))))));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/audio/audioguias/')) return;
  if (req.headers.has('range')) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('/', copy)); }
          return res;
        })
        .catch(() => caches.match('/', { ignoreVary: true }).then((r) => r || Response.error())),
    );
    return;
  }

  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/audio/rocio/') || SHELL.includes(url.pathname)) {
    e.respondWith(
      caches.match(req, { ignoreVary: true, ignoreSearch: false }).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok && res.status === 200) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })),
    );
  }
});
