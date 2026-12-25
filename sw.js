/* Simpan bingkai app sahaja supaya ia masih terbuka tanpa internet. Data order tidak pernah disimpan. */
var NAMA = 'wa-apparels-1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x.indexOf('wa-apparels-') === 0 && x !== NAMA; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var s = r.clone(); e.waitUntil(caches.open(NAMA).then(function (c) { return c.put(e.request, s); })); }
    return r;
  }).catch(function () { return caches.match(e.request).then(function (r) { return r || Response.error(); }); }));
});
