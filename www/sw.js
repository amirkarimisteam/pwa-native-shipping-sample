const CACHE = "habits-shell-v1";
const SHELL = ["/", "/index.html", "/styles.css", "/src/app.js", "/src/habits.js", "/manifest.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

// shell: cache-first. everything else (none here yet): network-first, falling back to cache.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).catch(() => caches.match("/index.html"));
    })
  );
});

self.addEventListener("push", (e) => {
  const data = e.data?.json() ?? { title: "یادآوری عادت", body: "وقت ثبت عادت امروز است!" };
  e.waitUntil(self.registration.showNotification(data.title, { body: data.body, icon: "/icons/icon-192.png" }));
});
