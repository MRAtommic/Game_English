(function () {
  "use strict";

  var STORAGE_KEY = "baklae_clips_best_v1";
  var containerEl = null;
  var activeClip = null;
  var activeLang = "en";
  var activeSeq = null;
  var isPlaying = false;
  var speedMode = "normal"; // "normal" | "fast" | "slow"
  var showTranscript = false;
  var answers = {};
  var rewarded = false;
  var hooks = {
    getLang: function () { return "en"; },
    speakText: function () {},
    playCorrect: function () {},
    playWrong: function () {},
    playComplete: function () {},
    onRewardXp: function () {},
    onExit: function () {}
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getClips(lang) {
    var all = (window.LINGO_DATA && window.LINGO_DATA.LISTENING_CLIPS) || { en: [], zh: [] };
    return all[lang === "zh" ? "zh" : "en"] || [];
  }

  function loadBests() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {}; } catch (e) { return {}; }
  }

  function saveBest(clipId, correct, total) {
    var map = loadBests();
    var prev = map[clipId];
    if (!prev || correct >= prev.correct) {
      map[clipId] = { correct: correct, total: total, updatedAt: Date.now() };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(map)); } catch (e) {}
    }
  }

  function stopAudio() {
    if (activeSeq && typeof activeSeq.cancel === "function") {
      activeSeq.cancel();
      activeSeq = null;
    }
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.stopSpeaking === "function") {
      window.LINGO_AUDIO.stopSpeaking();
    }
    isPlaying = false;
    updatePlayerUi(null, -1);
  }

  function updatePlayerUi(statusText, lineIdx) {
    if (!containerEl) return;
    var wave = containerEl.querySelector("#clipWaveform");
    if (wave) wave.classList.toggle("is-playing", isPlaying);
    var playBtn = containerEl.querySelector("#btnClipPlayToggle");
    if (playBtn) playBtn.textContent = isPlaying ? "หยุดเล่นคลิป" : "เล่นคลิปเสียง";
    var stEl = containerEl.querySelector("#clipPlayerStatus");
    if (stEl && statusText) stEl.textContent = statusText;
    var fill = containerEl.querySelector("#clipProgressFill");
    if (fill && activeClip) {
      var total = activeClip.lines.length;
      var pct = lineIdx < 0 ? (isPlaying ? 5 : 0) : Math.round(((lineIdx + 1) / Math.max(1, total)) * 100);
      fill.style.width = pct + "%";
    }
    containerEl.querySelectorAll(".clip-transcript-line").forEach(function (el, idx) {
      el.classList.toggle("is-active-line", isPlaying && idx === lineIdx);
    });
  }

  function playClip() {
    if (!activeClip) return;
    if (isPlaying) {
      stopAudio();
      updatePlayerUi("หยุดเล่นชั่วคราว — กดเล่นใหม่ได้ทุกเมื่อ", -1);
      return;
    }
    var audioApi = window.LINGO_AUDIO;
    var lines = activeClip.lines || [];
    if (!lines.length) return;
    isPlaying = true;
    updatePlayerUi("กำลังเริ่มเล่นคลิปเสียง...", 0);

    if (audioApi && typeof audioApi.speakSequence === "function") {
      var rateScale = speedMode === "fast" ? 1.24 : 1.0;
      var isSlow = speedMode === "slow";
      activeSeq = audioApi.speakSequence(
        lines.map(function (ln) {
          return { text: ln.text, slow: isSlow, rateScale: rateScale, gender: ln.gender, pauseMs: speedMode === "fast" ? 260 : 420 };
        }),
        {
          slow: isSlow,
          rateScale: rateScale,
          onLineStart: function (idx) {
            var ln = lines[idx];
            updatePlayerUi("กำลังเล่นท่อนที่ " + (idx + 1) + "/" + lines.length + " (" + ln.speaker + ")", idx);
          },
          onDone: function () {
            activeSeq = null;
            isPlaying = false;
            updatePlayerUi("เล่นคลิปจบแล้ว — ตอบคำถามด้านล่างหรือกดฟังซ้ำได้เลย", lines.length - 1);
          }
        }
      );
      return;
    }
    hooks.speakText(lines[0].text, { slow: speedMode === "slow", rateScale: speedMode === "fast" ? 1.24 : 1.0 });
  }

  // =========================================================================
  // VIEW 1: CLIP HUB
  // =========================================================================
  function renderHub() {
    stopAudio();
    activeClip = null;
    if (!containerEl) return;
    activeLang = hooks.getLang() === "zh" ? "zh" : "en";
    var clips = getClips(activeLang);
    var bests = loadBests();
    var isZh = activeLang === "zh";

    var doneCount = clips.filter(function (c) { return Boolean(bests[c.id]); }).length;

    var html =
      '<div class="fable-hub-topbar">' +
        '<button class="btn btn-outline btn-sm" id="btnClipsBackHome" type="button">กลับหน้าหลัก</button>' +
        '<span class="fable-hub-counter">ฟังจบ ' + doneCount + ' / ' + clips.length + ' คลิป</span>' +
      '</div>' +
      '<div class="hsk-hub-head">' +
        '<div>' +
          '<span class="clip-official-pill">' + (isZh ? 'ด่านฟังคลิปเสียงภาษาจีน' : 'ด่านฟังคลิปเสียงภาษาอังกฤษ') + '</span>' +
          '<h1>ด่านฟังคลิปเสียงตอบคำถาม</h1>' +
          '<p class="muted">' + (isZh
            ? 'ฟังคลิปบทสนทนาและประกาศจริง (ชานม รถไฟความเร็วสูง โทรจองโต๊ะ ข่าวอากาศ) แล้วตอบคำถามจับใจความ'
            : 'ฟังคลิปบทสนทนา ประกาศสนามบิน ข้อความเสียง และพอดแคสต์สั้นๆ แล้วตอบคำถามจับใจความ') + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="hsk-levels-grid">';

    clips.forEach(function (c) {
      var best = bests[c.id];
      html +=
        '<article class="hsk-level-card">' +
          '<div class="hsk-level-top">' +
            '<span class="hsk-level-badge">' + escapeHtml(c.level) + ' • ' + escapeHtml(c.category) + '</span>' +
            (best
              ? '<span class="hsk-best-pill is-pass">ผ่านแล้ว ' + best.correct + '/' + best.total + ' ข้อ</span>'
              : '<span class="hsk-best-pill">' + escapeHtml(c.durationLabel) + '</span>') +
          '</div>' +
          '<h2>' + escapeHtml(c.title) + '</h2>' +
          '<p class="muted">' + escapeHtml(c.subtitle) + '</p>' +
          '<div class="hsk-spec-list">' +
            '<span>บทพูด: <strong>' + c.lines.length + ' ท่อน</strong></span>' +
            '<span>คำถาม: <strong>' + c.questions.length + ' ข้อ</strong></span>' +
            '<span>รางวัล: <strong>+12–18 XP</strong></span>' +
          '</div>' +
          '<div class="hsk-card-actions">' +
            '<button class="btn btn-primary btn-sm" data-clip-open="' + c.id + '" type="button">เริ่มฟังคลิปนี้</button>' +
          '</div>' +
        '</article>';
    });

    html += '</div>';
    containerEl.innerHTML = html;

    var backBtn = containerEl.querySelector("#btnClipsBackHome");
    if (backBtn) backBtn.addEventListener("click", function () { hooks.onExit(); });
    containerEl.querySelectorAll("[data-clip-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openClip(btn.getAttribute("data-clip-open"));
      });
    });
  }

  // =========================================================================
  // VIEW 2: CLIP PLAYER + COMPREHENSION QUIZ
  // =========================================================================
  function openClip(clipId) {
    stopAudio();
    var clips = getClips(activeLang);
    var found = clips.find(function (c) { return c.id === clipId; }) || null;
    if (!found) { activeClip = null; return; }
    // v148: Shuffle question options with tracked answer index so answer B isn't predictable!
    activeClip = Object.assign({}, found, {
      questions: (found.questions || []).map(function (q) {
        if (!Array.isArray(q.options) || typeof q.answer !== "number") return q;
        var tagged = q.options.map(function (o, i) { return { o: o, ok: i === q.answer }; });
        for (var i = tagged.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = tagged[i]; tagged[i] = tagged[j]; tagged[j] = tmp;
        }
        return Object.assign({}, q, {
          options: tagged.map(function (t) { return t.o; }),
          answer: tagged.findIndex(function (t) { return t.ok; })
        });
      })
    });
    answers = {};
    rewarded = false;
    showTranscript = false;
    speedMode = "normal";
    renderClipStage();
  }

  function renderClipStage() {
    if (!containerEl || !activeClip) return;
    var c = activeClip;
    var totalQ = c.questions.length;
    var answeredCount = Object.keys(answers).length;
    var correctCount = 0;
    c.questions.forEach(function (q, i) {
      if (answers[i] === q.answer) correctCount += 1;
    });
    var allDone = answeredCount === totalQ;

    if (allDone && !rewarded) {
      rewarded = true;
      saveBest(c.id, correctCount, totalQ);
      var xp = correctCount === totalQ ? 18 : correctCount > 0 ? 12 : 5;
      hooks.onRewardXp(xp, "ฟังคลิปเสียง: " + c.title);
      if (correctCount >= Math.ceil(totalQ * 0.6)) hooks.playComplete();
    }

    var barsHtml = "";
    for (var b = 0; b < 14; b++) {
      barsHtml += '<span class="clip-wave-bar" style="--bar-i:' + b + '"></span>';
    }

    var transcriptHtml = c.lines.map(function (ln, idx) {
      return (
        '<div class="clip-transcript-line" data-line-idx="' + idx + '">' +
          '<button type="button" class="clip-line-speak" data-speak-line="' + idx + '" title="ฟังท่อนนี้">' + escapeHtml(ln.speaker) + '</button>' +
          '<div class="clip-line-body">' +
            '<strong>' + escapeHtml(ln.text) + '</strong>' +
            (ln.pinyin ? '<span class="clip-line-py">' + escapeHtml(ln.pinyin) + '</span>' : '') +
            '<span class="muted">' + escapeHtml(ln.th) + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    var vocabHtml = (c.vocab || []).map(function (v) {
      return (
        '<button type="button" class="clip-vocab-chip" data-clip-word="' + escapeHtml(v.word) + '">' +
          '<strong>' + escapeHtml(v.word) + '</strong>' +
          (v.pinyin ? ' <small>(' + escapeHtml(v.pinyin) + ')</small>' : '') +
          ' • ' + escapeHtml(v.th) +
        '</button>'
      );
    }).join("");

    var quizHtml = c.questions.map(function (q, qi) {
      var picked = answers[qi];
      var isAns = typeof picked === "number";
      var opts = q.options.map(function (optText, oi) {
        var cls = "hsk-opt-btn";
        if (isAns) {
          if (oi === q.answer) cls += " is-correct";
          else if (picked === oi) cls += " is-wrong";
        }
        return (
          '<button type="button" class="' + cls + '" data-cq="' + qi + '" data-co="' + oi + '"' + (isAns ? ' disabled' : '') + '>' +
            '<span class="hsk-opt-letter">' + String.fromCharCode(65 + oi) + '</span>' +
            '<span class="hsk-opt-text">' + escapeHtml(optText) + '</span>' +
          '</button>'
        );
      }).join("");
      var fb = isAns
        ? '<div class="hsk-feedback-box ' + (picked === q.answer ? 'is-ok' : 'is-bad') + '">' +
            '<strong>' + (picked === q.answer ? 'ถูกต้อง!' : 'ยังไม่ตรง — คำตอบคือข้อ ' + String.fromCharCode(65 + q.answer)) + '</strong>' +
            '<p>' + escapeHtml(q.explainTh) + '</p>' +
          '</div>'
        : '';
      return (
        '<div class="clip-q-card">' +
          '<span class="hsk-part-tag">คำถามข้อที่ ' + (qi + 1) + ' / ' + totalQ + '</span>' +
          '<h3 class="clip-q-title">' + escapeHtml(q.q) + '</h3>' +
          '<div class="hsk-opts-grid">' + opts + '</div>' +
          fb +
        '</div>'
      );
    }).join("");

    var summaryHtml = allDone
      ? '<div class="clip-summary-banner">' +
          '<div><strong>จบด่านฟังคลิปนี้แล้ว! ถูก ' + correctCount + ' / ' + totalQ + ' ข้อ</strong><p class="muted">ลองเปิดสคริปต์แล้วกดฟังซ้ำทีละท่อนเพื่อเก็บสำเนียงให้เป๊ะ</p></div>' +
          '<div class="clip-summary-actions">' +
            '<button class="btn btn-primary btn-sm" id="btnClipNextList" type="button">เลือกคลิปอื่นต่อ</button>' +
            '<button class="btn btn-outline btn-sm" id="btnClipReplayQuiz" type="button">ทำซ้ำคลิปนี้</button>' +
          '</div>' +
        '</div>'
      : '';

    var speedLabel = speedMode === "fast"
      ? "1.2x (พูดจริงเร็ว/รวบคำ)"
      : (speedMode === "slow" ? "0.8x (ช้าชัดเจน)" : "1.0x (ปกติ)");

    containerEl.innerHTML =
      '<div class="hsk-runner-head">' +
        '<button class="btn btn-outline btn-xs" id="btnClipBackHub" type="button">รวมคลิปทั้งหมด</button>' +
        '<div class="hsk-runner-meta"><strong>' + escapeHtml(c.title) + '</strong><span>' + escapeHtml(c.level) + ' • ตอบแล้ว ' + answeredCount + '/' + totalQ + ' ข้อ</span></div>' +
        '<span class="hsk-mode-pill">' + escapeHtml(c.durationLabel) + '</span>' +
      '</div>' +

      '<div class="clip-player-card">' +
        '<div class="clip-wave-wrap" id="clipWaveform">' + barsHtml + '</div>' +
        '<div class="progress-track" style="margin:8px 0;"><div class="progress-fill" id="clipProgressFill" style="width:0%"></div></div>' +
        '<div class="clip-player-status" id="clipPlayerStatus">กด "เล่นคลิปเสียง" เพื่อฟังบทสนทนาจริง แล้วตอบคำถามด้านล่าง</div>' +
        '<div class="clip-player-controls">' +
          '<button class="btn btn-primary btn-sm" id="btnClipPlayToggle" type="button">เล่นคลิปเสียง</button>' +
          '<button class="btn btn-outline btn-sm" id="btnClipSpeedToggle" type="button">ความเร็ว: ' + speedLabel + '</button>' +
          '<button class="btn btn-outline btn-sm" id="btnClipScriptToggle" type="button">' + (showTranscript ? 'ซ่อนสคริปต์' : 'ดูสคริปต์ & คำแปล') + '</button>' +
        '</div>' +
        '<div class="clip-transcript-box"' + (showTranscript ? '' : ' hidden') + '>' +
          '<p class="muted" style="margin:0 0 8px;font-size:0.84rem;">แตะชื่อผู้พูดเพื่อฟังท่อนนั้นซ้ำได้:</p>' +
          transcriptHtml +
        '</div>' +
        (vocabHtml ? '<div class="clip-vocab-row"><span class="muted">คำสำคัญในคลิป (แตะฟัง):</span>' + vocabHtml + '</div>' : '') +
      '</div>' +

      summaryHtml +
      '<div class="clip-quiz-list">' + quizHtml + '</div>';

    containerEl.querySelector("#btnClipBackHub").addEventListener("click", renderHub);
    containerEl.querySelector("#btnClipPlayToggle").addEventListener("click", playClip);
    containerEl.querySelector("#btnClipSpeedToggle").addEventListener("click", function () {
      speedMode = speedMode === "normal" ? "fast" : (speedMode === "fast" ? "slow" : "normal");
      if (isPlaying) stopAudio();
      renderClipStage();
    });
    containerEl.querySelector("#btnClipScriptToggle").addEventListener("click", function () {
      showTranscript = !showTranscript;
      renderClipStage();
    });

    containerEl.querySelectorAll("[data-speak-line]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-speak-line"), 10);
        var ln = c.lines[idx];
        if (ln) {
          stopAudio();
          hooks.speakText(ln.text, { slow: speedMode === "slow", rateScale: speedMode === "fast" ? 1.24 : 1.0 });
        }
      });
    });

    containerEl.querySelectorAll("[data-clip-word]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        stopAudio();
        hooks.speakText(btn.getAttribute("data-clip-word"), false);
      });
    });

    containerEl.querySelectorAll("[data-cq]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qi = parseInt(btn.getAttribute("data-cq"), 10);
        var oi = parseInt(btn.getAttribute("data-co"), 10);
        if (typeof answers[qi] === "number") return;
        answers[qi] = oi;
        if (oi === c.questions[qi].answer) hooks.playCorrect();
        else hooks.playWrong();
        renderClipStage();
      });
    });

    if (containerEl.querySelector("#btnClipNextList")) {
      containerEl.querySelector("#btnClipNextList").addEventListener("click", renderHub);
    }
    if (containerEl.querySelector("#btnClipReplayQuiz")) {
      containerEl.querySelector("#btnClipReplayQuiz").addEventListener("click", function () {
        openClip(c.id);
      });
    }
  }

  window.LINGO_LISTENING_CLIPS = {
    open: function (el, opts) {
      containerEl = el;
      hooks = Object.assign(hooks, opts || {});
      renderHub();
    },
    stop: stopAudio
  };
})();
