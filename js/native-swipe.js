(function () {
  "use strict";

  // Mode 3: Native vs Textbook — Touch Swipe Quiz (v112)
  // Real pointer/touch drag physics + instant Native Upgrade card + audio + combo streak
  var hooks = null;
  var deck = [];
  var idx = 0;
  var score = 0;
  var streak = 0;
  var bestStreak = 0;
  var revealed = null; // { card, userSaidNative, isCorrect }
  var roundSize = 20; // 10 | 20 | 30 | 0 (all)
  var seenByLang = { en: {}, zh: {} };
  var STORAGE_KEY = "baklae_native_swipe_best_v1";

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

  function getCards(lang) {
    var d = window.LINGO_DATA;
    var all = (d && Array.isArray(d.NATIVE_SWIPE_CARDS)) ? d.NATIVE_SWIPE_CARDS : [];
    return all.filter(function (c) { return c.lang === lang; });
  }

  function speakPhrase(text, lang, audioOpts) {
    if (!window.LINGO_AUDIO) return;
    var arg = audioOpts || false;
    if (lang === "zh" && window.LINGO_AUDIO.speakChinese) {
      window.LINGO_AUDIO.speakChinese(text, arg);
    } else if (window.LINGO_AUDIO.speakEnglish) {
      window.LINGO_AUDIO.speakEnglish(text, arg);
    }
  }

  function stopAll() {
    if (window.LINGO_AUDIO && window.LINGO_AUDIO.stopSpeaking) {
      try { window.LINGO_AUDIO.stopSpeaking(); } catch (e) {}
    }
  }

  function startRound(customSize) {
    stopAll();
    if (typeof customSize === "number") roundSize = customSize;
    var curLang = hooks && typeof hooks.getTargetLang === "function" ? hooks.getTargetLang() : "en";
    var pool = getCards(curLang);
    var targetCount = roundSize > 0 ? Math.min(roundSize, pool.length) : pool.length;
    var seen = seenByLang[curLang] || (seenByLang[curLang] = {});
    var unseen = pool.filter(function (c) { return !seen[c.id]; });
    var picked = [];
    if (unseen.length >= targetCount) {
      picked = shuffle(unseen).slice(0, targetCount);
    } else {
      picked = shuffle(unseen);
      seenByLang[curLang] = {};
      var pickedIds = {};
      picked.forEach(function (c) { pickedIds[c.id] = true; });
      var rest = shuffle(pool.filter(function (c) { return !pickedIds[c.id]; }));
      picked = picked.concat(rest.slice(0, targetCount - picked.length));
    }
    picked.forEach(function (c) { seenByLang[curLang][c.id] = true; });
    deck = picked;
    idx = 0;
    score = 0;
    streak = 0;
    bestStreak = 0;
    revealed = null;
    render();
  }

  function judgeAnswer(userSaidNative) {
    if (revealed || idx >= deck.length) return;
    var card = deck[idx];
    var ok = (userSaidNative === Boolean(card.isNative));
    if (ok) {
      score += 1;
      streak += 1;
      if (streak > bestStreak) bestStreak = streak;
      if (window.LINGO_AUDIO && window.LINGO_AUDIO.playCorrect) window.LINGO_AUDIO.playCorrect();
      if (streak > 0 && streak % 3 === 0 && window.BAKLAE_FX && window.BAKLAE_FX.playCorrect) {
        window.BAKLAE_FX.playCorrect();
      }
    } else {
      streak = 0;
      if (window.LINGO_AUDIO && window.LINGO_AUDIO.playWrong) window.LINGO_AUDIO.playWrong();
    }
    revealed = { card: card, userSaidNative: userSaidNative, isCorrect: ok };
    render();
  }

  function nextCard() {
    stopAll();
    revealed = null;
    idx += 1;
    if (idx >= deck.length) {
      var prevBest = 0;
      try { prevBest = Number(localStorage.getItem(STORAGE_KEY) || 0) || 0; } catch (e) {}
      if (score > prevBest) {
        try { localStorage.setItem(STORAGE_KEY, String(score)); } catch (e) {}
      }
      if (hooks && typeof hooks.awardXp === "function") {
        var acc = deck.length ? (score / deck.length) : 0;
        var baseXp = Math.max(12, Math.min(80, Math.round(deck.length * (acc >= 0.7 ? 1.8 : 1.1))));
        hooks.awardXp(baseXp, "ปัดการ์ดเจ้าของภาษา: " + score + "/" + deck.length);
      }
    }
    render();
  }

  function bindSwipeGesture(cardEl) {
    if (!cardEl) return;
    var startX = 0;
    var curX = 0;
    var dragging = false;
    var stampRight = cardEl.querySelector(".ns-stamp-right");
    var stampLeft = cardEl.querySelector(".ns-stamp-left");

    function onDown(ev) {
      if (ev.target && ev.target.closest && ev.target.closest("button")) return;
      dragging = true;
      startX = ev.clientX;
      curX = 0;
      cardEl.classList.add("is-dragging");
      if (cardEl.setPointerCapture) {
        try { cardEl.setPointerCapture(ev.pointerId); } catch (e) {}
      }
    }

    function onMove(ev) {
      if (!dragging) return;
      curX = ev.clientX - startX;
      var rot = Math.max(-18, Math.min(18, curX / 14));
      cardEl.style.transform = "translate3d(" + curX + "px, 0, 0) rotate(" + rot + "deg)";
      var ratio = Math.min(1, Math.abs(curX) / 85);
      if (stampRight) stampRight.style.opacity = curX > 12 ? String(ratio) : "0";
      if (stampLeft) stampLeft.style.opacity = curX < -12 ? String(ratio) : "0";
    }

    function onUp() {
      if (!dragging) return;
      dragging = false;
      cardEl.classList.remove("is-dragging");
      if (curX >= 80) {
        cardEl.style.transform = "translate3d(420px, 0, 0) rotate(18deg)";
        cardEl.style.opacity = "0";
        setTimeout(function () { judgeAnswer(true); }, 140);
      } else if (curX <= -80) {
        cardEl.style.transform = "translate3d(-420px, 0, 0) rotate(-18deg)";
        cardEl.style.opacity = "0";
        setTimeout(function () { judgeAnswer(false); }, 140);
      } else {
        cardEl.style.transform = "";
        if (stampRight) stampRight.style.opacity = "0";
        if (stampLeft) stampLeft.style.opacity = "0";
      }
    }

    cardEl.addEventListener("pointerdown", onDown);
    cardEl.addEventListener("pointermove", onMove);
    cardEl.addEventListener("pointerup", onUp);
    cardEl.addEventListener("pointercancel", onUp);
  }

  function render() {
    var root = $("nativeSwipeRoot");
    if (!root) return;
    var curLang = hooks && typeof hooks.getTargetLang === "function" ? hooks.getTargetLang() : "en";
    var isZh = curLang === "zh";
    var total = deck.length || 10;

    if (idx >= deck.length && deck.length > 0) {
      var pct = Math.round((score / total) * 100);
      var xpEarned = Math.max(12, Math.min(80, Math.round(total * ((score / total) >= 0.7 ? 1.8 : 1.1))));
      var poolLen = getCards(curLang).length;
      var nextBtnLabel = roundSize > 0 ? ("สุ่มเล่นรอบใหม่ (" + Math.min(roundSize, poolLen) + " การ์ด)") : ("ลุยใหม่ทั้งคลัง (" + poolLen + " การ์ด)");
      root.innerHTML =
        '<div class="studio-wrap">' +
          '<div class="studio-topbar">' +
            '<button class="btn btn-outline btn-xs studio-back-btn" id="btnNsBackHome" type="button">' +
              '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
              '<span>หน้าหลัก</span>' +
            "</button>" +
            '<strong class="studio-topbar-title">สรุปผลปัดการ์ดเจ้าของภาษา</strong>' +
            '<span class="studio-counter">' + score + " / " + total + "</span>" +
          "</div>" +
          '<div class="ns-summary-card">' +
            '<span class="studio-kicker">จบรอบแล้ว • +' + xpEarned + " XP</span>" +
            '<h2>ตอบถูก ' + score + " / " + total + " ข้อ (" + pct + "%)</h2>" +
            '<p class="muted">คอมโบต่อเนื่องสูงสุด ' + bestStreak + " การ์ดติด • คลังคอร์สนี้มีทั้งหมด " + poolLen + " การ์ด สุ่มรอบใหม่ไม่ซ้ำการ์ดเดิม!</p>" +
            '<div class="rp-finish-actions">' +
              '<button type="button" class="btn btn-primary btn-sm" id="btnNsAgain">' + nextBtnLabel + "</button>" +
              '<button type="button" class="btn btn-outline btn-sm" id="btnNsHome2">กลับหน้าหลัก</button>' +
            "</div>" +
          "</div>" +
        "</div>";
      $("btnNsBackHome").addEventListener("click", function () { stopAll(); if (hooks && hooks.goHome) hooks.goHome(); });
      $("btnNsHome2").addEventListener("click", function () { stopAll(); if (hooks && hooks.goHome) hooks.goHome(); });
      $("btnNsAgain").addEventListener("click", function () { startRound(); });
      return;
    }

    var card = deck[idx];
    if (!card) return;
    var progPct = Math.round((idx / total) * 100);

    var stageHtml = "";
    if (!revealed) {
      stageHtml =
        '<div class="ns-deck-stage">' +
          '<p class="ns-swipe-hint">&larr; แปลตรงตัว &nbsp;&bull;&nbsp; เจ้าของภาษาพูดจริง &rarr;</p>' +
          '<div class="ns-swipe-card" id="nsActiveCard">' +
            '<span class="ns-stamp ns-stamp-left" aria-hidden="true">แปลตรงตัว!</span>' +
            '<span class="ns-stamp ns-stamp-right" aria-hidden="true">พูดจริงเป๊ะ!</span>' +
            '<span class="ns-card-ctx">' + escapeHtml(card.context) + "</span>" +
            '<p class="ns-card-phrase">' + escapeHtml(card.phrase) + "</p>" +
            (card.pinyin ? '<p class="ns-card-pinyin">' + escapeHtml(card.pinyin) + "</p>" : "") +
            '<button type="button" class="btn btn-outline btn-xs ns-listen-btn" id="btnNsListenCard">' +
              '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>' +
              '<span>ฟังเสียงประโยคนี้</span>' +
            "</button>" +
          "</div>" +
          '<div class="ns-action-row">' +
            '<button type="button" class="ns-judge-btn is-left" id="btnNsLeft">' +
              '<strong>แปลตรงตัว / แข็งไป</strong>' +
              '<small>ปัดซ้าย</small>' +
            "</button>" +
            '<button type="button" class="ns-judge-btn is-right" id="btnNsRight">' +
              '<strong>เจ้าของภาษาพูดจริง!</strong>' +
              '<small>ปัดขวา</small>' +
            "</button>" +
          "</div>" +
        "</div>";
    } else {
      var r = revealed;
      var c = r.card;
      stageHtml =
        '<div class="ns-reveal-card ' + (r.isCorrect ? "is-correct" : "is-wrong") + '">' +
          '<div class="ns-reveal-head">' +
            '<strong>' + (r.isCorrect ? "ตอบถูกเป๊ะ!" : "เกือบแล้ว! มาดูเฉลยกัน") + "</strong>" +
            '<span class="ns-verdict-pill ' + (c.isNative ? "is-native" : "is-textbook") + '">' +
              (c.isNative ? "เจ้าของภาษาพูดจริง" : "ประโยคนี้แปลตรงตัว/ผิดธรรมชาติ") +
            "</span>" +
          "</div>" +
          '<div class="ns-upgrade-box">' +
            '<span class="ns-upgrade-label">ประโยคแบบเจ้าของภาษาที่ควรใช้:</span>' +
            '<p class="ns-upgrade-phrase">' + escapeHtml(c.nativeUpgrade) + "</p>" +
            '<p class="ns-upgrade-th">' + escapeHtml(c.th) + "</p>" +
            '<div class="ns-upgrade-audio-row">' +
              '<button type="button" class="btn btn-outline btn-xs" id="btnNsSpeakUpgrade">ฟังเสียงปกติ</button>' +
              '<button type="button" class="btn btn-outline btn-xs" id="btnNsSpeakFast">ฟังแบบพูดจริง (เร็ว)</button>' +
              (!c.isNative ? '<button type="button" class="btn btn-outline btn-xs" id="btnNsSpeakSlowCompare">เทียบแบบตำราช้า</button>' : "") +
            "</div>" +
          "</div>" +
          '<p class="ns-explain">' + escapeHtml(c.explain) + "</p>" +
          '<button type="button" class="btn btn-primary btn-sm ns-next-btn" id="btnNsNext">' +
            (idx + 1 < total ? "การ์ดถัดไป" : "ดูสรุปคะแนน") +
          "</button>" +
        "</div>";
    }

    var poolCount = getCards(curLang).length;
    var sizeOptions = [
      { n: 10, label: "10 การ์ด" },
      { n: 20, label: "20 การ์ด" },
      { n: 30, label: "30 การ์ด" },
      { n: 0, label: "ลุยหมด (" + poolCount + ")" }
    ];
    var sizeBarHtml =
      '<div class="ns-size-bar" role="group" aria-label="เลือกจำนวนการ์ดต่อรอบ">' +
        sizeOptions.map(function (opt) {
          var active = roundSize === opt.n;
          return '<button type="button" class="ns-size-pill' + (active ? " is-active" : "") + '" data-ns-size="' + opt.n + '">' + opt.label + "</button>";
        }).join("") +
      "</div>";

    root.innerHTML =
      '<div class="studio-wrap">' +
        '<div class="studio-topbar">' +
          '<button class="btn btn-outline btn-xs studio-back-btn" id="btnNsBackHome" type="button">' +
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
            '<span>หน้าหลัก</span>' +
          "</button>" +
          '<strong class="studio-topbar-title">' + (isZh ? "ตำรา vs คนจีนพูดจริง" : "ตำรา vs ฝรั่งพูดจริง") + "</strong>" +
          '<span class="studio-counter">' + (idx + 1) + "/" + total + (streak >= 2 ? " • x" + streak : "") + "</span>" +
        "</div>" +
        sizeBarHtml +
        '<div class="studio-progress-bar"><div class="studio-progress-fill" style="width:' + progPct + '%"></div></div>' +
        stageHtml +
      "</div>";

    root.querySelectorAll("[data-ns-size]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sz = Number(btn.getAttribute("data-ns-size"));
        if (!isNaN(sz)) startRound(sz);
      });
    });

    $("btnNsBackHome").addEventListener("click", function () {
      stopAll();
      if (hooks && typeof hooks.goHome === "function") hooks.goHome();
    });

    if (!revealed) {
      bindSwipeGesture($("nsActiveCard"));
      $("btnNsLeft").addEventListener("click", function () { judgeAnswer(false); });
      $("btnNsRight").addEventListener("click", function () { judgeAnswer(true); });
      $("btnNsListenCard").addEventListener("click", function (ev) {
        ev.stopPropagation();
        speakPhrase(card.phrase, card.lang);
      });
    } else {
      $("btnNsNext").addEventListener("click", nextCard);
      $("btnNsSpeakUpgrade").addEventListener("click", function () {
        var cleanSpeech = revealed.card.nativeUpgrade.split("(")[0].trim();
        speakPhrase(cleanSpeech, revealed.card.lang);
      });
      if ($("btnNsSpeakFast")) {
        $("btnNsSpeakFast").addEventListener("click", function () {
          var cleanSpeech = revealed.card.nativeUpgrade.split("(")[0].trim();
          speakPhrase(cleanSpeech, revealed.card.lang, { rateScale: 1.24 });
        });
      }
      if ($("btnNsSpeakSlowCompare")) {
        $("btnNsSpeakSlowCompare").addEventListener("click", function () {
          speakPhrase(revealed.card.phrase, revealed.card.lang, { slow: true });
        });
      }
    }
  }

  function init(appHooks) {
    hooks = appHooks || {};
  }

  function openHub() {
    if (hooks && typeof hooks.showView === "function") {
      hooks.showView("nativeswipe");
    }
    startRound();
  }

  window.LINGO_NATIVE_SWIPE = {
    init: init,
    openHub: openHub,
    stop: stopAll
  };
})();
