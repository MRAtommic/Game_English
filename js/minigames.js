(function () {
  var BEST_KEY = "baklae_minigame_best_v1";

  var GAMES = [
    {
      id: "picmatch",
      title: "จับคู่การ์ดรูป",
      shortDesc: "จับคู่ภาพกับคำศัพท์ 2 รอบ",
      xpLabel: "+5 XP",
      accent: "#4F46E5",
      accentBg: "#EEF2FF",
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><path d="M14 17h6"/><path d="M17 14v6"/></svg>'
    },
    {
      id: "memory",
      title: "เปิดไพ่ความจำ",
      shortDesc: "พลิกไพ่ 12 ใบจำตำแหน่งคู่",
      xpLabel: "+6–8 XP",
      accent: "#0D9488",
      accentBg: "#CCFBF1",
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="11" height="15" rx="2"/><path d="M9 21h9a2 2 0 0 0 2-2V8"/><path d="M8.5 9.5a1.5 1.5 0 0 1 2.7.9c0 1.1-1.5 1.4-1.5 2.4"/><circle cx="9.7" cy="15.2" r="0.6" fill="currentColor"/></svg>'
    },
    {
      id: "rain",
      title: "คำศัพท์หล่นจากฟ้า",
      shortDesc: "กดคำแปลให้ทันก่อนตกพื้น",
      xpLabel: "+5–9 XP",
      accent: "#2563EB",
      accentBg: "#DBEAFE",
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.5A4.5 4.5 0 0 1 8.5 10h.4A5 5 0 0 1 18.8 11 3.5 3.5 0 0 1 19 18H6.5A2.5 2.5 0 0 1 4 14.5Z"/><path d="M9 19v2"/><path d="M13 19v3"/><path d="M17 19v2"/></svg>'
    },
    {
      id: "hangman",
      title: "ทายคำสะกดอักษร",
      shortDesc: "ดูภาพแล้วเดาตัวสะกดคำศัพท์",
      xpLabel: "+5–8 XP",
      accent: "#D97706",
      accentBg: "#FEF3C7",
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 15h3"/><path d="M14 15h3"/><path d="M8.5 11.5L10 8l1.5 3.5"/><path d="M8.9 10.5h2.2"/><path d="M14.5 8h2.5l-2.5 3.5h2.5"/></svg>'
    },
    {
      id: "truefalse",
      title: "ถูกหรือผิดไวไฟ",
      shortDesc: "ตัดสินใจเร็วใน 4 วินาที",
      xpLabel: "+5–8 XP",
      accent: "#DC2626",
      accentBg: "#FEE2E2",
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 4 14 12 14 11 22 20 10 12 10 13 2"/></svg>'
    },
    {
      id: "snap",
      title: "ฟังเสียงจับภาพ",
      shortDesc: "ฟังคำแล้วแตะภาพให้ไว",
      xpLabel: "+5–8 XP",
      accent: "#7C3AED",
      accentBg: "#EDE9FE",
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.5a9 9 0 0 1 0 13"/></svg>'
    }
  ];

  var activeCtx = null;
  var activeGameId = null;
  var timers = [];
  var intervals = [];
  var keyHandler = null;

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

  function stripPinyinTones(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ü/g, "u")
      .replace(/Ü/g, "U");
  }

  function hasChineseChars(str) {
    return /[\u4e00-\u9fff]/.test(String(str || ""));
  }

  function wordPronLine(w) {
    if (!w) return "";
    if (w.pinyin && w.phoneticTh) return w.pinyin + " • " + w.phoneticTh;
    return w.pinyin || w.phoneticTh || "";
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function addTimeout(fn, ms) {
    var id = setTimeout(function () {
      timers = timers.filter(function (t) { return t !== id; });
      fn();
    }, ms);
    timers.push(id);
    return id;
  }

  function addInterval(fn, ms) {
    var id = setInterval(fn, ms);
    intervals.push(id);
    return id;
  }

  function clearRuntime() {
    timers.forEach(clearTimeout);
    intervals.forEach(clearInterval);
    timers = [];
    intervals = [];
    if (keyHandler) {
      window.removeEventListener("keydown", keyHandler);
      keyHandler = null;
    }
  }

  function loadBests() {
    try {
      return JSON.parse(localStorage.getItem(BEST_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function saveBest(gameId, catId, value, lowerIsBetter) {
    var bests = loadBests();
    var k = gameId + "::" + catId;
    var prev = bests[k];
    var isNew = false;
    if (typeof prev !== "number") {
      isNew = true;
    } else if (lowerIsBetter ? value < prev : value > prev) {
      isNew = true;
    }
    if (isNew) {
      bests[k] = value;
      try {
        localStorage.setItem(BEST_KEY, JSON.stringify(bests));
      } catch (e) {
        // ignore storage quota errors
      }
    }
    return { isNew: isNew, best: isNew ? value : prev };
  }

  function getBest(gameId, catId) {
    var bests = loadBests();
    var v = bests[gameId + "::" + catId];
    return typeof v === "number" ? v : null;
  }

  function getAudio() {
    return window.LINGO_AUDIO || {
      speakEnglish: function () {},
      speakThai: function () {},
      playCorrect: function () {},
      playWrong: function () {},
      playPop: function () {},
      playComplete: function () {}
    };
  }

  function getPicSvg(wordObj, catId) {
    if (window.LINGO_PICCARDS && typeof window.LINGO_PICCARDS.getCardSvg === "function") {
      return window.LINGO_PICCARDS.getCardSvg(wordObj, catId);
    }
    return "";
  }

  function pickVisualWords(words, count, catId) {
    if (window.LINGO_PICCARDS && typeof window.LINGO_PICCARDS.pickVisualPairs === "function") {
      return window.LINGO_PICCARDS.pickVisualPairs(words, count, catId);
    }
    return shuffle(words).slice(0, count);
  }

  function pickUniqueDistractors(pool, target, count) {
    var targetTh = String(target.meaningTh || "").trim().toLowerCase();
    var targetEn = String(target.word || "").trim().toLowerCase();
    var seenTh = {};
    var seenEn = {};
    seenTh[targetTh] = true;
    seenEn[targetEn] = true;
    var res = [];
    var candidates = shuffle(pool);
    for (var i = 0; i < candidates.length && res.length < count; i++) {
      var w = candidates[i];
      var th = String(w.meaningTh || "").trim().toLowerCase();
      var en = String(w.word || "").trim().toLowerCase();
      if (!th || !en || seenTh[th] || seenEn[en]) continue;
      seenTh[th] = true;
      seenEn[en] = true;
      res.push(w);
    }
    return res;
  }

  function buildShortChoiceMeanings(options) {
    var list = Array.isArray(options) ? options : [];
    var counts = {};
    var shorts = list.map(function (o) {
      var s = String((o && o.meaningTh) || "").trim();
      var noParens = s.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim() || s;
      var primary = noParens.split(/\s*\/\s*/)[0].trim();
      var sh = primary.length >= 2 ? primary : noParens;
      var k = sh.toLowerCase();
      counts[k] = (counts[k] || 0) + 1;
      return sh;
    });
    return list.map(function (o, i) {
      var sh = shorts[i];
      if (!sh || counts[sh.toLowerCase()] > 1) return String((o && o.meaningTh) || sh || "");
      return sh;
    });
  }

  function getGameMeta(gameId) {
    for (var i = 0; i < GAMES.length; i++) {
      if (GAMES[i].id === gameId) return GAMES[i];
    }
    return GAMES[0];
  }

  function setHud(opts) {
    if ($("miniGameScore")) {
      $("miniGameScore").textContent = opts.scoreText || "";
      $("miniGameScore").hidden = !opts.scoreText;
    }
    if ($("miniGameLives")) {
      $("miniGameLives").innerHTML = opts.livesHtml || "";
      $("miniGameLives").hidden = !opts.livesHtml;
    }
    if ($("miniGameTimer")) {
      $("miniGameTimer").textContent = opts.timerText || "";
      $("miniGameTimer").hidden = !opts.timerText;
    }
  }

  function renderLivesHtml(lives, maxLives) {
    var html = "";
    for (var i = 0; i < maxLives; i++) {
      var active = i < lives;
      html +=
        '<span class="mg-heart ' + (active ? "is-full" : "is-lost") + '" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">' +
        '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>' +
        "</svg></span>";
    }
    return html;
  }

  function emitReact(mood, eventKey) {
    if (activeCtx && typeof activeCtx.onReact === "function") {
      activeCtx.onReact(mood, eventKey);
    }
  }

  function renderResult(opts) {
    clearRuntime();
    emitReact(opts.passed ? "fire" : "cry", opts.passed ? "minigameWin" : "minigameFail");
    var audio = getAudio();
    if (opts.passed) {
      if (typeof audio.playComplete === "function") audio.playComplete();
      else audio.playCorrect();
    } else {
      audio.playWrong();
    }

    var meta = getGameMeta(activeGameId);
    var catId = activeCtx && activeCtx.cat ? activeCtx.cat.id : "general";
    var bestInfo = typeof opts.bestValue === "number"
      ? saveBest(activeGameId, catId, opts.bestValue, Boolean(opts.lowerIsBetter))
      : { isNew: false, best: null };

    if (activeCtx && typeof activeCtx.onComplete === "function") {
      activeCtx.onComplete({
        gameId: activeGameId,
        gameTitle: meta.title,
        passed: Boolean(opts.passed),
        accuracy: typeof opts.accuracy === "number" ? opts.accuracy : 100,
        xp: opts.xp || 0,
        score: opts.score || 0
      });
    }

    var stage = $("miniGameStage");
    if (!stage) return;

    var statsHtml = (opts.stats || []).map(function (st) {
      return (
        '<div class="mg-result-stat">' +
        '<span class="mg-result-stat-label">' + escapeHtml(st.label) + "</span>" +
        '<strong class="mg-result-stat-val">' + escapeHtml(st.value) + "</strong>" +
        "</div>"
      );
    }).join("");

    var newBadge = bestInfo.isNew && opts.passed
      ? '<span class="mg-new-record-pill">สถิติใหม่!</span>'
      : "";

    stage.innerHTML =
      '<div class="mg-result-card">' +
      '<div class="mg-result-icon ' + (opts.passed ? "is-win" : "is-try") + '">' +
      (opts.passed
        ? '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>'
        : '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>') +
      "</div>" +
      '<div class="mg-result-badges">' +
      newBadge +
      (opts.xp > 0 ? '<span class="mg-xp-pill">+' + opts.xp + " XP</span>" : "") +
      "</div>" +
      '<h2 class="mg-result-title">' + escapeHtml(opts.title) + "</h2>" +
      '<p class="mg-result-sub">' + escapeHtml(opts.subtitle) + "</p>" +
      '<div class="mg-result-stats">' + statsHtml + "</div>" +
      '<div class="mg-result-actions">' +
      '<button type="button" class="btn btn-primary" id="btnMgPlayAgain">เล่นเกมนี้อีกครั้ง</button>' +
      '<button type="button" class="btn btn-outline" id="btnMgBackToUnit">กลับหน้าหมวดคำศัพท์</button>' +
      "</div>" +
      "</div>";

    if ($("btnMgPlayAgain")) {
      $("btnMgPlayAgain").addEventListener("click", function () {
        start(activeGameId, activeCtx);
      });
    }
    if ($("btnMgBackToUnit")) {
      $("btnMgBackToUnit").addEventListener("click", function () {
        exitGame();
      });
    }
  }

  // =========================================================================
  // GAME 1: MEMORY FLIP CARDS (เปิดไพ่ความจำ 12 ใบ / 6 คู่)
  // =========================================================================
  function runMemoryGame(ctx) {
    var audio = getAudio();
    var catId = ctx.cat.id;
    var pool = ctx.words.length >= 6 ? ctx.words : ctx.allCatWords;
    var pairs = pickVisualWords(pool, Math.min(6, pool.length), catId);
    var roundSvgs = window.LINGO_PICCARDS && typeof window.LINGO_PICCARDS.buildRoundSvgs === "function"
      ? window.LINGO_PICCARDS.buildRoundSvgs(pairs, catId)
      : {};

    var deck = [];
    pairs.forEach(function (w) {
      deck.push({ uid: w.id + "::pic", pairId: w.id, kind: "pic", word: w });
      deck.push({ uid: w.id + "::en", pairId: w.id, kind: "en", word: w });
    });
    deck = shuffle(deck);

    var flipped = [];
    var matchedPairIds = {};
    var matchedCount = 0;
    var moves = 0;
    var matchStreak = 0;
    var missStreak = 0;
    var elapsedSec = 0;
    var locked = false;

    function updateMemoryHud() {
      setHud({
        scoreText: "จับคู่แล้ว " + matchedCount + " / " + pairs.length + " • เปิด " + moves + " ครั้ง",
        timerText: elapsedSec + " วิ"
      });
    }
    updateMemoryHud();
    addInterval(function () {
      elapsedSec += 1;
      updateMemoryHud();
    }, 1000);

    var stage = $("miniGameStage");
    var isZhDeck = (pairs || []).some(function (p) { return hasChineseChars(p && p.word); });
    stage.innerHTML =
      '<div class="mg-hint-banner">พลิกไพ่ทีละ 2 ใบ เพื่อจับคู่ <strong>รูปภาพ</strong> กับ <strong>' + (isZhDeck ? "คำศัพท์ภาษาจีน + พินอิน" : "คำศัพท์ภาษาอังกฤษ") + "</strong></div>" +
      '<div class="mg-memory-grid" id="mgMemoryGrid"></div>';

    var grid = $("mgMemoryGrid");

    deck.forEach(function (card) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mg-flip-card";
      btn.setAttribute("data-uid", card.uid);
      btn.setAttribute("aria-label", "ไพ่ความจำ");

      var frontContent = card.kind === "pic"
        ? '<div class="mg-flip-svg">' + (roundSvgs[card.word.id] || getPicSvg(card.word, catId)) + "</div>" +
          '<span class="mg-flip-caption">' + escapeHtml(card.word.meaningTh) + "</span>"
        : '<span class="mg-flip-word">' + escapeHtml(card.word.word) + "</span>" +
          (!ctx.hidePhonetics && wordPronLine(card.word) ? '<span class="mg-flip-phonetic">' + escapeHtml(wordPronLine(card.word)) + "</span>" : "");

      btn.innerHTML =
        '<div class="mg-flip-inner">' +
        '<div class="mg-flip-back">' +
        '<span class="mg-flip-q">?</span>' +
        '<span class="mg-flip-tag">' + (card.kind === "pic" ? "รูปภาพ" : "คำศัพท์") + "</span>" +
        "</div>" +
        '<div class="mg-flip-face mg-flip-face-' + card.kind + '">' + frontContent + "</div>" +
        "</div>";

      btn.addEventListener("click", function () {
        if (locked) return;
        if (matchedPairIds[card.pairId]) return;
        if (flipped.length === 1 && flipped[0].card.uid === card.uid) return;

        btn.classList.add("is-flipped");
        if (card.kind === "en") {
          audio.speakEnglish(card.word.word, false);
        } else {
          audio.playPop();
        }
        flipped.push({ card: card, el: btn });

        if (flipped.length === 2) {
          moves += 1;
          updateMemoryHud();
          var first = flipped[0];
          var second = flipped[1];

          if (first.card.pairId === second.card.pairId && first.card.kind !== second.card.kind) {
            matchedPairIds[first.card.pairId] = true;
            matchedCount += 1;
            matchStreak += 1;
            missStreak = 0;
            audio.playCorrect();
            emitReact(matchStreak >= 3 ? "fire" : (matchStreak === 2 ? "smug" : "cheer"), matchStreak >= 3 ? "combo" : "minigameHit");
            first.el.classList.add("is-matched");
            second.el.classList.add("is-matched");
            flipped = [];
            updateMemoryHud();

            if (matchedCount === pairs.length) {
              locked = true;
              addTimeout(function () {
                var accuracy = Math.min(100, Math.round((pairs.length / Math.max(1, moves)) * 100));
                var xp = moves <= pairs.length + 3 ? 8 : (moves <= pairs.length + 7 ? 7 : 6);
                renderResult({
                  passed: true,
                  title: "เปิดไพ่ครบทุกคู่แล้ว!",
                  subtitle: "ความจำสุดยอดมากครับ จำได้ทั้งภาพและคำศัพท์เลย",
                  xp: xp,
                  accuracy: accuracy,
                  score: matchedCount,
                  bestValue: moves,
                  lowerIsBetter: true,
                  stats: [
                    { label: "จำนวนครั้งที่เปิด", value: moves + " ครั้ง" },
                    { label: "เวลาที่ใช้", value: elapsedSec + " วินาที" },
                    { label: "ความแม่นยำ", value: accuracy + "%" }
                  ]
                });
              }, 520);
            }
          } else {
            locked = true;
            matchStreak = 0;
            missStreak += 1;
            audio.playWrong();
            emitReact(missStreak >= 2 ? "facepalm" : "shock", missStreak >= 2 ? "wrongStreak" : "wrongFirst");
            first.el.classList.add("is-wrong");
            second.el.classList.add("is-wrong");
            addTimeout(function () {
              first.el.classList.remove("is-flipped", "is-wrong");
              second.el.classList.remove("is-flipped", "is-wrong");
              flipped = [];
              locked = false;
            }, 720);
          }
        }
      });

      grid.appendChild(btn);
    });
  }

  // =========================================================================
  // GAME 2: WORD RAIN (คำศัพท์หล่นจากฟ้า)
  // =========================================================================
  function runWordRainGame(ctx) {
    var audio = getAudio();
    var pool = ctx.words.length >= 6 ? ctx.words : ctx.allCatWords;
    var distPool = pool.length >= 6 ? pool : ctx.allCatWords;
    var totalRounds = Math.min(15, Math.max(8, pool.length));
    var queue = shuffle(pool).slice(0, totalRounds);

    var roundIdx = 0;
    var score = 0;
    var correctCount = 0;
    var combo = 0;
    var maxCombo = 0;
    var lives = 3;
    var maxLives = 3;
    var posY = 0;
    var lane = 1;
    var currentWord = null;
    var roundLocked = false;
    var tickMs = 50;

    var stage = $("miniGameStage");
    stage.innerHTML =
      '<div class="mg-rain-sky" id="mgRainSky">' +
      '<div class="mg-rain-lane"></div><div class="mg-rain-lane"></div><div class="mg-rain-lane"></div>' +
      '<div class="mg-rain-drop" id="mgRainDrop" hidden></div>' +
      '<div class="mg-rain-flash" id="mgRainFlash" hidden></div>' +
      '<div class="mg-rain-ground">รีบกดคำแปลให้ทันก่อนคำตกถึงเส้นนี้!</div>' +
      "</div>" +
      '<div class="mg-rain-choices" id="mgRainChoices"></div>';

    function updateRainHud() {
      setHud({
        scoreText: "คะแนน " + score + (combo >= 2 ? " • คอมโบ x" + combo : ""),
        livesHtml: renderLivesHtml(lives, maxLives),
        timerText: "คำที่ " + Math.min(roundIdx + 1, totalRounds) + " / " + totalRounds
      });
    }

    function flashSky(text, isOk) {
      var fl = $("mgRainFlash");
      if (!fl) return;
      fl.textContent = text;
      fl.className = "mg-rain-flash " + (isOk ? "is-ok" : "is-bad");
      fl.hidden = false;
      addTimeout(function () {
        if ($("mgRainFlash")) $("mgRainFlash").hidden = true;
      }, 650);
    }

    function finishRain() {
      var accuracy = Math.round((correctCount / Math.max(1, totalRounds)) * 100);
      var passed = lives > 0 && accuracy >= 50;
      var xp = passed ? (accuracy >= 85 ? 9 : (accuracy >= 65 ? 7 : 5)) : (correctCount >= 4 ? 3 : 0);
      var isZhRain = (queue || []).some(function (p) { return hasChineseChars(p && p.word); });
      renderResult({
        passed: passed,
        title: passed ? "กันฝนคำศัพท์สำเร็จ!" : "คำศัพท์ตกถึงพื้นครบ 3 ครั้งแล้ว",
        subtitle: passed
          ? "ไวมากครับ! อ่านศัพท์" + (isZhRain ? "ภาษาจีน" : "ภาษาอังกฤษ") + "แล้วแปลได้ทันใจเลย"
          : "ไม่เป็นไรครับ ลองใหม่อีกรอบ รับรองไวขึ้นแน่นอน!",
        xp: xp,
        accuracy: accuracy,
        score: score,
        bestValue: score,
        lowerIsBetter: false,
        stats: [
          { label: "คะแนนรวม", value: String(score) },
          { label: "รับได้ทัน", value: correctCount + " / " + totalRounds + " คำ" },
          { label: "คอมโบสูงสุด", value: maxCombo + " ต่อเนื่อง" }
        ]
      });
    }

    function spawnWord() {
      if (lives <= 0 || roundIdx >= queue.length) {
        finishRain();
        return;
      }
      currentWord = queue[roundIdx];
      posY = 0;
      lane = roundIdx % 3;
      roundLocked = false;
      updateRainHud();

      var drop = $("mgRainDrop");
      if (drop) {
        drop.hidden = false;
        drop.className = "mg-rain-drop";
        drop.style.top = "4%";
        drop.style.left = (lane === 0 ? "18%" : lane === 1 ? "50%" : "82%");
        drop.innerHTML =
          '<span class="mg-rain-word">' + escapeHtml(currentWord.word) + "</span>" +
          (!ctx.hidePhonetics && wordPronLine(currentWord) ? '<span class="mg-rain-phon">' + escapeHtml(wordPronLine(currentWord)) + "</span>" : "");
      }
      audio.speakEnglish(currentWord.word, false);

      var distractors = pickUniqueDistractors(distPool, currentWord, 3);
      var options = shuffle([currentWord].concat(distractors));
      var choicesEl = $("mgRainChoices");
      if (!choicesEl) return;
      choicesEl.innerHTML = "";
      var choiceLabels = buildShortChoiceMeanings(options);
      options.forEach(function (opt, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mg-rain-btn";
        btn.textContent = choiceLabels[idx];
        btn.addEventListener("click", function () {
          if (roundLocked) return;
          roundLocked = true;
          if (opt.id === currentWord.id) {
            audio.playCorrect();
            combo += 1;
            if (combo > maxCombo) maxCombo = combo;
            correctCount += 1;
            var pts = 10 + Math.min(20, (combo - 1) * 5);
            score += pts;
            btn.classList.add("is-correct");
            if (drop) drop.classList.add("is-caught");
            flashSky("+" + pts + " เยี่ยม!", true);
            emitReact(combo >= 3 ? "fire" : "smug", combo >= 3 ? "combo" : "minigameHit");
            roundIdx += 1;
            updateRainHud();
            addTimeout(spawnWord, 380);
          } else {
            audio.playWrong();
            combo = 0;
            lives -= 1;
            btn.classList.add("is-wrong");
            if (drop) drop.classList.add("is-missed");
            flashSky("เฉลย: " + currentWord.word + " = " + currentWord.meaningTh, false);
            emitReact(lives <= 0 ? "cry" : (lives === 1 ? "shock" : "facepalm"), lives === 1 ? "lowHearts" : "wrongFirst");
            roundIdx += 1;
            updateRainHud();
            addTimeout(spawnWord, 800);
          }
        });
        choicesEl.appendChild(btn);
      });
    }

    spawnWord();

    addInterval(function () {
      if (roundLocked || !currentWord) return;
      // Speed scales smoothly with progress: starts ~6.4s fall, ramps to ~3.2s
      var step = 0.78 + Math.min(0.85, roundIdx * 0.065);
      posY += step;
      var drop = $("mgRainDrop");
      if (drop) {
        drop.style.top = Math.min(79, 4 + posY * 0.75) + "%";
      }
      if (posY >= 100) {
        roundLocked = true;
        audio.playWrong();
        combo = 0;
        lives -= 1;
        if (drop) drop.classList.add("is-missed");
        flashSky("ไม่ทัน! " + currentWord.word + " = " + currentWord.meaningTh, false);
        emitReact(lives <= 0 ? "cry" : (lives === 1 ? "shock" : "facepalm"), lives === 1 ? "lowHearts" : "wrongStreak");
        roundIdx += 1;
        updateRainHud();
        addTimeout(spawnWord, 850);
      }
    }, tickMs);
  }

  // =========================================================================
  // GAME 3: WORD GUESS / HANGMAN (ทายคำสะกดอักษร A–Z)
  // =========================================================================
  function runHangmanGame(ctx) {
    var audio = getAudio();
    var catId = ctx.cat.id;
    var seen = {};
    var cleanWords = [];
    function collectHangmanWords(srcList) {
      (srcList || []).forEach(function (w) {
        if (!w || !w.word || seen[w.id]) return;
        var guessSrc = w.pinyin ? stripPinyinTones(w.pinyin).replace(/[^A-Za-z]/g, "") : w.word.trim();
        if (/^[A-Za-z]{3,12}$/.test(guessSrc)) {
          seen[w.id] = true;
          cleanWords.push(w);
        }
      });
    }
    collectHangmanWords(ctx.words);
    if (cleanWords.length < 4) {
      collectHangmanWords(ctx.allCatWords);
    }
    if (cleanWords.length < 3) {
      ctx.words.concat(ctx.allCatWords).forEach(function (w) {
        if (!w || !w.word || seen[w.id]) return;
        var alphaOnly = (w.pinyin ? stripPinyinTones(w.pinyin) : w.word).replace(/[^A-Za-z]/g, "");
        if (alphaOnly.length >= 2 && alphaOnly.length <= 14) {
          seen[w.id] = true;
          cleanWords.push(w);
        }
      });
    }

    var totalWords = Math.min(5, cleanWords.length);
    var words = shuffle(cleanWords).slice(0, totalWords);
    var idx = 0;
    var solvedCount = 0;
    var totalWrong = 0;
    var maxTries = 6;
    var triesLeft = maxTries;
    var guessed = {};
    var hintUsed = false;
    var roundOver = false;
    var targetUpper = "";
    var hmSource = "";

    var stage = $("miniGameStage");
    var qwertyRows = [
      ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
      ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
      ["Z", "X", "C", "V", "B", "N", "M"]
    ];

    function renderHangmanRound() {
      if (idx >= words.length) {
        var accuracy = Math.round((solvedCount / Math.max(1, totalWords)) * 100);
        var passed = solvedCount >= Math.ceil(totalWords * 0.6);
        var xp = passed ? (solvedCount === totalWords ? 8 : 6) : (solvedCount >= 2 ? 3 : 0);
        renderResult({
          passed: passed,
          title: passed ? "ทายคำศัพท์ครบแล้ว!" : "จบเกมทายคำศัพท์แล้ว",
          subtitle: passed
            ? "สะกดคำได้แม่นมากครับ ฝึกแบบนี้จำตัวสะกดติดหัวแน่นอน"
            : "ลองทายใหม่อีกครั้ง ใช้ปุ่มใบ้ตัวอักษรช่วยได้นะ!",
          xp: xp,
          accuracy: accuracy,
          score: solvedCount,
          bestValue: solvedCount,
          lowerIsBetter: false,
          stats: [
            { label: "ทายถูก", value: solvedCount + " / " + totalWords + " คำ" },
            { label: "เดาผิดรวม", value: totalWrong + " ครั้ง" },
            { label: "ความแม่นยำ", value: accuracy + "%" }
          ]
        });
        return;
      }

      var w = words[idx];
      var isZhWord = Boolean(w.pinyin && /[\u4e00-\u9fff]/.test(w.word));
      hmSource = isZhWord ? stripPinyinTones(w.pinyin).trim() : w.word;
      targetUpper = hmSource.toUpperCase();
      guessed = {};
      triesLeft = maxTries;
      hintUsed = false;
      roundOver = false;

      setHud({
        scoreText: "ทายถูก " + solvedCount + " / " + totalWords + " คำ",
        livesHtml: renderLivesHtml(triesLeft, maxTries),
        timerText: "คำที่ " + (idx + 1) + " / " + totalWords
      });

      var slotsHtml = targetUpper.split("").map(function (ch, i) {
        if (!/[A-Z]/.test(ch)) {
          return '<span class="mg-hm-slot is-space">' + escapeHtml(ch) + "</span>";
        }
        return '<span class="mg-hm-slot" data-pos="' + i + '">&nbsp;</span>';
      }).join("");

      var keysHtml = qwertyRows.map(function (row) {
        return '<div class="mg-hm-key-row">' + row.map(function (ltr) {
          return '<button type="button" class="mg-key-btn" data-key="' + ltr + '">' + ltr + "</button>";
        }).join("") + "</div>";
      }).join("");

      var phonBtnHtml = (!ctx.hidePhonetics && w.phoneticTh)
        ? '<button type="button" class="mg-hm-phon-reveal" id="btnHmPhonToggle" data-phon="' + escapeHtml(w.phoneticTh) + '">ดูคำอ่านใบ้</button>'
        : "";

      stage.innerHTML =
        '<div class="mg-hm-card">' +
        '<div class="mg-hm-clue">' +
        '<div class="mg-hm-svg">' + getPicSvg(w, catId) + "</div>" +
        '<div class="mg-hm-meaning">' +
        '<span class="mg-hm-label">' + (isZhWord ? "ความหมาย (ทายพินอิน A–Z)" : "ความหมายภาษาไทย") + "</span>" +
        '<strong>' + escapeHtml(w.meaningTh) + (isZhWord ? " (" + escapeHtml(w.word) + ")" : "") + "</strong>" +
        phonBtnHtml +
        "</div>" +
        '<button type="button" class="btn btn-outline btn-sm mg-hm-hint-btn" id="btnHmHint">ใบ้ 1 ตัว</button>' +
        "</div>" +
        '<div class="mg-hm-slots" id="mgHmSlots">' + slotsHtml + "</div>" +
        '<div class="mg-hm-feedback" id="mgHmFeedback" hidden></div>' +
        '<div class="mg-hm-keyboard" id="mgHmKeyboard">' + keysHtml + "</div>" +
        "</div>";

      var phonToggle = $("btnHmPhonToggle");
      if (phonToggle) {
        phonToggle.addEventListener("click", function () {
          phonToggle.textContent = "คำอ่าน: " + phonToggle.getAttribute("data-phon");
          phonToggle.classList.add("is-revealed");
          phonToggle.disabled = true;
        });
      }

      var kb = $("mgHmKeyboard");
      kb.querySelectorAll(".mg-key-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          handleLetter(btn.getAttribute("data-key"));
        });
      });

      if ($("btnHmHint")) {
        $("btnHmHint").addEventListener("click", function () {
          if (roundOver || hintUsed) return;
          var unrevealed = [];
          for (var i = 0; i < targetUpper.length; i++) {
            var ch = targetUpper[i];
            if (/[A-Z]/.test(ch) && !guessed[ch]) unrevealed.push(ch);
          }
          if (!unrevealed.length) return;
          hintUsed = true;
          $("btnHmHint").disabled = true;
          $("btnHmHint").textContent = "ใช้คำใบ้แล้ว";
          handleLetter(unrevealed[Math.floor(Math.random() * unrevealed.length)]);
        });
      }
    }

    function handleLetter(ltr) {
      if (roundOver || !ltr || guessed[ltr]) return;
      guessed[ltr] = true;
      var w = words[idx];
      var keyBtn = document.querySelector('#mgHmKeyboard [data-key="' + ltr + '"]');
      var found = false;

      for (var i = 0; i < targetUpper.length; i++) {
        if (targetUpper[i] === ltr) {
          found = true;
          var slot = document.querySelector('#mgHmSlots [data-pos="' + i + '"]');
          if (slot) {
            slot.textContent = hmSource[i];
            slot.classList.add("is-revealed");
          }
        }
      }

      if (found) {
        audio.playPop();
        if (keyBtn) {
          keyBtn.classList.add("is-hit");
          keyBtn.disabled = true;
        }
        var allDone = targetUpper.split("").every(function (ch) {
          return !/[A-Z]/.test(ch) || guessed[ch];
        });
        if (allDone) {
          roundOver = true;
          solvedCount += 1;
          audio.playCorrect();
          audio.speakEnglish(w.word, false);
          emitReact(triesLeft === maxTries ? "fire" : "cheer", triesLeft === maxTries ? "combo" : "minigameHit");
          showHmNext(true, "ถูกต้อง! " + w.word + (w.pinyin ? " (" + w.pinyin + ")" : "") + " = " + w.meaningTh);
        }
      } else {
        audio.playWrong();
        triesLeft -= 1;
        totalWrong += 1;
        if (keyBtn) {
          keyBtn.classList.add("is-miss");
          keyBtn.disabled = true;
        }
        setHud({
          scoreText: "ทายถูก " + solvedCount + " / " + totalWords + " คำ",
          livesHtml: renderLivesHtml(triesLeft, maxTries),
          timerText: "คำที่ " + (idx + 1) + " / " + totalWords
        });
        if (triesLeft === 2) emitReact("shock", "lowHearts");
        else if (triesLeft > 0) emitReact("oops", "wrongFirst");
        if (triesLeft <= 0) {
          roundOver = true;
          emitReact("facepalm", "wrongStreak");
          for (var j = 0; j < targetUpper.length; j++) {
            var sl = document.querySelector('#mgHmSlots [data-pos="' + j + '"]');
            if (sl && !sl.classList.contains("is-revealed")) {
              sl.textContent = hmSource[j];
              sl.classList.add("is-missed-reveal");
            }
          }
          audio.speakEnglish(w.word, false);
          showHmNext(false, "เฉลยคือ: " + w.word + " (" + w.meaningTh + ")");
        }
      }
    }

    function showHmNext(ok, msg) {
      var fb = $("mgHmFeedback");
      if (!fb) return;
      var w = words[idx];
      fb.hidden = false;
      fb.className = "mg-hm-feedback " + (ok ? "is-ok" : "is-bad");
      fb.innerHTML =
        '<span>' + escapeHtml(msg) + "</span>" +
        '<div class="mg-hm-fb-actions">' +
        '<button type="button" class="btn btn-outline btn-xs" id="btnHmSpeak">ฟังเสียง</button>' +
        '<button type="button" class="btn btn-primary btn-sm" id="btnHmNext">' +
        (idx + 1 >= totalWords ? "ดูสรุปผล" : "คำถัดไป") +
        "</button></div>";
      if ($("btnHmSpeak") && w) {
        $("btnHmSpeak").addEventListener("click", function () {
          audio.speakEnglish(w.word, false);
        });
      }
      $("btnHmNext").addEventListener("click", function () {
        idx += 1;
        renderHangmanRound();
      });
    }

    keyHandler = function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Enter" && roundOver && $("btnHmNext")) {
        $("btnHmNext").click();
        return;
      }
      var k = String(e.key || "").toUpperCase();
      if (/^[A-Z]$/.test(k)) {
        handleLetter(k);
      }
    };
    window.addEventListener("keydown", keyHandler);

    renderHangmanRound();
  }

  // =========================================================================
  // GAME 4: TRUE OR FALSE BLITZ (ถูกหรือผิดไวไฟ)
  // =========================================================================
  function runTrueFalseGame(ctx) {
    var audio = getAudio();
    var catId = ctx.cat.id;
    var pool = ctx.words.length >= 6 ? ctx.words : ctx.allCatWords;
    var distPool = pool.length >= 6 ? pool : ctx.allCatWords;
    var totalRounds = Math.min(15, Math.max(10, pool.length));
    var questions = shuffle(pool).slice(0, totalRounds);

    var roundIdx = 0;
    var score = 0;
    var correctCount = 0;
    var streak = 0;
    var maxStreak = 0;
    var lives = 3;
    var maxLives = 3;
    var isMatchTruth = true;
    var shownWord = null;
    var picWord = null;
    var locked = false;
    var timeLeftMs = 4000;
    var roundDurationMs = 4000;

    var stage = $("miniGameStage");
    stage.innerHTML =
      '<div class="mg-tf-wrap">' +
      '<div class="mg-tf-timer-track"><div class="mg-tf-timer-bar" id="mgTfTimerBar"></div></div>' +
      '<div class="mg-tf-card" id="mgTfCard"></div>' +
      '<div class="mg-tf-feedback" id="mgTfFeedback" hidden></div>' +
      '<div class="mg-tf-actions">' +
      '<button type="button" class="mg-tf-btn mg-tf-no" id="btnTfNo">ไม่ใช่ (ผิดคู่)</button>' +
      '<button type="button" class="mg-tf-btn mg-tf-yes" id="btnTfYes">ใช่ (ตรงกัน)</button>' +
      "</div>" +
      "</div>";

    function updateTfHud() {
      setHud({
        scoreText: "คะแนน " + score + (streak >= 2 ? " • สตรีค " + streak : ""),
        livesHtml: renderLivesHtml(lives, maxLives),
        timerText: "ข้อ " + Math.min(roundIdx + 1, totalRounds) + " / " + totalRounds
      });
    }

    function finishTf() {
      var accuracy = Math.round((correctCount / Math.max(1, totalRounds)) * 100);
      var passed = lives > 0 && accuracy >= 60;
      var xp = passed ? (accuracy >= 85 ? 8 : 6) : (correctCount >= 5 ? 3 : 0);
      renderResult({
        passed: passed,
        title: passed ? "ไวไฟสุดยอด! ผ่านด่านแล้ว" : "หมดหัวใจในรอบไวไฟแล้ว",
        subtitle: passed
          ? "ตาไวและแม่นคำศัพท์มากครับ แยกถูก–ผิดได้ในพริบตา!"
          : "รอบหน้าลองฟังเสียงและดูภาพให้ไวขึ้นอีกนิดนะ!",
        xp: xp,
        accuracy: accuracy,
        score: score,
        bestValue: score,
        lowerIsBetter: false,
        stats: [
          { label: "คะแนนรวม", value: String(score) },
          { label: "ตอบถูก", value: correctCount + " / " + totalRounds + " ข้อ" },
          { label: "สตรีคสูงสุด", value: maxStreak + " ต่อเนื่อง" }
        ]
      });
    }

    function nextTfRound() {
      if (lives <= 0 || roundIdx >= questions.length) {
        finishTf();
        return;
      }
      picWord = questions[roundIdx];
      isMatchTruth = Math.random() < 0.5;
      if (isMatchTruth) {
        shownWord = picWord;
      } else {
        var fake = pickUniqueDistractors(distPool, picWord, 1)[0];
        shownWord = fake || picWord;
        if (shownWord.id === picWord.id) isMatchTruth = true;
      }
      roundDurationMs = Math.max(2600, 4200 - streak * 160);
      timeLeftMs = roundDurationMs;
      locked = false;
      updateTfHud();

      if ($("mgTfFeedback")) $("mgTfFeedback").hidden = true;
      var card = $("mgTfCard");
      if (card) {
        card.className = "mg-tf-card";
        card.innerHTML =
          '<div class="mg-tf-side">' +
          '<div class="mg-tf-svg">' + getPicSvg(picWord, catId) + "</div>" +
          '<span class="mg-tf-caption">' + escapeHtml(picWord.meaningTh) + "</span>" +
          "</div>" +
          '<div class="mg-tf-eq">=</div>' +
          '<div class="mg-tf-side mg-tf-word-side">' +
          '<strong class="mg-tf-en">' + escapeHtml(shownWord.word) + "</strong>" +
          (!ctx.hidePhonetics && wordPronLine(shownWord) ? '<span class="mg-tf-phon">' + escapeHtml(wordPronLine(shownWord)) + "</span>" : "") +
          "</div>";
      }
      if ($("mgTfTimerBar")) {
        $("mgTfTimerBar").style.width = "100%";
        $("mgTfTimerBar").classList.remove("is-urgent");
      }
      audio.speakEnglish(shownWord.word, false);
    }

    function submitTf(choiceYes, timedOut) {
      if (locked) return;
      locked = true;
      var ok = !timedOut && (choiceYes === isMatchTruth);
      var card = $("mgTfCard");
      var fb = $("mgTfFeedback");

      if (ok) {
        audio.playCorrect();
        streak += 1;
        if (streak > maxStreak) maxStreak = streak;
        correctCount += 1;
        score += 10 + Math.min(15, (streak - 1) * 3);
        if (card) card.classList.add("is-ok");
        if (fb) {
          fb.hidden = false;
          fb.className = "mg-tf-feedback is-ok";
          fb.textContent = "ถูกต้อง! " + shownWord.word + " = " + shownWord.meaningTh;
        }
        emitReact(streak >= 3 ? "fire" : "smug", streak >= 3 ? "combo" : "minigameHit");
        roundIdx += 1;
        updateTfHud();
        addTimeout(nextTfRound, 520);
      } else {
        audio.playWrong();
        streak = 0;
        lives -= 1;
        if (card) card.classList.add("is-bad");
        if (fb) {
          fb.hidden = false;
          fb.className = "mg-tf-feedback is-bad";
          fb.textContent = (timedOut ? "หมดเวลา! " : "ผิดคู่! ") + shownWord.word + " แปลว่า " + shownWord.meaningTh;
        }
        emitReact(lives <= 0 ? "cry" : (lives === 1 ? "shock" : "facepalm"), lives === 1 ? "lowHearts" : "wrongFirst");
        roundIdx += 1;
        updateTfHud();
        addTimeout(nextTfRound, 1050);
      }
    }

    $("btnTfYes").addEventListener("click", function () { submitTf(true, false); });
    $("btnTfNo").addEventListener("click", function () { submitTf(false, false); });

    keyHandler = function (e) {
      if (locked) return;
      if (e.key === "ArrowRight" || e.key === "2" || e.key.toLowerCase() === "y") {
        submitTf(true, false);
      } else if (e.key === "ArrowLeft" || e.key === "1" || e.key.toLowerCase() === "n") {
        submitTf(false, false);
      }
    };
    window.addEventListener("keydown", keyHandler);

    nextTfRound();

    addInterval(function () {
      if (locked) return;
      timeLeftMs -= 50;
      var pct = Math.max(0, (timeLeftMs / roundDurationMs) * 100);
      var bar = $("mgTfTimerBar");
      if (bar) {
        bar.style.width = pct + "%";
        bar.classList.toggle("is-urgent", pct <= 30);
      }
      if (timeLeftMs <= 0) {
        submitTf(false, true);
      }
    }, 50);
  }

  // =========================================================================
  // GAME 5: LISTEN & SNAP (ฟังเสียงจับภาพ)
  // =========================================================================
  function runListenSnapGame(ctx) {
    var audio = getAudio();
    var catId = ctx.cat.id;
    var pool = ctx.words.length >= 6 ? ctx.words : ctx.allCatWords;
    var distPool = pool.length >= 6 ? pool : ctx.allCatWords;
    var totalRounds = Math.min(8, Math.max(5, pool.length));
    var targets = pickVisualWords(pool, totalRounds, catId);

    var roundIdx = 0;
    var correctCount = 0;
    var score = 0;
    var combo = 0;
    var locked = false;

    var stage = $("miniGameStage");
    var isZhSnap = (targets || []).some(function (p) { return hasChineseChars(p && p.word); });

    function renderSnapRound() {
      if (roundIdx >= targets.length) {
        var accuracy = Math.round((correctCount / Math.max(1, totalRounds)) * 100);
        var passed = accuracy >= 60;
        var xp = passed ? (accuracy >= 88 ? 8 : 6) : (correctCount >= 3 ? 3 : 0);
        renderResult({
          passed: passed,
          title: passed ? "หูเทพ! ฟังเสียงจับภาพสำเร็จ" : "จบด่านฟังเสียงจับภาพแล้ว",
          subtitle: passed
            ? "ทักษะการฟัง" + (isZhSnap ? "ภาษาจีนกลาง" : "ภาษาอังกฤษ") + "ดีเยี่ยมเลยครับ จับภาพได้แม่นมาก!"
            : "กดฟังช้าๆ ช่วยได้เยอะเลย ลองใหม่อีกรอบนะ!",
          xp: xp,
          accuracy: accuracy,
          score: score,
          bestValue: score,
          lowerIsBetter: false,
          stats: [
            { label: "คะแนนรวม", value: String(score) },
            { label: "ฟังถูกต้อง", value: correctCount + " / " + totalRounds + " ข้อ" },
            { label: "ความแม่นยำ", value: accuracy + "%" }
          ]
        });
        return;
      }

      locked = false;
      var target = targets[roundIdx];
      var distractors = pickUniqueDistractors(distPool, target, 3);
      var choices = shuffle([target].concat(distractors));
      var roundSvgs = window.LINGO_PICCARDS && typeof window.LINGO_PICCARDS.buildRoundSvgs === "function"
        ? window.LINGO_PICCARDS.buildRoundSvgs(choices, catId)
        : {};

      setHud({
        scoreText: "คะแนน " + score + (combo >= 2 ? " • คอมโบ x" + combo : ""),
        timerText: "ข้อ " + (roundIdx + 1) + " / " + totalRounds
      });

      stage.innerHTML =
        '<div class="mg-snap-wrap">' +
        '<div class="mg-snap-audio-panel">' +
        '<p class="mg-snap-prompt">ฟังเสียง' + (isZhSnap ? "ภาษาจีนกลาง" : "ภาษาอังกฤษ") + 'แล้วแตะการ์ดรูปภาพให้ตรงกัน</p>' +
        '<div class="mg-snap-audio-btns">' +
        '<button type="button" class="btn btn-primary mg-snap-play" id="btnSnapPlay">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.5a9 9 0 0 1 0 13"/></svg>' +
        "<span>ฟังเสียงอีกครั้ง</span>" +
        "</button>" +
        '<button type="button" class="btn btn-outline btn-sm" id="btnSnapSlow">ฟังช้าๆ</button>' +
        "</div>" +
        "</div>" +
        '<div class="mg-snap-grid" id="mgSnapGrid"></div>' +
        "</div>";

      $("btnSnapPlay").addEventListener("click", function () {
        audio.speakEnglish(target.word, false);
      });
      $("btnSnapSlow").addEventListener("click", function () {
        audio.speakEnglish(target.word, true);
      });

      var grid = $("mgSnapGrid");
      choices.forEach(function (item) {
        var card = document.createElement("button");
        card.type = "button";
        card.className = "mg-snap-card";
        card.setAttribute("data-id", item.id);
        card.innerHTML =
          '<div class="mg-snap-svg">' + (roundSvgs[item.id] || getPicSvg(item, catId)) + "</div>" +
          '<div class="mg-snap-th">' + escapeHtml(item.meaningTh) + "</div>" +
          '<div class="mg-snap-reveal" hidden>' +
            escapeHtml(item.word) +
            (!ctx.hidePhonetics && wordPronLine(item) ? " (" + escapeHtml(wordPronLine(item)) + ")" : "") +
          "</div>";

        card.addEventListener("click", function () {
          if (locked) return;
          locked = true;
          var ok = item.id === target.id;
          grid.querySelectorAll(".mg-snap-card").forEach(function (c) {
            var rev = c.querySelector(".mg-snap-reveal");
            if (c.getAttribute("data-id") === target.id) {
              c.classList.add("is-correct");
              if (rev) rev.hidden = false;
            }
          });
          var autoTimer = null;
          var advanceSnap = function () {
            if (autoTimer) {
              clearTimeout(autoTimer);
              autoTimer = null;
            }
            renderSnapRound();
          };
          if (ok) {
            audio.playCorrect();
            combo += 1;
            correctCount += 1;
            score += 10 + Math.min(10, (combo - 1) * 2);
            emitReact(combo >= 3 ? "fire" : "cheer", combo >= 3 ? "combo" : "minigameHit");
            roundIdx += 1;
            autoTimer = addTimeout(advanceSnap, 1400);
          } else {
            audio.playWrong();
            combo = 0;
            emitReact("shock", "wrongFirst");
            card.classList.add("is-wrong");
            var ownRev = card.querySelector(".mg-snap-reveal");
            if (ownRev) ownRev.hidden = false;
            roundIdx += 1;
            autoTimer = addTimeout(advanceSnap, 1850);
          }
          var audioPanel = stage.querySelector(".mg-snap-audio-btns");
          if (audioPanel && !$("btnSnapSkipWait")) {
            var skipBtn = document.createElement("button");
            skipBtn.type = "button";
            skipBtn.id = "btnSnapSkipWait";
            skipBtn.className = "btn btn-secondary btn-sm";
            skipBtn.textContent = "ข้อถัดไป";
            skipBtn.addEventListener("click", advanceSnap);
            audioPanel.appendChild(skipBtn);
          }
        });

        grid.appendChild(card);
      });

      audio.speakEnglish(target.word, false);
    }

    renderSnapRound();
  }

  // =========================================================================
  // LIFECYCLE CONTROLLER
  // =========================================================================
  function exitGame() {
    clearRuntime();
    var cb = activeCtx && activeCtx.onExit;
    activeGameId = null;
    if (typeof cb === "function") cb();
  }

  function start(gameId, ctx) {
    clearRuntime();
    activeGameId = gameId;
    activeCtx = ctx;

    var meta = getGameMeta(gameId);
    if ($("miniGameTitle")) $("miniGameTitle").textContent = meta.title;
    if ($("miniGameSub")) {
      $("miniGameSub").textContent =
        (ctx.cat ? ctx.cat.title : "") + (ctx.level ? " • ระดับ" + ctx.level.name : "");
    }
    setHud({ scoreText: "", livesHtml: "", timerText: "" });

    if ($("btnExitMiniGame")) {
      $("btnExitMiniGame").onclick = function () { exitGame(); };
    }
    if ($("btnRestartMiniGame")) {
      $("btnRestartMiniGame").onclick = function () { start(gameId, ctx); };
    }
    emitReact("wave", "minigameStart");

    if (gameId === "memory") {
      runMemoryGame(ctx);
    } else if (gameId === "rain") {
      runWordRainGame(ctx);
    } else if (gameId === "hangman") {
      runHangmanGame(ctx);
    } else if (gameId === "truefalse") {
      runTrueFalseGame(ctx);
    } else if (gameId === "snap") {
      runListenSnapGame(ctx);
    }
  }

  function stop() {
    clearRuntime();
    activeGameId = null;
  }

  function importBests(map) {
    if (!map || typeof map !== "object") return;
    try {
      localStorage.setItem(BEST_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  window.LINGO_MINIGAMES = {
    GAMES: GAMES,
    start: start,
    stop: stop,
    getBest: getBest,
    exportBests: loadBests,
    importBests: importBests
  };
})();
