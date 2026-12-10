/* Play Brasil: primeiro a rede, cache só se estiver sem internet */
const V = "pb-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || /\/(admin\.html|sitemap\.xml|robots\.txt)$/.test(u.pathname)) return;
  const key = u.origin + u.pathname;
  e.respondWith(fetch(r).then(res => {
    if (res.ok && res.type === "basic") { const copy = res.clone(); caches.open(V).then(c => c.put(key, copy)); }
    return res;
  }).catch(() => caches.match(key).then(m => m || caches.match(new URL("index.html", self.registration.scope).href))));
});
