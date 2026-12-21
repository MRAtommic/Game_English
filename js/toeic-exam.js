(function () {
  "use strict";

  var STORAGE_KEY = "baklae_toeic_best_v1";
  var containerEl = null;
  var session = null;
  var timerId = null;
  var activeSeq = null;
  var hooks = {
    speakEnglish: function () {},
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

  function getToeicData() {
    return (window.LINGO_DATA && window.LINGO_DATA.TOEIC_EXAMS) || { sets: [], sceneSvgs: {} };
  }

  function loadBestScores() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function saveBestScore(setId, res) {
    var map = loadBestScores();
    var prev = map[setId];
    if (!prev || res.scaledTotal > prev.scaledTotal) {
      map[setId] = {
        scaledTotal: res.scaledTotal,
        maxTotal: res.maxTotal,
        correct: res.totalCorrect,
        totalQ: res.totalQuestions,
        band: res.bandLabel,
        updatedAt: Date.now()
      };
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
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function stopAll() {
    stopTimer();
    stopAudio();
  }

  function formatTimer(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  function scaleToeicSection(correct, total) {
    if (!total) return 0;
    // Official TOEIC section range: 5 to 495 in steps of 5
    var raw = 5 + Math.round(((correct / total) * 490) / 5) * 5;
    return Math.max(5, Math.min(495, raw));
  }

  function getToeicBand(score, maxTotal) {
    var pct = maxTotal > 0 ? score / maxTotal : 0;
    if (pct >= 0.86) return "C1 • ยอดเยี่ยม (เทียบ 850+)";
    if (pct >= 0.72) return "B2 • คล่องแคล่ว (เทียบ 700+)";
    if (pct >= 0.56) return "B1 • ใช้ทำงานได้ (เทียบ 550+)";
    return "A2 • กำลังปูพื้นฐาน (ต่ำกว่า 550)";
  }

  function computeResults(exam, answers) {
    var secMap = {};
    exam.sections.forEach(function (sec) {
      secMap[sec.id] = { id: sec.id, name: sec.name, total: 0, correct: 0, scaled: 0, maxScore: sec.maxScore };
    });
    var totalCorrect = 0;
    var answeredCount = 0;
    exam.questions.forEach(function (q, idx) {
      var ans = answers[idx];
      if (typeof ans === "number" && ans >= 0) answeredCount += 1;
      var bucket = secMap[q.section];
      if (bucket) bucket.total += 1;
      if (ans === q.answer) {
        totalCorrect += 1;
        if (bucket) bucket.correct += 1;
      }
    });
    var scaledTotal = 0;
    var maxTotal = 0;
    var breakdown = exam.sections.map(function (sec) {
      var b = secMap[sec.id];
      b.scaled = b.total > 0 ? scaleToeicSection(b.correct, b.total) : 5;
      scaledTotal += b.scaled;
      maxTotal += b.maxScore;
      return b;
    });
    return {
      scaledTotal: scaledTotal,
      maxTotal: maxTotal,
      totalCorrect: totalCorrect,
      totalQuestions: exam.questions.length,
      answeredCount: answeredCount,
      accuracy: Math.round((totalCorrect / Math.max(1, exam.questions.length)) * 100),
      bandLabel: getToeicBand(scaledTotal, maxTotal),
      breakdown: breakdown
    };
  }

  function playLines(lines, slow, statusEl) {
    stopAudio();
    if (!Array.isArray(lines) || !lines.length) return;
    var total = lines.length;
    var audioApi = window.LINGO_AUDIO;
    if (audioApi && typeof audioApi.speakSequence === "function") {
      activeSeq = audioApi.speakSequence(
        lines.map(function (ln) {
          return {
            text: ln.text || "",
            slow: Boolean(slow),
            gender: ln.gender,
            pauseMs: 420
          };
        }),
        {
          slow: Boolean(slow),
          onLineStart: function (idx, item) {
            if (statusEl) {
              var spk = lines[idx] && lines[idx].speaker ? (" (" + lines[idx].speaker + ")") : "";
              statusEl.textContent = "กำลังเล่นเสียงท่อนที่ " + (idx + 1) + "/" + total + spk + "...";
            }
          },
          onDone: function () {
            activeSeq = null;
            if (statusEl) statusEl.textContent = "เล่นเสียงจบแล้ว เลือกคำตอบได้เลย";
          }
        }
      );
      return;
    }
    if (lines[0] && lines[0].text) hooks.speakEnglish(lines[0].text, Boolean(slow));
  }

  // =========================================================================
  // VIEW 1: TOEIC HUB
  // =========================================================================
  function renderHub() {
    stopAll();
    session = null;
    if (!containerEl) return;
    var data = getToeicData();
    var sets = data.sets || [];
    var bests = loadBestScores();

    var html =
      '<div class="hsk-hub-head">' +
      '<div>' +
      '<span class="toeic-official-pill">TOEIC Listening &amp; Reading • ชุดจำลองกระชับ</span>' +
      '<h1>ศูนย์ฝึกข้อสอบ TOEIC (Part 1–7)</h1>' +
      '<p class="muted">ฝึกสอบตามโครงสร้าง ETS TOEIC จริง ครบทั้งการฟังและอ่าน ประเมินคะแนนเทียบ 10–990 พร้อมเฉลยไทยทุกข้อ</p>' +
      '</div>' +
      '<div class="bc-head-actions">' +
      '<button class="btn btn-secondary btn-sm" id="btnToeicToBootcamp" type="button">ปูพื้นฐาน TOEIC (8 ด่าน)</button>' +
      '<button class="btn btn-outline btn-sm" id="btnToeicBackHome" type="button">กลับหน้าหลัก</button>' +
      '</div>' +
      '</div>' +
      '<div class="hsk-levels-grid">';

    sets.forEach(function (st) {
      var best = bests[st.id];
      var secNames = st.sections.map(function (s) { return s.name; }).join(" • ");
      html +=
        '<article class="hsk-level-card">' +
        '<div class="hsk-level-top">' +
        '<span class="hsk-level-badge">' + escapeHtml(st.badge) + '</span>' +
        (best
          ? '<span class="hsk-best-pill is-pass">สูงสุด ' + best.scaledTotal + '/' + best.maxTotal + '</span>'
          : '<span class="hsk-best-pill">' + escapeHtml(st.targetBand) + '</span>') +
        '</div>' +
        '<h2>' + escapeHtml(st.title) + '</h2>' +
        '<p class="muted">' + escapeHtml(st.subtitle) + '</p>' +
        '<div class="hsk-spec-list">' +
        '<span>จำนวนข้อ: <strong>' + st.questions.length + ' ข้อ</strong></span>' +
        '<span>เวลาสอบ: <strong>' + st.durationMin + ' นาที</strong></span>' +
        '<span>โครงสร้าง: <strong>' + escapeHtml(secNames) + '</strong></span>' +
        '</div>' +
        '<div class="hsk-card-actions">' +
        '<button class="btn btn-primary btn-sm" data-toeic-start="' + st.id + '" data-toeic-mode="exam" type="button">สอบจับเวลา (' + st.durationMin + ' นาที)</button>' +
        '<button class="btn btn-outline btn-sm" data-toeic-start="' + st.id + '" data-toeic-mode="practice" type="button">ฝึกทีละข้อ (เฉลยทันที)</button>' +
        '</div>' +
        '</article>';
    });

    html += '</div>';
    containerEl.innerHTML = html;

    var backBtn = containerEl.querySelector("#btnToeicBackHome");
    if (backBtn) backBtn.addEventListener("click", function () { hooks.onExit(); });
    var bcBtn = containerEl.querySelector("#btnToeicToBootcamp");
    if (bcBtn) bcBtn.addEventListener("click", function () {
      if (typeof hooks.onOpenBootcamp === "function") hooks.onOpenBootcamp();
    });

    containerEl.querySelectorAll("[data-toeic-start]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        startExam(btn.getAttribute("data-toeic-start"), btn.getAttribute("data-toeic-mode") || "exam");
      });
    });
  }

  // =========================================================================
  // VIEW 2: ACTIVE TOEIC RUNNER
  // =========================================================================
  function startExam(setId, mode) {
    stopAll();
    var data = getToeicData();
    var exam = (data.sets || []).find(function (s) { return s.id === setId; });
    if (!exam) return;

    session = {
      exam: exam,
      mode: mode,
      idx: 0,
      answers: {},
      checked: {},
      optOrders: {},
      timeLeftSec: exam.durationMin * 60,
      confirmBlank: false
    };

    if (mode === "exam") {
      timerId = setInterval(function () {
        if (!session) { stopTimer(); return; }
        session.timeLeftSec -= 1;
        var el = containerEl && containerEl.querySelector("#toeicTimerText");
        if (el) {
          el.textContent = formatTimer(session.timeLeftSec);
          if (session.timeLeftSec <= 120) el.classList.add("is-urgent");
        }
        if (session.timeLeftSec <= 0) {
          finishExam(true);
        }
      }, 1000);
    }

    renderQuestion();
  }

  function renderQuestion() {
    if (!containerEl || !session) return;
    stopAudio();
    var exam = session.exam;
    var q = exam.questions[session.idx];
    if (!q) { finishExam(false); return; }

    var data = getToeicData();
    var total = exam.questions.length;
    var ans = session.answers[session.idx];
    var isChecked = Boolean(session.checked[session.idx]);
    var answeredCount = Object.keys(session.answers).filter(function (k) {
      return typeof session.answers[k] === "number" && session.answers[k] >= 0;
    }).length;
    var pct = Math.round(((session.idx + 1) / total) * 100);

    var sceneHtml = q.sceneKey && data.sceneSvgs && data.sceneSvgs[q.sceneKey]
      ? '<div class="toeic-scene-box">' + data.sceneSvgs[q.sceneKey] + '</div>'
      : '';

    var audioHtml = q.audioLines && q.audioLines.length
      ? '<div class="hsk-audio-box">' +
          '<div class="hsk-audio-controls">' +
            '<button class="btn btn-primary btn-sm" id="btnToeicPlay" type="button">ฟังเสียงข้อนี้</button>' +
            '<button class="btn btn-outline btn-sm" id="btnToeicPlaySlow" type="button">ฟังช้าลง (0.8x)</button>' +
            '<button class="btn btn-outline btn-xs" id="btnToeicStop" type="button">หยุดเสียง</button>' +
          '</div>' +
          '<div class="hsk-audio-status" id="toeicAudioStatus">กด "ฟังเสียงข้อนี้" เพื่อเริ่มฟังบทพูด (ซ่อนสคริปต์เหมือนสอบจริง)</div>' +
          (isChecked || session.mode === "practice"
            ? '<details class="toeic-script-details"><summary>ดูสคริปต์เสียง (Transcript)</summary>' +
                q.audioLines.map(function (ln) {
                  return '<p><strong>' + escapeHtml(ln.speaker) + ':</strong> ' + escapeHtml(ln.text) + '</p>';
                }).join("") +
              '</details>'
            : '') +
        '</div>'
      : '';

    var passageHtml = q.passage
      ? '<div class="toeic-passage-box">' + escapeHtml(q.passage).replace(/\n/g, "<br>") + '</div>'
      : '';

    var optOrder = (function () {
      var len = (q.options || []).length;
      if (!session.optOrders) session.optOrders = {};
      if (session.optOrders[session.idx] && session.optOrders[session.idx].length === len) {
        return session.optOrders[session.idx];
      }
      var arr = [];
      for (var i = 0; i < len; i++) arr.push(i);
      if (!q.optionTranscripts && !q.audioLines) {
        for (var j = arr.length - 1; j > 0; j--) {
          var r = Math.floor(Math.random() * (j + 1));
          var tmp = arr[j]; arr[j] = arr[r]; arr[r] = tmp;
        }
      }
      session.optOrders[session.idx] = arr;
      return arr;
    })();

    var optsHtml = optOrder.map(function (oi, dispIdx) {
      var optText = q.options[oi];
      var cls = "hsk-opt-btn";
      if (ans === oi) cls += " is-selected";
      if (isChecked) {
        if (oi === q.answer) cls += " is-correct";
        else if (ans === oi && oi !== q.answer) cls += " is-wrong";
      }
      var showTranscript = isChecked && q.optionTranscripts && q.optionTranscripts[oi];
      return (
        '<button type="button" class="' + cls + '" data-toeic-opt="' + oi + '"' + (isChecked ? ' disabled' : '') + '>' +
          '<span class="hsk-opt-letter">' + String.fromCharCode(65 + dispIdx) + '</span>' +
          '<span class="hsk-opt-text">' + escapeHtml(showTranscript ? q.optionTranscripts[oi] : optText) + '</span>' +
        '</button>'
      );
    }).join("");

    var ansDispIdx = optOrder.indexOf(q.answer);
    var feedbackHtml = isChecked
      ? '<div class="hsk-feedback-box ' + (ans === q.answer ? 'is-ok' : 'is-bad') + '">' +
          '<strong>' + (ans === q.answer ? 'ถูกต้อง!' : 'ยังไม่ตรง — คำตอบที่ถูกคือข้อ ' + String.fromCharCode(65 + (ansDispIdx >= 0 ? ansDispIdx : q.answer))) + '</strong>' +
          '<p>' + escapeHtml(q.explainTh) + '</p>' +
        '</div>'
      : '';

    var confirmBanner = session.confirmBlank
      ? '<div class="hsk-confirm-banner">' +
          '<span>คุณตอบไปแล้ว ' + answeredCount + ' / ' + total + ' ข้อ ต้องการส่งข้อสอบเลยไหม?</span>' +
          '<div class="hsk-confirm-actions">' +
            '<button class="btn btn-primary btn-xs" id="btnToeicConfirmYes" type="button">ยืนยันส่งข้อสอบ</button>' +
            '<button class="btn btn-outline btn-xs" id="btnToeicConfirmNo" type="button">ทำต่อก่อน</button>' +
          '</div>' +
        '</div>'
      : '';

    var html =
      '<div class="hsk-runner-head">' +
        '<button class="btn btn-outline btn-xs" id="btnToeicExit" type="button">ออก</button>' +
        '<div class="hsk-runner-meta">' +
          '<strong>' + escapeHtml(exam.badge) + '</strong>' +
          '<span>ข้อ ' + (session.idx + 1) + ' / ' + total + ' • ตอบแล้ว ' + answeredCount + '</span>' +
        '</div>' +
        (session.mode === "exam"
          ? '<span class="hsk-timer-pill" id="toeicTimerText">' + formatTimer(session.timeLeftSec) + '</span>'
          : '<span class="hsk-mode-pill">โหมดฝึกทีละข้อ</span>') +
      '</div>' +
      '<div class="progress-track" style="margin-bottom:14px;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      confirmBanner +
      '<div class="hsk-q-card">' +
        '<span class="hsk-part-tag">' + escapeHtml(q.partLabel) + '</span>' +
        sceneHtml +
        audioHtml +
        passageHtml +
        '<h2 class="hsk-q-prompt">' + escapeHtml(q.prompt) + '</h2>' +
        '<div class="hsk-opts-grid">' + optsHtml + '</div>' +
        feedbackHtml +
      '</div>' +
      '<div class="hsk-nav-bar">' +
        '<button class="btn btn-outline btn-sm" id="btnToeicPrev" type="button"' + (session.idx === 0 ? ' disabled' : '') + '>ข้อก่อนหน้า</button>' +
        '<div class="hsk-nav-right">' +
          (session.idx < total - 1
            ? '<button class="btn btn-primary btn-sm" id="btnToeicNext" type="button">ข้อถัดไป</button>'
            : '') +
          '<button class="btn ' + (session.idx === total - 1 ? 'btn-primary' : 'btn-secondary') + ' btn-sm" id="btnToeicSubmit" type="button">ส่งข้อสอบ</button>' +
        '</div>' +
      '</div>';

    containerEl.innerHTML = html;

    var statusEl = containerEl.querySelector("#toeicAudioStatus");
    if (containerEl.querySelector("#btnToeicPlay")) {
      containerEl.querySelector("#btnToeicPlay").addEventListener("click", function () {
        playLines(q.audioLines, false, statusEl);
      });
    }
    if (containerEl.querySelector("#btnToeicPlaySlow")) {
      containerEl.querySelector("#btnToeicPlaySlow").addEventListener("click", function () {
        playLines(q.audioLines, true, statusEl);
      });
    }
    if (containerEl.querySelector("#btnToeicStop")) {
      containerEl.querySelector("#btnToeicStop").addEventListener("click", function () {
        stopAudio();
        if (statusEl) statusEl.textContent = "หยุดเสียงแล้ว กดฟังใหม่ได้ทุกเมื่อ";
      });
    }

    containerEl.querySelectorAll("[data-toeic-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var picked = parseInt(btn.getAttribute("data-toeic-opt"), 10);
        session.answers[session.idx] = picked;
        session.confirmBlank = false;
        if (session.mode === "practice") {
          session.checked[session.idx] = true;
          if (picked === q.answer) hooks.playCorrect();
          else hooks.playWrong();
        }
        renderQuestion();
      });
    });

    if (containerEl.querySelector("#btnToeicExit")) {
      containerEl.querySelector("#btnToeicExit").addEventListener("click", function () {
        renderHub();
      });
    }
    if (containerEl.querySelector("#btnToeicPrev")) {
      containerEl.querySelector("#btnToeicPrev").addEventListener("click", function () {
        if (session.idx > 0) {
          session.idx -= 1;
          session.confirmBlank = false;
          renderQuestion();
        }
      });
    }
    if (containerEl.querySelector("#btnToeicNext")) {
      containerEl.querySelector("#btnToeicNext").addEventListener("click", function () {
        if (session.idx < total - 1) {
          session.idx += 1;
          session.confirmBlank = false;
          renderQuestion();
        }
      });
    }
    if (containerEl.querySelector("#btnToeicSubmit")) {
      containerEl.querySelector("#btnToeicSubmit").addEventListener("click", function () {
        if (answeredCount < total && !session.confirmBlank) {
          session.confirmBlank = true;
          renderQuestion();
          return;
        }
        finishExam(false);
      });
    }
    if (containerEl.querySelector("#btnToeicConfirmYes")) {
      containerEl.querySelector("#btnToeicConfirmYes").addEventListener("click", function () {
        finishExam(false);
      });
    }
    if (containerEl.querySelector("#btnToeicConfirmNo")) {
      containerEl.querySelector("#btnToeicConfirmNo").addEventListener("click", function () {
        session.confirmBlank = false;
        renderQuestion();
      });
    }
  }

  // =========================================================================
  // VIEW 3: TOEIC RESULT & FULL REVIEW
  // =========================================================================
  function finishExam(timedOut) {
    if (!session || !containerEl) return;
    stopAll();
    var exam = session.exam;
    var answers = session.answers;
    var res = computeResults(exam, answers);
    saveBestScore(exam.id, res);

    var xp = res.answeredCount === 0
      ? 0
      : (res.accuracy >= 80 ? 25 : res.accuracy >= 60 ? 18 : 10);
    if (xp > 0) hooks.onRewardXp(xp, exam.badge + " (" + res.scaledTotal + "/" + res.maxTotal + ")");
    if (res.accuracy >= 60) hooks.playComplete();

    var breakdownHtml = res.breakdown.map(function (b) {
      var pct = Math.round((b.correct / Math.max(1, b.total)) * 100);
      return (
        '<div class="hsk-sec-bar">' +
          '<div class="hsk-sec-bar-head"><strong>' + escapeHtml(b.name) + '</strong><span>' + b.correct + '/' + b.total + ' ข้อ • เทียบ ' + b.scaled + ' / ' + b.maxScore + '</span></div>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '</div>'
      );
    }).join("");

    var reviewHtml = exam.questions.map(function (q, i) {
      var userAns = answers[i];
      var ok = userAns === q.answer;
      var correctTxt = (q.optionTranscripts && q.optionTranscripts[q.answer]) || q.options[q.answer];
      var userTxt = typeof userAns === "number"
        ? ((q.optionTranscripts && q.optionTranscripts[userAns]) || q.options[userAns])
        : "ไม่ได้ตอบ";
      return (
        '<div class="hsk-review-item ' + (ok ? 'is-ok' : 'is-bad') + '">' +
          '<div class="hsk-review-head"><strong>ข้อ ' + (i + 1) + ' • ' + escapeHtml(q.partLabel) + '</strong><span>' + (ok ? 'ถูก' : 'ผิด') + '</span></div>' +
          '<p class="hsk-review-q">' + escapeHtml(q.prompt) + '</p>' +
          '<p class="muted">คำตอบของคุณ: <strong>' + escapeHtml(userTxt) + '</strong> | เฉลย: <strong>' + escapeHtml(correctTxt) + '</strong></p>' +
          '<p class="hsk-review-exp">' + escapeHtml(q.explainTh) + '</p>' +
        '</div>'
      );
    }).join("");

    containerEl.innerHTML =
      '<div class="hsk-result-card">' +
        '<span class="toeic-official-pill">' + (timedOut ? 'หมดเวลาสอบ • ส่งอัตโนมัติ' : 'สรุปคะแนนประเมิน TOEIC') + '</span>' +
        '<h2>' + escapeHtml(exam.title) + '</h2>' +
        '<div class="toeic-score-hero">' +
          '<strong class="toeic-score-big">' + res.scaledTotal + '</strong>' +
          '<span class="toeic-score-max">/ ' + res.maxTotal + '</span>' +
        '</div>' +
        '<p class="toeic-band-label">' + escapeHtml(res.bandLabel) + ' • ถูก ' + res.totalCorrect + '/' + res.totalQuestions + ' ข้อ (' + res.accuracy + '%)' + (xp > 0 ? ' • +' + xp + ' XP' : '') + '</p>' +
        '<div class="hsk-breakdown-list">' + breakdownHtml + '</div>' +
        '<div class="hsk-result-actions">' +
          '<button class="btn btn-primary btn-sm" id="btnToeicRetry" type="button">สอบชุดนี้อีกครั้ง</button>' +
          '<button class="btn btn-outline btn-sm" id="btnToeicHub" type="button">เลือกชุดสอบ TOEIC อื่น</button>' +
          '<button class="btn btn-outline btn-sm" id="btnToeicHome" type="button">กลับหน้าหลัก</button>' +
        '</div>' +
      '</div>' +
      '<div class="hsk-review-section"><h3>เฉลยละเอียดทุกข้อ</h3>' + reviewHtml + '</div>';

    var lastMode = session.mode;
    containerEl.querySelector("#btnToeicRetry").addEventListener("click", function () { startExam(exam.id, lastMode); });
    containerEl.querySelector("#btnToeicHub").addEventListener("click", renderHub);
    containerEl.querySelector("#btnToeicHome").addEventListener("click", function () { hooks.onExit(); });
    session = null;
  }

  window.LINGO_TOEIC_EXAM = {
    open: function (el, opts) {
      containerEl = el;
      hooks = Object.assign(hooks, opts || {});
      renderHub();
    },
    stop: stopAll
  };
})();
