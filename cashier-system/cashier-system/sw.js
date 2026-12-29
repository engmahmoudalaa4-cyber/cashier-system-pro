// Online: ياخد آخر تحديث من السيرفر. Offline: يشتغل من النسخة المحفوظة.
const CACHE = 'pos-v1';
const FILES = ["./", "index.html", "client-config/client-config.js", "manifest.webmanifest", "assets/app-icon.jpg", "assets/icon-192.png", "assets/icon-512.png", "assets/vendor/tailwind.css", "assets/vendor/fontawesome.min.css", "assets/vendor/webfonts/fa-brands-400.woff2", "assets/vendor/webfonts/fa-regular-400.woff2", "assets/vendor/webfonts/fa-solid-900.woff2", "assets/vendor/webfonts/fa-v4compatibility.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('pos-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error()))
  );
});
