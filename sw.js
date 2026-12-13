// Offline: serve the app's own files from the cache, fetch the rest. Bump the name when a file changes.
// Clear Deal (/clear-deal/) shares this origin's caches, so only this app's caches (prefix "billsplit-") are deleted.
const CACHE = 'billsplit-2';
const FILES = ['./', 'index.html', 'app.js', 'style.css', 'privacy.html', 'manifest.webmanifest', 'icon-192.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('billsplit-') && k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
