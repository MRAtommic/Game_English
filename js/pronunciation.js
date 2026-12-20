(function () {
  var activeTab = "pairs"; // "phonics" | "pairs" | "matrix" | "shadow"
  var activePhonicsIdx = 0;
  var activePhonicsQuizIdx = 0;
  var phonicsQuizLocked = false;
  var activeGroupIdx = 0;
  var activeShadowIdx = 0;
  var quizTargetSide = null; // "left" | "right"
  var quizPair = null;
  var quizLocked = false;
  var showThai = true;
  var lastRenderLang = "";

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getAudio() {
    return window.LINGO_AUDIO || {
      speakEnglish: function () {},
      playCorrect: function () {},
      playWrong: function () {},
      playPop: function () {},
      isSpeechRecognitionSupported: function () { return false; },
      listenEnglishSpeech: function () {}
    };
  }

  // Word-by-word LCS alignment for Shadowing Studio
  function alignSpokenWords(targetText, spokenText) {
    var isZh = /[\u4e00-\u9fff]/.test(String(targetText || ""));
    var cleanList = function (s) {
      if (isZh) {
        return String(s || "").replace(/[，。！？、,.!?\s]/g, "").split("").filter(Boolean);
      }
      return String(s || "").toLowerCase().replace(/[^a-z0-9'\s]/g, " ").trim().split(/\s+/).filter(Boolean);
    };
    var rawDisplay = isZh ? cleanList(targetText) : String(targetText || "").trim().split(/\s+/).filter(Boolean);
    var tWords = cleanList(targetText);
    var sWords = cleanList(spokenText);
    var m = tWords.length;
    var n = sWords.length;

    if (!m) return { pct: 0, tokens: [] };

    var dp = [];
    for (var i = 0; i <= m; i++) {
      dp[i] = new Array(n + 1).fill(0);
    }
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        if (tWords[r - 1] === sWords[c - 1]) {
          dp[r][c] = dp[r - 1][c - 1] + 1;
        } else {
          dp[r][c] = Math.max(dp[r - 1][c], dp[r][c - 1]);
        }
      }
    }

    var matchedIdx = {};
    var ri = m;
    var ci = n;
    while (ri > 0 && ci > 0) {
      if (tWords[ri - 1] === sWords[ci - 1]) {
        matchedIdx[ri - 1] = true;
        ri -= 1;
        ci -= 1;
      } else if (dp[ri - 1][ci] >= dp[ri][ci - 1]) {
        ri -= 1;
      } else {
        ci -= 1;
      }
    }

    var matchedCount = Object.keys(matchedIdx).length;
    var tokens = rawDisplay.map(function (disp, idx) {
      return {
        display: disp,
        clean: tWords[idx] || disp,
        ok: Boolean(matchedIdx[idx])
      };
    });

    // Learner-friendly F1.4 score: kind to slight hesitations, blocks garbage stuffing!
    var recall = matchedCount / m;
    var precision = n ? (matchedCount / n) : 0;
    var beta2 = 1.96;
    var pct = (matchedCount && n) ? Math.min(100, Math.round((((1 + beta2) * precision * recall) / (beta2 * precision + recall)) * 100)) : 0;

    return {
      pct: pct,
      matched: matchedCount,
      total: m,
      tokens: tokens
    };
  }

  function render(opts) {
    var data = (window.LINGO_DATA && window.LINGO_DATA.PRONUNCIATION) || { minimalPairs: [], shadowingSentences: [] };
    var stage = $("pronLabStage");
    if (!stage) return;

    var audio = getAudio();
    var isZh = (audio && typeof audio.getTargetLang === "function") && audio.getTargetLang() === "zh";
    var tabPhonicsBtn = $("btnPronTabPhonics");
    var tabPairsBtn = $("btnPronTabPairs");
    var tabMatrixBtn = $("btnPronTabMatrix");
    var tabShadowBtn = $("btnPronTabShadow");
    if (tabPhonicsBtn) {
      tabPhonicsBtn.hidden = isZh;
      tabPhonicsBtn.classList.toggle("is-active", activeTab === "phonics" && !isZh);
    }
    if (isZh && activeTab === "phonics") activeTab = "pairs";
    if (tabPairsBtn) tabPairsBtn.classList.toggle("is-active", activeTab === "pairs");
    if (tabMatrixBtn) tabMatrixBtn.classList.toggle("is-active", activeTab === "matrix");
    if (tabShadowBtn) tabShadowBtn.classList.toggle("is-active", activeTab === "shadow");

    if (activeTab === "phonics") {
      renderPhonicsTab(stage, data, opts || {});
    } else if (activeTab === "pairs") {
      renderPairsTab(stage, data, opts || {});
    } else if (activeTab === "matrix") {
      renderMatrixTab(stage, data, opts || {});
    } else {
      renderShadowTab(stage, data, opts || {});
    }
  }

  function renderPhonicsTab(stage, data, opts) {
    var mods = data.phonicsModules || [];
    if (!mods.length) {
      stage.innerHTML = '<div class="pron-tip-box"><p class="muted">ยังไม่มีข้อมูล Phonics ในระบบ</p></div>';
      return;
    }
    if (activePhonicsIdx >= mods.length) activePhonicsIdx = 0;
    var mod = mods[activePhonicsIdx];
    var audio = getAudio();

    var pillsHtml = mods.map(function (m, idx) {
      return '<button type="button" class="pron-group-pill' + (idx === activePhonicsIdx ? " is-active" : "") + '" data-ph-mod="' + idx + '">' + escapeHtml(m.badge) + ": " + escapeHtml(m.title.split("(")[0].trim()) + '</button>';
    }).join("");

    var cardsHtml = (mod.cards || []).map(function (c, idx) {
      var blendRow = Array.isArray(c.blend) && c.blend.length
        ? '<div class="ph-blend-row">' + c.blend.map(function (ch) { return '<span class="ph-letter-chip">' + escapeHtml(ch) + '</span>'; }).join('<span class="ph-plus">+</span>') + '<span class="ph-plus">=</span><strong>' + escapeHtml(c.example) + '</strong></div>'
        : '<div class="ph-card-ex"><strong>' + escapeHtml(c.example) + '</strong> <span>' + escapeHtml(c.exampleTh || "") + '</span></div>';
      return (
        '<button type="button" class="ph-sound-card" data-ph-speak="' + idx + '">' +
          '<div class="ph-card-top">' +
            '<span class="ph-symbol">' + escapeHtml(c.symbol) + '</span>' +
            '<span class="ph-sound-th">' + escapeHtml(c.soundTh || "") + '</span>' +
          '</div>' +
          blendRow +
          '<div class="ph-card-tip">' + escapeHtml(c.tip || "") + '</div>' +
        '</button>'
      );
    }).join("");

    var quizzes = mod.quizzes || [];
    var quizHtml = "";
    if (quizzes.length) {
      if (activePhonicsQuizIdx >= quizzes.length) activePhonicsQuizIdx = 0;
      var q = quizzes[activePhonicsQuizIdx];
      var choicesHtml = (q.choices || []).map(function (ch, ci) {
        return '<button type="button" class="pron-quiz-opt" data-ph-qopt="' + ci + '">' + escapeHtml(ch) + '</button>';
      }).join("");
      quizHtml =
        '<div class="pron-quiz-card ph-quiz-card">' +
          '<div class="pron-quiz-head">' +
            '<strong>ทดสอบฟังแล้วเลือกคำที่อ่านถูก (' + (activePhonicsQuizIdx + 1) + '/' + quizzes.length + ')</strong>' +
            '<span class="muted">ฟังเสียงแล้วกดคำที่ตรง</span>' +
          '</div>' +
          '<div class="pron-quiz-btns">' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnPhQuizPlay">ฟังเสียงโจทย์</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btnPhQuizSlow">ฟังช้า 0.7x</button>' +
          '</div>' +
          '<div class="pron-quiz-choices">' + choicesHtml + '</div>' +
          '<div class="pron-quiz-fb" id="phQuizFb" hidden></div>' +
        '</div>';
    }

    stage.innerHTML =
      '<div class="pron-group-pills">' + pillsHtml + '</div>' +
      '<div class="pron-tip-box">' +
        '<strong>' + escapeHtml(mod.title) + '</strong>' +
        '<p>' + escapeHtml(mod.tip || mod.subtitle || "") + '</p>' +
      '</div>' +
      '<div class="ph-cards-grid">' + cardsHtml + '</div>' +
      quizHtml;

    stage.querySelectorAll("[data-ph-mod]").forEach(function (btn) {
      btn.onclick = function () {
        activePhonicsIdx = Number(btn.getAttribute("data-ph-mod")) || 0;
        activePhonicsQuizIdx = 0;
        phonicsQuizLocked = false;
        render(opts);
      };
    });

    stage.querySelectorAll("[data-ph-speak]").forEach(function (btn) {
      btn.onclick = function () {
        var ci = Number(btn.getAttribute("data-ph-speak")) || 0;
        var card = mod.cards[ci];
        if (!card) return;
        btn.classList.add("is-playing");
        setTimeout(function () { btn.classList.remove("is-playing"); }, 650);
        if (Array.isArray(card.blend) && card.blend.length && typeof audio.speakSequence === "function") {
          var seq = card.blend.map(function (ch) { return { text: ch, lang: "en", slow: true }; });
          seq.push({ text: card.example, lang: "en", slow: false });
          audio.speakSequence(seq, { pauseMs: 260 });
        } else if (typeof audio.speakEnglish === "function") {
          audio.speakEnglish(card.example, false);
        }
      };
    });

    if (quizzes.length) {
      var curQ = quizzes[activePhonicsQuizIdx];
      if ($("btnPhQuizPlay")) $("btnPhQuizPlay").onclick = function () { audio.speakEnglish(curQ.target, false); };
      if ($("btnPhQuizSlow")) $("btnPhQuizSlow").onclick = function () { audio.speakEnglish(curQ.target, true); };

      stage.querySelectorAll("[data-ph-qopt]").forEach(function (btn) {
        btn.onclick = function () {
          if (phonicsQuizLocked) return;
          var pick = Number(btn.getAttribute("data-ph-qopt"));
          var ok = pick === curQ.answer;
          phonicsQuizLocked = true;
          btn.classList.add(ok ? "is-correct" : "is-wrong");
          if (!ok) {
            var rightBtn = stage.querySelector('[data-ph-qopt="' + curQ.answer + '"]');
            if (rightBtn) rightBtn.classList.add("is-correct");
            audio.playWrong();
          } else {
            audio.playCorrect();
            if (opts && typeof opts.onReward === "function") opts.onReward(2);
          }
          var fb = $("phQuizFb");
          if (fb) {
            fb.hidden = false;
            fb.className = "pron-quiz-fb " + (ok ? "is-ok" : "is-bad");
            fb.innerHTML = '<span>' + (ok ? "ถูกต้อง! " : "ยังไม่ถูก — คำที่ถูกคือ <strong>" + escapeHtml(curQ.target) + "</strong> · ") + escapeHtml(curQ.hint || "") + '</span> <button type="button" class="btn btn-soft btn-xs" id="btnPhQuizNext">ข้อถัดไป ›</button>';
            if ($("btnPhQuizNext")) {
              $("btnPhQuizNext").onclick = function () {
                activePhonicsQuizIdx = (activePhonicsQuizIdx + 1) % quizzes.length;
                phonicsQuizLocked = false;
                render(opts);
                if (typeof audio.speakEnglish === "function") {
                  audio.speakEnglish(quizzes[activePhonicsQuizIdx].target, false);
                }
              };
            }
          }
        };
      });
    }
  }

  var ZH_TONE_GROUPS = [
    { base: "ma", label: "พื้นฐาน 4 เสียง (ma)", cells: [
      { word: "妈", py: "mā", th: "มาาา (เสียง 1 สูงเรียบ)", mean: "แม่", tone: 1 },
      { word: "麻", py: "má", th: "หมา? (เสียง 2 ขึ้นสูง)", mean: "งา/ชา", tone: 2 },
      { word: "马", py: "mǎ", th: "หม่า (เสียง 3 ต่ำตวัด)", mean: "ม้า", tone: 3 },
      { word: "骂", py: "mà", th: "ม่า! (เสียง 4 ตกแรง)", mean: "ด่า", tone: 4 }
    ]},
    { base: "tang", label: "เสียงที่ใช้จริงในร้านอาหาร (tang)", cells: [
      { word: "汤", py: "tāng", th: "ทัง (เสียง 1)", mean: "น้ำซุป", tone: 1 },
      { word: "糖", py: "táng", th: "ถัง (เสียง 2)", mean: "น้ำตาล", tone: 2 },
      { word: "躺", py: "tǎng", th: "ถั่ง (เสียง 3)", mean: "นอนเอน", tone: 3 },
      { word: "烫", py: "tàng", th: "ทั่ง (เสียง 4)", mean: "ร้อนลวก", tone: 4 }
    ]},
    { base: "initials", label: "พยัญชนะปราบเซียน (j/q/x • zh/ch/sh • z/c/s)", cells: [
      { word: "家", py: "jiā", th: "เจีย (j ยิ้มไม่พ่นลม)", mean: "บ้าน", tone: 1 },
      { word: "请", py: "qǐng", th: "ฉิ่ง (q ยิ้มพ่นลมแรง)", mean: "เชิญ", tone: 3 },
      { word: "谢谢", py: "xièxie", th: "เซี่ย เสีย (x ยิ้มเบา)", mean: "ขอบคุณ", tone: 4 },
      { word: "去", py: "qù", th: "ชวี่ (สระ ü ปากจู๋)", mean: "ไป", tone: 4 },
      { word: "是", py: "shì", th: "ซื่อ (sh ม้วนลิ้น)", mean: "เป็น/ใช่", tone: 4 },
      { word: "四", py: "sì", th: "ซื่อ (s ลิ้นตรง)", mean: "เลข 4", tone: 4 }
    ]}
  ];

  var EN_PHONICS_GROUPS = [
    { label: "สระสั้น A E I O U (ออกเสียงสั้นกระชับ)", cells: [
      { word: "Cat", py: "/æ/", th: "แคท (แอ สั้น)", mean: "แมว", tone: 1 },
      { word: "Pen", py: "/e/", th: "เพน (เอ สั้น)", mean: "ปากกา", tone: 2 },
      { word: "Sit", py: "/ɪ/", th: "ซิท (อิ สั้น)", mean: "นั่ง", tone: 3 },
      { word: "Hot", py: "/ɒ/", th: "ฮอท (เอาะ สั้น)", mean: "ร้อน", tone: 4 },
      { word: "Cup", py: "/ʌ/", th: "คัพ (อะ สั้น)", mean: "ถ้วย", tone: 1 }
    ]},
    { label: "พยัญชนะปราบเซียน R / L / V / W / TH", cells: [
      { word: "Right", py: "/r/", th: "ไรท์ (ห่อลิ้นไม่แตะ)", mean: "ขวา/ถูก", tone: 1 },
      { word: "Light", py: "/l/", th: "ไลท์ (ปลายลิ้นแตะ)", mean: "แสงไฟ", tone: 2 },
      { word: "Very", py: "/v/", th: "เว-รี่ (ฟันบนแตะปากล่าง)", mean: "มาก", tone: 4 },
      { word: "Think", py: "/θ/", th: "ธิงค์ (แลบลิ้นนิดๆ)", mean: "คิด", tone: 3 }
    ]}
  ];

  function renderMatrixTab(stage, data) {
    var audio = getAudio();
    var isZh = Boolean(audio && typeof audio.getTargetLang === "function" && audio.getTargetLang() === "zh") ||
      (data && Array.isArray(data.minimalPairs) && data.minimalPairs.some(function (g) { return /[\u4e00-\u9fff]/.test(JSON.stringify(g)); }));
    var groups = isZh ? ZH_TONE_GROUPS : EN_PHONICS_GROUPS;

    var html =
      '<div class="pron-tip-box">' +
        '<strong>' + (isZh ? "ตารางเทียบ 4 เสียงวรรณยุกต์จีน & พยัญชนะปราบเซียน (แตะฟังเสียงจริงได้เลย)" : "ตาราง Phonics พื้นฐาน (แตะฟังเสียงจริงได้เลย)") + "</strong>" +
        '<p>' + (isZh ? "ลองกดฟังเสียง 1 → 2 → 3 → 4 เรียงต่อกันจะแยกโทนเสียงออกทันที! กดปุ่มข้างล่างฟังซ้ำกี่รอบก็ได้" : "แตะคำตัวอย่างเพื่อฟังเสียงสระและพยัญชนะที่คนไทยมักออกเสียงสลับกัน") + "</p>" +
      "</div>";

    groups.forEach(function (grp) {
      html += '<div class="pron-matrix-group"><h3 class="pron-matrix-title">' + escapeHtml(grp.label) + '</h3><div class="pron-matrix-grid">';
      grp.cells.forEach(function (cell) {
        html +=
          '<button type="button" class="pron-matrix-cell tone-card-' + cell.tone + '" data-matrix-speak="' + escapeHtml(cell.word) + '">' +
            '<strong class="pron-matrix-word">' + escapeHtml(cell.word) + "</strong>" +
            '<span class="pron-matrix-py tone-' + cell.tone + '">' + escapeHtml(cell.py) + "</span>" +
            '<span class="pron-matrix-th">' + escapeHtml(cell.th) + "</span>" +
            '<span class="pron-matrix-mean">' + escapeHtml(cell.mean) + "</span>" +
          "</button>";
      });
      html += "</div></div>";
    });

    stage.innerHTML = html;
    stage.querySelectorAll("[data-matrix-speak]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var txt = btn.getAttribute("data-matrix-speak");
        audio.speakEnglish(txt, false);
        stage.querySelectorAll(".pron-matrix-cell.is-playing").forEach(function (el) { el.classList.remove("is-playing"); });
        btn.classList.add("is-playing");
      });
    });
  }

  function renderPairsTab(stage, data, opts) {
    var audio = getAudio();
    var groups = data.minimalPairs || [];
    if (!groups.length) return;
    if (activeGroupIdx >= groups.length) activeGroupIdx = 0;
    var grp = groups[activeGroupIdx];

    var pillsHtml = groups.map(function (g, idx) {
      return '<button type="button" class="pron-group-pill' + (idx === activeGroupIdx ? " is-active" : "") + '" data-gidx="' + idx + '">' + escapeHtml(g.title.split("(")[0].trim()) + "</button>";
    }).join("");

    var fmtPhon = function (obj) {
      if (!obj) return "";
      if (obj.pinyin && obj.phoneticTh) return obj.pinyin + " • " + obj.phoneticTh;
      return obj.pinyin || obj.phoneticTh || "";
    };

    var rowsHtml = grp.pairs.map(function (p) {
      return (
        '<div class="pron-pair-row">' +
        '<button type="button" class="pron-word-card" data-speak="' + escapeHtml(p.left.word) + '">' +
          '<strong class="pron-en">' + escapeHtml(p.left.word) + "</strong>" +
          (!opts.hidePhonetics ? '<span class="pron-phon">' + escapeHtml(fmtPhon(p.left)) + "</span>" : "") +
          (showThai ? '<span class="pron-th">' + escapeHtml(p.left.meaningTh) + "</span>" : "") +
        "</button>" +
        '<span class="pron-vs">VS</span>' +
        '<button type="button" class="pron-word-card" data-speak="' + escapeHtml(p.right.word) + '">' +
          '<strong class="pron-en">' + escapeHtml(p.right.word) + "</strong>" +
          (!opts.hidePhonetics ? '<span class="pron-phon">' + escapeHtml(fmtPhon(p.right)) + "</span>" : "") +
          (showThai ? '<span class="pron-th">' + escapeHtml(p.right.meaningTh) + "</span>" : "") +
        "</button>" +
        "</div>"
      );
    }).join("");

    quizPair = grp.pairs[Math.floor(Math.random() * grp.pairs.length)];
    quizTargetSide = Math.random() < 0.5 ? "left" : "right";
    quizLocked = false;

    stage.innerHTML =
      '<div class="pron-group-pills" id="pronGroupPills">' + pillsHtml + "</div>" +
      '<div class="pron-tip-box">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">' +
          '<strong>วิธีวางลิ้นและปาก (' + escapeHtml(grp.title) + ')</strong>' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnPronToggleThPairs">' + (showThai ? "ปิดแปลไทย" : "เปิดแปลไทย") + "</button>" +
        "</div>" +
        "<p>" + escapeHtml(grp.tipTh) + "</p>" +
      "</div>" +
      '<div class="pron-pairs-list" id="pronPairsList">' + rowsHtml + "</div>" +
      '<div class="pron-quiz-card">' +
        '<div class="pron-quiz-head">' +
          "<strong>ทดสอบแยกเสียง: ฟังแล้วเดาว่าได้ยินคำไหน</strong>" +
          '<div class="pron-quiz-btns">' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnPronPlayQuiz">ฟังเสียงคำปริศนา</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btnPronPlayQuizSlow">ฟังช้าๆ</button>' +
          "</div>" +
        "</div>" +
        '<div class="pron-quiz-choices" id="pronQuizChoices">' +
          '<button type="button" class="pron-quiz-opt" data-side="left">' + escapeHtml(quizPair.left.word) + (showThai ? " (" + escapeHtml(quizPair.left.meaningTh) + ")" : "") + "</button>" +
          '<button type="button" class="pron-quiz-opt" data-side="right">' + escapeHtml(quizPair.right.word) + (showThai ? " (" + escapeHtml(quizPair.right.meaningTh) + ")" : "") + "</button>" +
        "</div>" +
        '<div class="pron-quiz-fb" id="pronQuizFb" hidden></div>' +
      "</div>";

    if ($("btnPronToggleThPairs")) {
      $("btnPronToggleThPairs").addEventListener("click", function () {
        showThai = !showThai;
        render(opts);
      });
    }
    $("pronGroupPills").querySelectorAll(".pron-group-pill").forEach(function (b) {
      b.addEventListener("click", function () {
        activeGroupIdx = parseInt(b.getAttribute("data-gidx"), 10) || 0;
        render(opts);
      });
    });

    $("pronPairsList").querySelectorAll("[data-speak]").forEach(function (card) {
      card.addEventListener("click", function () {
        audio.speakEnglish(card.getAttribute("data-speak"), false);
      });
    });

    $("btnPronPlayQuiz").addEventListener("click", function () {
      var targetWord = quizTargetSide === "left" ? quizPair.left.word : quizPair.right.word;
      audio.speakEnglish(targetWord, false);
    });
    $("btnPronPlayQuizSlow").addEventListener("click", function () {
      var targetWord = quizTargetSide === "left" ? quizPair.left.word : quizPair.right.word;
      audio.speakEnglish(targetWord, true);
    });

    $("pronQuizChoices").querySelectorAll(".pron-quiz-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (quizLocked) return;
        quizLocked = true;
        var chosen = btn.getAttribute("data-side");
        var ok = chosen === quizTargetSide;
        var targetObj = quizTargetSide === "left" ? quizPair.left : quizPair.right;
        $("pronQuizChoices").querySelectorAll(".pron-quiz-opt").forEach(function (c) {
          if (c.getAttribute("data-side") === quizTargetSide) c.classList.add("is-correct");
          else if (c === btn && !ok) c.classList.add("is-wrong");
        });
        var fb = $("pronQuizFb");
        if (fb) {
          fb.hidden = false;
          fb.className = "pron-quiz-fb " + (ok ? "is-ok" : "is-bad");
          fb.innerHTML =
            "<span>" + (ok ? "หูดีมาก! ถูกต้อง: " : "คำที่ได้ยินคือ: ") + escapeHtml(targetObj.word) + " (" + escapeHtml(targetObj.meaningTh) + ")</span>" +
            '<button type="button" class="btn btn-outline btn-xs" id="btnPronNextQuiz">สุ่มคำถัดไป</button>';
          $("btnPronNextQuiz").addEventListener("click", function () { render(opts); });
        }
        if (ok) {
          audio.playCorrect();
          if (typeof opts.onRewardXp === "function") opts.onRewardXp(2);
        } else {
          audio.playWrong();
        }
      });
    });
  }

  function renderShadowTab(stage, data, opts) {
    var audio = getAudio();
    var list = data.shadowingSentences || [];
    if (!list.length) return;
    if (activeShadowIdx >= list.length) activeShadowIdx = 0;
    var item = list[activeShadowIdx];
    var supported = typeof audio.isSpeechRecognitionSupported === "function" && audio.isSpeechRecognitionSupported();

    stage.innerHTML =
      '<div class="shadow-card">' +
        '<div class="shadow-top">' +
          '<span class="shadow-badge">ระดับ: ' + escapeHtml(item.level) + " (" + (activeShadowIdx + 1) + "/" + list.length + ")</span>" +
          '<div class="shadow-nav">' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnPronToggleThShadow">' + (showThai ? "ปิดแปลไทย" : "เปิดแปลไทย") + "</button>" +
            '<button type="button" class="btn btn-outline btn-xs" id="btnShadowPrev">ก่อนหน้า</button>' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnShadowNext">ถัดไป</button>' +
          "</div>" +
        "</div>" +
        '<div class="shadow-tokens" id="shadowTokens"></div>' +
        (item.pinyin ? '<p class="shadow-th" style="color:var(--indigo-text);font-weight:700;margin-bottom:4px;">' + escapeHtml(item.pinyin) + (showThai && item.phoneticTh ? " (" + escapeHtml(item.phoneticTh) + ")" : "") + "</p>" : "") +
        (showThai ? '<p class="shadow-th">' + escapeHtml(item.th) + "</p>" : "") +
        '<div class="shadow-audio-row">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btnShadowListen">ฟังความเร็วปกติ</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btnShadowSlow">ฟังแบบช้าๆ</button>' +
        "</div>" +
        '<div class="shadow-mic-box">' +
          '<button type="button" class="mic-btn" id="btnShadowMic"' + (supported ? "" : " disabled") + ">" +
            (supported ? "กดแล้วพูดตามทั้งประโยค" : "เบราว์เซอร์นี้ยังไม่รองรับไมโครโฟน") +
          "</button>" +
          '<p class="shadow-status" id="shadowStatus">' +
            (supported ? "กดฟังก่อน แล้วพูดตาม — ระบบจะไฮไลต์สีเขียว/ส้มให้ทีละคำ (แตะคำสีส้มเพื่อฟังซ้ำได้)" : "กรุณาเปิดใน Chrome / Edge เพื่อใช้งานไมโครโฟน") +
          "</p>" +
        "</div>" +
      "</div>";

    function paintTokens(tokens) {
      var wrap = $("shadowTokens");
      if (!wrap) return;
      wrap.innerHTML = "";
      tokens.forEach(function (tok) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "shadow-word-chip" + (tok.ok === true ? " is-word-ok" : tok.ok === false ? " is-word-retry" : "");
        b.textContent = tok.display;
        b.title = "แตะเพื่อฟังคำว่า " + tok.clean;
        b.addEventListener("click", function () {
          audio.speakEnglish(tok.clean || tok.display, true);
        });
        wrap.appendChild(b);
      });
    }

    var isZhShadow = /[\u4e00-\u9fff]/.test(String(item.en || ""));
    paintTokens(
      (isZhShadow ? item.en.replace(/[，。！？、\s]/g, "").split("") : item.en.split(/\s+/)).map(function (w) {
        return { display: w, clean: isZhShadow ? w : w.replace(/[^a-zA-Z']/g, ""), ok: null };
      })
    );

    if ($("btnPronToggleThShadow")) {
      $("btnPronToggleThShadow").addEventListener("click", function () {
        showThai = !showThai;
        render(opts);
      });
    }
    $("btnShadowListen").addEventListener("click", function () { audio.speakEnglish(item.en, false); });
    $("btnShadowSlow").addEventListener("click", function () { audio.speakEnglish(item.en, true); });
    $("btnShadowPrev").addEventListener("click", function () {
      activeShadowIdx = (activeShadowIdx - 1 + list.length) % list.length;
      render(opts);
    });
    $("btnShadowNext").addEventListener("click", function () {
      activeShadowIdx = (activeShadowIdx + 1) % list.length;
      render(opts);
    });

    if (supported && $("btnShadowMic")) {
      $("btnShadowMic").addEventListener("click", function () {
        var btn = $("btnShadowMic");
        btn.classList.add("is-listening");
        btn.textContent = "กำลังฟังเสียงคุณ...";
        $("shadowStatus").textContent = "พูดประโยคด้านบนชัดๆ ได้เลยครับ...";
        audio.listenEnglishSpeech(
          function (alts) {
            btn.classList.remove("is-listening");
            btn.textContent = "กดพูดใหม่อีกครั้ง";
            var best = null;
            alts.forEach(function (alt) {
              var res = alignSpokenWords(item.en, alt);
              if (!best || res.pct > best.pct) {
                best = Object.assign({ heard: alt }, res);
              }
            });
            if (!best) return;
            paintTokens(best.tokens);
            if (best.pct >= 75) {
              audio.playCorrect();
              $("shadowStatus").textContent = 'ชัดเจน ' + best.pct + '%! ได้ยินว่า: "' + best.heard + '" (+3 XP)';
              if (typeof opts.onRewardXp === "function") opts.onRewardXp(3);
            } else {
              audio.playWrong();
              $("shadowStatus").textContent = 'ตรง ' + best.pct + '% (ได้ยินว่า: "' + best.heard + '") — แตะคำสีส้มเพื่อฟังเสียงช้าๆ แล้วลองพูดใหม่ได้!';
            }
          },
          function () {
            btn.classList.remove("is-listening");
            btn.textContent = "กดแล้วพูดตามทั้งประโยค";
            $("shadowStatus").textContent = "ไม่ได้ยินเสียงชัดเจน ลองขยับใกล้ไมค์แล้วกดพูดใหม่นะครับ";
          }
        );
      });
    }
  }

  function bindTabs(opts) {
    if ($("btnPronTabPhonics")) {
      $("btnPronTabPhonics").onclick = function () {
        activeTab = "phonics";
        phonicsQuizLocked = false;
        render(opts);
      };
    }
    if ($("btnPronTabPairs")) {
      $("btnPronTabPairs").onclick = function () {
        activeTab = "pairs";
        render(opts);
      };
    }
    if ($("btnPronTabMatrix")) {
      $("btnPronTabMatrix").onclick = function () {
        activeTab = "matrix";
        render(opts);
      };
    }
    if ($("btnPronTabShadow")) {
      $("btnPronTabShadow").onclick = function () {
        activeTab = "shadow";
        render(opts);
      };
    }
  }

  window.LINGO_PRONUNCIATION = {
    open: function (opts) {
      var audio = getAudio();
      var langNow = (audio && typeof audio.getTargetLang === "function") ? audio.getTargetLang() : "en";
      if (lastRenderLang && lastRenderLang !== langNow) {
        activeTab = "pairs";
        activeGroupIdx = 0;
        activeShadowIdx = 0;
      }
      lastRenderLang = langNow;
      bindTabs(opts || {});
      render(opts || {});
    },
    stop: function () {
      var audio = getAudio();
      if (audio && typeof audio.stopListening === "function") audio.stopListening();
      if (audio && typeof audio.stopSpeaking === "function") audio.stopSpeaking();
    },
    alignSpokenWords: alignSpokenWords
  };
})();
