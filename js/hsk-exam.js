(function () {
  "use strict";

  var STORAGE_PREFIX = "baklae_hsk_exams_v1::";

  var hooks = {
    getAccountKey: function () { return "guest"; },
    speakChinese: function () {},
    stopAudio: function () {},
    playCorrect: function () {},
    playWrong: function () {},
    playPop: function () {},
    playComplete: function () {},
    onRewardXp: function () {},
    confirmSubmit: null,
    onExit: function () {}
  };

  var containerEl = null;
  var session = null; // active exam state
  var timerId = null;
  var audioQueueTimers = [];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(list) {
    var arr = (list || []).slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function getExams() {
    return (window.LINGO_DATA && window.LINGO_DATA.HSK_EXAMS) || [];
  }

  function loadBestScores() {
    try {
      var raw = localStorage.getItem(STORAGE_PREFIX + hooks.getAccountKey());
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch (e) { }
    return {};
  }

  function saveBestScore(examId, score, maxScore, passed) {
    var all = loadBestScores();
    var prev = all[examId];
    if (!prev || score >= (prev.score || 0)) {
      all[examId] = {
        score: score,
        maxScore: maxScore,
        passed: Boolean(passed || (prev && prev.passed)),
        updatedAt: Date.now()
      };
    } else if (passed && prev && !prev.passed) {
      prev.passed = true;
      all[examId] = prev;
    }
    try {
      localStorage.setItem(STORAGE_PREFIX + hooks.getAccountKey(), JSON.stringify(all));
    } catch (e) { }
  }

  function clearAudioTimers() {
    audioQueueTimers.forEach(function (t) { clearTimeout(t); });
    audioQueueTimers = [];
    if (typeof hooks.stopAudio === "function") hooks.stopAudio();
  }

  function stopExamTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function stopAll() {
    stopExamTimer();
    clearAudioTimers();
  }

  function formatTimer(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var mm = String(Math.floor(s / 60)).padStart(2, "0");
    var ss = String(s % 60).padStart(2, "0");
    return mm + ":" + ss;
  }

  function playDialogueLines(lines, slow, statusEl) {
    clearAudioTimers();
    if (!Array.isArray(lines) || !lines.length) return;
    var totalLines = lines.length;
    var audioApi = window.LINGO_AUDIO;
    if (audioApi && typeof audioApi.speakSequence === "function") {
      var seqItems = lines.map(function (ln) {
        var spk = String((ln && ln.speaker) || "");
        var gender = /男|ชาย|A/i.test(spk) ? "male" : (/女|หญิง|B/i.test(spk) ? "female" : undefined);
        return {
          text: ln && ln.text ? ln.text : "",
          slow: Boolean(slow),
          gender: gender,
          pauseMs: 420
        };
      });
      audioApi.speakSequence(seqItems, {
        slow: Boolean(slow),
        onLineStart: function (idx) {
          if (statusEl) {
            var ln = lines[idx];
            var spk = ln && ln.speaker ? (" (" + ln.speaker + ")") : "";
            statusEl.textContent = "กำลังเล่นเสียงประโยคที่ " + (idx + 1) + "/" + totalLines + spk + "...";
          }
        },
        onDone: function () {
          if (statusEl) statusEl.textContent = "เล่นเสียงจบแล้ว เลือกคำตอบได้เลย";
        }
      });
      return;
    }
    var delay = 0;
    lines.forEach(function (ln, idx) {
      var text = ln && ln.text ? ln.text : "";
      if (!text) return;
      var t = setTimeout(function () {
        if (statusEl) {
          var spk = ln.speaker ? (" (" + ln.speaker + ")") : "";
          statusEl.textContent = "กำลังเล่นเสียงประโยคที่ " + (idx + 1) + "/" + totalLines + spk + "...";
        }
        hooks.speakChinese(text, Boolean(slow));
      }, delay);
      audioQueueTimers.push(t);
      var estMs = Math.max(1600, Math.min(6200, text.length * (slow ? 270 : 195) + 750));
      delay += estMs;
    });
    var doneT = setTimeout(function () {
      if (statusEl) statusEl.textContent = "เล่นเสียงจบแล้ว เลือกคำตอบได้เลย";
    }, delay);
    audioQueueTimers.push(doneT);
  }

  function isQuestionAnswered(q, ans) {
    if (!q) return false;
    if (q.type === "order") {
      return Array.isArray(ans) && ans.length === (q.answerOrder || []).length;
    }
    return typeof ans === "number" && ans >= 0;
  }

  function isQuestionCorrect(q, ans) {
    if (!q) return false;
    if (q.type === "order") {
      if (!Array.isArray(ans) || !Array.isArray(q.answerOrder)) return false;
      return ans.join("") === q.answerOrder.join("");
    }
    return ans === q.answer;
  }

  function computeExamResults(exam, answers) {
    var sectionMap = {};
    exam.sections.forEach(function (sec) {
      sectionMap[sec.id] = { id: sec.id, name: sec.name, maxScore: sec.maxScore, total: 0, correct: 0, score: 0 };
    });
    var totalCorrect = 0;
    exam.questions.forEach(function (q, idx) {
      var bucket = sectionMap[q.section];
      if (bucket) bucket.total += 1;
      if (isQuestionCorrect(q, answers[idx])) {
        totalCorrect += 1;
        if (bucket) bucket.correct += 1;
      }
    });
    var totalScore = 0;
    var breakdown = exam.sections.map(function (sec) {
      var b = sectionMap[sec.id];
      b.score = b.total > 0 ? Math.round((b.correct / b.total) * b.maxScore) : 0;
      totalScore += b.score;
      return b;
    });
    return {
      totalScore: totalScore,
      maxScore: exam.maxScore,
      passScore: exam.passScore,
      passed: totalScore >= exam.passScore,
      totalCorrect: totalCorrect,
      totalQuestions: exam.questions.length,
      breakdown: breakdown
    };
  }

  // =========================================================================
  // VIEW 1: HSK 1–3 EXAM HUB
  // =========================================================================
  function renderHub() {
    stopAll();
    session = null;
    if (!containerEl) return;
    var exams = getExams();
    var bests = loadBestScores();

    var html =
      '<div class="hsk-hub-head">' +
      '<div>' +
      '<span class="hsk-official-pill">ชุดจำลองกระชับ (Mini Mock) • มาตรฐานสากล CTI / Hanban</span>' +
      '<h1>ศูนย์สอบจำลองภาษาจีน HSK 1–3</h1>' +
      '<p class="muted">ฝึกสอบเทียบความยากจริงระดับสากล ครบทั้งการฟัง (听力) การอ่าน (阅读) และการเขียนเรียงประโยค (书写) พร้อมเฉลยละเอียดทุกข้อ</p>' +
      '</div>' +
      '<div class="bc-head-actions">' +
      '<button class="btn btn-secondary btn-sm" id="btnHskToBootcamp" type="button">ปูพื้นฐาน HSK (8 ด่าน)</button>' +
      '<button class="btn btn-outline btn-sm" id="btnHskBackHome" type="button">กลับหน้าหลัก</button>' +
      '</div>' +
      '</div>' +
      '<div class="hsk-levels-grid">';

    exams.forEach(function (ex) {
      var best = bests[ex.id];
      var secNames = ex.sections.map(function (s) { return s.name.replace(/^ส่วนที่ \d+:\s*/, ""); }).join(" • ");
      html +=
        '<article class="hsk-level-card" style="--hsk-color:' + ex.color + '">' +
        '<div class="hsk-level-top">' +
        '<span class="hsk-level-badge" style="background:' + ex.color + '">' + escapeHtml(ex.badge) + '</span>' +
        (best
          ? '<span class="hsk-best-pill ' + (best.passed ? 'is-pass' : 'is-try') + '">' +
            'สูงสุด ' + best.score + '/' + best.maxScore + (best.passed ? ' • ผ่านแล้ว' : '') + '</span>'
          : '<span class="hsk-best-pill">ยังไม่เคยสอบ</span>') +
        '</div>' +
        '<h2>' + escapeHtml(ex.title) + '</h2>' +
        '<p class="muted">' + escapeHtml(ex.subtitle) + '</p>' +
        '<div class="hsk-spec-list">' +
        '<span>จำนวนข้อ (Mini Mock): <strong>' + ex.questions.length + ' ข้อ</strong></span>' +
        '<span>เวลาสอบจริง: <strong>' + ex.durationMin + ' นาที</strong></span>' +
        '<span>เกณฑ์ผ่านสากล: <strong>' + ex.passScore + ' / ' + ex.maxScore + ' คะแนน</strong></span>' +
        '<span>โครงสร้าง: <strong>' + escapeHtml(secNames) + '</strong></span>' +
        (!ex.showPinyinInExam
          ? '<span class="hsk-hard-note">โหมดสอบจริงซ่อนพินอินตามข้อสอบ HSK 3 สากล (เปิดเฉลยพร้อมพินอินหลังส่ง)</span>'
          : '') +
        '</div>' +
        '<div class="hsk-card-actions">' +
        '<button class="btn btn-primary btn-sm" data-hsk-start="' + ex.id + '" data-hsk-mode="exam" type="button">สอบจริง (จับเวลา ' + ex.durationMin + ' นาที)</button>' +
        '<button class="btn btn-outline btn-sm" data-hsk-start="' + ex.id + '" data-hsk-mode="practice" type="button">ฝึกทีละข้อ (ดูเฉลยทันที)</button>' +
        '</div>' +
        '</article>';
    });

    html += '</div>';
    containerEl.innerHTML = html;

    var backBtn = containerEl.querySelector("#btnHskBackHome");
    if (backBtn) backBtn.addEventListener("click", function () { hooks.onExit(); });
    var bcBtn = containerEl.querySelector("#btnHskToBootcamp");
    if (bcBtn) bcBtn.addEventListener("click", function () {
      if (typeof hooks.onOpenBootcamp === "function") hooks.onOpenBootcamp();
    });

    containerEl.querySelectorAll("[data-hsk-start]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var exId = btn.getAttribute("data-hsk-start");
        var mode = btn.getAttribute("data-hsk-mode") || "exam";
        startExam(exId, mode);
      });
    });
  }

  // =========================================================================
  // VIEW 2: ACTIVE EXAM / PRACTICE RUNNER
  // =========================================================================
  function startExam(examId, mode) {
    stopAll();
    var exam = getExams().find(function (e) { return e.id === examId; });
    if (!exam) return;

    var shuffledOrders = {};
    exam.questions.forEach(function (q, idx) {
      if (q.type === "order") {
        var cand = shuffle(q.tokens);
        if (cand.join("") === q.answerOrder.join("") && cand.length > 1) {
          var t = cand[0]; cand[0] = cand[1]; cand[1] = t;
        }
        shuffledOrders[idx] = cand;
      }
    });

    session = {
      exam: exam,
      mode: mode === "practice" ? "practice" : "exam",
      index: 0,
      answers: {}, // idx -> number or string[]
      checkedPractice: {}, // idx -> true
      playCounts: {}, // idx -> number of listening plays
      shuffledOrders: shuffledOrders,
      timeLeftSec: exam.durationMin * 60,
      startedAt: Date.now(),
      reviewFilter: "all"
    };

    if (session.mode === "exam") {
      timerId = setInterval(function () {
        if (!session) { stopExamTimer(); return; }
        session.timeLeftSec -= 1;
        var tEl = containerEl && containerEl.querySelector("#hskTimerDisplay");
        if (tEl) {
          tEl.textContent = formatTimer(session.timeLeftSec);
          tEl.classList.toggle("is-warn", session.timeLeftSec <= 180 && session.timeLeftSec > 60);
          tEl.classList.toggle("is-danger", session.timeLeftSec <= 60);
        }
        if (session.timeLeftSec <= 0) {
          submitExam(true);
        }
      }, 1000);
    }

    renderExamQuestion();
  }

  function renderExamQuestion() {
    if (!containerEl || !session) return;
    clearAudioTimers();
    var exam = session.exam;
    var idx = session.index;
    var q = exam.questions[idx];
    var total = exam.questions.length;
    var isExamMode = session.mode === "exam";
    var showPinyin = exam.showPinyinInExam || (!isExamMode && session.checkedPractice[idx]);
    var answeredCount = 0;
    exam.questions.forEach(function (item, i) {
      if (isQuestionAnswered(item, session.answers[i])) answeredCount += 1;
    });

    var navHtml = exam.questions.map(function (item, i) {
      var cls = "hsk-nav-dot";
      if (i === idx) cls += " is-current";
      if (isQuestionAnswered(item, session.answers[i])) cls += " is-answered";
      if (!isExamMode && session.checkedPractice[i]) {
        cls += isQuestionCorrect(item, session.answers[i]) ? " is-right" : " is-wrong";
      }
      return '<button type="button" class="' + cls + '" data-hsk-jump="' + i + '">' + (i + 1) + '</button>';
    }).join("");

    var bodyHtml = "";
    if (q.type === "listen-tf" || q.type === "listen-mc") {
      var playsUsed = session.playCounts[idx] || 0;
      var maxPlays = isExamMode ? 2 : 99;
      var playsLeft = Math.max(0, maxPlays - playsUsed);
      bodyHtml +=
        '<div class="hsk-audio-box">' +
        '<button type="button" class="btn btn-secondary" id="btnHskPlayAudio"' + (isExamMode && playsLeft <= 0 ? ' disabled' : '') + '>' +
        (isExamMode ? ('เล่นเสียงข้อนี้ (เหลือ ' + playsLeft + '/2 รอบ)') : 'ฟังเสียงจีนกลาง') +
        '</button>' +
        (!isExamMode ? '<button type="button" class="btn btn-outline btn-sm" id="btnHskPlaySlow">ฟังช้าๆ</button>' : '') +
        '<span class="muted hsk-audio-hint">' + (isExamMode ? 'กฎสอบจริง HSK: ฟังเสียงได้สูงสุด 2 รอบต่อข้อ' : 'โหมดฝึก: กดฟังซ้ำกี่รอบก็ได้') + '</span>' +
        '</div>';

      if (q.type === "listen-tf") {
        bodyHtml +=
          '<div class="hsk-statement-card">' +
          '<span class="hsk-stmt-label">ข้อความเปรียบเทียบ:</span>' +
          '<p class="hsk-stmt-text">' + escapeHtml(q.statement) + '</p>' +
          '</div>' +
          '<div class="hsk-options-grid is-tf">' +
          ['ถูกต้องตรงตามเสียง (对)', 'ผิด / ไม่ตรงกับเสียง (错)'].map(function (lbl, oi) {
            var sel = session.answers[idx] === oi;
            var cls = "option-card hsk-opt-btn" + (sel ? " is-selected" : "");
            if (!isExamMode && session.checkedPractice[idx]) {
              if (oi === q.answer) cls += " is-correct";
              else if (sel) cls += " is-wrong";
            }
            return '<button type="button" class="' + cls + '" data-hsk-opt="' + oi + '"><span class="option-key">' + (oi === 0 ? "T" : "F") + '</span><span>' + lbl + '</span></button>';
          }).join("") +
          '</div>';
      } else {
        bodyHtml +=
          '<div class="hsk-question-prompt">' +
          '<div class="hsk-q-zh">' + escapeHtml(q.q) + '</div>' +
          (showPinyin && q.qPinyin ? '<div class="hsk-q-py">' + escapeHtml(q.qPinyin) + '</div>' : '') +
          '</div>' +
          renderMcOptionsHtml(q, idx, showPinyin, isExamMode);
      }
    } else if (q.type === "read-mc") {
      bodyHtml +=
        '<div class="hsk-question-prompt">' +
        '<div class="hsk-q-zh">' + escapeHtml(q.q).replace(/\n/g, "<br>") + '</div>' +
        (showPinyin && q.qPinyin ? '<div class="hsk-q-py">' + escapeHtml(q.qPinyin) + '</div>' : '') +
        '</div>' +
        renderMcOptionsHtml(q, idx, showPinyin, isExamMode);
    } else if (q.type === "order") {
      var placed = Array.isArray(session.answers[idx]) ? session.answers[idx] : [];
      var bank = session.shuffledOrders[idx] || q.tokens;
      var usedCounts = {};
      placed.forEach(function (tok) { usedCounts[tok] = (usedCounts[tok] || 0) + 1; });
      var tempUsed = {};

      bodyHtml +=
        '<div class="hsk-question-prompt">' +
        '<div class="hsk-order-hint">ความหมายที่ต้องการ: <strong>' + escapeHtml(q.hintTh) + '</strong></div>' +
        '</div>' +
        '<div class="hsk-order-slot" id="hskOrderSlot">' +
        (placed.length
          ? placed.map(function (tok, pi) {
            return '<button type="button" class="hsk-order-chip is-placed" data-hsk-unplace="' + pi + '">' + escapeHtml(tok) + '</button>';
          }).join("")
          : '<span class="muted">แตะกลุ่มคำจีนด้านล่างเพื่อเรียงเป็นประโยคที่ถูกต้อง...</span>') +
        '</div>' +
        '<div class="hsk-order-bank" id="hskOrderBank">' +
        bank.map(function (tok, bi) {
          tempUsed[tok] = (tempUsed[tok] || 0) + 1;
          var isUsed = tempUsed[tok] <= (usedCounts[tok] || 0);
          return '<button type="button" class="hsk-order-chip' + (isUsed ? ' is-used' : '') + '" data-hsk-place="' + bi + '"' + (isUsed ? ' disabled' : '') + '>' + escapeHtml(tok) + '</button>';
        }).join("") +
        '</div>' +
        '<div class="hsk-order-tools">' +
        '<button type="button" class="btn btn-outline btn-xs" id="btnHskClearOrder">ล้างคำที่เรียง</button>' +
        (!isExamMode && !session.checkedPractice[idx]
          ? '<button type="button" class="btn btn-primary btn-xs" id="btnHskCheckOrder"' + (placed.length < q.answerOrder.length ? ' disabled' : '') + '>ตรวจคำตอบข้อนี้</button>'
          : '') +
        '</div>';
    }

    var practiceFeedbackHtml = "";
    if (!isExamMode && session.checkedPractice[idx]) {
      var ok = isQuestionCorrect(q, session.answers[idx]);
      practiceFeedbackHtml =
        '<div class="hsk-practice-fb ' + (ok ? 'is-correct' : 'is-wrong') + '">' +
        '<strong>' + (ok ? 'ถูกต้อง!' : 'ยังไม่ถูก — ดูเฉลยด้านล่าง') + '</strong>' +
        (q.transcript ? '<div class="hsk-fb-line">สคริปต์เสียง: ' + escapeHtml(q.transcript) + '</div>' : '') +
        (q.type === "order" ? '<div class="hsk-fb-line">ประโยคที่ถูก: <strong>' + escapeHtml(q.answerOrder.join("")) + '</strong> (' + escapeHtml(q.pinyinFull || "") + ')</div>' : '') +
        '<p>' + escapeHtml(q.explainTh) + '</p>' +
        '</div>';
    }

    containerEl.innerHTML =
      '<div class="hsk-exam-topbar">' +
      '<button type="button" class="btn btn-outline btn-xs" id="btnHskQuit">ออก</button>' +
      '<div class="hsk-exam-meta">' +
      '<span class="hsk-level-badge" style="background:' + exam.color + '">' + escapeHtml(exam.badge) + '</span>' +
      '<span class="hsk-mode-tag">' + (isExamMode ? 'โหมดสอบจริง' : 'โหมดฝึกทีละข้อ') + '</span>' +
      '</div>' +
      '<div class="hsk-exam-right-meta">' +
      (isExamMode ? '<span class="hsk-timer-pill" id="hskTimerDisplay">' + formatTimer(session.timeLeftSec) + '</span>' : '') +
      '<span class="hsk-progress-pill">' + answeredCount + ' / ' + total + ' ข้อ</span>' +
      '<button type="button" class="btn btn-primary btn-xs" id="btnHskSubmit">ส่งข้อสอบ</button>' +
      '</div>' +
      '</div>' +
      '<div class="hsk-nav-strip" aria-label="เลือกหมายเลขข้อ">' + navHtml + '</div>' +
      '<div class="hsk-question-card">' +
      '<div class="hsk-part-tag">ข้อ ' + (idx + 1) + ' / ' + total + ' • ' + escapeHtml(q.partLabel) + '</div>' +
      bodyHtml +
      practiceFeedbackHtml +
      '<div class="hsk-question-footer">' +
      '<button type="button" class="btn btn-outline btn-sm" id="btnHskPrev"' + (idx === 0 ? ' disabled' : '') + '>ข้อก่อนหน้า</button>' +
      (idx < total - 1
        ? '<button type="button" class="btn btn-primary btn-sm" id="btnHskNext">ข้อถัดไป</button>'
        : '<button type="button" class="btn btn-primary btn-sm" id="btnHskSubmitBottom">ส่งข้อสอบและดูผลคะแนน</button>') +
      '</div>' +
      '</div>';

    // Bind controls
    var quitBtn = containerEl.querySelector("#btnHskQuit");
    if (quitBtn) quitBtn.addEventListener("click", renderHub);

    var submitHandler = function () { submitExam(false); };
    var subTop = containerEl.querySelector("#btnHskSubmit");
    var subBot = containerEl.querySelector("#btnHskSubmitBottom");
    if (subTop) subTop.addEventListener("click", submitHandler);
    if (subBot) subBot.addEventListener("click", submitHandler);

    var prevBtn = containerEl.querySelector("#btnHskPrev");
    if (prevBtn) prevBtn.addEventListener("click", function () { if (session.index > 0) { session.index -= 1; renderExamQuestion(); } });
    var nextBtn = containerEl.querySelector("#btnHskNext");
    if (nextBtn) nextBtn.addEventListener("click", function () { if (session.index < total - 1) { session.index += 1; renderExamQuestion(); } });

    containerEl.querySelectorAll("[data-hsk-jump]").forEach(function (dot) {
      dot.addEventListener("click", function () {
        session.index = parseInt(dot.getAttribute("data-hsk-jump"), 10) || 0;
        renderExamQuestion();
      });
    });

    var playBtn = containerEl.querySelector("#btnHskPlayAudio");
    var audioHintEl = containerEl.querySelector(".hsk-audio-hint");
    if (playBtn) {
      playBtn.addEventListener("click", function () {
        if (isExamMode) {
          var used = session.playCounts[idx] || 0;
          if (used >= 2) return;
          session.playCounts[idx] = used + 1;
          var rem = 2 - session.playCounts[idx];
          playBtn.textContent = "เล่นเสียงข้อนี้ (เหลือ " + rem + "/2 รอบ)";
          if (rem <= 0) playBtn.disabled = true;
        }
        playDialogueLines(q.audioLines, false, audioHintEl);
      });
    }
    var slowBtn = containerEl.querySelector("#btnHskPlaySlow");
    if (slowBtn) {
      slowBtn.addEventListener("click", function () {
        playDialogueLines(q.audioLines, true, audioHintEl);
      });
    }

    containerEl.querySelectorAll("[data-hsk-opt]").forEach(function (optBtn) {
      optBtn.addEventListener("click", function () {
        if (!isExamMode && session.checkedPractice[idx]) return;
        var chosen = parseInt(optBtn.getAttribute("data-hsk-opt"), 10);
        session.answers[idx] = chosen;
        if (!isExamMode) {
          session.checkedPractice[idx] = true;
          var ok = isQuestionCorrect(q, chosen);
          if (ok) hooks.playCorrect(); else hooks.playWrong();
        } else {
          hooks.playPop();
        }
        renderExamQuestion();
      });
    });

    containerEl.querySelectorAll("[data-hsk-place]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        if (!isExamMode && session.checkedPractice[idx]) return;
        var bi = parseInt(chip.getAttribute("data-hsk-place"), 10);
        var bank = session.shuffledOrders[idx] || q.tokens;
        var cur = Array.isArray(session.answers[idx]) ? session.answers[idx].slice() : [];
        if (bank[bi] !== undefined) {
          cur.push(bank[bi]);
          session.answers[idx] = cur;
          hooks.playPop();
          renderExamQuestion();
        }
      });
    });

    containerEl.querySelectorAll("[data-hsk-unplace]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        if (!isExamMode && session.checkedPractice[idx]) return;
        var pi = parseInt(chip.getAttribute("data-hsk-unplace"), 10);
        var cur = Array.isArray(session.answers[idx]) ? session.answers[idx].slice() : [];
        cur.splice(pi, 1);
        session.answers[idx] = cur;
        hooks.playPop();
        renderExamQuestion();
      });
    });

    var clearOrderBtn = containerEl.querySelector("#btnHskClearOrder");
    if (clearOrderBtn) {
      clearOrderBtn.addEventListener("click", function () {
        if (!isExamMode && session.checkedPractice[idx]) return;
        session.answers[idx] = [];
        renderExamQuestion();
      });
    }

    var checkOrderBtn = containerEl.querySelector("#btnHskCheckOrder");
    if (checkOrderBtn) {
      checkOrderBtn.addEventListener("click", function () {
        session.checkedPractice[idx] = true;
        if (isQuestionCorrect(q, session.answers[idx])) hooks.playCorrect();
        else hooks.playWrong();
        renderExamQuestion();
      });
    }
  }

  function renderMcOptionsHtml(q, idx, showPinyin, isExamMode) {
    var letters = ["A", "B", "C", "D"];
    return '<div class="hsk-options-grid">' +
      (q.options || []).map(function (opt, oi) {
        var sel = session.answers[idx] === oi;
        var cls = "option-card hsk-opt-btn" + (sel ? " is-selected" : "");
        if (!isExamMode && session.checkedPractice[idx]) {
          if (oi === q.answer) cls += " is-correct";
          else if (sel) cls += " is-wrong";
        }
        return '<button type="button" class="' + cls + '" data-hsk-opt="' + oi + '">' +
          '<span class="option-key">' + (letters[oi] || (oi + 1)) + '</span>' +
          '<span class="hsk-opt-copy"><strong>' + escapeHtml(opt.text) + '</strong>' +
          (showPinyin && opt.pinyin ? '<small class="hsk-opt-py">' + escapeHtml(opt.pinyin) + '</small>' : '') +
          '</span></button>';
      }).join("") +
      '</div>';
  }

  // =========================================================================
  // VIEW 3: OFFICIAL-STYLE SCORE REPORT & FULL EXPLANATION REVIEW
  // =========================================================================
  function submitExam(isTimeout, skipConfirm) {
    if (!session) return;
    var exam = session.exam;
    var answeredCount = 0;
    exam.questions.forEach(function (q, i) {
      if (isQuestionAnswered(q, session.answers[i])) answeredCount += 1;
    });
    var unanswered = exam.questions.length - answeredCount;
    if (!isTimeout && !skipConfirm && unanswered > 0 && typeof hooks.confirmSubmit === "function") {
      hooks.confirmSubmit(unanswered, function () { submitExam(false, true); });
      return;
    }

    stopAll();
    var results = computeExamResults(exam, session.answers);
    if (answeredCount > 0) {
      saveBestScore(exam.id, results.totalScore, results.maxScore, results.passed);
    }

    var minAnsweredForXp = Math.ceil(exam.questions.length * 0.5);
    var scoreRatio = results.maxScore > 0 ? (results.totalScore / results.maxScore) : 0;
    var xpAwarded = results.passed
      ? exam.xpReward
      : (answeredCount >= minAnsweredForXp && scoreRatio >= 0.3 ? 5 : 0);
    if (xpAwarded > 0 && typeof hooks.onRewardXp === "function") {
      hooks.onRewardXp(xpAwarded, exam, results);
    }
    if (results.passed) hooks.playComplete();

    session.results = results;
    session.isTimeout = Boolean(isTimeout);
    session.xpAwarded = xpAwarded;
    session.answeredCount = answeredCount;
    renderReport();
  }

  function renderReport() {
    if (!containerEl || !session || !session.results) return;
    var exam = session.exam;
    var res = session.results;
    var filter = session.reviewFilter || "all";

    var breakdownHtml = res.breakdown.map(function (b) {
      var pct = b.maxScore > 0 ? Math.round((b.score / b.maxScore) * 100) : 0;
      return '<div class="hsk-sec-score-row">' +
        '<div class="hsk-sec-score-head"><span>' + escapeHtml(b.name) + '</span><strong>' + b.score + ' / ' + b.maxScore + ' (' + b.correct + '/' + b.total + ' ข้อ)</strong></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;background:' + exam.color + '"></div></div>' +
        '</div>';
    }).join("");

    var reviewItemsHtml = exam.questions.map(function (q, i) {
      var userAns = session.answers[i];
      var ok = isQuestionCorrect(q, userAns);
      if (filter === "wrong" && ok) return "";

      var userLabel = "ไม่ได้ตอบ";
      var correctLabel = "";
      if (q.type === "listen-tf") {
        userLabel = userAns === 0 ? "ถูก (对)" : userAns === 1 ? "ผิด (错)" : "ไม่ได้ตอบ";
        correctLabel = q.answer === 0 ? "ถูก (对)" : "ผิด (错)";
      } else if (q.type === "order") {
        userLabel = Array.isArray(userAns) && userAns.length ? userAns.join("") : "ไม่ได้ตอบ";
        correctLabel = q.answerOrder.join("") + (q.pinyinFull ? " (" + q.pinyinFull + ")" : "");
      } else {
        if (typeof userAns === "number" && q.options[userAns]) {
          userLabel = q.options[userAns].text + (q.options[userAns].pinyin ? " (" + q.options[userAns].pinyin + ")" : "");
        }
        var cOpt = q.options[q.answer];
        correctLabel = cOpt ? (cOpt.text + (cOpt.pinyin ? " (" + cOpt.pinyin + ")" : "")) : "";
      }

      return '<div class="hsk-review-item ' + (ok ? 'is-ok' : 'is-bad') + '">' +
        '<div class="hsk-review-head">' +
        '<strong>ข้อ ' + (i + 1) + ' • ' + (ok ? 'ตอบถูก' : 'ตอบผิด') + '</strong>' +
        (q.audioLines ? '<button type="button" class="btn btn-outline btn-xs" data-hsk-replay="' + i + '">ฟังเสียงข้อนี้</button>' : '') +
        '</div>' +
        (q.q ? '<div class="hsk-review-q">' + escapeHtml(q.q).replace(/\n/g, "<br>") + (q.qPinyin ? '<div class="hsk-q-py">' + escapeHtml(q.qPinyin) + '</div>' : '') + '</div>' : '') +
        (q.statement ? '<div class="hsk-review-q">ข้อความเทียบ: ' + escapeHtml(q.statement) + '</div>' : '') +
        (q.transcript ? '<div class="hsk-review-transcript">สคริปต์เสียง: ' + escapeHtml(q.transcript) + '</div>' : '') +
        '<div class="hsk-review-ans">คำตอบของคุณ: <strong>' + escapeHtml(userLabel) + '</strong>' + (!ok ? ' &rarr; เฉลย: <strong class="is-ans-green">' + escapeHtml(correctLabel) + '</strong>' : '') + '</div>' +
        '<p class="hsk-review-exp">' + escapeHtml(q.explainTh) + '</p>' +
        '</div>';
    }).join("");

    containerEl.innerHTML =
      '<div class="hsk-report-card">' +
      '<span class="hsk-result-pill ' + (res.passed ? 'is-pass' : 'is-fail') + '">' +
      (res.passed ? 'สอบผ่านเกณฑ์มาตรฐานสากล (合格)' : 'ยังไม่ผ่านเกณฑ์ (不合格 • ต้องได้ ≥ ' + res.passScore + ')') +
      '</span>' +
      '<h2>' + escapeHtml(exam.title) + '</h2>' +
      (session.isTimeout ? '<p class="muted">หมดเวลาสอบแล้ว ระบบส่งคำตอบให้อัตโนมัติ</p>' : '') +
      '<div class="hsk-big-score">' +
      '<strong>' + res.totalScore + '</strong><span>/ ' + res.maxScore + ' คะแนน</span>' +
      '</div>' +
      '<p class="muted">ตอบถูกทั้งหมด ' + res.totalCorrect + ' จาก ' + res.totalQuestions + ' ข้อ • รับโบนัส +' + session.xpAwarded + ' XP</p>' +
      '<div class="hsk-breakdown-list">' + breakdownHtml + '</div>' +
      '<div class="hsk-report-actions">' +
      '<button type="button" class="btn btn-primary btn-sm" id="btnHskRetry">สอบชุดนี้อีกครั้ง</button>' +
      '<button type="button" class="btn btn-outline btn-sm" id="btnHskBackToHub">เลือกระดับ HSK อื่น</button>' +
      '</div>' +
      '</div>' +
      '<div class="hsk-review-section">' +
      '<div class="hsk-review-toolbar">' +
      '<h3>เฉลยละเอียดครบทุกข้อ (พร้อมพินอิน & คำอธิบายไทย)</h3>' +
      '<div class="hsk-review-filters">' +
      '<button type="button" class="btn btn-xs ' + (filter === "all" ? 'btn-primary' : 'btn-outline') + '" data-hsk-filter="all">ทุกข้อ (' + res.totalQuestions + ')</button>' +
      '<button type="button" class="btn btn-xs ' + (filter === "wrong" ? 'btn-primary' : 'btn-outline') + '" data-hsk-filter="wrong">เฉพาะข้อที่ผิด (' + (res.totalQuestions - res.totalCorrect) + ')</button>' +
      '</div>' +
      '</div>' +
      '<div class="hsk-review-list">' + (reviewItemsHtml || '<p class="muted">ยอดเยี่ยมมาก! ไม่มีข้อที่ตอบผิดเลยครับ</p>') + '</div>' +
      '</div>';

    var retryBtn = containerEl.querySelector("#btnHskRetry");
    if (retryBtn) retryBtn.addEventListener("click", function () { startExam(exam.id, session.mode); });
    var hubBtn = containerEl.querySelector("#btnHskBackToHub");
    if (hubBtn) hubBtn.addEventListener("click", renderHub);

    containerEl.querySelectorAll("[data-hsk-filter]").forEach(function (fBtn) {
      fBtn.addEventListener("click", function () {
        session.reviewFilter = fBtn.getAttribute("data-hsk-filter") || "all";
        renderReport();
      });
    });

    containerEl.querySelectorAll("[data-hsk-replay]").forEach(function (rBtn) {
      rBtn.addEventListener("click", function () {
        var qi = parseInt(rBtn.getAttribute("data-hsk-replay"), 10);
        var qObj = exam.questions[qi];
        if (qObj && qObj.audioLines) playDialogueLines(qObj.audioLines, false);
      });
    });
  }

  function open(targetContainer, customHooks) {
    containerEl = targetContainer;
    if (customHooks && typeof customHooks === "object") {
      Object.assign(hooks, customHooks);
    }
    renderHub();
  }

  window.LINGO_HSK_EXAM = {
    open: open,
    stop: stopAll,
    getBestScores: function (accKeyFn) {
      if (typeof accKeyFn === "function") hooks.getAccountKey = accKeyFn;
      return loadBestScores();
    }
  };
})();
