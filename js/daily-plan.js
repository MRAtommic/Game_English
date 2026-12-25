(function () {
  "use strict";

  var DONE_PREFIX = "baklae_daily_plan_done_";

  function todayKey() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function safeJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function getActiveAccountKey() {
    try {
      if (typeof window.__baklaeGetAccountKey === "function") {
        return window.__baklaeGetAccountKey();
      }
      var g = safeJson("baklae_google_user_v1", null);
      if (g && g.sub) return "google-" + String(g.sub);
    } catch (e) {}
    return "guest";
  }

  function readAppState() {
    var acc = getActiveAccountKey();
    var st = safeJson("baklae_english_v1::" + acc, null) || safeJson("baklae_english_v1", {}) || {};
    return st;
  }

  function countDoneObj(key) {
    var obj = safeJson(key, {}) || {};
    return Object.keys(obj).filter(function (k) {
      var v = obj[k];
      return v === true || (v && (v.done || v.passed || v.completed || v.score >= 65));
    }).length;
  }

  function computeCefrStatus() {
    var st = readAppState();
    var lessons = Array.isArray(st.completedLessons) ? st.completedLessons : [];
    var grammarDone = lessons.filter(function (id) { return String(id).indexOf("grammar-") === 0; }).length;
    var vocabLessons = lessons.length - grammarDone;
    var masteredArr = Array.isArray(st.masteredIds) ? st.masteredIds : [];
    var srsMasteredCount = st.srsMap ? Object.keys(st.srsMap).filter(function (w) {
      var ws = st.srsMap[w];
      return ws && (ws.reps || 0) >= 2;
    }).length : 0;
    var masteredWords = Math.max(masteredArr.length, srsMasteredCount);

    var clipsObj = safeJson("baklae_clips_best_v1", {}) || {};
    var clipsDone = Object.keys(clipsObj).filter(function (k) { return Boolean(clipsObj[k]); }).length;
    var fablesDone = countDoneObj("baklae_fables_progress_v1");
    var roleplayDone = countDoneObj("baklae_roleplay_progress_v1");
    var shadowDone = countDoneObj("baklae_shadowing_progress_v1");
    var writingDone = countDoneObj("baklae_writing_progress_v1");
    var readingDone = countDoneObj("baklae_reading_progress_v1");
    var grammarHubDone = countDoneObj("baklae_grammar_hub_v1");
    var dictationDone = countDoneObj("baklae_dictation_progress_v1");
    var connectedDone = countDoneObj("baklae_connected_progress_v1");
    var recallDone = countDoneObj("baklae_recall_sprint_v1");
    var speakingTimerDone = countDoneObj("baklae_speaking_timer_v1");

    var vocabPct = Math.min(100, Math.round((vocabLessons * 2.5) + (masteredWords * 0.45)));
    var grammarPct = Math.min(100, Math.round(((grammarDone + grammarHubDone * 0.5) / 26) * 100));
    var listeningPct = Math.min(100, Math.round(((clipsDone + fablesDone * 2 + dictationDone * 2 + connectedDone * 2) / 48) * 100));
    var speakingPct = Math.min(100, Math.round(((roleplayDone + shadowDone + recallDone * 2 + speakingTimerDone) / 28) * 100));
    var readWritePct = Math.min(100, Math.round(((readingDone + writingDone) / 18) * 100));

    var total = Math.round(
      vocabPct * 0.25 +
      grammarPct * 0.20 +
      listeningPct * 0.20 +
      speakingPct * 0.20 +
      readWritePct * 0.15
    );

    var cefrEst = String(st.cefrEstimate || "").toUpperCase();
    var placementFloor = 0;
    if (cefrEst.indexOf("B2") !== -1) placementFloor = 84;
    else if (cefrEst.indexOf("B1") !== -1) placementFloor = 62;
    else if (cefrEst.indexOf("A2") !== -1) placementFloor = 38;
    else if (cefrEst.indexOf("A1") !== -1) placementFloor = 18;
    else if (st.placementLevel === "advanced") placementFloor = 78;
    else if (st.placementLevel === "intermediate") placementFloor = 45;

    if (placementFloor > total) {
      total = placementFloor;
    }

    var cefr = "A0";
    var label = "เริ่มต้นจากศูนย์";
    if (total >= 83) { cefr = "B2"; label = "สื่อสารและทำงานคล่อง"; }
    else if (total >= 60) { cefr = "B1"; label = "คุยโต้ตอบและเล่าเรื่องได้"; }
    else if (total >= 35) { cefr = "A2"; label = "เอาตัวรอดในชีวิตจริงได้"; }
    else if (total >= 15) { cefr = "A1"; label = "พื้นฐานคำศัพท์และประโยคสั้น"; }

    var skills = [
      { id: "vocab", name: "คำศัพท์", pct: vocabPct, action: "learn" },
      { id: "grammar", name: "ไวยากรณ์", pct: grammarPct, action: "grammar" },
      { id: "listening", name: "การฟัง", pct: listeningPct, action: "clips" },
      { id: "speaking", name: "การพูด", pct: speakingPct, action: "shadowing" },
      { id: "readwrite", name: "อ่าน-เขียน", pct: readWritePct, action: "reading" }
    ];

    var sorted = skills.slice().sort(function (a, b) { return a.pct - b.pct; });
    var weakest = sorted[0];
    var strongest = sorted[sorted.length - 1];
    var tip = total < 10
      ? "เริ่มจากคำศัพท์พื้นฐานและฟังคลิปสั้นๆ วันละ 10 นาที"
      : (strongest.pct - weakest.pct >= 18
        ? (strongest.name + "ไปได้สวยแล้ว ลองเสริมด้าน" + weakest.name + "เพิ่มอีกนิด")
        : "พัฒนาการสมดุลดีมาก ฝึกต่อเนื่องวันละ 10 นาทีได้เลย");

    return {
      cefr: cefr,
      label: label,
      score: total,
      skills: skills,
      weakest: weakest,
      tip: tip,
      counts: {
        lessons: lessons.length,
        grammarDone: grammarDone,
        clipsDone: clipsDone,
        roleplayDone: roleplayDone,
        shadowDone: shadowDone,
        writingDone: writingDone,
        readingDone: readingDone,
        dictationDone: dictationDone,
        connectedDone: connectedDone,
        recallDone: recallDone,
        speakingTimerDone: speakingTimerDone
      }
    };
  }

  function loadDailyState() {
    var key = "baklae_daily_tasks_" + todayKey();
    return safeJson(key, { done: {}, claimed: false });
  }

  function saveDailyState(obj) {
    try {
      localStorage.setItem("baklae_daily_tasks_" + todayKey(), JSON.stringify(obj));
    } catch (e) {}
  }

  function buildTasks(cefr) {
    var st = readAppState();
    var wrongCount = Array.isArray(st.mistakeIds) ? st.mistakeIds.length : 0;
    var dayNum = new Date().getDate();

    var step1 = wrongCount > 0
      ? { id: "review", mins: "2 นาที", title: "ทวนคำที่เคยพลาด (" + Math.min(wrongCount, 8) + " คำ)", sub: "เก็บคำผิดให้แม่นขึ้น", action: "mistakes" }
      : { id: "review", mins: "2 นาที", title: "วอร์มอัปคำศัพท์ไว", sub: "ทวนศัพท์เดิม + ศัพท์ใหม่", action: "quick5" };

    var step2;
    if (cefr.weakest.id === "grammar") {
      step2 = { id: "core", mins: "4 นาที", title: "ทวนไวยากรณ์ / 12 Tenses 1 เรื่อง", sub: "ปิดจุดอ่อนด้านการแต่งประโยค", action: "grammarHub" };
    } else if (cefr.weakest.id === "readwrite") {
      step2 = dayNum % 2 === 0
        ? { id: "core", mins: "4 นาที", title: "อ่านบทความสั้น 1 เรื่อง (แตะแปลได้)", sub: "เก็บคำศัพท์ใช้งานจริงพร้อมควิซ 3 ข้อ", action: "reading" }
        : { id: "core", mins: "4 นาที", title: "ฝึกเขียนประโยคจริง 1 โจทย์ + ตรวจ AI", sub: "แก้ Grammar และเทียบแบบเจ้าของภาษา", action: "writing" };
    } else {
      step2 = { id: "core", mins: "4 นาที", title: "เรียนบทถัดไปตามแผนหลัก", sub: "สะสมคำศัพท์และโครงสร้างใหม่", action: "guided" };
    }

    var step3Pool = [
      { id: "active", mins: "4 นาที", title: "ฟังคลิปเสียงสั้น 1 คลิป", sub: "ฝึกจับใจความจากสำเนียงจริง", action: "clips" },
      { id: "active", mins: "4 นาที", title: "ฝึกพูดตาม 1 ชุด (เช็กคำต่อคำ)", sub: "แก้จุดอ่อนการออกเสียงทีละคำ", action: "shadowing" },
      { id: "active", mins: "4 นาที", title: "คุยโต้ตอบจำลอง 1 สถานการณ์", sub: "ฝึกตอบโต้ให้คล่องปาก", action: "roleplay" },
      { id: "active", mins: "4 นาที", title: "ฝึกเขียน 1 สถานการณ์จริง", sub: "ฝึกเรียบเรียงประโยคด้วยตัวเอง", action: "writing" }
    ];
    var step3 = step3Pool[dayNum % step3Pool.length];
    if (cefr.weakest.id === "speaking") step3 = step3Pool[1];
    else if (cefr.weakest.id === "listening") step3 = step3Pool[0];

    return [step1, step2, step3];
  }

  function triggerAction(action) {
    if (action === "mistakes" && document.getElementById("btnStartWeakDrill")) {
      document.getElementById("btnStartWeakDrill").click();
      return;
    }
    if (action === "quick5" && document.getElementById("btnStartDailyPlan")) {
      document.getElementById("btnStartDailyPlan").click();
      return;
    }
    if (action === "guided" && document.getElementById("btnGuidedNext")) {
      document.getElementById("btnGuidedNext").click();
      return;
    }
    if (action === "grammar" || action === "grammarHub") {
      if (typeof window.__baklaeSwitchView === "function") window.__baklaeSwitchView("grammar");
      if (action === "grammarHub") {
        var openSheet = function () {
          if (window.BAKLAE_GRAMMAR_HUB && typeof window.BAKLAE_GRAMMAR_HUB.openTab === "function") {
            window.BAKLAE_GRAMMAR_HUB.openTab("cheatsheet");
          }
        };
        if (window.BAKLAE_GRAMMAR_HUB) setTimeout(openSheet, 50);
        else if (window.BAKLAE_LAZY && typeof window.BAKLAE_LAZY.ensure === "function") {
          window.BAKLAE_LAZY.ensure("grammarHub").then(openSheet);
        }
      }
      return;
    }
    if (action === "clips" && document.getElementById("btnOpenListeningClips")) {
      document.getElementById("btnOpenListeningClips").click();
      return;
    }
    if (action === "shadowing" && document.getElementById("btnOpenShadowingHome")) {
      document.getElementById("btnOpenShadowingHome").click();
      return;
    }
    if (action === "roleplay" && document.getElementById("btnOpenRoleplayHome")) {
      document.getElementById("btnOpenRoleplayHome").click();
      return;
    }
    if (action === "writing" && document.getElementById("btnOpenWritingLabHome")) {
      document.getElementById("btnOpenWritingLabHome").click();
      return;
    }
    if (action === "reading" && document.getElementById("btnOpenReadingLabHome")) {
      document.getElementById("btnOpenReadingLabHome").click();
      return;
    }
    if (typeof window.__baklaeSwitchView === "function") window.__baklaeSwitchView("learn");
  }

  function markStepDone(stepId) {
    var ds = loadDailyState();
    if (!ds.done) ds.done = {};
    if (ds.done[stepId]) return;
    ds.done[stepId] = true;
    saveDailyState(ds);
    render();
  }

  function claimDailyBonus() {
    var ds = loadDailyState();
    var doneCount = Object.keys(ds.done || {}).length;
    if (doneCount < 3 || ds.claimed) return;
    ds.claimed = true;
    saveDailyState(ds);
    try { localStorage.setItem(DONE_PREFIX + todayKey(), "1"); } catch (e) {}
    if (typeof window.__baklaeAddBonusXp === "function") {
      window.__baklaeAddBonusXp(25, "ทำแผนเรียน 10 นาทีครบ 3 ขั้น!");
    }
    if (window.BAKLAE_FX && typeof window.BAKLAE_FX.celebrate === "function") {
      window.BAKLAE_FX.celebrate({ grand: false });
    }
    render();
  }

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function isChineseCourseActive() {
    var zhBtn = document.querySelector('[data-target-lang="zh"]');
    if (zhBtn) return zhBtn.classList.contains("is-active");
    return false;
  }

  function renderHomeCard(cefr) {
    var mount = document.getElementById("dailySmartPlanMount");
    if (!mount) return;
    if (isChineseCourseActive()) {
      mount.hidden = true;
      return;
    }
    mount.hidden = false;

    var tasks = buildTasks(cefr);
    var ds = loadDailyState();
    var doneCount = tasks.filter(function (t) { return ds.done && ds.done[t.id]; }).length;
    var allDone = doneCount >= 3;

    var rowsHtml = tasks.map(function (t, idx) {
      var isDone = Boolean(ds.done && ds.done[t.id]);
      return (
        '<button type="button" class="dsp-step-row' + (isDone ? ' is-done' : '') + '" data-dsp-step="' + t.id + '" data-dsp-act="' + t.action + '">' +
          '<span class="dsp-step-num" aria-hidden="true">' + (isDone ? '&#10003;' : (idx + 1)) + '</span>' +
          '<span class="dsp-step-copy">' +
            '<strong>' + esc(t.title) + '</strong>' +
            '<small>' + esc(t.sub) + '</small>' +
          '</span>' +
          '<span class="dsp-step-meta">' + esc(t.mins) + '</span>' +
        '</button>'
      );
    }).join("");

    var isCompactMobile = typeof window !== "undefined" && window.innerWidth <= 900;
    mount.innerHTML =
      '<details class="dsp-card dsp-collapse"' + (isCompactMobile ? '' : ' open') + '>' +
        '<summary class="dsp-head dsp-summary-head">' +
          '<div class="dsp-head-left">' +
            '<span class="dsp-cefr-badge">CEFR ' + esc(cefr.cefr) + '</span>' +
            '<div>' +
              '<h3 class="dsp-title">แผนเรียนวันนี้ 10 นาที</h3>' +
              '<p class="dsp-sub">' + esc(cefr.tip) + '</p>' +
            '</div>' +
          '</div>' +
          '<span class="dsp-summary-right">' +
            '<span class="dsp-count-pill">' + doneCount + '/3 ขั้น</span>' +
            '<span class="dsp-chevron" aria-hidden="true">&#9662;</span>' +
          '</span>' +
        '</summary>' +
        '<div class="dsp-steps">' + rowsHtml + '</div>' +
        (allDone && !ds.claimed
          ? '<div class="dsp-footer"><button type="button" class="btn btn-primary btn-sm" id="btnClaimDspBonus">รับโบนัส +25 XP</button></div>'
          : (ds.claimed ? '<div class="dsp-footer"><span class="dsp-claimed-note">เก็บแผนเรียนวันนี้ครบแล้ว (+25 XP)</span></div>' : '')) +
      '</details>';

    mount.querySelectorAll(".dsp-step-row").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-dsp-act");
        triggerAction(act);
      });
    });

    var claimBtn = document.getElementById("btnClaimDspBonus");
    if (claimBtn) {
      claimBtn.addEventListener("click", claimDailyBonus);
    }
  }

  function renderStatsRadar(cefr) {
    var mount = document.getElementById("statsSkillRadarMount");
    if (!mount) return;
    if (isChineseCourseActive()) {
      mount.hidden = true;
      return;
    }
    mount.hidden = false;
    var barsHtml = cefr.skills.map(function (sk) {
      return (
        '<div class="skill-radar-row">' +
          '<div class="skill-radar-head">' +
            '<strong>' + esc(sk.name) + '</strong>' +
            '<span>' + sk.pct + '%</span>' +
          '</div>' +
          '<div class="skill-radar-track"><div class="skill-radar-fill" style="width:' + sk.pct + '%"></div></div>' +
        '</div>'
      );
    }).join("");

    mount.innerHTML =
      '<div class="stats-section-card skill-radar-card">' +
        '<div class="skill-radar-top">' +
          '<div>' +
            '<h2>สมดุล 5 ทักษะภาษาอังกฤษ</h2>' +
            '<p class="muted">' + esc(cefr.tip) + '</p>' +
          '</div>' +
          '<span class="dsp-cefr-badge">CEFR ' + esc(cefr.cefr) + ' • ' + cefr.score + '/100</span>' +
        '</div>' +
        '<div class="skill-radar-list">' + barsHtml + '</div>' +
      '</div>';
  }

  function render() {
    var cefr = computeCefrStatus();
    renderHomeCard(cefr);
    renderStatsRadar(cefr);
  }

  window.BAKLAE_DAILY_PLAN = {
    computeCefrStatus: computeCefrStatus,
    render: render,
    markStepDone: markStepDone
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(render, 250); });
  } else {
    setTimeout(render, 250);
  }
})();
