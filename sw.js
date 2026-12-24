const CACHE_NAME = "baklae-english-v220";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=220",
  "./css/studios.css?v=220",
  "./assets/og-banner.png",
  "./manifest.json",
  "./icon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./js/firebase-config.js?v=220",
  "./js/cloud-sync.js?v=220",
  "./js/lazy-loader.js?v=220",
  "./js/study-reminder.js?v=220",
  "./js/baklae-fx.js?v=220",
  "./js/audio.js?v=220",
  "./js/ai-tutor.js?v=220",
  "./js/account.js?v=220",
  "./js/piccards.js?v=220",
  "./js/minigames.js?v=220",
  "./js/course-ui.js?v=220",
  "./js/placement-engine.js?v=220",
  "./js/engagement.js?v=220",
  "./js/my-scripts.js?v=220",
  "./js/daily-plan.js?v=220",
  "./js/chat-ui.js?v=220",
  "./js/app.js?v=220",
  "./js/roadmap.js?v=220",
  "./js/pronunciation.js?v=220",
  "./assets/grammar/zh-tones.svg",
  "./assets/grammar/stage-22.svg",
  "./assets/grammar/stage-23.svg",
  "./assets/grammar/stage-24.svg",
  "./assets/grammar/stage-25.svg",
  "./data/phonics-basics.js?v=220",
  "./data/grammar-stages-p5.js?v=220",
  "./data/stories-extra.js?v=220",
  "./data/vocab.js?v=220",
  "./data/vocab-extra.js?v=220",
  "./data/vocab-more.js?v=220",
  "./data/chapters-cat1-2.js?v=220",
  "./data/chapters-cat3-4.js?v=220",
  "./data/chapters-cat5-6.js?v=220",
  "./data/chapters-cat7-8.js?v=220",
  "./data/chapters-cat9-10.js?v=220",
  "./data/chapters-cat11-12.js?v=220",
  "./data/chapters-cat13-14.js?v=220",
  "./data/chapters-cat15.js?v=220",
  "./data/chapters-cat16.js?v=220",
  "./data/vocab-pack-a.js?v=220",
  "./data/vocab-pack-b.js?v=220",
  "./data/vocab-pack-c.js?v=220",
  "./data/vocab-pack-d.js?v=220",
  "./data/vocab-pack-adv.js?v=220",
  "./data/grammar-stages.js?v=220",
  "./data/grammar-stages-p2.js?v=220",
  "./data/grammar-stages-p3.js?v=220",
  "./data/grammar-stages-p4.js?v=220",
  "./data/tinglish.js?v=220",
  "./data/pronunciation.js?v=220",
  "./data/stories.js?v=220",
  "./data/survival.js?v=220",
  "./data/chinese-vocab.js?v=220",
  "./data/chinese-modules.js?v=220",
  "./data/assistant.js?v=220",
  "./data/placement.js?v=220",
  "./data/dialect-tips.js?v=220"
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
