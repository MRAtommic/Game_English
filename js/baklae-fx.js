(function () {
  "use strict";

  var canvas = null;
  var ctx = null;
  var stageEl = null;
  var rafId = null;
  var dpr = 1;
  var vw = 0;
  var vh = 0;
  var rockets = [];
  var particles = [];
  var hideActorTimer = null;
  var burstTimers = [];
  var lastWrongAt = 0;
  var lastCorrectAt = 0;

  var PALETTES = [
    ["#FBBF24", "#F59E0B", "#FEF08A", "#FFFFFF"],
    ["#FB7185", "#F43F5E", "#FDE047", "#FFE4E6"],
    ["#2DD4BF", "#0D9488", "#99F6E4", "#FFFFFF"],
    ["#38BDF8", "#6366F1", "#BAE6FD", "#FEF08A"],
    ["#C084FC", "#F472B6", "#FDE68A", "#FFFFFF"]
  ];

  var WIN_QUOTES = {
    th: ["จุดพลุฉลองเลย!", "เป๊ะมาก! สุดยอด!", "เก่งมากครับ!", "ถูกต้องเต็มร้อย!"],
    isan: ["คักอีหลี จุดบั้งไฟโลด!", "แม่นคักเด้อพี่น้อง!", "สุดยอดเลยเด้อ!", "เก่งหลาย จุดพลุฉลอง!"],
    north: ["ม่วนแต๊ๆ จุดพลุเลยเน้อ!", "เก่งขนาดเจ้า!", "เป๊ะแต๊ๆ เลยเน้อ!", "สุดยอดแต๊ๆ!"],
    south: ["หรอยแรง จุดพลุเลยเหอ!", "เก่งจังหู!", "แม่นแรงนะเหอ!", "สุดยอดเลยต๊ะ!"]
  };

  var GRAND_QUOTES = {
    th: ["ฉลองใหญ่! ผ่านด่านแล้ว!", "สุดยอดไปเลยครับ!"],
    isan: ["คักอีหลี! ผ่านด่านแล้วเด้อ!", "จุดบั้งไฟฉลองใหญ่โลด!"],
    north: ["เก่งแต๊ๆ! ผ่านด่านแล้วเน้อ!", "ฉลองใหญ่เลยเจ้า!"],
    south: ["หรอยแรง! ผ่านด่านแล้วเหอ!", "ฉลองใหญ่เลยต๊ะ!"]
  };

  var SAD_QUOTES = {
    th: ["โอ๊ย... ขอเดินไปทำใจแป๊บ", "อ้าว... ขอไปตั้งหลักก่อนนะ", "เกือบแล้ว... ขอพักใจแป๊บ"],
    isan: ["โอ๊ย... ข่อยย่างไปทำใจก่อนเด้อ", "บ่เป็นหยัง... ขอไปตั้งหลักแป๊บ", "อุ๊ยพลาด... เดี๋ยวมานำใหม่เด้อ"],
    north: ["อุ๊ย... ขอเดินไปพักใจ๋กำเน้อ", "บ่เป็นหยัง... ขอไปตั้งหลักก่อนเน้อ", "พลาดไปหน้อย... เดี๋ยวมาสู้ใหม่เน้อ"],
    south: ["เห้อ... ขอเดินไปตั้งสติแป๊บเหอ", "พลาดนิดเดียว... ขอไปพักใจแป๊บ", "ไม่พรือ... เดี๋ยวกลับมาลุยใหม่เหอ"]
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
      try {
        return window.BAKLAE_GET_FX_CONTEXT() || {};
      } catch (e) {}
    }
    return { lang: "th", outfit: null, charName: "บักแหล่" };
  }

  function pickQuote(map, lang) {
    var list = map[lang] || map.th;
    return list[Math.floor(Math.random() * list.length)];
  }

  function getAvatarMarkup(mood, outfit) {
    var asst = window.LINGO_DATA && window.LINGO_DATA.assistant;
    if (asst && typeof asst.getAvatarSvg === "function") {
      return asst.getAvatarSvg(mood, outfit || undefined);
    }
    return "";
  }

  function ensureLayer() {
    if (typeof document === "undefined" || !document.body) return false;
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
    return Boolean(ctx && stageEl);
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

  function spawnSparkBurst(x, y, palette, count, speedScale) {
    var n = prefersReducedMotion() ? Math.min(14, count) : count;
    // Soft luminous flash halo particle
    particles.push({
      kind: "halo",
      x: x,
      y: y,
      radius: 8,
      maxRadius: 64 * (speedScale || 1),
      color: palette[0],
      alpha: 0.55
    });

    // Outer chrysanthemum petals
    for (var i = 0; i < n; i++) {
      var angle = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.22;
      var spd = (2.2 + Math.random() * 4.4) * (speedScale || 1);
      var col = palette[i % palette.length];
      particles.push({
        kind: "spark",
        x: x,
        y: y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        drag: 0.962,
        gravity: 0.068,
        color: col,
        size: 2.1 + Math.random() * 1.9,
        alpha: 1,
        decay: 0.014 + Math.random() * 0.011,
        twinkle: Math.random() < 0.45,
        trail: []
      });
    }

    // Inner bright golden star ring
    var innerN = Math.max(10, Math.round(n * 0.35));
    for (var j = 0; j < innerN; j++) {
      var a2 = (Math.PI * 2 * j) / innerN;
      var s2 = (1.3 + Math.random() * 1.6) * (speedScale || 1);
      particles.push({
        kind: "spark",
        x: x,
        y: y,
        vx: Math.cos(a2) * s2,
        vy: Math.sin(a2) * s2,
        drag: 0.955,
        gravity: 0.05,
        color: "#FEF08A",
        size: 1.8 + Math.random() * 1.1,
        alpha: 1,
        decay: 0.02 + Math.random() * 0.01,
        twinkle: true,
        trail: []
      });
    }
  }

  function spawnHandSparkler(x, y) {
    for (var i = 0; i < 6; i++) {
      var angle = -Math.PI * 0.85 + Math.random() * Math.PI * 0.7;
      var spd = 1.2 + Math.random() * 2.4;
      particles.push({
        kind: "spark",
        x: x,
        y: y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        drag: 0.94,
        gravity: 0.11,
        color: i % 2 === 0 ? "#FDE047" : "#FB923C",
        size: 1.7 + Math.random() * 1.2,
        alpha: 1,
        decay: 0.04 + Math.random() * 0.025,
        twinkle: true,
        trail: []
      });
    }
  }

  function launchRocket(startX, startY, targetX, targetY, palette, burstCount, scale) {
    var dx = targetX - startX;
    var dy = targetY - startY;
    var frames = 22 + Math.floor(Math.random() * 8);
    rockets.push({
      x: startX,
      y: startY,
      vx: dx / frames,
      vy: dy / frames - 0.55,
      gravity: 0.045,
      framesLeft: frames,
      palette: palette,
      burstCount: burstCount || 44,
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

    // Update & render ascending rockets
    for (var r = rockets.length - 1; r >= 0; r--) {
      var rk = rockets[r];
      rk.trail.push({ x: rk.x, y: rk.y });
      if (rk.trail.length > 7) rk.trail.shift();
      rk.x += rk.vx;
      rk.y += rk.vy;
      rk.vy += rk.gravity;
      rk.framesLeft -= 1;

      // Draw glowing launch trail
      for (var t = 0; t < rk.trail.length; t++) {
        var pt = rk.trail[t];
        var ratio = (t + 1) / rk.trail.length;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.4 + ratio * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(253, 224, 71, " + (ratio * 0.75) + ")";
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(rk.x, rk.y, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();

      if (rk.framesLeft <= 0) {
        spawnSparkBurst(rk.x, rk.y, rk.palette, rk.burstCount, rk.scale);
        rockets.splice(r, 1);
      }
    }

    // Update & render explosion particles
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      if (p.kind === "halo") {
        p.radius += (p.maxRadius - p.radius) * 0.2;
        p.alpha -= 0.045;
        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }
        var grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.radius);
        grad.addColorStop(0, p.color);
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

      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 5) p.trail.shift();
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      if (p.alpha <= 0.02) {
        particles.splice(i, 1);
        continue;
      }

      var drawAlpha = p.twinkle ? p.alpha * (0.65 + Math.random() * 0.35) : p.alpha;
      if (p.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1, p.size * 0.72);
        ctx.lineCap = "round";
        ctx.globalAlpha = drawAlpha * 0.55;
        ctx.beginPath();
        ctx.moveTo(p.trail[0].x, p.trail[0].y);
        for (var k = 1; k < p.trail.length; k++) {
          ctx.lineTo(p.trail[k].x, p.trail[k].y);
        }
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = drawAlpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (rockets.length > 0 || particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, vw, vh);
      rafId = null;
    }
  }

  function clearActorTimers() {
    if (hideActorTimer) {
      clearTimeout(hideActorTimer);
      hideActorTimer = null;
    }
    burstTimers.forEach(function (t) { clearTimeout(t); });
    burstTimers = [];
  }

  // =========================================================================
  // CELEBRATE: BAKLAE LAUNCHING GORGEOUS FIREWORKS (ตอบถูก!)
  // =========================================================================
  function celebrate(opts) {
    if (!ensureLayer()) return;
    var now = Date.now();
    var isGrand = Boolean(opts && opts.grand);
    if (!isGrand && now - lastCorrectAt < 260) return;
    lastCorrectAt = now;
    clearActorTimers();

    var info = getContext();
    var quote = pickQuote(isGrand ? GRAND_QUOTES : WIN_QUOTES, info.lang || "th");
    var avatarSvg = getAvatarMarkup(isGrand ? "fire" : "cheer", info.outfit);

    stageEl.innerHTML =
      '<div class="bfx-celebrate-actor' + (isGrand ? ' is-grand' : '') + '">' +
        '<div class="bfx-speech-bubble is-win">' + escapeHtml(quote) + '</div>' +
        '<div class="bfx-char-rig is-firework">' +
          '<div class="bfx-head-wrap">' + avatarSvg + '</div>' +
          '<svg class="bfx-body-svg" viewBox="0 0 120 82" width="108" height="74" aria-hidden="true">' +
            '<ellipse cx="56" cy="76" rx="30" ry="5" fill="rgba(15,23,42,0.16)"/>' +
            '<path d="M40 16 C40 6 72 6 72 16 L76 46 C76 52 70 54 56 54 C42 54 36 52 36 46 Z" fill="#0F766E"/>' +
            '<path d="M48 16 L64 16 L60 54 L52 54 Z" fill="#F59E0B" opacity="0.9"/>' +
            '<rect x="44" y="52" width="10" height="20" rx="5" fill="#1E293B"/>' +
            '<rect x="58" y="52" width="10" height="20" rx="5" fill="#1E293B"/>' +
            '<path d="M38 22 C26 26 22 36 26 42" fill="none" stroke="#F6CBA8" stroke-width="8" stroke-linecap="round"/>' +
            '<g class="bfx-launcher-arm">' +
              '<path d="M72 22 C84 18 92 12 96 6" fill="none" stroke="#F6CBA8" stroke-width="8" stroke-linecap="round"/>' +
              '<line x1="94" y1="10" x2="112" y2="-10" stroke="#92400E" stroke-width="4.5" stroke-linecap="round"/>' +
              '<rect x="103" y="-12" width="10" height="16" rx="3" transform="rotate(35 108 -4)" fill="#DC2626" stroke="#FDE047" stroke-width="1.5"/>' +
              '<circle class="bfx-spark-tip" cx="113" cy="-12" r="5" fill="#FEF08A"/>' +
            '</g>' +
          '</svg>' +
        '</div>' +
      '</div>';

    var originX = Math.max(80, vw - 76);
    var originY = Math.max(120, vh - 128);

    // Hand sparkler shimmer while lighting
    spawnHandSparkler(originX, originY);
    burstTimers.push(setTimeout(function () { spawnHandSparkler(originX, originY); }, 180));

    // Launch rockets into the upper sky!
    var volleys = isGrand
      ? [
          { delay: 40, tx: vw * 0.25, ty: vh * 0.24, n: 54, sc: 1.15 },
          { delay: 180, tx: vw * 0.72, ty: vh * 0.20, n: 56, sc: 1.2 },
          { delay: 360, tx: vw * 0.50, ty: vh * 0.18, n: 62, sc: 1.28 },
          { delay: 560, tx: vw * 0.34, ty: vh * 0.30, n: 48, sc: 1.05 },
          { delay: 760, tx: vw * 0.66, ty: vh * 0.28, n: 52, sc: 1.12 }
        ]
      : [
          { delay: 50, tx: vw * (0.52 + Math.random() * 0.26), ty: vh * (0.20 + Math.random() * 0.14), n: 44, sc: 1.02 },
          { delay: 240, tx: vw * (0.24 + Math.random() * 0.26), ty: vh * (0.22 + Math.random() * 0.15), n: 40, sc: 0.96 }
        ];

    volleys.forEach(function (v, idx) {
      var t = setTimeout(function () {
        var pal = PALETTES[(idx + Math.floor(Math.random() * PALETTES.length)) % PALETTES.length];
        launchRocket(originX, originY, v.tx, v.ty, pal, v.n, v.sc);
      }, v.delay);
      burstTimers.push(t);
    });

    hideActorTimer = setTimeout(function () {
      var actor = stageEl && stageEl.querySelector(".bfx-celebrate-actor");
      if (actor) actor.classList.add("is-leaving");
      hideActorTimer = setTimeout(function () {
        if (stageEl && stageEl.querySelector(".bfx-celebrate-actor.is-leaving")) {
          stageEl.innerHTML = "";
        }
      }, 360);
    }, isGrand ? 2550 : 1700);
  }

  // =========================================================================
  // WALK-OFF: BAKLAE DISAPPOINTED WALKING OFF-SCREEN (ตอบผิด!)
  // =========================================================================
  function walkOff() {
    if (!ensureLayer()) return;
    var now = Date.now();
    if (now - lastWrongAt < 380) return;
    lastWrongAt = now;
    clearActorTimers();

    var info = getContext();
    var quote = pickQuote(SAD_QUOTES, info.lang || "th");
    var avatarSvg = getAvatarMarkup("cry", info.outfit);

    stageEl.innerHTML =
      '<div class="bfx-walkoff-actor">' +
        '<div class="bfx-sigh-cloud" aria-hidden="true">' +
          '<svg viewBox="0 0 46 32" width="40" height="28">' +
            '<path d="M12 22 C7 22 4 19 4 15 C4 11 7 8 11 8 C13 4 17 2 22 2 C28 2 33 6 34 11 C38 11 42 14 42 18 C42 21 39 22 35 22 Z" fill="#CBD5E1"/>' +
            '<path d="M16 25 L14 30 M24 25 L22 30 M32 25 L30 30" stroke="#60A5FA" stroke-width="2" stroke-linecap="round"/>' +
          '</svg>' +
        '</div>' +
        '<div class="bfx-speech-bubble is-sad">' + escapeHtml(quote) + '</div>' +
        '<div class="bfx-char-rig is-walking">' +
          '<div class="bfx-head-wrap is-droop">' + avatarSvg + '</div>' +
          '<svg class="bfx-body-svg" viewBox="0 0 110 86" width="100" height="78" aria-hidden="true">' +
            '<ellipse class="bfx-walk-shadow" cx="55" cy="80" rx="28" ry="5" fill="rgba(15,23,42,0.18)"/>' +
            '<g class="bfx-leg-back">' +
              '<rect x="44" y="48" width="11" height="26" rx="5.5" fill="#334155"/>' +
              '<ellipse cx="47" cy="74" rx="8" ry="4" fill="#0F172A"/>' +
            '</g>' +
            '<g class="bfx-leg-front">' +
              '<rect x="55" y="48" width="11" height="26" rx="5.5" fill="#1E293B"/>' +
              '<ellipse cx="58" cy="74" rx="8" ry="4" fill="#0F172A"/>' +
            '</g>' +
            '<path d="M39 14 C39 5 71 5 71 14 L74 47 C74 52 68 54 55 54 C42 54 36 52 36 47 Z" fill="#475569"/>' +
            '<path d="M47 14 L63 14 L60 54 L50 54 Z" fill="#94A3B8" opacity="0.65"/>' +
            '<g class="bfx-arm-droop">' +
              '<path d="M44 22 C37 32 36 44 40 53" fill="none" stroke="#F6CBA8" stroke-width="7.5" stroke-linecap="round"/>' +
            '</g>' +
          '</svg>' +
          '<div class="bfx-dust-wrap" aria-hidden="true">' +
            '<span class="bfx-dust d1"></span><span class="bfx-dust d2"></span>' +
          '</div>' +
        '</div>' +
      '</div>';

    hideActorTimer = setTimeout(function () {
      if (stageEl && stageEl.querySelector(".bfx-walkoff-actor")) {
        stageEl.innerHTML = "";
      }
    }, 2350);
  }

  function clear() {
    clearActorTimers();
    rockets = [];
    particles = [];
    if (ctx) ctx.clearRect(0, 0, vw, vh);
    if (stageEl) stageEl.innerHTML = "";
  }

  window.BAKLAE_FX = {
    celebrate: celebrate,
    walkOff: walkOff,
    clear: clear
  };
})();
