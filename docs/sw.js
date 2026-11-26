// 这个 Service Worker 只做一件事：把自己和旧缓存全部注销掉，然后让页面重新拉网络最新版。
// 不再做任何离线缓存 —— 之前就是因为缓存优先，手机一直吃旧版本。
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    await self.clients.claim();
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch (_) {}
    try {
      await self.registration.unregister();
    } catch (_) {}
    try {
      const list = await self.clients.matchAll({ type: 'window' });
      list.forEach((c) => { try { c.navigate(c.url); } catch (_) {} });
    } catch (_) {}
  })());
});

self.addEventListener('fetch', () => {});
