(function () {
  "use strict";

  // Illustrated Storybook & Fables Engine (ด่านนิทานภาพพร้อมเสียงเล่าเรื่อง)
  // Supports: AI artwork per page, line-by-line narration, 3-mode script toggle (full / no-th / hidden),
  // color-coded clickable key vocabulary spotlight, and end-of-story quiz with XP reward.

  var STORAGE_KEY = "baklae_fables_progress_v1";
  var hooks = null;
  var activeFable = null;
  var activePageIdx = 0;
  var scriptMode = "full"; // "full" | "en_only" | "hidden"
  var activeLineIdx = -1;
  var activeSpotlightWord = null;
  var quizMode = false;
  var quizIdx = 0;
  var quizScore = 0;
  var quizAnswered = false;
  var narrationToken = 0;
  var currentAudioEl = null;
  var pauseGapTimer = null;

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
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(prog) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
    } catch (e) {}
  }

  function stopNarration() {
    narrationToken += 1;
    activeLineIdx = -1;
    if (pauseGapTimer) {
      clearTimeout(pauseGapTimer);
      pauseGapTimer = null;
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
    updateSpeakingLineUi(-1);
  }

  function stripMarkers(str) {
    return String(str || "").replace(/\[\[([^\]]+)\]\]/g, "$1");
  }

  function getLineAudioUrl(fableId, pageNum, lineNum) {
    return "assets/fables/audio/" + encodeURIComponent(fableId) + "-p" + pageNum + "-l" + lineNum + ".mp3?v=106";
  }

  function getMoralAudioUrl(fableId) {
    return "assets/fables/audio/" + encodeURIComponent(fableId) + "-moral.mp3?v=106";
  }

  function speakTextForLang(text, lang, slow) {
    var clean = stripMarkers(text);
    if (!clean) return;
    var audio = window.LINGO_AUDIO;
    if (audio && typeof audio.speakEnglish === "function") {
      var prevLang = typeof audio.getTargetLang === "function" ? audio.getTargetLang() : "en";
      if (typeof audio.setTargetLang === "function" && lang && lang !== prevLang) {
        audio.setTargetLang(lang);
      }
      audio.speakEnglish(clean, Boolean(slow));
      if (typeof audio.setTargetLang === "function" && lang && lang !== prevLang) {
        setTimeout(function () { audio.setTargetLang(prevLang); }, 250);
      }
      return;
    }
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(clean);
        u.lang = lang === "zh" ? "zh-CN" : "en-US";
        u.rate = slow ? 0.72 : 0.94;
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
  }

  function playStudioMp3(url, slow, token, onDone, onFail) {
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
        if (token !== narrationToken) return;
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

  function playSingleLine(fable, page, lineIdx, slow) {
    stopNarration();
    if (!fable || !page || !page.lines || !page.lines[lineIdx]) return;
    var token = narrationToken;
    var lang = fable.lang || "en";
    var url = getLineAudioUrl(fable.id, page.pageNum || (activePageIdx + 1), lineIdx + 1);
    activeLineIdx = lineIdx;
    updateSpeakingLineUi(lineIdx);
    playStudioMp3(
      url,
      slow,
      token,
      function () {
        if (token !== narrationToken) return;
        activeLineIdx = -1;
        updateSpeakingLineUi(-1);
      },
      function () {
        if (token !== narrationToken) return;
        speakTextForLang(page.lines[lineIdx].text, lang, slow);
        pauseGapTimer = setTimeout(function () {
          if (token === narrationToken) {
            activeLineIdx = -1;
            updateSpeakingLineUi(-1);
          }
        }, 4200);
      }
    );
  }

  function playMoralAudio(fable) {
    stopNarration();
    if (!fable || !fable.moralEn) return;
    var token = narrationToken;
    playStudioMp3(
      getMoralAudioUrl(fable.id),
      false,
      token,
      function () {},
      function () {
        if (token === narrationToken) speakTextForLang(fable.moralEn, fable.lang || "en", false);
      }
    );
  }

  function narratePage(page, lang, slow) {
    stopNarration();
    if (!activeFable || !page || !Array.isArray(page.lines) || !page.lines.length) return;
    var token = narrationToken;
    var fableId = activeFable.id;
    var pageNum = page.pageNum || (activePageIdx + 1);
    var lines = page.lines;

    function playNext(i) {
      if (token !== narrationToken) return;
      if (i >= lines.length) {
        activeLineIdx = -1;
        updateSpeakingLineUi(-1);
        return;
      }
      activeLineIdx = i;
      updateSpeakingLineUi(i);
      var url = getLineAudioUrl(fableId, pageNum, i + 1);
      playStudioMp3(
        url,
        slow,
        token,
        function () {
          if (token !== narrationToken) return;
          pauseGapTimer = setTimeout(function () { playNext(i + 1); }, slow ? 480 : 320);
        },
        function () {
          // Graceful TTS fallback if MP3 unavailable offline
          if (token !== narrationToken) return;
          var audio = window.LINGO_AUDIO;
          if (audio && typeof audio.speakSequence === "function") {
            var prevLang = typeof audio.getTargetLang === "function" ? audio.getTargetLang() : "en";
            if (typeof audio.setTargetLang === "function" && lang && lang !== prevLang) {
              audio.setTargetLang(lang);
            }
            var rem = lines.slice(i).map(function (ln) {
              return { text: stripMarkers(ln.text), gender: "female" };
            });
            audio.speakSequence(rem, {
              slow: Boolean(slow),
              onLineStart: function (relIdx) {
                if (token !== narrationToken) return;
                activeLineIdx = i + relIdx;
                updateSpeakingLineUi(activeLineIdx);
              },
              onDone: function () {
                if (token !== narrationToken) return;
                activeLineIdx = -1;
                updateSpeakingLineUi(-1);
                if (typeof audio.setTargetLang === "function" && lang && lang !== prevLang) {
                  audio.setTargetLang(prevLang);
                }
              }
            });
          } else {
            speakTextForLang(lines[i].text, lang, slow);
            pauseGapTimer = setTimeout(function () { playNext(i + 1); }, 3800);
          }
        }
      );
    }

    playNext(0);
  }

  function updateSpeakingLineUi(idx) {
    document.querySelectorAll(".fable-line-card").forEach(function (el) {
      var i = Number(el.getAttribute("data-line-idx"));
      el.classList.toggle("is-speaking", i === idx);
    });
    var statusEl = $("fableNarrationPill");
    if (statusEl) {
      if (idx >= 0) {
        statusEl.hidden = false;
        statusEl.textContent = "กำลังเล่าประโยคที่ " + (idx + 1) + "...";
      } else {
        statusEl.hidden = true;
      }
    }
  }

  function posLabelTh(pos) {
    if (pos === "verb") return "คำกริยา";
    if (pos === "adj") return "คำคุณศัพท์";
    return "คำนาม / สำนวน";
  }

  function renderHighlightedLine(rawText, vocabList) {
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
        escapeHtml(term) + '" title="แตะเพื่อฟังเสียงและดูความหมาย">' +
        term +
        "</button>"
      );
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
            '<button type="button" class="btn btn-outline btn-xs" id="btnFableCloseSpot" aria-label="ปิด">ปิด</button>' +
          "</div>" +
        "</div>" +
        '<div class="fable-spotlight-mean">' +
          "<strong>ความหมาย:</strong> " + escapeHtml(vocabObj.meaningTh) +
          (vocabObj.phoneticTh ? ' <span class="muted">(' + escapeHtml(vocabObj.phoneticTh) + ")</span>" : "") +
        "</div>" +
        (vocabObj.tip ? '<p class="fable-spotlight-tip">' + escapeHtml(vocabObj.tip) + "</p>" : "") +
      "</div>";

    var btnSpeak = $("btnFableSpeakSpot");
    if (btnSpeak) {
      btnSpeak.addEventListener("click", function () {
        speakTextForLang(vocabObj.word, lang, false);
      });
    }
    var btnClose = $("btnFableCloseSpot");
    if (btnClose) {
      btnClose.addEventListener("click", function () {
        activeSpotlightWord = null;
        renderSpotlightCard(null, lang);
      });
    }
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
    // Show current course fables first, followed by other language fables
    var sorted = all.slice().sort(function (a, b) {
      var aMatch = a.lang === curLang ? 0 : 1;
      var bMatch = b.lang === curLang ? 0 : 1;
      return aMatch - bMatch;
    });

    var doneCount = all.filter(function (f) { return prog[f.id] && prog[f.id].completed; }).length;

    root.innerHTML =
      '<div class="fable-hub-wrap">' +
        '<div class="fable-hub-topbar">' +
          '<button class="btn btn-outline btn-sm" id="btnFableBackHome" type="button">กลับหน้าหลัก</button>' +
          '<span class="fable-hub-counter">อ่านจบแล้ว ' + doneCount + " / " + all.length + " เรื่อง</span>" +
        "</div>" +
        '<div class="fable-hub-hero">' +
          '<span class="fable-hero-kicker">นิทานภาพ AI • เสียงเล่าเรื่อง • ไฮไลต์คำศัพท์</span>' +
          "<h1>ด่านนิทานภาพพร้อมเสียงเล่าเรื่อง</h1>" +
          '<p class="muted">เรียนรู้ภาษาแบบเป็นธรรมชาติผ่านนิทานภาพประกอบทุกหน้า สามารถเปิด/ปิดสคริปต์ฝึกฟังล้วนได้ตลอดเวลา และแตะคำศัพท์ที่ไฮไลต์สีเพื่อฟังเสียงและจดจำได้ทันที</p>' +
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
            var langBadge = f.lang === "zh" ? "ภาษาจีน • พินอิน" : "ภาษาอังกฤษ";
            var totalVocab = (f.pages || []).reduce(function (sum, pg) { return sum + (pg.vocab ? pg.vocab.length : 0); }, 0);
            return (
              '<article class="fable-card" style="--fable-accent:' + escapeHtml(f.accent || "#0F766E") + '" data-fable-id="' + escapeHtml(f.id) + '">' +
                '<div class="fable-card-cover">' +
                  '<img src="' + escapeHtml(f.cover) + '" alt="' + escapeHtml(f.titleTh) + '" loading="lazy" decoding="async" />' +
                  '<span class="fable-card-lang">' + langBadge + "</span>" +
                  (isDone ? '<span class="fable-card-done">อ่านจบแล้ว ✓</span>' : "") +
                "</div>" +
                '<div class="fable-card-body">' +
                  '<span class="fable-card-level">' + escapeHtml(f.level) + " • " + (f.pages ? f.pages.length : 0) + " หน้า • " + totalVocab + " คำไฮไลต์</span>" +
                  '<h2 class="fable-card-title">' + escapeHtml(f.titleEn) + "</h2>" +
                  '<p class="fable-card-th">' + escapeHtml(f.titleTh) + "</p>" +
                  '<p class="fable-card-sub muted">' + escapeHtml(f.subtitle) + "</p>" +
                  '<button type="button" class="btn btn-primary btn-sm fable-open-btn" data-open-fable="' + escapeHtml(f.id) + '">' +
                    (isDone ? "อ่านและฟังซ้ำอีกครั้ง" : "เปิดอ่านนิทานเรื่องนี้") +
                  "</button>" +
                "</div>" +
              "</article>"
            );
          }).join("") +
        "</div>" +
      "</div>";

    var backBtn = $("btnFableBackHome");
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        stopNarration();
        if (hooks && typeof hooks.goHome === "function") hooks.goHome();
      });
    }

    root.querySelectorAll("[data-open-fable]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var fid = btn.getAttribute("data-open-fable");
        openFableById(fid);
      });
    });
  }

  function openFableById(fableId) {
    var list = getFables();
    var found = list.find(function (f) { return f.id === fableId; });
    if (!found) return;
    activeFable = found;
    activePageIdx = 0;
    quizMode = false;
    activeSpotlightWord = null;
    renderPage();
  }

  function renderPage() {
    stopNarration();
    var root = $("fablesRoot");
    if (!root || !activeFable) return;
    var pages = activeFable.pages || [];
    var page = pages[activePageIdx];
    if (!page) return;

    var totalPages = pages.length;
    var pct = Math.round(((activePageIdx + 1) / totalPages) * 100);
    var lang = activeFable.lang || "en";

    var scriptLinesHtml = "";
    if (scriptMode === "hidden") {
      scriptLinesHtml =
        '<div class="fable-script-hidden-box">' +
          '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/>' +
            '<path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>' +
          "</svg>" +
          "<strong>โหมดปิดสคริปต์ (ฝึกฟังล้วนจากภาพประกอบ)</strong>" +
          '<p class="muted">กดปุ่ม "เล่าเรื่องหน้านี้" เพื่อฟังเสียงพร้อมดูภาพ — อยากเช็กข้อความเมื่อไหร่กดเปิดสคริปต์ด้านบนได้ตลอดครับ</p>' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnFableRevealScript">เปิดดูสคริปต์ตอนนี้</button>' +
        "</div>";
    } else {
      scriptLinesHtml =
        '<div class="fable-lines-list">' +
          (page.lines || []).map(function (ln, i) {
            return (
              '<div class="fable-line-card" data-line-idx="' + i + '">' +
                '<button type="button" class="fable-line-play" data-play-line="' + i + '" title="ฟังประโยคนี้" aria-label="ฟังประโยคนี้">' +
                  '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                    '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>' +
                    '<path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>' +
                  "</svg>" +
                "</button>" +
                '<div class="fable-line-copy">' +
                  '<p class="fable-line-main">' + renderHighlightedLine(ln.text, page.vocab) + "</p>" +
                  (ln.pinyin ? '<p class="fable-line-pinyin">' + escapeHtml(ln.pinyin) + "</p>" : "") +
                  (scriptMode === "full" ? '<p class="fable-line-th">' + escapeHtml(ln.th) + "</p>" : "") +
                "</div>" +
              "</div>"
            );
          }).join("") +
        "</div>";
    }

    var vocabChipsHtml = (page.vocab || []).map(function (v) {
      var pos = v.pos || "noun";
      return (
        '<button type="button" class="fable-vocab-chip is-pos-' + pos + '" data-fable-word="' + escapeHtml(v.word) + '">' +
          '<strong>' + escapeHtml(v.word) + "</strong>" +
          "<span>" + escapeHtml(v.meaningTh) + "</span>" +
        "</button>"
      );
    }).join("");

    root.innerHTML =
      '<div class="fable-reader-wrap" style="--fable-accent:' + escapeHtml(activeFable.accent || "#0F766E") + '">' +
        '<div class="fable-reader-topbar">' +
          '<button class="btn btn-outline btn-xs" id="btnFableBackHub" type="button">กลับหน้ารวมนิทาน</button>' +
          '<div class="fable-progress-track"><div class="fable-progress-fill" style="width:' + pct + '%"></div></div>' +
          '<span class="fable-page-counter">หน้า ' + (activePageIdx + 1) + " / " + totalPages + "</span>" +
        "</div>" +

        '<div class="fable-story-header">' +
          '<h2>' + escapeHtml(activeFable.titleEn) + ' <span class="muted">(' + escapeHtml(activeFable.titleTh) + ")</span></h2>" +
          '<span class="fable-page-heading">' + escapeHtml(page.heading) + "</span>" +
        "</div>" +

        '<div class="fable-art-frame">' +
          '<img class="fable-art-img" src="' + escapeHtml(page.image) + '" alt="' + escapeHtml(page.imageAlt || page.heading) + '" width="960" height="540" loading="eager" decoding="async" />' +
          '<span class="fable-narration-pill" id="fableNarrationPill" hidden>กำลังเล่าเรื่อง...</span>' +
        "</div>" +

        '<div class="fable-controls-bar">' +
          '<div class="fable-audio-controls">' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnFableNarrate">' +
              '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>' +
              "<span>เล่าเรื่องหน้านี้</span>" +
            "</button>" +
            '<button type="button" class="btn btn-outline btn-sm" id="btnFableNarrateSlow">ฟังช้าๆ</button>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="btnFableStop">หยุด</button>' +
          "</div>" +
          '<div class="fable-script-switch" role="group" aria-label="ตั้งค่าการแสดงสคริปต์">' +
            '<button type="button" class="fable-mode-btn' + (scriptMode === "full" ? " is-active" : "") + '" data-script-mode="full">เปิดสคริปต์</button>' +
            '<button type="button" class="fable-mode-btn' + (scriptMode === "en_only" ? " is-active" : "") + '" data-script-mode="en_only">ซ่อนแปลไทย</button>' +
            '<button type="button" class="fable-mode-btn' + (scriptMode === "hidden" ? " is-active" : "") + '" data-script-mode="hidden">ปิดสคริปต์</button>' +
          "</div>" +
        "</div>" +

        '<div class="fable-script-panel">' +
          scriptLinesHtml +
        "</div>" +

        '<div class="fable-spotlight-box" id="fableSpotlightBox" hidden></div>' +

        '<div class="fable-vocab-tray">' +
          '<div class="fable-vocab-tray-head">' +
            "<strong>คำศัพท์ไฮไลต์ที่ควรจำในหน้านี้</strong>" +
            '<span class="muted">แตะคำศัพท์เพื่อฟังเสียงและดูเคล็ดลับ</span>' +
          "</div>" +
          '<div class="fable-vocab-chips">' + vocabChipsHtml + "</div>" +
        "</div>" +

        '<div class="fable-page-nav">' +
          '<button type="button" class="btn btn-outline" id="btnFablePrev"' + (activePageIdx === 0 ? " disabled" : "") + ">หน้าก่อนหน้า</button>" +
          (activePageIdx + 1 < totalPages
            ? '<button type="button" class="btn btn-primary" id="btnFableNext">หน้าถัดไป</button>'
            : '<button type="button" class="btn btn-primary" id="btnFableToQuiz">ดูข้อคิด &amp; ควิซทบทวน (+25 XP)</button>') +
        "</div>" +
      "</div>";

    $("btnFableBackHub").addEventListener("click", renderHub);
    $("btnFableNarrate").addEventListener("click", function () { narratePage(page, lang, false); });
    $("btnFableNarrateSlow").addEventListener("click", function () { narratePage(page, lang, true); });
    $("btnFableStop").addEventListener("click", stopNarration);

    root.querySelectorAll("[data-script-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        scriptMode = btn.getAttribute("data-script-mode") || "full";
        renderPage();
      });
    });

    var revealBtn = $("btnFableRevealScript");
    if (revealBtn) {
      revealBtn.addEventListener("click", function () {
        scriptMode = "full";
        renderPage();
      });
    }

    root.querySelectorAll("[data-play-line]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-play-line"));
        playSingleLine(activeFable, page, idx, false);
      });
    });

    function selectVocabTerm(term) {
      var target = (page.vocab || []).find(function (v) {
        return v.word.toLowerCase() === String(term || "").toLowerCase();
      });
      if (!target) return;
      activeSpotlightWord = target;
      renderSpotlightCard(target, lang);
      speakTextForLang(target.word, lang, false);
    }

    root.querySelectorAll("[data-fable-word]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        selectVocabTerm(btn.getAttribute("data-fable-word"));
      });
    });

    if (activeSpotlightWord) {
      renderSpotlightCard(activeSpotlightWord, lang);
    }

    var prevBtn = $("btnFablePrev");
    if (prevBtn && activePageIdx > 0) {
      prevBtn.addEventListener("click", function () {
        activePageIdx -= 1;
        activeSpotlightWord = null;
        renderPage();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    var nextBtn = $("btnFableNext");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        activePageIdx += 1;
        activeSpotlightWord = null;
        renderPage();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    var quizBtn = $("btnFableToQuiz");
    if (quizBtn) {
      quizBtn.addEventListener("click", function () {
        quizMode = true;
        quizIdx = 0;
        quizScore = 0;
        quizAnswered = false;
        renderQuiz();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function renderQuiz() {
    stopNarration();
    var root = $("fablesRoot");
    if (!root || !activeFable) return;
    var qs = activeFable.quiz || [];
    var lang = activeFable.lang || "en";

    if (quizIdx >= qs.length) {
      renderSummary();
      return;
    }

    var q = qs[quizIdx];
    root.innerHTML =
      '<div class="fable-reader-wrap" style="--fable-accent:' + escapeHtml(activeFable.accent || "#0F766E") + '">' +
        '<div class="fable-reader-topbar">' +
          '<button class="btn btn-outline btn-xs" id="btnFableQuizBack" type="button">กลับไปอ่านนิทาน</button>' +
          '<span class="fable-page-counter">ควิซข้อ ' + (quizIdx + 1) + " / " + qs.length + "</span>" +
        "</div>" +
        '<div class="fable-moral-card">' +
          '<div class="fable-moral-head">' +
            '<span class="fable-hero-kicker">ข้อคิดจากนิทาน (Moral of the Story)</span>' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnFableSpeakMoral">ฟังเสียง</button>' +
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
      renderPage();
    });
    $("btnFableSpeakMoral").addEventListener("click", function () {
      playMoralAudio(activeFable);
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
        var nextQBtn = $("btnFableNextQ");
        if (nextQBtn) nextQBtn.hidden = false;
      });
    });

    var nextQBtn = $("btnFableNextQ");
    if (nextQBtn) {
      nextQBtn.addEventListener("click", function () {
        quizIdx += 1;
        quizAnswered = false;
        renderQuiz();
      });
    }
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
      hooks.awardXp(xpAwarded, "จบด่านนิทาน: " + activeFable.titleTh);
    }

    var allVocab = [];
    (activeFable.pages || []).forEach(function (pg) {
      (pg.vocab || []).forEach(function (v) { allVocab.push(v); });
    });

    root.innerHTML =
      '<div class="fable-reader-wrap" style="--fable-accent:' + escapeHtml(activeFable.accent || "#0F766E") + '">' +
        '<div class="fable-summary-card">' +
          '<span class="fable-hero-kicker">อ่านนิทานจบแล้ว • +' + xpAwarded + " XP</span>" +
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
            '<button type="button" class="btn btn-outline" id="btnFableReplay">อ่านอีกรอบ</button>' +
            '<button type="button" class="btn btn-primary" id="btnFableDoneHub">เลือกนิทานเรื่องอื่น</button>' +
          "</div>" +
        "</div>" +
      "</div>";

    var lang = activeFable.lang || "en";
    root.querySelectorAll("[data-sum-speak]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        speakTextForLang(btn.getAttribute("data-sum-speak"), lang, false);
      });
    });
    $("btnFableReplay").addEventListener("click", function () {
      activePageIdx = 0;
      quizMode = false;
      activeSpotlightWord = null;
      renderPage();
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
