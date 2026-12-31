// Keeps the whole app on the phone so it opens without internet. vite.config.ts fills in the two placeholders at build time.
const CACHE = 'level-up-3f56f5bd990b'
const FILES = ["./","assets/Analytics-s80l3xDw.js","assets/Journal-C1vCKJKI.js","assets/bricolage-grotesque-extra-wght-normal-C_duwAv3.woff2","assets/bricolage-grotesque-latin-ext-wght-normal-C9D8_D4y.woff2","assets/bricolage-grotesque-latin-wght-normal-icZdXV1O.woff2","assets/bricolage-grotesque-vietnamese-wght-normal-Cu4hhym5.woff2","assets/charts-qw5blOed.js","assets/drag-measure-BvS7GmIv.js","assets/figtree-latin-ext-wght-normal-BIPWKNyR.woff2","assets/figtree-latin-wght-normal-BotCrtXF.woff2","assets/index-CzbNQT5d.css","assets/index-Dha8QUsx.js","assets/layout-fetched-D_5WfcBu.js","assets/measure-Dt6f_vWY.js","boards/01.webp","boards/02.webp","boards/03.webp","boards/04.webp","boards/05.webp","boards/06.webp","boards/07.webp","boards/08.webp","boards/09.webp","boards/10.webp","boards/11.webp","boards/12.webp","icon-180.png","icon-192.png","icon-512.png","icon.png","manifest.webmanifest"]

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))))
// A new version waits until the app is fully closed, so a running page never loses its files.
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('level-up-') && k !== CACHE) await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return
  e.respondWith((async () => {
    const cache = await caches.open(CACHE)
    return (await cache.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreVary: true })) ?? fetch(e.request)
  })())
})
self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((open) => (open[0] ? open[0].focus() : self.clients.openWindow('./'))))
})
