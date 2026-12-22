(function () {
  "use strict";

  var STORAGE_KEY = "baklae_writing_progress_v1";
  var activeFilter = "ALL";
  var activePrompt = null;
  var lastResult = null;
  var isSubmitting = false;

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(obj) {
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

  function countWords(text) {
    var trimmed = String(text || "").trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  }

  function getPrompts() {
    return Array.isArray(window.BAKLAE_WRITING_PROMPTS) ? window.BAKLAE_WRITING_PROMPTS : [];
  }

  function renderHub() {
    var root = document.getElementById("writingLabContainer");
    if (!root) return;
    activePrompt = null;
    lastResult = null;

    var prompts = getPrompts();
    var prog = loadProgress();
    var doneCount = Object.keys(prog).filter(function (k) { return prog[k] && prog[k].passed; }).length;

    var filtered = prompts.filter(function (p) {
      if (activeFilter === "ALL") return true;
      if (activeFilter === "A1A2") return p.level === "A1" || p.level === "A2";
      return p.level === activeFilter;
    });

    var cardsHtml = filtered.map(function (p) {
      var rec = prog[p.id];
      var isDone = Boolean(rec && rec.passed);
      return (
        '<button type="button" class="wl-card' + (isDone ? ' is-done' : '') + '" data-wl-id="' + esc(p.id) + '">' +
          '<div class="wl-card-top">' +
            '<span class="wl-level-pill is-' + esc(p.level.toLowerCase()) + '">' + esc(p.level) + '</span>' +
            '<span class="wl-cat-label">' + esc(p.category) + '</span>' +
            (isDone ? '<span class="wl-done-tag">ผ่านแล้ว ' + (rec.bestScore || 0) + '%</span>' : '') +
          '</div>' +
          '<h3>' + esc(p.title) + '</h3>' +
          '<p>' + esc(p.situationTh) + '</p>' +
          '<div class="wl-card-foot">อย่างน้อย ' + p.minWords + ' คำ • ตรวจ Grammar + เทียบเจ้าของภาษา</div>' +
        '</button>'
      );
    }).join("");

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnWlBackHome">กลับหน้าหลัก</button>' +
          '<span class="units-section-pill">ผ่านแล้ว ' + doneCount + ' / ' + prompts.length + ' โจทย์</span>' +
        '</div>' +
        '<div class="wl-hero">' +
          '<h1>ฝึกเขียนใช้งานจริง &amp; ตรวจ AI</h1>' +
          '<p class="muted">ฝึกเขียนแชท อีเมลงาน และแสดงความเห็นจริง ครู AI ช่วยตรวจ Grammar ปรับน้ำเสียง และเทียบกับประโยคแบบเจ้าของภาษา</p>' +
        '</div>' +
        '<div class="wl-filter-row">' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "ALL" ? " is-active" : "") + '" data-wl-filter="ALL">ทั้งหมด (' + prompts.length + ')</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "A1A2" ? " is-active" : "") + '" data-wl-filter="A1A2">A1–A2 ชีวิตประจำวัน</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "B1" ? " is-active" : "") + '" data-wl-filter="B1">B1 อีเมล &amp; งาน</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "B2" ? " is-active" : "") + '" data-wl-filter="B2">B2 แสดงความเห็น</button>' +
        '</div>' +
        '<div class="wl-grid">' + cardsHtml + '</div>' +
      '</div>';

    var backBtn = document.getElementById("btnWlBackHome");
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        if (typeof window.__baklaeSwitchView === "function") window.__baklaeSwitchView("learn");
      });
    }

    root.querySelectorAll("[data-wl-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-wl-filter") || "ALL";
        renderHub();
      });
    });

    root.querySelectorAll("[data-wl-id]").forEach(function (card) {
      card.addEventListener("click", function () {
        var id = card.getAttribute("data-wl-id");
        var found = prompts.find(function (x) { return x.id === id; });
        if (found) renderStudio(found);
      });
    });
  }

  function renderResultHtml(res, userText) {
    if (!res) return "";
    var scores = res.scores || { grammar: 7, naturalness: 7, tone: 8, task: 8 };
    var overall = typeof res.overall === "number" ? res.overall : 75;
    var passed = overall >= 65;

    var fixesHtml = (Array.isArray(res.fixes) && res.fixes.length)
      ? '<div class="wl-fixes-box"><strong>จุดที่ควรปรับ</strong><ul>' +
          res.fixes.map(function (f) {
            return '<li><span class="wl-fix-from">' + esc(f.from) + '</span> &rarr; <span class="wl-fix-to">' + esc(f.to) + '</span>' +
              (f.reasonTh ? '<small>' + esc(f.reasonTh) + '</small>' : '') + '</li>';
          }).join("") +
        '</ul></div>'
      : '';

    return (
      '<div class="wl-result-card' + (passed ? ' is-pass' : ' is-retry') + '">' +
        '<div class="wl-result-head">' +
          '<div>' +
            '<span class="wl-mode-badge">' + (res.viaAi ? 'ตรวจด้วยครู AI' : 'ตรวจโหมดออฟไลน์') + '</span>' +
            '<h3>' + (passed ? 'เขียนได้ดีเลยครับ!' : 'ใกล้ได้แล้ว ลองปรับอีกนิดนะ') + '</h3>' +
            (res.praiseTh ? '<p class="muted">' + esc(res.praiseTh) + '</p>' : '') +
          '</div>' +
          '<div class="wl-score-circle"><strong>' + overall + '</strong><small>/100</small></div>' +
        '</div>' +
        '<div class="wl-axis-grid">' +
          '<div class="wl-axis"><span>Grammar</span><strong>' + scores.grammar + '/10</strong></div>' +
          '<div class="wl-axis"><span>เป็นธรรมชาติ</span><strong>' + scores.naturalness + '/10</strong></div>' +
          '<div class="wl-axis"><span>น้ำเสียง (Tone)</span><strong>' + scores.tone + '/10</strong></div>' +
          '<div class="wl-axis"><span>ครบประเด็น</span><strong>' + scores.task + '/10</strong></div>' +
        '</div>' +
        fixesHtml +
        '<div class="wl-compare-grid">' +
          '<div class="wl-compare-col">' +
            '<small>ฉบับแก้ให้ถูกต้อง</small>' +
            '<p>' + esc(res.corrected || userText) + '</p>' +
          '</div>' +
          '<div class="wl-compare-col is-native">' +
            '<div class="wl-native-head">' +
              '<small>แบบเจ้าของภาษาใช้จริง</small>' +
              '<button type="button" class="btn btn-outline btn-xs" id="btnWlSpeakNative">ฟังเสียง</button>' +
            '</div>' +
            '<p>' + esc(res.nativeRewrite || activePrompt.sampleNatural) + '</p>' +
          '</div>' +
        '</div>' +
        (!res.viaAi ? '<p class="wl-offline-note">ล็อกอิน Google เพื่อให้ครู AI ตรวจแก้ Grammar และปรับสำนวนให้ละเอียดทุกประโยค</p>' : '') +
      '</div>'
    );
  }

  function renderStudio(promptObj) {
    var root = document.getElementById("writingLabContainer");
    if (!root) return;
    activePrompt = promptObj;
    var prog = loadProgress();
    var savedDraft = (prog[promptObj.id] && prog[promptObj.id].lastText) || "";

    var checklistHtml = (promptObj.checklistTh || []).map(function (c) {
      return '<li>' + esc(c) + '</li>';
    }).join("");

    var phrasesHtml = (promptObj.usefulPhrases || []).map(function (ph) {
      return '<button type="button" class="wl-phrase-chip" data-wl-phrase="' + esc(ph) + '">' + esc(ph) + '</button>';
    }).join("");

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnWlBackHub">กลับรายการโจทย์</button>' +
          '<span class="wl-level-pill is-' + esc(promptObj.level.toLowerCase()) + '">' + esc(promptObj.level) + ' • ' + esc(promptObj.category) + '</span>' +
        '</div>' +
        '<div class="wl-studio-card">' +
          '<h2>' + esc(promptObj.title) + '</h2>' +
          '<p class="wl-situation">' + esc(promptObj.situationTh) + '</p>' +
          '<div class="wl-checklist">' +
            '<strong>สิ่งที่ควรมีในคำตอบ:</strong>' +
            '<ul>' + checklistHtml + '</ul>' +
          '</div>' +
          '<div class="wl-phrases-box">' +
            '<small>แตะประโยคช่วยเริ่มเพื่อแทรกลงช่องเขียน:</small>' +
            '<div class="wl-phrases-row">' + phrasesHtml + '</div>' +
          '</div>' +
          '<div class="wl-editor-wrap">' +
            '<textarea id="wlTextarea" rows="5" placeholder="พิมพ์ภาษาอังกฤษของคุณที่นี่ (อย่างน้อย ' + promptObj.minWords + ' คำ)...">' + esc(savedDraft) + '</textarea>' +
            '<div class="wl-editor-foot">' +
              '<span id="wlWordCount" class="muted">' + countWords(savedDraft) + ' / ' + promptObj.minWords + ' คำ</span>' +
              '<div class="wl-editor-btns">' +
                '<button type="button" class="btn btn-outline btn-sm" id="btnWlSample">ดูตัวอย่าง</button>' +
                '<button type="button" class="btn btn-primary btn-sm" id="btnWlSubmit">ส่งตรวจงานเขียน</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div id="wlSampleBox" class="wl-sample-box" hidden>' +
            '<div class="wl-native-head"><strong>ตัวอย่างแบบเจ้าของภาษา</strong><button type="button" class="btn btn-outline btn-xs" id="btnWlSpeakSample">ฟังเสียง</button></div>' +
            '<p>' + esc(promptObj.sampleNatural) + '</p>' +
          '</div>' +
          '<div id="wlResultMount">' + (lastResult ? renderResultHtml(lastResult, savedDraft) : '') + '</div>' +
        '</div>' +
      '</div>';

    var ta = document.getElementById("wlTextarea");
    var wc = document.getElementById("wlWordCount");
    var submitBtn = document.getElementById("btnWlSubmit");

    document.getElementById("btnWlBackHub").addEventListener("click", renderHub);

    if (ta && wc) {
      ta.addEventListener("input", function () {
        wc.textContent = countWords(ta.value) + " / " + promptObj.minWords + " คำ";
      });
    }

    root.querySelectorAll("[data-wl-phrase]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        if (!ta) return;
        var ph = chip.getAttribute("data-wl-phrase") || "";
        var cur = ta.value.trim();
        ta.value = cur ? (cur + " " + ph) : ph;
        ta.focus();
        if (wc) wc.textContent = countWords(ta.value) + " / " + promptObj.minWords + " คำ";
      });
    });

    var sampleBtn = document.getElementById("btnWlSample");
    var sampleBox = document.getElementById("wlSampleBox");
    if (sampleBtn && sampleBox) {
      sampleBtn.addEventListener("click", function () {
        sampleBox.hidden = !sampleBox.hidden;
      });
    }
    var speakSampleBtn = document.getElementById("btnWlSpeakSample");
    if (speakSampleBtn) {
      speakSampleBtn.addEventListener("click", function () {
        if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakEnglish === "function") {
          window.LINGO_AUDIO.speakEnglish(promptObj.sampleNatural);
        }
      });
    }

    function wireNativeSpeak(textToSpeak) {
      var btn = document.getElementById("btnWlSpeakNative");
      if (btn) {
        btn.addEventListener("click", function () {
          if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakEnglish === "function") {
            window.LINGO_AUDIO.speakEnglish(textToSpeak);
          }
        });
      }
    }

    if (submitBtn) {
      submitBtn.addEventListener("click", function () {
        if (isSubmitting || !ta) return;
        var text = ta.value.trim();
        var words = countWords(text);
        if (words < 5) {
          var rm = document.getElementById("wlResultMount");
          if (rm) rm.innerHTML = '<div class="wl-result-card is-retry"><p>ลองพิมพ์อย่างน้อย 5 คำก่อนส่งตรวจนะครับ</p></div>';
          return;
        }

        isSubmitting = true;
        submitBtn.disabled = true;
        submitBtn.textContent = "กำลังตรวจ...";

        var lang = localStorage.getItem("baklae_dialect_v1") || "th";
        var evalPromise = (window.BAKLAE_AI_TUTOR && typeof window.BAKLAE_AI_TUTOR.evaluateWriting === "function")
          ? window.BAKLAE_AI_TUTOR.evaluateWriting({ prompt: promptObj, userText: text, lang: lang })
          : Promise.resolve(fallbackEvaluate(promptObj, text));

        evalPromise.then(function (res) {
          lastResult = res;
          var rm = document.getElementById("wlResultMount");
          if (rm) rm.innerHTML = renderResultHtml(res, text);
          wireNativeSpeak(res.nativeRewrite || promptObj.sampleNatural);

          var p = loadProgress();
          var prev = p[promptObj.id] || {};
          var passed = (res.overall || 0) >= 65;
          var firstPass = passed && !prev.passed;
          p[promptObj.id] = {
            passed: prev.passed || passed,
            bestScore: Math.max(prev.bestScore || 0, res.overall || 0),
            lastText: text,
            updatedAt: Date.now()
          };
          saveProgress(p);

          if (firstPass && typeof window.__baklaeAddBonusXp === "function") {
            window.__baklaeAddBonusXp(20, "ผ่านโจทย์ฝึกเขียน: " + promptObj.title);
          }
          if (passed && window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
            window.BAKLAE_DAILY_PLAN.markStepDone("active");
          }
          if (passed) {
            if ((res.overall || 0) < 85 || window.innerWidth <= 640) {
              if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.playCorrect === "function") {
                window.LINGO_AUDIO.playCorrect();
              }
            } else if (window.BAKLAE_FX && typeof window.BAKLAE_FX.celebrate === "function") {
              window.BAKLAE_FX.celebrate({ grand: false });
            }
          }
          if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.render === "function") {
            window.BAKLAE_DAILY_PLAN.render();
          }
        }).finally(function () {
          isSubmitting = false;
          submitBtn.disabled = false;
          submitBtn.textContent = "ส่งตรวจอีกครั้ง";
        });
      });
    }
  }

  function fallbackEvaluate(promptObj, text) {
    var words = countWords(text);
    var lower = text.toLowerCase();
    var kws = promptObj.keywords || [];
    var hits = kws.filter(function (k) { return lower.indexOf(k) !== -1; }).length;
    var offTopic = kws.length > 0 && (hits === 0 || (kws.length >= 3 && hits < 2));
    var lengthRatio = Math.min(1, words / Math.max(10, promptObj.minWords || 15));
    var taskScore = offTopic ? 3 : Math.min(10, Math.max(4, Math.round(5 + (hits / Math.max(1, kws.length)) * 5)));
    var gramScore = Math.min(9, Math.max(5, Math.round(5 + lengthRatio * 4)));
    var overall = offTopic
      ? Math.min(52, Math.round((taskScore * 0.55 + gramScore * 0.45) * 10))
      : Math.min(92, Math.round((taskScore * 0.45 + gramScore * 0.55) * 10));
    return {
      viaAi: false,
      scores: { grammar: gramScore, naturalness: offTopic ? 4 : Math.max(5, gramScore - 1), tone: offTopic ? 6 : 8, task: taskScore },
      overall: overall,
      corrected: text,
      nativeRewrite: promptObj.sampleNatural,
      fixes: [],
      praiseTh: offTopic
        ? "คำตอบยังไม่ค่อยตรงกับโจทย์ ลองเช็กหัวข้อสิ่งที่ควรมีด้านบนแล้วปรับเพิ่มนะครับ"
        : (words < promptObj.minWords
          ? "โครงสร้างโอเคแล้ว ลองขยายเพิ่มอีกนิดให้ครบ " + promptObj.minWords + " คำนะครับ"
          : "เขียนได้ครบความยาวและสื่อสารรู้เรื่องเลยครับ ลองเทียบกับแบบเจ้าของภาษาด้านล่างดูนะ")
    };
  }

  function open() {
    renderHub();
  }

  function stop() {
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.stopSpeaking === "function") {
      window.LINGO_AUDIO.stopSpeaking();
    }
  }

  window.BAKLAE_WRITING_LAB = {
    open: open,
    stop: stop
  };
})();
