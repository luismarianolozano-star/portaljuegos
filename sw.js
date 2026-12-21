const CACHE_NAME = "juegos-p2p-v1";
const ARCHIVOS_PORTAL = [
  "./",
  "./index.html",
  "./css/portal.css",
  "./js/juegosData.js",
  "./js/portal.js",
  "./icono-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ARCHIVOS_PORTAL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
