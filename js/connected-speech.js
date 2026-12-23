(function () {
  "use strict";

  var STORAGE_KEY = "baklae_connected_progress_v1";
  var activeCat = null;
  var mode = "study"; // study | quiz
  var qIdx = 0;
  var qScore = 0;
  var qPicked = -1;
  var qOptions = [];
  var hooks = {};

  function safeJson(k, fb) { try { return JSON.parse(localStorage.getItem(k) || "") || fb; } catch (e) { return fb; } }
  function saveJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function getCats() { return Array.isArray(window.BAKLAE_CONNECTED_SPEECH) ? window.BAKLAE_CONNECTED_SPEECH : []; }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var r = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[r]; a[r] = t;
    }
    return a;
  }

  function renderHub() {
    var root = document.getElementById("connectedSpeechRoot");
    if (!root) return;
    activeCat = null;
    var cats = getCats();
    var prog = safeJson(STORAGE_KEY, {});
    var doneCnt = cats.filter(function (c) { return prog[c.id] && prog[c.id].done; }).length;

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnCsBackHome">กลับหน้าหลัก</button>' +
          '<span class="units-section-pill">ผ่านแล้ว ' + doneCnt + ' / ' + cats.length + ' หมวด</span>' +
        '</div>' +
        '<div class="wl-hero">' +
          '<h1>ถอดรหัสฝรั่งพูดรัว (Connected Speech)</h1>' +
          '<p class="muted">เรียนรู้ 32 รูปแบบการรวบคำและเชื่อมเสียงที่ทำให้ฟังหนัง/ฝรั่งจริงไม่ทัน พร้อมเทียบเสียงช้า vs เสียงเร็ว และควิซจับคำเต็ม</p>' +
        '</div>' +
        '<div class="wl-grid">' + cats.map(function (c) {
          var p = prog[c.id];
          return (
            '<button type="button" class="wl-card' + (p && p.done ? ' is-done' : '') + '" data-cs-cat="' + esc(c.id) + '">' +
              '<div class="wl-card-top">' +
                '<span class="wl-level-pill is-a2">' + c.items.length + ' รูปแบบ</span>' +
                (p && p.done ? '<span class="wl-done-tag">ผ่านแล้ว ' + (p.best || 0) + '%</span>' : '') +
              '</div>' +
              '<h3>' + esc(c.title) + '</h3>' +
              '<p>' + esc(c.desc) + '</p>' +
              '<div class="wl-card-foot">เทียบคำเต็ม vs พูดจริง + ควิซฟังทาย</div>' +
            '</button>'
          );
        }).join("") + '</div>' +
      '</div>';

    document.getElementById("btnCsBackHome").addEventListener("click", function () {
      if (typeof hooks.goHome === "function") hooks.goHome();
      else if (typeof window.__baklaeSwitchView === "function") window.__baklaeSwitchView("learn");
    });
    root.querySelectorAll("[data-cs-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var found = cats.find(function (x) { return x.id === btn.getAttribute("data-cs-cat"); });
        if (found) { activeCat = found; mode = "study"; renderCat(); }
      });
    });
  }

  function prepareQuizQuestion() {
    var item = activeCat.items[qIdx];
    var others = shuffle(activeCat.items.filter(function (x) { return x.full !== item.full; })).slice(0, 2);
    qOptions = shuffle([item].concat(others));
    qPicked = -1;
  }

  function renderCat() {
    var root = document.getElementById("connectedSpeechRoot");
    if (!root || !activeCat) return;

    var tabsHtml =
      '<div class="gh-tabs-bar" style="margin-bottom:14px;">' +
        '<button type="button" class="gh-tab-btn' + (mode === "study" ? " is-active" : "") + '" id="btnCsTabStudy">เทียบคำเต็ม vs พูดจริง</button>' +
        '<button type="button" class="gh-tab-btn' + (mode === "quiz" ? " is-active" : "") + '" id="btnCsTabQuiz">ควิซฟังทายคำเต็ม</button>' +
      '</div>';

    var bodyHtml = "";
    if (mode === "study") {
      bodyHtml = '<div class="cs-list">' + activeCat.items.map(function (it, i) {
        return (
          '<div class="cs-card">' +
            '<div class="cs-compare">' +
              '<div class="cs-col"><small>แบบตำรา</small><strong>' + esc(it.full) + '</strong></div>' +
              '<span class="cs-arrow" aria-hidden="true">&rarr;</span>' +
              '<div class="cs-col is-fast"><small>ฝรั่งพูดจริง</small><strong>' + esc(it.fast) + '</strong><span>(' + esc(it.ph) + ')</span></div>' +
            '</div>' +
            '<p class="cs-ex">"' + esc(it.ex) + '" <span class="muted">— ' + esc(it.th) + '</span></p>' +
            '<small class="cs-tip">' + esc(it.tip) + '</small>' +
            '<div class="cs-actions">' +
              '<button type="button" class="btn btn-outline btn-xs" data-cs-slow="' + i + '">ฟังช้าๆ</button>' +
              '<button type="button" class="btn btn-primary btn-xs" data-cs-fast="' + i + '">ฟังเร็วแบบจริง</button>' +
            '</div>' +
          '</div>'
        );
      }).join("") + '</div>';
    } else {
      var cur = activeCat.items[qIdx];
      var pct = Math.round((qIdx / activeCat.items.length) * 100);
      bodyHtml =
        '<div class="progress-track" style="margin-bottom:12px;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="wl-studio-card">' +
          '<div class="cs-quiz-head"><strong>ข้อ ' + (qIdx + 1) + ' / ' + activeCat.items.length + '</strong><span class="muted">ฟังประโยคแล้วทายคำเต็ม</span></div>' +
          '<div style="margin:12px 0;display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-primary" id="btnCsQuizPlay">ฟังเสียงพูดเร็ว</button>' +
            '<button type="button" class="btn btn-outline" id="btnCsQuizSlow">ฟังช้าๆ</button>' +
          '</div>' +
          '<p class="cs-ex" style="margin-bottom:12px;">คำใบ้พูดเร็ว: <strong>' + esc(cur.fast) + '</strong> (' + esc(cur.ph) + ')</p>' +
          '<div class="gh-drill-opts" style="flex-direction:column;">' +
            qOptions.map(function (opt, idx) {
              var cls = "gh-drill-opt";
              if (qPicked !== -1) {
                if (opt.full === cur.full) cls += " is-correct";
                else if (idx === qPicked) cls += " is-wrong";
              }
              return '<button type="button" class="' + cls + '" data-cs-opt="' + idx + '"' + (qPicked !== -1 ? ' disabled' : '') + '>' + esc(opt.full) + '</button>';
            }).join("") +
          '</div>' +
          (qPicked !== -1
            ? '<div style="margin-top:12px;"><p class="muted">' + esc(cur.ex) + ' — ' + esc(cur.th) + '</p>' +
              '<button type="button" class="btn btn-primary btn-block" id="btnCsQuizNext">' + (qIdx + 1 >= activeCat.items.length ? "สรุปผลควิซ" : "ข้อถัดไป") + '</button></div>'
            : '') +
        '</div>';
    }

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnCsBackHub">กลับรายการหมวด</button>' +
          '<span class="units-section-pill">' + esc(activeCat.title) + '</span>' +
        '</div>' +
        tabsHtml + bodyHtml +
      '</div>';

    document.getElementById("btnCsBackHub").addEventListener("click", renderHub);
    document.getElementById("btnCsTabStudy").addEventListener("click", function () { mode = "study"; renderCat(); });
    document.getElementById("btnCsTabQuiz").addEventListener("click", function () {
      mode = "quiz"; qIdx = 0; qScore = 0; prepareQuizQuestion(); renderCat();
    });

    root.querySelectorAll("[data-cs-slow]").forEach(function (b) {
      b.addEventListener("click", function () {
        var it = activeCat.items[Number(b.getAttribute("data-cs-slow"))];
        if (it && window.LINGO_AUDIO) window.LINGO_AUDIO.speakEnglish(it.ex, true);
      });
    });
    root.querySelectorAll("[data-cs-fast]").forEach(function (b) {
      b.addEventListener("click", function () {
        var it = activeCat.items[Number(b.getAttribute("data-cs-fast"))];
        if (it && window.LINGO_AUDIO) window.LINGO_AUDIO.speakEnglish(it.ex, { rateScale: 1.15 });
      });
    });

    if (mode === "quiz") {
      var curItem = activeCat.items[qIdx];
      var playFn = function (slow) {
        if (window.LINGO_AUDIO) window.LINGO_AUDIO.speakEnglish(curItem.ex, slow ? true : { rateScale: 1.12 });
      };
      var pBtn = document.getElementById("btnCsQuizPlay");
      var sBtn = document.getElementById("btnCsQuizSlow");
      if (pBtn) pBtn.addEventListener("click", function () { playFn(false); });
      if (sBtn) sBtn.addEventListener("click", function () { playFn(true); });
      root.querySelectorAll("[data-cs-opt]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (qPicked !== -1) return;
          qPicked = Number(b.getAttribute("data-cs-opt"));
          if (qOptions[qPicked] && qOptions[qPicked].full === curItem.full) {
            qScore += 1;
            if (window.LINGO_AUDIO && window.LINGO_AUDIO.playCorrect) window.LINGO_AUDIO.playCorrect();
          } else if (window.LINGO_AUDIO && window.LINGO_AUDIO.playWrong) {
            window.LINGO_AUDIO.playWrong();
          }
          renderCat();
        });
      });
      var nBtn = document.getElementById("btnCsQuizNext");
      if (nBtn) {
        nBtn.addEventListener("click", function () {
          if (qIdx + 1 >= activeCat.items.length) {
            var pct = Math.round((qScore / activeCat.items.length) * 100);
            var prog = safeJson(STORAGE_KEY, {});
            var first = !(prog[activeCat.id] && prog[activeCat.id].done);
            prog[activeCat.id] = { done: true, best: Math.max((prog[activeCat.id] && prog[activeCat.id].best) || 0, pct), updatedAt: Date.now() };
            saveJson(STORAGE_KEY, prog);
            if (first && typeof hooks.awardXp === "function") hooks.awardXp(15, "จบควิซ Connected Speech: " + activeCat.title);
            if (window.LINGO_AUDIO && window.LINGO_AUDIO.playComplete) window.LINGO_AUDIO.playComplete();
            root.innerHTML =
              '<div class="wl-wrap"><div class="wl-studio-card" style="text-align:center;">' +
                '<span class="badge-pill">จบควิซแล้ว!</span><h2>' + esc(activeCat.title) + '</h2>' +
                '<div class="challenge-target-score"><strong>' + pct + '%</strong><span>(' + qScore + '/' + activeCat.items.length + ')</span></div>' +
                '<div class="modal-actions" style="margin-top:16px;"><button type="button" class="btn btn-primary btn-block" id="btnCsFinishHub">กลับเลือกหมวดอื่น</button></div>' +
              '</div></div>';
            document.getElementById("btnCsFinishHub").addEventListener("click", renderHub);
          } else {
            qIdx += 1; prepareQuizQuestion(); renderCat();
          }
        });
      }
    }
  }

  window.BAKLAE_CONNECTED = {
    init: function (h) { hooks = h || {}; },
    openHub: function () {
      if (typeof hooks.showView === "function") hooks.showView("connectedSpeech");
      renderHub();
    },
    stop: function () {
      if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.stopSpeaking === "function") window.LINGO_AUDIO.stopSpeaking();
    }
  };
})();
