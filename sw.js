/* \u6CE1\u9EB5\u7279\u50F9\u96F7\u9054 Service Worker
   - App shell\uFF1Acache-first\uFF08\u96E2\u7DDA\u53EF\u958B\uFF09
   - data/deals.json\uFF1Anetwork-first\uFF08\u6709\u7DB2\u8DEF\u5148\u62FF\u6700\u65B0\uFF0C\u5931\u6557\u7528\u5FEB\u53D6\uFF09
   \u6539\u7248\u6642\u628A CACHE \u7248\u672C\u865F +1\uFF0C\u820A\u5FEB\u53D6\u6703\u81EA\u52D5\u6E05\u9664\u3002 */
var CACHE = "noodle-radar-v1";
var PRECACHE = [
  "./",
  "./index.html",
  "./404.html",
  "./assets/styles.css",
  "./assets/app.js",
  "./data/deals.json",
  "./manifest.webmanifest",
  "./icons/favicon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // \u512A\u60E0\u8CC7\u6599\uFF1Anetwork-first
  if (url.pathname.endsWith("/data/deals.json")) {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req);
      })
    );
    return;
  }

  // \u9801\u9762\u5C0E\u89BD\uFF1Anetwork-first\uFF0C\u96E2\u7DDA\u56DE\u9996\u9801
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).catch(function () {
        return caches.match("./index.html");
      })
    );
    return;
  }

  // \u975C\u614B\u8CC7\u6E90\uFF1Acache-first\uFF0C\u80CC\u666F\u66F4\u65B0
  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
