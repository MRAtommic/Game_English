(function () {
  "use strict";

  // Cinema Storybook Video Player (v107)
  // Plays an entire illustrated story continuously like an animated video:
  // - 16:9 Cinema Stage with smooth Ken Burns camera pan/zoom & scene crossfades
  // - Live single-sentence subtitle bar locked right beneath the video (ZERO scrolling!)
  // - Color-coded clickable key vocabulary right inside the live subtitle (auto-pauses to explain!)
  // - Full video transport bar: Play/Pause, Prev/Next line, clickable Timeline Scrubber, 0.75x/1x speed,
  //   3-mode subtitle toggle (ไทย+EN / EN ล้วน / ปิดซับ), and collapsible Full Script drawer below.

  var STORAGE_KEY = "baklae_fables_progress_v1";
  var hooks = null;
  var activeFable = null;
  var flatLines = []; // flattened sequence across all scenes: [{ globalIdx, sceneIdx, sceneTitle, image, motion, speaker, voice, text, pinyin, th }]
  var curIdx = 0;
  var isPlaying = false;
  var isSlow = false;
  var scriptMode = "full"; // "full" | "en_only" | "hidden"
  var showAllScript = false;
  var activeSpotlightWord = null;
  var quizMode = false;
  var quizIdx = 0;
  var quizScore = 0;
  var quizAnswered = false;
  var playToken = 0;
  var currentAudioEl = null;
  var gapTimer = null;

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getFables() {
    return (window.LINGO_DATA && Array.isArray(window.LINGO_DATA.FABLES))
      ? window.LINGO_DATA.FABLES
      : [];
  }

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {}; }
    catch (e) { return {}; }
  }

  function saveProgress(prog) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prog)); } catch (e) {}
  }

  function stripMarkers(str) {
    return String(str || "").replace(/\[\[([^\]]+)\]\]/g, "$1");
  }

  function flattenFable(fable) {
    var out = [];
    var idx = 0;
    (fable.scenes || []).forEach(function (sc, sIdx) {
      (sc.lines || []).forEach(function (ln) {
        out.push({
          globalIdx: idx,
          clipNum: idx + 1,
          sceneIdx: sIdx,
          sceneNum: sc.sceneNum || (sIdx + 1),
          sceneTitle: sc.title || ("ฉากที่ " + (sIdx + 1)),
          image: sc.image,
          motion: sc.motion || "zoom-in",
          speaker: ln.speaker || "ผู้เล่า",
          voice: ln.voice || "narrator",
          text: ln.text || "",
          pinyin: ln.pinyin || "",
          th: ln.th || ""
        });
        idx += 1;
      });
    });
    return out;
  }

  function getClipUrl(fableId, clipNum) {
    return "assets/fables/audio/" + encodeURIComponent(fableId) + "-s" + clipNum + ".mp3?v=107";
  }

  function getMoralUrl(fableId) {
    return "assets/fables/audio/" + encodeURIComponent(fableId) + "-moral.mp3?v=107";
  }

  function stopNarration() {
    playToken += 1;
    isPlaying = false;
    if (gapTimer) {
      clearTimeout(gapTimer);
      gapTimer = null;
    }
    if (currentAudioEl) {
      try {
        currentAudioEl.onended = null;
        currentAudioEl.onerror = null;
        currentAudioEl.pause();
        currentAudioEl.currentTime = 0;
      } catch (e) {}
      currentAudioEl = null;
    }
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.stopSpeaking === "function") {
      window.LINGO_AUDIO.stopSpeaking();
    } else if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    syncPlayStateUi();
  }

  function pauseVideo() {
    playToken += 1;
    isPlaying = false;
    if (gapTimer) {
      clearTimeout(gapTimer);
      gapTimer = null;
    }
    if (currentAudioEl) {
      try {
        currentAudioEl.onended = null;
        currentAudioEl.onerror = null;
        currentAudioEl.pause();
      } catch (e) {}
      currentAudioEl = null;
    }
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.stopSpeaking === "function") {
      window.LINGO_AUDIO.stopSpeaking();
    }
    syncPlayStateUi();
  }

  function speakVocabWord(text, lang) {
    var clean = stripMarkers(text);
    if (!clean) return;
    var audio = window.LINGO_AUDIO;
    if (audio && typeof audio.speakEnglish === "function") {
      var prev = typeof audio.getTargetLang === "function" ? audio.getTargetLang() : "en";
      if (typeof audio.setTargetLang === "function" && lang && lang !== prev) audio.setTargetLang(lang);
      audio.speakEnglish(clean, false);
      if (typeof audio.setTargetLang === "function" && lang && lang !== prev) {
        setTimeout(function () { audio.setTargetLang(prev); }, 250);
      }
      return;
    }
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(clean);
        u.lang = lang === "zh" ? "zh-CN" : "en-US";
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
  }

  function playClip(url, slow, token, onDone, onFail) {
    try {
      var a = new Audio(url);
      a.preload = "auto";
      a.playbackRate = slow ? 0.78 : 1.0;
      currentAudioEl = a;
      var settled = false;
      var finish = function (ok) {
        if (settled) return;
        settled = true;
        if (currentAudioEl === a) currentAudioEl = null;
        if (token !== playToken) return;
        if (ok && typeof onDone === "function") onDone();
        else if (!ok && typeof onFail === "function") onFail();
      };
      a.onended = function () { finish(true); };
      a.onerror = function () { finish(false); };
      var p = a.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () { finish(false); });
      }
    } catch (e) {
      if (typeof onFail === "function") onFail();
    }
  }

  function startVideoFrom(index) {
    if (!activeFable || !flatLines.length) return;
    if (index < 0) index = 0;
    if (index >= flatLines.length) {
      // Finished episode -> offer quiz smoothly
      stopNarration();
      var endOverlay = $("fableEndOverlay");
      if (endOverlay) endOverlay.hidden = false;
      return;
    }

    stopNarration();
    curIdx = index;
    isPlaying = true;
    var token = playToken;
    var endOverlay = $("fableEndOverlay");
    if (endOverlay) endOverlay.hidden = true;

    updateCinemaFrame();
    syncPlayStateUi();

    var item = flatLines[curIdx];
    var url = getClipUrl(activeFable.id, item.clipNum);
    playClip(
      url,
      isSlow,
      token,
      function () {
        if (token !== playToken || !isPlaying) return;
        if (curIdx + 1 < flatLines.length) {
          var nextSameScene = flatLines[curIdx + 1].sceneIdx === item.sceneIdx;
          gapTimer = setTimeout(function () {
            if (token === playToken && isPlaying) {
              startVideoFrom(curIdx + 1);
            }
          }, nextSameScene ? (isSlow ? 520 : 340) : 780);
        } else {
          isPlaying = false;
          syncPlayStateUi();
          var eo = $("fableEndOverlay");
          if (eo) eo.hidden = false;
        }
      },
      function () {
        // Offline TTS fallback
        if (token !== playToken || !isPlaying) return;
        speakVocabWord(item.text, activeFable.lang || "en");
        gapTimer = setTimeout(function () {
          if (token === playToken && isPlaying) {
            if (curIdx + 1 < flatLines.length) startVideoFrom(curIdx + 1);
            else {
              isPlaying = false;
              syncPlayStateUi();
              var eo = $("fableEndOverlay");
              if (eo) eo.hidden = false;
            }
          }
        }, isSlow ? 5200 : 3900);
      }
    );
  }

  function syncPlayStateUi() {
    var stage = $("fableCinemaStage");
    if (stage) stage.classList.toggle("is-playing", isPlaying);

    var playBtn = $("btnCinemaPlayPause");
    if (playBtn) {
      playBtn.innerHTML = isPlaying
        ? '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg><span>หยุดชั่วคราว</span>'
        : '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>' + (curIdx > 0 ? "เล่นต่อ" : "เล่นนิทาน") + "</span>";
    }

    var centerBtn = $("btnCinemaBigPlay");
    if (centerBtn) {
      centerBtn.hidden = isPlaying;
    }

    var speedBtn = $("btnCinemaSpeed");
    if (speedBtn) {
      speedBtn.textContent = isSlow ? "0.75x ช้า" : "1.0x ปกติ";
      speedBtn.classList.toggle("is-active", isSlow);
    }
  }

  function posLabelTh(pos) {
    if (pos === "verb") return "คำกริยา";
    if (pos === "adj") return "คำคุณศัพท์";
    return "คำนาม / สำนวน";
  }

  function renderHighlightedHtml(rawText, vocabList) {
    var vocabMap = {};
    (vocabList || []).forEach(function (v) {
      if (v && v.word) vocabMap[v.word.toLowerCase()] = v;
    });
    var escaped = escapeHtml(rawText);
    return escaped.replace(/\[\[([^\]]+)\]\]/g, function (_, term) {
      var meta = vocabMap[term.toLowerCase()] || null;
      var pos = (meta && meta.pos) || "noun";
      return (
        '<button type="button" class="fable-vocab-hl is-pos-' + pos + '" data-fable-word="' +
        escapeHtml(term) + '" title="แตะเพื่อหยุดวิดีโอและดูคำแปล">' +
        term +
        "</button>"
      );
    });
  }

  function bindVocabClicks(container) {
    if (!container || !activeFable) return;
    var lang = activeFable.lang || "en";
    container.querySelectorAll("[data-fable-word]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var term = btn.getAttribute("data-fable-word");
        var found = (activeFable.vocab || []).find(function (v) {
          return v.word.toLowerCase() === String(term || "").toLowerCase();
        });
        if (!found) return;
        // Pause video neatly so learner can read & listen to the vocab word!
        if (isPlaying) pauseVideo();
        activeSpotlightWord = found;
        renderSpotlightCard(found, lang);
        speakVocabWord(found.word, lang);
      });
    });
  }

  function renderSpotlightCard(vocabObj, lang) {
    var box = $("fableSpotlightBox");
    if (!box) return;
    if (!vocabObj) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    var pos = vocabObj.pos || "noun";
    box.hidden = false;
    box.innerHTML =
      '<div class="fable-spotlight-inner is-pos-' + pos + '">' +
        '<div class="fable-spotlight-top">' +
          '<div class="fable-spotlight-word-wrap">' +
            '<strong class="fable-spotlight-word">' + escapeHtml(vocabObj.word) + "</strong>" +
            (vocabObj.pinyin ? '<span class="fable-spotlight-pinyin">' + escapeHtml(vocabObj.pinyin) + "</span>" : "") +
            '<span class="fable-pos-tag is-pos-' + pos + '">' + posLabelTh(pos) + "</span>" +
          "</div>" +
          '<div class="fable-spotlight-btns">' +
            '<button type="button" class="btn btn-primary btn-xs" id="btnFableSpeakSpot">ฟังเสียง</button>' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnFableResumeSpot">เล่นนิทานต่อ</button>' +
            '<button type="button" class="btn btn-ghost btn-xs" id="btnFableCloseSpot" aria-label="ปิด">ปิด</button>' +
          "</div>" +
        "</div>" +
        '<div class="fable-spotlight-mean">' +
          "<strong>ความหมาย:</strong> " + escapeHtml(vocabObj.meaningTh) +
          (vocabObj.phoneticTh ? ' <span class="muted">(' + escapeHtml(vocabObj.phoneticTh) + ")</span>" : "") +
        "</div>" +
        (vocabObj.tip ? '<p class="fable-spotlight-tip">' + escapeHtml(vocabObj.tip) + "</p>" : "") +
      "</div>";

    $("btnFableSpeakSpot").addEventListener("click", function () {
      speakVocabWord(vocabObj.word, lang);
    });
    $("btnFableResumeSpot").addEventListener("click", function () {
      activeSpotlightWord = null;
      renderSpotlightCard(null, lang);
      startVideoFrom(curIdx);
    });
    $("btnFableCloseSpot").addEventListener("click", function () {
      activeSpotlightWord = null;
      renderSpotlightCard(null, lang);
    });
  }

  function updateCinemaFrame() {
    if (!activeFable || !flatLines.length) return;
    var item = flatLines[curIdx] || flatLines[0];
    var total = flatLines.length;

    // 1. Update visual scene & Ken Burns camera motion only when image changes
    var imgEl = $("fableCinemaImg");
    var stageEl = $("fableCinemaStage");
    if (imgEl && imgEl.getAttribute("data-src") !== item.image) {
      imgEl.classList.add("is-fading");
      imgEl.setAttribute("data-src", item.image);
      setTimeout(function () {
        imgEl.src = item.image;
        imgEl.alt = item.sceneTitle;
        imgEl.className = "fable-cinema-img motion-" + item.motion;
      }, 130);
    } else if (imgEl && !imgEl.classList.contains("motion-" + item.motion)) {
      imgEl.className = "fable-cinema-img motion-" + item.motion;
    }

    var scenePill = $("fableScenePill");
    if (scenePill) scenePill.textContent = item.sceneTitle;

    var counterEl = $("fableLineCounter");
    if (counterEl) counterEl.textContent = (curIdx + 1) + " / " + total;

    // 2. Update Timeline Scrubber
    var pct = Math.round(((curIdx + 1) / total) * 100);
    var fillEl = $("fableScrubFill");
    if (fillEl) fillEl.style.width = pct + "%";
    var rangeEl = $("fableScrubRange");
    if (rangeEl) rangeEl.value = String(curIdx);

    // 3. Update LIVE SINGLE-SENTENCE SUBTITLE STAGE (zero scrolling needed!)
    var subBox = $("fableLiveSubBox");
    if (subBox) {
      if (scriptMode === "hidden") {
        subBox.innerHTML =
          '<div class="fable-sub-hidden">' +
            '<span>ปิดซับไตเติลอยู่ (ฝึกฟังล้วนจากคลิป)</span>' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnSubQuickShow">เปิดซับ</button>' +
          "</div>";
        var qBtn = $("btnSubQuickShow");
        if (qBtn) {
          qBtn.addEventListener("click", function () {
            scriptMode = "full";
            syncScriptModeButtons();
            updateCinemaFrame();
          });
        }
      } else {
        var speakerClass = item.voice === "male" ? "is-male" : (item.voice === "female" ? "is-female" : "is-narrator");
        subBox.innerHTML =
          '<div class="fable-live-sub-head">' +
            '<span class="fable-speaker-tag ' + speakerClass + '">' + escapeHtml(item.speaker) + "</span>" +
            '<span class="fable-sub-step">' + escapeHtml(item.sceneTitle) + " • ประโยค " + (curIdx + 1) + "/" + total + "</span>" +
          "</div>" +
          '<p class="fable-live-sub-main">' + renderHighlightedHtml(item.text, activeFable.vocab) + "</p>" +
          (item.pinyin ? '<p class="fable-live-sub-pinyin">' + escapeHtml(item.pinyin) + "</p>" : "") +
          (scriptMode === "full" ? '<p class="fable-live-sub-th">' + escapeHtml(item.th) + "</p>" : "");
        bindVocabClicks(subBox);
      }
    }

    // 4. Highlight active row inside collapsible full-script drawer (if open)
    document.querySelectorAll(".fable-transcript-row").forEach(function (row) {
      var rIdx = Number(row.getAttribute("data-jump-idx"));
      row.classList.toggle("is-active", rIdx === curIdx);
    });

    if (stageEl) stageEl.classList.toggle("is-playing", isPlaying);
  }

  function syncScriptModeButtons() {
    document.querySelectorAll("[data-script-mode]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-script-mode") === scriptMode);
    });
  }

  function renderHub() {
    stopNarration();
    activeFable = null;
    quizMode = false;
    var root = $("fablesRoot");
    if (!root) return;

    var all = getFables();
    var curLang = hooks && typeof hooks.getTargetLang === "function" ? hooks.getTargetLang() : "en";
    var prog = loadProgress();
    var sorted = all.slice().sort(function (a, b) {
      return (a.lang === curLang ? 0 : 1) - (b.lang === curLang ? 0 : 1);
    });
    var doneCount = all.filter(function (f) { return prog[f.id] && prog[f.id].completed; }).length;

    root.innerHTML =
      '<div class="fable-hub-wrap">' +
        '<div class="fable-hub-topbar">' +
          '<button class="btn btn-outline btn-sm" id="btnFableBackHome" type="button">กลับหน้าหลัก</button>' +
          '<span class="fable-hub-counter">ดูจบแล้ว ' + doneCount + " / " + all.length + " เรื่อง</span>" +
        "</div>" +
        '<div class="fable-hub-hero">' +
          '<span class="fable-hero-kicker">โรงหนังนิทาน AI • พากย์แยกตัวละคร • ซับไตเติลสด</span>' +
          "<h1>ด่านคลิปนิทานภาพพร้อมเสียงพากย์</h1>" +
          '<p class="muted">รับชมนิทานตอนเต็มต่อเนื่องเหมือนดูคลิปวิดีโอ พร้อมซับไตเติลวิ่งทีละประโยคใต้ภาพ (เปิด/ปิดได้ตลอด) และไฮไลต์สีคำศัพท์สำคัญให้แตะหยุดฟังคำแปลได้ทันที</p>' +
        "</div>" +
        '<div class="fable-legend-strip">' +
          '<span class="fable-legend-item"><i class="fable-dot is-pos-verb"></i> สีเขียว = คำกริยา</span>' +
          '<span class="fable-legend-item"><i class="fable-dot is-pos-adj"></i> สีส้ม = คำคุณศัพท์</span>' +
          '<span class="fable-legend-item"><i class="fable-dot is-pos-noun"></i> สีม่วง = คำนาม / สำนวน</span>' +
        "</div>" +
        '<div class="fable-cards-grid">' +
          sorted.map(function (f) {
            var p = prog[f.id];
            var isDone = Boolean(p && p.completed);
            var langBadge = f.lang === "zh" ? "จีนกลาง • พินอิน" : "ภาษาอังกฤษ";
            var vocabCount = (f.vocab || []).length;
            return (
              '<article class="fable-card" style="--fable-accent:' + escapeHtml(f.accent || "#0F766E") + '">' +
                '<div class="fable-card-cover">' +
                  '<img src="' + escapeHtml(f.cover) + '" alt="' + escapeHtml(f.titleTh) + '" loading="lazy" decoding="async" />' +
                  '<span class="fable-card-lang">' + langBadge + "</span>" +
                  '<span class="fable-card-dur">' + escapeHtml(f.duration || "~2 นาที") + "</span>" +
                  (isDone ? '<span class="fable-card-done">ดูจบแล้ว ✓</span>' : "") +
                "</div>" +
                '<div class="fable-card-body">' +
                  '<span class="fable-card-level">' + escapeHtml(f.level) + " • " + vocabCount + " คำศัพท์ไฮไลต์</span>" +
                  '<h2 class="fable-card-title">' + escapeHtml(f.titleEn) + "</h2>" +
                  '<p class="fable-card-th">' + escapeHtml(f.titleTh) + "</p>" +
                  '<p class="fable-card-sub muted">' + escapeHtml(f.subtitle) + "</p>" +
                  '<button type="button" class="btn btn-primary btn-sm fable-open-btn" data-open-fable="' + escapeHtml(f.id) + '">' +
                    (isDone ? "เปิดดูและฟังอีกรอบ" : "เปิดดูคลิปนิทาน") +
                  "</button>" +
                "</div>" +
              "</article>"
            );
          }).join("") +
        "</div>" +
      "</div>";

    $("btnFableBackHome").addEventListener("click", function () {
      stopNarration();
      if (hooks && typeof hooks.goHome === "function") hooks.goHome();
    });
    root.querySelectorAll("[data-open-fable]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openFableById(btn.getAttribute("data-open-fable"));
      });
    });
  }

  function openFableById(fableId) {
    var found = getFables().find(function (f) { return f.id === fableId; });
    if (!found) return;
    activeFable = found;
    flatLines = flattenFable(found);
    curIdx = 0;
    isPlaying = false;
    showAllScript = false;
    quizMode = false;
    activeSpotlightWord = null;
    renderCinemaPlayer();
  }

  function renderCinemaPlayer() {
    stopNarration();
    var root = $("fablesRoot");
    if (!root || !activeFable || !flatLines.length) return;
    var first = flatLines[0];
    var total = flatLines.length;

    // Build collapsible full-transcript rows (optional jump-to-line drawer)
    var transcriptRowsHtml = flatLines.map(function (ln) {
      return (
        '<button type="button" class="fable-transcript-row' + (ln.globalIdx === curIdx ? " is-active" : "") + '" data-jump-idx="' + ln.globalIdx + '">' +
          '<span class="ftr-num">' + (ln.globalIdx + 1) + "</span>" +
          '<span class="ftr-body">' +
            '<strong>' + escapeHtml(ln.speaker) + ':</strong> ' + escapeHtml(stripMarkers(ln.text)) +
            '<small>' + escapeHtml(ln.th) + "</small>" +
          "</span>" +
        "</button>"
      );
    }).join("");

    var vocabChipsHtml = (activeFable.vocab || []).map(function (v) {
      var pos = v.pos || "noun";
      return (
        '<button type="button" class="fable-vocab-chip is-pos-' + pos + '" data-fable-word="' + escapeHtml(v.word) + '">' +
          "<strong>" + escapeHtml(v.word) + "</strong>" +
          "<span>" + escapeHtml(v.meaningTh) + "</span>" +
        "</button>"
      );
    }).join("");

    root.innerHTML =
      '<div class="fable-reader-wrap" style="--fable-accent:' + escapeHtml(activeFable.accent || "#0F766E") + '">' +
        '<div class="fable-reader-topbar">' +
          '<button class="btn btn-outline btn-xs" id="btnFableBackHub" type="button">กลับหน้ารวมนิทาน</button>' +
          '<strong class="fable-topbar-title">' + escapeHtml(activeFable.titleTh) + "</strong>" +
          '<button class="btn btn-outline btn-xs" id="btnFableSkipToQuiz" type="button">ทำควิซ (+25 XP)</button>' +
        "</div>" +

        /* === CINEMA VIDEO UNIT (Screen + Live Subtitle + Transport Bar locked together, ZERO scrolling!) === */
        '<div class="fable-cinema-unit">' +
          '<div class="fable-cinema-stage" id="fableCinemaStage">' +
            '<img class="fable-cinema-img motion-' + first.motion + '" id="fableCinemaImg" src="' + escapeHtml(first.image) + '" data-src="' + escapeHtml(first.image) + '" alt="' + escapeHtml(first.sceneTitle) + '" width="960" height="540" />' +
            '<div class="fable-cinema-vignette" aria-hidden="true"></div>' +
            '<span class="fable-scene-pill" id="fableScenePill">' + escapeHtml(first.sceneTitle) + "</span>" +
            '<span class="fable-line-counter-badge" id="fableLineCounter">1 / ' + total + "</span>" +
            '<button type="button" class="fable-big-play-btn" id="btnCinemaBigPlay" aria-label="เริ่มเล่นนิทาน">' +
              '<svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true"><polygon points="7 4 21 12 7 20 7 4"/></svg>' +
            "</button>" +
            '<div class="fable-end-overlay" id="fableEndOverlay" hidden>' +
              '<strong>จบเรื่องแล้ว! (' + escapeHtml(activeFable.titleTh) + ")</strong>" +
              '<p>"' + escapeHtml(activeFable.moralEn) + '" — ' + escapeHtml(activeFable.moralTh) + "</p>" +
              '<div class="fable-end-actions">' +
                '<button type="button" class="btn btn-primary btn-sm" id="btnEndToQuiz">ทำควิซทบทวน (+25 XP)</button>' +
                '<button type="button" class="btn btn-outline btn-sm" id="btnEndReplay">ดูใหม่อีกรอบ</button>' +
              "</div>" +
            "</div>" +
          "</div>" +

          /* Live Single-Sentence Subtitle Box (attached directly to video!) */
          '<div class="fable-live-sub-box" id="fableLiveSubBox"></div>' +

          /* Video Scrubber Timeline + Transport Controls */
          '<div class="fable-player-bar">' +
            '<div class="fable-scrubber-wrap">' +
              '<div class="fable-scrubber-track"><div class="fable-scrubber-fill" id="fableScrubFill" style="width:' + Math.round(100 / total) + '%"></div></div>' +
              '<input type="range" class="fable-scrubber-input" id="fableScrubRange" min="0" max="' + (total - 1) + '" value="0" aria-label="เลื่อนไปยังประโยคที่ต้องการ" />' +
            "</div>" +
            '<div class="fable-transport-row">' +
              '<div class="fable-transport-left">' +
                '<button type="button" class="fable-tbtn" id="btnCinemaPrev" title="ประโยคก่อนหน้า" aria-label="ประโยคก่อนหน้า">&#9198;</button>' +
                '<button type="button" class="btn btn-primary btn-sm fable-play-main" id="btnCinemaPlayPause">เล่นนิทาน</button>' +
                '<button type="button" class="fable-tbtn" id="btnCinemaNext" title="ประโยคถัดไป" aria-label="ประโยคถัดไป">&#9197;</button>' +
                '<button type="button" class="fable-speed-btn" id="btnCinemaSpeed">1.0x ปกติ</button>' +
              "</div>" +
              '<div class="fable-script-switch" role="group" aria-label="ซับไตเติล">' +
                '<button type="button" class="fable-mode-btn' + (scriptMode === "full" ? " is-active" : "") + '" data-script-mode="full">ไทย+EN</button>' +
                '<button type="button" class="fable-mode-btn' + (scriptMode === "en_only" ? " is-active" : "") + '" data-script-mode="en_only">EN ล้วน</button>' +
                '<button type="button" class="fable-mode-btn' + (scriptMode === "hidden" ? " is-active" : "") + '" data-script-mode="hidden">ปิดซับ</button>' +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>" +

        /* Spotlight Vocab Card (appears cleanly right beneath player when learner taps any colored word) */
        '<div class="fable-spotlight-box" id="fableSpotlightBox" hidden></div>' +

        /* Collapsible Extras: Key Vocab Bank + Full Transcript (does NOT clutter video!) */
        '<details class="fable-drawer-card" open>' +
          '<summary class="fable-drawer-summary"><span>คำศัพท์ไฮไลต์ที่ควรจำ (' + (activeFable.vocab || []).length + ' คำ)</span><small>แตะเพื่อฟังและดูความหมาย</small></summary>' +
          '<div class="fable-vocab-chips" id="fableVocabChipsWrap">' + vocabChipsHtml + "</div>" +
        "</details>" +

        '<details class="fable-drawer-card" id="fableFullScriptDrawer">' +
          '<summary class="fable-drawer-summary"><span>ดูสคริปต์ทั้งหมด (' + total + ' ประโยค)</span><small>แตะประโยคไหนเพื่อข้ามไปฟังทันที</small></summary>' +
          '<div class="fable-transcript-list">' + transcriptRowsHtml + "</div>" +
        "</details>" +
      "</div>";

    updateCinemaFrame();
    syncPlayStateUi();
    bindVocabClicks($("fableVocabChipsWrap"));

    $("btnFableBackHub").addEventListener("click", renderHub);
    $("btnFableSkipToQuiz").addEventListener("click", openQuiz);
    $("btnEndToQuiz").addEventListener("click", openQuiz);
    $("btnEndReplay").addEventListener("click", function () { startVideoFrom(0); });

    $("btnCinemaBigPlay").addEventListener("click", function () {
      startVideoFrom(curIdx);
    });
    $("btnCinemaPlayPause").addEventListener("click", function () {
      if (isPlaying) pauseVideo();
      else startVideoFrom(curIdx);
    });
    $("btnCinemaPrev").addEventListener("click", function () {
      var target = Math.max(0, curIdx - 1);
      if (isPlaying) startVideoFrom(target);
      else { curIdx = target; updateCinemaFrame(); syncPlayStateUi(); }
    });
    $("btnCinemaNext").addEventListener("click", function () {
      var target = Math.min(total - 1, curIdx + 1);
      if (isPlaying) startVideoFrom(target);
      else { curIdx = target; updateCinemaFrame(); syncPlayStateUi(); }
    });
    $("btnCinemaSpeed").addEventListener("click", function () {
      isSlow = !isSlow;
      if (currentAudioEl) {
        try { currentAudioEl.playbackRate = isSlow ? 0.78 : 1.0; } catch (e) {}
      }
      syncPlayStateUi();
    });
    $("fableScrubRange").addEventListener("input", function (ev) {
      var target = Number(ev.target.value);
      if (isPlaying) startVideoFrom(target);
      else { curIdx = target; updateCinemaFrame(); syncPlayStateUi(); }
    });

    root.querySelectorAll("[data-script-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        scriptMode = btn.getAttribute("data-script-mode") || "full";
        syncScriptModeButtons();
        updateCinemaFrame();
      });
    });

    root.querySelectorAll("[data-jump-idx]").forEach(function (row) {
      row.addEventListener("click", function () {
        var target = Number(row.getAttribute("data-jump-idx"));
        startVideoFrom(target);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function openQuiz() {
    stopNarration();
    quizMode = true;
    quizIdx = 0;
    quizScore = 0;
    quizAnswered = false;
    renderQuiz();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuiz() {
    stopNarration();
    var root = $("fablesRoot");
    if (!root || !activeFable) return;
    var qs = activeFable.quiz || [];
    if (quizIdx >= qs.length) {
      renderSummary();
      return;
    }
    var q = qs[quizIdx];
    root.innerHTML =
      '<div class="fable-reader-wrap" style="--fable-accent:' + escapeHtml(activeFable.accent || "#0F766E") + '">' +
        '<div class="fable-reader-topbar">' +
          '<button class="btn btn-outline btn-xs" id="btnFableQuizBack" type="button">กลับไปดูคลิปนิทาน</button>' +
          '<span class="fable-page-counter">ควิซข้อ ' + (quizIdx + 1) + " / " + qs.length + "</span>" +
        "</div>" +
        '<div class="fable-moral-card">' +
          '<div class="fable-moral-head">' +
            '<span class="fable-hero-kicker">ข้อคิดจากนิทาน (Moral of the Story)</span>' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnFableSpeakMoral">ฟังเสียงข้อคิด</button>' +
          "</div>" +
          '<p class="fable-moral-en">"' + escapeHtml(activeFable.moralEn) + '"</p>' +
          '<p class="fable-moral-th">' + escapeHtml(activeFable.moralTh) + "</p>" +
        "</div>" +
        '<div class="fable-quiz-card">' +
          '<h3 class="fable-quiz-q">' + escapeHtml(q.prompt) + "</h3>" +
          '<div class="fable-quiz-opts">' +
            (q.options || []).map(function (opt, idx) {
              return '<button type="button" class="fable-quiz-opt" data-opt-idx="' + idx + '">' + escapeHtml(opt) + "</button>";
            }).join("") +
          "</div>" +
          '<div class="fable-quiz-fb" id="fableQuizFb" hidden></div>' +
          '<button type="button" class="btn btn-primary" id="btnFableNextQ" hidden>' +
            (quizIdx + 1 < qs.length ? "ข้อถัดไป" : "ดูสรุปผล & รับ XP") +
          "</button>" +
        "</div>" +
      "</div>";

    $("btnFableQuizBack").addEventListener("click", function () {
      quizMode = false;
      renderCinemaPlayer();
    });
    $("btnFableSpeakMoral").addEventListener("click", function () {
      stopNarration();
      var tok = playToken;
      playClip(getMoralUrl(activeFable.id), false, tok, function () {}, function () {
        speakVocabWord(activeFable.moralEn, activeFable.lang || "en");
      });
    });

    root.querySelectorAll(".fable-quiz-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (quizAnswered) return;
        quizAnswered = true;
        var chosen = Number(btn.getAttribute("data-opt-idx"));
        var ok = chosen === q.answer;
        if (ok) quizScore += 1;
        root.querySelectorAll(".fable-quiz-opt").forEach(function (b) {
          var i = Number(b.getAttribute("data-opt-idx"));
          b.disabled = true;
          if (i === q.answer) b.classList.add("is-correct");
          else if (i === chosen && !ok) b.classList.add("is-wrong");
        });
        var fb = $("fableQuizFb");
        if (fb) {
          fb.hidden = false;
          fb.className = "fable-quiz-fb " + (ok ? "is-correct" : "is-wrong");
          fb.innerHTML = "<strong>" + (ok ? "ถูกต้อง!" : "ยังไม่ใช่นะครับ") + "</strong> " + escapeHtml(q.explainTh || "");
        }
        if (window.LINGO_AUDIO) {
          if (ok && window.LINGO_AUDIO.playCorrect) window.LINGO_AUDIO.playCorrect();
          else if (!ok && window.LINGO_AUDIO.playWrong) window.LINGO_AUDIO.playWrong();
        }
        if (window.BAKLAE_FX) {
          if (ok && window.BAKLAE_FX.playCorrect) window.BAKLAE_FX.playCorrect();
          else if (!ok && window.BAKLAE_FX.playWrong) window.BAKLAE_FX.playWrong();
        }
        $("btnFableNextQ").hidden = false;
      });
    });

    $("btnFableNextQ").addEventListener("click", function () {
      quizIdx += 1;
      quizAnswered = false;
      renderQuiz();
    });
  }

  function renderSummary() {
    var root = $("fablesRoot");
    if (!root || !activeFable) return;
    var totalQ = (activeFable.quiz || []).length;
    var prog = loadProgress();
    var alreadyRewarded = Boolean(prog[activeFable.id] && prog[activeFable.id].completed);
    prog[activeFable.id] = {
      completed: true,
      bestScore: Math.max(Number((prog[activeFable.id] && prog[activeFable.id].bestScore) || 0), quizScore),
      updatedAt: Date.now()
    };
    saveProgress(prog);

    var xpAwarded = alreadyRewarded ? 10 : 25;
    if (hooks && typeof hooks.awardXp === "function") {
      hooks.awardXp(xpAwarded, "จบคลิปนิทาน: " + activeFable.titleTh);
    }

    var allVocab = activeFable.vocab || [];
    root.innerHTML =
      '<div class="fable-reader-wrap" style="--fable-accent:' + escapeHtml(activeFable.accent || "#0F766E") + '">' +
        '<div class="fable-summary-card">' +
          '<span class="fable-hero-kicker">ดูนิทานจบแล้ว • +' + xpAwarded + " XP</span>" +
          "<h2>" + escapeHtml(activeFable.titleEn) + "</h2>" +
          '<p class="muted">' + escapeHtml(activeFable.titleTh) + " • ตอบถูก " + quizScore + " / " + totalQ + " ข้อ</p>" +
          '<div class="fable-moral-card">' +
            '<p class="fable-moral-en">"' + escapeHtml(activeFable.moralEn) + '"</p>' +
            '<p class="fable-moral-th">' + escapeHtml(activeFable.moralTh) + "</p>" +
          "</div>" +
          '<div class="fable-vocab-tray">' +
            '<div class="fable-vocab-tray-head"><strong>สรุปคำศัพท์ไฮไลต์ทั้งเรื่อง (' + allVocab.length + " คำ)</strong></div>" +
            '<div class="fable-vocab-chips">' +
              allVocab.map(function (v) {
                return (
                  '<button type="button" class="fable-vocab-chip is-pos-' + (v.pos || "noun") + '" data-sum-speak="' + escapeHtml(v.word) + '">' +
                    "<strong>" + escapeHtml(v.word) + "</strong>" +
                    "<span>" + escapeHtml(v.meaningTh) + "</span>" +
                  "</button>"
                );
              }).join("") +
            "</div>" +
          "</div>" +
          '<div class="fable-page-nav">' +
            '<button type="button" class="btn btn-outline" id="btnFableReplay">ดูอีกรอบ</button>' +
            '<button type="button" class="btn btn-primary" id="btnFableDoneHub">เลือกนิทานเรื่องอื่น</button>' +
          "</div>" +
        "</div>" +
      "</div>";

    var lang = activeFable.lang || "en";
    root.querySelectorAll("[data-sum-speak]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        speakVocabWord(btn.getAttribute("data-sum-speak"), lang);
      });
    });
    $("btnFableReplay").addEventListener("click", function () {
      curIdx = 0;
      quizMode = false;
      renderCinemaPlayer();
      startVideoFrom(0);
    });
    $("btnFableDoneHub").addEventListener("click", renderHub);
  }

  function init(appHooks) {
    hooks = appHooks || {};
  }

  function openHub() {
    if (hooks && typeof hooks.showView === "function") {
      hooks.showView("fables");
    }
    renderHub();
  }

  window.LINGO_FABLES = {
    init: init,
    openHub: openHub,
    openFableById: openFableById,
    stopNarration: stopNarration
  };
})();
