const C = 'preop-v1.4.0';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'app.css?v=1.4.0', 'core.js?v=1.4.0', 'ui.js?v=1.4.0', 'kuis.json?v=1.4.0', 'darurat.json?v=1.4.0', 'lv1.png', 'lv2.png', 'lv3.png', 'lv4.png', 'lv5.png', 'lv6.png', 'lv7.png', 'lv8.png', 'icon192.png', 'logo.png', 'tips.json?v=1.4.0', 'tour1.png', 'tour2.png', 'tour3.png', 'tour4.png', 'tour5.png', 'tour6.png']).catch(() => {}))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET' || u.pathname.endsWith('version.json')) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
