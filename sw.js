// Guarda la app en el equipo para que abra sin señal.
const CACHE = 'presupuestos-v8';
const ARCHIVOS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './datos-base.json', './uso.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('presupuestos-v') && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// Solo borra versiones viejas de esta app: las demás apps comparten handeress.github.io.
// Primero lo guardado; si hay internet, actualiza para la próxima vez.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const guardado = await c.match(e.request, { ignoreSearch: true });
    const red = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => null);
    if (guardado) { e.waitUntil(red); return guardado; }
    return (await red) || (await c.match('./index.html'));
  }));
});
