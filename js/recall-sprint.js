(function () {
  "use strict";

  var STORAGE_KEY = "baklae_recall_sprint_v1";
  var activeSet = null;
  var curIdx = 0;
  var timedMode = true;
  var timerId = null;
  var timeLeft = 12;
  var pickedWords = [];
  var poolWords = [];
  var results = [];
  var answered = false;
  var startTs = 0;
  var hooks = {};

  function safeJson(k, fb) { try { return JSON.parse(localStorage.getItem(k) || "") || fb; } catch (e) { return fb; } }
  function saveJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function getSets() { return Array.isArray(window.BAKLAE_RECALL_SPRINT) ? window.BAKLAE_RECALL_SPRINT : []; }
  function norm(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9\s']/g, "").replace(/\s+/g, " ").trim(); }
  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var r = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[r]; arr[r] = t;
    }
    return arr;
  }
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

  function renderHub() {
    stopTimer();
    var root = document.getElementById("recallSprintRoot");
    if (!root) return;
    activeSet = null;
    var sets = getSets();
    var prog = safeJson(STORAGE_KEY, {});
    var doneCnt = sets.filter(function (s) { return prog[s.id] && prog[s.id].done; }).length;

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnRsBackHome">กลับหน้าหลัก</button>' +
          '<span class="units-section-pill">ผ่านแล้ว ' + doneCnt + ' / ' + sets.length + ' ชุด</span>' +
        '</div>' +
        '<div class="wl-hero">' +
          '<h1>คิดไทย-ตอบอังกฤษไว (Active Recall)</h1>' +
          '<p class="muted">ฝึกดึงประโยคอังกฤษออกจากหัวให้ไวจากโจทย์ภาษาไทย เลือกได้ทั้งแบบจับเวลา 12 วิ หรือโหมดผ่อนคลาย</p>' +
        '</div>' +
        '<label class="rs-mode-toggle"><input type="checkbox" id="rsTimedChk"' + (timedMode ? " checked" : "") + ' /> <span>โหมดจับเวลา 12 วินาที/ข้อ (ปิดได้สำหรับมือใหม่)</span></label>' +
        '<div class="wl-grid">' + sets.map(function (s) {
          var p = prog[s.id];
          return (
            '<button type="button" class="wl-card' + (p && p.done ? ' is-done' : '') + '" data-rs-set="' + esc(s.id) + '">' +
              '<div class="wl-card-top">' +
                '<span class="wl-level-pill is-a2">' + s.items.length + ' ประโยค</span>' +
                (p && p.done ? '<span class="wl-done-tag">สูงสุด ' + (p.best || 0) + '%</span>' : '') +
              '</div>' +
              '<h3>' + esc(s.title) + '</h3>' +
              '<p>' + esc(s.desc) + '</p>' +
              '<div class="wl-card-foot">แตะเรียงคำไว หรือกดไมค์พูดตอบทันที</div>' +
            '</button>'
          );
        }).join("") + '</div>' +
      '</div>';

    document.getElementById("btnRsBackHome").addEventListener("click", function () {
      if (typeof hooks.goHome === "function") hooks.goHome();
    });
    document.getElementById("rsTimedChk").addEventListener("change", function (ev) {
      timedMode = Boolean(ev.target.checked);
    });
    root.querySelectorAll("[data-rs-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var found = sets.find(function (x) { return x.id === btn.getAttribute("data-rs-set"); });
        if (found) {
          activeSet = found; curIdx = 0; results = [];
          setupQuestion();
        }
      });
    });
  }

  function setupQuestion() {
    var it = activeSet.items[curIdx];
    var toks = it.en.split(/\s+/).concat(it.extra || []);
    poolWords = shuffle(toks.map(function (w, i) { return { id: i, text: w, used: false }; }));
    pickedWords = [];
    answered = false;
    timeLeft = 12;
    startTs = Date.now();
    renderQuestion();
    stopTimer();
    if (timedMode) {
      timerId = setInterval(function () {
        timeLeft -= 1;
        var el = document.getElementById("rsTimerVal");
        if (el) el.textContent = String(Math.max(0, timeLeft));
        if (timeLeft <= 0) {
          stopTimer();
          finishQuestion(false, true);
        }
      }, 1000);
    }
  }

  function finishQuestion(isOk, timedOut) {
    if (answered) return;
    answered = true;
    stopTimer();
    var root = document.getElementById("recallSprintRoot");
    if (root) {
      ["btnRsCheck", "btnRsMic", "btnRsClear"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.disabled = true;
      });
      root.querySelectorAll("[data-rs-pick],[data-rs-unpick]").forEach(function (b) {
        b.disabled = true;
      });
    }
    var it = activeSet.items[curIdx];
    var sec = ((Date.now() - startTs) / 1000).toFixed(1);
    results.push({ ok: isOk, sec: Number(sec), en: it.en, th: it.th });
    if (window.LINGO_AUDIO) {
      if (isOk && window.LINGO_AUDIO.playCorrect) window.LINGO_AUDIO.playCorrect();
      else if (window.LINGO_AUDIO.playWrong) window.LINGO_AUDIO.playWrong();
      setTimeout(function () { if (window.LINGO_AUDIO) window.LINGO_AUDIO.speakEnglish(it.en, false); }, 180);
    }
    var fb = document.getElementById("rsFeedback");
    if (fb) {
      fb.innerHTML =
        '<div class="wl-result-card ' + (isOk ? "is-pass" : "is-retry") + '" style="margin-top:12px;">' +
          '<strong>' + (isOk ? "ตอบไวและถูกต้อง! (" + sec + " วิ)" : (timedOut ? "หมดเวลา!" : "ยังสลับคำอยู่ ลองดูเฉลยนะ")) + '</strong>' +
          '<p style="margin:6px 0 10px;">เฉลย: <strong>' + esc(it.en) + '</strong></p>' +
          '<button type="button" class="btn btn-primary btn-block" id="btnRsNext">' + (curIdx + 1 >= activeSet.items.length ? "ดูสรุปผล" : "ข้อถัดไป") + '</button>' +
        '</div>';
      document.getElementById("btnRsNext").addEventListener("click", function () {
        if (curIdx + 1 >= activeSet.items.length) renderSummary();
        else { curIdx += 1; setupQuestion(); }
      });
    }
  }

  function renderQuestion() {
    var root = document.getElementById("recallSprintRoot");
    if (!root || !activeSet) return;
    var it = activeSet.items[curIdx];
    var pct = Math.round((curIdx / activeSet.items.length) * 100);

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnRsQuit">กลับเลือกชุด</button>' +
          (timedMode ? '<span class="units-section-pill">เหลือ <strong id="rsTimerVal">' + timeLeft + '</strong> วิ</span>' : '<span class="units-section-pill">โหมดผ่อนคลาย</span>') +
        '</div>' +
        '<div class="progress-track" style="margin-bottom:14px;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="wl-studio-card">' +
          '<p class="muted" style="margin:0 0 6px;">ข้อ ' + (curIdx + 1) + ' / ' + activeSet.items.length + ' • พูด/เรียงเป็นภาษาอังกฤษ:</p>' +
          '<h2 style="margin:0 0 14px;">' + esc(it.th) + '</h2>' +
          '<div class="rs-answer-slot" id="rsAnswerSlot">' +
            (pickedWords.length
              ? pickedWords.map(function (w, i) { return '<button type="button" class="rs-tile is-picked" data-rs-unpick="' + i + '">' + esc(w.text) + '</button>'; }).join("")
              : '<span class="muted">แตะคำด้านล่างเพื่อเรียงประโยค...</span>') +
          '</div>' +
          '<div class="rs-pool" id="rsPool">' +
            poolWords.map(function (w, i) {
              return '<button type="button" class="rs-tile' + (w.used ? " is-used" : "") + '" data-rs-pick="' + i + '"' + (w.used ? " disabled" : "") + '>' + esc(w.text) + '</button>';
            }).join("") +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">' +
            '<button type="button" class="btn btn-primary" id="btnRsCheck"' + (pickedWords.length === 0 || answered ? " disabled" : "") + '>ตรวจคำตอบ</button>' +
            '<button type="button" class="btn btn-outline" id="btnRsMic"' + (answered ? " disabled" : "") + '>พูดตอบใส่ไมค์</button>' +
            '<button type="button" class="btn btn-outline" id="btnRsClear"' + (answered || pickedWords.length === 0 ? " disabled" : "") + '>ล้างคำ</button>' +
          '</div>' +
          '<div id="rsFeedback"></div>' +
        '</div>' +
      '</div>';

    document.getElementById("btnRsQuit").addEventListener("click", renderHub);
    root.querySelectorAll("[data-rs-pick]").forEach(function (b) {
      b.addEventListener("click", function () {
        var idx = Number(b.getAttribute("data-rs-pick"));
        if (!poolWords[idx] || poolWords[idx].used) return;
        poolWords[idx].used = true;
        pickedWords.push(poolWords[idx]);
        renderQuestion();
      });
    });
    root.querySelectorAll("[data-rs-unpick]").forEach(function (b) {
      b.addEventListener("click", function () {
        var idx = Number(b.getAttribute("data-rs-unpick"));
        var w = pickedWords.splice(idx, 1)[0];
        if (w) w.used = false;
        renderQuestion();
      });
    });
    document.getElementById("btnRsClear").addEventListener("click", function () {
      pickedWords = [];
      poolWords.forEach(function (w) { w.used = false; });
      renderQuestion();
    });
    document.getElementById("btnRsCheck").addEventListener("click", function () {
      if (answered || pickedWords.length === 0) return;
      var ans = pickedWords.map(function (w) { return w.text; }).join(" ");
      finishQuestion(norm(ans) === norm(it.en), false);
    });
    document.getElementById("btnRsMic").addEventListener("click", function () {
      if (!window.LINGO_AUDIO || typeof window.LINGO_AUDIO.listenOnce !== "function") {
        var fb = document.getElementById("rsFeedback");
        if (fb) fb.innerHTML = '<p class="muted" style="margin-top:10px;">เบราว์เซอร์นี้ไม่รองรับไมค์ แตะเรียงคำด้านบนแทนได้เลยครับ</p>';
        return;
      }
      var btn = document.getElementById("btnRsMic");
      btn.disabled = true; btn.textContent = "กำลังฟัง...";
      window.LINGO_AUDIO.listenOnce(function (txt) {
        btn.disabled = false; btn.textContent = "พูดตอบใส่ไมค์";
        var ok = norm(txt) === norm(it.en) || norm(txt).indexOf(norm(it.en)) !== -1;
        finishQuestion(ok, false);
      }, function () {
        btn.disabled = false; btn.textContent = "พูดตอบใส่ไมค์";
      });
    });
  }

  function renderSummary() {
    stopTimer();
    var root = document.getElementById("recallSprintRoot");
    if (!root || !activeSet) return;
    var okCnt = results.filter(function (r) { return r.ok; }).length;
    var pct = Math.round((okCnt / results.length) * 100);
    var avgSec = results.length ? (results.reduce(function (a, b) { return a + b.sec; }, 0) / results.length).toFixed(1) : "0";
    var prog = safeJson(STORAGE_KEY, {});
    var first = !(prog[activeSet.id] && prog[activeSet.id].done);
    prog[activeSet.id] = { done: true, best: Math.max((prog[activeSet.id] && prog[activeSet.id].best) || 0, pct), updatedAt: Date.now() };
    saveJson(STORAGE_KEY, prog);
    if (first && typeof hooks.awardXp === "function") hooks.awardXp(15, "จบ Active Recall: " + activeSet.title);
    if (window.LINGO_AUDIO && window.LINGO_AUDIO.playComplete) window.LINGO_AUDIO.playComplete();

    root.innerHTML =
      '<div class="wl-wrap"><div class="wl-studio-card" style="text-align:center;">' +
        '<span class="badge-pill">สรุปผล Active Recall</span><h2>' + esc(activeSet.title) + '</h2>' +
        '<div class="challenge-target-score"><strong>' + pct + '%</strong><span>(' + okCnt + '/' + results.length + ' ข้อ • เฉลี่ย ' + avgSec + ' วิ)</span></div>' +
        '<div class="modal-actions" style="margin-top:16px;">' +
          '<button type="button" class="btn btn-primary btn-block" id="btnRsReplay">เล่นอีกรอบ</button>' +
          '<button type="button" class="btn btn-outline btn-block" id="btnRsDone">กลับเลือกชุดอื่น</button>' +
        '</div>' +
      '</div></div>';

    document.getElementById("btnRsReplay").addEventListener("click", function () { curIdx = 0; results = []; setupQuestion(); });
    document.getElementById("btnRsDone").addEventListener("click", renderHub);
  }

  window.BAKLAE_RECALL_SPRINT_LAB = {
    init: function (h) { hooks = h || {}; },
    openHub: function () {
      if (typeof hooks.showView === "function") hooks.showView("recallSprint");
      renderHub();
    },
    stop: stopTimer
  };
})();
