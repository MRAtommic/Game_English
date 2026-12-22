const CACHE_NAME = "baklae-english-v211";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=211",
  "./css/studios.css?v=208",
  "./assets/og-banner.png",
  "./manifest.json",
  "./icon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./js/firebase-config.js?v=211",
  "./js/cloud-sync.js?v=211",
  "./js/lazy-loader.js?v=211",
  "./js/study-reminder.js?v=211",
  "./js/baklae-fx.js?v=211",
  "./js/audio.js?v=211",
  "./js/ai-tutor.js?v=211",
  "./js/account.js?v=211",
  "./js/piccards.js?v=211",
  "./js/minigames.js?v=211",
  "./js/course-ui.js?v=211",
  "./js/placement-engine.js?v=211",
  "./js/engagement.js?v=211",
  "./js/my-scripts.js?v=211",
  "./js/daily-plan.js?v=211",
  "./js/chat-ui.js?v=211",
  "./js/app.js?v=211",
  "./js/roadmap.js?v=211",
  "./js/pronunciation.js?v=211",
  "./assets/grammar/zh-tones.svg",
  "./assets/grammar/stage-22.svg",
  "./assets/grammar/stage-23.svg",
  "./assets/grammar/stage-24.svg",
  "./assets/grammar/stage-25.svg",
  "./data/phonics-basics.js?v=211",
  "./data/grammar-stages-p5.js?v=211",
  "./data/stories-extra.js?v=211",
  "./data/vocab.js",
  "./data/vocab-extra.js",
  "./data/vocab-more.js",
  "./data/chapters-cat1-2.js",
  "./data/chapters-cat3-4.js",
  "./data/chapters-cat5-6.js",
  "./data/chapters-cat7-8.js",
  "./data/chapters-cat9-10.js",
  "./data/chapters-cat11-12.js",
  "./data/chapters-cat13-14.js",
  "./data/chapters-cat15.js",
  "./data/chapters-cat16.js",
  "./data/vocab-pack-a.js",
  "./data/vocab-pack-b.js",
  "./data/vocab-pack-c.js",
  "./data/vocab-pack-d.js",
  "./data/vocab-pack-adv.js",
  "./data/grammar-stages.js?v=211",
  "./data/grammar-stages-p2.js?v=211",
  "./data/grammar-stages-p3.js?v=211",
  "./data/grammar-stages-p4.js?v=211",
  "./data/tinglish.js?v=211",
  "./data/pronunciation.js?v=211",
  "./data/stories.js?v=211",
  "./data/survival.js?v=211",
  "./data/chinese-vocab.js?v=211",
  "./data/chinese-modules.js?v=211",
  "./data/assistant.js?v=211",
  "./data/placement.js?v=211",
  "./data/dialect-tips.js?v=211"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) {
            return k !== CACHE_NAME;
          })
          .map(function (k) {
            return caches.delete(k);
          })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  // Cache immutable versioned Firebase SDK scripts so offline/flaky mobile startups still restore persistent Google Auth
  if (
    url.origin === "https://www.gstatic.com" &&
    url.pathname.indexOf("/firebasejs/10.12.2/") === 0
  ) {
    event.respondWith(
      caches.match(req).then(function (cached) {
        return (
          cached ||
          fetch(req).then(function (res) {
            if (res && (res.status === 200 || res.type === "opaque")) {
              var copy = res.clone();
              caches.open(CACHE_NAME).then(function (cache) {
                cache.put(req, copy);
              });
            }
            return res;
          })
        );
      })
    );
    return;
  }
  if (url.origin !== self.location.origin) return;

  // Cache-first for immutable versioned assets (?v=...) and on-demand media; Network-first for HTML & pack.json
  if (
    url.search.indexOf("v=") !== -1 ||
    url.pathname.indexOf("/assets/stories/") !== -1 ||
    url.pathname.indexOf("/assets/fables/") !== -1 ||
    url.pathname.indexOf("/assets/toeic/") !== -1 ||
    (url.pathname.indexOf("/assets/audio/") !== -1 && url.pathname.indexOf("pack.json") === -1)
  ) {
    event.respondWith(
      caches.match(req).then(function (cached) {
        return (
          cached ||
          fetch(req).then(function (res) {
            if (res && res.status === 200) {
              var copy = res.clone();
              caches.open(CACHE_NAME).then(function (cache) {
                cache.put(req, copy);
              });
            }
            return res;
          })
        );
      })
    );
    return;
  }

  // Network-first for HTML, JS, CSS, data, and pack.json so updates apply on the first reload (with offline cache fallback)
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req, { cache: "no-cache" })
        .then(function (res) {
          if (res && res.status === 200) {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
          }
          return res;
        })
        .catch(function () {
          return caches.match("./index.html");
        })
    );
    return;
  }

  event.respondWith(
    fetch(req, { cache: "no-cache" })
      .then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, copy);
          });
        }
        return res;
      })
      .catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (cached) {
          return cached || new Response("Offline", { status: 503, statusText: "Offline" });
        });
      })
  );
});
