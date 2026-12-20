/* 리듬 하우스 — 웹 버전은 닫았어요. 예전에 깔린 오프라인 저장분을 비우고 스스로 물러나는 파일이에요. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try { const ks = await caches.keys(); await Promise.all(ks.filter(function (k) { return k.indexOf('rhm-') === 0; }).map(function (k) { return caches.delete(k); })); } catch (err) { /* 무시 */ }
    try { await self.registration.unregister(); } catch (err) { /* 무시 */ }
    try { const cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(function (c) { if (c.url.indexOf('/next/') < 0 && c.navigate) c.navigate(c.url); }); } catch (err) { /* 무시 */ }
  })());
});
