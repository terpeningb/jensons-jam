/* Keeps Jenson's Jam playable with no internet.
   The game page itself is fetched fresh whenever there IS internet, so an
   update can never get stuck on an iPad; everything else is served from the
   cache first. Bump CACHE whenever the game changes. */
var CACHE = "jensonsjam-v3";
var FILES = ["./", "./index.html", "./manifest.webmanifest",
             "./icon-192.png", "./icon-512.png", "./icon-maskable.png", "./apple-touch-icon.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })
    .then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function isGamePage(req) {
  if (req.mode === "navigate") return true;
  var path = "";
  try { path = new URL(req.url).pathname; } catch (err) { return false; }
  return path === "/" || /\/$/.test(path) || /index\.html$/.test(path);
}

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;

  if (isGamePage(e.request)) {            // newest game when online, cached copy when not
    e.respondWith(fetch(e.request).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(e.request).then(function (hit) { return hit || caches.match("./index.html"); });
    }));
    return;
  }

  e.respondWith(caches.match(e.request).then(function (hit) {
    if (hit) {
      fetch(e.request).then(function (res) {
        if (res && res.ok) caches.open(CACHE).then(function (c) { c.put(e.request, res.clone()); });
      }).catch(function () {});
      return hit;
    }
    return fetch(e.request).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
      return res;
    }).catch(function () { return caches.match("./index.html"); });
  }));
});
