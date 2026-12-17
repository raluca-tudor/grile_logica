const CACHE = "grile-logica-v1";
const FILES = [
  "./", "./index.html", "./manifest.json",
  "./date/lectia1.js",
  "./date/lectia2.js",
  "./date/lectia3.js",
  "./date/lectia4.js",
  "./date/lectia5.js",
  "./date/lectia6.js",
  "./date/lectia7.js"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
});
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});