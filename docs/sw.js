// Minimal PWA service worker for Jonny's Chart.
// Keeps API/WebSocket traffic live while enabling Add-to-Home-Screen installability.
const CACHE = "jc-shell-v2";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Always hit the network for API data and non-same-origin requests
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  const isNav = req.mode === "navigate";
  const cacheKey = isNav ? "./" : req;
  const netReq = isNav ? new Request(req, { cache: "no-cache" }) : req;

  event.respondWith(
    fetch(netReq)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(cacheKey, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches
          .match(cacheKey, isNav ? { ignoreSearch: true } : undefined)
          .then((hit) => hit || new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain" } }))
      )
  );
});
