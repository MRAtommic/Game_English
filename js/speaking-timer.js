(function () {
  "use strict";

  var STORAGE_KEY = "baklae_speaking_timer_v1";
  var activePrompt = null;
  var phase = "hub"; // hub | prep | speak | result
  var timerId = null;
  var timeLeft = 15;
  var transcript = "";
  var evalRes = null;
  var isRec = false;
  var usedMic = false;
  var isEvaluating = false;
  var recognition = null;
  var hooks = {};

  function safeJson(k, fb) { try { return JSON.parse(localStorage.getItem(k) || "") || fb; } catch (e) { return fb; } }
  function saveJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function getPrompts() { return Array.isArray(window.BAKLAE_SPEAKING_PROMPTS) ? window.BAKLAE_SPEAKING_PROMPTS : []; }
  function countWords(t) { var s = String(t || "").trim(); return s ? s.split(/\s+/).filter(Boolean).length : 0; }

  function stopAll() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    if (recognition) { try { recognition.stop(); } catch (e) {} recognition = null; }
    isRec = false;
  }

  function renderHub() {
    stopAll();
    phase = "hub";
    var root = document.getElementById("speakingTimerRoot");
    if (!root) return;
    var list = getPrompts();
    var prog = safeJson(STORAGE_KEY, {});
    var doneCnt = list.filter(function (p) { return prog[p.id] && prog[p.id].done; }).length;

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnSpBackHome">กลับหน้าหลัก</button>' +
          '<span class="units-section-pill">ซ้อมแล้ว ' + doneCnt + ' / ' + list.length + ' โจทย์</span>' +
        '</div>' +
        '<div class="wl-hero">' +
          '<h1>ซ้อมพูด 1 นาที &amp; สัมภาษณ์งาน</h1>' +
          '<p class="muted">เตรียมตัว 15 วิ → พูดจริง 60 วิ พร้อมถอดข้อความสดและนับความเร็ว WPM ให้ครู AI ตรวจคำศัพท์และไวยากรณ์</p>' +
        '</div>' +
        '<div class="wl-grid">' + list.map(function (p) {
          var rec = prog[p.id];
          return (
            '<button type="button" class="wl-card' + (rec && rec.done ? ' is-done' : '') + '" data-sp-id="' + esc(p.id) + '">' +
              '<div class="wl-card-top">' +
                '<span class="wl-level-pill is-' + esc(p.level.toLowerCase()) + '">' + esc(p.level) + '</span>' +
                '<span class="wl-cat-label">' + esc(p.cat) + '</span>' +
                (rec && rec.done ? '<span class="wl-done-tag">' + (rec.best || 0) + '/100</span>' : '') +
              '</div>' +
              '<h3>' + esc(p.title) + '</h3>' +
              '<p>' + esc(p.th) + '</p>' +
              '<div class="wl-card-foot">เตรียม 15 วิ • พูด 60 วิ • ตรวจ 4 แกน</div>' +
            '</button>'
          );
        }).join("") + '</div>' +
      '</div>';

    document.getElementById("btnSpBackHome").addEventListener("click", function () {
      if (typeof hooks.goHome === "function") hooks.goHome();
    });
    root.querySelectorAll("[data-sp-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var found = list.find(function (x) { return x.id === btn.getAttribute("data-sp-id"); });
        if (found) { activePrompt = found; transcript = ""; evalRes = null; startPrep(); }
      });
    });
  }

  function startPrep() {
    stopAll();
    phase = "prep";
    timeLeft = 15;
    renderStage();
    timerId = setInterval(function () {
      timeLeft -= 1;
      var el = document.getElementById("spCountdown");
      if (el) el.textContent = String(Math.max(0, timeLeft));
      if (timeLeft <= 0) startSpeaking();
    }, 1000);
  }

  function startSpeaking() {
    stopAll();
    phase = "speak";
    timeLeft = 60;
    usedMic = false;
    isEvaluating = false;
    renderStage();

    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      try {
        recognition = new SR();
        recognition.lang = "en-US";
        recognition.continuous = true;
        recognition.interimResults = true;
        var baseText = transcript;
        recognition.onresult = function (ev) {
          var finalStr = "";
          var interimStr = "";
          for (var i = 0; i < ev.results.length; i++) {
            var r = ev.results[i];
            if (r.isFinal) finalStr += r[0].transcript + " ";
            else interimStr += r[0].transcript;
          }
          transcript = (baseText + " " + finalStr + interimStr).trim();
          if (transcript) usedMic = true;
          var ta = document.getElementById("spTranscript");
          var wc = document.getElementById("spWpm");
          if (ta) ta.value = transcript;
          if (wc) wc.textContent = countWords(transcript) + " คำ";
        };
        recognition.onerror = function () {};
        recognition.start();
        isRec = true;
      } catch (e) {}
    }

    timerId = setInterval(function () {
      timeLeft -= 1;
      var el = document.getElementById("spCountdown");
      if (el) el.textContent = String(Math.max(0, timeLeft));
      if (timeLeft <= 0) submitEvaluation();
    }, 1000);
  }

  function offlineEvaluate(promptObj, text) {
    var words = countWords(text);
    var lower = text.toLowerCase();
    var kws = promptObj.keywords || [];
    var hits = kws.filter(function (k) { return lower.indexOf(k) !== -1; }).length;
    var fillers = (lower.match(/\b(um|uh|er|like)\b/g) || []).length;
    var hasLink = /\b(first|second|because|however|example|also|then|finally|so|in conclusion)\b/.test(lower);
    var offTopic = words < 10 || (kws.length >= 3 && hits === 0);
    var fillerPenalty = Math.min(3, Math.floor(fillers / 2));
    var fluency = offTopic
      ? Math.max(3, Math.min(5, Math.round(words / 6)))
      : Math.max(4, Math.min(10, Math.round(4 + Math.min(6, words / 7)) - fillerPenalty));
    var task = offTopic ? 3 : Math.min(10, Math.max(4, Math.round(5 + (hits / Math.max(1, kws.length)) * 5)));
    var vocab = Math.min(9, Math.max(4, 5 + (hasLink ? 2 : 0) + (hits >= 2 ? 2 : 0)));
    var gram = Math.min(9, Math.max(4, Math.round((fluency + task) / 2)));
    var overall = offTopic
      ? Math.min(50, Math.round((fluency + task + vocab + gram) * 2.1))
      : Math.min(94, Math.round((fluency + task + vocab + gram) * 2.5));
    var feedbackTh;
    if (words < 15) {
      feedbackTh = "พูดสั้นไปนิดครับ ลองขยายให้ได้อย่างน้อย 25–50 คำโดยไล่ตามโครง 3 ข้อด้านบน";
    } else if (offTopic) {
      feedbackTh = "เนื้อหายังไม่ค่อยตรงกับคำถาม ลองดูประเด็นที่ควรพูดด้านบนแล้วลองใหม่นะครับ";
    } else if (overall < 65) {
      feedbackTh = "เริ่มจับประเด็นได้แล้วครับ ลองเพิ่มคำเชื่อม (First / Because / For example) และขยายรายละเอียดอีกนิดจะผ่านเกณฑ์เลย";
    } else if (fillers >= 3) {
      feedbackTh = "สื่อสารรู้เรื่องดีครับ ลองลดคำติดปาก (um/uh/like) เพื่อให้น้ำเสียงมั่นใจขึ้น";
    } else {
      feedbackTh = "พูดต่อเนื่องและมีโครงสร้างชัดเจนเลยครับ ลองเทียบสำนวนกับตัวอย่างเจ้าของภาษาด้านล่างนะ";
    }
    return {
      viaAi: false,
      overall: overall,
      fillers: fillers,
      scores: { fluency: fluency, grammar: gram, vocab: vocab, task: task },
      sample: promptObj.sample,
      feedbackTh: feedbackTh
    };
  }

  function finalizeSpeakingResult(res, elapsed) {
    var words = countWords(transcript);
    var fillers = (transcript.toLowerCase().match(/\b(um|uh|er|like)\b/g) || []).length;
    evalRes = Object.assign({
      viaAi: false,
      overall: 0,
      fillers: fillers,
      scores: { fluency: 0, grammar: 0, vocab: 0, task: 0 },
      sample: activePrompt.sample,
      feedbackTh: ""
    }, res || {});
    if (res && res.nativeRewrite) evalRes.sample = res.nativeRewrite;
    if (!evalRes.sample) evalRes.sample = activePrompt.sample;
    if (usedMic && elapsed >= 3 && words >= 5) {
      evalRes.wpm = Math.round((words / elapsed) * 60);
    } else {
      evalRes.wpm = null;
    }

    var prog = safeJson(STORAGE_KEY, {});
    var prev = prog[activePrompt.id] || {};
    var passed = evalRes.overall >= 65;
    var firstPass = passed && !prev.done;
    prog[activePrompt.id] = { done: prev.done || passed, best: Math.max(prev.best || 0, evalRes.overall), updatedAt: Date.now() };
    saveJson(STORAGE_KEY, prog);
    if (firstPass && typeof hooks.awardXp === "function") hooks.awardXp(20, "ซ้อมพูด 1 นาที: " + activePrompt.title);

    isEvaluating = false;
    phase = "result";
    renderStage();
  }

  function submitEvaluation() {
    var ta = document.getElementById("spTranscript");
    if (ta) transcript = ta.value.trim();
    var elapsed = Math.max(1, 60 - timeLeft);
    stopAll();

    var fallbackRes = offlineEvaluate(activePrompt, transcript);
    var tutor = window.BAKLAE_AI_TUTOR;
    var canAi = Boolean(tutor && typeof tutor.evaluateSpeaking === "function" && typeof tutor.isLiveAiReady === "function" && tutor.isLiveAiReady());
    if (!canAi || !transcript) {
      finalizeSpeakingResult(fallbackRes, elapsed);
      return;
    }

    isEvaluating = true;
    phase = "result";
    renderStage();
    tutor.evaluateSpeaking({
      prompt: activePrompt,
      userText: transcript,
      lang: "th",
      fallback: function () { return fallbackRes; }
    }).then(function (res) {
      finalizeSpeakingResult(res || fallbackRes, elapsed);
    }).catch(function () {
      finalizeSpeakingResult(fallbackRes, elapsed);
    });
  }

  function renderStage() {
    var root = document.getElementById("speakingTimerRoot");
    if (!root || !activePrompt) return;

    var outlineHtml = (activePrompt.outline || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("");

    if (phase === "prep") {
      root.innerHTML =
        '<div class="wl-wrap">' +
          '<div class="wl-topbar"><button type="button" class="btn btn-outline btn-xs" id="btnSpCancel">กลับรายการโจทย์</button><span class="units-section-pill">เตรียมตัว <strong id="spCountdown">' + timeLeft + '</strong> วิ</span></div>' +
          '<div class="wl-studio-card">' +
            '<span class="wl-level-pill is-' + esc(activePrompt.level.toLowerCase()) + '">' + esc(activePrompt.cat) + ' • ' + esc(activePrompt.level) + '</span>' +
            '<h2 style="margin:8px 0 4px;">' + esc(activePrompt.title) + '</h2>' +
            '<p class="muted">' + esc(activePrompt.th) + '</p>' +
            '<div class="wl-checklist"><strong>โครงพูด 3 ขั้นแนะนำ:</strong><ul>' + outlineHtml + '</ul></div>' +
            '<p class="muted" style="font-size:0.84rem;">คำเชื่อมช่วยพูดลื่น: <code>First of all...</code> <code>For example...</code> <code>Finally...</code></p>' +
            '<button type="button" class="btn btn-primary btn-block" id="btnSpStartNow">เริ่มพูดเลย (60 วิ)</button>' +
          '</div>' +
        '</div>';
      document.getElementById("btnSpCancel").addEventListener("click", renderHub);
      document.getElementById("btnSpStartNow").addEventListener("click", startSpeaking);
      return;
    }

    if (phase === "speak") {
      root.innerHTML =
        '<div class="wl-wrap">' +
          '<div class="wl-topbar"><button type="button" class="btn btn-outline btn-xs" id="btnSpCancel">ยกเลิก</button><span class="units-section-pill sp-rec-badge">กำลังจับเวลา <strong id="spCountdown">' + timeLeft + '</strong> วิ</span></div>' +
          '<div class="wl-studio-card">' +
            '<h2 style="margin:0 0 6px;">' + esc(activePrompt.title) + '</h2>' +
            '<ul class="muted" style="font-size:0.84rem;margin:0 0 12px;padding-left:18px;">' + outlineHtml + '</ul>' +
            '<textarea id="spTranscript" rows="5" class="fb-textarea" placeholder="' + (isRec ? "พูดภาษาอังกฤษใส่ไมค์ได้เลย ข้อความจะขึ้นตรงนี้สดๆ..." : "อุปกรณ์นี้ไม่รองรับไมค์ สามารถพิมพ์คำพูดของคุณเพื่อตรวจได้ครับ") + '">' + esc(transcript) + '</textarea>' +
            '<div class="fb-foot-meta"><span id="spWpm" class="muted">' + countWords(transcript) + ' คำ</span><span class="muted">' + (isRec ? "ไมค์เปิดอยู่" : "โหมดพิมพ์ข้อความ") + '</span></div>' +
            '<button type="button" class="btn btn-primary btn-block" id="btnSpFinish">จบและตรวจผล</button>' +
          '</div>' +
        '</div>';
      document.getElementById("btnSpCancel").addEventListener("click", renderHub);
      document.getElementById("btnSpFinish").addEventListener("click", submitEvaluation);
      return;
    }

    if (isEvaluating) {
      root.innerHTML =
        '<div class="wl-wrap">' +
          '<div class="wl-topbar"><button type="button" class="btn btn-outline btn-xs" id="btnSpCancel">กลับรายการโจทย์</button><span class="units-section-pill">กำลังตรวจผล</span></div>' +
          '<div class="wl-studio-card" style="text-align:center;padding:28px 18px;">' +
            '<h3 style="margin:0 0 8px;">ครู AI กำลังตรวจคำพูดของคุณ...</h3>' +
            '<p class="muted" style="margin:0;">กำลังวิเคราะห์ความคล่องแคล่ว คำศัพท์ ไวยากรณ์ และความครบประเด็น</p>' +
          '</div>' +
        '</div>';
      document.getElementById("btnSpCancel").addEventListener("click", renderHub);
      return;
    }

    var wpmText = evalRes.wpm !== null
      ? ('ความเร็วโดยประมาณ: <strong>' + evalRes.wpm + ' คำ/นาที</strong>')
      : 'โหมดพิมพ์ / อัดสั้น (ไม่คำนวณ WPM)';
    var sourceBadge = evalRes.viaAi ? 'ตรวจโดยครู AI' : 'ตรวจแบบออฟไลน์';

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar"><button type="button" class="btn btn-outline btn-xs" id="btnSpCancel">กลับรายการโจทย์</button><span class="units-section-pill">' + sourceBadge + '</span></div>' +
        '<div class="wl-result-card ' + (evalRes.overall >= 65 ? "is-pass" : "is-retry") + '">' +
          '<div class="wl-result-head"><div><h3>' + (evalRes.overall >= 65 ? "พูดได้ดีมากครับ!" : "ลองซ้อมอีกรอบนะ") + '</h3><p class="muted">' + esc(evalRes.feedbackTh) + '</p></div>' +
          '<div class="wl-score-circle"><strong>' + evalRes.overall + '</strong><small>/100</small></div></div>' +
          '<div class="wl-axis-grid">' +
            '<div class="wl-axis"><span>ความคล่องแคล่ว</span><strong>' + evalRes.scores.fluency + '/10</strong></div>' +
            '<div class="wl-axis"><span>Grammar</span><strong>' + evalRes.scores.grammar + '/10</strong></div>' +
            '<div class="wl-axis"><span>คำศัพท์</span><strong>' + evalRes.scores.vocab + '/10</strong></div>' +
            '<div class="wl-axis"><span>ความครบประเด็น</span><strong>' + evalRes.scores.task + '/10</strong></div>' +
          '</div>' +
          '<p class="muted" style="margin:8px 0;">' + wpmText + ' • คำติดปาก (um/uh/like): <strong>' + evalRes.fillers + ' ครั้ง</strong></p>' +
          '<div class="wl-compare-col is-native" style="margin-top:10px;"><div class="wl-native-head"><small>ตัวอย่างการตอบแบบเจ้าของภาษา</small><button type="button" class="btn btn-outline btn-xs" id="btnSpSpeakSample">ฟังเสียง</button></div><p>' + esc(evalRes.sample) + '</p></div>' +
          '<div style="display:flex;gap:8px;margin-top:14px;"><button type="button" class="btn btn-primary" id="btnSpRetry">ซ้อมอีกรอบ</button><button type="button" class="btn btn-outline" id="btnSpHub">เลือกโจทย์อื่น</button></div>' +
        '</div>' +
      '</div>';

    document.getElementById("btnSpCancel").addEventListener("click", renderHub);
    document.getElementById("btnSpHub").addEventListener("click", renderHub);
    document.getElementById("btnSpRetry").addEventListener("click", function () { transcript = ""; evalRes = null; startPrep(); });
    document.getElementById("btnSpSpeakSample").addEventListener("click", function () {
      if (window.LINGO_AUDIO) window.LINGO_AUDIO.speakEnglish(evalRes.sample, false);
    });
  }

  window.BAKLAE_SPEAKING_TIMER = {
    init: function (h) { hooks = h || {}; },
    openHub: function () {
      if (typeof hooks.showView === "function") hooks.showView("speakingTimer");
      renderHub();
    },
    stop: stopAll
  };
})();
