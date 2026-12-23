/* Trafik Nabzı: telefonda bildirim göstermek için gereken service worker. HTML ile aynı klasörde durmalı. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data || {}).url;
  e.waitUntil((async () => {
    if (/^https?:\/\//i.test(url || '')) return self.clients.openWindow(url);
    const w = await self.clients.matchAll({type: 'window'});
    return w.length ? w[0].focus() : self.clients.openWindow('./');
  })());
});
