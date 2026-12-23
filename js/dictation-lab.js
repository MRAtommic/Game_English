(function () {
  "use strict";

  var STORAGE_KEY = "baklae_dictation_progress_v1";
  var activeSet = null;
  var curIdx = 0;
  var hintLevel = 0;
  var checked = false;
  var scores = [];
  var hooks = {};

  function safeJson(k, fb) {
    try { return JSON.parse(localStorage.getItem(k) || "") || fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function normWord(w) {
    return String(w || "").toLowerCase().replace(/[^a-z0-9']/g, "");
  }
  function normWordLoose(w) {
    return String(w || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }
  function getSets() {
    return Array.isArray(window.BAKLAE_DICTATION_SETS) ? window.BAKLAE_DICTATION_SETS : [];
  }

  function diffWords(targetText, userText) {
    var tWords = targetText.trim().split(/\s+/).filter(Boolean);
    var uWords = userText.trim().split(/\s+/).filter(Boolean);
    var exact = 0;
    var aposNotes = [];
    var html = tWords.map(function (tw, i) {
      var uw = uWords[i] || "";
      if (normWord(tw) === normWord(uw)) {
        exact += 1;
        return '<span class="dt-diff-ok">' + esc(tw) + '</span>';
      }
      if (uw && normWordLoose(tw) && normWordLoose(tw) === normWordLoose(uw)) {
        exact += 1;
        aposNotes.push(tw);
        return '<span class="dt-diff-ok" title="นับถูก (สังเกตเครื่องหมาย \')">' + esc(tw) + '</span>';
      }
      if (!uw) {
        return '<span class="dt-diff-miss" title="ตกหล่น">' + esc(tw) + '</span>';
      }
      return '<span class="dt-diff-pair"><span class="dt-diff-bad">' + esc(uw) + '</span> &rarr; <span class="dt-diff-ok">' + esc(tw) + '</span></span>';
    }).join(" ");
    var pct = tWords.length ? Math.round((exact / tWords.length) * 100) : 0;
    return { html: html, pct: pct, exact: exact, total: tWords.length, aposNotes: aposNotes };
  }

  function buildHintText(text, level) {
    if (level <= 0) return "";
    return text.split(/\s+/).map(function (w) {
      var show = Math.min(w.length, level);
      return w.slice(0, show) + "_".repeat(Math.max(0, w.length - show));
    }).join("  ");
  }

  function renderHub() {
    var root = document.getElementById("dictationRoot");
    if (!root) return;
    activeSet = null;
    var sets = getSets();
    var prog = safeJson(STORAGE_KEY, {});
    var doneCnt = sets.filter(function (s) { return prog[s.id] && prog[s.id].done; }).length;

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnDtBackHome">กลับหน้าหลัก</button>' +
          '<span class="units-section-pill">ผ่านแล้ว ' + doneCnt + ' / ' + sets.length + ' ชุด</span>' +
        '</div>' +
        '<div class="wl-hero">' +
          '<h1>ฟังแล้วพิมพ์ตาม (Dictation)</h1>' +
          '<p class="muted">ฝึกหูคู่กับการสะกดคำจริง โดยเฉพาะเสียงท้าย -s / -ed และคู่เสียง R/L, V/W ระบบตรวจเทียบสีเขียว/แดงให้ทีละคำ</p>' +
        '</div>' +
        '<div class="wl-grid">' + sets.map(function (s) {
          var p = prog[s.id];
          return (
            '<button type="button" class="wl-card' + (p && p.done ? ' is-done' : '') + '" data-dt-set="' + esc(s.id) + '">' +
              '<div class="wl-card-top">' +
                '<span class="wl-level-pill is-' + esc(s.level.toLowerCase()) + '">' + esc(s.level) + '</span>' +
                (p && p.done ? '<span class="wl-done-tag">สูงสุด ' + (p.best || 0) + '%</span>' : '') +
              '</div>' +
              '<h3>' + esc(s.title) + '</h3>' +
              '<p>' + esc(s.desc) + '</p>' +
              '<div class="wl-card-foot">' + s.items.length + ' ข้อ • กดฟังปกติ/ช้า + คำใบ้ตัวอักษร</div>' +
            '</button>'
          );
        }).join("") + '</div>' +
      '</div>';

    document.getElementById("btnDtBackHome").addEventListener("click", function () {
      if (typeof hooks.goHome === "function") hooks.goHome();
      else if (typeof window.__baklaeSwitchView === "function") window.__baklaeSwitchView("learn");
    });

    root.querySelectorAll("[data-dt-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-dt-set");
        var found = sets.find(function (x) { return x.id === id; });
        if (found) {
          activeSet = found;
          curIdx = 0;
          hintLevel = 0;
          checked = false;
          scores = [];
          renderStep();
        }
      });
    });
  }

  function renderStep() {
    var root = document.getElementById("dictationRoot");
    if (!root || !activeSet) return;
    var item = activeSet.items[curIdx];
    var pct = Math.round(((curIdx) / activeSet.items.length) * 100);
    var hintStr = buildHintText(item.text, hintLevel);

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnDtBackHub">กลับรายการชุด</button>' +
          '<span class="units-section-pill">ข้อ ' + (curIdx + 1) + ' / ' + activeSet.items.length + '</span>' +
        '</div>' +
        '<div class="progress-track" style="margin-bottom:14px;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="wl-studio-card dt-play-card">' +
          '<div class="dt-audio-row">' +
            '<button type="button" class="btn btn-primary" id="btnDtPlayNormal">ฟังปกติ (1.0x)</button>' +
            '<button type="button" class="btn btn-secondary" id="btnDtPlaySlow">ฟังช้าๆ (0.7x)</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btnDtHint">คำใบ้ตัวอักษร</button>' +
          '</div>' +
          '<p class="muted dt-th-hint">ความหมาย: ' + esc(item.th) + '</p>' +
          (hintStr ? '<div class="dt-hint-box">' + esc(hintStr) + '</div>' : '') +
          '<form id="dtForm" class="dt-form">' +
            '<input type="text" id="dtInput" class="dt-input" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="พิมพ์สิ่งที่ได้ยินเป็นภาษาอังกฤษ..." />' +
            '<button type="submit" class="btn btn-primary" id="btnDtCheck">ตรวจคำตอบ</button>' +
          '</form>' +
          '<div id="dtFeedback"></div>' +
        '</div>' +
      '</div>';

    document.getElementById("btnDtBackHub").addEventListener("click", renderHub);
    document.getElementById("btnDtPlayNormal").addEventListener("click", function () {
      if (window.LINGO_AUDIO) window.LINGO_AUDIO.speakEnglish(item.text, false);
    });
    document.getElementById("btnDtPlaySlow").addEventListener("click", function () {
      if (window.LINGO_AUDIO) window.LINGO_AUDIO.speakEnglish(item.text, true);
    });
    document.getElementById("btnDtHint").addEventListener("click", function () {
      var prev = (document.getElementById("dtInput") || {}).value || "";
      hintLevel = Math.min(4, hintLevel + 1);
      renderStep();
      var inp = document.getElementById("dtInput");
      if (inp) { inp.value = prev; inp.focus(); }
    });

    var inp = document.getElementById("dtInput");
    if (inp) inp.focus();
    setTimeout(function () {
      if (window.LINGO_AUDIO && activeSet) window.LINGO_AUDIO.speakEnglish(item.text, false);
    }, 180);

    document.getElementById("dtForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (checked) {
        if (curIdx + 1 >= activeSet.items.length) renderSummary();
        else { curIdx += 1; hintLevel = 0; checked = false; renderStep(); }
        return;
      }
      var val = (document.getElementById("dtInput").value || "").trim();
      var res = diffWords(item.text, val);
      scores.push(res.pct);
      checked = true;
      if (window.LINGO_AUDIO) {
        if (res.pct >= 80 && window.LINGO_AUDIO.playCorrect) window.LINGO_AUDIO.playCorrect();
        else if (window.LINGO_AUDIO.playWrong) window.LINGO_AUDIO.playWrong();
      }
      var fb = document.getElementById("dtFeedback");
      fb.innerHTML =
        '<div class="wl-result-card ' + (res.pct >= 80 ? 'is-pass' : 'is-retry') + '" style="margin-top:14px;">' +
          '<div class="dt-diff-line">' + res.html + '</div>' +
          '<p class="muted" style="margin:6px 0 0;">แม่นยำ ' + res.pct + '% (' + res.exact + '/' + res.total + ' คำ)</p>' +
          (res.aposNotes && res.aposNotes.length
            ? '<p class="muted" style="margin:4px 0 0;font-size:0.82rem;">สังเกตเครื่องหมาย \': <strong>' + esc(res.aposNotes.join(", ")) + '</strong></p>'
            : '') +
        '</div>';
      document.getElementById("btnDtCheck").textContent = (curIdx + 1 >= activeSet.items.length) ? "ดูสรุปผล" : "ข้อถัดไป";
    });
  }

  function renderSummary() {
    var root = document.getElementById("dictationRoot");
    if (!root || !activeSet) return;
    var avg = scores.length ? Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length) : 0;
    var prog = safeJson(STORAGE_KEY, {});
    var prev = prog[activeSet.id] || {};
    var firstDone = !prev.done;
    prog[activeSet.id] = { done: true, best: Math.max(prev.best || 0, avg), updatedAt: Date.now() };
    saveJson(STORAGE_KEY, prog);
    if (firstDone && typeof hooks.awardXp === "function") hooks.awardXp(15, "จบชุด Dictation: " + activeSet.title);
    if (window.LINGO_AUDIO && window.LINGO_AUDIO.playComplete) window.LINGO_AUDIO.playComplete();

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-studio-card" style="text-align:center;">' +
          '<span class="badge-pill">สรุปผล Dictation</span>' +
          '<h2 style="margin:10px 0 4px;">' + esc(activeSet.title) + '</h2>' +
          '<div class="challenge-target-score"><strong>' + avg + '%</strong><span>ความแม่นยำเฉลี่ย</span></div>' +
          '<div class="modal-actions" style="margin-top:16px;">' +
            '<button type="button" class="btn btn-primary btn-block" id="btnDtRetry">ฝึกชุดนี้อีกครั้ง</button>' +
            '<button type="button" class="btn btn-outline btn-block" id="btnDtDoneHub">กลับเลือกชุดอื่น</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById("btnDtRetry").addEventListener("click", function () {
      curIdx = 0; hintLevel = 0; checked = false; scores = []; renderStep();
    });
    document.getElementById("btnDtDoneHub").addEventListener("click", renderHub);
  }

  window.BAKLAE_DICTATION = {
    init: function (h) { hooks = h || {}; },
    openHub: function () {
      if (typeof hooks.showView === "function") hooks.showView("dictation");
      renderHub();
    },
    stop: function () {
      if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.stopSpeaking === "function") window.LINGO_AUDIO.stopSpeaking();
    }
  };
})();
