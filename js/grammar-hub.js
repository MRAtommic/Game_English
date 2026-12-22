(function () {
  "use strict";

  var STORAGE_KEY = "baklae_grammar_hub_v1";
  var activeTab = "stages"; // stages | cheatsheet | tinglish
  var searchQuery = "";
  var expandedId = "t-pres-simple";
  var drillAnswers = {};
  var optionOrders = {};

  function getOptionOrder(itemId, qIdx, len) {
    var k = itemId + "#" + qIdx;
    if (!optionOrders[k] || optionOrders[k].length !== len) {
      var arr = [];
      for (var i = 0; i < len; i++) arr.push(i);
      for (var j = arr.length - 1; j > 0; j--) {
        var r = Math.floor(Math.random() * (j + 1));
        var tmp = arr[j]; arr[j] = arr[r]; arr[r] = tmp;
      }
      optionOrders[k] = arr;
    }
    return optionOrders[k];
  }

  function loadReviewed() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function saveReviewed(obj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (e) {}
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function syncTabVisibility() {
    var stagesGrid = document.getElementById("grammarStagesGrid");
    var tinglishHead = document.querySelector("#viewGrammar .tinglish-section-head");
    var tinglishGrid = document.getElementById("tinglishSetsGrid");
    var sheetMount = document.getElementById("grammarCheatsheetMount");

    if (stagesGrid) stagesGrid.hidden = activeTab !== "stages";
    if (tinglishHead) tinglishHead.hidden = activeTab !== "tinglish";
    if (tinglishGrid) tinglishGrid.hidden = activeTab !== "tinglish";
    if (sheetMount) sheetMount.hidden = activeTab !== "cheatsheet";

    document.querySelectorAll("#grammarHubTabs [data-gh-tab]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-gh-tab") === activeTab);
    });
  }

  function renderCheatsheet() {
    var mount = document.getElementById("grammarCheatsheetMount");
    if (!mount) return;
    var data = window.BAKLAE_GRAMMAR_CHEATSHEET;
    if (!data) return;

    var reviewed = loadReviewed();
    var q = searchQuery.trim().toLowerCase();

    function matches(item) {
      if (!q) return true;
      var hay = [
        item.name, item.thaiName, item.formula, item.group,
        item.summaryTh, item.whenTh, item.thaiTrapTh,
        (item.markers || []).join(" ")
      ].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    }

    var tenses = (data.tenses || []).filter(matches);
    var traps = (data.traps || []).filter(matches);
    var totalItems = (data.tenses || []).length + (data.traps || []).length;
    var reviewedCount = Object.keys(reviewed).filter(function (k) { return reviewed[k] && reviewed[k].done; }).length;

    function buildDrillHtml(item) {
      var drills = item.drill || [];
      if (!drills.length) return "";
      var ansMap = drillAnswers[item.id] || {};
      var correctTotal = 0;
      var answeredTotal = 0;

      var qsHtml = drills.map(function (d, idx) {
        var picked = typeof ansMap[idx] === "number" ? ansMap[idx] : -1;
        if (picked !== -1) {
          answeredTotal += 1;
          if (picked === d.ans) correctTotal += 1;
        }
        var order = getOptionOrder(item.id, idx, d.opts.length);
        var optsHtml = order.map(function (origIdx) {
          var opt = d.opts[origIdx];
          var cls = "gh-drill-opt";
          if (picked !== -1) {
            if (origIdx === d.ans) cls += " is-correct";
            else if (origIdx === picked) cls += " is-wrong";
          }
          return '<button type="button" class="' + cls + '" data-gh-drill="' + esc(item.id) + '" data-gh-q="' + idx + '" data-gh-o="' + origIdx + '">' + esc(opt) + '</button>';
        }).join("");

        return (
          '<div class="gh-drill-q">' +
            '<p>' + (idx + 1) + '. ' + esc(d.q) + '</p>' +
            '<div class="gh-drill-opts">' + optsHtml + '</div>' +
            (picked !== -1 ? '<small class="gh-drill-exp">' + (picked === d.ans ? 'ถูกต้อง: ' : 'เฉลย: ') + esc(d.exp) + '</small>' : '') +
          '</div>'
        );
      }).join("");

      return (
        '<div class="gh-drill-box">' +
          '<div class="gh-drill-head"><strong>มินิควิซวัดความเข้าใจ (' + drills.length + ' ข้อ)</strong>' +
          (answeredTotal === drills.length ? '<span class="gh-drill-score">ได้ ' + correctTotal + '/' + drills.length + '</span>' : '') +
          '</div>' +
          qsHtml +
        '</div>'
      );
    }

    var tensesHtml = tenses.map(function (t) {
      var isOpen = expandedId === t.id;
      var isDone = Boolean(reviewed[t.id] && reviewed[t.id].done);
      var ex = t.examples || {};
      return (
        '<div class="gh-card' + (isOpen ? ' is-open' : '') + (isDone ? ' is-done' : '') + '">' +
          '<button type="button" class="gh-card-head" data-gh-toggle="' + esc(t.id) + '">' +
            '<div class="gh-card-title">' +
              '<span class="gh-group-tag">' + esc(t.group) + '</span>' +
              '<h3>' + esc(t.name) + '</h3>' +
              '<small>' + esc(t.thaiName) + '</small>' +
            '</div>' +
            '<div class="gh-card-right">' +
              '<code class="gh-formula-pill">' + esc(t.formula) + '</code>' +
              (isDone ? '<span class="gh-done-dot">ทวนแล้ว</span>' : '') +
              '<span class="gh-chevron" aria-hidden="true">' + (isOpen ? '&#9652;' : '&#9662;') + '</span>' +
            '</div>' +
          '</button>' +
          (isOpen
            ? '<div class="gh-card-body">' +
                '<div class="gh-timeline">' + esc(t.timeline) + '</div>' +
                '<p class="gh-when"><strong>ใช้เมื่อ:</strong> ' + esc(t.whenTh) + '</p>' +
                '<div class="gh-markers"><strong>คำบอกเวลาที่พบบ่อย:</strong> ' + (t.markers || []).map(function (m) { return '<code>' + esc(m) + '</code>'; }).join(' ') + '</div>' +
                '<div class="gh-examples">' +
                  '<div class="gh-ex-row"><span>บอกเล่า</span><strong>' + esc(ex.pos) + '</strong><button type="button" class="btn btn-outline btn-xs" data-gh-speak="' + esc(ex.pos) + '">ฟัง</button></div>' +
                  '<div class="gh-ex-row"><span>ปฏิเสธ</span><strong>' + esc(ex.neg) + '</strong><button type="button" class="btn btn-outline btn-xs" data-gh-speak="' + esc(ex.neg) + '">ฟัง</button></div>' +
                  '<div class="gh-ex-row"><span>คำถาม</span><strong>' + esc(ex.q) + '</strong><button type="button" class="btn btn-outline btn-xs" data-gh-speak="' + esc(ex.q) + '">ฟัง</button></div>' +
                '</div>' +
                '<div class="gh-trap-note"><strong>จุดที่คนไทยพลาดบ่อย:</strong> ' + esc(t.thaiTrapTh) + '</div>' +
                buildDrillHtml(t) +
              '</div>'
            : '') +
        '</div>'
      );
    }).join("");

    var trapsHtml = traps.map(function (tr) {
      var isOpen = expandedId === tr.id;
      var isDone = Boolean(reviewed[tr.id] && reviewed[tr.id].done);
      return (
        '<div class="gh-card' + (isOpen ? ' is-open' : '') + (isDone ? ' is-done' : '') + '">' +
          '<button type="button" class="gh-card-head" data-gh-toggle="' + esc(tr.id) + '">' +
            '<div class="gh-card-title">' +
              '<span class="gh-group-tag is-trap">จุดตายคนไทย</span>' +
              '<h3>' + esc(tr.name) + '</h3>' +
              '<small>' + esc(tr.thaiName) + '</small>' +
            '</div>' +
            '<div class="gh-card-right">' +
              (isDone ? '<span class="gh-done-dot">ทวนแล้ว</span>' : '') +
              '<span class="gh-chevron" aria-hidden="true">' + (isOpen ? '&#9652;' : '&#9662;') + '</span>' +
            '</div>' +
          '</button>' +
          (isOpen
            ? '<div class="gh-card-body">' +
                '<p class="gh-when">' + esc(tr.summaryTh) + '</p>' +
                '<ul class="gh-rules-list">' + (tr.rules || []).map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
                buildDrillHtml(tr) +
              '</div>'
            : '') +
        '</div>'
      );
    }).join("");

    mount.innerHTML =
      '<div class="gh-wrap">' +
        '<div class="gh-toolbar">' +
          '<input type="search" id="ghSearchInput" class="gh-search" placeholder="ค้นหา เช่น past, since, make, if..." value="' + esc(searchQuery) + '" />' +
          '<span class="units-section-pill">ทวนแล้ว ' + reviewedCount + ' / ' + totalItems + ' เรื่อง</span>' +
        '</div>' +
        (tenses.length ? '<h2 class="gh-sec-title">12 Tenses ฉบับเข้าใจใน 1 นาที</h2><div class="gh-list">' + tensesHtml + '</div>' : '') +
        (traps.length ? '<h2 class="gh-sec-title">6 จุดตายไวยากรณ์ที่คนไทยพลาดบ่อย</h2><div class="gh-list">' + trapsHtml + '</div>' : '') +
        (!tenses.length && !traps.length ? '<p class="muted">ไม่พบหัวข้อที่ค้นหา ลองพิมพ์คำอื่นเช่น past, will, make หรือ in</p>' : '') +
      '</div>';

    var inp = document.getElementById("ghSearchInput");
    if (inp) {
      inp.addEventListener("input", function () {
        searchQuery = inp.value;
        renderCheatsheet();
        var nextInp = document.getElementById("ghSearchInput");
        if (nextInp) {
          nextInp.focus();
          nextInp.setSelectionRange(searchQuery.length, searchQuery.length);
        }
      });
    }

    mount.querySelectorAll("[data-gh-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-gh-toggle");
        expandedId = expandedId === id ? "" : id;
        renderCheatsheet();
      });
    });

    mount.querySelectorAll("[data-gh-speak]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var txt = btn.getAttribute("data-gh-speak");
        if (txt && window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakEnglish === "function") {
          window.LINGO_AUDIO.speakEnglish(txt);
        }
      });
    });

    mount.querySelectorAll("[data-gh-drill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-gh-drill");
        var qIdx = parseInt(btn.getAttribute("data-gh-q"), 10);
        var oIdx = parseInt(btn.getAttribute("data-gh-o"), 10);
        if (!drillAnswers[id]) drillAnswers[id] = {};
        drillAnswers[id][qIdx] = oIdx;

        var allItems = (data.tenses || []).concat(data.traps || []);
        var item = allItems.find(function (x) { return x.id === id; });
        if (item && item.drill && Object.keys(drillAnswers[id]).length >= item.drill.length) {
          var rev = loadReviewed();
          rev[id] = { done: true, updatedAt: Date.now() };
          saveReviewed(rev);
          if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
            window.BAKLAE_DAILY_PLAN.markStepDone("core");
          }
          if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.render === "function") {
            window.BAKLAE_DAILY_PLAN.render();
          }
        }
        renderCheatsheet();
      });
    });
  }

  function openTab(tabName) {
    activeTab = tabName || "stages";
    syncTabVisibility();
    if (activeTab === "cheatsheet") renderCheatsheet();
  }

  function init() {
    var tabs = document.getElementById("grammarHubTabs");
    if (!tabs) return;
    tabs.querySelectorAll("[data-gh-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openTab(btn.getAttribute("data-gh-tab"));
      });
    });
    syncTabVisibility();
  }

  window.BAKLAE_GRAMMAR_HUB = {
    init: init,
    openTab: openTab,
    renderCheatsheet: renderCheatsheet
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
