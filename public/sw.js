/* Le voyage de Lisa — service worker (offline-first shell). */
const VERSION = "eo-v10";
const PAGES = `${VERSION}-pages`;
const ASSETS = `${VERSION}-assets`;

const ROUTES = [
  "/",
  "/adventure",
  "/finale",
  "/world",
  "/lesson",
  "/boss",
  "/session",
  "/vocabulary",
  "/vocabulary/review",
  "/vocabulary/discover",
  "/practice",
  "/professor",
  "/professor/scenario",
  "/collection",
  "/album",
  "/stable",
  "/yard",
  "/yard/groom",
  "/yard/play",
  "/garden",
  "/event",
  "/profile",
  "/offline",
];
const STATIC = ["/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png", "/icons/favicon-32.png", ...["bretagne", "gilford", "belfast", "w1", "cork", "wales", "w2", "w3", "scotland", "w4", "w5"].map((id) => `/scenes/${id}.webp`), ...["belfast", "w1", "wales", "w2", "w3", "w4", "w5"].map((id) => `/scenes/${id}-sun.png`)];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const assets = await caches.open(ASSETS);
      await Promise.all(STATIC.map((u) => assets.add(u).catch(() => {})));
      await warm();
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

/** Fetch every route and the static files it references, so the whole app works offline. */
async function warm() {
  const pages = await caches.open(PAGES);
  const assets = await caches.open(ASSETS);
  const found = new Set();
  for (const route of ROUTES) {
    try {
      const res = await fetch(route, { credentials: "same-origin", cache: "no-cache" });
      // a redirected page is not the route itself: do not cache it
      if (!res.ok || res.redirected) continue;
      const html = await res.clone().text();
      await pages.put(route, res);
      for (const m of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) found.add(m[1]);
    } catch {
      /* offline or blocked: try again later */
    }
  }
  await Promise.all(
    [...found].map(async (u) => {
      if (await assets.match(u)) return;
      try {
        const r = await fetch(u);
        if (r.ok) await assets.put(u, r);
      } catch {
        /* ignore */
      }
    }),
  );
}

self.addEventListener("message", (event) => {
  if (event.data === "warm") event.waitUntil(warm());
  if (event.data === "skip-waiting") self.skipWaiting();
});

function timeout(ms) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms));
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return; // network only

  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        const pages = await caches.open(PAGES);
        try {
          const res = await Promise.race([fetch(req), timeout(5000)]);
          if (res.ok && !res.redirected) pages.put(url.pathname, res.clone());
          return res;
        } catch {
          const cached = (await pages.match(url.pathname)) || (await pages.match(req, { ignoreSearch: true }));
          return cached || (await pages.match("/offline")) || new Response("Hors ligne", { status: 503, headers: { "content-type": "text/plain; charset=utf-8" } });
        }
      })(),
    );
    return;
  }

  const isStatic = url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/") || url.pathname.startsWith("/scenes/") || url.pathname === "/manifest.webmanifest";
  if (isStatic) {
    event.respondWith(
      (async () => {
        const assets = await caches.open(ASSETS);
        const hit = await assets.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) assets.put(req, res.clone());
        return res;
      })(),
    );
  }
});
