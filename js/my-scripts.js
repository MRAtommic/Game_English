/* ==========================================================================
   Baklae My Scripts & Presentation Coach Studio (v130)
   - Strictly isolated per account key (guest / Google UID — zero cross-account mixing)
   - Add / Edit / Delete personal English or Chinese scripts & dialogues
   - Smart paste auto-splitter (paragraphs -> lines/sentences + Speaker: labels)
   - Line-by-Line OR Full Presentation Run rehearsal modes
   - Teleprompter memory modes: Full / First-Words Hint / Blind Memorization
   - Simultaneous MediaRecorder audio playback + Continuous SpeechRecognition
   - True DP/LCS word-by-word alignment, WPM pacing analysis & tap-to-hear missed words
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_PREFIX = "baklae_my_scripts_v1::";

  var hooks = {
    showView: function () {},
    goHome: function () {},
    getTargetLang: function () { return "en"; },
    getAccountKey: function () { return "guest"; },
    getAccountLabel: function () { return "ผู้เรียน (Guest)"; },
    awardXp: function () {},
    showToast: function () {}
  };

  // UI state
  var mode = "hub"; // hub | editor | practice
  var activeScriptId = null;
  var editingScriptId = null;
  var editorDraft = null;
  var practiceMode = "line"; // line | full
  var memoryMode = "full"; // full | hint | blind
  var curLineIdx = 0;
  var playbackRate = 1.0;
  var pendingDeleteId = null;

  // Live recording & recognition state
  var isMobileDevice = /Android|iPhone|iPad|iPod/i.test((typeof navigator !== "undefined" && navigator.userAgent) || "");
  var captureMode = isMobileDevice ? "check" : "both"; // both | check | audio
  var isRecording = false;
  var isFinalizing = false;
  var recStartMs = 0;
  var recTimerId = 0;
  var finalizeTimerId = 0;
  var srStartDelayId = 0;
  var mediaStream = null;
  var mediaRecorder = null;
  var audioCtx = null;
  var micAnalyser = null;
  var micLevelData = null;
  var audioChunks = [];
  var lastRecordingUrl = "";
  var lastRecordingExt = "webm";
  var recognition = null;
  var committedTranscript = "";
  var sessionFinalTranscript = "";
  var interimTranscript = "";
  var lastSrError = "";
  var lastAnalysis = null;
  var manualStopRequested = false;
  var activeScriptRef = null;
  var speakHighlightTimer = 0;

  function $(id) { return document.getElementById(id); }

  function getAudio() { return window.LINGO_AUDIO || null; }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getStorageKey() {
    var acc = (hooks && typeof hooks.getAccountKey === "function" ? hooks.getAccountKey() : "guest") || "guest";
    return STORAGE_PREFIX + String(acc).trim();
  }

  function loadScripts() {
    try {
      var raw = localStorage.getItem(getStorageKey());
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveScripts(list) {
    try {
      localStorage.setItem(getStorageKey(), JSON.stringify(Array.isArray(list) ? list : []));
    } catch (e) {}
  }

  function findScript(id) {
    var list = loadScripts();
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id) return list[i];
    }
    return null;
  }

  function updateScript(updated) {
    var list = loadScripts();
    var replaced = false;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === updated.id) {
        list[i] = updated;
        replaced = true;
        break;
      }
    }
    if (!replaced) list.unshift(updated);
    saveScripts(list);
  }

  function deleteScriptById(id) {
    var list = loadScripts().filter(function (s) { return s && s.id !== id; });
    saveScripts(list);
  }

  // ---------------- Smart Text Splitting (Paragraph / Dialogue -> Practice Lines) ----------------
  function splitRawTextToLines(rawText) {
    var text = String(rawText || "").replace(/\r\n/g, "\n").trim();
    if (!text) return [];
    var rawLines = text.split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
    var out = [];

    rawLines.forEach(function (ln) {
      var speaker = "";
      var body = ln;
      // Detect optional dialogue prefix e.g. "Me: Hello" or "A: Good morning"
      var spMatch = ln.match(/^([A-Za-z0-9\u0E00-\u0E7F\u4E00-\u9FFF _-]{1,22})[:：]\s*(.+)$/);
      if (spMatch && spMatch[2]) {
        speaker = spMatch[1].trim();
        body = spMatch[2].trim();
      }
      // If a single line is very long (>140 chars or >2 sentences), split cleanly by sentence boundaries
      if (body.length > 140) {
        var sentences = body.match(/[^.!?。！？]+[.!?。！？]+|[^.!?。！？]+$/g) || [body];
        var buf = "";
        sentences.forEach(function (sent) {
          var s = sent.trim();
          if (!s) return;
          if (buf && (buf.length + s.length) > 130) {
            out.push({ speaker: speaker, text: buf.trim(), noteTh: "" });
            buf = s;
          } else {
            buf = buf ? (buf + " " + s) : s;
          }
        });
        if (buf.trim()) out.push({ speaker: speaker, text: buf.trim(), noteTh: "" });
      } else {
        out.push({ speaker: speaker, text: body, noteTh: "" });
      }
    });
    return out;
  }

  // ---------------- Word Tokenization & True DP/LCS Alignment ----------------
  var CONTRACTIONS = {
    "i'm": ["i", "am"], "you're": ["you", "are"], "we're": ["we", "are"], "they're": ["they", "are"],
    "he's": ["he", "is"], "she's": ["she", "is"], "it's": ["it", "is"], "that's": ["that", "is"],
    "there's": ["there", "is"], "what's": ["what", "is"], "who's": ["who", "is"], "here's": ["here", "is"],
    "i've": ["i", "have"], "you've": ["you", "have"], "we've": ["we", "have"], "they've": ["they", "have"],
    "i'll": ["i", "will"], "you'll": ["you", "will"], "we'll": ["we", "will"], "they'll": ["they", "will"],
    "he'll": ["he", "will"], "she'll": ["she", "will"], "it'll": ["it", "will"],
    "i'd": ["i", "would"], "you'd": ["you", "would"], "we'd": ["we", "would"], "they'd": ["they", "would"],
    "don't": ["do", "not"], "doesn't": ["does", "not"], "didn't": ["did", "not"],
    "can't": ["cannot"], "cannot": ["cannot"], "won't": ["will", "not"], "wouldn't": ["would", "not"],
    "shouldn't": ["should", "not"], "couldn't": ["could", "not"], "isn't": ["is", "not"],
    "aren't": ["are", "not"], "wasn't": ["was", "not"], "weren't": ["were", "not"],
    "haven't": ["have", "not"], "hasn't": ["has", "not"], "hadn't": ["had", "not"],
    "let's": ["let", "us"], "gonna": ["going", "to"], "wanna": ["want", "to"]
  };

  function normalizeEnWord(w) {
    return String(w || "")
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "");
  }

  function tokenizeTarget(text, lang) {
    var str = String(text || "").trim();
    if (!str) return [];
    if (lang === "zh") {
      var chars = str.match(/[\u4E00-\u9FFF]|[A-Za-z0-9]+/g) || [];
      return chars.map(function (c) {
        return { display: c, norm: c.toLowerCase(), speak: c };
      });
    }
    var raw = str.split(/\s+/).filter(Boolean);
    var tokens = [];
    raw.forEach(function (r) {
      var clean = normalizeEnWord(r);
      if (!clean) return;
      tokens.push({ display: r, norm: clean, speak: clean });
    });
    return tokens;
  }

  function expandNormList(tokens, lang) {
    if (lang === "zh") {
      return tokens.map(function (t, i) { return { norm: t.norm, srcIdx: i }; });
    }
    var out = [];
    tokens.forEach(function (t, i) {
      var exp = CONTRACTIONS[t.norm];
      if (exp) {
        exp.forEach(function (sub) { out.push({ norm: sub, srcIdx: i }); });
      } else {
        out.push({ norm: t.norm.replace(/'/g, ""), srcIdx: i });
      }
    });
    return out;
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var prev = new Array(n + 1);
    var cur = new Array(n + 1);
    for (var j = 0; j <= n; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      cur[0] = i;
      for (var k = 1; k <= n; k++) {
        var cost = a.charCodeAt(i - 1) === b.charCodeAt(k - 1) ? 0 : 1;
        cur[k] = Math.min(prev[k] + 1, cur[k - 1] + 1, prev[k - 1] + cost);
      }
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[n];
  }

  function wordsCloseMatch(a, b, lang) {
    if (!a || !b) return false;
    if (a === b) return true;
    if (lang === "zh") return false;
    // Allow tiny ASR spelling slip on longer words (e.g. plural -s or 1 char off on 5+ char words)
    if (a.length >= 4 && b.length >= 4 && (a + "s" === b || b + "s" === a || a + "ed" === b || b + "ed" === a)) {
      return true;
    }
    if (a.length >= 5 && b.length >= 5 && Math.abs(a.length - b.length) <= 1) {
      return levenshtein(a, b) <= 1;
    }
    return false;
  }

  function analyzeSpeech(targetText, spokenText, lang, durationSec) {
    var targetTokens = tokenizeTarget(targetText, lang);
    var spokenTokens = tokenizeTarget(spokenText, lang);
    if (!targetTokens.length) {
      return { pct: 0, matched: 0, total: 0, wpm: 0, durationSec: durationSec || 0, chips: [], spoken: spokenText || "" };
    }

    var tExp = expandNormList(targetTokens, lang);
    var sExp = expandNormList(spokenTokens, lang);
    var m = tExp.length, n = sExp.length;

    // DP LCS alignment (guard huge speeches > 600 words with sliding window match)
    var matchedSrc = {};
    if (m * n <= 250000) {
      var dp = new Array(m + 1);
      for (var i = 0; i <= m; i++) dp[i] = new Uint16Array(n + 1);
      for (var r = 1; r <= m; r++) {
        for (var c = 1; c <= n; c++) {
          if (wordsCloseMatch(tExp[r - 1].norm, sExp[c - 1].norm, lang)) {
            dp[r][c] = dp[r - 1][c - 1] + 1;
          } else {
            dp[r][c] = dp[r - 1][c] >= dp[r][c - 1] ? dp[r - 1][c] : dp[r][c - 1];
          }
        }
      }
      // Backtrack matched indices
      var ri = m, ci = n;
      var srcHitCount = {};
      var srcNeedCount = {};
      for (var x = 0; x < m; x++) srcNeedCount[tExp[x].srcIdx] = (srcNeedCount[tExp[x].srcIdx] || 0) + 1;
      while (ri > 0 && ci > 0) {
        if (wordsCloseMatch(tExp[ri - 1].norm, sExp[ci - 1].norm, lang)) {
          var sIdx = tExp[ri - 1].srcIdx;
          srcHitCount[sIdx] = (srcHitCount[sIdx] || 0) + 1;
          ri--; ci--;
        } else if (dp[ri - 1][ci] >= dp[ri][ci - 1]) {
          ri--;
        } else {
          ci--;
        }
      }
      Object.keys(srcNeedCount).forEach(function (k) {
        if ((srcHitCount[k] || 0) >= srcNeedCount[k]) matchedSrc[k] = true;
      });
    } else {
      // Fast greedy window fallback for very long speeches (>500 words)
      var pos = 0;
      for (var ti = 0; ti < targetTokens.length; ti++) {
        var found = false;
        var limit = Math.min(spokenTokens.length, pos + 18);
        for (var si = pos; si < limit; si++) {
          if (wordsCloseMatch(targetTokens[ti].norm, spokenTokens[si].norm, lang)) {
            matchedSrc[ti] = true;
            pos = si + 1;
            found = true;
            break;
          }
        }
        if (!found && pos > 0 && pos < spokenTokens.length) {
          // keep pos steady so one skipped word doesn't break alignment
        }
      }
    }

    var matchedCount = 0;
    var chips = targetTokens.map(function (tok, idx) {
      var ok = Boolean(matchedSrc[idx]);
      if (ok) matchedCount += 1;
      return { display: tok.display, speak: tok.speak, ok: ok };
    });

    var pct = Math.round((matchedCount / targetTokens.length) * 100);
    var sec = durationSec > 0 ? Math.max(1, Math.round(durationSec)) : 0;
    var spokenCount = spokenTokens.length;
    var wpm = (sec > 0 && spokenCount > 0) ? Math.round((spokenCount / sec) * 60) : 0;

    return {
      pct: pct,
      matched: matchedCount,
      total: targetTokens.length,
      wpm: wpm,
      durationSec: sec,
      chips: chips,
      spoken: String(spokenText || "").trim()
    };
  }

  function formatHintText(text, lang) {
    var str = String(text || "").trim();
    if (!str) return "";
    if (lang === "zh") {
      if (str.length <= 3) return str.slice(0, 1) + " _____";
      return str.slice(0, 2) + " " + str.slice(2).replace(/[\u4E00-\u9FFF]/g, "＿");
    }
    var words = str.split(/\s+/);
    if (words.length <= 2) return words[0] + " ____";
    return words.slice(0, 2).join(" ") + " " + words.slice(2).map(function (w) {
      var punct = w.match(/[.!?,;:]+$/);
      return "____" + (punct ? punct[0] : "");
    }).join(" ");
  }

  function formatSec(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var mm = String(Math.floor(s / 60)).padStart(2, "0");
    var ss = String(s % 60).padStart(2, "0");
    return mm + ":" + ss;
  }

  // ---------------- Stop & Cleanup ----------------
  function cleanupAudioMeter() {
    micAnalyser = null;
    micLevelData = null;
    if (audioCtx) {
      var ctxRef = audioCtx;
      audioCtx = null;
      try { ctxRef.close(); } catch (e) {}
    }
  }

  function stopMediaOnly() {
    cleanupAudioMeter();
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      try { mediaRecorder.stop(); } catch (e) {}
    }
    if (mediaStream) {
      try {
        mediaStream.getTracks().forEach(function (tr) { tr.stop(); });
      } catch (e) {}
      mediaStream = null;
    }
  }

  function stopRecordingOnly() {
    manualStopRequested = true;
    isRecording = false;
    isFinalizing = false;
    if (recTimerId) { clearInterval(recTimerId); recTimerId = 0; }
    if (finalizeTimerId) { clearTimeout(finalizeTimerId); finalizeTimerId = 0; }
    if (srStartDelayId) { clearTimeout(srStartDelayId); srStartDelayId = 0; }
    if (recognition) {
      var rRef = recognition;
      recognition = null;
      try { rRef.onend = null; rRef.onerror = null; rRef.onresult = null; rRef.abort(); } catch (e) {
        try { rRef.stop(); } catch (e2) {}
      }
    }
    stopMediaOnly();
  }

  function revokeLastRecording() {
    if (lastRecordingUrl) {
      try { URL.revokeObjectURL(lastRecordingUrl); } catch (e) {}
      lastRecordingUrl = "";
    }
  }

  function stopAll() {
    stopRecordingOnly();
    var audio = getAudio();
    if (audio && typeof audio.stopSpeaking === "function") audio.stopSpeaking();
    if (audio && typeof audio.stopListening === "function") audio.stopListening();
  }

  // ---------------- Audio Playback of Native Model ----------------
  function playNativeModel(script) {
    var audio = getAudio();
    if (!audio || !script) return;
    audio.stopSpeaking();
    var slow = playbackRate < 0.9;
    var isZh = script.lang === "zh";

    if (practiceMode === "line") {
      var ln = script.lines[curLineIdx];
      if (!ln) return;
      if (isZh && typeof audio.speakChinese === "function") audio.speakChinese(ln.text, slow);
      else if (typeof audio.speakEnglish === "function") audio.speakEnglish(ln.text, slow);
      return;
    }

    // Full Run: speak every line sequentially without cutting off!
    if (typeof audio.speakSequence === "function") {
      var seq = script.lines.map(function (ln) {
        return { text: ln.text, lang: isZh ? "zh" : "en", slow: slow };
      });
      audio.speakSequence(seq, { pauseMs: 420 });
    } else {
      var joined = script.lines.map(function (l) { return l.text; }).join(" ");
      if (isZh && typeof audio.speakChinese === "function") audio.speakChinese(joined, slow);
      else if (typeof audio.speakEnglish === "function") audio.speakEnglish(joined, slow);
    }
  }

  // ---------------- Start / Finish Simultaneous Recording + Speech Recognition ----------------
  function getActiveTargetText(script) {
    if (!script || !script.lines || !script.lines.length) return "";
    if (practiceMode === "line") {
      var ln = script.lines[curLineIdx];
      return ln ? ln.text : "";
    }
    return script.lines.map(function (l) { return l.text; }).join(" ");
  }

  function speakSingleUnit(text, lang, slow) {
    var audio = getAudio();
    if (!audio || !text) return;
    if (typeof audio.stopSpeaking === "function") audio.stopSpeaking();
    if (lang === "zh" && typeof audio.speakChinese === "function") audio.speakChinese(text, Boolean(slow));
    else if (typeof audio.speakEnglish === "function") audio.speakEnglish(text, Boolean(slow));
  }

  function renderInteractiveWordsHtml(text, lang, startWidx) {
    var tokens = tokenizeTarget(text, lang);
    if (!tokens.length) return escapeHtml(text);
    var idx = Number(startWidx || 0);
    if (lang === "zh") {
      // Preserve punctuation while making every Hanzi/word segment tappable
      var out = "";
      var parts = String(text || "").match(/[\u4E00-\u9FFF]|[A-Za-z0-9]+|[^\u4E00-\u9FFFA-Za-z0-9]+/g) || [text];
      parts.forEach(function (part) {
        if (/^[\u4E00-\u9FFF]$|^[A-Za-z0-9]+$/.test(part)) {
          out += '<button type="button" class="ms-tap-word" data-ms-tap-word="' + escapeHtml(part) + '" data-ms-widx="' + idx + '" title="แตะเพื่อฟังคำนี้">' + escapeHtml(part) + '</button>';
          idx += 1;
        } else {
          out += '<span class="ms-tap-punct">' + escapeHtml(part) + '</span>';
        }
      });
      return out;
    }
    return tokens.map(function (tok, i) {
      return '<button type="button" class="ms-tap-word" data-ms-tap-word="' + escapeHtml(tok.speak) + '" data-ms-widx="' + (idx + i) + '" title="แตะเพื่อฟังคำนี้">' + escapeHtml(tok.display) + '</button>';
    }).join(" ");
  }

  function getCombinedTranscript() {
    return [committedTranscript, sessionFinalTranscript, interimTranscript]
      .filter(function (s) { return s && s.trim(); })
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function updateLiveRecUI() {
    var timerEl = $("msRecTimer");
    if (timerEl) timerEl.textContent = formatSec((Date.now() - recStartMs) / 1000);

    // Update live mic volume meter when MediaRecorder stream is active
    var lvlEl = $("msMicLevelFill");
    if (lvlEl && micAnalyser && micLevelData) {
      try {
        micAnalyser.getByteTimeDomainData(micLevelData);
        var sum = 0;
        for (var i = 0; i < micLevelData.length; i++) {
          var v = (micLevelData[i] - 128) / 128;
          sum += v * v;
        }
        var rms = Math.sqrt(sum / micLevelData.length);
        var pctLvl = Math.min(100, Math.round(rms * 380));
        lvlEl.style.width = Math.max(4, pctLvl) + "%";
      } catch (e) {}
    }

    var combined = getCombinedTranscript();
    var liveEl = $("msLiveTranscript");
    if (liveEl) {
      if (captureMode === "audio") {
        liveEl.textContent = "กำลังบันทึกเสียงพูดของคุณไว้ฟังย้อนหลัง...";
      } else if (lastSrError === "audio-capture") {
        liveEl.textContent = "ไมค์อุปกรณ์นี้ชนกันระหว่างอัดไฟล์กับถอดเสียง — กดหยุดแล้วสลับเป็นโหมด 'ตรวจบท (ไม่ชนไมค์)' ได้เลยครับ";
      } else if (lastSrError === "not-allowed" || lastSrError === "service-not-allowed") {
        liveEl.textContent = "ยังไม่ได้รับสิทธิ์ไมโครโฟน — กรุณากดอนุญาตสิทธิ์ไมค์ที่แถบที่อยู่เบราว์เซอร์ครับ";
      } else if (lastSrError === "network") {
        liveEl.textContent = "บริการถอดเสียงของเบราว์เซอร์เชื่อมต่ออินเทอร์เน็ตไม่ได้ (กำลังลองใหม่อัตโนมัติ...)";
      } else {
        liveEl.textContent = combined || "กำลังฟังเสียงของคุณ... พูดตามบทได้เลยครับ";
      }
    }
    if (activeScriptRef && captureMode !== "audio") {
      var target = getActiveTargetText(activeScriptRef);
      var liveRes = analyzeSpeech(target, combined, activeScriptRef.lang, 0);
      var pctEl = $("msLiveMatchPct");
      var fillEl = $("msLiveMatchFill");
      if (pctEl) pctEl.textContent = liveRes.pct + "% (" + liveRes.matched + "/" + liveRes.total + " คำ)";
      if (fillEl) fillEl.style.width = liveRes.pct + "%";
      if (memoryMode === "full" && liveRes.chips && liveRes.chips.length) {
        var root = $("myScriptsRoot");
        if (root) {
          root.querySelectorAll(".ms-tap-word[data-ms-widx]").forEach(function (el) {
            var wi = Number(el.getAttribute("data-ms-widx"));
            var hit = Boolean(liveRes.chips[wi] && liveRes.chips[wi].ok);
            el.classList.toggle("is-live-hit", hit);
          });
        }
      }
    }
  }

  function startSpeechRecognition(lang, onFinalStopDone) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      lastSrError = "unsupported";
      return false;
    }
    try {
      var rec = new SR();
      rec.lang = lang === "zh" ? "zh-CN" : "en-US";
      // Android Chrome handles continuous=false + clean restart MUCH more reliably than continuous=true
      rec.continuous = !isMobileDevice;
      rec.interimResults = true;
      rec.maxAlternatives = 2;

      sessionFinalTranscript = "";
      interimTranscript = "";

      rec.onresult = function (e) {
        lastSrError = "";
        var finals = [];
        var interims = [];
        for (var i = 0; i < e.results.length; i++) {
          var res = e.results[i];
          var txt = (res[0] && res[0].transcript) ? res[0].transcript.trim() : "";
          if (!txt) continue;
          if (res.isFinal) finals.push(txt);
          else interims.push(txt);
        }
        sessionFinalTranscript = finals.join(" ");
        interimTranscript = interims.join(" ");
        updateLiveRecUI();
      };

      rec.onerror = function (e) {
        var code = (e && e.error) ? String(e.error) : "error";
        if (code === "no-speech") return;
        lastSrError = code;
        updateLiveRecUI();
      };

      rec.onend = function () {
        // Commit anything heard in this session before deciding whether to restart or finish
        var piece = (sessionFinalTranscript || interimTranscript || "").trim();
        if (piece) {
          committedTranscript = (committedTranscript ? (committedTranscript + " ") : "") + piece;
          sessionFinalTranscript = "";
          interimTranscript = "";
        }

        if (isFinalizing && recognition === rec) {
          recognition = null;
          if (typeof onFinalStopDone === "function") onFinalStopDone();
          return;
        }

        // Auto-restart smoothly during long presentations (unless mic is blocked/conflicting)
        if (isRecording && !manualStopRequested && recognition === rec) {
          if (lastSrError === "not-allowed" || lastSrError === "service-not-allowed" || lastSrError === "audio-capture") {
            return;
          }
          try {
            rec.start();
          } catch (e) {
            // Brief retry if browser needs 150ms to release previous recognition turn
            setTimeout(function () {
              if (isRecording && !manualStopRequested && recognition === rec) {
                try { rec.start(); } catch (e2) {}
              }
            }, 180);
          }
        }
      };

      recognition = rec;
      rec.start();
      return true;
    } catch (e) {
      lastSrError = "error";
      return false;
    }
  }

  function startMediaCapture(script, afterStartedCb) {
    if (!(navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === "function" && typeof window.MediaRecorder === "function")) {
      if (typeof afterStartedCb === "function") afterStartedCb(false);
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      if (!isRecording) {
        stream.getTracks().forEach(function (t) { t.stop(); });
        return;
      }
      mediaStream = stream;

      // Attach live mic level analyser so user sees mic volume bar immediately
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          audioCtx = new AC();
          var src = audioCtx.createMediaStreamSource(stream);
          micAnalyser = audioCtx.createAnalyser();
          micAnalyser.fftSize = 256;
          micLevelData = new Uint8Array(micAnalyser.fftSize);
          src.connect(micAnalyser);
        }
      } catch (e) {}

      var mimeType = "";
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) {
        mimeType = "audio/webm;codecs=opus";
        lastRecordingExt = "webm";
      } else if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported("audio/mp4")) {
        mimeType = "audio/mp4";
        lastRecordingExt = "m4a";
      } else {
        lastRecordingExt = "webm";
      }
      try {
        mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType: mimeType }) : new MediaRecorder(stream);
      } catch (e) {
        mediaRecorder = new MediaRecorder(stream);
      }
      mediaRecorder.ondataavailable = function (ev) {
        if (ev.data && ev.data.size > 0) audioChunks.push(ev.data);
      };
      mediaRecorder.onstop = function () {
        if (audioChunks.length) {
          var blob = new Blob(audioChunks, { type: (mediaRecorder && mediaRecorder.mimeType) || "audio/webm" });
          revokeLastRecording();
          lastRecordingUrl = URL.createObjectURL(blob);
          var player = $("msSelfAudio");
          var dl = $("msDownloadAudio");
          var wrap = $("msAudioWrap");
          if (player) { player.src = lastRecordingUrl; }
          if (dl) { dl.href = lastRecordingUrl; dl.download = "baklae-speech." + lastRecordingExt; }
          if (wrap) wrap.hidden = false;
        }
      };
      mediaRecorder.start(250);
      if (typeof afterStartedCb === "function") afterStartedCb(true);
    }).catch(function () {
      if ($("msMicWarn")) {
        $("msMicWarn").hidden = false;
        $("msMicWarn").textContent = "ไม่สามารถเข้าถึงไมโครโฟนได้ — กรุณาอนุญาตสิทธิ์ไมค์ในเบราว์เซอร์แล้วลองใหม่ครับ";
      }
      if (typeof afterStartedCb === "function") afterStartedCb(false);
    });
  }

  function startRecordingSession(script) {
    var audio = getAudio();
    if (audio && typeof audio.stopSpeaking === "function") audio.stopSpeaking();
    if (audio && typeof audio.stopListening === "function") audio.stopListening();
    revokeLastRecording();
    lastAnalysis = null;
    committedTranscript = "";
    sessionFinalTranscript = "";
    interimTranscript = "";
    lastSrError = "";
    audioChunks = [];
    manualStopRequested = false;
    isFinalizing = false;

    isRecording = true;
    recStartMs = Date.now();
    renderPractice(script);

    function beginSR() {
      if (!isRecording || manualStopRequested) return;
      var ok = startSpeechRecognition(script.lang, function () {
        finalizeAnalysisNow(script, null);
      });
      if (!ok) updateLiveRecUI();
    }

    if (captureMode === "check") {
      // Pure SpeechRecognition — ZERO mic hardware conflict on Android, iOS & Bluetooth!
      beginSR();
    } else if (captureMode === "audio") {
      // Pure MediaRecorder — records playable voice clip on every browser!
      startMediaCapture(script, null);
    } else {
      // Simultaneous mode: start MediaRecorder FIRST, then SpeechRecognition 140ms later
      // so getUserMedia never steals the mic mid-recognition!
      startMediaCapture(script, function () {
        srStartDelayId = setTimeout(beginSR, 140);
      });
    }

    recTimerId = setInterval(updateLiveRecUI, 180);
  }

  function requestStopAndAnalyze(script) {
    if (!isRecording && !isFinalizing) return;
    manualStopRequested = true;
    isRecording = false;
    if (recTimerId) { clearInterval(recTimerId); recTimerId = 0; }
    if (srStartDelayId) { clearTimeout(srStartDelayId); srStartDelayId = 0; }

    // Stop MediaRecorder cleanly so audio blob finalizes immediately
    stopMediaOnly();

    // If SpeechRecognition is active, call rec.stop() gracefully and wait up to 950ms
    // so Google Speech API flushes the final spoken words BEFORE we score!
    if (recognition && captureMode !== "audio") {
      isFinalizing = true;
      var stopBtn = $("btnMsStopRec");
      if (stopBtn) {
        stopBtn.disabled = true;
        stopBtn.textContent = "กำลังถอดเสียงและวิเคราะห์ผล...";
      }
      var rRef = recognition;
      try {
        rRef.stop();
      } catch (e) {
        finalizeAnalysisNow(script, null);
        return;
      }
      finalizeTimerId = setTimeout(function () {
        if (isFinalizing) finalizeAnalysisNow(script, null);
      }, 950);
    } else {
      finalizeAnalysisNow(script, null);
    }
  }

  function finalizeAnalysisNow(script, manualTypedText) {
    if (finalizeTimerId) { clearTimeout(finalizeTimerId); finalizeTimerId = 0; }
    var isManual = manualTypedText != null;
    var elapsedSec = isManual ? 0 : (recStartMs ? Math.max(1, (Date.now() - recStartMs) / 1000) : 1);
    var spoken = isManual ? String(manualTypedText).trim() : getCombinedTranscript();

    stopRecordingOnly();

    if (captureMode === "audio" && !isManual) {
      lastAnalysis = { pct: 0, matched: 0, total: 0, wpm: 0, durationSec: elapsedSec, chips: [], spoken: "", audioOnly: true };
      renderPractice(script);
      return;
    }

    var target = getActiveTargetText(script);
    var res = analyzeSpeech(target, spoken, script.lang, elapsedSec);
    res.srError = lastSrError;
    res.captureMode = captureMode;
    lastAnalysis = res;

    // Save best score for this script/line strictly inside this user's account storage!
    if (res.spoken) {
      var fresh = findScript(script.id) || script;
      fresh.lineBests = fresh.lineBests || {};
      if (practiceMode === "line") {
        fresh.lineBests[curLineIdx] = Math.max(Number(fresh.lineBests[curLineIdx] || 0), res.pct);
      } else {
        fresh.bestFullPct = Math.max(Number(fresh.bestFullPct || 0), res.pct);
      }
      var scores = Object.keys(fresh.lineBests).map(function (k) { return Number(fresh.lineBests[k] || 0); });
      if (fresh.bestFullPct) scores.push(Number(fresh.bestFullPct));
      fresh.bestPct = scores.length ? Math.max.apply(null, scores) : res.pct;
      fresh.lastPracticedAt = Date.now();
      updateScript(fresh);
      script = fresh;

      var audio = getAudio();
      if (res.pct >= 75) {
        if (audio && typeof audio.playCorrect === "function") audio.playCorrect();
        if (hooks && typeof hooks.awardXp === "function") {
          hooks.awardXp(practiceMode === "full" ? 20 : 8, "ซ้อมบทพูดส่วนตัว (" + res.pct + "%)");
        }
      } else {
        if (audio && typeof audio.playPop === "function") audio.playPop();
      }
    }

    renderPractice(script);
  }

  function finishRecordingAndAnalyze(script, manualTypedText) {
    if (manualTypedText != null) {
      finalizeAnalysisNow(script, manualTypedText);
    } else {
      requestStopAndAnalyze(script);
    }
  }

  // ---------------- Sample Presentation Builder (Optional 1-tap starter) ----------------
  function createSampleScript() {
    var isZh = hooks.getTargetLang() === "zh";
    var now = Date.now();
    if (isZh) {
      return {
        id: "ms-" + now,
        lang: "zh",
        title: "ตัวอย่าง: แนะนำตัวและพรีเซนต์สั้นๆ (HSK)",
        createdAt: now,
        updatedAt: now,
        bestPct: 0,
        lineBests: {},
        lines: [
          { speaker: "เปิดเรื่อง", text: "大家好，今天很高兴能在这里做演讲。", noteTh: "สวัสดีทุกคน วันนี้ดีใจมากที่ได้มาพรีเซนต์ที่นี่" },
          { speaker: "เนื้อหา", text: "我今天想分享的主题是如何每天轻松学中文。", noteTh: "หัวข้อที่อยากแชร์วันนี้คือวิธีเรียนจีนง่ายๆ ทุกวัน" },
          { speaker: "สรุป", text: "谢谢大家的聆听，欢迎提出任何问题。", noteTh: "ขอบคุณทุกคนที่รับฟัง ยินดีตอบทุกคำถามครับ" }
        ]
      };
    }
    return {
      id: "ms-" + now,
      lang: "en",
      title: "ตัวอย่าง: พรีเซนต์ภาษาอังกฤษ (Opening & Closing)",
      createdAt: now,
      updatedAt: now,
      bestPct: 0,
      lineBests: {},
      lines: [
        { speaker: "Opening", text: "Good morning everyone, thank you so much for being here today.", noteTh: "สวัสดีตอนเช้าทุกคน ขอบคุณมากที่มาร่วมฟังวันนี้ครับ" },
        { speaker: "Topic", text: "Today, I would like to present our main project and share three key findings with you.", noteTh: "วันนี้ผมขอนำเสนอโปรเจกต์หลักและแชร์ 3 ประเด็นสำคัญครับ" },
        { speaker: "Detail", text: "First, let's take a look at the problem we wanted to solve and why it matters.", noteTh: "อย่างแรก มาดูปัญหาที่เราต้องการแก้และเหตุผลว่าทำไมมันสำคัญ" },
        { speaker: "Closing", text: "Thank you for your attention. If you have any questions, I would be happy to answer them.", noteTh: "ขอบคุณที่รับฟังครับ หากมีคำถามยินดีตอบเลยครับ" }
      ]
    };
  }

  // ---------------- Render Hub ----------------
  function renderHub() {
    mode = "hub";
    stopAll();
    var root = $("myScriptsRoot");
    if (!root) return;
    var scripts = loadScripts();
    var accLabel = (hooks && typeof hooks.getAccountLabel === "function") ? hooks.getAccountLabel() : "ผู้เรียน";

    var cardsHtml = "";
    if (!scripts.length) {
      cardsHtml =
        '<div class="ms-empty-card">' +
          '<div class="ms-empty-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>' +
          '</div>' +
          '<h3>ยังไม่มีบทพูดส่วนตัวในบัญชีนี้</h3>' +
          '<p class="muted">เพิ่มสคริปต์พรีเซนต์หรือบทสนทนาที่ต้องสอบได้เลย ระบบจะช่วยอ่านออกเสียง วิเคราะห์คำพูดตรงเป๊ะทีละคำ และอัดเสียงให้คุณฟังย้อนหลังได้ทันที</p>' +
          '<div class="ms-empty-actions">' +
            '<button type="button" class="btn btn-primary" id="btnMsCreateFirst">+ เพิ่มบทพูดของฉัน</button>' +
            '<button type="button" class="btn btn-outline" id="btnMsAddSample">ลองโหลดบทพรีเซนต์ตัวอย่าง</button>' +
          '</div>' +
        '</div>';
    } else {
      cardsHtml = '<div class="ms-cards-grid">' + scripts.map(function (sc) {
        var lineCnt = (sc.lines || []).length;
        var preview = sc.lines && sc.lines[0] ? sc.lines[0].text : "";
        var best = Number(sc.bestPct || 0);
        var isPendingDel = pendingDeleteId === sc.id;
        return (
          '<article class="ms-script-card">' +
            '<div class="ms-card-top">' +
              '<span class="ms-lang-pill ' + (sc.lang === "zh" ? "is-zh" : "is-en") + '">' + (sc.lang === "zh" ? "จีน (ZH)" : "อังกฤษ (EN)") + '</span>' +
              '<span class="ms-meta-pill">' + lineCnt + ' ท่อน' + (best > 0 ? ' • สูงสุด ' + best + '%' : '') + '</span>' +
            '</div>' +
            '<h3 class="ms-card-title">' + escapeHtml(sc.title) + '</h3>' +
            '<p class="ms-card-preview">' + escapeHtml(preview) + '</p>' +
            (isPendingDel
              ? '<div class="ms-del-confirm">' +
                  '<span>ยืนยันลบบทนี้?</span>' +
                  '<div class="ms-del-btns">' +
                    '<button type="button" class="btn btn-danger btn-xs" data-ms-del-yes="' + escapeHtml(sc.id) + '">ลบเลย</button>' +
                    '<button type="button" class="btn btn-outline btn-xs" data-ms-del-no="1">ยกเลิก</button>' +
                  '</div>' +
                '</div>'
              : '<div class="ms-card-actions">' +
                  '<button type="button" class="btn btn-primary btn-sm ms-btn-start" data-ms-practice="' + escapeHtml(sc.id) + '">ซ้อมพูด &amp; อัดเสียง</button>' +
                  '<button type="button" class="btn btn-outline btn-sm" data-ms-edit="' + escapeHtml(sc.id) + '">แก้ไข</button>' +
                  '<button type="button" class="btn btn-ghost btn-sm" data-ms-del="' + escapeHtml(sc.id) + '" aria-label="ลบบทนี้">ลบ</button>' +
                '</div>') +
          '</article>'
        );
      }).join("") + '</div>';
    }

    root.innerHTML =
      '<div class="studio-topbar">' +
        '<button type="button" class="btn btn-outline btn-xs" id="btnMsBackHome">&lsaquo; หน้าหลัก</button>' +
        '<strong class="studio-topbar-title">ซ้อมบทพูด &amp; พรีเซนต์ส่วนตัว</strong>' +
        '<button type="button" class="btn btn-primary btn-xs" id="btnMsNewTop">+ เพิ่มบท</button>' +
      '</div>' +
      '<div class="ms-hero-banner">' +
        '<div class="ms-hero-copy">' +
          '<span class="ms-account-pill">คลังส่วนตัวของ: ' + escapeHtml(accLabel) + ' (แยกเฉพาะบัญชีนี้)</span>' +
          '<h2>สตูดิโอท่องบท &amp; ซ้อมพรีเซนต์ของฉัน</h2>' +
          '<p>ใส่บทพูดหรือบทสนทนาที่ต้องสอบ ฝึกท่องแบบซ่อนบท กดอัดเสียงฟังตัวเอง และให้ระบบตรวจความเป๊ะคำต่อคำพร้อมวัดความเร็ว (WPM)</p>' +
        '</div>' +
        '<div class="ms-hero-tools">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnMsExportJson">สำรองไฟล์ (.json)</button>' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnMsImportJson">นำเข้าบท</button>' +
          '<input type="file" id="msImportFileInput" accept="application/json,.json" hidden />' +
        '</div>' +
      '</div>' +
      cardsHtml;

    if ($("btnMsBackHome")) $("btnMsBackHome").onclick = function () { stopAll(); hooks.goHome(); };
    if ($("btnMsNewTop")) $("btnMsNewTop").onclick = function () { openEditor(null); };
    if ($("btnMsCreateFirst")) $("btnMsCreateFirst").onclick = function () { openEditor(null); };
    if ($("btnMsAddSample")) $("btnMsAddSample").onclick = function () {
      var sample = createSampleScript();
      updateScript(sample);
      if (hooks.showToast) hooks.showToast("เพิ่มบทตัวอย่างแล้ว", "กด 'ซ้อมพูด & อัดเสียง' เพื่อลองได้เลย", "trophy");
      renderHub();
    };
    if ($("btnMsExportJson")) $("btnMsExportJson").onclick = function () {
      var data = loadScripts();
      if (!data.length) {
        if (hooks.showToast) hooks.showToast("ยังไม่มีบทให้สำรอง", "ลองเพิ่มบทพูดก่อนนะครับ", "info");
        return;
      }
      var blob = new Blob([JSON.stringify({ version: 1, scripts: data }, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "baklae-my-scripts.json";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    };
    if ($("btnMsImportJson") && $("msImportFileInput")) {
      $("btnMsImportJson").onclick = function () { $("msImportFileInput").click(); };
      $("msImportFileInput").onchange = function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var parsed = JSON.parse(String(reader.result || "{}"));
            var incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.scripts) ? parsed.scripts : []);
            var cur = loadScripts();
            var existingIds = {};
            cur.forEach(function (s) { existingIds[s.id] = true; });
            var added = 0;
            incoming.forEach(function (sc) {
              if (!sc || !sc.title || !Array.isArray(sc.lines) || !sc.lines.length) return;
              var copy = Object.assign({}, sc);
              if (!copy.id || existingIds[copy.id]) copy.id = "ms-" + Date.now() + "-" + Math.floor(Math.random() * 9999);
              cur.unshift(copy);
              added += 1;
            });
            saveScripts(cur);
            if (hooks.showToast) hooks.showToast("นำเข้าสำเร็จ", "เพิ่มบทพูดเข้าบัญชีนี้แล้ว " + added + " บท", "trophy");
            renderHub();
          } catch (err) {
            if (hooks.showToast) hooks.showToast("ไฟล์ไม่ถูกต้อง", "กรุณาเลือกไฟล์ .json ที่สำรองจากระบบนี้ครับ", "info");
          }
        };
        reader.readAsText(file);
      };
    }

    root.querySelectorAll("[data-ms-practice]").forEach(function (btn) {
      btn.onclick = function () {
        var sc = findScript(btn.getAttribute("data-ms-practice"));
        if (!sc) return;
        activeScriptId = sc.id;
        curLineIdx = 0;
        practiceMode = "line";
        memoryMode = "full";
        lastAnalysis = null;
        revokeLastRecording();
        renderPractice(sc);
      };
    });
    root.querySelectorAll("[data-ms-edit]").forEach(function (btn) {
      btn.onclick = function () { openEditor(btn.getAttribute("data-ms-edit")); };
    });
    root.querySelectorAll("[data-ms-del]").forEach(function (btn) {
      btn.onclick = function () {
        pendingDeleteId = btn.getAttribute("data-ms-del");
        renderHub();
      };
    });
    root.querySelectorAll("[data-ms-del-yes]").forEach(function (btn) {
      btn.onclick = function () {
        deleteScriptById(btn.getAttribute("data-ms-del-yes"));
        pendingDeleteId = null;
        if (hooks.showToast) hooks.showToast("ลบบทพูดแล้ว", "ลบออกจากบัญชีนี้เรียบร้อย", "info");
        renderHub();
      };
    });
    root.querySelectorAll("[data-ms-del-no]").forEach(function (btn) {
      btn.onclick = function () {
        pendingDeleteId = null;
        renderHub();
      };
    });
  }

  // ---------------- Render Script Editor ----------------
  function openEditor(scriptId) {
    stopAll();
    mode = "editor";
    editingScriptId = scriptId || null;
    var existing = scriptId ? findScript(scriptId) : null;
    if (existing) {
      editorDraft = {
        id: existing.id,
        lang: existing.lang === "zh" ? "zh" : "en",
        title: existing.title || "",
        lines: (existing.lines || []).map(function (l) {
          return { speaker: l.speaker || "", text: l.text || "", noteTh: l.noteTh || "" };
        }),
        bestPct: existing.bestPct || 0,
        bestFullPct: existing.bestFullPct || 0,
        lineBests: Object.assign({}, existing.lineBests || {}),
        createdAt: existing.createdAt || Date.now()
      };
    } else {
      editorDraft = {
        id: "ms-" + Date.now(),
        lang: hooks.getTargetLang() === "zh" ? "zh" : "en",
        title: "",
        lines: [{ speaker: "", text: "", noteTh: "" }],
        bestPct: 0,
        bestFullPct: 0,
        lineBests: {},
        createdAt: Date.now()
      };
    }
    renderEditor();
  }

  function syncDraftInputsFromDom() {
    if (!editorDraft) return;
    if ($("msEditTitle")) editorDraft.title = $("msEditTitle").value;
    var rows = document.querySelectorAll(".ms-edit-line-row");
    var next = [];
    rows.forEach(function (row) {
      var sp = row.querySelector(".ms-in-speaker");
      var tx = row.querySelector(".ms-in-text");
      var nt = row.querySelector(".ms-in-note");
      next.push({
        speaker: sp ? sp.value.trim() : "",
        text: tx ? tx.value.trim() : "",
        noteTh: nt ? nt.value.trim() : ""
      });
    });
    if (next.length) editorDraft.lines = next;
  }

  function renderEditor() {
    var root = $("myScriptsRoot");
    if (!root || !editorDraft) return;
    var isZh = editorDraft.lang === "zh";

    var linesHtml = editorDraft.lines.map(function (ln, idx) {
      return (
        '<div class="ms-edit-line-row" data-line-idx="' + idx + '">' +
          '<div class="ms-edit-line-head">' +
            '<span class="ms-line-num">ท่อนที่ ' + (idx + 1) + '</span>' +
            '<input type="text" class="ms-in-speaker" value="' + escapeHtml(ln.speaker) + '" placeholder="ผู้พูด/หัวข้อ (ไม่ใส่ก็ได้ เช่น Slide 1, A)" maxlength="28" />' +
            '<div class="ms-line-order-btns">' +
              '<button type="button" class="ms-mini-icon-btn" data-ms-up="' + idx + '" ' + (idx === 0 ? "disabled" : "") + ' title="เลื่อนขึ้น">&uarr;</button>' +
              '<button type="button" class="ms-mini-icon-btn" data-ms-down="' + idx + '" ' + (idx === editorDraft.lines.length - 1 ? "disabled" : "") + ' title="เลื่อนลง">&darr;</button>' +
              '<button type="button" class="ms-mini-icon-btn is-del" data-ms-rm-line="' + idx + '" ' + (editorDraft.lines.length <= 1 ? "disabled" : "") + ' title="ลบท่อนนี้">&times;</button>' +
            '</div>' +
          '</div>' +
          '<textarea class="ms-in-text" rows="2" placeholder="' + (isZh ? "พิมพ์ประโยคภาษาจีนที่ต้องพูด..." : "พิมพ์ประโยคภาษาอังกฤษที่ต้องพูด (เช่น Good morning everyone...)") + '">' + escapeHtml(ln.text) + '</textarea>' +
          '<input type="text" class="ms-in-note" value="' + escapeHtml(ln.noteTh) + '" placeholder="คำแปลไทย / โน้ตกันลืม (ไม่บังคับ)" />' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      '<div class="studio-topbar">' +
        '<button type="button" class="btn btn-outline btn-xs" id="btnMsEditorCancel">&lsaquo; กลับคลังบท</button>' +
        '<strong class="studio-topbar-title">' + (editingScriptId ? "แก้ไขบทพูด" : "เพิ่มบทพูดใหม่") + '</strong>' +
        '<button type="button" class="btn btn-primary btn-xs" id="btnMsSaveTop">บันทึก</button>' +
      '</div>' +
      '<div class="ms-editor-card">' +
        '<div class="ms-field-row">' +
          '<label for="msEditTitle">ชื่อบทพูด / หัวข้อพรีเซนต์</label>' +
          '<input type="text" id="msEditTitle" class="ms-input-lg" value="' + escapeHtml(editorDraft.title) + '" placeholder="เช่น พรีเซนต์วิชาอังกฤษ (Part 1) หรือ บทสนทนาสอบปลายภาค" maxlength="80" />' +
        '</div>' +
        '<div class="ms-field-row ms-lang-row">' +
          '<span>ภาษาของบทพูด:</span>' +
          '<div class="segmented-control" role="group">' +
            '<button type="button" class="seg-btn ' + (!isZh ? "is-active" : "") + '" data-ms-edit-lang="en">อังกฤษ (EN)</button>' +
            '<button type="button" class="seg-btn ' + (isZh ? "is-active" : "") + '" data-ms-edit-lang="zh">จีน (ZH)</button>' +
          '</div>' +
        '</div>' +
        '<details class="ms-quick-paste">' +
          '<summary>วางบททีเดียวทั้งย่อหน้า (แบ่งท่อนให้อัตโนมัติ)</summary>' +
          '<div class="ms-quick-paste-body">' +
            '<textarea id="msQuickPasteInput" rows="4" placeholder="วางสคริปต์พรีเซนต์หรือบทสนทนาทั้งหมดตรงนี้ได้เลย (รองรับรูปแบบ A: ... / B: ... หรือวางเป็นย่อหน้ายาวๆ แล้วกดแบ่งท่อน)"></textarea>' +
            '<div class="ms-quick-paste-actions">' +
              '<button type="button" class="btn btn-secondary btn-xs" id="btnMsAutoSplitReplace">แทนที่ด้วยบทนี้</button>' +
              '<button type="button" class="btn btn-outline btn-xs" id="btnMsAutoSplitAppend">ต่อท้ายท่อนเดิม</button>' +
            '</div>' +
          '</div>' +
        '</details>' +
        '<div class="ms-lines-head">' +
          '<strong>เนื้อหาแต่ละท่อน (' + editorDraft.lines.length + ' ท่อน)</strong>' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnMsAddLine">+ เพิ่มท่อน</button>' +
        '</div>' +
        '<div class="ms-edit-lines-list">' + linesHtml + '</div>' +
        '<div class="ms-editor-footer">' +
          '<button type="button" class="btn btn-primary btn-block" id="btnMsSaveAndPractice">บันทึกและเริ่มซ้อมพูดเลย</button>' +
        '</div>' +
      '</div>';

    if ($("btnMsEditorCancel")) $("btnMsEditorCancel").onclick = renderHub;

    function doSave(openPracticeAfter) {
      syncDraftInputsFromDom();
      var title = String(editorDraft.title || "").trim();
      var validLines = editorDraft.lines.filter(function (l) { return l.text && l.text.trim(); });
      if (!validLines.length) {
        if (hooks.showToast) hooks.showToast("ยังไม่มีข้อความในบท", "กรุณาพิมพ์บทพูดอย่างน้อย 1 ท่อนนะครับ", "info");
        return;
      }
      if (!title) {
        title = validLines[0].text.slice(0, 32) + (validLines[0].text.length > 32 ? "..." : "");
      }
      var saved = {
        id: editorDraft.id,
        lang: editorDraft.lang,
        title: title,
        lines: validLines,
        bestPct: editorDraft.bestPct || 0,
        bestFullPct: editorDraft.bestFullPct || 0,
        lineBests: editorDraft.lineBests || {},
        createdAt: editorDraft.createdAt || Date.now(),
        updatedAt: Date.now()
      };
      updateScript(saved);
      if (hooks.showToast) hooks.showToast("บันทึกบทพูดเรียบร้อย!", "เก็บไว้ในคลังส่วนตัวของบัญชีคุณแล้ว", "trophy");
      if (openPracticeAfter) {
        activeScriptId = saved.id;
        curLineIdx = 0;
        practiceMode = "line";
        memoryMode = "full";
        lastAnalysis = null;
        revokeLastRecording();
        renderPractice(saved);
      } else {
        renderHub();
      }
    }

    if ($("btnMsSaveTop")) $("btnMsSaveTop").onclick = function () { doSave(false); };
    if ($("btnMsSaveAndPractice")) $("btnMsSaveAndPractice").onclick = function () { doSave(true); };

    root.querySelectorAll("[data-ms-edit-lang]").forEach(function (btn) {
      btn.onclick = function () {
        syncDraftInputsFromDom();
        editorDraft.lang = btn.getAttribute("data-ms-edit-lang") === "zh" ? "zh" : "en";
        renderEditor();
      };
    });

    if ($("btnMsAddLine")) $("btnMsAddLine").onclick = function () {
      syncDraftInputsFromDom();
      editorDraft.lines.push({ speaker: "", text: "", noteTh: "" });
      renderEditor();
    };

    function handleQuickSplit(append) {
      var raw = $("msQuickPasteInput") ? $("msQuickPasteInput").value : "";
      var parts = splitRawTextToLines(raw);
      if (!parts.length) {
        if (hooks.showToast) hooks.showToast("กรุณาวางข้อความก่อน", "วางบทพูดในช่องด้านบนแล้วกดแบ่งท่อนครับ", "info");
        return;
      }
      syncDraftInputsFromDom();
      if (append) {
        var existing = editorDraft.lines.filter(function (l) { return l.text.trim(); });
        editorDraft.lines = existing.concat(parts);
      } else {
        editorDraft.lines = parts;
      }
      if (hooks.showToast) hooks.showToast("แบ่งท่อนอัตโนมัติแล้ว", "ได้ทั้งหมด " + parts.length + " ท่อน พร้อมซ้อม!", "trophy");
      renderEditor();
    }
    if ($("btnMsAutoSplitReplace")) $("btnMsAutoSplitReplace").onclick = function () { handleQuickSplit(false); };
    if ($("btnMsAutoSplitAppend")) $("btnMsAutoSplitAppend").onclick = function () { handleQuickSplit(true); };

    root.querySelectorAll("[data-ms-up]").forEach(function (btn) {
      btn.onclick = function () {
        syncDraftInputsFromDom();
        var i = Number(btn.getAttribute("data-ms-up"));
        if (i > 0) {
          var tmp = editorDraft.lines[i - 1];
          editorDraft.lines[i - 1] = editorDraft.lines[i];
          editorDraft.lines[i] = tmp;
          renderEditor();
        }
      };
    });
    root.querySelectorAll("[data-ms-down]").forEach(function (btn) {
      btn.onclick = function () {
        syncDraftInputsFromDom();
        var i = Number(btn.getAttribute("data-ms-down"));
        if (i < editorDraft.lines.length - 1) {
          var tmp = editorDraft.lines[i + 1];
          editorDraft.lines[i + 1] = editorDraft.lines[i];
          editorDraft.lines[i] = tmp;
          renderEditor();
        }
      };
    });
    root.querySelectorAll("[data-ms-rm-line]").forEach(function (btn) {
      btn.onclick = function () {
        syncDraftInputsFromDom();
        var i = Number(btn.getAttribute("data-ms-rm-line"));
        if (editorDraft.lines.length > 1) {
          editorDraft.lines.splice(i, 1);
          renderEditor();
        }
      };
    });
  }

  // ---------------- Render Rehearsal Studio ----------------
  function getGradeInfo(pct) {
    if (pct >= 92) return { grade: "A+", cls: "is-great", title: "เป๊ะระดับโปร! พร้อมขึ้นพรีเซนต์จริงแล้ว" };
    if (pct >= 80) return { grade: "A", cls: "is-great", title: "ดีเยี่ยม! พูดตรงบทชัดเจนมาก" };
    if (pct >= 65) return { grade: "B", cls: "is-good", title: "ผ่านสบาย! แตะคำสีส้มเพื่อเกลาอีกนิดจะเป๊ะมาก" };
    return { grade: "C", cls: "is-try", title: "ยังตกหล่นบางช่วง ลองฟังเสียงตัวเองแล้วซ้อมอีกรอบนะ!" };
  }

  function getPaceFeedback(wpm, lang) {
    if (!wpm) return "";
    if (lang === "zh") {
      if (wpm < 90) return "ช้าและชัด เหมาะมือใหม่";
      if (wpm <= 190) return "จังหวะกำลังดีเป็นธรรมชาติ";
      return "ค่อนข้างเร็ว ลองเว้นหายใจอีกนิด";
    }
    if (wpm < 90) return "ช้านิดหน่อย ลองเชื่อมคำให้ลื่นขึ้น";
    if (wpm <= 155) return "จังหวะกำลังดีมากสำหรับพรีเซนต์ (110–150 คำ/นาที)";
    return "เร็วไปนิด ลองชะลอให้ผู้ฟังตามทัน";
  }

  function renderPractice(script) {
    mode = "practice";
    activeScriptRef = script;
    var root = $("myScriptsRoot");
    if (!root || !script) return;
    if (curLineIdx >= script.lines.length) curLineIdx = 0;

    var curLine = script.lines[curLineIdx];
    var isZh = script.lang === "zh";

    // Line jump pills (in line-by-line mode)
    var pillsHtml = "";
    if (practiceMode === "line") {
      pillsHtml = '<div class="ms-line-pills">' + script.lines.map(function (ln, i) {
        var b = Number((script.lineBests && script.lineBests[i]) || 0);
        return '<button type="button" class="ms-line-pill ' + (i === curLineIdx ? "is-active" : "") + (b >= 80 ? " is-done" : "") + '" data-ms-jump="' + i + '">' +
          'ท่อน ' + (i + 1) + (b > 0 ? ' · ' + b + '%' : '') +
        '</button>';
      }).join("") + '</div>';
    }

    var speakerSvg = '<svg class="ui-icon-xs" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';

    // Script Display Area (honors Full / Hint / Blind memory mode + interactive tap-to-speak words & sentences!)
    var scriptDisplayHtml = "";
    if (memoryMode === "blind") {
      scriptDisplayHtml =
        '<div class="ms-blind-box">' +
          '<strong>โหมดท่องปากเปล่า (ซ่อนบท)</strong>' +
          '<p class="muted">กดอัดเสียงแล้วพูดจากความจำได้เลย พูดจบระบบจะเฉลยเทียบคำต่อคำให้ทันที!</p>' +
          (practiceMode === "line" && curLine.noteTh ? '<div class="ms-note-cue">คำใบ้ไทย: ' + escapeHtml(curLine.noteTh) + '</div>' : '') +
        '</div>';
    } else if (practiceMode === "line") {
      var lineContentHtml = memoryMode === "hint"
        ? escapeHtml(formatHintText(curLine.text, script.lang))
        : renderInteractiveWordsHtml(curLine.text, script.lang, 0);
      scriptDisplayHtml =
        '<div class="ms-script-line-focus" id="msLineFocusBox">' +
          '<div class="ms-line-focus-head">' +
            (curLine.speaker ? '<span class="ms-speaker-tag">' + escapeHtml(curLine.speaker) + '</span>' : '<span class="ms-tap-hint-pill">แตะที่คำเพื่อฟังเสียงคำนั้น</span>') +
            '<button type="button" class="ms-line-speak-btn" data-ms-speak-line="' + curLineIdx + '" title="กดเพื่อฟังทั้งประโยคนี้">' + speakerSvg + '<span>ฟังทั้งประโยค</span></button>' +
          '</div>' +
          '<div class="ms-main-text">' + lineContentHtml + '</div>' +
          (memoryMode === "full" && curLine.speaker ? '<div class="ms-tap-subhint">แตะคำไหนก็ได้ในบทเพื่อฟังเสียงคำนั้น หรือกด "ฟังทั้งประโยค"</div>' : '') +
          (curLine.noteTh ? '<div class="ms-note-cue">' + escapeHtml(curLine.noteTh) + '</div>' : '') +
        '</div>';
    } else {
      var runningOffset = 0;
      scriptDisplayHtml =
        '<div class="ms-tap-subhint ms-full-tap-hint">แตะที่คำใดก็ได้เพื่อฟังคำนั้น · กดปุ่มลำโพงท้ายบรรทัดเพื่อฟังเฉพาะประโยคนั้น</div>' +
        '<div class="ms-full-script-list">' + script.lines.map(function (ln, idx) {
          var lineHtml = memoryMode === "hint"
            ? escapeHtml(formatHintText(ln.text, script.lang))
            : renderInteractiveWordsHtml(ln.text, script.lang, runningOffset);
          runningOffset += tokenizeTarget(ln.text, script.lang).length;
          return '<div class="ms-full-line-item" data-ms-line-row="' + idx + '">' +
            '<span class="ms-full-idx">' + (idx + 1) + '</span>' +
            '<div class="ms-full-line-body">' +
              (ln.speaker ? '<span class="ms-speaker-inline">' + escapeHtml(ln.speaker) + ':</span> ' : '') +
              '<span class="ms-full-text">' + lineHtml + '</span>' +
              (ln.noteTh ? '<div class="ms-full-note">' + escapeHtml(ln.noteTh) + '</div>' : '') +
            '</div>' +
            '<button type="button" class="ms-line-icon-speak" data-ms-speak-line="' + idx + '" title="ฟังประโยคท่อนที่ ' + (idx + 1) + '" aria-label="ฟังประโยคท่อนที่ ' + (idx + 1) + '">' + speakerSvg + '</button>' +
          '</div>';
        }).join("") + '</div>';
    }

    // Recording / Live Panel
    var recBtnLabel = captureMode === "check"
      ? "เริ่มพูด & ตรวจตรงตามบท"
      : (captureMode === "audio" ? "เริ่มอัดเสียงไว้ฟังย้อนหลัง" : "เริ่มอัดเสียง & ตรวจตรงตามบท");

    var recPanelHtml = "";
    if (isRecording) {
      recPanelHtml =
        '<div class="ms-recording-live">' +
          '<div class="ms-rec-status-row">' +
            '<span class="ms-rec-dot" aria-hidden="true"></span>' +
            '<strong>' + (captureMode === "audio" ? "กำลังอัดเสียงของคุณ..." : "กำลังฟัง &amp; ตรวจเทียบกับบทแบบสด...") + '</strong>' +
            '<span class="ms-rec-timer" id="msRecTimer">00:00</span>' +
          '</div>' +
          (captureMode !== "check"
            ? '<div class="ms-mic-meter-row"><span>ระดับเสียงไมค์</span><div class="ms-mic-meter-track"><div class="ms-mic-meter-fill" id="msMicLevelFill" style="width:6%"></div></div></div>'
            : '') +
          (captureMode !== "audio"
            ? '<div class="ms-live-match-row">' +
                '<span>ตรงตามบทแล้ว: <strong id="msLiveMatchPct">0%</strong></span>' +
                '<div class="ms-live-match-track"><div class="ms-live-match-fill" id="msLiveMatchFill" style="width:0%"></div></div>' +
              '</div>'
            : '') +
          '<p class="ms-live-transcript" id="msLiveTranscript">' + (captureMode === "audio" ? "กำลังบันทึกเสียงพูดของคุณไว้ฟังย้อนหลัง..." : "กำลังฟังเสียงของคุณ... พูดตามบทได้เลยครับ") + '</p>' +
          '<button type="button" class="btn btn-danger btn-block ms-stop-rec-btn" id="btnMsStopRec">' + (captureMode === "audio" ? "หยุดอัดเสียง &amp; ฟังเสียงที่อัด" : "หยุดพูด &amp; ดูผลวิเคราะห์เต็ม") + '</button>' +
        '</div>';
    } else {
      recPanelHtml =
        '<div class="ms-capture-mode-bar">' +
          '<span class="ms-capture-label">โหมดไมค์:</span>' +
          '<div class="segmented-control ms-capture-seg" role="group" aria-label="เลือกโหมดไมโครโฟน">' +
            '<button type="button" class="seg-btn ' + (captureMode === "both" ? "is-active" : "") + '" data-ms-cmode="both">ตรวจบท + อัดฟัง</button>' +
            '<button type="button" class="seg-btn ' + (captureMode === "check" ? "is-active" : "") + '" data-ms-cmode="check">ตรวจบท (ไม่ชนไมค์)</button>' +
            '<button type="button" class="seg-btn ' + (captureMode === "audio" ? "is-active" : "") + '" data-ms-cmode="audio">อัดฟังอย่างเดียว</button>' +
          '</div>' +
        '</div>' +
        '<div class="ms-controls-row">' +
          '<button type="button" class="btn btn-primary ms-rec-main-btn" id="btnMsStartRec">' +
            '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>' +
            '<span>' + recBtnLabel + '</span>' +
          '</button>' +
          '<button type="button" class="btn btn-outline ms-listen-btn" id="btnMsListenModel">ฟังต้นแบบ</button>' +
          '<button type="button" class="btn btn-outline ms-rate-btn" id="btnMsToggleRate">' + (playbackRate < 0.9 ? "ช้า 0.75x" : "ปกติ 1.0x") + '</button>' +
        '</div>' +
        '<p class="ms-mic-warn" id="msMicWarn" hidden></p>';
    }

    // Analysis Result + Self-Recording Playback Card
    var resultHtml = "";
    if (!isRecording && (lastAnalysis || lastRecordingUrl)) {
      var audioPlayerHtml =
        '<div class="ms-self-audio-box" id="msAudioWrap"' + (lastRecordingUrl ? "" : " hidden") + '>' +
          '<div class="ms-self-audio-head">' +
            '<strong>ฟังเสียงที่อัดไว้ (เช็กน้ำเสียงและจังหวะพูด)</strong>' +
            '<a class="btn btn-outline btn-xs" id="msDownloadAudio" href="' + escapeHtml(lastRecordingUrl) + '" download="baklae-speech.' + lastRecordingExt + '">โหลดเสียง</a>' +
          '</div>' +
          '<audio id="msSelfAudio" controls src="' + escapeHtml(lastRecordingUrl) + '" class="ms-audio-el"></audio>' +
        '</div>';

      var analysisBodyHtml = "";
      if (lastAnalysis && lastAnalysis.spoken) {
        var g = getGradeInfo(lastAnalysis.pct);
        var paceTxt = getPaceFeedback(lastAnalysis.wpm, script.lang);
        var chipsHtml = lastAnalysis.chips.map(function (ch) {
          if (ch.ok) {
            return '<button type="button" class="ms-wchip is-ok" data-ms-speak-word="' + escapeHtml(ch.speak) + '" title="แตะเพื่อฟังการออกเสียงคำนี้">' + escapeHtml(ch.display) + '</button>';
          }
          return '<button type="button" class="ms-wchip is-miss" data-ms-speak-word="' + escapeHtml(ch.speak) + '" title="แตะเพื่อฟังการออกเสียงคำนี้ช้าๆ">' + escapeHtml(ch.display) + '</button>';
        }).join(" ");

        analysisBodyHtml =
          '<div class="ms-grade-header ' + g.cls + '">' +
            '<div class="ms-grade-badge">' + g.grade + '</div>' +
            '<div class="ms-grade-copy">' +
              '<strong>ตรงตามบท ' + lastAnalysis.pct + '% (' + lastAnalysis.matched + '/' + lastAnalysis.total + ' คำ)</strong>' +
              '<small>' + g.title + '</small>' +
            '</div>' +
          '</div>' +
          (lastAnalysis.durationSec > 0
            ? '<div class="ms-metrics-strip">' +
                '<span>เวลาพูด: <strong>' + lastAnalysis.durationSec + ' วินาที</strong></span>' +
                (lastAnalysis.wpm ? '<span>ความเร็ว: <strong>' + lastAnalysis.wpm + ' คำ/นาที</strong>' + (paceTxt ? ' (' + paceTxt + ')' : '') + '</span>' : '') +
              '</div>'
            : '') +
          '<div class="ms-diff-section">' +
            '<div class="ms-diff-legend"><span class="ms-dot-ok"></span> พูดตรงเป๊ะ &nbsp;&nbsp; <span class="ms-dot-miss"></span> ตกหล่น/เพี้ยน (แตะคำไหนก็ได้เพื่อฟังเสียง)</div>' +
            '<div class="ms-word-diff">' + chipsHtml + '</div>' +
          '</div>' +
          '<details class="ms-heard-details"><summary>ดูข้อความที่ระบบได้ยินจากไมค์</summary><p>' + escapeHtml(lastAnalysis.spoken) + '</p></details>';
      } else if (lastAnalysis && lastAnalysis.audioOnly) {
        analysisBodyHtml =
          '<div class="ms-no-speech-box">' +
            '<strong>บันทึกเสียงเรียบร้อยแล้ว!</strong>' +
            '<p class="muted">กดฟังเสียงตัวเองด้านบนเพื่อเช็กน้ำเสียงและจังหวะพูดได้เลย หรือสลับไปโหมด <strong>ตรวจบท (ไม่ชนไมค์)</strong> เพื่อตรวจคำพูดตรงตามบทครับ</p>' +
          '</div>';
      } else if (lastAnalysis && !lastAnalysis.spoken) {
        var errCode = lastAnalysis.srError || "";
        var reasonTxt = "ลองพูดใกล้ไมค์ให้ชัดขึ้น และเว้นสัก 1 วินาทีหลังพูดจบก่อนกดหยุดครับ";
        if (errCode === "audio-capture" || (lastAnalysis.captureMode === "both" && lastRecordingUrl)) {
          reasonTxt = "ไมโครโฟนอุปกรณ์นี้ไม่สามารถอัดไฟล์เสียงพร้อมถอดคำพูดในเวลาเดียวกันได้ — กดปุ่มด้านล่างเพื่อสลับเป็นโหมด 'ตรวจบท (ไม่ชนไมค์)' แล้วลองพูดใหม่ได้เลยครับ!";
        } else if (errCode === "not-allowed" || errCode === "service-not-allowed") {
          reasonTxt = "เบราว์เซอร์ยังไม่ได้รับอนุญาตให้ใช้ไมโครโฟน กรุณากดอนุญาตสิทธิ์ไมค์แล้วลองใหม่ครับ";
        } else if (errCode === "network") {
          reasonTxt = "บริการถอดเสียงของเบราว์เซอร์เชื่อมต่ออินเทอร์เน็ตไม่ได้ กรุณาเช็กเน็ตหรือลองเปิดใน Google Chrome ครับ";
        } else if (errCode === "unsupported") {
          reasonTxt = "เบราว์เซอร์นี้ยังไม่รองรับระบบถอดเสียงอัตโนมัติ แนะนำเปิดผ่าน Google Chrome (หรือพิมพ์ข้อความที่พูดด้านล่างเพื่อตรวจเทียบได้ครับ)";
        }
        analysisBodyHtml =
          '<div class="ms-no-speech-box">' +
            '<strong>ระบบถอดเสียงไม่ได้ยินคำพูดชัดเจน' + (errCode ? ' (' + escapeHtml(errCode) + ')' : '') + '</strong>' +
            '<p class="muted">' + reasonTxt + '</p>' +
            (lastAnalysis.captureMode === "both"
              ? '<button type="button" class="btn btn-primary btn-sm" id="btnMsRetryCheckOnly">สลับเป็น "ตรวจบท (ไม่ชนไมค์)" แล้วลองพูดใหม่</button>'
              : '') +
            '<div class="ms-manual-check-row">' +
              '<input type="text" id="msManualTranscript" placeholder="หรือพิมพ์ข้อความที่พูดเพื่อตรวจเทียบ..." />' +
              '<button type="button" class="btn btn-outline btn-xs" id="btnMsManualCheck">ตรวจเทียบ</button>' +
            '</div>' +
          '</div>';
      }

      resultHtml = '<div class="ms-result-card">' + audioPlayerHtml + analysisBodyHtml + '</div>';
    }

    var navFooterHtml = practiceMode === "line" && script.lines.length > 1
      ? '<div class="ms-nav-footer">' +
          '<button type="button" class="btn btn-outline" id="btnMsPrevLine" ' + (curLineIdx === 0 ? "disabled" : "") + '>&lsaquo; ท่อนก่อนหน้า</button>' +
          '<button type="button" class="btn btn-primary" id="btnMsNextLine" ' + (curLineIdx >= script.lines.length - 1 ? "disabled" : "") + '>ท่อนถัดไป &rsaquo;</button>' +
        '</div>'
      : "";

    root.innerHTML =
      '<div class="studio-topbar">' +
        '<button type="button" class="btn btn-outline btn-xs" id="btnMsBackToHub">&lsaquo; คลังบท</button>' +
        '<strong class="studio-topbar-title">' + escapeHtml(script.title) + '</strong>' +
        '<button type="button" class="btn btn-outline btn-xs" id="btnMsEditThis">แก้ไข</button>' +
      '</div>' +
      '<div class="ms-mode-bar">' +
        '<div class="segmented-control" role="group" aria-label="โหมดการซ้อม">' +
          '<button type="button" class="seg-btn ' + (practiceMode === "line" ? "is-active" : "") + '" data-ms-pmode="line">ทีละท่อน (' + script.lines.length + ')</button>' +
          '<button type="button" class="seg-btn ' + (practiceMode === "full" ? "is-active" : "") + '" data-ms-pmode="full">พูดรวดเดียวทั้งบท</button>' +
        '</div>' +
        '<div class="segmented-control" role="group" aria-label="โหมดท่องจำ">' +
          '<button type="button" class="seg-btn ' + (memoryMode === "full" ? "is-active" : "") + '" data-ms-mmode="full">แสดงบท</button>' +
          '<button type="button" class="seg-btn ' + (memoryMode === "hint" ? "is-active" : "") + '" data-ms-mmode="hint">ใบ้คำแรก</button>' +
          '<button type="button" class="seg-btn ' + (memoryMode === "blind" ? "is-active" : "") + '" data-ms-mmode="blind">ซ่อนบท</button>' +
        '</div>' +
      '</div>' +
      pillsHtml +
      '<div class="ms-practice-card">' +
        scriptDisplayHtml +
        recPanelHtml +
      '</div>' +
      resultHtml +
      navFooterHtml;

    if ($("btnMsBackToHub")) $("btnMsBackToHub").onclick = function () { stopAll(); renderHub(); };
    if ($("btnMsEditThis")) $("btnMsEditThis").onclick = function () { stopAll(); openEditor(script.id); };

    root.querySelectorAll("[data-ms-pmode]").forEach(function (btn) {
      btn.onclick = function () {
        if (isRecording) stopRecordingOnly();
        practiceMode = btn.getAttribute("data-ms-pmode") === "full" ? "full" : "line";
        lastAnalysis = null;
        renderPractice(script);
      };
    });
    root.querySelectorAll("[data-ms-mmode]").forEach(function (btn) {
      btn.onclick = function () {
        memoryMode = btn.getAttribute("data-ms-mmode") || "full";
        renderPractice(script);
      };
    });
    root.querySelectorAll("[data-ms-jump]").forEach(function (btn) {
      btn.onclick = function () {
        if (isRecording) stopRecordingOnly();
        curLineIdx = Number(btn.getAttribute("data-ms-jump")) || 0;
        lastAnalysis = null;
        renderPractice(script);
      };
    });

    root.querySelectorAll("[data-ms-cmode]").forEach(function (btn) {
      btn.onclick = function () {
        if (isRecording) stopRecordingOnly();
        captureMode = btn.getAttribute("data-ms-cmode") || "both";
        renderPractice(script);
      };
    });

    if ($("btnMsRetryCheckOnly")) $("btnMsRetryCheckOnly").onclick = function () {
      captureMode = "check";
      lastAnalysis = null;
      startRecordingSession(script);
    };

    if ($("btnMsStartRec")) $("btnMsStartRec").onclick = function () { startRecordingSession(script); };
    if ($("btnMsStopRec")) $("btnMsStopRec").onclick = function () { finishRecordingAndAnalyze(script, null); };
    if ($("btnMsListenModel")) $("btnMsListenModel").onclick = function () { playNativeModel(script); };
    if ($("btnMsToggleRate")) $("btnMsToggleRate").onclick = function () {
      playbackRate = playbackRate < 0.9 ? 1.0 : 0.75;
      renderPractice(script);
    };
    if ($("btnMsPrevLine")) $("btnMsPrevLine").onclick = function () {
      if (curLineIdx > 0) { stopAll(); curLineIdx -= 1; lastAnalysis = null; renderPractice(script); }
    };
    if ($("btnMsNextLine")) $("btnMsNextLine").onclick = function () {
      if (curLineIdx < script.lines.length - 1) { stopAll(); curLineIdx += 1; lastAnalysis = null; renderPractice(script); }
    };
    if ($("btnMsManualCheck")) $("btnMsManualCheck").onclick = function () {
      var val = $("msManualTranscript") ? $("msManualTranscript").value.trim() : "";
      if (!val) return;
      finishRecordingAndAnalyze(script, val);
    };

    // Tap ANY word in the script to hear its pronunciation immediately!
    root.querySelectorAll("[data-ms-tap-word]").forEach(function (btn) {
      btn.onclick = function (ev) {
        ev.stopPropagation();
        var word = btn.getAttribute("data-ms-tap-word");
        if (!word) return;
        root.querySelectorAll(".ms-tap-word.is-speaking, .ms-full-line-item.is-speaking").forEach(function (el) {
          el.classList.remove("is-speaking");
        });
        btn.classList.add("is-speaking");
        if (speakHighlightTimer) clearTimeout(speakHighlightTimer);
        speakHighlightTimer = setTimeout(function () { btn.classList.remove("is-speaking"); }, 950);
        speakSingleUnit(word, script.lang, playbackRate < 0.9);
      };
    });

    // Tap ANY sentence speaker button to hear that exact sentence immediately!
    root.querySelectorAll("[data-ms-speak-line]").forEach(function (btn) {
      btn.onclick = function (ev) {
        ev.stopPropagation();
        var li = Number(btn.getAttribute("data-ms-speak-line"));
        var ln = script.lines[li];
        if (!ln || !ln.text) return;
        root.querySelectorAll(".ms-tap-word.is-speaking, .ms-full-line-item.is-speaking, .ms-script-line-focus.is-speaking").forEach(function (el) {
          el.classList.remove("is-speaking");
        });
        var rowEl = root.querySelector('[data-ms-line-row="' + li + '"]') || $("msLineFocusBox");
        if (rowEl) {
          rowEl.classList.add("is-speaking");
          if (speakHighlightTimer) clearTimeout(speakHighlightTimer);
          speakHighlightTimer = setTimeout(function () { rowEl.classList.remove("is-speaking"); }, 2200);
        }
        speakSingleUnit(ln.text, script.lang, playbackRate < 0.9);
      };
    });

    // Tap ANY word chip in the analysis diff (both green & orange!) to hear it
    root.querySelectorAll("[data-ms-speak-word]").forEach(function (btn) {
      btn.onclick = function () {
        var word = btn.getAttribute("data-ms-speak-word");
        if (!word) return;
        speakSingleUnit(word, script.lang, true);
      };
    });

    if (isRecording) updateLiveRecUI();
  }

  function init(nextHooks) {
    hooks = Object.assign({}, hooks, nextHooks || {});
  }

  function openHub() {
    if (hooks && typeof hooks.showView === "function") hooks.showView("myscripts");
    renderHub();
  }

  function onAccountChanged() {
    // Strictly reset active session & reload ONLY the new account's scripts!
    stopAll();
    revokeLastRecording();
    activeScriptId = null;
    editingScriptId = null;
    editorDraft = null;
    lastAnalysis = null;
    pendingDeleteId = null;
    var viewEl = $("viewMyScripts");
    if (viewEl && viewEl.classList.contains("is-active")) {
      renderHub();
    }
  }

  window.LINGO_MY_SCRIPTS = {
    init: init,
    openHub: openHub,
    stop: stopAll,
    onAccountChanged: onAccountChanged,
    // Expose pure helpers for automated QA testing
    _analyzeSpeech: analyzeSpeech,
    _splitRawTextToLines: splitRawTextToLines
  };
})();
