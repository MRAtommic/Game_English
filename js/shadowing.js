(function () {
  "use strict";

  // Mode 2: Shadowing & A-B Repeat Studio (v112)
  // Studio Neural Audio + 60fps WordBoundary Karaoke + A-B Auto-Repeat Loop +
  // Real MediaRecorder Voice Compare (Native vs User) + Speech-to-Text Word-by-Word Scoring!
  var hooks = null;
  var activePack = null;
  var curIdx = 0;
  var isSlow = false;
  var showThai = true;
  var abLoopOn = false;
  var isPlayingNative = false;
  var currentAudio = null;
  var loopTimer = null;
  var syncRafId = 0;
  var activeSyncNodes = [];
  var mediaRecorder = null;
  var recChunks = [];
  var isRecording = false;
  var userAudioUrl = null;
  var userAudioEl = null;
  var recognition = null;
  var isCheckingSpeech = false;
  var lastCheck = null;
  var practicedLines = {};
  var STORAGE_KEY = "baklae_shadowing_progress_v1";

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
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {}; } catch (e) { return {}; }
  }

  function saveProgress(obj) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); } catch (e) {}
  }

  function getPacks() {
    var d = window.LINGO_DATA;
    return (d && Array.isArray(d.SHADOWING_PACKS)) ? d.SHADOWING_PACKS : [];
  }

  function getTimings(packId, lineNum) {
    var d = window.LINGO_DATA;
    var map = d && d.SHADOWING_TIMINGS;
    return (map && map[packId + "-s" + lineNum]) || null;
  }

  function stopSyncLoop() {
    if (syncRafId) {
      cancelAnimationFrame(syncRafId);
      syncRafId = 0;
    }
  }

  function clearSyncHighlight() {
    for (var i = 0; i < activeSyncNodes.length; i++) {
      activeSyncNodes[i].el.classList.remove("is-word-active", "is-word-spoken");
    }
    var bar = $("shAudioProgressBar");
    if (bar) bar.style.width = "0%";
  }

  function stopPlayback() {
    stopSyncLoop();
    if (loopTimer) {
      clearTimeout(loopTimer);
      loopTimer = null;
    }
    if (currentAudio) {
      try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {}
      currentAudio = null;
    }
    if (userAudioEl) {
      try { userAudioEl.pause(); userAudioEl.currentTime = 0; } catch (e) {}
      userAudioEl = null;
    }
    isPlayingNative = false;
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.stopSpeaking === "function") {
      try { window.LINGO_AUDIO.stopSpeaking(); } catch (e) {}
    }
  }

  function stopAll() {
    abLoopOn = false;
    stopPlayback();
    if (mediaRecorder && isRecording) {
      try { mediaRecorder.stop(); } catch (e) {}
      isRecording = false;
    }
    if (recognition && isCheckingSpeech) {
      try { recognition.stop(); } catch (e) {}
      isCheckingSpeech = false;
    }
  }

  function revokeUserAudio() {
    if (userAudioUrl) {
      try { URL.revokeObjectURL(userAudioUrl); } catch (e) {}
      userAudioUrl = null;
    }
  }

  function buildKaraokeHtml(text, timings) {
    if (!Array.isArray(timings) || !timings.length) {
      return escapeHtml(text);
    }
    var lower = text.toLowerCase();
    var cursor = 0;
    var out = "";
    for (var i = 0; i < timings.length; i++) {
      var tok = String(timings[i][2] || "").trim();
      if (!tok) continue;
      var pos = lower.indexOf(tok.toLowerCase(), cursor);
      if (pos === -1) continue;
      if (pos > cursor) out += escapeHtml(text.slice(cursor, pos));
      out += '<span class="fable-sync-word" data-w-start="' + timings[i][0] + '" data-w-end="' + timings[i][1] + '">' +
        escapeHtml(text.slice(pos, pos + tok.length)) +
        "</span>";
      cursor = pos + tok.length;
    }
    if (cursor < text.length) out += escapeHtml(text.slice(cursor));
    return out;
  }

  function cacheSyncNodes(container) {
    activeSyncNodes = [];
    if (!container) return;
    container.querySelectorAll(".fable-sync-word").forEach(function (el) {
      activeSyncNodes.push({
        el: el,
        start: parseFloat(el.getAttribute("data-w-start")) || 0,
        end: parseFloat(el.getAttribute("data-w-end")) || 0
      });
    });
  }

  function startKaraokeTracker(audioEl) {
    stopSyncLoop();
    function tick() {
      if (currentAudio !== audioEl || audioEl.paused || audioEl.ended) {
        syncRafId = 0;
        return;
      }
      var t = audioEl.currentTime;
      var dur = audioEl.duration || 0;
      var bar = $("shAudioProgressBar");
      if (bar && dur > 0) {
        bar.style.width = Math.min(100, (t / dur) * 100).toFixed(1) + "%";
      }
      for (var i = 0; i < activeSyncNodes.length; i++) {
        var n = activeSyncNodes[i];
        var isActive = t >= Math.max(0, n.start - 0.03) && t <= n.end + 0.08;
        var isSpoken = t > n.end + 0.08;
        n.el.classList.toggle("is-word-active", isActive);
        n.el.classList.toggle("is-word-spoken", isSpoken);
      }
      syncRafId = requestAnimationFrame(tick);
    }
    syncRafId = requestAnimationFrame(tick);
  }

  function playCurrentNative(onDoneCb) {
    if (!activePack) return;
    stopPlayback();
    var ln = activePack.lines[curIdx];
    if (!ln) return;
    isPlayingNative = true;
    syncStudioUi();

    function handleNativeEnded() {
      stopSyncLoop();
      isPlayingNative = false;
      var bar = $("shAudioProgressBar");
      if (bar) bar.style.width = "100%";
      syncStudioUi();
      if (typeof onDoneCb === "function") {
        onDoneCb();
      } else if (abLoopOn) {
        var badge = $("shLoopCountdown");
        if (badge) badge.textContent = "ถึงตาคุณพูดตาม... (วนซ้ำใน 1.8 วิ)";
        loopTimer = setTimeout(function () {
          if (abLoopOn && activePack) {
            if (badge) badge.textContent = "กำลังวนซ้ำ A-B อัตโนมัติ";
            playCurrentNative();
          }
        }, 1800);
      }
    }

    if (activePack.useTts) {
      speakTtsFallback(ln.text, activePack.lang, handleNativeEnded);
      return;
    }

    var url = "assets/shadowing/audio/" + activePack.id + "-s" + (curIdx + 1) + ".mp3";

    try {
      var a = new Audio(url);
      a.playbackRate = isSlow ? 0.75 : 1.0;
      currentAudio = a;
      a.onplay = function () {
        if (currentAudio === a) startKaraokeTracker(a);
      };
      a.onended = function () {
        if (currentAudio !== a) return;
        handleNativeEnded();
      };
      a.onerror = function () {
        if (currentAudio !== a) return;
        currentAudio = null;
        speakTtsFallback(ln.text, activePack.lang, handleNativeEnded);
      };
      var p = a.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          if (currentAudio === a) {
            currentAudio = null;
            speakTtsFallback(ln.text, activePack.lang, handleNativeEnded);
          }
        });
      }
    } catch (e) {
      speakTtsFallback(ln.text, activePack.lang, handleNativeEnded);
    }
  }

  function speakTtsFallback(text, lang, onEnd) {
    if (!window.LINGO_AUDIO) {
      isPlayingNative = false;
      syncStudioUi();
      return;
    }
    var gender = activePack && activePack.voice ? activePack.voice : undefined;
    var done = function () {
      if (typeof onEnd === "function") onEnd();
      else { isPlayingNative = false; syncStudioUi(); }
    };
    if (lang === "zh" && window.LINGO_AUDIO.speakChinese) {
      window.LINGO_AUDIO.speakChinese(text, Boolean(isSlow), done, gender);
    } else if (window.LINGO_AUDIO.speakEnglish) {
      window.LINGO_AUDIO.speakEnglish(text, Boolean(isSlow), done, gender);
    } else {
      done();
    }
  }

  function toggleRecordVoice() {
    if (isRecording && mediaRecorder) {
      try { mediaRecorder.stop(); } catch (e) {}
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      lastCheck = { error: "เบราว์เซอร์นี้ยังไม่รองรับการอัดเสียงเทียบ — ใช้ปุ่ม 'ตรวจความชัดทีละคำ' แทนได้ครับ" };
      renderStudio();
      return;
    }
    abLoopOn = false;
    stopPlayback();
    recChunks = [];
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var mr = new MediaRecorder(stream);
      mediaRecorder = mr;
      isRecording = true;
      lastCheck = null;
      syncStudioUi();

      mr.ondataavailable = function (ev) {
        if (ev.data && ev.data.size > 0) recChunks.push(ev.data);
      };
      mr.onstop = function () {
        isRecording = false;
        stream.getTracks().forEach(function (t) { t.stop(); });
        revokeUserAudio();
        if (recChunks.length) {
          var blob = new Blob(recChunks, { type: mr.mimeType || "audio/webm" });
          userAudioUrl = URL.createObjectURL(blob);
          markLinePracticed();
        }
        renderStudio();
      };
      mr.start();
    }).catch(function () {
      isRecording = false;
      lastCheck = { error: "กรุณาอนุญาตการใช้ไมโครโฟนเพื่ออัดเสียงเทียบกับเจ้าของภาษาครับ" };
      renderStudio();
    });
  }

  function playSideBySideCompare() {
    if (!userAudioUrl) return;
    abLoopOn = false;
    playCurrentNative(function () {
      loopTimer = setTimeout(function () {
        if (!userAudioUrl) return;
        try {
          var ua = new Audio(userAudioUrl);
          userAudioEl = ua;
          var badge = $("shCompareStatus");
          if (badge) badge.textContent = "กำลังเล่นเสียงของคุณ...";
          ua.onended = function () {
            if (badge) badge.textContent = "ฟังเทียบจบแล้ว!";
          };
          ua.play();
        } catch (e) {}
      }, 450);
    });
  }

  function runWordAccuracyCheck() {
    if (!activePack) return;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      lastCheck = { error: "เบราว์เซอร์นี้ไม่รองรับการตรวจคำพูดอัตโนมัติ (แนะนำ Chrome/Edge) — ใช้ปุ่มอัดเสียงเทียบได้ครับ" };
      renderStudio();
      return;
    }
    abLoopOn = false;
    stopPlayback();
    var rec = new SR();
    recognition = rec;
    rec.lang = activePack.lang === "zh" ? "zh-CN" : "en-US";
    rec.interimResults = false;
    isCheckingSpeech = true;
    lastCheck = null;
    syncStudioUi();

    rec.onresult = function (ev) {
      isCheckingSpeech = false;
      var spoken = (ev.results && ev.results[0] && ev.results[0][0]) ? ev.results[0][0].transcript : "";
      var ln = activePack.lines[curIdx];
      lastCheck = evaluateShadowSpeech(ln.text, spoken, activePack.lang);
      markLinePracticed();
      if (lastCheck.pct >= 75 && window.LINGO_AUDIO && window.LINGO_AUDIO.playCorrect) {
        window.LINGO_AUDIO.playCorrect();
      }
      renderStudio();
    };
    rec.onerror = function (ev) {
      isCheckingSpeech = false;
      lastCheck = { error: ev && ev.error === "not-allowed" ? "กรุณาอนุญาตการใช้ไมโครโฟนก่อนนะครับ" : "ไม่ได้ยินเสียงพูด ลองพูดให้ชิดไมค์อีกนิดครับ" };
      renderStudio();
    };
    rec.onend = function () {
      if (isCheckingSpeech) {
        isCheckingSpeech = false;
        syncStudioUi();
      }
    };
    try { rec.start(); } catch (e) { isCheckingSpeech = false; syncStudioUi(); }
  }

  function shadowWordMatch(a, b) {
    if (a === b) return true;
    if (a.length >= 4 && b.length >= 4) {
      if (a.indexOf(b) === 0 && a.length - b.length <= 2) return true;
      if (b.indexOf(a) === 0 && b.length - a.length <= 2) return true;
    }
    return false;
  }

  function levenshtein(a, b) {
    var m = a.length;
    var n = b.length;
    var d = [];
    for (var i = 0; i <= m; i++) d[i] = [i];
    for (var j = 0; j <= n; j++) d[0][j] = j;
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        var cost = a[r - 1] === b[c - 1] ? 0 : 1;
        d[r][c] = Math.min(d[r - 1][c] + 1, d[r][c - 1] + 1, d[r - 1][c - 1] + cost);
      }
    }
    return d[m][n];
  }

  function diagnoseThaiPronunciationTip(targetWord, heardWord) {
    var t = String(targetWord || "").toLowerCase().replace(/[^a-z']/g, "");
    var h = String(heardWord || "").toLowerCase().replace(/[^a-z']/g, "");
    if (!t) return null;
    if ((/(s|es|ed)$/.test(t)) && h && t.indexOf(h) === 0 && h.length >= 2) {
      return { key: "ending", tip: 'อย่าลืมออกเสียงท้าย -s / -ed เบาๆ ในคำว่า "' + targetWord + '"' };
    }
    if (t.indexOf("th") !== -1) {
      return { key: "th", tip: 'คำว่า "' + targetWord + '" ให้แลบลิ้นแตะฟันบนเบาๆ แล้วเป่าลม (เสียง th)' };
    }
    if ((/[rl]/.test(t)) && (!h || h.indexOf("l") !== -1 || h.indexOf("r") !== -1)) {
      return { key: "rl", tip: 'ระวังเสียง R/L ในคำว่า "' + targetWord + '" (เสียง R ห่อลิ้นไม่แตะเพดาน)' };
    }
    if (t.indexOf("v") !== -1) {
      return { key: "vw", tip: 'คำว่า "' + targetWord + '" ให้ฟันบนแตะริมฝีปากล่างสั่นคอเบาๆ (เสียง V)' };
    }
    if (/^(str|spr|tr|pl|pr|cl|cr|fl|fr|br|bl)/.test(t)) {
      return { key: "cluster", tip: 'ออกเสียงพยัญชนะควบกล้ำต้นคำ "' + targetWord + '" ติดกัน ไม่ต้องใส่เสียง "อะ" คั่น' };
    }
    return { key: "general", tip: 'กดที่คำว่า "' + targetWord + '" เพื่อฟังช้าๆ แล้วพูดซ้ำอีกครั้ง' };
  }

  function recordPronWeakspot(key) {
    if (!key || key === "general") return;
    try {
      var map = JSON.parse(localStorage.getItem("baklae_pron_weakspots_v1") || "{}") || {};
      map[key] = (map[key] || 0) + 1;
      localStorage.setItem("baklae_pron_weakspots_v1", JSON.stringify(map));
    } catch (e) {}
  }

  function evaluateShadowSpeech(target, spoken, lang) {
    var tDisplay = [];
    var tClean = [];
    var sClean = [];

    if (lang === "zh") {
      tClean = String(target || "").replace(/[^\u4e00-\u9fff0-9]/g, "").split("").filter(Boolean);
      tDisplay = tClean.slice();
      sClean = String(spoken || "").replace(/[^\u4e00-\u9fff0-9]/g, "").split("").filter(Boolean);
    } else {
      tDisplay = String(target || "").trim().split(/\s+/).filter(Boolean);
      tClean = tDisplay.map(function (w) { return w.toLowerCase().replace(/[^a-z0-9']/g, ""); });
      sClean = String(spoken || "").toLowerCase().replace(/[^a-z0-9'\s]/g, " ").trim().split(/\s+/).filter(Boolean);
    }

    var m = tClean.length;
    var n = sClean.length;
    if (!m || !n) {
      return {
        spoken: spoken,
        pct: 0,
        tips: [],
        tokens: tDisplay.map(function (w) { return { word: w, ok: false, status: "miss", heard: "", tip: null }; })
      };
    }

    // LCS alignment enforces true word order (prevents backwards/scrambled cheating!)
    var dp = [];
    for (var i = 0; i <= m; i++) dp[i] = new Array(n + 1).fill(0);
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        var eq = lang === "zh" ? (tClean[r - 1] === sClean[c - 1]) : shadowWordMatch(tClean[r - 1], sClean[c - 1]);
        dp[r][c] = eq ? dp[r - 1][c - 1] + 1 : Math.max(dp[r - 1][c], dp[r][c - 1]);
      }
    }

    var matchedIdx = {};
    var ri = m;
    var ci = n;
    while (ri > 0 && ci > 0) {
      var eqBack = lang === "zh" ? (tClean[ri - 1] === sClean[ci - 1]) : shadowWordMatch(tClean[ri - 1], sClean[ci - 1]);
      if (eqBack) {
        matchedIdx[ri - 1] = true;
        ri -= 1;
        ci -= 1;
      } else if (dp[ri - 1][ci] >= dp[ri][ci - 1]) {
        ri -= 1;
      } else {
        ci -= 1;
      }
    }

    var closeHits = 0;
    var tips = [];
    var seenTipKeys = {};
    var tokens = tDisplay.map(function (w, idx) {
      if (matchedIdx[idx]) {
        return { word: w, ok: true, status: "ok", heard: w, tip: null };
      }
      var tc = tClean[idx];
      var bestHeard = "";
      var bestDist = 99;
      if (lang !== "zh" && tc) {
        for (var si = 0; si < sClean.length; si++) {
          var dist = levenshtein(tc, sClean[si]);
          if (dist < bestDist) {
            bestDist = dist;
            bestHeard = sClean[si];
          }
        }
      }
      var maxCloseDist = tc.length >= 5 ? 2 : 1;
      var isClose = lang !== "zh" && tc.length >= 2 && bestDist <= maxCloseDist;
      if (isClose) closeHits += 1;
      var diag = lang !== "zh" ? diagnoseThaiPronunciationTip(w, isClose ? bestHeard : "") : null;
      if (diag && diag.key && !seenTipKeys[diag.key] && tips.length < 2) {
        seenTipKeys[diag.key] = true;
        tips.push(diag.tip);
        recordPronWeakspot(diag.key);
      }
      return {
        word: w,
        ok: false,
        status: isClose ? "close" : "miss",
        heard: isClose ? bestHeard : "",
        tip: diag ? diag.tip : null
      };
    });

    var exactHits = Object.keys(matchedIdx).length;
    var effectiveHits = exactHits + closeHits * 0.55;
    var recall = effectiveHits / m;
    var precision = Math.min(1, effectiveHits / n);
    var beta2 = 1.96;
    var pct = effectiveHits ? Math.min(100, Math.round((((1 + beta2) * precision * recall) / (beta2 * precision + recall)) * 100)) : 0;

    return { spoken: spoken, pct: pct, tokens: tokens, tips: tips };
  }

  function markLinePracticed() {
    if (!activePack) return;
    practicedLines[curIdx] = true;
    var practicedCount = Object.keys(practicedLines).length;
    if (practicedCount >= activePack.lines.length) {
      var prog = loadProgress();
      var already = Boolean(prog[activePack.id] && prog[activePack.id].done);
      prog[activePack.id] = { done: true, updatedAt: Date.now() };
      saveProgress(prog);
      if (!already && hooks && typeof hooks.awardXp === "function") {
        hooks.awardXp(20, "ฝึก Shadowing ครบชุด: " + activePack.titleTh);
      }
    }
  }

  function syncStudioUi() {
    var playBtn = $("btnShPlayNative");
    if (playBtn) {
      playBtn.innerHTML = isPlayingNative
        ? '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg><span>หยุดเสียง</span>'
        : '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>ฟังเจ้าของภาษา</span>';
    }
    var loopBtn = $("btnShAbLoop");
    if (loopBtn) {
      loopBtn.classList.toggle("is-active", abLoopOn);
      loopBtn.textContent = abLoopOn ? "A-B วนซ้ำ: เปิด" : "A-B วนซ้ำ";
    }
    var speedBtn = $("btnShSpeed");
    if (speedBtn) {
      speedBtn.classList.toggle("is-active", isSlow);
      speedBtn.textContent = isSlow ? "0.75x" : "1.0x";
    }
    var recBtn = $("btnShRecord");
    if (recBtn) {
      recBtn.classList.toggle("is-recording", isRecording);
      recBtn.innerHTML = isRecording
        ? '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg><span>หยุดอัดเสียง</span>'
        : '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="6"/></svg><span>อัดเสียงเทียบ</span>';
    }
    var chkBtn = $("btnShCheckSpeech");
    if (chkBtn) {
      chkBtn.classList.toggle("is-recording", isCheckingSpeech);
      chkBtn.textContent = isCheckingSpeech ? "กำลังฟังเสียงคุณ..." : "ตรวจความชัดทีละคำ";
    }
  }

  function renderHub() {
    stopAll();
    revokeUserAudio();
    activePack = null;
    var root = $("shadowingRoot");
    if (!root) return;

    var curLang = hooks && typeof hooks.getTargetLang === "function" ? hooks.getTargetLang() : "en";
    var isZh = curLang === "zh";
    var list = getPacks().filter(function (p) { return p.lang === curLang; });
    var prog = loadProgress();
    var doneCount = list.filter(function (p) { return prog[p.id] && prog[p.id].done; }).length;

    root.innerHTML =
      '<div class="studio-wrap">' +
        '<div class="studio-topbar">' +
          '<button class="btn btn-outline btn-xs studio-back-btn" id="btnShBackHome" type="button">' +
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
            '<span>หน้าหลัก</span>' +
          "</button>" +
          '<span class="studio-counter">ฝึกครบแล้ว ' + doneCount + " / " + list.length + " ชุด</span>" +
        "</div>" +
        '<div class="studio-hero is-sh">' +
          '<span class="studio-kicker">' + (isZh ? "Shadowing Studio • วนซ้ำ A-B • อัดเสียงเทียบ" : "Shadowing & A-B Repeat Studio • อัดเสียงเทียบจริง") + "</span>" +
          "<h1>" + (isZh ? "สตูดิโอฝึกพูดตามเจ้าของภาษาจีน" : "สตูดิโอฝึกพูดตามเจ้าของภาษา") + "</h1>" +
          '<p class="muted">ฟังเจ้าของภาษาแบบวนซ้ำ A-B ปรับช้า 0.75x อัดเสียงตัวเองฟังเทียบแบบช็อตต่อช็อต และตรวจความชัดทีละคำ</p>' +
        "</div>" +
        '<div class="studio-cards-grid">' +
          list.map(function (p) {
            var isDone = Boolean(prog[p.id] && prog[p.id].done);
            return (
              '<article class="studio-card" style="--st-accent:' + escapeHtml(p.accent) + '">' +
                '<div class="studio-card-top">' +
                  '<span class="studio-level-pill">' + escapeHtml(p.level) + "</span>" +
                  (isDone ? '<span class="studio-done-pill">ฝึกครบแล้ว</span>' : '<span class="studio-meta-pill">' + p.lines.length + " ประโยคจริง</span>") +
                "</div>" +
                '<h2>' + escapeHtml(p.titleEn) + "</h2>" +
                '<p class="studio-card-th">' + escapeHtml(p.titleTh) + "</p>" +
                '<p class="studio-card-desc muted">' + escapeHtml(p.subtitle) + "</p>" +
                '<button type="button" class="btn btn-soft btn-sm studio-card-btn" data-open-sh="' + escapeHtml(p.id) + '">' +
                  (isDone ? "ฝึก Shadowing อีกรอบ" : "เข้าสตูดิโอฝึกพูด") +
                "</button>" +
              "</article>"
            );
          }).join("") +
        "</div>" +
      "</div>";

    $("btnShBackHome").addEventListener("click", function () {
      stopAll();
      if (hooks && typeof hooks.goHome === "function") hooks.goHome();
    });
    root.querySelectorAll("[data-open-sh]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openPack(btn.getAttribute("data-open-sh"));
      });
    });
  }

  function openPack(id) {
    var found = getPacks().find(function (p) { return p.id === id; });
    if (!found) return;
    stopAll();
    revokeUserAudio();
    activePack = found;
    curIdx = 0;
    lastCheck = null;
    practicedLines = {};
    renderStudio();
  }

  function renderStudio() {
    var root = $("shadowingRoot");
    if (!root || !activePack) return;
    var ln = activePack.lines[curIdx];
    var total = activePack.lines.length;
    var timings = getTimings(activePack.id, curIdx + 1);

    var checkHtml = "";
    if (lastCheck) {
      if (lastCheck.error) {
        checkHtml = '<div class="sh-feedback-box is-warn">' + escapeHtml(lastCheck.error) + "</div>";
      } else {
        var grade = lastCheck.pct >= 85 ? "is-great" : (lastCheck.pct >= 60 ? "is-ok" : "is-warn");
        var badgeTxt = lastCheck.pct >= 85 ? "ชัดมากระดับเจ้าของภาษา" : (lastCheck.pct >= 60 ? "ใกล้เป๊ะแล้ว แตะคำสีเหลือง/แดงเพื่อฟังช้าๆ ได้เลย" : "แตะคำสีแดงเพื่อฟังทีละคำ แล้วลองพูดซ้ำนะครับ");
        var tipsHtml = (Array.isArray(lastCheck.tips) && lastCheck.tips.length)
          ? '<ul class="sh-accent-tips">' + lastCheck.tips.map(function (tp) { return '<li>' + escapeHtml(tp) + '</li>'; }).join("") + '</ul>'
          : '';
        checkHtml =
          '<div class="sh-feedback-box ' + grade + '">' +
            '<div class="sh-fb-head"><strong>ความชัด ' + lastCheck.pct + "%</strong><span>" + badgeTxt + "</span></div>" +
            '<div class="sh-word-chips">' +
              lastCheck.tokens.map(function (t) {
                var st = t.status || (t.ok ? "ok" : "miss");
                var cls = st === "ok" ? "is-hit" : (st === "close" ? "is-close" : "is-miss");
                var titleAttr = st === "ok" ? "ชัดเจน" : (t.tip || "แตะเพื่อฟังคำนี้ช้าๆ");
                return '<button type="button" class="sh-wchip ' + cls + '" data-sh-speak-word="' + escapeHtml(t.word) + '" title="' + escapeHtml(titleAttr) + '">' + escapeHtml(t.word) + "</button>";
              }).join("") +
            "</div>" +
            tipsHtml +
            '<small class="muted">ระบบได้ยินว่า: "' + escapeHtml(lastCheck.spoken) + '"</small>' +
          "</div>";
      }
    }

    var compareHtml = userAudioUrl
      ? '<div class="sh-compare-bar">' +
          '<div class="sh-compare-btns">' +
            '<button type="button" class="btn btn-primary btn-xs" id="btnShPlayCompare">ฟังเทียบคู่</button>' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnShPlayMine">ฟังเสียงเรา</button>' +
          "</div>" +
          '<span class="sh-compare-note" id="shCompareStatus">อัดเสียงแล้ว — กดฟังเทียบกับเจ้าของภาษาได้เลย</span>' +
        "</div>"
      : "";

    root.innerHTML =
      '<div class="studio-wrap" style="--st-accent:' + escapeHtml(activePack.accent) + '">' +
        '<div class="studio-topbar">' +
          '<button class="btn btn-outline btn-xs studio-back-btn" id="btnShBackHub" type="button">' +
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
            '<span>กลับ</span>' +
          "</button>" +
          '<strong class="studio-topbar-title">' + escapeHtml(activePack.titleTh) + "</strong>" +
          '<button class="btn btn-outline btn-xs" id="btnShToggleTh" type="button">' + (showThai ? "ปิดแปล" : "เปิดแปล") + "</button>" +
        "</div>" +

        '<div class="sh-step-pills">' +
          activePack.lines.map(function (_, idx) {
            return '<button type="button" class="sh-step-pill' + (idx === curIdx ? " is-current" : "") + (practicedLines[idx] ? " is-done" : "") + '" data-sh-step="' + idx + '">ประโยค ' + (idx + 1) + "</button>";
          }).join("") +
        "</div>" +

        '<div class="sh-stage-card">' +
          '<div class="fable-line-audio-track"><div class="fable-line-audio-fill" id="shAudioProgressBar"></div></div>' +
          '<div class="sh-stage-meta">' +
            '<span class="studio-level-pill">' + escapeHtml(activePack.level) + "</span>" +
            '<span class="sh-loop-status" id="shLoopCountdown">' + (abLoopOn ? "กำลังวนซ้ำ A-B อัตโนมัติ" : "ฟังแล้วพูดตามทันที") + "</span>" +
          "</div>" +
          '<p class="sh-main-line" id="shMainLine">' + buildKaraokeHtml(ln.text, timings) + "</p>" +
          (ln.pinyin ? '<p class="sh-pinyin">' + escapeHtml(ln.pinyin) + "</p>" : "") +
          (showThai ? '<p class="sh-th">' + escapeHtml(ln.th) + "</p>" : "") +
          '<div class="sh-focus-tip"><strong>จุดเน้นการออกเสียง:</strong> ' + escapeHtml(ln.focus) + "</div>" +

          '<div class="sh-controls-grid">' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnShPlayNative">ฟังเจ้าของภาษา</button>' +
            '<button type="button" class="btn btn-outline btn-sm sh-toggle-btn" id="btnShAbLoop">A-B วนซ้ำ</button>' +
            '<button type="button" class="btn btn-outline btn-sm sh-toggle-btn" id="btnShSpeed">1.0x</button>' +
          "</div>" +

          '<div class="sh-mic-actions">' +
            '<button type="button" class="btn btn-outline btn-sm sh-rec-btn" id="btnShRecord">อัดเสียงเทียบ</button>' +
            '<button type="button" class="btn btn-primary btn-sm sh-check-btn" id="btnShCheckSpeech">ตรวจความชัดทีละคำ</button>' +
          "</div>" +

          compareHtml +
          checkHtml +
        "</div>" +

        '<div class="sh-nav-row">' +
          '<button type="button" class="btn btn-outline btn-sm" id="btnShPrev"' + (curIdx === 0 ? " disabled" : "") + '>ประโยคก่อนหน้า</button>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btnShNext">' + (curIdx + 1 < total ? "ประโยคถัดไป" : "จบชุดฝึก & กลับหน้ารวม") + "</button>" +
        "</div>" +
      "</div>";

    cacheSyncNodes($("shMainLine"));
    syncStudioUi();

    $("btnShBackHub").addEventListener("click", renderHub);
    $("btnShToggleTh").addEventListener("click", function () {
      showThai = !showThai;
      renderStudio();
    });
    $("btnShPlayNative").addEventListener("click", function () {
      if (isPlayingNative) {
        abLoopOn = false;
        stopPlayback();
        clearSyncHighlight();
        syncStudioUi();
      } else {
        playCurrentNative();
      }
    });
    $("btnShAbLoop").addEventListener("click", function () {
      abLoopOn = !abLoopOn;
      if (abLoopOn) playCurrentNative();
      else {
        stopPlayback();
        syncStudioUi();
      }
    });
    $("btnShSpeed").addEventListener("click", function () {
      isSlow = !isSlow;
      if (currentAudio) {
        try { currentAudio.playbackRate = isSlow ? 0.75 : 1.0; } catch (e) {}
      }
      syncStudioUi();
    });
    $("btnShRecord").addEventListener("click", toggleRecordVoice);
    $("btnShCheckSpeech").addEventListener("click", function () {
      if (isCheckingSpeech) {
        stopAll();
        syncStudioUi();
      } else {
        runWordAccuracyCheck();
      }
    });
    root.querySelectorAll("[data-sh-speak-word]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var w = chip.getAttribute("data-sh-speak-word");
        if (w && window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakEnglish === "function") {
          window.LINGO_AUDIO.speakEnglish(w, { slow: true });
        }
      });
    });

    if ($("btnShPlayCompare")) {
      $("btnShPlayCompare").addEventListener("click", playSideBySideCompare);
    }
    if ($("btnShPlayMine")) {
      $("btnShPlayMine").addEventListener("click", function () {
        if (!userAudioUrl) return;
        stopPlayback();
        try {
          var ua = new Audio(userAudioUrl);
          userAudioEl = ua;
          ua.play();
        } catch (e) {}
      });
    }

    root.querySelectorAll("[data-sh-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        stopAll();
        revokeUserAudio();
        curIdx = Number(btn.getAttribute("data-sh-step"));
        lastCheck = null;
        renderStudio();
      });
    });

    $("btnShPrev").addEventListener("click", function () {
      if (curIdx <= 0) return;
      stopAll();
      revokeUserAudio();
      curIdx -= 1;
      lastCheck = null;
      renderStudio();
    });
    $("btnShNext").addEventListener("click", function () {
      stopAll();
      revokeUserAudio();
      if (curIdx + 1 < total) {
        curIdx += 1;
        lastCheck = null;
        renderStudio();
      } else {
        renderHub();
      }
    });
  }

  function init(appHooks) {
    hooks = appHooks || {};
  }

  function openHub() {
    if (hooks && typeof hooks.showView === "function") {
      hooks.showView("shadowing");
    }
    renderHub();
  }

  window.LINGO_SHADOWING = {
    init: init,
    openHub: openHub,
    stop: stopAll
  };
})();
