/* Keeps the whole app on the device so it opens without a connection.
   Change VERSION whenever any file changes: devices then fetch the new files together and use them the next time the app opens. */
const VERSION = 'a0b88cc330';
const CACHE = 'spanish-from-zero-' + VERSION;
/* Recorded audio is kept as it is played, and survives updates because every audio file has its own name. */
const AUDIO = 'spanish-audio';
const FILES = ['./', 'app.css', 'gfx.js', 'lessons-1.js', 'lessons-2.js', 'lessons-3.js', 'topics.js', 'verbs.js', 'app.js', 'audio/index.json', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter(k => k.startsWith('spanish-from-zero-') && k !== CACHE);
    await Promise.all(old.map(k => caches.delete(k))); await self.clients.claim();
    /* Versions 1.4 and 1.5 can't reload themselves after an update, so do it for them. Later versions do it in app.js. */
    if (old.some(k => /f75a88dfd4|1c59393dbd/.test(k))) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
  })());
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.endsWith('.mp3')) {
    e.respondWith(caches.open(AUDIO).then(c => c.match(url.pathname).then(hit => hit || fetch(e.request).then(r => { if (r.status === 200) c.put(url.pathname, r.clone()); return r; }))));
    return;
  }
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(key, { ignoreSearch: true })).then(hit => hit || fetch(e.request)));
});
