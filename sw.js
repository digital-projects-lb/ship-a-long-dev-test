const CACHE_NAME = "astoria-chronicles-b6b2ab2";
const CORE_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./styles.css",
  "./src/styles/tokens.css",
  "./src/styles/layout.css",
  "./src/styles/map.css",
  "./src/styles/gameplay.css",
  "./src/styles/views.css",
  "./src/main.js",
  "./src/core/state.js",
  "./src/core/theme.js",
  "./src/core/router.js",
  "./src/core/save.js",
  "./src/map/cartography.js",
  "./src/map/navigation.js",
  "./src/gameplay/port-flow.js",
  "./src/gameplay/minigames.js",
  "./src/gameplay/jigsaw.js",
  "./src/views/shop.js",
  "./src/views/library.js",
  "./vendor/countries-110m.json",
  "./vendor/d3.min.js",
  "./public/ui/intro-video.mp4",
  "./vendor/topojson-client.min.js",
  "./data/books/book-amber.json",
  "./data/books/book-blue.json",
  "./data/books/book-cobalt.json",
  "./data/books/book-coral.json",
  "./data/books/book-emerald.json",
  "./data/books/book-gold.json",
  "./data/books/book-pearl.json",
  "./data/books/book-solis.json",
  "./data/books/books.json",
  "./data/books/memories.json",
  "./data/core/chronicles.json",
  "./data/core/routes.json",
  "./data/core/trivia.json",
  "./data/ports/ports-amber.json",
  "./data/ports/ports-blue.json",
  "./data/ports/ports-cobalt.json",
  "./data/ports/ports-coral.json",
  "./data/ports/ports-emerald.json",
  "./data/ports/ports-gold.json",
  "./data/ports/ports-pearl.json",
  "./data/ports/ports-solis.json",
  "./data/scenes/scenes-amber.json",
  "./data/scenes/scenes-blue.json",
  "./data/scenes/scenes-cobalt.json",
  "./data/scenes/scenes-coral.json",
  "./data/scenes/scenes-emerald.json",
  "./data/scenes/scenes-gold.json",
  "./data/scenes/scenes-pearl.json",
  "./data/scenes/scenes-solis.json",
  "./data/shop/ducks.json",
  "./data/shop/souvenirs.json",
  "./public/ui/app-icon.webp",
  "./public/ui/astoria-crest.webp",
  "./public/ui/astoria-logo.webp",
  "./public/ui/book/cover-amber.webp",
  "./public/ui/book/cover-blue.webp",
  "./public/ui/book/cover-cobalt.webp",
  "./public/ui/book/cover-coral.webp",
  "./public/ui/book/cover-emerald.webp",
  "./public/ui/book/cover-gold.webp",
  "./public/ui/book/cover-pearl.webp",
  "./public/ui/book/cover-solis.webp",
  "./public/ui/book/memory-claire.webp",
  "./public/ui/book/memory-henry-edward.webp",
  "./public/ui/book/memory-herbert.webp",
  "./public/ui/book/memory-meera.webp",
  "./public/ui/book/memory-parkers.webp",
  "./public/ui/favicon.svg",
  "./public/ui/favicon.webp",
  "./public/ui/login-bg.webp",
  "./public/ui/map/motif-amber.webp",
  "./public/ui/map/motif-cobalt.webp",
  "./public/ui/map/motif-coral.webp",
  "./public/ui/map/motif-emerald.webp",
  "./public/ui/map/motif-olive.webp",
  "./public/ui/map/motif-oyster.webp",
  "./public/ui/map/motif-palm.webp",
  "./public/ui/map/motif-pyramids.webp",
  "./public/ui/map/motif-whale.webp",
  "./public/ui/rewards-bg.webp",
  "./public/ui/story-bg.webp",
  "./public/ui/studio-logo.webp",
  "./public/ui/sunset-bg.webp",
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE_SHELL)));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) =>
        Promise.all(
          ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)),
        ),
      ),
  );
  self.clients.claim();
});
async function handleRange(req) {
  const c = await caches.open(CACHE_NAME);
  let res = await c.match(req.url);
  if (!res) {
    const nr = await fetch(req.url);
    if (nr.ok) c.put(req.url, nr.clone());
    res = nr;
  }
  const rh = req.headers.get("range");
  if (!rh) return res;
  const buf = await res.arrayBuffer();
  const tot = buf.byteLength;
  const m = /bytes=(\d+)-(\d*)/.exec(rh);
  const s = m ? Number(m[1]) : 0;
  const e = m && m[2] ? Number(m[2]) : tot - 1;
  const ch = buf.slice(s, e + 1);
  return new Response(ch, {
    status: 206,
    statusText: "Partial Content",
    headers: {
      "Content-Type": res.headers.get("Content-Type") || "video/mp4",
      "Content-Range": "bytes " + s + "-" + e + "/" + tot,
      "Content-Length": String(ch.byteLength),
      "Accept-Ranges": "bytes",
    },
  });
}
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin) return;
  if (e.request.headers.has("range") || u.pathname.endsWith(".mp4")) {
    e.respondWith(handleRange(e.request));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(
      (c) =>
        c ||
        fetch(e.request).then((r) => {
          if (r && r.status === 200) {
            const cp = r.clone();
            caches.open(CACHE_NAME).then((ca) => ca.put(e.request, cp));
          }
          return r;
        }),
    ),
  );
});
