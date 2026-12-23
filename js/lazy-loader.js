(function () {
  "use strict";

  var BUNDLES = {
    feedback: [
      "js/feedback.js?v=217"
    ],
    writing: [
      "data/writing-prompts.js?v=217",
      "js/writing-lab.js?v=217"
    ],
    reading: [
      "data/reading-articles.js?v=217",
      "data/reading-articles-extra.js?v=217",
      "js/reading-lab.js?v=217"
    ],
    dictation: [
      "data/dictation-sets.js?v=217",
      "js/dictation-lab.js?v=217"
    ],
    connectedSpeech: [
      "data/connected-speech.js?v=217",
      "js/connected-speech.js?v=217"
    ],
    recallSprint: [
      "data/recall-sprint.js?v=217",
      "js/recall-sprint.js?v=217"
    ],
    speakingTimer: [
      "data/speaking-prompts.js?v=217",
      "js/speaking-timer.js?v=217"
    ],
    grammarHub: [
      "data/grammar-cheatsheet.js?v=217",
      "js/grammar-hub.js?v=217"
    ],
    fables: [
      "data/fables.js?v=217",
      "data/fables-timings.js?v=217",
      "js/fables.js?v=217"
    ],
    roleplay: [
      "data/roleplay.js?v=217",
      "data/roleplay-beginner.js?v=217",
      "js/roleplay.js?v=217"
    ],
    shadowing: [
      "data/shadowing.js?v=217",
      "data/shadowing-beginner.js?v=217",
      "data/shadowing-timings.js?v=217",
      "js/shadowing.js?v=217"
    ],
    clips: [
      "data/listening-clips.js?v=217",
      "data/listening-clips-beginner.js?v=217",
      "js/listening-clips.js?v=217"
    ],
    nativeswipe: [
      "data/native-swipe.js?v=217",
      "js/native-swipe.js?v=217"
    ],
    toeic: [
      "data/toeic-exams.js?v=217",
      "data/toeic-bootcamp.js?v=217",
      "js/toeic-exam.js?v=217",
      "js/toeic-bootcamp.js?v=217"
    ],
    hsk: [
      "data/hsk-exams.js?v=217",
      "data/hsk-bootcamp.js?v=217",
      "data/hanzi-strokes.js?v=217",
      "js/hsk-exam.js?v=217",
      "js/hsk-bootcamp.js?v=217",
      "js/hanzi-lab.js?v=217"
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
