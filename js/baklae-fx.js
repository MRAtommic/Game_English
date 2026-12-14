(function () {
  "use strict";

  var canvas = null;
  var ctx = null;
  var stageEl = null;
  var skyEl = null;
  var rafId = null;
  var dpr = 1;
  var vw = 0;
  var vh = 0;
  var rockets = [];
  var particles = [];
  var ribbons = [];
  var hideActorTimer = null;
  var skyTimer = null;
  var fxTimers = [];
  var lastWrongAt = 0;
  var lastCorrectAt = 0;
  var winStreakFx = 0;

  var PALETTES = [
    ["#FDE047", "#F59E0B", "#FB923C", "#FFFFFF"], // Royal Gold Willow
    ["#FB7185", "#F43F5E", "#FDE047", "#FFE4E6"], // Crimson & Gold
    ["#2DD4BF", "#06B6D4", "#A7F3D0", "#FFFFFF"], // Emerald Turquoise
    ["#60A5FA", "#818CF8", "#E0E7FF", "#FDE047"], // Electric Sapphire
    ["#E879F9", "#F472B6", "#FDE68A", "#FFFFFF"]  // Orchid Festival
  ];

  var WIN_QUOTES = {
    th: ["จุดพลุฉลองเลย!", "เป๊ะมาก! สุดยอด!", "เอาไปเลยพลุชุดใหญ่!", "แม่นมากครับ!"],
    isan: ["คักอีหลี จุดบั้งไฟโลด!", "แม่นคักเด้อพี่น้อง!", "สุดยอดเลยเด้อ!", "เก่งหลาย จุดพลุฉลอง!"],
    north: ["ม่วนแต๊ๆ จุดพลุเลยเน้อ!", "เก่งขนาดเจ้า!", "เป๊ะแต๊ๆ เลยเน้อ!", "สุดยอดแต๊ๆ!"],
    south: ["หรอยแรง จุดพลุเลยเหอ!", "เก่งจังหู!", "แม่นแรงนะเหอ!", "จุดพลุฉลองเลยต๊ะ!"]
  };

  var GRAND_QUOTES = {
    th: ["ฉลองใหญ่! ผ่านด่านแล้ว!", "สุดยอดไปเลยครับ!"],
    isan: ["คักอีหลี! ผ่านด่านแล้วเด้อ!", "จุดบั้งไฟฉลองใหญ่โลด!"],
    north: ["เก่งแต๊ๆ! ผ่านด่านแล้วเน้อ!", "ฉลองใหญ่เลยเจ้า!"],
    south: ["หรอยแรง! ผ่านด่านแล้วเหอ!", "ฉลองใหญ่เลยต๊ะ!"]
  };

  var SAD_QUOTES = {
    th: ["เฮ้อ... ขอเดินไปทำใจแป๊บ", "โอ๊ย... ขอไปตั้งหลักก่อนนะ", "เกือบแล้ว... ขอพักใจแป๊บ"],
    isan: ["เฮ้อ... ข่อยย่างไปทำใจก่อนเด้อ", "บ่เป็นหยัง... ขอไปตั้งหลักแป๊บ", "อุ๊ยพลาด... เดี๋ยวมานำใหม่เด้อ"],
    north: ["เฮ้อ... ขอเดินไปพักใจ๋กำเน้อ", "บ่เป็นหยัง... ขอไปตั้งหลักก่อนเน้อ", "พลาดไปหน้อย... เดี๋ยวมาสู้ใหม่เน้อ"],
    south: ["เฮ้อ... ขอเดินไปตั้งสติแป๊บเหอ", "พลาดนิดเดียว... ขอไปพักใจแป๊บ", "ไม่พรือ... เดี๋ยวกลับมาลุยใหม่เหอ"]
  };

  function prefersReducedMotion() {
    return typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getContext() {
    if (typeof window.BAKLAE_GET_FX_CONTEXT === "function") {
      try { return window.BAKLAE_GET_FX_CONTEXT() || {}; } catch (e) {}
    }
    return { lang: "th", outfit: null, charName: "บักแหล่" };
  }

  function pickQuote(map, lang) {
    var list = map[lang] || map.th;
    return list[Math.floor(Math.random() * list.length)];
  }

  function getFullBodyMarkup(mood, outfit) {
    var asst = window.LINGO_DATA && window.LINGO_DATA.assistant;
    if (asst && typeof asst.getFullBodySvg === "function") {
      return asst.getFullBodySvg(mood, outfit || undefined);
    }
    return "";
  }

  function injectFireworkProp(svgMarkup) {
    if (!svgMarkup || svgMarkup.indexOf("</svg>") === -1) return svgMarkup;
    var prop =
      '<g class="bfx-wand-prop">' +
        '<line x1="88" y1="104" x2="115" y2="48" stroke="#78350F" stroke-width="4.2" stroke-linecap="round"/>' +
        '<g transform="translate(111, 46) rotate(24)">' +
          '<rect x="-6.5" y="-14" width="13" height="23" rx="3.2" fill="#DC2626" stroke="#FDE047" stroke-width="1.6"/>' +
          '<polygon points="0,-24 -8,-13 8,-13" fill="#F59E0B"/>' +
          '<line x1="-6.5" y1="-5" x2="6.5" y2="-5" stroke="#FDE047" stroke-width="2.2"/>' +
          '<line x1="-6.5" y1="2" x2="6.5" y2="2" stroke="#FDE047" stroke-width="1.6"/>' +
          '<circle class="bfx-spark-tip" cx="0" cy="-25" r="6" fill="#FEF08A"/>' +
        '</g>' +
      '</g>';
    return svgMarkup.replace("</svg>", prop + "</svg>");
  }

  function ensureLayer() {
    if (typeof document === "undefined" || !document.body) return false;
    if (!skyEl) {
      skyEl = document.createElement("div");
      skyEl.id = "baklaeFxSky";
      skyEl.className = "baklae-fx-sky";
      skyEl.setAttribute("aria-hidden", "true");
      document.body.appendChild(skyEl);
    }
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "baklaeFxCanvas";
      canvas.className = "baklae-fx-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
      ctx = canvas.getContext("2d");
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);
    }
    if (!stageEl) {
      stageEl = document.createElement("div");
      stageEl.id = "baklaeFxStage";
      stageEl.className = "baklae-fx-stage";
      stageEl.setAttribute("aria-hidden", "true");
      document.body.appendChild(stageEl);
    }
    return Boolean(ctx && stageEl && skyEl);
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    vw = window.innerWidth || 1024;
    vh = window.innerHeight || 768;
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    canvas.style.width = vw + "px";
    canvas.style.height = vh + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function setSkyMood(mode, durationMs) {
    if (!skyEl) return;
    if (skyTimer) { clearTimeout(skyTimer); skyTimer = null; }
    skyEl.className = "baklae-fx-sky " + (mode ? "is-" + mode : "");
    if (mode && durationMs) {
      skyTimer = setTimeout(function () {
        if (skyEl) skyEl.className = "baklae-fx-sky";
      }, durationMs);
    }
  }

  // =========================================================================
  // 4 PREMIUM FIREWORK PATTERNS (Chrysanthemum, Willow, Starburst, Crackle)
  // =========================================================================
  function spawnFireworkExplosion(x, y, palette, style, scale) {
    var sc = scale || 1;
    var reduced = prefersReducedMotion();

    // Expanding shockwave ring + luminous core flash
    particles.push({
      kind: "halo",
      x: x,
      y: y,
      radius: 10,
      maxRadius: 96 * sc,
      color: palette[0],
      alpha: 0.72
    });
    particles.push({
      kind: "ring",
      x: x,
      y: y,
      radius: 6,
      maxRadius: 72 * sc,
      color: "#FFFFFF",
      alpha: 0.65
    });

    if (style === "star") {
      // Parametric 5-point glowing star burst!
      var pts = reduced ? 20 : 50;
      for (var s = 0; s < pts; s++) {
        var ang = (Math.PI * 2 * s) / pts;
        var starR = 0.55 + 0.45 * Math.abs(Math.cos(ang * 2.5));
        var spd = (4.8 * starR + Math.random() * 0.6) * sc;
        particles.push({
          kind: "spark",
          x: x,
          y: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          drag: 0.962,
          gravity: 0.055,
          color: palette[s % palette.length],
          size: 2.5 + Math.random() * 1.4,
          alpha: 1,
          decay: 0.013 + Math.random() * 0.008,
          twinkle: true,
          trailMax: 7,
          trail: []
        });
      }
    } else if (style === "willow") {
      // Long golden weeping willow trails drifting down slowly
      var wn = reduced ? 18 : 54;
      for (var w = 0; w < wn; w++) {
        var wa = (Math.PI * 2 * w) / wn + (Math.random() - 0.5) * 0.25;
        var wspd = (2.0 + Math.random() * 5.2) * sc;
        particles.push({
          kind: "spark",
          x: x,
          y: y,
          vx: Math.cos(wa) * wspd,
          vy: Math.sin(wa) * wspd - 0.4,
          drag: 0.972,
          gravity: 0.095,
          color: w % 3 === 0 ? "#FFFFFF" : (w % 2 === 0 ? "#FDE047" : "#F59E0B"),
          size: 2.2 + Math.random() * 1.5,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.007,
          twinkle: true,
          trailMax: 11,
          trail: []
        });
      }
    } else {
      // Double-layer Chrysanthemum + secondary crackle micro-bursts!
      var cn = reduced ? 20 : 58;
      var doCrackle = style === "crackle" && !reduced;
      for (var i = 0; i < cn; i++) {
        var a = (Math.PI * 2 * i) / cn + (Math.random() - 0.5) * 0.18;
        var sp = (2.8 + Math.random() * 4.8) * sc;
        particles.push({
          kind: "spark",
          x: x,
          y: y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          drag: 0.96,
          gravity: 0.068,
          color: palette[i % palette.length],
          size: 2.4 + Math.random() * 1.8,
          alpha: 1,
          decay: 0.013 + Math.random() * 0.009,
          twinkle: Math.random() < 0.5,
          crackle: doCrackle && i % 6 === 0,
          trailMax: 8,
          trail: []
        });
      }
      // Bright contrasting inner ring
      var innerN = reduced ? 8 : 22;
      for (var j = 0; j < innerN; j++) {
        var a2 = (Math.PI * 2 * j) / innerN;
        var sp2 = (1.9 + Math.random() * 1.4) * sc;
        particles.push({
          kind: "spark",
          x: x,
          y: y,
          vx: Math.cos(a2) * sp2,
          vy: Math.sin(a2) * sp2,
          drag: 0.955,
          gravity: 0.05,
          color: "#FFFFFF",
          size: 2.0,
          alpha: 1,
          decay: 0.018 + Math.random() * 0.008,
          twinkle: true,
          trailMax: 5,
          trail: []
        });
      }
    }

    // Add a few fluttering festival confetti ribbons near the burst
    if (!reduced) {
      var ribCount = Math.round(9 * sc);
      for (var r = 0; r < ribCount; r++) {
        ribbons.push({
          x: x + (Math.random() - 0.5) * 50,
          y: y + (Math.random() - 0.5) * 30,
          vx: (Math.random() - 0.5) * 3.4,
          vy: -1.2 - Math.random() * 2.2,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.24,
          w: 7 + Math.random() * 5,
          h: 3.5 + Math.random() * 2.5,
          color: palette[r % palette.length],
          alpha: 1,
          decay: 0.009 + Math.random() * 0.006
        });
      }
    }

    // Trigger firework boom sound if audio module provides it
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.playFireworkBurst === "function") {
      window.LINGO_AUDIO.playFireworkBurst();
    }
  }

  function spawnHandSparkler(x, y, count) {
    var n = count || 8;
    for (var i = 0; i < n; i++) {
      var angle = -Math.PI * 0.92 + Math.random() * Math.PI * 0.84;
      var spd = 1.4 + Math.random() * 3.0;
      particles.push({
        kind: "spark",
        x: x,
        y: y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        drag: 0.94,
        gravity: 0.12,
        color: i % 3 === 0 ? "#FFFFFF" : (i % 2 === 0 ? "#FDE047" : "#FB923C"),
        size: 1.8 + Math.random() * 1.4,
        alpha: 1,
        decay: 0.042 + Math.random() * 0.025,
        twinkle: true,
        trailMax: 4,
        trail: []
      });
    }
    startLoop();
  }

  function spawnRainAndDust(x, y, isDust) {
    if (isDust) {
      for (var i = 0; i < 4; i++) {
        particles.push({
          kind: "dust",
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 6,
          vx: 0.8 + Math.random() * 1.4,
          vy: -0.5 - Math.random() * 0.9,
          radius: 4 + Math.random() * 5,
          alpha: 0.42
        });
      }
    } else {
      // Gentle raindrop streaks falling from Baklae's sad cloud
      for (var r = 0; r < 3; r++) {
        particles.push({
          kind: "rain",
          x: x + (Math.random() - 0.5) * 34,
          y: y,
          vx: -0.6,
          vy: 3.4 + Math.random() * 1.8,
          len: 7 + Math.random() * 5,
          alpha: 0.65
        });
      }
    }
    startLoop();
  }

  function launchRocket(startX, startY, targetX, targetY, palette, style, scale) {
    var dx = targetX - startX;
    var dy = targetY - startY;
    var frames = 20 + Math.floor(Math.random() * 7);
    rockets.push({
      x: startX,
      y: startY,
      vx: dx / frames,
      vy: dy / frames - 0.65,
      gravity: 0.055,
      framesLeft: frames,
      palette: palette,
      style: style || "chrysanthemum",
      scale: scale || 1,
      trail: []
    });
    startLoop();
  }

  function startLoop() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(tick);
  }

  function tick() {
    if (!ctx) {
      rafId = null;
      return;
    }
    ctx.clearRect(0, 0, vw, vh);

    // 1. Ascending rockets with golden comet tail
    for (var r = rockets.length - 1; r >= 0; r--) {
      var rk = rockets[r];
      rk.trail.push({ x: rk.x, y: rk.y });
      if (rk.trail.length > 9) rk.trail.shift();
      rk.x += rk.vx;
      rk.y += rk.vy;
      rk.vy += rk.gravity;
      rk.framesLeft -= 1;

      for (var t = 0; t < rk.trail.length; t++) {
        var pt = rk.trail[t];
        var ratio = (t + 1) / rk.trail.length;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.5 + ratio * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(253, 224, 71, " + (ratio * 0.88) + ")";
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(rk.x, rk.y, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();

      if (rk.framesLeft <= 0) {
        spawnFireworkExplosion(rk.x, rk.y, rk.palette, rk.style, rk.scale);
        rockets.splice(r, 1);
      }
    }

    // 2. Sparks, halos, shockwave rings, rain & dust
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];

      if (p.kind === "halo") {
        p.radius += (p.maxRadius - p.radius) * 0.22;
        p.alpha -= 0.042;
        if (p.alpha <= 0.01) { particles.splice(i, 1); continue; }
        var grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.radius);
        grad.addColorStop(0, "#FFFFFF");
        grad.addColorStop(0.35, p.color);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        continue;
      }

      if (p.kind === "ring") {
        p.radius += (p.maxRadius - p.radius) * 0.18;
        p.alpha -= 0.05;
        if (p.alpha <= 0.01) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        continue;
      }

      if (p.kind === "dust") {
        p.x += p.vx;
        p.y += p.vy;
        p.radius += 0.35;
        p.alpha -= 0.018;
        if (p.alpha <= 0.01) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = "#94A3B8";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        continue;
      }

      if (p.kind === "rain") {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.028;
        if (p.alpha <= 0.02) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = "#60A5FA";
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx * 1.4, p.y + p.len);
        ctx.stroke();
        ctx.restore();
        continue;
      }

      // Luminous firework spark
      p.trail.push({ x: p.x, y: p.y });
      var maxT = p.trailMax || 7;
      if (p.trail.length > maxT) p.trail.shift();
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      // Secondary micro-crackle pop right before fading!
      if (p.crackle && p.alpha < 0.32) {
        p.crackle = false;
        for (var c = 0; c < 6; c++) {
          var ca = (Math.PI * 2 * c) / 6 + Math.random() * 0.4;
          particles.push({
            kind: "spark",
            x: p.x,
            y: p.y,
            vx: Math.cos(ca) * 1.7,
            vy: Math.sin(ca) * 1.7,
            drag: 0.92,
            gravity: 0.06,
            color: "#FFFFFF",
            size: 1.5,
            alpha: 0.95,
            decay: 0.055,
            twinkle: true,
            trailMax: 3,
            trail: []
          });
        }
      }

      if (p.alpha <= 0.02) {
        particles.splice(i, 1);
        continue;
      }

      var drawAlpha = p.twinkle ? p.alpha * (0.68 + Math.random() * 0.32) : p.alpha;
      if (p.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1.2, p.size * 0.82);
        ctx.lineCap = "round";
        ctx.globalAlpha = drawAlpha * 0.65;
        ctx.beginPath();
        ctx.moveTo(p.trail[0].x, p.trail[0].y);
        for (var k = 1; k < p.trail.length; k++) {
          ctx.lineTo(p.trail[k].x, p.trail[k].y);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Colored outer glow + bright white-hot core
      ctx.save();
      ctx.globalAlpha = drawAlpha * 0.45;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = drawAlpha;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, p.size * 0.68), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 3. Fluttering festival confetti ribbons
    for (var rb = ribbons.length - 1; rb >= 0; rb--) {
      var cf = ribbons[rb];
      cf.x += cf.vx + Math.sin(cf.rot) * 0.5;
      cf.y += cf.vy;
      cf.vy = Math.min(2.8, cf.vy + 0.055);
      cf.vx *= 0.985;
      cf.rot += cf.vrot;
      cf.alpha -= cf.decay;
      if (cf.alpha <= 0.02) { ribbons.splice(rb, 1); continue; }
      ctx.save();
      ctx.translate(cf.x, cf.y);
      ctx.rotate(cf.rot);
      ctx.globalAlpha = cf.alpha;
      ctx.fillStyle = cf.color;
      ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h);
      ctx.restore();
    }

    if (rockets.length > 0 || particles.length > 0 || ribbons.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, vw, vh);
      rafId = null;
    }
  }

  function clearFxTimers() {
    if (hideActorTimer) { clearTimeout(hideActorTimer); hideActorTimer = null; }
    fxTimers.forEach(function (t) { clearTimeout(t); });
    fxTimers = [];
  }

  // =========================================================================
  // CELEBRATE: CINEMATIC TWILIGHT SKY + MULTI-STYLE FIREWORKS + FULL-BODY BAKLAE
  // =========================================================================
  function celebrate(opts) {
    if (!ensureLayer()) return;
    var now = Date.now();
    var isGrand = Boolean(opts && opts.grand);
    if (!isGrand && now - lastCorrectAt < 260) return;
    lastCorrectAt = now;
    winStreakFx += 1;
    clearFxTimers();

    var info = getContext();
    var quote = pickQuote(isGrand ? GRAND_QUOTES : WIN_QUOTES, info.lang || "th");
    var fullBodySvg = injectFireworkProp(getFullBodyMarkup("cheer", info.outfit));

    // Soft twilight glow at upper sky so fireworks pop vividly even on light background!
    setSkyMood(isGrand ? "grand" : "win", isGrand ? 2700 : 1850);

    stageEl.innerHTML =
      '<div class="bfx-celebrate-actor' + (isGrand ? ' is-grand' : '') + '">' +
        '<div class="bfx-speech-bubble is-win">' + escapeHtml(quote) + '</div>' +
        '<div class="bfx-char-rig is-firework">' +
          '<div class="bfx-fullbody-wrap">' + fullBodySvg + '</div>' +
        '</div>' +
      '</div>';

    var isMob = vw <= 768;
    var originX = Math.max(70, vw - (isMob ? 36 : 48));
    var originY = Math.max(120, vh - (isMob ? 195 : 148));

    // Continuous shimmering hand sparkler fountain while Baklae launches!
    [0, 140, 290, 460].forEach(function (ms) {
      fxTimers.push(setTimeout(function () { spawnHandSparkler(originX, originY, 8); }, ms));
    });

    var styles = ["crackle", "willow", "star", "chrysanthemum"];
    var volleys = isGrand
      ? [
          { delay: 40, tx: vw * 0.24, ty: vh * 0.22, st: "willow", sc: 1.2 },
          { delay: 180, tx: vw * 0.74, ty: vh * 0.19, st: "crackle", sc: 1.25 },
          { delay: 340, tx: vw * 0.50, ty: vh * 0.16, st: "star", sc: 1.32 },
          { delay: 540, tx: vw * 0.34, ty: vh * 0.29, st: "crackle", sc: 1.1 },
          { delay: 720, tx: vw * 0.66, ty: vh * 0.26, st: "willow", sc: 1.18 },
          { delay: 920, tx: vw * 0.48, ty: vh * 0.23, st: "crackle", sc: 1.28 }
        ]
      : [
          { delay: 40, tx: vw * (0.52 + Math.random() * 0.24), ty: vh * (0.18 + Math.random() * 0.12), st: styles[winStreakFx % styles.length], sc: 1.08 },
          { delay: 200, tx: vw * (0.24 + Math.random() * 0.24), ty: vh * (0.20 + Math.random() * 0.13), st: styles[(winStreakFx + 1) % styles.length], sc: 1.02 },
          { delay: 390, tx: vw * (0.38 + Math.random() * 0.24), ty: vh * (0.14 + Math.random() * 0.10), st: "willow", sc: 0.96 }
        ];

    volleys.forEach(function (v, idx) {
      fxTimers.push(setTimeout(function () {
        var pal = PALETTES[(idx + winStreakFx) % PALETTES.length];
        launchRocket(originX, originY, v.tx, v.ty, pal, v.st, v.sc);
      }, v.delay));
    });

    hideActorTimer = setTimeout(function () {
      var actor = stageEl && stageEl.querySelector(".bfx-celebrate-actor");
      if (actor) actor.classList.add("is-leaving");
      hideActorTimer = setTimeout(function () {
        if (stageEl && stageEl.querySelector(".bfx-celebrate-actor.is-leaving")) {
          stageEl.innerHTML = "";
        }
      }, 380);
    }, isGrand ? 2750 : 1850);
  }

  // =========================================================================
  // WALK-OFF: NATURAL DISAPPOINTED SIGH + RAINY TRUDGE OFF-SCREEN (ตอบผิด!)
  // =========================================================================
  function walkOff() {
    if (!ensureLayer()) return;
    var now = Date.now();
    if (now - lastWrongAt < 380) return;
    lastWrongAt = now;
    winStreakFx = 0;
    clearFxTimers();

    var info = getContext();
    var quote = pickQuote(SAD_QUOTES, info.lang || "th");
    var fullBodySvg = getFullBodyMarkup("oops", info.outfit);

    setSkyMood("sad", 2200);

    stageEl.innerHTML =
      '<div class="bfx-walkoff-actor">' +
        '<div class="bfx-sigh-cloud" aria-hidden="true">' +
          '<svg viewBox="0 0 54 34" width="46" height="30">' +
            '<path d="M14 23 C8 23 4 19 4 14.5 C4 10 8 7 13 7 C15 3 20 1 26 1 C33 1 39 5 40 11 C45 11 49 14.5 49 18.5 C49 22 45 23 41 23 Z" fill="#94A3B8"/>' +
            '<path d="M18 26 L16 32 M27 26 L25 32 M36 26 L34 32" stroke="#60A5FA" stroke-width="2.2" stroke-linecap="round"/>' +
          '</svg>' +
        '</div>' +
        '<div class="bfx-speech-bubble is-sad">' + escapeHtml(quote) + '</div>' +
        '<div class="bfx-char-rig is-walking">' +
          '<div class="bfx-fullbody-wrap is-sad-walk">' + fullBodySvg + '</div>' +
        '</div>' +
      '</div>';

    // Spawn live Canvas rain & footstep dust synced with Baklae's real position as he trudges left!
    var isMob = vw <= 768;
    var baseY = vh - (isMob ? 86 : 26);
    var cloudY = baseY - (isMob ? 158 : 186);
    if (!prefersReducedMotion()) {
      for (var step = 0; step < 9; step++) {
        (function (stIdx) {
          fxTimers.push(setTimeout(function () {
            var actor = stageEl && stageEl.querySelector(".bfx-walkoff-actor");
            if (!actor) return;
            var rect = actor.getBoundingClientRect();
            var cx = rect.left + rect.width * 0.5;
            if (cx > -20) {
              spawnRainAndDust(cx, cloudY, false);
              if (stIdx >= 2) spawnRainAndDust(cx + 14, baseY, true);
            }
          }, 180 + stIdx * 210));
        })(step);
      }
    }

    hideActorTimer = setTimeout(function () {
      if (stageEl && stageEl.querySelector(".bfx-walkoff-actor")) {
        stageEl.innerHTML = "";
      }
    }, 2480);
  }

  function clear() {
    clearFxTimers();
    setSkyMood("", 0);
    rockets = [];
    particles = [];
    ribbons = [];
    if (ctx) ctx.clearRect(0, 0, vw, vh);
    if (stageEl) stageEl.innerHTML = "";
  }

  window.BAKLAE_FX = {
    celebrate: celebrate,
    walkOff: walkOff,
    clear: clear
  };
})();
