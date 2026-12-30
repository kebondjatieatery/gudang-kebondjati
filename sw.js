/* Menyimpan berkas tampilan saja. Data gudang tidak pernah disimpan di sini. */
const SIMPANAN = 'gkd-b829e353', AWAL = ['./', 'css/style.css?v=b829e353', 'css/plus-jakarta-sans.woff2', 'js/config.js', 'js/api.js?v=b829e353', 'js/app.js?v=b829e353', 'ikon/ikon-192.png'];
self.addEventListener('install', ev => ev.waitUntil(caches.open(SIMPANAN).then(c => c.addAll(AWAL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', ev => ev.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('gkd-') && x !== SIMPANAN).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', ev => {
  const q = ev.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const tetap = u.searchParams.has('v') || /\.(woff2|png|svg)$/.test(u.pathname); // berkas berversi tidak pernah berubah isi
  ev.respondWith((async () => {
    const c = await caches.open(SIMPANAN), kunci = q.mode === 'navigate' ? './' : q, ada = await c.match(kunci);
    if (tetap && ada) return ada;
    const jaringan = fetch(q.mode === 'navigate' ? u.href : q, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(kunci, r.clone()); return r; });
    if (!ada) return jaringan;
    jaringan.catch(() => {});
    // halaman dan config.js: pakai yang terbaru bila jaringan menjawab cepat, selain itu pakai simpanan
    return Promise.race([jaringan.catch(() => ada), new Promise(ok => setTimeout(() => ok(ada), 2500))]);
  })());
});
