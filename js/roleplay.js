(function () {
  "use strict";

  // Mode 1: Interactive Roleplay Simulator (v112)
  // Real multi-voice Neural audio + Live Web Speech mic recognition + 3-style replies + Baklae coaching
  var hooks = null;
  var activeScenario = null;
  var curTurnIdx = 0;
  var chatLog = [];
  var totalScore = 0;
  var completedCount = 0;
  var showHelp = true;
  var showOptionsPanel = true;
  var currentAudio = null;
  var recognition = null;
  var isListening = false;
  var lastMicResult = null;
  var STORAGE_KEY = "baklae_roleplay_progress_v1";

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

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

  function getScenarios() {
    var d = window.LINGO_DATA;
    return (d && Array.isArray(d.ROLEPLAY_SCENARIOS)) ? d.ROLEPLAY_SCENARIOS : [];
  }

  function stopAll() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (e) {}
      currentAudio = null;
    }
    if (recognition && isListening) {
      try { recognition.stop(); } catch (e) {}
      isListening = false;
    }
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.stopSpeaking === "function") {
      try { window.LINGO_AUDIO.stopSpeaking(); } catch (e) {}
    }
  }

  function playPartnerAudio(scenarioId, turnIndex, fallbackText, lang) {
    stopAll();
    var url = "assets/roleplay/audio/" + scenarioId + "-t" + (turnIndex + 1) + ".mp3";
    try {
      var a = new Audio(url);
      currentAudio = a;
      a.onerror = function () {
        if (currentAudio !== a) return;
        currentAudio = null;
        speakTts(fallbackText, lang);
      };
      var p = a.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          if (currentAudio === a) {
            currentAudio = null;
            speakTts(fallbackText, lang);
          }
        });
      }
    } catch (e) {
      speakTts(fallbackText, lang);
    }
  }

  function speakTts(text, lang) {
    if (!window.LINGO_AUDIO) return;
    if (lang === "zh" && typeof window.LINGO_AUDIO.speakChinese === "function") {
      window.LINGO_AUDIO.speakChinese(text, { rate: 0.92 });
    } else if (typeof window.LINGO_AUDIO.speakEnglish === "function") {
      window.LINGO_AUDIO.speakEnglish(text, { rate: 0.95 });
    }
  }

  function normalizeText(str, lang) {
    var s = String(str || "").toLowerCase();
    if (lang === "zh") {
      return s.replace(/[^\u4e00-\u9fff0-9]/g, "");
    }
    return s.replace(/[^a-z0-9\s']/g, " ").replace(/\s+/g, " ").trim();
  }

  var EN_STOPWORDS = {
    a: 1, an: 1, the: 1, i: 1, me: 1, my: 1, you: 1, your: 1, it: 1, is: 1, am: 1, are: 1,
    to: 1, of: 1, in: 1, on: 1, at: 1, for: 1, and: 1, or: 1, be: 1, do: 1, that: 1, this: 1,
    so: 1, very: 1, just: 1, with: 1
  };
  var ZH_STOPCHARS = {
    "的": 1, "了": 1, "我": 1, "你": 1, "您": 1, "他": 1, "她": 1, "们": 1,
    "是": 1, "在": 1, "吧": 1, "呀": 1, "啊": 1, "呢": 1, "吗": 1, "就": 1, "也": 1, "都": 1
  };

  function wordsRoughMatch(a, b) {
    if (a === b) return true;
    // Learner-friendly tolerance: minor plural/tense/contraction slip on 4+ letter words (e.g. want/wanted, bag/bags)
    if (a.length >= 4 && b.length >= 4) {
      if (a.indexOf(b) === 0 && a.length - b.length <= 2) return true;
      if (b.indexOf(a) === 0 && b.length - a.length <= 2) return true;
    }
    return false;
  }

  function lcsCount(targetArr, spokenArr, fuzzy) {
    var m = targetArr.length;
    var n = spokenArr.length;
    if (!m || !n) return 0;
    var dp = [];
    for (var i = 0; i <= m; i++) dp[i] = new Array(n + 1).fill(0);
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        var eq = fuzzy ? wordsRoughMatch(targetArr[r - 1], spokenArr[c - 1]) : (targetArr[r - 1] === spokenArr[c - 1]);
        dp[r][c] = eq ? dp[r - 1][c - 1] + 1 : Math.max(dp[r - 1][c], dp[r][c - 1]);
      }
    }
    return dp[m][n];
  }

  // Learner-friendly F1.4 score (favors recall so small accent slips pass, while blocking garbage stuffing!)
  function fBetaPct(matched, targetLen, spokenLen) {
    if (!matched || !targetLen || !spokenLen) return 0;
    var recall = matched / targetLen;
    var precision = matched / spokenLen;
    var beta2 = 1.96; // beta = 1.4
    var score = ((1 + beta2) * precision * recall) / (beta2 * precision + recall);
    return Math.max(0, Math.min(100, Math.round(score * 100)));
  }

  function scoreSpokenAgainstOptions(spoken, options, lang) {
    var normSpoken = normalizeText(spoken, lang);
    if (!normSpoken) return { bestOpt: options[0], pct: 0, passed: false, keywordHits: 0 };

    // Reject pure numbers/gibberish unless an option actually contains those digits
    var isPureDigits = /^\d+$/.test(normSpoken.replace(/\s+/g, ""));
    var bestPct = 0;
    var bestKwHits = 0;
    var bestPrec = 0;
    var bestOpt = options[0];

    options.forEach(function (opt) {
      var normTarget = normalizeText(opt.text, lang);
      if (!normTarget) return;
      if (isPureDigits && normTarget.indexOf(normSpoken.replace(/\s+/g, "")) === -1) return;

      var pct = 0;
      var kwHits = 0;
      var prec = 0;

      if (lang === "zh") {
        var tChars = normTarget.split("");
        var sChars = normSpoken.split("");
        var lcs = lcsCount(tChars, sChars, false);
        pct = fBetaPct(lcs, tChars.length, sChars.length);
        prec = sChars.length ? (lcs / sChars.length) : 0;
        var seen = {};
        tChars.forEach(function (c) {
          if (!ZH_STOPCHARS[c] && !seen[c]) {
            seen[c] = true;
            if (sChars.indexOf(c) !== -1) kwHits++;
          }
        });
      } else {
        var tWords = normTarget.split(" ").filter(Boolean);
        var sWords = normSpoken.split(" ").filter(Boolean);
        var lcsEn = lcsCount(tWords, sWords, true);
        pct = fBetaPct(lcsEn, tWords.length, sWords.length);
        prec = sWords.length ? (lcsEn / sWords.length) : 0;
        var seenW = {};
        tWords.forEach(function (w) {
          if (w.length >= 2 && !EN_STOPWORDS[w] && !seenW[w]) {
            seenW[w] = true;
            if (sWords.some(function (sw) { return wordsRoughMatch(w, sw); })) kwHits++;
          }
        });
      }

      if (pct > bestPct || (pct === bestPct && kwHits > bestKwHits)) {
        bestPct = pct;
        bestKwHits = kwHits;
        bestPrec = prec;
        bestOpt = opt;
      }
    });

    // Strict relevance + word-order + anti-stuffing gate, yet kind to Thai learner accents (48%+ & real keywords)
    var shortOption = normalizeText(bestOpt.text, lang).replace(/\s+/g, "").length <= (lang === "zh" ? 4 : 16);
    var minKw = shortOption ? 1 : 2;
    var passed = bestPct >= 48 && bestKwHits >= minKw && bestPrec >= 0.35;

    return {
      bestOpt: bestOpt,
      pct: Math.max(0, Math.min(100, bestPct)),
      passed: passed,
      keywordHits: bestKwHits
    };
  }

  function renderHub() {
    stopAll();
    activeScenario = null;
    var root = $("roleplayRoot");
    if (!root) return;

    var curLang = hooks && typeof hooks.getTargetLang === "function" ? hooks.getTargetLang() : "en";
    var isZh = curLang === "zh";
    var list = getScenarios().filter(function (s) { return s.lang === curLang; });
    var prog = loadProgress();
    var doneCount = list.filter(function (s) { return prog[s.id] && prog[s.id].done; }).length;

    root.innerHTML =
      '<div class="studio-wrap">' +
        '<div class="studio-topbar">' +
          '<button class="btn btn-outline btn-xs studio-back-btn" id="btnRpBackHome" type="button">' +
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
            '<span>หน้าหลัก</span>' +
          '</button>' +
          '<span class="studio-counter">ฝึกแล้ว ' + doneCount + " / " + list.length + " สถานการณ์</span>" +
        "</div>" +
        '<div class="studio-hero is-rp">' +
          '<span class="studio-kicker">' + (isZh ? "ซ้อมพูดจีนโต้ตอบจริง • เสียง Neural" : "ซ้อมคุยอังกฤษโต้ตอบจริง • กดไมค์พูดได้") + "</span>" +
          "<h1>" + (isZh ? "จำลองบทสนทนาภาษาจีน (情景对话)" : "จำลองบทสนทนาโต้ตอบจริง") + "</h1>" +
          '<p class="muted">' + (isZh
            ? "ฟังเจ้าของภาษาพูดจริง แล้วกดไมค์พูดโต้ตอบหรือเลือกสไตล์คำตอบ พร้อมพินอินและคำแนะนำจากบักแหล่"
            : "ฝึกโต้ตอบในสถานการณ์จริง กดไมค์พูดตอบเองหรือเลือกตอบ 3 สไตล์ พร้อมฟังเสียงเจ้าของภาษาและคำแนะนำจากบักแหล่") +
          "</p>" +
        "</div>" +
        '<div class="studio-cards-grid">' +
          list.map(function (sc) {
            var p = prog[sc.id];
            var isDone = Boolean(p && p.done);
            var best = p && p.bestScore ? p.bestScore : 0;
            return (
              '<article class="studio-card" style="--st-accent:' + escapeHtml(sc.accent) + '">' +
                '<div class="studio-card-top">' +
                  '<span class="studio-level-pill">' + escapeHtml(sc.level) + "</span>" +
                  (isDone ? '<span class="studio-done-pill">ผ่านแล้ว ' + best + "%</span>" : '<span class="studio-meta-pill">' + sc.turns.length + " รอบโต้ตอบ</span>") +
                "</div>" +
                '<h2>' + escapeHtml(sc.titleEn) + "</h2>" +
                '<p class="studio-card-th">' + escapeHtml(sc.titleTh) + "</p>" +
                '<p class="studio-card-desc muted">' + escapeHtml(sc.settingTh) + "</p>" +
                '<div class="studio-card-partner">คู่สนทนา: <strong>' + escapeHtml(sc.partnerName) + "</strong> (" + escapeHtml(sc.partnerRole) + ")</div>" +
                '<button type="button" class="btn btn-primary btn-sm studio-card-btn" data-open-rp="' + escapeHtml(sc.id) + '">' +
                  (isDone ? "ซ้อมโต้ตอบอีกรอบ" : "เริ่มคุยสถานการณ์นี้") +
                "</button>" +
              "</article>"
            );
          }).join("") +
        "</div>" +
      "</div>";

    $("btnRpBackHome").addEventListener("click", function () {
      stopAll();
      if (hooks && typeof hooks.goHome === "function") hooks.goHome();
    });
    root.querySelectorAll("[data-open-rp]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        startScenario(btn.getAttribute("data-open-rp"));
      });
    });
  }

  function startScenario(id) {
    var found = getScenarios().find(function (s) { return s.id === id; });
    if (!found) return;
    stopAll();
    activeScenario = found;
    curTurnIdx = 0;
    chatLog = [];
    totalScore = 0;
    completedCount = 0;
    lastMicResult = null;
    pushPartnerTurn(0);
    renderSession();
  }

  function pushPartnerTurn(idx) {
    var turn = activeScenario.turns[idx];
    if (!turn) return;
    chatLog.push({
      who: "partner",
      turnIdx: idx,
      text: turn.partnerText,
      pinyin: turn.partnerPinyin || "",
      th: turn.partnerTh
    });
    playPartnerAudio(activeScenario.id, idx, turn.partnerText, activeScenario.lang);
  }

  function submitUserReply(opt, spokenText, spokenScore) {
    if (!activeScenario) return;
    stopAll();
    var earned = typeof spokenScore === "number" ? spokenScore : (opt.score || 90);
    totalScore += earned;
    completedCount += 1;
    lastMicResult = null;

    chatLog.push({
      who: "user",
      text: spokenText || opt.text,
      pinyin: spokenText ? "" : (opt.pinyin || ""),
      th: opt.th,
      tip: opt.tip,
      style: spokenText ? ("พูดด้วยไมค์ • แม่น " + earned + "%") : opt.style,
      score: earned
    });

    if (window.LINGO_AUDIO && window.LINGO_AUDIO.playCorrect) {
      window.LINGO_AUDIO.playCorrect();
    }

    curTurnIdx += 1;
    if (curTurnIdx < activeScenario.turns.length) {
      renderSession();
      setTimeout(function () {
        if (!activeScenario || curTurnIdx >= activeScenario.turns.length) return;
        pushPartnerTurn(curTurnIdx);
        renderSession();
      }, 650);
    } else {
      finishScenario();
    }
  }

  function finishScenario() {
    var avg = Math.round(totalScore / Math.max(1, completedCount));
    var prog = loadProgress();
    var prev = prog[activeScenario.id];
    var xp = (prev && prev.done) ? 12 : 25;
    prog[activeScenario.id] = {
      done: true,
      bestScore: Math.max(avg, (prev && prev.bestScore) || 0),
      updatedAt: Date.now()
    };
    saveProgress(prog);
    if (hooks && typeof hooks.awardXp === "function") {
      hooks.awardXp(xp, "ซ้อม Roleplay: " + activeScenario.titleTh);
    }
    renderSession(avg, xp);
  }

  function startMicListening() {
    if (!activeScenario || curTurnIdx >= activeScenario.turns.length) return;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      lastMicResult = { error: "เบราว์เซอร์นี้ไม่รองรับไมค์พูดอัตโนมัติ — แตะเลือกสไตล์คำตอบด้านล่างได้เลยครับ" };
      renderSession();
      return;
    }
    stopAll();
    var rec = new SR();
    recognition = rec;
    rec.lang = activeScenario.lang === "zh" ? "zh-CN" : "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    isListening = true;
    lastMicResult = null;
    renderSession();

    rec.onresult = function (ev) {
      isListening = false;
      var spoken = (ev.results && ev.results[0] && ev.results[0][0]) ? ev.results[0][0].transcript : "";
      var turn = activeScenario.turns[curTurnIdx];
      var match = scoreSpokenAgainstOptions(spoken, turn.options, activeScenario.lang);
      if (!match.passed) {
        if (window.LINGO_AUDIO && window.LINGO_AUDIO.playWrong) {
          window.LINGO_AUDIO.playWrong();
        }
        lastMicResult = {
          error: 'ยังไม่ตรงกับสถานการณ์ครับ (ความตรง ' + match.pct + '%) — ระบบได้ยินว่า "' + spoken + '" ลองพูดให้ตรงภารกิจ "' + turn.goalTh + '" หรือกดฟังตัวอย่างก่อนพูดใหม่นะครับ!'
        };
        renderSession();
        return;
      }
      submitUserReply(match.bestOpt, spoken, match.pct);
    };
    rec.onerror = function (ev) {
      isListening = false;
      lastMicResult = { error: ev && ev.error === "not-allowed" ? "กรุณาอนุญาตการใช้ไมโครโฟนในเบราว์เซอร์ก่อนนะครับ" : "ไม่ได้ยินเสียงพูด ลองกดไมค์พูดอีกครั้ง หรือแตะเลือกคำตอบด้านล่างได้เลยครับ" };
      renderSession();
    };
    rec.onend = function () {
      if (isListening) {
        isListening = false;
        renderSession();
      }
    };
    try {
      rec.start();
    } catch (e) {
      isListening = false;
      renderSession();
    }
  }

  function renderSession(finalAvg, xpAwarded) {
    var root = $("roleplayRoot");
    if (!root || !activeScenario) return;
    var isFinished = typeof finalAvg === "number";
    var totalTurns = activeScenario.turns.length;
    var curTurn = !isFinished ? activeScenario.turns[curTurnIdx] : null;
    var pct = Math.min(100, Math.round((completedCount / totalTurns) * 100));

    var chatHtml = chatLog.map(function (msg, i) {
      if (msg.who === "partner") {
        return (
          '<div class="rp-msg is-partner">' +
            '<div class="rp-avatar" aria-hidden="true">' + escapeHtml(activeScenario.partnerName.slice(0, 1)) + "</div>" +
            '<div class="rp-bubble">' +
              '<div class="rp-bubble-head">' +
                '<strong>' + escapeHtml(activeScenario.partnerName) + "</strong>" +
                '<button type="button" class="rp-replay-btn" data-rp-replay="' + msg.turnIdx + '" aria-label="ฟังซ้ำ">' +
                  '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>' +
                  '<span>ฟังซ้ำ</span>' +
                "</button>" +
              "</div>" +
              '<p class="rp-text">' + escapeHtml(msg.text) + "</p>" +
              (showHelp && msg.pinyin ? '<p class="rp-pinyin">' + escapeHtml(msg.pinyin) + "</p>" : "") +
              (showHelp && msg.th ? '<p class="rp-th">' + escapeHtml(msg.th) + "</p>" : "") +
            "</div>" +
          "</div>"
        );
      }
      return (
        '<div class="rp-msg is-user">' +
          '<div class="rp-bubble">' +
            '<div class="rp-bubble-head">' +
              '<span class="rp-style-chip">' + escapeHtml(msg.style || "คำตอบของคุณ") + "</span>" +
            "</div>" +
            '<p class="rp-text">' + escapeHtml(msg.text) + "</p>" +
            (showHelp && msg.pinyin ? '<p class="rp-pinyin">' + escapeHtml(msg.pinyin) + "</p>" : "") +
            (msg.tip ? '<div class="rp-coach-tip"><strong>บักแหล่แนะนำ:</strong> ' + escapeHtml(msg.tip) + "</div>" : "") +
          "</div>" +
        "</div>"
      );
    }).join("");

    var replyPanelHtml = "";
    if (isFinished) {
      replyPanelHtml =
        '<div class="rp-finish-card">' +
          '<span class="studio-kicker">จบการสนทนา • +' + xpAwarded + " XP</span>" +
          '<h3>ความธรรมชาติเฉลี่ย ' + finalAvg + "%</h3>" +
          '<p class="muted">เยี่ยมมาก! คุณโต้ตอบสถานการณ์ "' + escapeHtml(activeScenario.titleTh) + '" ได้ครบทั้ง ' + totalTurns + " รอบ</p>" +
          '<div class="rp-finish-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" id="btnRpReplay">ซ้อมอีกรอบ</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnRpDoneHub">เลือกสถานการณ์อื่น</button>' +
          "</div>" +
        "</div>";
    } else if (curTurn) {
      replyPanelHtml =
        '<div class="rp-reply-dock">' +
          '<div class="rp-goal-bar">' +
            '<span class="rp-goal-label">ภารกิจรอบนี้:</span> ' +
            '<strong>' + escapeHtml(curTurn.goalTh) + "</strong>" +
          "</div>" +
          '<div class="rp-mic-row">' +
            '<button type="button" class="btn ' + (isListening ? "btn-danger" : "btn-primary") + ' btn-sm rp-mic-btn" id="btnRpMic">' +
              '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>' +
              '<span>' + (isListening ? "กำลังฟังเสียงพูด... (แตะเพื่อหยุด)" : "กดไมค์พูดโต้ตอบจริง") + "</span>" +
            "</button>" +
          "</div>" +
          (lastMicResult && lastMicResult.error ? '<p class="rp-mic-note">' + escapeHtml(lastMicResult.error) + "</p>" : "") +
          '<div class="rp-options-head">' +
            '<span>หรือแตะเลือกสไตล์คำตอบ</span>' +
            '<button type="button" class="rp-toggle-opts-btn" id="btnRpToggleOpts">' + (showOptionsPanel ? "ซ่อนโพย (ฝึกพูดเอง)" : "ดูตัวเลือก 3 สไตล์") + "</button>" +
          "</div>" +
          (showOptionsPanel ? '<div class="rp-options-list">' +
            curTurn.options.map(function (opt, idx) {
              return (
                '<div class="rp-opt-row">' +
                  '<button type="button" class="rp-opt-btn" data-rp-pick="' + idx + '">' +
                    '<span class="rp-opt-style">' + escapeHtml(opt.style) + "</span>" +
                    '<span class="rp-opt-text">' + escapeHtml(opt.text) + "</span>" +
                    (showHelp && opt.pinyin ? '<span class="rp-opt-pinyin">' + escapeHtml(opt.pinyin) + "</span>" : "") +
                    (showHelp ? '<span class="rp-opt-th">' + escapeHtml(opt.th) + "</span>" : "") +
                  "</button>" +
                  '<button type="button" class="rp-opt-listen" data-rp-sample="' + idx + '" title="ฟังตัวอย่างประโยคนี้" aria-label="ฟังตัวอย่าง">' +
                    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>' +
                  "</button>" +
                "</div>"
              );
            }).join("") +
          "</div>" : '<p class="rp-blind-hint muted">ซ่อนโพยอยู่ — ลองกดไมค์พูดโต้ตอบตามภารกิจด้านบนได้เลยครับ!</p>') +
        "</div>";
    }

    root.innerHTML =
      '<div class="studio-wrap" style="--st-accent:' + escapeHtml(activeScenario.accent) + '">' +
        '<div class="studio-topbar">' +
          '<button class="btn btn-outline btn-xs studio-back-btn" id="btnRpBackHub" type="button">' +
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
            '<span>กลับ</span>' +
          "</button>" +
          '<strong class="studio-topbar-title">' + escapeHtml(activeScenario.titleTh) + "</strong>" +
          '<button class="btn btn-outline btn-xs" id="btnRpToggleHelp" type="button">' + (showHelp ? "ปิดแปล" : "เปิดแปล") + "</button>" +
        "</div>" +
        '<div class="studio-progress-bar"><div class="studio-progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="rp-chat-stage" id="rpChatStage">' + chatHtml + "</div>" +
        replyPanelHtml +
      "</div>";

    var chatStage = $("rpChatStage");
    if (chatStage) chatStage.scrollTop = chatStage.scrollHeight;

    $("btnRpBackHub").addEventListener("click", renderHub);
    $("btnRpToggleHelp").addEventListener("click", function () {
      showHelp = !showHelp;
      renderSession(finalAvg, xpAwarded);
    });

    root.querySelectorAll("[data-rp-replay]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tIdx = Number(btn.getAttribute("data-rp-replay"));
        var t = activeScenario.turns[tIdx];
        if (t) playPartnerAudio(activeScenario.id, tIdx, t.partnerText, activeScenario.lang);
      });
    });

    if (isFinished) {
      $("btnRpReplay").addEventListener("click", function () { startScenario(activeScenario.id); });
      $("btnRpDoneHub").addEventListener("click", renderHub);
    } else if (curTurn) {
      var toggleOptsBtn = $("btnRpToggleOpts");
      if (toggleOptsBtn) {
        toggleOptsBtn.addEventListener("click", function () {
          showOptionsPanel = !showOptionsPanel;
          renderSession(finalAvg, xpAwarded);
        });
      }
      var micBtn = $("btnRpMic");
      if (micBtn) {
        micBtn.addEventListener("click", function () {
          if (isListening) {
            stopAll();
            renderSession();
          } else {
            startMicListening();
          }
        });
      }
      root.querySelectorAll("[data-rp-pick]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = Number(btn.getAttribute("data-rp-pick"));
          var opt = curTurn.options[idx];
          if (opt) submitUserReply(opt, null, null);
        });
      });
      root.querySelectorAll("[data-rp-sample]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = Number(btn.getAttribute("data-rp-sample"));
          var opt = curTurn.options[idx];
          if (opt) speakTts(opt.text, activeScenario.lang);
        });
      });
    }
  }

  function init(appHooks) {
    hooks = appHooks || {};
  }

  function openHub() {
    if (hooks && typeof hooks.showView === "function") {
      hooks.showView("roleplay");
    }
    renderHub();
  }

  window.LINGO_ROLEPLAY = {
    init: init,
    openHub: openHub,
    stop: stopAll
  };
})();
