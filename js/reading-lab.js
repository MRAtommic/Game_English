(function () {
  "use strict";

  var PROGRESS_KEY = "baklae_reading_progress_v1";
  var SAVED_WORDS_KEY = "baklae_saved_reading_words_v1";
  var activeFilter = "ALL";
  var searchQuery = "";
  var activeArticle = null;
  var showThai = false;
  var quizAnswers = {};
  var selectedWord = null;
  var optionOrders = {};

  function getOptionOrder(articleId, qIdx, len) {
    var k = articleId + "#" + qIdx;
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

  function safeJson(key, fb) {
    try { return JSON.parse(localStorage.getItem(key) || "") || fb; } catch (e) { return fb; }
  }

  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getArticles() {
    return Array.isArray(window.BAKLAE_READING_ARTICLES) ? window.BAKLAE_READING_ARTICLES : [];
  }

  var globalVocabIndex = null;

  function buildGlobalVocabIndex() {
    if (globalVocabIndex) return globalVocabIndex;
    var map = {};
    var cats = (window.LINGO_DATA && window.LINGO_DATA.categories) || [];
    function addEntry(w) {
      if (!w) return;
      var term = String(w.word || w.en || "").trim();
      var th = String(w.meaningTh || w.th || "").trim();
      if (!term || !th) return;
      var k = term.toLowerCase();
      if (!map[k]) {
        map[k] = {
          word: term,
          ph: String(w.phoneticTh || w.phonetic || "").trim(),
          th: th,
          pos: String(w.pos || "").trim()
        };
      }
    }
    for (var i = 0; i < cats.length; i++) {
      var cat = cats[i];
      if (!cat) continue;
      if (Array.isArray(cat.words)) {
        for (var j = 0; j < cat.words.length; j++) addEntry(cat.words[j]);
      }
      if (cat.levels && typeof cat.levels === "object") {
        var lvlKeys = Object.keys(cat.levels);
        for (var li = 0; li < lvlKeys.length; li++) {
          var arr = cat.levels[lvlKeys[li]];
          if (!Array.isArray(arr)) continue;
          for (var wi = 0; wi < arr.length; wi++) {
            var it = arr[wi];
            if (it && Array.isArray(it.words)) {
              for (var k = 0; k < it.words.length; k++) addEntry(it.words[k]);
            } else {
              addEntry(it);
            }
          }
        }
      }
    }
    if (Object.keys(map).length > 0) globalVocabIndex = map;
    return map;
  }

  function lookupWord(wordRaw, article) {
    var clean = String(wordRaw || "").toLowerCase().replace(/[^a-z'-]/g, "");
    if (!clean) return null;
    if (article && article.glossary && article.glossary[clean]) {
      return { word: clean, ph: article.glossary[clean].ph, th: article.glossary[clean].th, pos: article.glossary[clean].pos };
    }
    var dict = buildGlobalVocabIndex();
    if (dict[clean]) {
      var exact = dict[clean];
      return { word: clean, ph: exact.ph, th: exact.th, pos: exact.pos };
    }
    var stems = [];
    if (clean.endsWith("ies") && clean.length > 4) stems.push(clean.slice(0, -3) + "y");
    if (clean.endsWith("es") && clean.length > 4) stems.push(clean.slice(0, -2));
    if (clean.endsWith("s") && clean.length > 3 && !clean.endsWith("ss")) stems.push(clean.slice(0, -1));
    if (clean.endsWith("ed") && clean.length > 4) { stems.push(clean.slice(0, -2)); stems.push(clean.slice(0, -1)); }
    if (clean.endsWith("ing") && clean.length > 5) { stems.push(clean.slice(0, -3)); stems.push(clean.slice(0, -3) + "e"); }
    for (var s = 0; s < stems.length; s++) {
      if (dict[stems[s]]) {
        var hit = dict[stems[s]];
        return { word: clean, ph: hit.ph, th: hit.th + " (รูปตั้งต้น: " + hit.word + ")", pos: hit.pos };
      }
    }
    return { word: clean, ph: "", th: "แตะฟังเสียงหรือถามครู AI เพื่อดูคำแปลเชิงบริบท", pos: "" };
  }

  function renderHub() {
    var root = document.getElementById("readingLabContainer");
    if (!root) return;
    activeArticle = null;
    selectedWord = null;

    var list = getArticles();
    var prog = safeJson(PROGRESS_KEY, {});
    var savedMap = safeJson(SAVED_WORDS_KEY, {});
    var doneCount = Object.keys(prog).filter(function (k) { return prog[k] && prog[k].done; }).length;
    var savedCount = Object.keys(savedMap).length;

    var savedList = Object.keys(savedMap).map(function (k) { return savedMap[k]; }).sort(function (a, b) {
      return (b.savedAt || 0) - (a.savedAt || 0);
    });

    var contentHtml = "";
    if (activeFilter === "SAVED") {
      if (!savedList.length) {
        contentHtml = '<div class="wl-result-card"><p class="muted">ยังไม่มีคำศัพท์ที่เซฟไว้ ลองเปิดบทความแล้วแตะคำศัพท์เพื่อกด "+ เซฟคำศัพท์" ได้เลยครับ</p></div>';
      } else {
        contentHtml = '<div class="rl-saved-list">' + savedList.map(function (item) {
          return (
            '<div class="rl-saved-row">' +
              '<div class="rl-saved-info">' +
                '<strong>' + esc(item.word) + '</strong>' +
                (item.ph ? '<span class="muted"> /' + esc(item.ph) + '/</span>' : '') +
                '<p>' + esc(item.th || "") + '</p>' +
              '</div>' +
              '<div class="rl-saved-actions">' +
                '<button type="button" class="btn btn-outline btn-xs" data-rl-saved-speak="' + esc(item.word) + '">ฟัง</button>' +
                '<button type="button" class="btn btn-outline btn-xs rl-btn-del" data-rl-saved-del="' + esc(item.word) + '">ลบ</button>' +
              '</div>' +
            '</div>'
          );
        }).join("") + '</div>';
      }
    } else {
      var q = searchQuery.trim().toLowerCase();
      var filtered = list.filter(function (a) {
        var lvlOk = activeFilter === "ALL" || a.level === activeFilter;
        if (!lvlOk) return false;
        if (!q) return true;
        return (a.title + " " + a.titleTh + " " + a.category).toLowerCase().indexOf(q) !== -1;
      });
      contentHtml = filtered.length
        ? '<div class="wl-grid">' + filtered.map(function (a) {
          var isDone = Boolean(prog[a.id] && prog[a.id].done);
          return (
            '<button type="button" class="rl-card' + (isDone ? ' is-done' : '') + '" data-rl-id="' + esc(a.id) + '">' +
              '<div class="rl-card-top">' +
                '<span class="wl-level-pill is-' + esc(a.level.toLowerCase()) + '">' + esc(a.level) + '</span>' +
                '<span class="wl-cat-label">' + esc(a.category) + '</span>' +
                (isDone ? '<span class="wl-done-tag">อ่านจบแล้ว</span>' : '') +
              '</div>' +
              '<h3>' + esc(a.title) + '</h3>' +
              '<p>' + esc(a.titleTh) + '</p>' +
              '<div class="wl-card-foot">' + a.paragraphs.length + ' ย่อหน้า • แตะแปลคำศัพท์ + ควิซ ' + a.questions.length + ' ข้อ</div>' +
            '</button>'
          );
        }).join("") + '</div>'
        : '<div class="wl-result-card"><p class="muted">ไม่พบบทความที่ค้นหา ลองพิมพ์คำอื่นเช่น กาแฟ, อีเมล, ประชุม</p></div>';
    }

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnRlBackHome">กลับหน้าหลัก</button>' +
          '<span class="units-section-pill">อ่านจบ ' + doneCount + ' / ' + list.length + ' เรื่อง' + (savedCount ? ' • เซฟ ' + savedCount + ' คำ' : '') + '</span>' +
        '</div>' +
        '<div class="wl-hero">' +
          '<h1>อ่านบทความจับใจความ (A1–B2)</h1>' +
          '<p class="muted">ฝึกอ่านข่าว อีเมลงาน และบทความจริง ' + list.length + ' เรื่อง แตะที่คำศัพท์เพื่อดูคำแปล ฟังเสียง และเซฟเก็บไว้ทบทวนได้ทันที</p>' +
        '</div>' +
        '<div class="rl-search-wrap"><input type="search" id="rlSearchInput" class="gh-search" placeholder="ค้นหาบทความ เช่น กาแฟ, สนามบิน, อีเมล, ประชุม..." value="' + esc(searchQuery) + '" /></div>' +
        '<div class="wl-filter-row">' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "ALL" ? " is-active" : "") + '" data-rl-filter="ALL">ทั้งหมด (' + list.length + ')</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "A1" ? " is-active" : "") + '" data-rl-filter="A1">A1 มือใหม่</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "A2" ? " is-active" : "") + '" data-rl-filter="A2">A2 ชีวิตประจำวัน</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "B1" ? " is-active" : "") + '" data-rl-filter="B1">B1 การทำงาน</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "B2" ? " is-active" : "") + '" data-rl-filter="B2">B2 บทความเชิงลึก</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "SAVED" ? " is-active" : "") + '" data-rl-filter="SAVED">คำที่เซฟไว้ (' + savedCount + ')</button>' +
        '</div>' +
        contentHtml +
      '</div>';

    root.querySelectorAll("[data-rl-saved-speak]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var w = btn.getAttribute("data-rl-saved-speak");
        if (w && window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakEnglish === "function") {
          window.LINGO_AUDIO.speakEnglish(w, { slow: true });
        }
      });
    });

    root.querySelectorAll("[data-rl-saved-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var w = btn.getAttribute("data-rl-saved-del");
        var map = safeJson(SAVED_WORDS_KEY, {});
        if (w && map[w]) {
          delete map[w];
          saveJson(SAVED_WORDS_KEY, map);
          renderHub();
        }
      });
    });

    document.getElementById("btnRlBackHome").addEventListener("click", function () {
      if (typeof window.__baklaeSwitchView === "function") window.__baklaeSwitchView("learn");
    });

    var rlSearch = document.getElementById("rlSearchInput");
    if (rlSearch) {
      rlSearch.addEventListener("input", function () {
        searchQuery = rlSearch.value;
        renderHub();
        var next = document.getElementById("rlSearchInput");
        if (next) { next.focus(); next.setSelectionRange(searchQuery.length, searchQuery.length); }
      });
    }

    root.querySelectorAll("[data-rl-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-rl-filter") || "ALL";
        renderHub();
      });
    });

    root.querySelectorAll("[data-rl-id]").forEach(function (card) {
      card.addEventListener("click", function () {
        var id = card.getAttribute("data-rl-id");
        var found = list.find(function (x) { return x.id === id; });
        if (found) {
          quizAnswers = {};
          selectedWord = null;
          showThai = false;
          renderReader(found);
        }
      });
    });
  }

  function tokenizeParagraph(text, article) {
    var gloss = (article && article.glossary) || {};
    return String(text || "").split(/(\s+)/).map(function (seg) {
      if (/^\s+$/.test(seg)) return seg;
      var m = seg.match(/^([^A-Za-z0-9'-]*)([A-Za-z0-9'-]+)([^A-Za-z0-9'-]*)$/);
      if (!m) return esc(seg);
      var lead = m[1], core = m[2], trail = m[3];
      var clean = core.toLowerCase();
      var isGloss = Boolean(gloss[clean]);
      return esc(lead) + '<span class="rl-token' + (isGloss ? ' is-gloss' : '') + '" role="button" tabindex="0" data-rl-word="' + esc(clean) + '">' + esc(core) + '</span>' + esc(trail);
    }).join("");
  }

  function renderReader(article) {
    var root = document.getElementById("readingLabContainer");
    if (!root) return;
    activeArticle = article;
    var savedMap = safeJson(SAVED_WORDS_KEY, {});

    var parasHtml = (article.paragraphs || []).map(function (p, idx) {
      return (
        '<div class="rl-para-block">' +
          '<div class="rl-para-tools">' +
            '<span class="rl-para-num">ย่อหน้า ' + (idx + 1) + '</span>' +
            '<button type="button" class="btn btn-outline btn-xs" data-rl-listen="' + idx + '">ฟังย่อหน้านี้</button>' +
          '</div>' +
          '<p class="rl-en-text">' + tokenizeParagraph(p.en, article) + '</p>' +
          (showThai ? '<p class="rl-th-text">' + esc(p.th) + '</p>' : '') +
        '</div>'
      );
    }).join("");

    var popoverHtml = selectedWord
      ? '<div class="rl-word-bar">' +
          '<div class="rl-word-info">' +
            '<strong>' + esc(selectedWord.word) + '</strong>' +
            (selectedWord.pos ? '<span class="rl-pos">' + esc(selectedWord.pos) + '</span>' : '') +
            (selectedWord.ph ? '<span class="muted">/' + esc(selectedWord.ph) + '/</span>' : '') +
            '<p>' + esc(selectedWord.th) + '</p>' +
          '</div>' +
          '<div class="rl-word-actions">' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnRlSpeakWord">ฟังเสียง</button>' +
            '<button type="button" class="btn btn-primary btn-xs" id="btnRlSaveWord">' +
              (savedMap[selectedWord.word] ? 'เซฟแล้ว' : '+ เซฟคำศัพท์') +
            '</button>' +
          '</div>' +
        '</div>'
      : '<div class="rl-word-hint">แตะคำที่มีเส้นประใต้คำ (หรือคำไหนก็ได้) เพื่อดูคำแปลและฟังเสียง</div>';

    var answeredCount = 0;
    var correctCount = 0;
    var qsHtml = (article.questions || []).map(function (q, qIdx) {
      var picked = typeof quizAnswers[qIdx] === "number" ? quizAnswers[qIdx] : -1;
      if (picked !== -1) {
        answeredCount += 1;
        if (picked === q.ans) correctCount += 1;
      }
      var order = getOptionOrder(article.id, qIdx, q.opts.length);
      var optsHtml = order.map(function (origIdx) {
        var o = q.opts[origIdx];
        var cls = "gh-drill-opt";
        if (picked !== -1) {
          if (origIdx === q.ans) cls += " is-correct";
          else if (origIdx === picked) cls += " is-wrong";
        }
        return '<button type="button" class="' + cls + '" data-rl-q="' + qIdx + '" data-rl-o="' + origIdx + '"' + (picked !== -1 ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join("");
      return (
        '<div class="gh-drill-q">' +
          '<p>' + (qIdx + 1) + '. ' + esc(q.q) + '</p>' +
          '<div class="gh-drill-opts">' + optsHtml + '</div>' +
          (picked !== -1 ? '<small class="gh-drill-exp">' + (picked === q.ans ? 'ถูกต้อง: ' : 'เฉลย: ') + esc(q.exp) + '</small>' : '') +
        '</div>'
      );
    }).join("");

    var totalQs = article.questions.length;
    var passNeed = Math.max(1, Math.ceil(totalQs * 0.66));
    var allAnswered = answeredCount === totalQs;
    var quizPassed = allAnswered && correctCount >= passNeed;

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnRlBackHub">กลับรายการบทความ</button>' +
          '<div class="rl-top-right">' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnRlToggleTh">' + (showThai ? 'ซ่อนคำแปลไทย' : 'ดูคำแปลไทย') + '</button>' +
            '<span class="wl-level-pill is-' + esc(article.level.toLowerCase()) + '">' + esc(article.level) + '</span>' +
          '</div>' +
        '</div>' +
        '<article class="rl-article-card">' +
          '<h2>' + esc(article.title) + '</h2>' +
          '<p class="muted rl-article-sub">' + esc(article.titleTh) + '</p>' +
          popoverHtml +
          parasHtml +
        '</article>' +
        '<div class="rl-quiz-card">' +
          '<div class="gh-drill-head">' +
            '<strong>คำถามจับใจความ (' + totalQs + ' ข้อ)</strong>' +
            (allAnswered ? '<span class="gh-drill-score">ได้ ' + correctCount + '/' + totalQs + (quizPassed ? ' • ผ่านแล้ว' : ' • ต้องถูก ≥ ' + passNeed + ' ข้อ') + '</span>' : '') +
          '</div>' +
          qsHtml +
          (allAnswered && !quizPassed
            ? '<div style="margin-top:12px;"><button type="button" class="btn btn-primary btn-sm" id="btnRlRetryQuiz">ลองทำควิซใหม่</button></div>'
            : '') +
        '</div>' +
      '</div>';

    document.getElementById("btnRlBackHub").addEventListener("click", renderHub);
    document.getElementById("btnRlToggleTh").addEventListener("click", function () {
      showThai = !showThai;
      renderReader(article);
    });

    root.querySelectorAll("[data-rl-listen]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-rl-listen"), 10);
        var para = article.paragraphs[idx];
        if (para && window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakEnglish === "function") {
          window.LINGO_AUDIO.speakEnglish(para.en);
        }
      });
    });

    root.querySelectorAll("[data-rl-word]").forEach(function (tok) {
      var pickWord = function () {
        var w = tok.getAttribute("data-rl-word");
        var prevY = window.scrollY || 0;
        selectedWord = lookupWord(w, article);
        renderReader(article);
        window.scrollTo(0, prevY);
      };
      tok.addEventListener("click", pickWord);
      tok.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          pickWord();
        }
      });
    });

    var spBtn = document.getElementById("btnRlSpeakWord");
    if (spBtn && selectedWord) {
      spBtn.addEventListener("click", function () {
        if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakEnglish === "function") {
          window.LINGO_AUDIO.speakEnglish(selectedWord.word, { slow: true });
        }
      });
    }

    var saveBtn = document.getElementById("btnRlSaveWord");
    if (saveBtn && selectedWord) {
      saveBtn.addEventListener("click", function () {
        var map = safeJson(SAVED_WORDS_KEY, {});
        if (map[selectedWord.word]) {
          delete map[selectedWord.word];
        } else {
          map[selectedWord.word] = {
            word: selectedWord.word,
            ph: selectedWord.ph || "",
            th: selectedWord.th || "",
            articleId: article.id,
            savedAt: Date.now()
          };
        }
        saveJson(SAVED_WORDS_KEY, map);
        renderReader(article);
      });
    }

    var retryBtn = document.getElementById("btnRlRetryQuiz");
    if (retryBtn) {
      retryBtn.addEventListener("click", function () {
        quizAnswers = {};
        renderReader(article);
      });
    }

    root.querySelectorAll("[data-rl-q]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qIdx = parseInt(btn.getAttribute("data-rl-q"), 10);
        var oIdx = parseInt(btn.getAttribute("data-rl-o"), 10);
        if (typeof quizAnswers[qIdx] === "number") return;
        quizAnswers[qIdx] = oIdx;

        var total = article.questions.length;
        var keys = Object.keys(quizAnswers);
        if (keys.length >= total) {
          var correct = 0;
          for (var qi = 0; qi < total; qi++) {
            if (quizAnswers[qi] === article.questions[qi].ans) correct += 1;
          }
          var need = Math.max(1, Math.ceil(total * 0.66));
          if (correct >= need) {
            var p = safeJson(PROGRESS_KEY, {});
            var already = Boolean(p[article.id] && p[article.id].done);
            p[article.id] = { done: true, updatedAt: Date.now() };
            saveJson(PROGRESS_KEY, p);
            if (!already && typeof window.__baklaeAddBonusXp === "function") {
              window.__baklaeAddBonusXp(20, "อ่านจบ: " + article.titleTh);
            }
            if (!already && window.BAKLAE_FX && typeof window.BAKLAE_FX.celebrate === "function") {
              window.BAKLAE_FX.celebrate({ grand: false });
            }
            if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
              window.BAKLAE_DAILY_PLAN.markStepDone("core");
            }
            if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.render === "function") {
              window.BAKLAE_DAILY_PLAN.render();
            }
          }
        }
        renderReader(article);
      });
    });
  }

  function open() {
    renderHub();
  }

  function stop() {
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.stopSpeaking === "function") {
      window.LINGO_AUDIO.stopSpeaking();
    }
  }

  window.BAKLAE_READING_LAB = {
    open: open,
    stop: stop
  };
})();
