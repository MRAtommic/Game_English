(function () {
  "use strict";

  var STORAGE_KEY = "baklae_hsk_bootcamp_v1";
  var containerEl = null;
  var activeStage = null;
  var activePhase = 0; // 0: briefing, 1: vocab, 2: hacks, 3: drills
  var drillState = null;
  var activeSeq = null;
  var hooks = {
    speakChinese: function () {},
    playCorrect: function () {},
    playWrong: function () {},
    playPop: function () {},
    playComplete: function () {},
    onRewardXp: function () {},
    onOpenHskExam: function () {},
    onExit: function () {}
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPinyin(py) {
    if (window.LINGO_COURSE_UI && typeof window.LINGO_COURSE_UI.formatPinyinHtml === "function") {
      return window.LINGO_COURSE_UI.formatPinyinHtml(py);
    }
    return escapeHtml(py || "");
  }

  function getBootcampData() {
    return (window.LINGO_DATA && window.LINGO_DATA.HSK_BOOTCAMP) || { stages: [], overviewTable: [] };
  }

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function saveStageProgress(stageId, correct, total, stars) {
    var prog = loadProgress();
    var prev = prog[stageId];
    var isFirstClear = !prev || !prev.completed;
    prog[stageId] = {
      completed: true,
      bestCorrect: prev ? Math.max(prev.bestCorrect || 0, correct) : correct,
      total: total,
      stars: prev ? Math.max(prev.stars || 0, stars) : stars,
      updatedAt: Date.now()
    };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prog)); } catch (e) {}
    return isFirstClear;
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

  function renderStarsSvg(earned, max) {
    var html = '<span class="bc-stars" aria-label="' + earned + ' จาก ' + max + ' ดาว">';
    for (var i = 0; i < max; i++) {
      var on = i < earned;
      html +=
        '<svg class="bc-star' + (on ? ' is-on' : '') + '" viewBox="0 0 24 24" width="16" height="16" fill="' + (on ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
        '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>' +
        '</svg>';
    }
    html += '</span>';
    return html;
  }

  function playDialogue(lines, slow, statusEl) {
    stopAudio();
    if (!Array.isArray(lines) || !lines.length) return;
    var total = lines.length;
    var audioApi = window.LINGO_AUDIO;
    if (audioApi && typeof audioApi.speakSequence === "function") {
      activeSeq = audioApi.speakSequence(
        lines.map(function (ln) {
          return { text: ln.text || "", slow: Boolean(slow), gender: ln.gender, pauseMs: 420 };
        }),
        {
          slow: Boolean(slow),
          onLineStart: function (idx) {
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
    if (lines[0] && lines[0].text) hooks.speakChinese(lines[0].text, Boolean(slow));
  }

  // =========================================================================
  // VIEW 1: 8-STAGE ROADMAP HUB
  // =========================================================================
  function renderHub() {
    stopAudio();
    activeStage = null;
    drillState = null;
    if (!containerEl) return;

    var bc = getBootcampData();
    var stages = bc.stages || [];
    var prog = loadProgress();
    var doneCount = 0;
    var totalStars = 0;
    var nextStageId = null;

    stages.forEach(function (st) {
      var p = prog[st.id];
      if (p && p.completed) {
        doneCount += 1;
        totalStars += Number(p.stars || 0);
      } else if (!nextStageId) {
        nextStageId = st.id;
      }
    });

    var pct = Math.round((doneCount / Math.max(1, stages.length)) * 100);
    var maxStars = stages.length * 3;

    var cardsHtml = stages.map(function (st) {
      var p = prog[st.id];
      var isDone = Boolean(p && p.completed);
      var isNext = st.id === nextStageId;
      var stars = isDone ? Number(p.stars || 0) : 0;

      return (
        '<article class="bc-stage-card' + (isDone ? ' is-done' : '') + (isNext ? ' is-next-up' : '') + '" style="--bc-color:' + st.color + '">' +
          '<div class="bc-stage-rail">' +
            '<span class="bc-stage-num">' + st.order + '</span>' +
          '</div>' +
          '<div class="bc-stage-body">' +
            '<div class="bc-stage-top">' +
              '<span class="bc-stage-badge" style="background:' + st.color + '">' + escapeHtml(st.badge) + '</span>' +
              '<span class="bc-stage-level">' + escapeHtml(st.levelTag) + ' • ' + escapeHtml(st.estMin) + '</span>' +
              (isDone ? renderStarsSvg(stars, 3) : (isNext ? '<span class="bc-next-pill">ด่านถัดไป</span>' : '')) +
            '</div>' +
            '<h3>' + escapeHtml(st.title) + '</h3>' +
            '<p class="muted">' + escapeHtml(st.subtitle) + '</p>' +
            '<div class="bc-stage-meta">' +
              '<span>ศัพท์ออกสอบ ' + (st.vocab ? st.vocab.length : 0) + ' คำ</span>' +
              '<span>สูตรเอาตัวรอด ' + (st.hacks ? st.hacks.length : 0) + ' ข้อ</span>' +
              '<span>แบบฝึกภาคสนาม ' + (st.drills ? st.drills.length : 0) + ' ข้อ</span>' +
              '<span>+' + st.xpReward + ' XP</span>' +
            '</div>' +
            '<div class="bc-stage-actions">' +
              '<button type="button" class="btn ' + (isNext || !isDone ? 'btn-primary' : 'btn-outline') + ' btn-sm" data-bc-open="' + st.id + '">' +
                (isDone ? 'ทบทวนด่านนี้ (' + p.bestCorrect + '/' + p.total + ')' : 'เริ่มเรียนด่านที่ ' + st.order) +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var gradBanner = doneCount >= stages.length
      ? '<div class="bc-grad-banner">' +
          '<div><strong>ยินดีด้วย! คุณผ่านคอร์สปูพื้นฐาน HSK ครบทั้ง 8 ด่านแล้ว</strong><p class="muted">พร้อมเต็มร้อยสำหรับข้อสอบจำลอง HSK 1–3 จับเวลาจริง</p></div>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btnBcGoExamGrad">เข้าศูนย์สอบจำลอง HSK 1–3</button>' +
        '</div>'
      : '';

    containerEl.innerHTML =
      '<div class="hsk-hub-head">' +
        '<div>' +
          '<span class="bc-official-pill">HSK Foundation Bootcamp • มาตรฐานสากล CTI / Hanban</span>' +
          '<h1>' + escapeHtml(bc.title) + '</h1>' +
          '<p class="muted">' + escapeHtml(bc.subtitle) + '</p>' +
        '</div>' +
        '<div class="bc-head-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btnBcToExam">ไปห้องสอบจำลอง HSK</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btnBcBackHome">กลับหน้าหลัก</button>' +
        '</div>' +
      '</div>' +

      '<div class="bc-progress-card">' +
        '<div class="bc-progress-head">' +
          '<strong>ความคืบหน้าเส้นทางปูพื้นฐาน: ' + doneCount + ' / ' + stages.length + ' ด่าน (' + pct + '%)</strong>' +
          '<span class="bc-stars-total">' + renderStarsSvg(totalStars > 0 ? 1 : 0, 1) + ' ' + totalStars + ' / ' + maxStars + ' ดาว</span>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '</div>' +

      gradBanner +
      '<div class="bc-roadmap-list">' + cardsHtml + '</div>';

    var backBtn = containerEl.querySelector("#btnBcBackHome");
    if (backBtn) backBtn.addEventListener("click", function () { hooks.onExit(); });
    var examBtn = containerEl.querySelector("#btnBcToExam");
    if (examBtn) examBtn.addEventListener("click", function () { hooks.onOpenHskExam(); });
    var gradBtn = containerEl.querySelector("#btnBcGoExamGrad");
    if (gradBtn) gradBtn.addEventListener("click", function () { hooks.onOpenHskExam(); });

    containerEl.querySelectorAll("[data-bc-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openStage(btn.getAttribute("data-bc-open"));
      });
    });
  }

  // =========================================================================
  // VIEW 2: STAGE 4-PHASE LEARNING + DRILL RUNNER
  // =========================================================================
  function openStage(stageId) {
    stopAudio();
    var stages = getBootcampData().stages || [];
    activeStage = stages.find(function (s) { return s.id === stageId; }) || null;
    if (!activeStage) return;
    activePhase = 0;
    resetDrillState();
    renderStage();
  }

  function resetDrillState() {
    if (!activeStage) return;
    var orderPicked = {};
    (activeStage.drills || []).forEach(function (d, i) {
      if (d.type === "order") orderPicked[i] = [];
    });
    drillState = {
      idx: 0,
      answers: {},
      checked: {},
      orders: {},
      orderPicked: orderPicked,
      finished: false,
      xpAwarded: 0
    };
  }

  function getBcOptionOrder(qi, d) {
    var len = (d.options || []).length;
    if (!drillState.orders) drillState.orders = {};
    if (drillState.orders[qi] && drillState.orders[qi].length === len) {
      return drillState.orders[qi];
    }
    var arr = [];
    for (var i = 0; i < len; i++) arr.push(i);
    if (d.type !== "listen") {
      for (var j = arr.length - 1; j > 0; j--) {
        var r = Math.floor(Math.random() * (j + 1));
        var tmp = arr[j]; arr[j] = arr[r]; arr[r] = tmp;
      }
    }
    drillState.orders[qi] = arr;
    return arr;
  }

  function renderOverviewTableHtml() {
    var rows = getBootcampData().overviewTable || [];
    if (!rows.length) return "";
    return (
      '<div class="bc-table-wrap">' +
        '<table class="bc-spec-table">' +
          '<thead><tr><th>ระดับ</th><th>คำศัพท์</th><th>โครงสร้างข้อสอบ</th><th>เวลา</th><th>เกณฑ์ผ่าน</th><th>พินอิน</th></tr></thead>' +
          '<tbody>' +
            rows.map(function (r) {
              return '<tr>' +
                '<td><strong>' + escapeHtml(r.level) + '</strong></td>' +
                '<td>' + escapeHtml(r.words) + '</td>' +
                '<td>' + escapeHtml(r.questions) + '</td>' +
                '<td>' + escapeHtml(r.time) + '</td>' +
                '<td><strong>' + escapeHtml(r.pass) + '</strong></td>' +
                '<td><span class="bc-pinyin-tag' + (r.level === "HSK 3" ? ' is-hard' : '') + '">' + escapeHtml(r.pinyin) + '</span></td>' +
              '</tr>';
            }).join("") +
          '</tbody>' +
        '</table>' +
      '</div>'
    );
  }

  function renderStage() {
    stopAudio();
    if (!containerEl || !activeStage) return;
    var st = activeStage;
    var phases = [
      { idx: 0, label: "1. โครงสร้าง & แนวข้อสอบ" },
      { idx: 1, label: "2. ศัพท์ออกสอบ (" + (st.vocab ? st.vocab.length : 0) + ")" },
      { idx: 2, label: "3. สูตรเอาตัวรอด" },
      { idx: 3, label: "4. ฝึกทำข้อสอบ (" + (st.drills ? st.drills.length : 0) + " ข้อ)" }
    ];

    var stepperHtml = phases.map(function (ph) {
      return (
        '<button type="button" class="bc-step-tab' + (activePhase === ph.idx ? ' is-active' : '') + (activePhase > ph.idx ? ' is-visited' : '') + '" data-bc-phase="' + ph.idx + '">' +
          escapeHtml(ph.label) +
        '</button>'
      );
    }).join("");

    var bodyHtml = "";
    if (activePhase === 0) {
      bodyHtml = renderPhaseBriefing(st);
    } else if (activePhase === 1) {
      bodyHtml = renderPhaseVocab(st);
    } else if (activePhase === 2) {
      bodyHtml = renderPhaseHacks(st);
    } else {
      bodyHtml = renderPhaseDrills(st);
    }

    containerEl.innerHTML =
      '<div class="hsk-runner-head">' +
        '<button type="button" class="btn btn-outline btn-xs" id="btnBcBackHub">แผนที่ 8 ด่าน</button>' +
        '<div class="hsk-runner-meta">' +
          '<strong>' + escapeHtml(st.badge) + ': ' + escapeHtml(st.title) + '</strong>' +
          '<span>' + escapeHtml(st.levelTag) + ' • ' + escapeHtml(st.estMin) + '</span>' +
        '</div>' +
        '<span class="hsk-mode-pill">+' + st.xpReward + ' XP</span>' +
      '</div>' +
      '<div class="bc-stepper" role="tablist">' + stepperHtml + '</div>' +
      '<div class="bc-phase-panel">' + bodyHtml + '</div>';

    containerEl.querySelector("#btnBcBackHub").addEventListener("click", renderHub);
    containerEl.querySelectorAll("[data-bc-phase]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activePhase = parseInt(btn.getAttribute("data-bc-phase"), 10) || 0;
        renderStage();
      });
    });

    bindPhaseEvents(st);
  }

  function renderPhaseBriefing(st) {
    var cards = (st.briefings || []).map(function (b) {
      return (
        '<div class="bc-info-card">' +
          '<h3>' + escapeHtml(b.heading) + '</h3>' +
          '<ul class="bc-bullet-list">' +
            b.points.map(function (pt) { return '<li>' + escapeHtml(pt) + '</li>'; }).join("") +
          '</ul>' +
        '</div>'
      );
    }).join("");

    return (
      (st.showOverviewTable ? renderOverviewTableHtml() : '') +
      cards +
      '<div class="bc-phase-footer">' +
        '<button type="button" class="btn btn-primary" id="btnBcNextPhase">ไปขั้นที่ 2: ฝึกคลังศัพท์ออกสอบ</button>' +
      '</div>'
    );
  }

  function renderPhaseVocab(st) {
    var cards = (st.vocab || []).map(function (v, idx) {
      return (
        '<div class="bc-vocab-card">' +
          '<div class="bc-vocab-head">' +
            '<div class="bc-vocab-main">' +
              '<strong class="bc-vocab-hanzi">' + escapeHtml(v.word) + '</strong>' +
              '<span class="bc-vocab-py">' + formatPinyin(v.pinyin) + '</span>' +
              '<span class="bc-vocab-phon">คำอ่าน: ' + escapeHtml(v.phoneticTh) + '</span>' +
            '</div>' +
            '<button type="button" class="btn btn-secondary btn-xs" data-bc-speak-word="' + idx + '">ฟังคำ</button>' +
          '</div>' +
          '<div class="bc-vocab-mean">' + escapeHtml(v.meaningTh) + '</div>' +
          '<div class="bc-vocab-ex">' +
            '<div><strong>' + escapeHtml(v.example) + '</strong>' +
            '<span class="bc-vocab-ex-py">' + formatPinyin(v.examplePinyin) + '</span>' +
            '<span class="muted">' + escapeHtml(v.exampleTh) + '</span></div>' +
            '<button type="button" class="btn btn-outline btn-xs" data-bc-speak-ex="' + idx + '">ฟังประโยค</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    return (
      '<div class="bc-vocab-toolbar">' +
        '<p class="muted" style="margin:0;">แตะปุ่มฟังคำและประโยคตัวอย่างเพื่อจำเสียงจริงที่ออกสอบบ่อย</p>' +
        '<button type="button" class="btn btn-outline btn-xs" id="btnBcPlayAllVocab">ฟังศัพท์ทั้ง ' + (st.vocab ? st.vocab.length : 0) + ' คำต่อเนื่อง</button>' +
      '</div>' +
      '<div class="bc-vocab-grid">' + cards + '</div>' +
      '<div class="bc-phase-footer">' +
        '<button type="button" class="btn btn-outline btn-sm" id="btnBcPrevPhase">ย้อนกลับ</button>' +
        '<button type="button" class="btn btn-primary" id="btnBcNextPhase">ไปขั้นที่ 3: สูตรเอาตัวรอดห้องสอบ</button>' +
      '</div>'
    );
  }

  function renderPhaseHacks(st) {
    var cards = (st.hacks || []).map(function (h, i) {
      return (
        '<div class="bc-hack-card">' +
          '<div class="bc-hack-icon" aria-hidden="true">' + (i + 1) + '</div>' +
          '<div>' +
            '<h3>' + escapeHtml(h.title) + '</h3>' +
            '<p>' + escapeHtml(h.detail) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    return (
      '<div class="bc-hacks-list">' + cards + '</div>' +
      '<div class="bc-phase-footer">' +
        '<button type="button" class="btn btn-outline btn-sm" id="btnBcPrevPhase">ย้อนกลับ</button>' +
        '<button type="button" class="btn btn-primary" id="btnBcNextPhase">เริ่มด่านฝึกภาคสนาม (' + (st.drills ? st.drills.length : 0) + ' ข้อ)</button>' +
      '</div>'
    );
  }

  function isDrillCorrect(d, idx) {
    if (!d || !drillState) return false;
    if (d.type === "order") {
      var picked = drillState.orderPicked[idx] || [];
      return picked.join("") === (d.answerOrder || []).join("");
    }
    return drillState.answers[idx] === d.answer;
  }

  function renderPhaseDrills(st) {
    var drills = st.drills || [];
    if (!drillState) resetDrillState();

    if (drillState.finished) {
      var correctCount = 0;
      drills.forEach(function (d, i) {
        if (isDrillCorrect(d, i)) correctCount += 1;
      });
      var acc = Math.round((correctCount / Math.max(1, drills.length)) * 100);
      var stars = acc >= 95 ? 3 : acc >= 70 ? 2 : 1;
      var stages = getBootcampData().stages || [];
      var curIdx = stages.findIndex(function (x) { return x.id === st.id; });
      var nextSt = curIdx >= 0 && curIdx + 1 < stages.length ? stages[curIdx + 1] : null;

      return (
        '<div class="hsk-result-card">' +
          '<span class="bc-official-pill">จบ' + escapeHtml(st.badge) + 'แล้ว!</span>' +
          '<h2>' + escapeHtml(st.title) + '</h2>' +
          '<div style="margin:10px 0;">' + renderStarsSvg(stars, 3) + '</div>' +
          '<div class="toeic-score-hero"><strong class="toeic-score-big">' + correctCount + '</strong><span class="toeic-score-max">/ ' + drills.length + ' ข้อ</span></div>' +
          '<p class="toeic-band-label">ความแม่นยำ ' + acc + '%' + (drillState.xpAwarded > 0 ? ' • +' + drillState.xpAwarded + ' XP' : '') + '</p>' +
          '<div class="hsk-result-actions">' +
            (nextSt
              ? '<button type="button" class="btn btn-primary" id="btnBcGoNextStage">ลุยด่านที่ ' + nextSt.order + ': ' + escapeHtml(nextSt.badge) + '</button>'
              : '<button type="button" class="btn btn-primary" id="btnBcGraduateToExam">เข้าศูนย์สอบจำลอง HSK 1–3 เลย!</button>') +
            '<button type="button" class="btn btn-outline btn-sm" id="btnBcRetryDrill">ทำแบบฝึกนี้อีกครั้ง</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btnBcReturnHub">กลับแผนที่ 8 ด่าน</button>' +
          '</div>' +
        '</div>'
      );
    }

    var qi = drillState.idx;
    var d = drills[qi];
    var isChecked = Boolean(drillState.checked[qi]);
    var ok = isChecked && isDrillCorrect(d, qi);
    var pct = Math.round(((qi + 1) / Math.max(1, drills.length)) * 100);

    var audioHtml = d.type === "listen" && d.audioLines
      ? '<div class="hsk-audio-box">' +
          '<div class="hsk-audio-controls">' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnBcPlayAudio">ฟังเสียงข้อนี้</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btnBcPlaySlow">ฟังช้าลง (0.8x)</button>' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnBcStopAudio">หยุดเสียง</button>' +
          '</div>' +
          '<div class="hsk-audio-status" id="bcAudioStatus">กด "ฟังเสียงข้อนี้" เพื่อฟังบทสนทนาจริง</div>' +
          (isChecked && d.transcript
            ? '<div class="bc-transcript-reveal"><strong>สคริปต์เสียง:</strong> ' + escapeHtml(d.transcript) + '</div>'
            : '') +
        '</div>'
      : '';

    var bodyControlHtml = "";
    if (d.type === "order") {
      var picked = drillState.orderPicked[qi] || [];
      var remaining = (d.tokens || []).slice();
      picked.forEach(function (tok) {
        var rm = remaining.indexOf(tok);
        if (rm !== -1) remaining.splice(rm, 1);
      });
      bodyControlHtml =
        '<div class="bc-order-zone">' +
          '<span class="muted" style="font-size:0.82rem;">ประโยคที่คุณเรียง (แตะคำเพื่อเอาออก):</span>' +
          '<div class="bc-order-slots">' +
            (picked.length
              ? picked.map(function (tok, pi) {
                  return '<button type="button" class="bc-token-chip is-placed" data-bc-unpick="' + pi + '"' + (isChecked ? ' disabled' : '') + '>' + escapeHtml(tok) + '</button>';
                }).join("")
              : '<span class="bc-order-placeholder">แตะการ์ดคำด้านล่างเรียงตามลำดับ...</span>') +
          '</div>' +
          '<div class="bc-order-bank">' +
            remaining.map(function (tok) {
              return '<button type="button" class="bc-token-chip" data-bc-pick="' + escapeHtml(tok) + '"' + (isChecked ? ' disabled' : '') + '>' + escapeHtml(tok) + '</button>';
            }).join("") +
          '</div>' +
          (!isChecked
            ? '<div class="bc-order-actions">' +
                '<button type="button" class="btn btn-outline btn-xs" id="btnBcOrderReset"' + (!picked.length ? ' disabled' : '') + '>ล้างใหม่</button>' +
                '<button type="button" class="btn btn-primary btn-sm" id="btnBcOrderCheck"' + (picked.length < (d.tokens || []).length ? ' disabled' : '') + '>ตรวจคำตอบ</button>' +
              '</div>'
            : '') +
        '</div>';
    } else {
      var ans = drillState.answers[qi];
      var bcOrder = getBcOptionOrder(qi, d);
      bodyControlHtml =
        '<div class="hsk-opts-grid">' +
          bcOrder.map(function (origIdx, dispIdx) {
            var opt = (d.options || [])[origIdx];
            var cls = "hsk-opt-btn";
            if (isChecked) {
              if (origIdx === d.answer) cls += " is-correct";
              else if (ans === origIdx) cls += " is-wrong";
            }
            return (
              '<button type="button" class="' + cls + '" data-bc-opt="' + origIdx + '"' + (isChecked ? ' disabled' : '') + '>' +
                '<span class="hsk-opt-letter">' + String.fromCharCode(65 + dispIdx) + '</span>' +
                '<span class="hsk-opt-text">' + escapeHtml(opt) + '</span>' +
              '</button>'
            );
          }).join("") +
        '</div>';
    }

    var bcAnsDisp = d.type !== "order" ? getBcOptionOrder(qi, d).indexOf(d.answer) : -1;
    var fbHtml = isChecked
      ? '<div class="hsk-feedback-box ' + (ok ? 'is-ok' : 'is-bad') + '">' +
          '<strong>' + (ok ? 'ถูกต้องยอดเยี่ยม!' : (d.type === "order" ? 'ยังไม่ตรง — ประโยคที่ถูกคือ: ' + escapeHtml((d.answerOrder || []).join("")) : 'ยังไม่ตรง — คำตอบคือข้อ ' + String.fromCharCode(65 + (bcAnsDisp >= 0 ? bcAnsDisp : d.answer)))) + '</strong>' +
          (d.pinyinFull ? '<p class="bc-vocab-ex-py">' + formatPinyin(d.pinyinFull) + '</p>' : '') +
          '<p>' + escapeHtml(d.explainTh) + '</p>' +
          (d.type === "order" ? '<button type="button" class="btn btn-outline btn-xs" id="btnBcListenOrderAns" style="margin-top:6px;">ฟังเสียงประโยคที่ถูก</button>' : '') +
        '</div>'
      : '';

    return (
      '<div class="bc-drill-progress">' +
        '<span>แบบฝึกภาคสนาม ข้อ ' + (qi + 1) + ' / ' + drills.length + '</span>' +
        '<div class="progress-track" style="flex:1;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '</div>' +
      '<div class="hsk-q-card">' +
        '<span class="hsk-part-tag">' + (d.type === "listen" ? 'ฝึกฟัง HSK' : d.type === "order" ? 'ฝึกเรียงประโยค HSK 3' : 'ฝึกอ่าน & เทคนิคสอบ') + '</span>' +
        audioHtml +
        '<h2 class="hsk-q-prompt">' + escapeHtml(d.prompt) + '</h2>' +
        bodyControlHtml +
        fbHtml +
      '</div>' +
      '<div class="bc-phase-footer">' +
        '<button type="button" class="btn btn-outline btn-sm" id="btnBcPrevPhase">กลับไปดูสูตรเอาตัวรอด</button>' +
        (isChecked
          ? '<button type="button" class="btn btn-primary" id="btnBcNextDrill">' + (qi + 1 < drills.length ? 'ข้อถัดไป' : 'ดูสรุปผลด่านนี้') + '</button>'
          : '') +
      '</div>'
    );
  }

  function bindPhaseEvents(st) {
    var nextPhase = containerEl.querySelector("#btnBcNextPhase");
    if (nextPhase) {
      nextPhase.addEventListener("click", function () {
        activePhase = Math.min(3, activePhase + 1);
        renderStage();
      });
    }
    var prevPhase = containerEl.querySelector("#btnBcPrevPhase");
    if (prevPhase) {
      prevPhase.addEventListener("click", function () {
        activePhase = Math.max(0, activePhase - 1);
        renderStage();
      });
    }

    // Vocab phase audio bindings
    containerEl.querySelectorAll("[data-bc-speak-word]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var v = st.vocab[parseInt(btn.getAttribute("data-bc-speak-word"), 10)];
        if (v) { stopAudio(); hooks.speakChinese(v.word, false); }
      });
    });
    containerEl.querySelectorAll("[data-bc-speak-ex]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var v = st.vocab[parseInt(btn.getAttribute("data-bc-speak-ex"), 10)];
        if (v) { stopAudio(); hooks.speakChinese(v.example, false); }
      });
    });
    var playAll = containerEl.querySelector("#btnBcPlayAllVocab");
    if (playAll && st.vocab && st.vocab.length) {
      playAll.addEventListener("click", function () {
        if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakSequence === "function") {
          activeSeq = window.LINGO_AUDIO.speakSequence(
            st.vocab.map(function (v) { return { text: v.word, slow: false, pauseMs: 550 }; })
          );
        }
      });
    }

    // Drill phase bindings
    if (activePhase === 3 && drillState) {
      var drills = st.drills || [];
      if (drillState.finished) {
        var goNext = containerEl.querySelector("#btnBcGoNextStage");
        if (goNext) {
          goNext.addEventListener("click", function () {
            var stages = getBootcampData().stages || [];
            var ci = stages.findIndex(function (x) { return x.id === st.id; });
            if (ci >= 0 && ci + 1 < stages.length) openStage(stages[ci + 1].id);
          });
        }
        var gradExam = containerEl.querySelector("#btnBcGraduateToExam");
        if (gradExam) gradExam.addEventListener("click", function () { hooks.onOpenHskExam(); });
        var retryBtn = containerEl.querySelector("#btnBcRetryDrill");
        if (retryBtn) retryBtn.addEventListener("click", function () { resetDrillState(); renderStage(); });
        var retHub = containerEl.querySelector("#btnBcReturnHub");
        if (retHub) retHub.addEventListener("click", renderHub);
        return;
      }

      var qi = drillState.idx;
      var d = drills[qi];
      var statusEl = containerEl.querySelector("#bcAudioStatus");
      if (containerEl.querySelector("#btnBcPlayAudio")) {
        containerEl.querySelector("#btnBcPlayAudio").addEventListener("click", function () {
          playDialogue(d.audioLines, false, statusEl);
        });
      }
      if (containerEl.querySelector("#btnBcPlaySlow")) {
        containerEl.querySelector("#btnBcPlaySlow").addEventListener("click", function () {
          playDialogue(d.audioLines, true, statusEl);
        });
      }
      if (containerEl.querySelector("#btnBcStopAudio")) {
        containerEl.querySelector("#btnBcStopAudio").addEventListener("click", function () {
          stopAudio();
          if (statusEl) statusEl.textContent = "หยุดเสียงแล้ว";
        });
      }

      containerEl.querySelectorAll("[data-bc-opt]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (drillState.checked[qi]) return;
          var picked = parseInt(btn.getAttribute("data-bc-opt"), 10);
          drillState.answers[qi] = picked;
          drillState.checked[qi] = true;
          if (picked === d.answer) hooks.playCorrect();
          else hooks.playWrong();
          renderStage();
        });
      });

      containerEl.querySelectorAll("[data-bc-pick]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (drillState.checked[qi]) return;
          hooks.playPop();
          drillState.orderPicked[qi].push(btn.getAttribute("data-bc-pick"));
          renderStage();
        });
      });
      containerEl.querySelectorAll("[data-bc-unpick]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (drillState.checked[qi]) return;
          var pi = parseInt(btn.getAttribute("data-bc-unpick"), 10);
          drillState.orderPicked[qi].splice(pi, 1);
          renderStage();
        });
      });
      if (containerEl.querySelector("#btnBcOrderReset")) {
        containerEl.querySelector("#btnBcOrderReset").addEventListener("click", function () {
          drillState.orderPicked[qi] = [];
          renderStage();
        });
      }
      if (containerEl.querySelector("#btnBcOrderCheck")) {
        containerEl.querySelector("#btnBcOrderCheck").addEventListener("click", function () {
          drillState.checked[qi] = true;
          if (isDrillCorrect(d, qi)) hooks.playCorrect();
          else hooks.playWrong();
          renderStage();
        });
      }
      if (containerEl.querySelector("#btnBcListenOrderAns") && d && d.answerOrder) {
        containerEl.querySelector("#btnBcListenOrderAns").addEventListener("click", function () {
          hooks.speakChinese(d.answerOrder.join(""), false);
        });
      }

      var nextDrillBtn = containerEl.querySelector("#btnBcNextDrill");
      if (nextDrillBtn) {
        nextDrillBtn.addEventListener("click", function () {
          if (qi + 1 < drills.length) {
            drillState.idx += 1;
            renderStage();
          } else {
            var correctCount = 0;
            drills.forEach(function (item, idx) {
              if (isDrillCorrect(item, idx)) correctCount += 1;
            });
            var acc = Math.round((correctCount / Math.max(1, drills.length)) * 100);
            var stars = acc >= 95 ? 3 : acc >= 70 ? 2 : 1;
            var isFirst = saveStageProgress(st.id, correctCount, drills.length, stars);
            var xp = correctCount === 0 ? 0 : (isFirst ? st.xpReward : 6);
            drillState.xpAwarded = xp;
            drillState.finished = true;
            if (xp > 0) hooks.onRewardXp(xp, st.badge + ": " + st.title);
            if (acc >= 60) hooks.playComplete();
            renderStage();
          }
        });
      }
    }
  }

  window.LINGO_HSK_BOOTCAMP = {
    open: function (el, opts) {
      containerEl = el;
      hooks = Object.assign(hooks, opts || {});
      renderHub();
    },
    stop: stopAudio
  };
})();
