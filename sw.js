const CACHE_NAME = "baklae-english-v192";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=192",
  "./assets/og-banner.png",
  "./assets/toeic/part1-meeting.jpg?v=103",
  "./assets/toeic/part1-warehouse.jpg?v=103",
  "./assets/toeic/part1-conference-empty.jpg?v=103",
  "./assets/fables/hare-1.jpg?v=105",
  "./assets/fables/hare-2.jpg?v=105",
  "./assets/fables/hare-3.jpg?v=105",
  "./assets/fables/fox-1.jpg?v=105",
  "./assets/fables/fox-2.jpg?v=105",
  "./assets/fables/fox-3.jpg?v=105",
  "./assets/fables/ant-1.jpg?v=105",
  "./assets/fables/ant-2.jpg?v=105",
  "./assets/fables/ant-3.jpg?v=105",
  "./manifest.json",
  "./icon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./js/firebase-config.js?v=152",
  "./js/cloud-sync.js?v=173",
  "./js/lazy-loader.js?v=192",
  "./js/study-reminder.js?v=192",
  "./js/baklae-fx.js?v=186",
  "./js/audio.js?v=186",
  "./js/ai-tutor.js?v=186",
  "./js/account.js?v=92",
  "./js/piccards.js?v=105",
  "./js/minigames.js?v=92",
  "./js/course-ui.js?v=148",
  "./js/placement-engine.js?v=140",
  "./js/engagement.js?v=174",
  "./js/hsk-exam.js?v=141",
  "./js/hsk-bootcamp.js?v=189",
  "./js/toeic-exam.js?v=188",
  "./js/toeic-bootcamp.js?v=188",
  "./js/listening-clips.js?v=151",
  "./js/fables.js?v=188",
  "./js/roleplay.js?v=151",
  "./js/shadowing.js?v=186",
  "./js/native-swipe.js?v=151",
  "./js/hanzi-lab.js?v=124",
  "./js/my-scripts.js?v=149",
  "./data/writing-prompts.js?v=192",
  "./data/grammar-cheatsheet.js?v=192",
  "./data/reading-articles.js?v=192",
  "./js/daily-plan.js?v=192",
  "./js/writing-lab.js?v=192",
  "./js/grammar-hub.js?v=192",
  "./js/reading-lab.js?v=192",
  "./js/chat-ui.js?v=173",
  "./js/app.js?v=192",
  "./assets/grammar/zh-tones.svg",
  "./js/roadmap.js?v=148",
  "./js/pronunciation.js?v=148",
  "./data/phonics-basics.js?v=144",
  "./data/grammar-stages-p5.js?v=144",
  "./data/stories-extra.js?v=144",
  "./data/listening-clips-beginner.js?v=145",
  "./data/roleplay-beginner.js?v=148",
  "./data/shadowing-beginner.js?v=148",
  "./assets/grammar/stage-22.svg",
  "./assets/grammar/stage-23.svg",
  "./assets/grammar/stage-24.svg",
  "./assets/grammar/stage-25.svg",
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
  "./data/grammar-stages.js?v=140",
  "./data/grammar-stages-p2.js?v=140",
  "./data/grammar-stages-p3.js?v=140",
  "./data/grammar-stages-p4.js?v=140",
  "./data/tinglish.js?v=148",
  "./data/pronunciation.js?v=121",
  "./data/stories.js?v=91",
  "./data/survival.js?v=144",
  "./data/chinese-vocab.js?v=123",
  "./data/chinese-modules.js?v=123",
  "./data/hsk-exams.js?v=91",
  "./data/hsk-bootcamp.js?v=91",
  "./data/toeic-exams.js?v=121",
  "./data/toeic-bootcamp.js?v=103",
  "./data/listening-clips.js?v=122",
  "./data/fables.js?v=111",
  "./data/fables-timings.js?v=111",
  "./data/roleplay.js?v=122",
  "./data/shadowing.js?v=122",
  "./data/shadowing-timings.js?v=122",
  "./data/native-swipe.js?v=117",
  "./data/hanzi-strokes.js?v=122",
  "./data/assistant.js?v=138",
  "./data/placement.js?v=91",
  "./data/dialect-tips.js?v=91"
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

  // Cache-first for on-demand media (story illustrations & MP3 audio clips — never cache-first for pack.json!)
  if (
    url.pathname.indexOf("/assets/stories/") !== -1 ||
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
