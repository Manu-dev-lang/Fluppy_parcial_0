const CACHE_NAME = "fluppy-penguin-v1"; 

// Archivos esenciales para que el juego funcione sin internet
const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/main.js",
  "/juego.js", 
  "/canvas.css",
  "/manifest.json",
  "https://cdn.jsdelivr.net/npm/phaser@3/dist/phaser.js",
  "/fondo.png", 
  "/suelo.png",
  "/bird.png",
  "/pipe.png",
  "/icono.png", 
  "/icon_512.png"
];

self.addEventListener("install", (event) => {
  console.log("SW: Instalado");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("SW: Activado");
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request).then((networkResponse) => {
        return caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        });
      });
    }).catch(() => console.log("Offline: Recurso no encontrado"))
  );
});