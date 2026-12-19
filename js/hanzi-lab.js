(function () {
  "use strict";

  // Mode 4: Hanzi Stroke Canvas Lab (v112)
  // HiDPI interactive Mi-Zi-Ge (米字格) calligraphy canvas with animated stroke guides
  // and true geometric stroke-order & direction validation!
  var hooks = null;
  var curIdx = 0;
  var activeGroup = "all";
  var completedStrokes = 0;
  var quizBlindMode = false;
  var isDrawing = false;
  var userPts = [];
  var feedbackMsg = "";
  var feedbackType = "info";
  var demoAnimId = 0;
  var guideAnimId = 0;
  var guidePhase = 0;
  var isDemoPlaying = false;
  var STORAGE_KEY = "baklae_hanzi_mastery_v1";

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

  function getChars() {
    var d = window.LINGO_DATA;
    return (d && Array.isArray(d.HANZI_STROKES)) ? d.HANZI_STROKES : [];
  }

  function loadMastery() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {}; } catch (e) { return {}; }
  }

  function saveMastery(obj) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); } catch (e) {}
  }

  function stopAnimations() {
    if (demoAnimId) { cancelAnimationFrame(demoAnimId); demoAnimId = 0; }
    if (guideAnimId) { cancelAnimationFrame(guideAnimId); guideAnimId = 0; }
    isDemoPlaying = false;
  }

  function speakChar(ch) {
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakChinese === "function") {
      window.LINGO_AUDIO.speakChinese(ch, false);
    }
  }

  function dist(a, b) {
    var dx = a[0] - b[0];
    var dy = a[1] - b[1];
    return Math.sqrt(dx * dx + dy * dy);
  }

  function pathLength(pts) {
    var total = 0;
    for (var i = 1; i < pts.length; i++) total += dist(pts[i - 1], pts[i]);
    return total;
  }

  function samplePointAt(pts, t) {
    if (!pts.length) return [50, 50];
    if (pts.length === 1 || t <= 0) return pts[0];
    if (t >= 1) return pts[pts.length - 1];
    var total = pathLength(pts);
    if (total < 0.001) return pts[0];
    var target = total * t;
    var acc = 0;
    for (var i = 1; i < pts.length; i++) {
      var seg = dist(pts[i - 1], pts[i]);
      if (acc + seg >= target) {
        var r = seg > 0 ? (target - acc) / seg : 0;
        return [
          pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * r,
          pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * r
        ];
      }
      acc += seg;
    }
    return pts[pts.length - 1];
  }

  // Real Geometric Stroke Validation (checks start, end, direction reversal & polyline shape!)
  function validateStroke(drawnPts, refPts) {
    if (!drawnPts || drawnPts.length < 2) {
      return { ok: false, reason: "ลากเส้นให้ยาวขึ้นอีกนิดครับ" };
    }
    var refLen = pathLength(refPts);
    var drawnLen = pathLength(drawnPts);
    if (drawnLen < Math.max(8, refLen * 0.35)) {
      return { ok: false, reason: "เส้นสั้นเกินไป ลากให้สุดปลายขีดนะครับ" };
    }

    var uStart = drawnPts[0];
    var uEnd = drawnPts[drawnPts.length - 1];
    var rStart = refPts[0];
    var rEnd = refPts[refPts.length - 1];

    // Explicit direction vector check (catches backwards drawing even on short 15-unit dot strokes!)
    var duX = uEnd[0] - uStart[0];
    var duY = uEnd[1] - uStart[1];
    var drX = rEnd[0] - rStart[0];
    var drY = rEnd[1] - rStart[1];
    var duMag = Math.sqrt(duX * duX + duY * duY);
    var drMag = Math.sqrt(drX * drX + drY * drY);
    if (duMag > 0.5 && drMag > 0.5) {
      var cosTheta = (duX * drX + duY * drY) / (duMag * drMag);
      if (refPts.length === 2 && cosTheta < 0.25) {
        return { ok: false, reason: "ทิศทางขีดกลับด้าน! ต้องลากจากจุดสีเขียวไปตามทิศทางลูกศรนะครับ" };
      }
      if (refPts.length > 2 && cosTheta < -0.25) {
        return { ok: false, reason: "ทิศทางขีดกลับด้าน! ลองลากตามลำดับลูกศรจากจุดสีเขียวนะครับ" };
      }
    }

    var startDist = dist(uStart, rStart);
    var endDist = dist(uEnd, rEnd);
    var revStart = dist(uStart, rEnd);
    var revEnd = dist(uEnd, rStart);

    // Explicit backwards-direction detection for longer strokes
    if (revStart < 24 && revEnd < 24 && (startDist > 26 || endDist > 26)) {
      return { ok: false, reason: "ทิศทางขีดกลับด้าน! ต้องลากจากจุดเริ่มไปตามทิศทางลูกศรนะครับ" };
    }

    if (startDist > 28) {
      return { ok: false, reason: "จุดเริ่มต้นคลาดเคลื่อน ลองแตะเริ่มที่จุดสีเขียวของขีดนี้ครับ" };
    }
    if (endDist > 30) {
      return { ok: false, reason: "ปลายขีดยังไม่ถึงตำแหน่ง ลองลากตามเส้นไกด์ให้สุดปลายครับ" };
    }

    // Check intermediate shape fidelity (catches cutting corners on turning strokes like 横折 / 竖折)
    var samples = 5;
    var maxDev = 0;
    for (var i = 1; i < samples; i++) {
      var t = i / samples;
      var pRef = samplePointAt(refPts, t);
      var pUsr = samplePointAt(drawnPts, t);
      var d = dist(pRef, pUsr);
      if (d > maxDev) maxDev = d;
    }
    if (maxDev > 30) {
      return { ok: false, reason: "แนวโค้งหรือมุมหักยังไม่ตรง ลองลากตามเส้นไกด์ช้าๆ นะครับ" };
    }

    return { ok: true };
  }

  function drawGrid(ctx, size) {
    ctx.clearRect(0, 0, size, size);
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    ctx.fillStyle = isDark ? "#1E293B" : "#FFFDF8";
    ctx.fillRect(0, 0, size, size);

    // Traditional Mi-Zi-Ge (米字格) red guide lines
    ctx.save();
    ctx.strokeStyle = isDark ? "rgba(248, 113, 113, 0.25)" : "rgba(220, 38, 38, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size);
    ctx.moveTo(0, size / 2); ctx.lineTo(size, size / 2);
    ctx.moveTo(0, 0); ctx.lineTo(size, size);
    ctx.moveTo(size, 0); ctx.lineTo(0, size);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.strokeStyle = isDark ? "rgba(248, 113, 113, 0.42)" : "rgba(220, 38, 38, 0.38)";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(2, 2, size - 4, size - 4);
    ctx.restore();
  }

  function drawStrokePolyline(ctx, pts, size, color, width, progressRatio) {
    if (!pts || pts.length < 2) return;
    var ratio = typeof progressRatio === "number" ? Math.max(0, Math.min(1, progressRatio)) : 1;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    var p0 = pts[0];
    ctx.moveTo((p0[0] / 100) * size, (p0[1] / 100) * size);
    if (ratio >= 0.999) {
      for (var i = 1; i < pts.length; i++) {
        ctx.lineTo((pts[i][0] / 100) * size, (pts[i][1] / 100) * size);
      }
    } else {
      var total = pathLength(pts);
      var target = total * ratio;
      var acc = 0;
      for (var j = 1; j < pts.length; j++) {
        var seg = dist(pts[j - 1], pts[j]);
        if (acc + seg >= target) {
          var r = seg > 0 ? (target - acc) / seg : 0;
          var nx = pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * r;
          var ny = pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * r;
          ctx.lineTo((nx / 100) * size, (ny / 100) * size);
          break;
        }
        ctx.lineTo((pts[j][0] / 100) * size, (pts[j][1] / 100) * size);
        acc += seg;
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  function redrawCanvas() {
    var canvas = $("hanziCanvas");
    if (!canvas) return;
    var chars = getChars();
    var item = chars[curIdx];
    if (!item) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cssSize = canvas.clientWidth || 280;
    if (canvas.width !== Math.round(cssSize * dpr)) {
      canvas.width = Math.round(cssSize * dpr);
      canvas.height = Math.round(cssSize * dpr);
    }
    var ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(dpr, dpr);
    drawGrid(ctx, cssSize);

    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    var ghostColor = isDark ? "rgba(148, 163, 184, 0.24)" : "rgba(148, 163, 184, 0.34)";
    var inkColor = isDark ? "#F8FAFC" : "#0F172A";
    var guideColor = isDark ? "rgba(20, 184, 166, 0.45)" : "rgba(15, 118, 110, 0.32)";

    // 1. Faint watermark outline for uncompleted strokes (hidden in Blind Quiz mode)
    if (!quizBlindMode) {
      for (var i = completedStrokes; i < item.strokes.length; i++) {
        drawStrokePolyline(ctx, item.strokes[i].pts, cssSize, i === completedStrokes ? guideColor : ghostColor, cssSize * 0.068, 1);
      }
    }

    // 2. Completed calligraphy ink strokes
    for (var c = 0; c < completedStrokes; c++) {
      drawStrokePolyline(ctx, item.strokes[c].pts, cssSize, inkColor, cssSize * 0.074, 1);
    }

    // 3. Animated directional guide dot for current active stroke (when guided & not drawing)
    if (!quizBlindMode && !isDemoPlaying && completedStrokes < item.strokes.length) {
      var curStroke = item.strokes[completedStrokes];
      var s0 = curStroke.pts[0];
      // Start anchor ring
      ctx.save();
      ctx.fillStyle = "#10B981";
      ctx.beginPath();
      ctx.arc((s0[0] / 100) * cssSize, (s0[1] / 100) * cssSize, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Animated tracer dot moving along the exact stroke order path
      var gp = samplePointAt(curStroke.pts, guidePhase);
      ctx.fillStyle = "rgba(15, 118, 110, 0.88)";
      ctx.beginPath();
      ctx.arc((gp[0] / 100) * cssSize, (gp[1] / 100) * cssSize, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4. Live user brush stroke
    if (userPts.length >= 2) {
      drawStrokePolyline(ctx, userPts, cssSize, "#0D9488", cssSize * 0.064, 1);
    }

    ctx.restore();
  }

  function startGuideLoop() {
    stopAnimations();
    function step() {
      if (isDemoPlaying) return;
      guidePhase += 0.015;
      if (guidePhase > 1.15) guidePhase = 0;
      redrawCanvas();
      guideAnimId = requestAnimationFrame(step);
    }
    guideAnimId = requestAnimationFrame(step);
  }

  function playStrokeOrderDemo() {
    var chars = getChars();
    var item = chars[curIdx];
    if (!item) return;
    stopAnimations();
    isDemoPlaying = true;
    var canvas = $("hanziCanvas");
    if (!canvas) return;
    var strokeIdx = 0;
    var ratio = 0;

    function tick() {
      if (!isDemoPlaying) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var cssSize = canvas.clientWidth || 280;
      var ctx = canvas.getContext("2d");
      ctx.save();
      ctx.scale(dpr, dpr);
      drawGrid(ctx, cssSize);

      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      for (var g = 0; g < item.strokes.length; g++) {
        drawStrokePolyline(ctx, item.strokes[g].pts, cssSize, isDark ? "rgba(148,163,184,0.2)" : "rgba(148,163,184,0.28)", cssSize * 0.068, 1);
      }
      for (var done = 0; done < strokeIdx; done++) {
        drawStrokePolyline(ctx, item.strokes[done].pts, cssSize, isDark ? "#F8FAFC" : "#0F172A", cssSize * 0.074, 1);
      }
      if (strokeIdx < item.strokes.length) {
        drawStrokePolyline(ctx, item.strokes[strokeIdx].pts, cssSize, "#0D9488", cssSize * 0.074, ratio);
      }
      ctx.restore();

      ratio += 0.032;
      if (ratio >= 1.15) {
        ratio = 0;
        strokeIdx += 1;
        if (strokeIdx >= item.strokes.length) {
          isDemoPlaying = false;
          startGuideLoop();
          return;
        }
      }
      demoAnimId = requestAnimationFrame(tick);
    }
    demoAnimId = requestAnimationFrame(tick);
  }

  function bindCanvasEvents(canvas) {
    if (!canvas) return;

    function getNormPt(ev) {
      var rect = canvas.getBoundingClientRect();
      var x = ((ev.clientX - rect.left) / rect.width) * 100;
      var y = ((ev.clientY - rect.top) / rect.height) * 100;
      return [Math.max(0, Math.min(100, x)), Math.max(0, Math.min(100, y))];
    }

    canvas.addEventListener("pointerdown", function (ev) {
      var chars = getChars();
      var item = chars[curIdx];
      if (!item || completedStrokes >= item.strokes.length) return;
      if (isDemoPlaying) {
        isDemoPlaying = false;
        startGuideLoop();
      }
      ev.preventDefault();
      isDrawing = true;
      userPts = [getNormPt(ev)];
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
      }
      redrawCanvas();
    });

    canvas.addEventListener("pointermove", function (ev) {
      if (!isDrawing) return;
      ev.preventDefault();
      var pt = getNormPt(ev);
      var prev = userPts[userPts.length - 1];
      if (!prev || dist(prev, pt) >= 1.5) {
        userPts.push(pt);
        redrawCanvas();
      }
    });

    function finishStroke() {
      if (!isDrawing) return;
      isDrawing = false;
      var chars = getChars();
      var item = chars[curIdx];
      if (!item || completedStrokes >= item.strokes.length) {
        userPts = [];
        return;
      }
      var targetStroke = item.strokes[completedStrokes];
      var res = validateStroke(userPts, targetStroke.pts);
      userPts = [];

      if (res.ok) {
        completedStrokes += 1;
        if (completedStrokes >= item.strokes.length) {
          feedbackType = "success";
          feedbackMsg = "เยี่ยมมาก! เขียนตัว \"" + item.char + "\" ครบทั้ง " + item.strokes.length + " ขีดถูกต้องเป๊ะ!";
          var mastery = loadMastery();
          var already = Boolean(mastery[item.char]);
          mastery[item.char] = true;
          saveMastery(mastery);
          if (window.LINGO_AUDIO && window.LINGO_AUDIO.playCorrect) window.LINGO_AUDIO.playCorrect();
          speakChar(item.char);
          if (!already && hooks && typeof hooks.awardXp === "function") {
            hooks.awardXp(15, "คัดอักษรจีน: " + item.char + " (" + item.meaningTh + ")");
          }
          renderLab();
          return;
        }
        feedbackType = "ok";
        feedbackMsg = "ขีดที่ " + completedStrokes + " ถูกต้อง! ต่อไป: " + item.strokes[completedStrokes].name;
      } else {
        feedbackType = "error";
        feedbackMsg = res.reason;
        if (window.LINGO_AUDIO && window.LINGO_AUDIO.playWrong) window.LINGO_AUDIO.playWrong();
      }
      updateStatusStrip();
      redrawCanvas();
    }

    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);
  }

  function updateStatusStrip() {
    var chars = getChars();
    var item = chars[curIdx];
    if (!item) return;
    var stepEl = $("hanziStrokeStep");
    if (stepEl) {
      stepEl.textContent = completedStrokes < item.strokes.length
        ? ("ขีดที่ " + (completedStrokes + 1) + "/" + item.strokes.length + ": " + item.strokes[completedStrokes].name)
        : ("เขียนครบทุกขีดแล้ว (" + item.strokes.length + "/" + item.strokes.length + ")");
    }
    var fbEl = $("hanziFeedback");
    if (fbEl) {
      fbEl.className = "hanzi-fb is-" + feedbackType;
      fbEl.textContent = feedbackMsg;
    }
  }

  function selectChar(index) {
    stopAnimations();
    var chars = getChars();
    curIdx = Math.max(0, Math.min(chars.length - 1, index));
    completedStrokes = 0;
    userPts = [];
    var item = chars[curIdx];
    feedbackType = "info";
    feedbackMsg = item ? ("เริ่มลากขีดที่ 1 จากจุดสีเขียว: " + item.strokes[0].name) : "";
    renderLab();
  }

  function getFilteredChars() {
    var all = getChars();
    if (activeGroup === "all") return all;
    return all.filter(function (c) { return c.group === activeGroup; });
  }

  function renderLab() {
    stopAnimations();
    var root = $("hanziLabRoot");
    if (!root) return;
    var allChars = getChars();
    var visibleChars = getFilteredChars();
    if (!allChars.length) return;
    var item = allChars[curIdx] || allChars[0];
    var mastery = loadMastery();
    var masteredCount = allChars.filter(function (c) { return mastery[c.char]; }).length;
    var isDone = completedStrokes >= item.strokes.length;

    root.innerHTML =
      '<div class="studio-wrap">' +
        '<div class="studio-topbar">' +
          '<button class="btn btn-outline btn-xs studio-back-btn" id="btnHzBackHome" type="button">' +
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
            '<span>หน้าหลัก</span>' +
          "</button>" +
          '<strong class="studio-topbar-title">คัดอักษรจีน (' + allChars.length + ' ตัว)</strong>' +
          '<span class="studio-counter">ผ่าน ' + masteredCount + "/" + allChars.length + "</span>" +
        "</div>" +

        '<div class="hanzi-filter-row" role="group" aria-label="หมวดอักษรจีน">' +
          '<button type="button" class="hanzi-filter-btn' + (activeGroup === "all" ? " is-active" : "") + '" data-hz-group="all">ทั้งหมด (' + allChars.length + ")</button>" +
          '<button type="button" class="hanzi-filter-btn' + (activeGroup === "num" ? " is-active" : "") + '" data-hz-group="num">ตัวเลข &amp; ธรรมชาติ</button>' +
          '<button type="button" class="hanzi-filter-btn' + (activeGroup === "daily" ? " is-active" : "") + '" data-hz-group="daily">คน &amp; ชีวิตประจำวัน</button>' +
          '<button type="button" class="hanzi-filter-btn' + (activeGroup === "hsk2" ? " is-active" : "") + '" data-hz-group="hsk2">HSK 2–3</button>' +
        "</div>" +

        '<div class="hanzi-picker-strip" id="hanziPickerStrip">' +
          visibleChars.map(function (c) {
            var realIdx = allChars.indexOf(c);
            return (
              '<button type="button" class="hanzi-pick-chip' + (realIdx === curIdx ? " is-active" : "") + (mastery[c.char] ? " is-mastered" : "") + '" data-hz-idx="' + realIdx + '">' +
                '<span class="hz-ch">' + escapeHtml(c.char) + "</span>" +
                '<small>' + escapeHtml(c.pinyin) + "</small>" +
              "</button>"
            );
          }).join("") +
        "</div>" +

        '<div class="hanzi-workspace">' +
          '<div class="hanzi-char-head">' +
            '<div class="hanzi-char-meta">' +
              '<span class="studio-level-pill">' + escapeHtml(item.level) + " • " + item.strokes.length + " ขีด</span>" +
              '<h2>' + escapeHtml(item.char) + ' <span class="hanzi-pinyin">' + escapeHtml(item.pinyin) + "</span></h2>" +
              '<p class="hanzi-meaning">' + escapeHtml(item.meaningTh) + ' <span class="muted">(' + escapeHtml(item.phoneticTh) + ")</span></p>" +
            "</div>" +
            '<button type="button" class="btn btn-outline btn-xs" id="btnHzSpeak">ฟังเสียง</button>' +
          "</div>" +

          '<div class="hanzi-mode-row">' +
            '<button type="button" class="fable-mode-btn' + (!quizBlindMode ? " is-active" : "") + '" id="btnHzGuided">มีเส้นไกด์</button>' +
            '<button type="button" class="fable-mode-btn' + (quizBlindMode ? " is-active" : "") + '" id="btnHzBlind">ทดสอบจำขีด</button>' +
          "</div>" +

          '<div class="hanzi-stroke-step" id="hanziStrokeStep">' +
            (isDone ? ("เขียนครบทุกขีดแล้ว (" + item.strokes.length + "/" + item.strokes.length + ")") : ("ขีดที่ " + (completedStrokes + 1) + "/" + item.strokes.length + ": " + escapeHtml(item.strokes[completedStrokes].name))) +
          "</div>" +

          '<div class="hanzi-canvas-shell">' +
            '<canvas id="hanziCanvas" class="hanzi-canvas" width="300" height="300" aria-label="กระดานคัดอักษรจีน ' + escapeHtml(item.char) + '"></canvas>' +
          "</div>" +

          '<div class="hanzi-fb is-' + feedbackType + '" id="hanziFeedback">' + escapeHtml(feedbackMsg) + "</div>" +
          '<p class="hanzi-tip muted"><strong>เทคนิคจำขีด:</strong> ' + escapeHtml(item.tip) + "</p>" +

          '<div class="hanzi-actions-row">' +
            '<button type="button" class="btn btn-outline btn-sm" id="btnHzDemo">ดูตัวอย่าง</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btnHzReset">เขียนใหม่</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnHzNext">' + (curIdx + 1 < allChars.length ? "ตัวถัดไป" : "กลับตัวแรก") + "</button>" +
          "</div>" +
        "</div>" +
      "</div>";

    $("btnHzBackHome").addEventListener("click", function () {
      stopAnimations();
      if (hooks && typeof hooks.goHome === "function") hooks.goHome();
    });
    $("btnHzSpeak").addEventListener("click", function () { speakChar(item.char); });
    $("btnHzGuided").addEventListener("click", function () {
      quizBlindMode = false;
      renderLab();
    });
    $("btnHzBlind").addEventListener("click", function () {
      quizBlindMode = true;
      completedStrokes = 0;
      feedbackType = "info";
      feedbackMsg = "โหมดทดสอบ! ลองเขียนตัว \"" + item.char + "\" ให้ถูกตามลำดับขีดโดยไม่มีเส้นไกด์ครับ";
      renderLab();
    });
    $("btnHzDemo").addEventListener("click", playStrokeOrderDemo);
    $("btnHzReset").addEventListener("click", function () { selectChar(curIdx); });
    $("btnHzNext").addEventListener("click", function () { selectChar((curIdx + 1) % allChars.length); });

    root.querySelectorAll("[data-hz-group]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeGroup = btn.getAttribute("data-hz-group") || "all";
        var filtered = getFilteredChars();
        if (filtered.length && filtered.indexOf(allChars[curIdx]) === -1) {
          selectChar(allChars.indexOf(filtered[0]));
        } else {
          renderLab();
        }
      });
    });

    root.querySelectorAll("[data-hz-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectChar(Number(btn.getAttribute("data-hz-idx")));
      });
    });

    bindCanvasEvents($("hanziCanvas"));
    startGuideLoop();
  }

  function init(appHooks) {
    hooks = appHooks || {};
  }

  function openHub() {
    if (hooks && typeof hooks.showView === "function") {
      hooks.showView("hanzilab");
    }
    selectChar(curIdx);
  }

  window.LINGO_HANZI_LAB = {
    init: init,
    openHub: openHub,
    stop: stopAnimations
  };
})();
