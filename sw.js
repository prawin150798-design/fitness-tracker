const CACHE = "fitness-tracker-v9";
const DEMO_CACHE = "fitness-demos-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./demos.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key => key !== CACHE && key !== DEMO_CACHE)
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.hostname === "cdn.jsdelivr.net" && url.pathname.includes("free-exercise-db")) {
    event.respondWith(
      caches.open(DEMO_CACHE).then(cache =>
        cache.match(request, { ignoreVary: true }).then(cached =>
          cached || fetch(request).then(response => {
            if (response && response.ok) cache.put(request, response.clone());
            return response;
          })
        )
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  const isHTML =
    request.mode === "navigate" ||
    request.destination === "document" ||
    url.pathname.endsWith(".html") ||
    url.pathname === "/" ||
    url.pathname.endsWith("/");

  if (isHTML) {
    event.respondWith(
      fetch(request, { cache: "no-store" })
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE).then(cache =>
            cache.put(request, copy)
          );
          return response;
        })
        .catch(() =>
          caches.match(request).then(
            cached => cached || caches.match("./index.html")
          )
        )
    );
  } else {
    event.respondWith(
      caches.match(request).then(cached =>
        cached || fetch(request).then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache =>
              cache.put(request, copy)
            );
          }
          return response;
        })
      )
    );
  }
});
