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
  var lastWinAnim = "";
  var lastWrongAnim = "";

  var WIN_TYPES = ["fireworks", "kneeSlide", "giantThumbsUp", "trophyLift", "partyPopper"];
  var WRONG_TYPES = ["cryingRain", "bananaSplat", "backflipCrash", "mockingWalk", "dramaticFaint"];

  var PALETTES = [
    ["#FDE047", "#F59E0B", "#FB923C", "#FFFFFF"],
    ["#FB7185", "#F43F5E", "#FDE047", "#FFE4E6"],
    ["#2DD4BF", "#06B6D4", "#A7F3D0", "#FFFFFF"],
    ["#60A5FA", "#818CF8", "#E0E7FF", "#FDE047"],
    ["#E879F9", "#F472B6", "#FDE68A", "#FFFFFF"]
  ];

  var QUOTES = {
    fireworks: {
      th: ["จุดพลุฉลองเลย!", "เอาไปเลยพลุชุดใหญ่!"],
      isan: ["คักอีหลี จุดบั้งไฟโลด!", "เก่งหลาย จุดพลุฉลอง!"],
      north: ["ม่วนแต๊ๆ จุดพลุเลยเน้อ!", "สุดยอด จุดพลุฉลองเจ้า!"],
      south: ["หรอยแรง จุดพลุเลยเหอ!", "เก่งจังหู จุดพลุโลด!"]
    },
    kneeSlide: {
      th: ["สไลด์เข่าฉลอง! เข้าเป้าเต็มๆ!", "เยส! สไลด์ดีใจไปเลย!"],
      isan: ["สไลด์เข่าคักๆ! แม่นอีหลีเด้อ!", "เข้าเป้าเต็มๆ ลุยโลด!"],
      north: ["สไลด์ดีใจ๋ขนาด! เป๊ะแต๊ๆ เน้อ!", "เก่งขนาด ลุยต่อเลยเจ้า!"],
      south: ["สไลด์เข่าหรอยแรง! เป๊ะจังหู!", "เยส! แม่นแรงเลยเหอ!"]
    },
    giantThumbsUp: {
      th: ["เยี่ยมมาก! เอาโป้งใหญ่ไปเลย!", "สุดยอด! สิบเต็มสิบครับ!"],
      isan: ["สุดจัด! เอาโป้งใหญ่ไปโลดเด้อ!", "เยี่ยมคักๆ แม่นอีหลี!"],
      north: ["เยี่ยมแต๊ๆ! เอาโป้งใหญ่ไปเลยเน้อ!", "เก่งขนาด สิบเต็มสิบเจ้า!"],
      south: ["เยี่ยมจังหู! เอาโป้งใหญ่ไปเลยเหอ!", "หรอยแรง สุดยอดต๊ะ!"]
    },
    trophyLift: {
      th: ["แชมป์ตัวจริง! รับถ้วยทองไปเลย!", "ระดับโปร! ชูถ้วยฉลอง!"],
      isan: ["แชมป์อีหลีเด้อ! รับถ้วยทองโลด!", "เก่งคัก ชูถ้วยฉลองเลย!"],
      north: ["แชมป์แต๊ๆ! รับถ้วยทองไปเลยเน้อ!", "สุดยอด ชูถ้วยเลยเจ้า!"],
      south: ["แชมป์ตัวจริง! ชูถ้วยทองเลยเหอ!", "เก่งแรง รับถ้วยไปเลยต๊ะ!"]
    },
    partyPopper: {
      th: ["ปัง! ฉลองสายรุ้งกระจาย!", "ถูกต้องเต็มร้อย! ยิงพลุกระดาษ!"],
      isan: ["ปัง! ฉลองม่วนซื่นโลดเด้อ!", "แม่นคัก ยิงสายรุ้งฉลอง!"],
      north: ["ปัง! ฉลองม่วนใจ๋แต๊ๆ เน้อ!", "ถูกต้องเป๊ะเลยเจ้า!"],
      south: ["ปัง! ฉลองสายรุ้งหรอยแรง!", "แม่นจังหู ฉลองเลยเหอ!"]
    },
    grand: {
      th: ["ฉลองใหญ่! ผ่านด่านสมบูรณ์แบบ!", "สุดยอดไปเลยครับ!"],
      isan: ["คักอีหลี! ผ่านด่านแล้วเด้อ!", "จุดบั้งไฟฉลองใหญ่โลด!"],
      north: ["เก่งแต๊ๆ! ผ่านด่านแล้วเน้อ!", "ฉลองใหญ่เลยเจ้า!"],
      south: ["หรอยแรง! ผ่านด่านแล้วเหอ!", "ฉลองใหญ่เลยต๊ะ!"]
    },
    cryingRain: {
      th: ["ฮือ... ขอเดินตากฝนไปทำใจแป๊บ", "เสียใจจัง... เดี๋ยวมาสู้ใหม่นะ"],
      isan: ["ฮือ... ข่อยย่างตากฝนไปทำใจก่อนเด้อ", "บ่เป็นหยัง... เดี๋ยวมาเอาคืนเด้อ"],
      north: ["ฮือ... ขอเดินไปพักใจ๋ตากฝนกำเน้อ", "พลาดไปหน้อย... เดี๋ยวมาสู้ใหม่เน้อ"],
      south: ["ฮือ... ขอเดินไปทำใจแป๊บเหอ", "ไม่พรือ... เดี๋ยวกลับมาลุยใหม่เหอ"]
    },
    bananaSplat: {
      th: ["อุ๊ย! มือลั่นปากล้วยใส่จอเลย!", "แผละ! เปลือกกล้วยลื่นไปหน่อย!"],
      isan: ["แผละ! กล้วยปลิวติดจอเลยเด้อ!", "อุ๊ย! ลื่นเปลือกกล้วยเฉยเลย!"],
      north: ["แผละ! กล้วยแปะจอเลยเน้อ!", "อุ๊ย! มือลั่นลื่นกล้วยเจ้า!"],
      south: ["แผละ! ปากล้วยติดจอเลยเหอ!", "อุ๊ย! ลื่นเปลือกกล้วยจังหู!"]
    },
    backflipCrash: {
      th: ["โอ๊ย! ตีลังกาพลาด มึนตึ้บเลย!", "แอ๊ค! ม้วนหน้าสะดุดนิดเดียว!"],
      isan: ["โอ๊ย! ตีลังกาคว่ำเลยเด้อ มึนคัก!", "แอ๊ค! สะดุดยอดหญ้าเลย!"],
      north: ["โอ๊ย! ตีลังกาพลาด มึนหัวแต๊ๆ เน้อ!", "อุ๊ย! ม้วนตัวหลุดโค้งเลย!"],
      south: ["โอ๊ย! ตีลังกาคว่ำเลยเหอ มึนจังหู!", "แอ๊ค! สะดุดนิดเดียวเอง!"]
    },
    mockingWalk: {
      th: ["แบร่~ เกือบถูกแล้วนะ แต่ยังจ้า!", "อ้าวๆ มือลั่นอีกแล้วเหรอ~ เดินแซวเลย!"],
      isan: ["แบร่~ เกือบถืกแล้วเด้อ แต่ยังบ่แม่น!", "เอ๊าๆ นิ้วลื่นอีกแล้วบ้อ~"],
      north: ["แบร่~ เกือบถูกแล้วเน้อ แต่ยังก่อนจ้า!", "เอ๊าๆ มือลั่นแหมแล้วก๋า~"],
      south: ["แบร่~ เกือบถูกแล้วนะ แต่ยังเหอ!", "อ้าวๆ มือลั่นอีกแล้วหม้าย~"]
    },
    dramaticFaint: {
      th: ["วิญญาณจะหลุด... ขอชาร์จพลังแป๊บ!", "หมดแรงเลย... ขอฮึดอีกรอบนะ!"],
      isan: ["วิญญาณสิหลุดออกจากร่างแล้วเด้อ!", "โอ๊ย หมดแฮง ขอตั้งหลักก่อน!"],
      north: ["วิญญาณจะหลุดแล้วเน้อ ขอพักแป๊บ!", "หมดแฮงแต๊ๆ ขอสูดหายใจ๋ก่อน!"],
      south: ["วิญญาณจะหลุดแล้วเหอ ขอพักแป๊บ!", "หมดแรงจังหู ขอตั้งสติก่อนนะ!"]
    }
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

  function pickQuote(key, lang) {
    var map = QUOTES[key] || QUOTES.fireworks;
    var list = map[lang] || map.th;
    return list[Math.floor(Math.random() * list.length)];
  }

  function pickNextType(pool, lastType) {
    var candidates = pool.filter(function (t) { return t !== lastType; });
    return candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
  }

  function getSkinColors(outfit) {
    var asst = window.LINGO_DATA && window.LINGO_DATA.assistant;
    var tones = (asst && asst.skinTones) || [];
    var id = (outfit && outfit.skin) || "fair";
    var found = tones.find(function (t) { return t.id === id; });
    return {
      face: (found && found.face) || "#F6CBA8",
      shadow: (found && found.shadow) || "#D49B74",
      neck: (found && found.neck) || "#E5B28C"
    };
  }

  function getFullBodyMarkup(mood, outfit) {
    var asst = window.LINGO_DATA && window.LINGO_DATA.assistant;
    if (asst && typeof asst.getFullBodySvg === "function") {
      return asst.getFullBodySvg(mood, outfit || undefined);
    }
    return "";
  }

  // =========================================================================
  // 3D-SHADED ANATOMICALLY GRIPPED SVG PROPS (with Gradients & Rim Lighting)
  // =========================================================================
  function injectSvgBeforeClose(svgMarkup, extra) {
    if (!svgMarkup || svgMarkup.indexOf("</svg>") === -1) return svgMarkup;
    return svgMarkup.replace("</svg>", extra + "</svg>");
  }

  function injectFireworkProp(svgMarkup, skin) {
    var prop =
      '<defs>' +
        '<linearGradient id="bfxFwTube" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#991B1B"/><stop offset="35%" stop-color="#EF4444"/><stop offset="65%" stop-color="#F87171"/><stop offset="100%" stop-color="#7F1D1D"/>' +
        '</linearGradient>' +
        '<linearGradient id="bfxGold3d" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#FEF08A"/><stop offset="45%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#B45309"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<g class="bfx-wand-prop">' +
        // Wooden stick behind gripping fingers
        '<line x1="89" y1="108" x2="115" y2="48" stroke="#78350F" stroke-width="4.6" stroke-linecap="round"/>' +
        '<line x1="88" y1="107" x2="114" y2="47" stroke="#B45309" stroke-width="1.5" stroke-linecap="round"/>' +
        // 3D Rocket body with specular sheen
        '<g transform="translate(111, 46) rotate(24)">' +
          '<ellipse cx="0" cy="11" rx="7" ry="2.6" fill="#78350F"/>' +
          '<rect x="-7.5" y="-14" width="15" height="25" rx="3.5" fill="url(#bfxFwTube)" stroke="#7F1D1D" stroke-width="0.9"/>' +
          '<rect x="-4" y="-12" width="3" height="21" rx="1.5" fill="#FFFFFF" opacity="0.28"/>' +
          '<rect x="-7.5" y="-5" width="15" height="4.2" fill="url(#bfxGold3d)"/>' +
          '<rect x="-7.5" y="3" width="15" height="2.6" fill="url(#bfxGold3d)"/>' +
          '<polygon points="0,-26 -9.5,-13 9.5,-13" fill="url(#bfxGold3d)" stroke="#B45309" stroke-width="0.8"/>' +
          '<polygon points="-1,-24 -4,-14 0,-14" fill="#FFFFFF" opacity="0.4"/>' +
          '<circle class="bfx-spark-tip" cx="0" cy="-27" r="6.5" fill="#FEF08A"/>' +
        '</g>' +
        // Curled fingers & thumb wrapping IN FRONT of the stick for proper 3D grip!
        '<g transform="translate(91, 102)">' +
          '<ellipse cx="0" cy="0" rx="5.6" ry="5" fill="' + skin.shadow + '"/>' +
          '<rect x="-4.5" y="-3.8" width="9" height="2.6" rx="1.3" fill="' + skin.face + '" stroke="' + skin.shadow + '" stroke-width="0.6"/>' +
          '<rect x="-4.5" y="-0.8" width="9.2" height="2.6" rx="1.3" fill="' + skin.face + '" stroke="' + skin.shadow + '" stroke-width="0.6"/>' +
          '<rect x="-4.2" y="2.2" width="8.4" height="2.5" rx="1.2" fill="' + skin.face + '" stroke="' + skin.shadow + '" stroke-width="0.6"/>' +
          '<ellipse cx="-4.2" cy="-2.2" rx="3.2" ry="2" transform="rotate(-24 -4.2 -2.2)" fill="' + skin.face + '" stroke="' + skin.shadow + '" stroke-width="0.6"/>' +
        '</g>' +
      '</g>';
    return injectSvgBeforeClose(svgMarkup, prop);
  }

  function injectTrophyProp(svgMarkup, skin) {
    var prop =
      '<defs>' +
        '<linearGradient id="bfxCupMetal" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#B45309"/><stop offset="28%" stop-color="#FEF08A"/><stop offset="55%" stop-color="#F59E0B"/><stop offset="85%" stop-color="#D97706"/><stop offset="100%" stop-color="#92400E"/>' +
        '</linearGradient>' +
        '<linearGradient id="bfxCupBase" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#78350F"/><stop offset="100%" stop-color="#451A03"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<g class="bfx-trophy-prop">' +
        // Left & right raised hands gripping trophy handles
        '<path d="M40 82 Q36 52 44 38" stroke="' + skin.neck + '" stroke-width="7.5" stroke-linecap="round" fill="none"/>' +
        '<path d="M80 82 Q84 52 76 38" stroke="' + skin.face + '" stroke-width="7.5" stroke-linecap="round" fill="none"/>' +
        // 3D Golden Champion Cup held overhead
        '<g transform="translate(60, 26)">' +
          '<path d="M-16,-14 C-26,-12 -25,4 -14,5" fill="none" stroke="url(#bfxCupMetal)" stroke-width="3.6" stroke-linecap="round"/>' +
          '<path d="M16,-14 C26,-12 25,4 14,5" fill="none" stroke="url(#bfxCupMetal)" stroke-width="3.6" stroke-linecap="round"/>' +
          '<path d="M-17,-18 L17,-18 L13,4 C11,13 5,16 0,16 C-5,16 -11,13 -13,4 Z" fill="url(#bfxCupMetal)" stroke="#B45309" stroke-width="1"/>' +
          '<ellipse cx="0" cy="-18" rx="17" ry="4" fill="#92400E" stroke="#FEF08A" stroke-width="1"/>' +
          '<path d="M-10,-12 L-7,4" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.5"/>' +
          '<polygon points="0,-10 2.2,-4 8.5,-4 3.4,-0.5 5.2,5.5 0,2 -5.2,5.5 -3.4,-0.5 -8.5,-4 -2.2,-4" fill="#FFFBEB"/>' +
          '<rect x="-4" y="15" width="8" height="7" fill="url(#bfxCupMetal)"/>' +
          '<rect x="-12" y="21" width="24" height="6" rx="2" fill="url(#bfxCupBase)" stroke="#F59E0B" stroke-width="0.9"/>' +
        '</g>' +
        // Curled fingers gripping both handles!
        '<circle cx="42" cy="24" r="4.6" fill="' + skin.face + '" stroke="' + skin.shadow + '" stroke-width="0.8"/>' +
        '<circle cx="78" cy="24" r="4.6" fill="' + skin.face + '" stroke="' + skin.shadow + '" stroke-width="0.8"/>' +
      '</g>';
    return injectSvgBeforeClose(svgMarkup, prop);
  }

  function injectPartyPopperProp(svgMarkup, skin) {
    var prop =
      '<defs>' +
        '<linearGradient id="bfxConeGrad" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#EC4899"/><stop offset="45%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#3B82F6"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<g class="bfx-popper-prop">' +
        '<g transform="translate(89, 96) rotate(-32)">' +
          '<polygon points="0,12 -10,-16 10,-16" fill="url(#bfxConeGrad)" stroke="#4C1D95" stroke-width="1"/>' +
          '<line x1="-6" y1="-8" x2="7" y2="-4" stroke="#FDE047" stroke-width="2.5"/>' +
          '<line x1="-4" y1="1" x2="5" y2="4" stroke="#FFFFFF" stroke-width="2" opacity="0.7"/>' +
          '<ellipse cx="0" cy="-16" rx="10" ry="3.5" fill="#1E1B4B" stroke="#FDE047" stroke-width="1.2"/>' +
          '<path d="M0,12 Q-6,20 -12,18" stroke="#FDE047" stroke-width="2" fill="none" stroke-linecap="round"/>' +
          '<circle cx="-12" cy="18" r="2.6" fill="#F59E0B"/>' +
        '</g>' +
        // Right hand firmly gripping the popper body
        '<ellipse cx="88" cy="100" rx="5.5" ry="4.8" fill="' + skin.face + '" stroke="' + skin.shadow + '" stroke-width="0.8"/>' +
      '</g>';
    return injectSvgBeforeClose(svgMarkup, prop);
  }

  function injectCryingTears(svgMarkup) {
    var tears =
      '<g class="bfx-tear-streams">' +
        '<path class="bfx-tear-flow t1" d="M47 54 Q45 64 46 74" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
        '<path class="bfx-tear-flow t2" d="M73 54 Q75 64 74 74" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
        '<circle class="bfx-tear-drop d1" cx="45" cy="76" r="3" fill="#7DD3FC"/>' +
        '<circle class="bfx-tear-drop d2" cx="75" cy="76" r="3" fill="#7DD3FC"/>' +
      '</g>';
    return injectSvgBeforeClose(svgMarkup, tears);
  }

  function injectBananaInHand(svgMarkup, skin) {
    var prop =
      '<defs>' +
        '<linearGradient id="bfxBan3d" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#FEF08A"/><stop offset="50%" stop-color="#FACC15"/><stop offset="100%" stop-color="#CA8A04"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<g class="bfx-banana-hand">' +
        '<path d="M90 88 C100 72 114 66 116 74 C118 83 106 96 92 98 Z" fill="url(#bfxBan3d)" stroke="#A16207" stroke-width="1"/>' +
        '<path d="M96 86 C104 76 110 74 111 76" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.6"/>' +
        '<rect x="112" y="68" width="4" height="5" rx="1" transform="rotate(28 114 70)" fill="#713F12"/>' +
        '<ellipse cx="92" cy="94" rx="5.2" ry="4.5" fill="' + skin.face + '" stroke="' + skin.shadow + '" stroke-width="0.8"/>' +
      '</g>';
    return injectSvgBeforeClose(svgMarkup, prop);
  }

  function buildGiant3dThumbsUpSvg(skin) {
    return (
      '<svg class="bfx-giant-thumb-svg" viewBox="0 0 150 150" width="124" height="124" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="bfxHandGlow" cx="35%" cy="30%" r="72%">' +
            '<stop offset="0%" stop-color="#FFF7ED"/><stop offset="40%" stop-color="' + skin.face + '"/><stop offset="100%" stop-color="' + skin.shadow + '"/>' +
          '</radialGradient>' +
          '<linearGradient id="bfxCuff3d" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#14B8A6"/><stop offset="100%" stop-color="#0F766E"/>' +
          '</linearGradient>' +
          '<filter id="bfxDrop3d" x="-20%" y="-20%" width="140%" height="140%">' +
            '<feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="rgba(15,23,42,0.28)"/>' +
          '</filter>' +
        '</defs>' +
        '<g filter="url(#bfxDrop3d)">' +
          // Sunburst gleam rays behind giant hand
          '<g class="bfx-thumb-rays" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round">' +
            '<line x1="74" y1="6" x2="74" y2="18"/><line x1="118" y1="20" x2="108" y2="30"/>' +
            '<line x1="34" y1="22" x2="44" y2="32"/><line x1="136" y1="58" x2="124" y2="62"/>' +
          '</g>' +
          // Wrist cuff
          '<rect x="14" y="74" width="32" height="52" rx="10" fill="url(#bfxCuff3d)" stroke="#115E59" stroke-width="2"/>' +
          '<circle cx="30" cy="108" r="4" fill="#FDE047"/>' +
          // 3D Palm + Erect Giant Thumb
          '<path d="M44 74 C52 64 58 46 61 28 C63 18 76 16 82 24 C86 30 82 48 79 62 L114 62 C123 62 128 69 125 77 C129 82 127 92 120 95 C124 101 120 110 112 112 C114 119 108 126 98 126 L44 126 Z" fill="url(#bfxHandGlow)" stroke="' + skin.shadow + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          // Thumb highlight & nail sheen
          '<path d="M68 25 C71 22 76 23 77 28 C78 33 74 37 69 36 C66 35 66 28 68 25 Z" fill="#FFFBEB" opacity="0.72"/>' +
          '<path d="M56 76 C60 66 64 52 66 42" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.45"/>' +
          // Sculpted curled finger creases with 3D shading
          '<path d="M88 77 L120 77" stroke="' + skin.shadow + '" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M88 94 L117 94" stroke="' + skin.shadow + '" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M86 111 L110 111" stroke="' + skin.shadow + '" stroke-width="2.6" stroke-linecap="round"/>' +
          // Gleaming comic star sparkle
          '<polygon class="bfx-star-glint" points="116,32 120,40 128,44 120,48 116,56 112,48 104,44 112,40" fill="#FEF08A" stroke="#F59E0B" stroke-width="1.2"/>' +
        '</g>' +
      '</svg>'
    );
  }

  function buildBananaSplatSvg() {
    return (
      '<svg class="bfx-splat-svg" viewBox="0 0 220 200" width="196" height="178" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="bfxMashGrad" cx="42%" cy="38%" r="62%">' +
            '<stop offset="0%" stop-color="#FEF9C3"/><stop offset="52%" stop-color="#FDE047"/><stop offset="100%" stop-color="#CA8A04"/>' +
          '</radialGradient>' +
          '<linearGradient id="bfxPeelGrad" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="#FEF08A"/><stop offset="55%" stop-color="#EAB308"/><stop offset="100%" stop-color="#A16207"/>' +
          '</linearGradient>' +
          '<filter id="bfxSplatShadow" x="-15%" y="-15%" width="130%" height="130%">' +
            '<feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="rgba(120,53,15,0.32)"/>' +
          '</filter>' +
        '</defs>' +
        '<g filter="url(#bfxSplatShadow)">' +
          // Organic juicy splat blob with glossy drips
          '<path d="M108 32 C126 28 134 52 152 46 C170 40 184 58 172 76 C192 84 196 108 176 118 C184 136 164 152 146 142 C142 164 126 178 118 152 C104 168 88 186 84 154 C64 162 46 146 56 126 C32 122 26 96 48 86 C36 66 56 46 76 58 C84 36 94 34 108 32 Z" fill="url(#bfxMashGrad)" stroke="#A16207" stroke-width="2" opacity="0.93"/>' +
          // Glossy wet highlights
          '<ellipse cx="86" cy="76" rx="14" ry="7" transform="rotate(-22 86 76)" fill="#FFFFFF" opacity="0.58"/>' +
          '<ellipse cx="134" cy="96" rx="9" ry="4.5" transform="rotate(18 134 96)" fill="#FFFFFF" opacity="0.48"/>' +
          // Curled 3D banana peel petals stuck right in the center
          '<path d="M106 86 C86 64 62 72 56 92 C72 86 88 90 100 102 Z" fill="url(#bfxPeelGrad)" stroke="#854D0E" stroke-width="1.6"/>' +
          '<path d="M112 88 C134 62 158 68 164 90 C148 84 132 88 118 102 Z" fill="url(#bfxPeelGrad)" stroke="#854D0E" stroke-width="1.6"/>' +
          '<path d="M108 98 C100 124 108 144 124 148 C118 132 118 116 116 100 Z" fill="url(#bfxPeelGrad)" stroke="#854D0E" stroke-width="1.6"/>' +
          '<rect x="104" y="76" width="10" height="14" rx="3" fill="#713F12"/>' +
          // Satellite droplets
          '<circle cx="28" cy="60" r="6" fill="#FACC15"/><circle cx="192" cy="62" r="5" fill="#FDE047"/>' +
          '<circle cx="176" cy="162" r="7" fill="#EAB308"/><circle cx="46" cy="158" r="5" fill="#FDE047"/>' +
        '</g>' +
      '</svg>'
    );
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
  // CANVAS PARTICLE GENERATORS (Fireworks, Confetti Cannon, Splat Drops, Stars)
  // =========================================================================
  function spawnFireworkExplosion(x, y, palette, style, scale) {
    var sc = scale || 1;
    var reduced = prefersReducedMotion();
    particles.push({ kind: "halo", x: x, y: y, radius: 10, maxRadius: 96 * sc, color: palette[0], alpha: 0.72 });
    particles.push({ kind: "ring", x: x, y: y, radius: 6, maxRadius: 74 * sc, color: "#FFFFFF", alpha: 0.65 });

    if (style === "star") {
      var pts = reduced ? 20 : 50;
      for (var s = 0; s < pts; s++) {
        var ang = (Math.PI * 2 * s) / pts;
        var starR = 0.55 + 0.45 * Math.abs(Math.cos(ang * 2.5));
        var spd = (4.8 * starR + Math.random() * 0.6) * sc;
        particles.push({ kind: "spark", x: x, y: y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, drag: 0.962, gravity: 0.055, color: palette[s % palette.length], size: 2.5 + Math.random() * 1.4, alpha: 1, decay: 0.013 + Math.random() * 0.008, twinkle: true, trailMax: 7, trail: [] });
      }
    } else if (style === "willow") {
      var wn = reduced ? 18 : 54;
      for (var w = 0; w < wn; w++) {
        var wa = (Math.PI * 2 * w) / wn + (Math.random() - 0.5) * 0.25;
        var wspd = (2.0 + Math.random() * 5.2) * sc;
        particles.push({ kind: "spark", x: x, y: y, vx: Math.cos(wa) * wspd, vy: Math.sin(wa) * wspd - 0.4, drag: 0.972, gravity: 0.095, color: w % 3 === 0 ? "#FFFFFF" : (w % 2 === 0 ? "#FDE047" : "#F59E0B"), size: 2.2 + Math.random() * 1.5, alpha: 1, decay: 0.011 + Math.random() * 0.007, twinkle: true, trailMax: 11, trail: [] });
      }
    } else {
      var cn = reduced ? 20 : 58;
      var doCrackle = style === "crackle" && !reduced;
      for (var i = 0; i < cn; i++) {
        var a = (Math.PI * 2 * i) / cn + (Math.random() - 0.5) * 0.18;
        var sp = (2.8 + Math.random() * 4.8) * sc;
        particles.push({ kind: "spark", x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, drag: 0.96, gravity: 0.068, color: palette[i % palette.length], size: 2.4 + Math.random() * 1.8, alpha: 1, decay: 0.013 + Math.random() * 0.009, twinkle: Math.random() < 0.5, crackle: doCrackle && i % 6 === 0, trailMax: 8, trail: [] });
      }
      var innerN = reduced ? 8 : 22;
      for (var j = 0; j < innerN; j++) {
        var a2 = (Math.PI * 2 * j) / innerN;
        var sp2 = (1.9 + Math.random() * 1.4) * sc;
        particles.push({ kind: "spark", x: x, y: y, vx: Math.cos(a2) * sp2, vy: Math.sin(a2) * sp2, drag: 0.955, gravity: 0.05, color: "#FFFFFF", size: 2.0, alpha: 1, decay: 0.018 + Math.random() * 0.008, twinkle: true, trailMax: 5, trail: [] });
      }
    }

    if (!reduced) {
      spawnConfettiBurst(x, y, palette, Math.round(10 * sc), 3.6);
    }
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.playFireworkBurst === "function") {
      window.LINGO_AUDIO.playFireworkBurst();
    }
  }

  function spawnConfettiBurst(x, y, palette, count, spread) {
    for (var r = 0; r < count; r++) {
      ribbons.push({
        x: x + (Math.random() - 0.5) * 32,
        y: y + (Math.random() - 0.5) * 20,
        vx: (Math.random() - 0.5) * (spread || 5),
        vy: -2.2 - Math.random() * 4.2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.28,
        w: 8 + Math.random() * 6,
        h: 4 + Math.random() * 3,
        color: palette[r % palette.length],
        alpha: 1,
        decay: 0.008 + Math.random() * 0.006
      });
    }
    startLoop();
  }

  function spawnDirectionalCannon(x, y) {
    var cols = ["#FDE047", "#FB7185", "#2DD4BF", "#60A5FA", "#E879F9", "#F59E0B"];
    var n = prefersReducedMotion() ? 18 : 65;
    for (var i = 0; i < n; i++) {
      var ang = -Math.PI * 0.78 + (Math.random() - 0.5) * 0.78;
      var spd = 5 + Math.random() * 10;
      ribbons.push({
        x: x,
        y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.34,
        w: 9 + Math.random() * 6,
        h: 4.2 + Math.random() * 3,
        color: cols[i % cols.length],
        alpha: 1,
        decay: 0.007 + Math.random() * 0.005
      });
    }
    for (var j = 0; j < 26; j++) {
      var a2 = -Math.PI * 0.78 + (Math.random() - 0.5) * 0.65;
      var s2 = 4 + Math.random() * 7;
      particles.push({ kind: "spark", x: x, y: y, vx: Math.cos(a2) * s2, vy: Math.sin(a2) * s2, drag: 0.96, gravity: 0.09, color: cols[j % cols.length], size: 2.6, alpha: 1, decay: 0.018, twinkle: true, trailMax: 6, trail: [] });
    }
    startLoop();
  }

  function spawnSplatDrops(cx, cy) {
    var cols = ["#FEF08A", "#FACC15", "#EAB308", "#FDE047"];
    for (var i = 0; i < 28; i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 2.5 + Math.random() * 6.5;
      particles.push({
        kind: "blob",
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        radius: 3 + Math.random() * 6,
        color: cols[i % cols.length],
        alpha: 0.95
      });
    }
    startLoop();
  }

  function spawnHandSparkler(x, y, count) {
    var n = count || 8;
    for (var i = 0; i < n; i++) {
      var angle = -Math.PI * 0.92 + Math.random() * Math.PI * 0.84;
      var spd = 1.4 + Math.random() * 3.0;
      particles.push({ kind: "spark", x: x, y: y, vx: Math.cos(angle) * spd, vy: Math.sin(angle) * spd, drag: 0.94, gravity: 0.12, color: i % 3 === 0 ? "#FFFFFF" : (i % 2 === 0 ? "#FDE047" : "#FB923C"), size: 1.8 + Math.random() * 1.4, alpha: 1, decay: 0.042 + Math.random() * 0.025, twinkle: true, trailMax: 4, trail: [] });
    }
    startLoop();
  }

  function spawnRainAndDust(x, y, isDust, dirX) {
    if (isDust) {
      for (var i = 0; i < 5; i++) {
        particles.push({
          kind: "dust",
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 6,
          vx: (dirX || 1) * (1.0 + Math.random() * 1.8),
          vy: -0.6 - Math.random() * 1.1,
          radius: 4.5 + Math.random() * 5.5,
          alpha: 0.45
        });
      }
    } else {
      for (var r = 0; r < 4; r++) {
        particles.push({ kind: "rain", x: x + (Math.random() - 0.5) * 38, y: y, vx: -0.6, vy: 3.6 + Math.random() * 1.8, len: 8 + Math.random() * 5, alpha: 0.7 });
      }
    }
    startLoop();
  }

  function launchRocket(startX, startY, targetX, targetY, palette, style, scale) {
    var dx = targetX - startX;
    var dy = targetY - startY;
    var frames = 20 + Math.floor(Math.random() * 7);
    rockets.push({ x: startX, y: startY, vx: dx / frames, vy: dy / frames - 0.65, gravity: 0.055, framesLeft: frames, palette: palette, style: style || "chrysanthemum", scale: scale || 1, trail: [] });
    startLoop();
  }

  function startLoop() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(tick);
  }

  function tick() {
    if (!ctx) { rafId = null; return; }
    ctx.clearRect(0, 0, vw, vh);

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
        ctx.save(); ctx.globalAlpha = p.alpha; ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        continue;
      }
      if (p.kind === "ring") {
        p.radius += (p.maxRadius - p.radius) * 0.18;
        p.alpha -= 0.05;
        if (p.alpha <= 0.01) { particles.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = p.alpha; ctx.strokeStyle = p.color; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        continue;
      }
      if (p.kind === "dust") {
        p.x += p.vx; p.y += p.vy; p.radius += 0.35; p.alpha -= 0.018;
        if (p.alpha <= 0.01) { particles.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = p.alpha; ctx.fillStyle = "#94A3B8"; ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        continue;
      }
      if (p.kind === "rain") {
        p.x += p.vx; p.y += p.vy; p.alpha -= 0.028;
        if (p.alpha <= 0.02) { particles.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = p.alpha; ctx.strokeStyle = "#60A5FA"; ctx.lineWidth = 1.9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.vx * 1.4, p.y + p.len); ctx.stroke(); ctx.restore();
        continue;
      }
      if (p.kind === "blob") {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.88; p.vy = p.vy * 0.88 + 0.16; p.alpha -= 0.012;
        if (p.alpha <= 0.02) { particles.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = p.alpha; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        continue;
      }

      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > (p.trailMax || 7)) p.trail.shift();
      p.vx *= p.drag; p.vy = p.vy * p.drag + p.gravity; p.x += p.vx; p.y += p.vy; p.alpha -= p.decay;
      if (p.crackle && p.alpha < 0.32) {
        p.crackle = false;
        for (var c = 0; c < 6; c++) {
          var ca = (Math.PI * 2 * c) / 6 + Math.random() * 0.4;
          particles.push({ kind: "spark", x: p.x, y: p.y, vx: Math.cos(ca) * 1.7, vy: Math.sin(ca) * 1.7, drag: 0.92, gravity: 0.06, color: "#FFFFFF", size: 1.5, alpha: 0.95, decay: 0.055, twinkle: true, trailMax: 3, trail: [] });
        }
      }
      if (p.alpha <= 0.02) { particles.splice(i, 1); continue; }
      var drawAlpha = p.twinkle ? p.alpha * (0.68 + Math.random() * 0.32) : p.alpha;
      if (p.trail.length > 1) {
        ctx.save(); ctx.strokeStyle = p.color; ctx.lineWidth = Math.max(1.2, p.size * 0.82); ctx.lineCap = "round"; ctx.globalAlpha = drawAlpha * 0.65; ctx.beginPath(); ctx.moveTo(p.trail[0].x, p.trail[0].y);
        for (var k = 1; k < p.trail.length; k++) ctx.lineTo(p.trail[k].x, p.trail[k].y);
        ctx.stroke(); ctx.restore();
      }
      ctx.save(); ctx.globalAlpha = drawAlpha * 0.45; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 1.9, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = drawAlpha; ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1, p.size * 0.68), 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }

    for (var rb = ribbons.length - 1; rb >= 0; rb--) {
      var cf = ribbons[rb];
      cf.x += cf.vx + Math.sin(cf.rot) * 0.55;
      cf.y += cf.vy;
      cf.vy = Math.min(3.1, cf.vy + 0.065);
      cf.vx *= 0.985;
      cf.rot += cf.vrot;
      cf.alpha -= cf.decay;
      if (cf.alpha <= 0.02) { ribbons.splice(rb, 1); continue; }
      ctx.save(); ctx.translate(cf.x, cf.y); ctx.rotate(cf.rot); ctx.globalAlpha = cf.alpha; ctx.fillStyle = cf.color; ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h); ctx.restore();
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

  function speakReaction(quote) {
    if (!quote) return;
    var audio = window.LINGO_AUDIO;
    if (!audio || typeof audio.speakThai !== "function") return;
    if (typeof audio.isSoundEnabled === "function" && !audio.isSoundEnabled()) return;
    if (typeof audio.isBaklaeVoiceEnabled === "function" && !audio.isBaklaeVoiceEnabled()) return;
    var clean = String(quote).replace(/[~!]+/g, "").trim();
    if (!clean) return;
    audio.speakThai(clean, 150);
  }

  function scheduleActorCleanup(selector, leaveDelay, removeDelay) {
    hideActorTimer = setTimeout(function () {
      var actor = stageEl && stageEl.querySelector(selector);
      if (actor) actor.classList.add("is-leaving");
      hideActorTimer = setTimeout(function () {
        if (stageEl && stageEl.querySelector(selector)) stageEl.innerHTML = "";
      }, removeDelay || 380);
    }, leaveDelay);
  }

  // =========================================================================
  // 5 RANDOMIZED CELEBRATION ANIMATIONS (ตอบถูก!)
  // =========================================================================
  function celebrate(opts) {
    if (!ensureLayer()) return;
    var now = Date.now();
    var isGrand = Boolean(opts && opts.grand);
    if (!isGrand && now - lastCorrectAt < 280) return;
    lastCorrectAt = now;
    winStreakFx += 1;
    clearFxTimers();

    var info = getContext();
    var lang = info.lang || "th";
    var skin = getSkinColors(info.outfit);
    var animType = isGrand ? "fireworks" : pickNextType(WIN_TYPES, lastWinAnim);
    lastWinAnim = animType;
    var isMob = vw <= 768;

    if (animType === "fireworks") {
      var quote = pickQuote(isGrand ? "grand" : "fireworks", lang);
      var svgFw = injectFireworkProp(getFullBodyMarkup("cheer", info.outfit), skin);
      setSkyMood(isGrand ? "grand" : "win", isGrand ? 3800 : 3200);
      speakReaction(quote);
      stageEl.innerHTML =
        '<div class="bfx-celebrate-actor' + (isGrand ? ' is-grand' : '') + '">' +
          '<div class="bfx-speech-bubble is-win">' + escapeHtml(quote) + '</div>' +
          '<div class="bfx-char-rig is-firework"><div class="bfx-fullbody-wrap">' + svgFw + '</div></div>' +
        '</div>';

      var ox = Math.max(70, vw - (isMob ? 36 : 48));
      var oy = Math.max(120, vh - (isMob ? 195 : 148));
      [0, 220, 480, 760, 1050].forEach(function (ms) {
        fxTimers.push(setTimeout(function () { spawnHandSparkler(ox, oy, 8); }, ms));
      });
      var styles = ["crackle", "willow", "star", "chrysanthemum"];
      var volleys = isGrand
        ? [
            { delay: 80, tx: vw * 0.24, ty: vh * 0.22, st: "willow", sc: 1.2 },
            { delay: 320, tx: vw * 0.74, ty: vh * 0.19, st: "crackle", sc: 1.25 },
            { delay: 620, tx: vw * 0.50, ty: vh * 0.16, st: "star", sc: 1.32 },
            { delay: 960, tx: vw * 0.34, ty: vh * 0.29, st: "crackle", sc: 1.1 },
            { delay: 1280, tx: vw * 0.66, ty: vh * 0.26, st: "willow", sc: 1.18 },
            { delay: 1620, tx: vw * 0.48, ty: vh * 0.23, st: "crackle", sc: 1.28 }
          ]
        : [
            { delay: 90, tx: vw * (0.52 + Math.random() * 0.24), ty: vh * (0.18 + Math.random() * 0.12), st: styles[winStreakFx % styles.length], sc: 1.08 },
            { delay: 420, tx: vw * (0.24 + Math.random() * 0.24), ty: vh * (0.20 + Math.random() * 0.13), st: styles[(winStreakFx + 1) % styles.length], sc: 1.02 },
            { delay: 820, tx: vw * (0.38 + Math.random() * 0.24), ty: vh * (0.14 + Math.random() * 0.10), st: "willow", sc: 0.96 }
          ];
      volleys.forEach(function (v, idx) {
        fxTimers.push(setTimeout(function () {
          launchRocket(ox, oy, v.tx, v.ty, PALETTES[(idx + winStreakFx) % PALETTES.length], v.st, v.sc);
        }, v.delay));
      });
      scheduleActorCleanup(".bfx-celebrate-actor", isGrand ? 3900 : 3200, 480);
      return;
    }

    if (animType === "kneeSlide") {
      var qSlide = pickQuote("kneeSlide", lang);
      var svgSlide = getFullBodyMarkup("cheer", info.outfit);
      setSkyMood("win", 3100);
      speakReaction(qSlide);
      stageEl.innerHTML =
        '<div class="bfx-slide-actor">' +
          '<div class="bfx-speech-bubble is-win">' + escapeHtml(qSlide) + '</div>' +
          '<div class="bfx-char-rig is-sliding"><div class="bfx-fullbody-wrap is-knee-slide">' + svgSlide + '</div></div>' +
        '</div>';
      var baseY = vh - (isMob ? 90 : 32);
      for (var s = 0; s < 8; s++) {
        (function (idx) {
          fxTimers.push(setTimeout(function () {
            var act = stageEl && stageEl.querySelector(".bfx-slide-actor");
            if (!act) return;
            var rc = act.getBoundingClientRect();
            spawnHandSparkler(rc.right - 12, baseY, 7);
            if (idx % 2 === 0) spawnConfettiBurst(rc.left + rc.width * 0.5, baseY - 60, PALETTES[idx % PALETTES.length], 8, 5.2);
          }, 140 + idx * 280));
        })(s);
      }
      scheduleActorCleanup(".bfx-slide-actor", 3200, 480);
      return;
    }

    if (animType === "giantThumbsUp") {
      var qThumb = pickQuote("giantThumbsUp", lang);
      var svgThumb = getFullBodyMarkup("cheer", info.outfit);
      speakReaction(qThumb);
      stageEl.innerHTML =
        '<div class="bfx-thumb-actor">' +
          '<div class="bfx-speech-bubble is-win">' + escapeHtml(qThumb) + '</div>' +
          '<div class="bfx-thumb-stage">' +
            '<div class="bfx-fullbody-wrap is-thumb-body">' + svgThumb + '</div>' +
            '<div class="bfx-giant-thumb-wrap">' + buildGiant3dThumbsUpSvg(skin) + '</div>' +
          '</div>' +
        '</div>';
      fxTimers.push(setTimeout(function () {
        spawnFireworkExplosion(vw - (isMob ? 120 : 190), vh - (isMob ? 220 : 185), PALETTES[0], "star", 0.9);
      }, 240));
      scheduleActorCleanup(".bfx-thumb-actor", 3200, 480);
      return;
    }

    if (animType === "trophyLift") {
      var qTrophy = pickQuote("trophyLift", lang);
      var svgTrophy = injectTrophyProp(getFullBodyMarkup("cheer", info.outfit), skin);
      setSkyMood("win", 3200);
      speakReaction(qTrophy);
      stageEl.innerHTML =
        '<div class="bfx-celebrate-actor is-trophy">' +
          '<div class="bfx-speech-bubble is-win">' + escapeHtml(qTrophy) + '</div>' +
          '<div class="bfx-char-rig is-trophy-lift"><div class="bfx-fullbody-wrap">' + svgTrophy + '</div></div>' +
        '</div>';
      var tx = vw - (isMob ? 64 : 84);
      var ty = vh - (isMob ? 235 : 205);
      [120, 520, 960, 1420].forEach(function (ms, idx) {
        fxTimers.push(setTimeout(function () {
          spawnConfettiBurst(tx, ty, PALETTES[idx % PALETTES.length], 14, 7.2);
          spawnHandSparkler(tx, ty, 10);
        }, ms));
      });
      scheduleActorCleanup(".bfx-celebrate-actor", 3300, 480);
      return;
    }

    // 5) partyPopper — Confetti Cannon Blast!
    var qPop = pickQuote("partyPopper", lang);
    var svgPop = injectPartyPopperProp(getFullBodyMarkup("cheer", info.outfit), skin);
    speakReaction(qPop);
    stageEl.innerHTML =
      '<div class="bfx-celebrate-actor">' +
        '<div class="bfx-speech-bubble is-win">' + escapeHtml(qPop) + '</div>' +
        '<div class="bfx-char-rig is-firework"><div class="bfx-fullbody-wrap">' + svgPop + '</div></div>' +
      '</div>';
    fxTimers.push(setTimeout(function () {
      var px = vw - (isMob ? 50 : 68);
      var py = vh - (isMob ? 190 : 152);
      spawnDirectionalCannon(px, py);
      if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.playPartyPop === "function") {
        window.LINGO_AUDIO.playPartyPop();
      }
    }, 240));
    scheduleActorCleanup(".bfx-celebrate-actor", 3200, 480);
  }

  // =========================================================================
  // 5 RANDOMIZED WRONG ANIMATIONS (ตอบผิด — สุ่มไม่ซ้ำรอบติดกัน!)
  // =========================================================================
  function walkOff() {
    if (!ensureLayer()) return;
    var now = Date.now();
    if (now - lastWrongAt < 380) return;
    lastWrongAt = now;
    winStreakFx = 0;
    clearFxTimers();

    var info = getContext();
    var lang = info.lang || "th";
    var skin = getSkinColors(info.outfit);
    var animType = pickNextType(WRONG_TYPES, lastWrongAnim);
    lastWrongAnim = animType;
    var isMob = vw <= 768;

    if (animType === "cryingRain") {
      var qCry = pickQuote("cryingRain", lang);
      var svgCry = injectCryingTears(getFullBodyMarkup("oops", info.outfit));
      setSkyMood("sad", 3500);
      speakReaction(qCry);
      stageEl.innerHTML =
        '<div class="bfx-walkoff-actor">' +
          '<div class="bfx-sigh-cloud" aria-hidden="true">' +
            '<svg viewBox="0 0 54 34" width="46" height="30">' +
              '<path d="M14 23 C8 23 4 19 4 14.5 C4 10 8 7 13 7 C15 3 20 1 26 1 C33 1 39 5 40 11 C45 11 49 14.5 49 18.5 C49 22 45 23 41 23 Z" fill="#94A3B8"/>' +
              '<path d="M18 26 L16 32 M27 26 L25 32 M36 26 L34 32" stroke="#60A5FA" stroke-width="2.2" stroke-linecap="round"/>' +
            '</svg>' +
          '</div>' +
          '<div class="bfx-speech-bubble is-sad">' + escapeHtml(qCry) + '</div>' +
          '<div class="bfx-char-rig is-walking"><div class="bfx-fullbody-wrap is-sad-walk">' + svgCry + '</div></div>' +
        '</div>';
      var baseY = vh - (isMob ? 86 : 26);
      var cloudY = baseY - (isMob ? 158 : 186);
      if (!prefersReducedMotion()) {
        for (var step = 0; step < 12; step++) {
          (function (stIdx) {
            fxTimers.push(setTimeout(function () {
              var act = stageEl && stageEl.querySelector(".bfx-walkoff-actor");
              if (!act) return;
              var rc = act.getBoundingClientRect();
              var cx = rc.left + rc.width * 0.5;
              if (cx > -20) {
                spawnRainAndDust(cx, cloudY, false);
                if (stIdx >= 2) spawnRainAndDust(cx + 14, baseY, true, 1);
              }
            }, 220 + stIdx * 270));
          })(step);
        }
      }
      hideActorTimer = setTimeout(function () {
        if (stageEl && stageEl.querySelector(".bfx-walkoff-actor")) stageEl.innerHTML = "";
      }, 3750);
      return;
    }

    if (animType === "bananaSplat") {
      var qBan = pickQuote("bananaSplat", lang);
      var svgBan = injectBananaInHand(getFullBodyMarkup("oops", info.outfit), skin);
      speakReaction(qBan);
      stageEl.innerHTML =
        '<div class="bfx-banana-actor">' +
          '<div class="bfx-speech-bubble is-sad">' + escapeHtml(qBan) + '</div>' +
          '<div class="bfx-char-rig is-throwing"><div class="bfx-fullbody-wrap">' + svgBan + '</div></div>' +
        '</div>' +
        '<div class="bfx-flying-banana" aria-hidden="true">' +
          '<svg viewBox="0 0 64 64" width="54" height="54"><path d="M10 46 C18 22 44 12 52 22 C56 32 42 52 14 54 Z" fill="#FACC15" stroke="#A16207" stroke-width="2.5"/><path d="M20 42 C28 28 40 24 44 26" stroke="#FEF9C3" stroke-width="3" stroke-linecap="round" fill="none"/></svg>' +
        '</div>' +
        '<div class="bfx-banana-splat" id="bfxSplatLayer" hidden>' + buildBananaSplatSvg() + '</div>';

      fxTimers.push(setTimeout(function () {
        var splat = stageEl && stageEl.querySelector("#bfxSplatLayer");
        if (splat) splat.hidden = false;
        spawnSplatDrops(vw * 0.5, vh * 0.36);
        if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.playSplat === "function") {
          window.LINGO_AUDIO.playSplat();
        }
      }, 540));

      hideActorTimer = setTimeout(function () {
        if (stageEl) stageEl.innerHTML = "";
      }, 3650);
      return;
    }

    if (animType === "backflipCrash") {
      var qFlip = pickQuote("backflipCrash", lang);
      var svgFlip = getFullBodyMarkup("oops", info.outfit);
      speakReaction(qFlip);
      stageEl.innerHTML =
        '<div class="bfx-backflip-actor">' +
          '<div class="bfx-speech-bubble is-sad">' + escapeHtml(qFlip) + '</div>' +
          '<div class="bfx-dizzy-stars" aria-hidden="true">' +
            '<svg viewBox="0 0 90 28" width="84" height="26">' +
              '<ellipse cx="45" cy="14" rx="34" ry="8" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.65"/>' +
              '<polygon points="14,10 16,15 21,15 17,18 18,23 14,20 10,23 11,18 7,15 12,15" fill="#FBBF24"/>' +
              '<polygon points="76,8 78,13 83,13 79,16 80,21 76,18 72,21 73,16 69,13 74,13" fill="#FDE047"/>' +
            '</svg>' +
          '</div>' +
          '<div class="bfx-char-rig is-backflip"><div class="bfx-fullbody-wrap">' + svgFlip + '</div></div>' +
        '</div>';
      fxTimers.push(setTimeout(function () {
        var act = stageEl && stageEl.querySelector(".bfx-backflip-actor");
        if (act) {
          var rc = act.getBoundingClientRect();
          spawnRainAndDust(rc.left + rc.width * 0.5, vh - (isMob ? 88 : 28), true, 1);
          spawnRainAndDust(rc.left + rc.width * 0.5, vh - (isMob ? 88 : 28), true, -1);
        }
        if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.playBoing === "function") {
          window.LINGO_AUDIO.playBoing();
        }
      }, 920));
      scheduleActorCleanup(".bfx-backflip-actor", 3350, 480);
      return;
    }

    if (animType === "mockingWalk") {
      var qMock = pickQuote("mockingWalk", lang);
      var svgMock = getFullBodyMarkup("cheer", info.outfit);
      speakReaction(qMock);
      stageEl.innerHTML =
        '<div class="bfx-mock-actor">' +
          '<div class="bfx-speech-bubble is-taunt">' + escapeHtml(qMock) + '</div>' +
          '<div class="bfx-char-rig is-mocking"><div class="bfx-fullbody-wrap is-mock-walk">' + svgMock + '</div></div>' +
        '</div>';
      for (var m = 0; m < 8; m++) {
        (function (idx) {
          fxTimers.push(setTimeout(function () {
            var act = stageEl && stageEl.querySelector(".bfx-mock-actor");
            if (!act) return;
            var rc = act.getBoundingClientRect();
            spawnRainAndDust(rc.left + 12, vh - (isMob ? 88 : 28), true, -1);
          }, 260 + idx * 380));
        })(m);
      }
      hideActorTimer = setTimeout(function () {
        if (stageEl && stageEl.querySelector(".bfx-mock-actor")) stageEl.innerHTML = "";
      }, 3750);
      return;
    }

    // 5) dramaticFaint — Kneel + cute translucent soul floating up!
    var qFaint = pickQuote("dramaticFaint", lang);
    var svgFaint = getFullBodyMarkup("oops", info.outfit);
    setSkyMood("sad", 3300);
    speakReaction(qFaint);
    stageEl.innerHTML =
      '<div class="bfx-faint-actor">' +
        '<div class="bfx-soul-float" aria-hidden="true">' +
          '<svg viewBox="0 0 46 58" width="42" height="52">' +
            '<defs><linearGradient id="bfxSoulG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.95"/><stop offset="100%" stop-color="#38BDF8" stop-opacity="0.25"/></linearGradient></defs>' +
            '<path d="M23 4 C11 4 6 14 6 26 C6 36 10 44 8 54 C14 48 18 52 23 50 C28 52 32 48 38 54 C36 44 40 36 40 26 C40 14 35 4 23 4 Z" fill="url(#bfxSoulG)" stroke="#7DD3FC" stroke-width="1.5"/>' +
            '<circle cx="17" cy="22" r="2.3" fill="#0369A1"/><circle cx="29" cy="22" r="2.3" fill="#0369A1"/>' +
            '<ellipse cx="23" cy="29" rx="3.2" ry="4" fill="#0369A1"/>' +
          '</svg>' +
        '</div>' +
        '<div class="bfx-speech-bubble is-sad">' + escapeHtml(qFaint) + '</div>' +
        '<div class="bfx-char-rig is-fainting"><div class="bfx-fullbody-wrap">' + svgFaint + '</div></div>' +
      '</div>';
    scheduleActorCleanup(".bfx-faint-actor", 3300, 480);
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
