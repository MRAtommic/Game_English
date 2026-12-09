(function () {
  var activeTab = "pairs"; // "pairs" | "shadow"
  var activeGroupIdx = 0;
  var activeShadowIdx = 0;
  var quizTargetSide = null; // "left" | "right"
  var quizPair = null;
  var quizLocked = false;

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

    return {
      pct: Math.round((matchedCount / m) * 100),
      matched: matchedCount,
      total: m,
      tokens: tokens
    };
  }

  function render(opts) {
    var data = (window.LINGO_DATA && window.LINGO_DATA.PRONUNCIATION) || { minimalPairs: [], shadowingSentences: [] };
    var stage = $("pronLabStage");
    if (!stage) return;

    var tabPairsBtn = $("btnPronTabPairs");
    var tabShadowBtn = $("btnPronTabShadow");
    if (tabPairsBtn) tabPairsBtn.classList.toggle("is-active", activeTab === "pairs");
    if (tabShadowBtn) tabShadowBtn.classList.toggle("is-active", activeTab === "shadow");

    if (activeTab === "pairs") {
      renderPairsTab(stage, data, opts || {});
    } else {
      renderShadowTab(stage, data, opts || {});
    }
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
          '<span class="pron-th">' + escapeHtml(p.left.meaningTh) + "</span>" +
        "</button>" +
        '<span class="pron-vs">VS</span>' +
        '<button type="button" class="pron-word-card" data-speak="' + escapeHtml(p.right.word) + '">' +
          '<strong class="pron-en">' + escapeHtml(p.right.word) + "</strong>" +
          (!opts.hidePhonetics ? '<span class="pron-phon">' + escapeHtml(fmtPhon(p.right)) + "</span>" : "") +
          '<span class="pron-th">' + escapeHtml(p.right.meaningTh) + "</span>" +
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
        '<strong>วิธีวางลิ้นและปาก (' + escapeHtml(grp.title) + ')</strong>' +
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
          '<button type="button" class="pron-quiz-opt" data-side="left">' + escapeHtml(quizPair.left.word) + " (" + escapeHtml(quizPair.left.meaningTh) + ")</button>" +
          '<button type="button" class="pron-quiz-opt" data-side="right">' + escapeHtml(quizPair.right.word) + " (" + escapeHtml(quizPair.right.meaningTh) + ")</button>" +
        "</div>" +
        '<div class="pron-quiz-fb" id="pronQuizFb" hidden></div>' +
      "</div>";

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
            '<button type="button" class="btn btn-outline btn-xs" id="btnShadowPrev">ก่อนหน้า</button>' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnShadowNext">ถัดไป</button>' +
          "</div>" +
        "</div>" +
        '<div class="shadow-tokens" id="shadowTokens"></div>' +
        (item.pinyin ? '<p class="shadow-th" style="color:var(--indigo-text);font-weight:700;margin-bottom:4px;">' + escapeHtml(item.pinyin) + (item.phoneticTh ? " (" + escapeHtml(item.phoneticTh) + ")" : "") + "</p>" : "") +
        '<p class="shadow-th">' + escapeHtml(item.th) + "</p>" +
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
    if ($("btnPronTabPairs")) {
      $("btnPronTabPairs").onclick = function () {
        activeTab = "pairs";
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
      bindTabs(opts || {});
      render(opts || {});
    },
    alignSpokenWords: alignSpokenWords
  };
})();
