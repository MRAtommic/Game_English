(function () {
  "use strict";

  var BUNDLES = {
    feedback: [
      "js/feedback.js?v=219"
    ],
    writing: [
      "data/writing-prompts.js?v=219",
      "js/writing-lab.js?v=219"
    ],
    reading: [
      "data/reading-articles.js?v=219",
      "data/reading-articles-extra.js?v=219",
      "js/reading-lab.js?v=219"
    ],
    dictation: [
      "data/dictation-sets.js?v=219",
      "js/dictation-lab.js?v=219"
    ],
    connectedSpeech: [
      "data/connected-speech.js?v=219",
      "js/connected-speech.js?v=219"
    ],
    recallSprint: [
      "data/recall-sprint.js?v=219",
      "js/recall-sprint.js?v=219"
    ],
    speakingTimer: [
      "data/speaking-prompts.js?v=219",
      "js/speaking-timer.js?v=219"
    ],
    grammarHub: [
      "data/grammar-cheatsheet.js?v=219",
      "js/grammar-hub.js?v=219"
    ],
    fables: [
      "data/fables.js?v=219",
      "data/fables-timings.js?v=219",
      "js/fables.js?v=219"
    ],
    roleplay: [
      "data/roleplay.js?v=219",
      "data/roleplay-beginner.js?v=219",
      "js/roleplay.js?v=219"
    ],
    shadowing: [
      "data/shadowing.js?v=219",
      "data/shadowing-beginner.js?v=219",
      "data/shadowing-timings.js?v=219",
      "js/shadowing.js?v=219"
    ],
    clips: [
      "data/listening-clips.js?v=219",
      "data/listening-clips-beginner.js?v=219",
      "js/listening-clips.js?v=219"
    ],
    nativeswipe: [
      "data/native-swipe.js?v=219",
      "js/native-swipe.js?v=219"
    ],
    toeic: [
      "data/toeic-exams.js?v=219",
      "data/toeic-bootcamp.js?v=219",
      "js/toeic-exam.js?v=219",
      "js/toeic-bootcamp.js?v=219"
    ],
    hsk: [
      "data/hsk-exams.js?v=219",
      "data/hsk-bootcamp.js?v=219",
      "data/hanzi-strokes.js?v=219",
      "js/hsk-exam.js?v=219",
      "js/hsk-bootcamp.js?v=219",
      "js/hanzi-lab.js?v=219"
    ]
  };

  var FONT_URLS = {
    ibm: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap",
    prompt: "https://fonts.googleapis.com/css2?family=Prompt:wght@400;500;600;700&display=swap",
    noto: "https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700;800&display=swap",
    sarabun: "https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;600;700&display=swap"
  };

  var loadedScripts = {};
  var pendingBundles = {};
  var loadedFonts = { anuphan: true };

  function loadScript(src) {
    if (loadedScripts[src]) return loadedScripts[src];
    loadedScripts[src] = new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) { resolve(); return; }
      var s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(); };
      s.onerror = function () {
        delete loadedScripts[src];
        reject(new Error("โหลดไฟล์ไม่สำเร็จ: " + src));
      };
      document.body.appendChild(s);
    });
    return loadedScripts[src];
  }

  function ensure(bundleName) {
    var files = BUNDLES[bundleName];
    if (!files || !files.length) return Promise.resolve();
    if (pendingBundles[bundleName]) return pendingBundles[bundleName];
    var chain = Promise.resolve();
    files.forEach(function (src) {
      chain = chain.then(function () { return loadScript(src); });
    });
    pendingBundles[bundleName] = chain.catch(function (err) {
      delete pendingBundles[bundleName];
      throw err;
    });
    return pendingBundles[bundleName];
  }

  function loadFont(fontKey) {
    var url = FONT_URLS[fontKey];
    if (!url || loadedFonts[fontKey]) return;
    loadedFonts[fontKey] = true;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    document.head.appendChild(link);
  }

  // Load saved custom font lazily if user chose one other than Anuphan
  try {
    var raw = localStorage.getItem("baklae_display_prefs_v1");
    if (raw) {
      var prefs = JSON.parse(raw);
      if (prefs && prefs.font && prefs.font !== "anuphan") loadFont(prefs.font);
    }
  } catch (e) {}

  window.BAKLAE_LAZY = {
    ensure: ensure,
    loadFont: loadFont,
    BUNDLES: BUNDLES
  };
})();
