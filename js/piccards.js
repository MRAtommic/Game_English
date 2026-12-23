(function () {
  "use strict";

  // High-precision, 100% offline SVG Picture Card Engine
  // Rule: NEVER assign a random unrelated picture to a word.
  // Concrete words get exact, unmistakable SVG illustrations; abstract words get either no picture (intro)
  // or an honest clean concept badge (in minigames that require a card graphic).

  function escapeXml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function svgWrap(bg, inner) {
    return (
      '<svg class="pic-card-svg" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect x="2" y="2" width="76" height="76" rx="18" fill="' + bg + '"/>' +
      inner +
      "</svg>"
    );
  }

  // Honest Typographic Concept Badge (for abstract words when a game UI requires a visual tile)
  var CONCEPT_PALETTES = [
    { bg: "#EEF2FF", stroke: "#C7D2FE", text: "#3730A3", dot: "#6366F1" },
    { bg: "#ECFDF5", stroke: "#A7F3D0", text: "#065F46", dot: "#10B981" },
    { bg: "#FEF3C7", stroke: "#FDE68A", text: "#92400E", dot: "#D97706" },
    { bg: "#FCE7F3", stroke: "#FBCFE8", text: "#9D174D", dot: "#EC4899" },
    { bg: "#E0F2FE", stroke: "#BAE6FD", text: "#075985", dot: "#0284C7" },
    { bg: "#F3E8FF", stroke: "#E9D5FF", text: "#6B21A8", dot: "#9333EA" }
  ];

  function hashWord(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0);
  }

  function buildConceptBadgeSvg(wordObj) {
    var meaning = String((wordObj && wordObj.meaningTh) || "").trim();
    var firstPart = meaning.split(/[\/,(•]/)[0].trim();
    var shortLabel = firstPart.length > 9 ? firstPart.slice(0, 8) + "…" : (firstPart || "คำศัพท์");
    var p = CONCEPT_PALETTES[hashWord((wordObj && (wordObj.id || wordObj.word)) || shortLabel) % CONCEPT_PALETTES.length];
    var fontSize = shortLabel.length <= 4 ? 16 : (shortLabel.length <= 7 ? 13 : 11);
    return (
      '<svg class="pic-card-svg is-concept-badge" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect x="2" y="2" width="76" height="76" rx="18" fill="' + p.bg + '" stroke="' + p.stroke + '" stroke-width="2"/>' +
      '<circle cx="17" cy="18" r="4" fill="' + p.dot + '" opacity="0.55"/>' +
      '<rect x="25" y="15.5" width="22" height="5" rx="2.5" fill="' + p.dot + '" opacity="0.24"/>' +
      '<text x="40" y="47" text-anchor="middle" font-size="' + fontSize + '" font-weight="800" fill="' + p.text + '" font-family="Noto Sans Thai,Prompt,sans-serif">' +
      escapeXml(shortLabel) +
      "</text>" +
      '<rect x="24" y="57" width="32" height="3.5" rx="2" fill="' + p.dot + '" opacity="0.3"/>' +
      "</svg>"
    );
  }

  // Specific, unmistakable concrete visual illustrations (80x80 canvas)
  var SHAPES = {
    water: {
      bg: "#E0F2FE",
      draw: '<path d="M40 14 C40 14 22 36 22 48 A18 18 0 0 0 58 48 C58 36 40 14 40 14 Z" fill="#0EA5E9"/><path d="M33 48 A7 7 0 0 0 40 55" stroke="#BAE6FD" stroke-width="3" stroke-linecap="round" fill="none"/>'
    },
    coffee: {
      bg: "#FEF3C7",
      draw: '<path d="M22 32 H52 V50 A12 12 0 0 1 40 62 H34 A12 12 0 0 1 22 50 Z" fill="#92400E"/><path d="M52 36 H57 A6 6 0 0 1 57 48 H52" stroke="#92400E" stroke-width="4" fill="none"/><path d="M31 24 Q33 18 30 14 M41 24 Q43 18 40 14" stroke="#D97706" stroke-width="2.5" stroke-linecap="round" fill="none"/>'
    },
    tea: {
      bg: "#ECFDF5",
      draw: '<ellipse cx="40" cy="58" rx="22" ry="5" fill="#10B981"/><path d="M24 34 H56 L52 54 H28 Z" fill="#059669"/><path d="M35 26 C35 20 45 20 45 26" stroke="#34D399" stroke-width="2.5" fill="none"/>'
    },
    food: {
      bg: "#FFEDD5",
      draw: '<circle cx="40" cy="44" r="20" fill="#FFF" stroke="#F97316" stroke-width="3"/><circle cx="40" cy="44" r="12" fill="#FDBA74"/><path d="M14 24 V58 M11 24 V33 M17 24 V33 M66 24 V58" stroke="#EA580C" stroke-width="2.8" stroke-linecap="round"/>'
    },
    rice: {
      bg: "#FEF9C3",
      draw: '<path d="M18 42 H62 C62 56 52 64 40 64 C28 64 18 56 18 42 Z" fill="#F59E0B"/><path d="M22 42 C24 31 32 27 40 27 C48 27 56 31 58 42 Z" fill="#FFF" stroke="#FDE047" stroke-width="2"/>'
    },
    noodle: {
      bg: "#FFF7ED",
      draw: '<path d="M18 44 H62 C62 57 52 64 40 64 C28 64 18 57 18 44 Z" fill="#EA580C"/><path d="M24 42 Q30 34 36 42 T48 42 T56 42" stroke="#FACC15" stroke-width="3.5" fill="none" stroke-linecap="round"/><line x1="34" y1="20" x2="62" y2="26" stroke="#78350F" stroke-width="3" stroke-linecap="round"/><line x1="34" y1="27" x2="62" y2="31" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>'
    },
    bread: {
      bg: "#FEF3C7",
      draw: '<path d="M18 36 C16 24 27 20 40 20 C53 20 64 24 62 36 L58 60 H22 Z" fill="#D97706"/><path d="M23 36 C22 27 30 24 40 24 C50 24 58 27 57 36 L54 56 H26 Z" fill="#FDE68A"/>'
    },
    salad: {
      bg: "#DCFCE7",
      draw: '<path d="M18 44 H62 C60 57 51 64 40 64 C29 64 20 57 18 44 Z" fill="#15803D"/><circle cx="30" cy="39" r="9" fill="#22C55E"/><circle cx="42" cy="35" r="10" fill="#4ADE80"/><circle cx="52" cy="40" r="8" fill="#16A34A"/><circle cx="38" cy="39" r="4" fill="#EF4444"/><circle cx="48" cy="35" r="3.5" fill="#F97316"/>'
    },
    egg: {
      bg: "#FEFCE8",
      draw: '<path d="M40 16 C27 16 20 35 20 47 C20 58 29 64 40 64 C51 64 60 58 60 47 C60 35 53 16 40 16 Z" fill="#FFF" stroke="#EAB308" stroke-width="2.5"/><circle cx="40" cy="46" r="11" fill="#FACC15"/>'
    },
    meat: {
      bg: "#FEE2E2",
      draw: '<path d="M22 44 C18 32 28 22 42 24 C54 26 62 36 58 48 C54 58 38 62 28 56 C24 53 23 49 22 44 Z" fill="#DC2626"/><path d="M27 43 C24 35 32 28 42 29 C50 30 55 37 53 45 C50 52 38 55 31 51 Z" fill="#F87171"/><circle cx="44" cy="40" r="5" fill="#FFF"/>'
    },
    fish: {
      bg: "#E0F2FE",
      draw: '<path d="M16 40 C26 24 46 24 58 40 C46 56 26 56 16 40 Z" fill="#0284C7"/><polygon points="55,40 67,29 67,51" fill="#0369A1"/><circle cx="28" cy="37" r="2.8" fill="#FFF"/><circle cx="28" cy="37" r="1.2" fill="#0F172A"/>'
    },
    fruit: {
      bg: "#FEE2E2",
      draw: '<path d="M40 24 C30 22 20 30 22 46 C24 58 33 63 40 60 C47 63 56 58 58 46 C60 30 50 22 40 24 Z" fill="#EF4444"/><path d="M40 24 C41 17 45 14 49 14" stroke="#78350F" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M40 20 C46 14 54 16 52 22 C48 24 42 23 40 20 Z" fill="#22C55E"/>'
    },
    cake: {
      bg: "#FCE7F3",
      draw: '<rect x="20" y="38" width="40" height="22" rx="4" fill="#F472B6"/><path d="M20 38 H60 V45 Q55 50 50 45 Q45 50 40 45 Q35 50 30 45 Q25 50 20 45 Z" fill="#FFF"/><rect x="38" y="24" width="4" height="14" fill="#FBBF24"/><circle cx="40" cy="20" r="4" fill="#EF4444"/>'
    },
    icecream: {
      bg: "#FDF2F8",
      draw: '<polygon points="28,40 52,40 40,66" fill="#D97706"/><circle cx="34" cy="34" r="10" fill="#F472B6"/><circle cx="46" cy="34" r="10" fill="#FDE68A"/><circle cx="40" cy="25" r="10" fill="#FB7185"/>'
    },
    sun: {
      bg: "#FEF9C3",
      draw: '<circle cx="40" cy="40" r="14" fill="#F59E0B"/><g stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"><line x1="40" y1="14" x2="40" y2="20"/><line x1="40" y1="60" x2="40" y2="66"/><line x1="14" y1="40" x2="20" y2="40"/><line x1="60" y1="40" x2="66" y2="40"/><line x1="21" y1="21" x2="26" y2="26"/><line x1="54" y1="54" x2="59" y2="59"/><line x1="59" y1="21" x2="54" y2="26"/><line x1="26" y1="54" x2="21" y2="59"/></g>'
    },
    moon: {
      bg: "#EEF2FF",
      draw: '<path d="M48 18 A20 20 0 1 0 62 52 A16 16 0 1 1 48 18 Z" fill="#4F46E5"/><circle cx="56" cy="26" r="2.5" fill="#F59E0B"/><circle cx="62" cy="36" r="2" fill="#F59E0B"/>'
    },
    star: {
      bg: "#FEF3C7",
      draw: '<polygon points="40,14 47,30 65,32 51,44 55,62 40,53 25,62 29,44 15,32 33,30" fill="#F59E0B"/>'
    },
    rain: {
      bg: "#E0F2FE",
      draw: '<path d="M24 42 A11 11 0 0 1 32 22 A14 14 0 0 1 58 26 A9 9 0 0 1 56 42 Z" fill="#64748B"/><line x1="30" y1="48" x2="26" y2="59" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/><line x1="42" y1="48" x2="38" y2="59" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/><line x1="54" y1="48" x2="50" y2="59" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>'
    },
    umbrella: {
      bg: "#E0F2FE",
      draw: '<path d="M16 42 A24 24 0 0 1 64 42 Z" fill="#0284C7"/><path d="M40 18 V56 A5 5 0 0 1 30 56" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" fill="none"/>'
    },
    cloud: {
      bg: "#F1F5F9",
      draw: '<path d="M22 50 A12 12 0 0 1 31 28 A15 15 0 0 1 60 32 A10 10 0 0 1 58 50 Z" fill="#64748B"/>'
    },
    fire: {
      bg: "#FFEDD5",
      draw: '<path d="M42 14 C48 26 58 33 58 46 A18 18 0 0 1 22 46 C22 35 30 28 33 22 C35 28 39 29 42 14 Z" fill="#EA580C"/><path d="M40 34 C44 40 48 44 48 50 A8 8 0 0 1 32 50 C32 44 36 40 40 34 Z" fill="#FDE047"/>'
    },
    thermometer: {
      bg: "#FEE2E2",
      draw: '<rect x="34" y="14" width="12" height="36" rx="6" fill="#FFF" stroke="#64748B" stroke-width="2.5"/><circle cx="40" cy="54" r="10" fill="#EF4444"/><rect x="37" y="28" width="6" height="24" rx="3" fill="#EF4444"/>'
    },
    tree: {
      bg: "#DCFCE7",
      draw: '<rect x="36" y="46" width="8" height="18" rx="2" fill="#92400E"/><circle cx="40" cy="34" r="16" fill="#16A34A"/><circle cx="29" cy="40" r="10" fill="#22C55E"/><circle cx="51" cy="40" r="10" fill="#22C55E"/>'
    },
    flower: {
      bg: "#FCE7F3",
      draw: '<rect x="38.5" y="42" width="3" height="22" fill="#16A34A"/><circle cx="40" cy="22" r="7" fill="#EC4899"/><circle cx="51" cy="31" r="7" fill="#EC4899"/><circle cx="47" cy="42" r="7" fill="#EC4899"/><circle cx="33" cy="42" r="7" fill="#EC4899"/><circle cx="29" cy="31" r="7" fill="#EC4899"/><circle cx="40" cy="33" r="6" fill="#FACC15"/>'
    },
    mountain: {
      bg: "#E0E7FF",
      draw: '<polygon points="14,60 36,22 58,60" fill="#4F46E5"/><polygon points="36,60 52,32 68,60" fill="#6366F1"/><polygon points="36,22 30,33 36,31 42,33" fill="#FFF"/>'
    },
    river: {
      bg: "#CCFBF1",
      draw: '<path d="M14 30 Q28 22 40 30 T66 30" stroke="#0D9488" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M14 44 Q28 36 40 44 T66 44" stroke="#14B8A6" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M14 58 Q28 50 40 58 T66 58" stroke="#2DD4BF" stroke-width="5" stroke-linecap="round" fill="none"/>'
    },
    dog: {
      bg: "#FEF3C7",
      draw: '<ellipse cx="23" cy="34" rx="6" ry="12" transform="rotate(-15 23 34)" fill="#92400E"/><ellipse cx="57" cy="34" rx="6" ry="12" transform="rotate(15 57 34)" fill="#92400E"/><circle cx="40" cy="40" r="16" fill="#D97706"/><circle cx="34" cy="37" r="2.5" fill="#1E293B"/><circle cx="46" cy="37" r="2.5" fill="#1E293B"/><ellipse cx="40" cy="45" rx="4" ry="3" fill="#1E293B"/>'
    },
    cat: {
      bg: "#F3E8FF",
      draw: '<polygon points="22,36 24,18 36,28" fill="#7C3AED"/><polygon points="58,36 56,18 44,28" fill="#7C3AED"/><circle cx="40" cy="42" r="16" fill="#8B5CF6"/><circle cx="34" cy="39" r="2.5" fill="#FFF"/><circle cx="46" cy="39" r="2.5" fill="#FFF"/><polygon points="37,45 43,45 40,48" fill="#F472B6"/>'
    },
    airplane: {
      bg: "#E0F2FE",
      draw: '<path d="M16 44 L34 38 L38 18 L44 18 L44 36 L62 34 L66 39 L44 45 L44 57 L48 61 L35 61 L38 57 L36 45 L16 49 Z" fill="#0284C7"/>'
    },
    car: {
      bg: "#FEE2E2",
      draw: '<path d="M18 44 L24 30 H54 L62 44 H66 V55 H14 V44 Z" fill="#DC2626"/><rect x="27" y="34" width="24" height="10" rx="2" fill="#BAE6FD"/><circle cx="26" cy="56" r="6" fill="#1E293B"/><circle cx="54" cy="56" r="6" fill="#1E293B"/>'
    },
    bus: {
      bg: "#FEF3C7",
      draw: '<rect x="18" y="20" width="44" height="36" rx="6" fill="#F59E0B"/><rect x="23" y="26" width="34" height="14" rx="2" fill="#E0F2FE"/><circle cx="27" cy="58" r="5" fill="#1E293B"/><circle cx="53" cy="58" r="5" fill="#1E293B"/>'
    },
    train: {
      bg: "#E0E7FF",
      draw: '<rect x="22" y="16" width="36" height="40" rx="8" fill="#4F46E5"/><rect x="27" y="22" width="26" height="14" rx="3" fill="#BAE6FD"/><circle cx="29" cy="46" r="3.5" fill="#FDE047"/><circle cx="51" cy="46" r="3.5" fill="#FDE047"/><path d="M24 62 L30 56 M56 62 L50 56" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>'
    },
    bicycle: {
      bg: "#DCFCE7",
      draw: '<circle cx="23" cy="50" r="10" stroke="#16A34A" stroke-width="3.5" fill="none"/><circle cx="57" cy="50" r="10" stroke="#16A34A" stroke-width="3.5" fill="none"/><path d="M23 50 L37 34 H49 L57 50 M37 34 L42 50 L23 50" stroke="#15803D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
    },
    motorbike: {
      bg: "#FFEDD5",
      draw: '<circle cx="23" cy="52" r="9" fill="#1E293B"/><circle cx="57" cy="52" r="9" fill="#1E293B"/><circle cx="23" cy="52" r="4" fill="#CBD5E1"/><circle cx="57" cy="52" r="4" fill="#CBD5E1"/><path d="M24 44 L36 34 H48 L56 44 H42 L34 50 H24 Z" fill="#EA580C"/><path d="M48 34 L53 26 H58" stroke="#334155" stroke-width="3.5" stroke-linecap="round" fill="none"/>'
    },
    helmet: {
      bg: "#FEF3C7",
      draw: '<path d="M18 46 A22 22 0 0 1 62 46 Z" fill="#F59E0B"/><rect x="15" y="45" width="50" height="7" rx="3.5" fill="#B45309"/><rect x="36" y="23" width="8" height="22" rx="3" fill="#FDE68A"/>'
    },
    boat: {
      bg: "#E0F2FE",
      draw: '<polygon points="40,16 40,46 58,46" fill="#0EA5E9"/><path d="M16 48 H64 L56 60 H24 Z" fill="#0369A1"/>'
    },
    map: {
      bg: "#ECFDF5",
      draw: '<polygon points="14,22 31,16 49,24 66,18 66,58 49,64 31,56 14,62" fill="#10B981" opacity="0.25" stroke="#059669" stroke-width="2.5"/><circle cx="40" cy="36" r="6" fill="#EF4444"/><path d="M40 42 L40 50" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>'
    },
    compass: {
      bg: "#ECFDF5",
      draw: '<circle cx="40" cy="40" r="22" fill="#FFF" stroke="#059669" stroke-width="3"/><polygon points="40,23 46,40 40,37 34,40" fill="#EF4444"/><polygon points="40,57 46,40 40,43 34,40" fill="#059669"/>'
    },
    ticket: {
      bg: "#FEF3C7",
      draw: '<rect x="14" y="26" width="52" height="28" rx="5" fill="#F59E0B"/><line x1="48" y1="26" x2="48" y2="54" stroke="#FFF" stroke-width="2.5" stroke-dasharray="4 3"/><rect x="20" y="34" width="20" height="4" rx="2" fill="#FFF"/><rect x="20" y="42" width="14" height="4" rx="2" fill="#FEF3C7"/>'
    },
    passport: {
      bg: "#DBEAFE",
      draw: '<rect x="22" y="15" width="36" height="50" rx="5" fill="#1E3A8A"/><circle cx="40" cy="36" r="10" stroke="#93C5FD" stroke-width="2" fill="none"/><line x1="30" y1="36" x2="50" y2="36" stroke="#93C5FD" stroke-width="1.8"/><ellipse cx="40" cy="36" rx="5" ry="10" stroke="#93C5FD" stroke-width="1.8" fill="none"/><rect x="30" y="53" width="20" height="3.5" rx="1.5" fill="#FDE047"/>'
    },
    suitcase: {
      bg: "#FFEDD5",
      draw: '<path d="M32 24 V18 A4 4 0 0 1 36 14 H44 A4 4 0 0 1 48 18 V24" stroke="#9A3412" stroke-width="3.5" fill="none"/><rect x="22" y="24" width="36" height="38" rx="6" fill="#EA580C"/><line x1="32" y1="28" x2="32" y2="58" stroke="#FDBA74" stroke-width="2.5"/><line x1="48" y1="28" x2="48" y2="58" stroke="#FDBA74" stroke-width="2.5"/><circle cx="29" cy="64" r="3" fill="#334155"/><circle cx="51" cy="64" r="3" fill="#334155"/>'
    },
    temple: {
      bg: "#FEF3C7",
      draw: '<polygon points="40,12 24,34 56,34" fill="#D97706"/><polygon points="40,22 18,44 62,44" fill="#F59E0B"/><rect x="24" y="44" width="32" height="18" fill="#FFF" stroke="#D97706" stroke-width="2"/><rect x="35" y="50" width="10" height="12" rx="2" fill="#B45309"/>'
    },
    trash: {
      bg: "#F1F5F9",
      draw: '<rect x="27" y="29" width="26" height="31" rx="4" fill="#64748B"/><rect x="23" y="23" width="34" height="5" rx="2.5" fill="#475569"/><rect x="34" y="18" width="12" height="5" rx="2" fill="#475569"/><line x1="34" y1="36" x2="34" y2="53" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/><line x1="40" y1="36" x2="40" y2="53" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/><line x1="46" y1="36" x2="46" y2="53" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>'
    },
    house: {
      bg: "#FEF3C7",
      draw: '<polygon points="14,40 40,16 66,40" fill="#DC2626"/><rect x="21" y="38" width="38" height="26" rx="2" fill="#F59E0B"/><rect x="34" y="47" width="12" height="17" rx="2" fill="#78350F"/>'
    },
    door: {
      bg: "#FFEDD5",
      draw: '<rect x="24" y="15" width="32" height="50" rx="3" fill="#B45309"/><rect x="29" y="21" width="22" height="16" rx="2" fill="#D97706"/><circle cx="49" cy="43" r="3" fill="#FDE047"/>'
    },
    building: {
      bg: "#E2E8F0",
      draw: '<rect x="22" y="18" width="36" height="44" rx="3" fill="#475569"/><rect x="28" y="24" width="6" height="6" fill="#FDE047"/><rect x="37" y="24" width="6" height="6" fill="#FDE047"/><rect x="46" y="24" width="6" height="6" fill="#BAE6FD"/><rect x="28" y="34" width="6" height="6" fill="#BAE6FD"/><rect x="37" y="34" width="6" height="6" fill="#FDE047"/><rect x="46" y="34" width="6" height="6" fill="#BAE6FD"/><rect x="35" y="48" width="10" height="14" fill="#1E293B"/>'
    },
    bed: {
      bg: "#EDE9FE",
      draw: '<rect x="14" y="40" width="52" height="14" rx="3" fill="#7C3AED"/><rect x="14" y="30" width="6" height="32" rx="2" fill="#5B21B6"/><rect x="60" y="40" width="6" height="22" rx="2" fill="#5B21B6"/><rect x="22" y="33" width="14" height="7" rx="3" fill="#DDD6FE"/>'
    },
    chair: {
      bg: "#FFEDD5",
      draw: '<rect x="26" y="18" width="28" height="22" rx="4" fill="#D97706"/><rect x="22" y="40" width="36" height="6" rx="2" fill="#B45309"/><line x1="27" y1="46" x2="27" y2="62" stroke="#92400E" stroke-width="4" stroke-linecap="round"/><line x1="53" y1="46" x2="53" y2="62" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>'
    },
    clock: {
      bg: "#E0E7FF",
      draw: '<circle cx="40" cy="40" r="22" fill="#FFF" stroke="#4F46E5" stroke-width="4"/><line x1="40" y1="40" x2="40" y2="26" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/><line x1="40" y1="40" x2="51" y2="44" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="40" r="3" fill="#1E293B"/>'
    },
    hourglass: {
      bg: "#FEF3C7",
      draw: '<rect x="24" y="16" width="32" height="5" rx="2" fill="#92400E"/><rect x="24" y="59" width="32" height="5" rx="2" fill="#92400E"/><path d="M28 21 H52 L42 40 L52 59 H28 L38 40 Z" fill="#FFF" stroke="#D97706" stroke-width="2.5"/><polygon points="32,57 48,57 40,46" fill="#F59E0B"/>'
    },
    calendar: {
      bg: "#E0E7FF",
      draw: '<rect x="18" y="22" width="44" height="40" rx="6" fill="#FFF" stroke="#4F46E5" stroke-width="2.5"/><rect x="18" y="22" width="44" height="12" rx="5" fill="#4F46E5"/><line x1="29" y1="17" x2="29" y2="26" stroke="#312E81" stroke-width="3.5" stroke-linecap="round"/><line x1="51" y1="17" x2="51" y2="26" stroke="#312E81" stroke-width="3.5" stroke-linecap="round"/><circle cx="31" cy="44" r="3" fill="#6366F1"/><circle cx="40" cy="44" r="3" fill="#6366F1"/><circle cx="49" cy="44" r="3" fill="#EF4444"/><circle cx="31" cy="53" r="3" fill="#6366F1"/><circle cx="40" cy="53" r="3" fill="#6366F1"/>'
    },
    key: {
      bg: "#FEF9C3",
      draw: '<circle cx="28" cy="40" r="11" stroke="#CA8A04" stroke-width="4.5" fill="none"/><line x1="39" y1="40" x2="64" y2="40" stroke="#CA8A04" stroke-width="4.5" stroke-linecap="round"/><line x1="54" y1="40" x2="54" y2="49" stroke="#CA8A04" stroke-width="4" stroke-linecap="round"/><line x1="62" y1="40" x2="62" y2="47" stroke="#CA8A04" stroke-width="4" stroke-linecap="round"/>'
    },
    lock: {
      bg: "#E2E8F0",
      draw: '<path d="M29 36 V28 A11 11 0 0 1 51 28 V36" stroke="#475569" stroke-width="4.5" fill="none"/><rect x="22" y="35" width="36" height="26" rx="5" fill="#0F766E"/><circle cx="40" cy="46" r="3.5" fill="#FFF"/><rect x="38.5" y="47" width="3" height="7" fill="#FFF"/>'
    },
    phone: {
      bg: "#E0F2FE",
      draw: '<rect x="25" y="14" width="30" height="52" rx="6" fill="#1E293B"/><rect x="28" y="20" width="24" height="36" rx="2" fill="#38BDF8"/><circle cx="40" cy="61" r="2.5" fill="#94A3B8"/>'
    },
    battery: {
      bg: "#DCFCE7",
      draw: '<rect x="16" y="27" width="44" height="26" rx="5" fill="#FFF" stroke="#16A34A" stroke-width="3"/><rect x="60" y="34" width="5" height="12" rx="2" fill="#16A34A"/><rect x="21" y="32" width="28" height="16" rx="2.5" fill="#22C55E"/>'
    },
    laptop: {
      bg: "#EEF2FF",
      draw: '<rect x="18" y="20" width="44" height="30" rx="4" fill="#334155"/><rect x="22" y="24" width="36" height="22" fill="#60A5FA"/><path d="M12 52 H68 L64 59 H16 Z" fill="#64748B"/>'
    },
    wifi: {
      bg: "#E0F2FE",
      draw: '<path d="M18 34 A30 30 0 0 1 62 34" stroke="#0284C7" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M26 43 A20 20 0 0 1 54 43" stroke="#0284C7" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M33 52 A10 10 0 0 1 47 52" stroke="#0284C7" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="40" cy="60" r="3.5" fill="#0284C7"/>'
    },
    book: {
      bg: "#DCFCE7",
      draw: '<path d="M16 20 H38 A4 4 0 0 1 40 24 V60 A4 4 0 0 0 36 58 H16 Z" fill="#16A34A"/><path d="M64 20 H42 A4 4 0 0 0 40 24 V60 A4 4 0 0 1 44 58 H64 Z" fill="#22C55E"/>'
    },
    gradcap: {
      bg: "#EEF2FF",
      draw: '<polygon points="40,20 14,33 40,46 66,33" fill="#3730A3"/><path d="M24 38 V50 C24 55 56 55 56 50 V38" fill="#4F46E5"/><line x1="60" y1="36" x2="60" y2="54" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>'
    },
    document: {
      bg: "#F1F5F9",
      draw: '<path d="M22 15 H46 L58 27 V65 H22 Z" fill="#FFF" stroke="#475569" stroke-width="2.5"/><path d="M46 15 V27 H58" fill="#CBD5E1"/><line x1="29" y1="36" x2="51" y2="36" stroke="#64748B" stroke-width="3" stroke-linecap="round"/><line x1="29" y1="45" x2="51" y2="45" stroke="#64748B" stroke-width="3" stroke-linecap="round"/><line x1="29" y1="54" x2="43" y2="54" stroke="#64748B" stroke-width="3" stroke-linecap="round"/>'
    },
    briefcase: {
      bg: "#FFEDD5",
      draw: '<path d="M32 26 V20 A3 3 0 0 1 35 17 H45 A3 3 0 0 1 48 20 V26" stroke="#78350F" stroke-width="3.5" fill="none"/><rect x="16" y="26" width="48" height="34" rx="6" fill="#92400E"/><rect x="35" y="38" width="10" height="7" rx="2" fill="#FDE047"/>'
    },
    pen: {
      bg: "#FEF3C7",
      draw: '<path d="M52 16 L64 28 L30 62 L16 64 L18 50 Z" fill="#F59E0B"/><path d="M46 22 L58 34" stroke="#FFF" stroke-width="3"/>'
    },
    money: {
      bg: "#DCFCE7",
      draw: '<rect x="14" y="24" width="52" height="32" rx="5" fill="#16A34A"/><circle cx="40" cy="40" r="9" fill="#86EFAC"/><circle cx="22" cy="40" r="3" fill="#86EFAC"/><circle cx="58" cy="40" r="3" fill="#86EFAC"/>'
    },
    card: {
      bg: "#E0E7FF",
      draw: '<rect x="14" y="24" width="52" height="32" rx="5" fill="#4F46E5"/><rect x="14" y="31" width="52" height="7" fill="#1E1B4B"/><rect x="20" y="44" width="12" height="6" rx="1.5" fill="#FBBF24"/>'
    },
    tag: {
      bg: "#FEE2E2",
      draw: '<path d="M18 18 H40 L63 41 L41 63 L18 40 Z" fill="#EF4444"/><circle cx="30" cy="30" r="4" fill="#FFF"/>'
    },
    bag: {
      bg: "#FCE7F3",
      draw: '<path d="M28 28 V24 A12 12 0 0 1 52 24 V28" stroke="#DB2777" stroke-width="4" fill="none"/><rect x="18" y="28" width="44" height="34" rx="6" fill="#EC4899"/>'
    },
    gift: {
      bg: "#FDF2F8",
      draw: '<rect x="20" y="32" width="40" height="28" rx="4" fill="#EC4899"/><rect x="17" y="26" width="46" height="9" rx="3" fill="#DB2777"/><rect x="37" y="26" width="6" height="34" fill="#FDE047"/><path d="M40 26 C32 17 26 23 35 26 M40 26 C48 17 54 23 45 26" stroke="#FACC15" stroke-width="3" fill="none"/>'
    },
    shirt: {
      bg: "#E0F2FE",
      draw: '<path d="M26 20 L14 30 L21 39 L26 34 V60 H54 V34 L59 39 L66 30 L54 20 L46 24 H34 Z" fill="#0284C7"/>'
    },
    pants: {
      bg: "#DBEAFE",
      draw: '<path d="M24 18 H56 L58 62 H44 L40 38 L36 62 H22 Z" fill="#1D4ED8"/><line x1="24" y1="25" x2="56" y2="25" stroke="#93C5FD" stroke-width="2.5"/>'
    },
    shoe: {
      bg: "#FEE2E2",
      draw: '<path d="M16 48 V32 L28 32 L38 42 H58 C63 42 66 46 66 51 V55 H16 Z" fill="#DC2626"/><rect x="16" y="53" width="50" height="5" rx="2" fill="#FFF"/>'
    },
    hat: {
      bg: "#FEF3C7",
      draw: '<path d="M22 44 A18 18 0 0 1 58 44 Z" fill="#D97706"/><ellipse cx="40" cy="46" rx="26" ry="6" fill="#92400E"/>'
    },
    glasses: {
      bg: "#F1F5F9",
      draw: '<circle cx="26" cy="42" r="11" fill="#BAE6FD" stroke="#1E293B" stroke-width="3.5"/><circle cx="54" cy="42" r="11" fill="#BAE6FD" stroke="#1E293B" stroke-width="3.5"/><path d="M37 42 H43" stroke="#1E293B" stroke-width="3.5"/>'
    },
    towel: {
      bg: "#CCFBF1",
      draw: '<line x1="16" y1="22" x2="64" y2="22" stroke="#475569" stroke-width="4" stroke-linecap="round"/><rect x="24" y="22" width="32" height="40" rx="4" fill="#14B8A6"/><line x1="24" y1="52" x2="56" y2="52" stroke="#CCFBF1" stroke-width="3"/>'
    },
    hospital: {
      bg: "#FEE2E2",
      draw: '<rect x="18" y="20" width="44" height="44" rx="6" fill="#FFF" stroke="#EF4444" stroke-width="3"/><rect x="35" y="29" width="10" height="26" rx="2" fill="#EF4444"/><rect x="27" y="37" width="26" height="10" rx="2" fill="#EF4444"/>'
    },
    medicine: {
      bg: "#CCFBF1",
      draw: '<g transform="rotate(-40 40 40)"><rect x="22" y="31" width="36" height="18" rx="9" fill="#0D9488"/><path d="M40 31 H49 A9 9 0 0 1 49 49 H40 Z" fill="#F43F5E"/></g>'
    },
    tooth: {
      bg: "#E0F2FE",
      draw: '<path d="M26 22 C20 28 22 44 26 58 C28 63 34 62 36 52 L40 46 L44 52 C46 62 52 63 54 58 C58 44 60 28 54 22 C49 18 43 22 40 24 C37 22 31 18 26 22 Z" fill="#FFF" stroke="#0284C7" stroke-width="2.5"/>'
    },
    heart: {
      bg: "#FFE4E6",
      draw: '<path d="M40 60 L20 41 A12 12 0 0 1 40 26 A12 12 0 0 1 60 41 Z" fill="#E11D48"/>'
    },
    music: {
      bg: "#F3E8FF",
      draw: '<path d="M32 52 V22 L58 17 V47" stroke="#7C3AED" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="27" cy="53" r="6" fill="#7C3AED"/><circle cx="53" cy="48" r="6" fill="#7C3AED"/>'
    },
    microphone: {
      bg: "#EDE9FE",
      draw: '<rect x="33" y="16" width="14" height="26" rx="7" fill="#6D28D9"/><path d="M24 36 A16 16 0 0 0 56 36" stroke="#4C1D95" stroke-width="3.5" fill="none" stroke-linecap="round"/><line x1="40" y1="52" x2="40" y2="62" stroke="#4C1D95" stroke-width="3.5"/><line x1="30" y1="62" x2="50" y2="62" stroke="#4C1D95" stroke-width="3.5" stroke-linecap="round"/>'
    },
    headphones: {
      bg: "#E0E7FF",
      draw: '<path d="M20 44 V38 A20 20 0 0 1 60 38 V44" stroke="#4F46E5" stroke-width="4.5" fill="none"/><rect x="15" y="40" width="10" height="18" rx="4" fill="#3730A3"/><rect x="55" y="40" width="10" height="18" rx="4" fill="#3730A3"/>'
    },
    camera: {
      bg: "#F1F5F9",
      draw: '<path d="M16 28 H28 L32 21 H48 L52 28 H64 V57 H16 Z" fill="#334155"/><circle cx="40" cy="42" r="10" fill="#38BDF8" stroke="#FFF" stroke-width="2.5"/>'
    },
    sport: {
      bg: "#DCFCE7",
      draw: '<circle cx="40" cy="40" r="20" fill="#FFF" stroke="#1E293B" stroke-width="3"/><polygon points="40,30 49,37 45,48 35,48 31,37" fill="#1E293B"/>'
    },
    trophy: {
      bg: "#FEF3C7",
      draw: '<path d="M26 20 H54 V34 A14 14 0 0 1 26 34 Z" fill="#F59E0B"/><path d="M26 24 H18 A6 6 0 0 0 18 36 H26 M54 24 H62 A6 6 0 0 1 62 36 H54" stroke="#D97706" stroke-width="3" fill="none"/><rect x="37" y="47" width="6" height="9" fill="#D97706"/><rect x="29" y="56" width="22" height="6" rx="2" fill="#B45309"/>'
    },
    chart: {
      bg: "#ECFDF5",
      draw: '<rect x="18" y="44" width="10" height="16" rx="2" fill="#10B981"/><rect x="35" y="32" width="10" height="28" rx="2" fill="#059669"/><rect x="52" y="20" width="10" height="40" rx="2" fill="#0F766E"/>'
    },
    people: {
      bg: "#E0E7FF",
      draw: '<circle cx="31" cy="29" r="8" fill="#4F46E5"/><path d="M17 58 C17 45 45 45 45 58 Z" fill="#4F46E5"/><circle cx="51" cy="31" r="7" fill="#0EA5E9"/><path d="M39 58 C39 47 63 47 63 58 Z" fill="#0EA5E9"/>'
    },
    chat: {
      bg: "#E0F2FE",
      draw: '<path d="M16 22 H64 V50 H34 L22 60 V50 H16 Z" rx="6" fill="#0284C7"/><circle cx="30" cy="36" r="3" fill="#FFF"/><circle cx="40" cy="36" r="3" fill="#FFF"/><circle cx="50" cy="36" r="3" fill="#FFF"/>'
    },
    shield: {
      bg: "#FEE2E2",
      draw: '<path d="M40 16 L60 24 V40 C60 52 50 61 40 65 C30 61 20 52 20 40 V24 Z" fill="#DC2626"/><path d="M33 40 L38 45 L48 33" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
    },
    globe: {
      bg: "#CCFBF1",
      draw: '<circle cx="40" cy="40" r="21" fill="#0EA5E9"/><ellipse cx="40" cy="40" rx="10" ry="21" stroke="#BAE6FD" stroke-width="2" fill="none"/><line x1="19" y1="40" x2="61" y2="40" stroke="#BAE6FD" stroke-width="2"/><path d="M27 28 Q35 24 38 33 T48 44" stroke="#22C55E" stroke-width="6" stroke-linecap="round" fill="none"/>'
    },
    gear: {
      bg: "#F1F5F9",
      draw: '<circle cx="40" cy="40" r="14" stroke="#475569" stroke-width="8" stroke-dasharray="7 5" fill="none"/><circle cx="40" cy="40" r="8" fill="#0F766E"/>'
    },
    bulb: {
      bg: "#FEF9C3",
      draw: '<path d="M40 16 A15 15 0 0 0 29 41 L32 49 H48 L51 41 A15 15 0 0 0 40 16 Z" fill="#FACC15"/><rect x="33" y="51" width="14" height="5" rx="2" fill="#64748B"/><rect x="35" y="57" width="10" height="4" rx="2" fill="#475569"/>'
    },
    eye: {
      bg: "#EDE9FE",
      draw: '<path d="M14 40 Q40 20 66 40 Q40 60 14 40 Z" fill="#FFF" stroke="#6D28D9" stroke-width="3"/><circle cx="40" cy="40" r="9" fill="#7C3AED"/><circle cx="40" cy="40" r="4" fill="#1E1B4B"/>'
    },
    scale: {
      bg: "#E0E7FF",
      draw: '<line x1="40" y1="18" x2="40" y2="60" stroke="#3730A3" stroke-width="3.5"/><line x1="20" y1="26" x2="60" y2="26" stroke="#3730A3" stroke-width="3.5" stroke-linecap="round"/><path d="M20 26 L14 42 H26 Z M60 26 L54 42 H66 Z" fill="#6366F1"/><rect x="28" y="58" width="24" height="5" rx="2" fill="#3730A3"/>'
    },
    smile: {
      bg: "#FEF3C7",
      draw: '<circle cx="40" cy="40" r="22" fill="#FBBF24"/><circle cx="32" cy="35" r="2.8" fill="#78350F"/><circle cx="48" cy="35" r="2.8" fill="#78350F"/><path d="M30 45 Q40 55 50 45" stroke="#78350F" stroke-width="3.2" fill="none" stroke-linecap="round"/>'
    },
    sad: {
      bg: "#E0F2FE",
      draw: '<circle cx="40" cy="40" r="22" fill="#93C5FD"/><circle cx="32" cy="36" r="2.6" fill="#1E3A8A"/><circle cx="48" cy="36" r="2.6" fill="#1E3A8A"/><path d="M31 50 Q40 42 49 50" stroke="#1E3A8A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M51 42 C51 42 54 47 54 49 A3 3 0 0 1 48 49 C48 47 51 42 51 42 Z" fill="#0284C7"/>'
    },
    run: {
      bg: "#DCFCE7",
      draw: '<circle cx="46" cy="21" r="6" fill="#0F766E"/><path d="M43 28 L37 42 L26 56 M37 42 L49 48 L53 60 M32 34 L43 32 L54 37" stroke="#0F766E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
    },
    hand: {
      bg: "#FFEDD5",
      draw: '<path d="M27 42 V27 A3 3 0 0 1 33 27 V38 M33 38 V21 A3 3 0 0 1 39 21 V38 M39 38 V23 A3 3 0 0 1 45 23 V38 M45 38 V27 A3 3 0 0 1 51 27 V46 C51 56 44 62 36 62 C29 62 24 56 24 48 V41" fill="#FB923C" stroke="#C2410C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    thanks: {
      bg: "#E6F4F1",
      draw: '<path d="M40 20 L31 46 H40 Z" fill="#0F766E"/><path d="M40 20 L49 46 H40 Z" fill="#14B8A6"/><rect x="33" y="46" width="14" height="10" rx="4" fill="#F59E0B"/><path d="M23 30 Q18 24 24 20 M57 30 Q62 24 56 20 M40 12 V16" stroke="#0F766E" stroke-width="2.5" stroke-linecap="round" fill="none"/>'
    },
    ear: {
      bg: "#FCE7F3",
      draw: '<path d="M33 26 C33 17 50 16 52 28 C54 38 45 43 44 51 C43 57 35 61 31 56" fill="none" stroke="#DB2777" stroke-width="4.5" stroke-linecap="round"/><path d="M37 29 C43 27 46 34 40 39" fill="none" stroke="#DB2777" stroke-width="3" stroke-linecap="round"/>'
    },
    megaphone: {
      bg: "#FEF2F2",
      draw: '<path d="M20 34 L49 22 V56 L20 44 Z" fill="#EF4444"/><rect x="16" y="34" width="6" height="10" rx="2" fill="#991B1B"/><path d="M26 46 L30 58" stroke="#991B1B" stroke-width="4.5" stroke-linecap="round"/><path d="M55 32 Q61 39 55 46" stroke="#F97316" stroke-width="3" fill="none" stroke-linecap="round"/>'
    },
    palette: {
      bg: "#FEF9C3",
      draw: '<path d="M40 18 C54 18 62 28 60 40 C58 47 50 47 47 50 C44 53 47 60 39 60 C25 60 18 50 18 39 C18 26 27 18 40 18 Z" fill="#FDE68A" stroke="#D97706" stroke-width="2"/><circle cx="31" cy="31" r="3.5" fill="#EF4444"/><circle cx="43" cy="27" r="3.5" fill="#3B82F6"/><circle cx="51" cy="35" r="3.5" fill="#22C55E"/><circle cx="30" cy="44" r="3.5" fill="#A855F7"/>'
    },
    numbers: {
      bg: "#DBEAFE",
      draw: '<rect x="17" y="19" width="46" height="42" rx="8" fill="#2563EB"/><text x="40" y="47" text-anchor="middle" font-size="22" font-weight="900" fill="#FFF" font-family="Nunito,sans-serif">123</text>'
    },
    arrowUp: {
      bg: "#DCFCE7",
      draw: '<circle cx="40" cy="40" r="22" fill="#16A34A"/><path d="M40 24 L52 37 H44 V55 H36 V37 H28 Z" fill="#FFF"/>'
    },
    arrowDown: {
      bg: "#FEE2E2",
      draw: '<circle cx="40" cy="40" r="22" fill="#DC2626"/><path d="M40 56 L52 43 H44 V25 H36 V43 H28 Z" fill="#FFF"/>'
    },
    crown: {
      bg: "#FEF3C7",
      draw: '<path d="M18 54 L16 28 L29 38 L40 22 L51 38 L64 28 L62 54 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2" stroke-linejoin="round"/><rect x="18" y="54" width="44" height="6" rx="2" fill="#D97706"/>'
    },
    rocket: {
      bg: "#EDE9FE",
      draw: '<path d="M40 14 C50 24 52 38 48 50 H32 C28 38 30 24 40 14 Z" fill="#6366F1"/><circle cx="40" cy="33" r="5" fill="#E0F2FE"/><path d="M32 42 L22 50 L30 50 Z M48 42 L58 50 L50 50 Z" fill="#EF4444"/><path d="M36 52 L40 64 L44 52 Z" fill="#F97316"/>'
    },
    check: {
      bg: "#DCFCE7",
      draw: '<circle cx="40" cy="40" r="22" fill="#22C55E"/><path d="M29 40 L37 48 L52 32" stroke="#FFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
    }
  };

  // STRICT semantic keyword rules — an icon ONLY matches when the drawing literally depicts the word!
  var KEYWORD_RULES = [
    ["passport", /\b(passport|visa)\b|护照|签证|พาสปอร์ต|หนังสือเดินทาง|วีซ่า/i],
    ["suitcase", /\b(suitcase|luggage|baggage)\b|行李|กระเป๋าเดินทาง|สัมภาระ/i],
    ["umbrella", /\b(umbrella)\b|雨伞|ร่มกันฝน|กางร่ม/i],
    ["helmet", /\b(helmet|hard hat)\b|หมวกกันน็อก|หมวกนิรภัย/i],
    ["motorbike", /\b(motorbike|motorcycle|scooter|tuk-?tuk)\b|มอเตอร์ไซค์|รถจักรยานยนต์/i],
    ["glasses", /\b(glasses|eyeglasses|sunglasses)\b|แว่นตา|แว่นกันแดด/i],
    ["towel", /\b(towel|laundry)\b|ผ้าเช็ดตัว|ซักผ้า/i],
    ["shoe", /\b(shoe|shoes|sneaker|sneakers|boot|boots|sandal|slipper)\b|รองเท้า/i],
    ["hat", /\b(hat|cap)\b|หมวก(?!กันน็อก|นิรภัย)/i],
    ["pants", /\b(pants|trousers|jeans|shorts|skirt)\b|กางเกง|กระโปรง/i],
    ["bread", /\b(bread|toast|sandwich|bakery|croissant)\b|ขนมปัง|แซนด์วิช/i],
    ["salad", /\b(salad|vegetable|vegetables|broccoli|lettuce|spinach|herb)\b|ผัก|สลัด/i],
    ["egg", /\b(egg|eggs|omelette)\b|ไข่ไก่|ไข่ต้ม|ไข่ดาว/i],
    ["meat", /\b(meat|beef|pork|chicken|steak)\b|เนื้อสัตว์|เนื้อวัว|เนื้อหมู|เนื้อไก่/i],
    ["fish", /\b(fish|salmon|shrimp|seafood)\b|ปลา|อาหารทะเล/i],
    ["noodle", /\b(noodle|noodles|ramen|pasta|spaghetti|soup)\b|面条|ก๋วยเตี๋ยว|บะหมี่|ซุป/i],
    ["icecream", /\b(ice cream|gelato)\b|ไอศกรีม/i],
    ["water", /\b(water|thirsty|bottle|ice|juice|soda|drink)\b|水|热水|冰水|น้ำดื่ม|ขวดน้ำ|กระหาย|เครื่องดื่ม|ดื่มน้ำ/i],
    ["coffee", /\b(coffee|espresso|latte|cafe)\b|咖啡|กาแฟ|คาเฟ่/i],
    ["tea", /\b(tea|matcha)\b|茶|奶茶|น้ำชา|ชาเขียว|ชานม/i],
    ["rice", /\b(rice|sticky rice|porridge)\b|米饭|ข้าวสวย|ข้าวเหนียว|ข้าวต้ม/i],
    ["fruit", /\b(fruit|apple|mango|banana|orange|grape|strawberry)\b|水果|ผลไม้|แอปเปิล|มะม่วง|กล้วย|ส้ม/i],
    ["cake", /\b(cake|dessert|pastry|cupcake)\b|เค้ก|ของหวาน/i],
    ["food", /\b(food|meal|breakfast|lunch|dinner|eat|restaurant|kitchen|cook|chef|menu|plate|dish)\b|菜单|餐厅|吃|อาหาร|กิน|มื้อ|ร้านอาหาร|ครัว|ปรุงอาหาร/i],
    ["temple", /\b(temple|pagoda|shrine)\b|วัด|เจดีย์/i],
    ["gradcap", /\b(university|college|graduate|graduation|degree|diploma|scholarship)\b|มหาวิทยาลัย|จบการศึกษา|ปริญญา/i],
    ["document", /\b(document|contract|resume|cv|form|report|lease|application|certificate|paperwork)\b|合同|文件|เอกสาร|สัญญา|ใบสมัคร|รายงาน/i],
    ["briefcase", /\b(office|career|profession|job|resume|interview|employer|employee)\b|工作|上班|อาชีพ|สัมภาษณ์งาน|ออฟฟิศ/i],
    ["thermometer", /\b(fever|temperature|thermometer)\b|发烧|温度|เป็นไข้|อุณหภูมิ|ปรอทวัดไข้/i],
    ["tooth", /\b(tooth|teeth|dentist|toothbrush)\b|ฟัน|หมอฟัน|แปรงฟัน/i],
    ["battery", /\b(battery|charger|charge)\b|充电|แบตเตอรี่|สายชาร์จ|ชาร์จไฟ/i],
    ["microphone", /\b(microphone|mic|podcast|karaoke)\b|ไมโครโฟน|คาราโอเกะ/i],
    ["headphones", /\b(headphones|earphones|headset)\b|หูฟัง/i],
    ["tag", /\b(discount|sale|price tag|coupon)\b|ส่วนลด|ลดราคา|ป้ายราคา/i],
    ["hourglass", /\b(delay|wait|deadline|postpone|late)\b|延误|等|ล่าช้า|รอคอย|กำหนดส่ง|มาสาย/i],
    ["door", /\b(door|gate|entrance|exit)\b|ประตู|ทางเข้า|ทางออก/i],
    ["sun", /\b(sun|sunny|sunshine|sunrise|morning|summer)\b|晴天|夏天|早上|太阳|พระอาทิตย์|แดด|ตอนเช้า|ฤดูร้อน/i],
    ["moon", /\b(moon|night|midnight|evening|sleep|dream)\b|晚安|睡觉|晚上|月亮|พระจันทร์|กลางคืน|นอนหลับ|ความฝัน/i],
    ["star", /\b(star|stars|galaxy|constellation)\b|ดวงดาว|กาแล็กซี/i],
    ["rain", /\b(rain|rainy|storm|flood|monsoon|drizzle)\b|下雨|ฝนตก|พายุ|น้ำท่วม/i],
    ["cloud", /\b(cloud|cloudy|sky|fog|mist|wind|weather)\b|天气|刮风|ก้อนเมฆ|ท้องฟ้า|หมอก|สภาพอากาศ/i],
    ["fire", /\b(fire|flame|burn|smoke|spicy)\b|火|辣|เปลวไฟ|ไฟไหม้|ควัน|เผ็ด/i],
    ["tree", /\b(tree|forest|plant|wood|park|garden|leaf|leaves)\b|ต้นไม้|ป่าไม้|พืช|สวนสาธารณะ|ใบไม้/i],
    ["flower", /\b(flower|rose|jasmine|bloom|blossom)\b|ดอกไม้|กุหลาบ|บานสะพรั่ง/i],
    ["mountain", /\b(mountain|hill|peak|hike|camp)\b|山|ภูเขา|ปีนเขา|ตั้งแคมป์/i],
    ["river", /\b(river|ocean|sea|beach|wave|swim|island|lake)\b|แม่น้ำ|ทะเล|ชายหาด|ว่ายน้ำ|เกาะ/i],
    ["dog", /\b(dog|puppy|pet)\b|小狗|สุนัข|หมา|สัตว์เลี้ยง/i],
    ["cat", /\b(cat|kitten)\b|小猫|แมว/i],
    ["airplane", /\b(airplane|plane|airport|flight|fly|airline|boarding)\b|机场|登机牌|เครื่องบิน|สนามบิน|เที่ยวบิน/i],
    ["car", /\b(car|taxi|cab|drive|highway|traffic|parking)\b|出租车|รถยนต์|แท็กซี่|ขับรถ|จราจร|ที่จอดรถ/i],
    ["bus", /\b(bus|van|bus stop)\b|รถเมล์|รถบัส|รถตู้/i],
    ["train", /\b(train|subway|bts|mrt|skytrain|rail|platform)\b|地铁|火车站|รถไฟ|รถไฟฟ้า|ชานชาลา/i],
    ["bicycle", /\b(bicycle|bike|cycle)\b|จักรยาน/i],
    ["boat", /\b(boat|ship|ferry|sail|harbor)\b|เรือ|ท่าเรือ/i],
    ["map", /\b(map|gps|navigation|route|landmark|destination)\b|地图|แผนที่|เส้นทาง/i],
    ["compass", /\b(compass|north|south|east|west|explore)\b|เข็มทิศ|ทิศเหนือ|ทิศใต้|ทิศตะวันออก|ทิศตะวันตก/i],
    ["ticket", /\b(ticket|boarding pass|voucher)\b|门票|ตั๋ว|บัตรเข้าชม/i],
    ["trash", /\b(trash|garbage|waste|rubbish|litter)\b|垃圾|ขยะ|ถังขยะ/i],
    ["house", /\b(house|home|roof|villa)\b|家|บ้าน|หลังคา/i],
    ["building", /\b(building|hotel|tower|mall|apartment|condo|city|skyscraper)\b|酒店|公司|办公室|城市|ตึก|อาคาร|โรงแรม|ห้าง|คอนโด|เมือง/i],
    ["bed", /\b(bed|bedroom|pillow|blanket|nap)\b|床|เตียง|ห้องนอน|หมอน|ผ้าห่ม/i],
    ["chair", /\b(chair|sofa|desk|table|furniture|sit)\b|坐|桌子|เก้าอี้|โซฟา|โต๊ะ|เฟอร์นิเจอร์/i],
    ["clock", /\b(clock|watch|time|hour|minute|second)\b|时间|点|小时|分钟|นาฬิกา|เวลา|ชั่วโมง|นาที/i],
    ["calendar", /\b(calendar|date|week|month|year|schedule|appointment|monday|tuesday|wednesday|thursday|friday|saturday|sunday|today|tomorrow|yesterday)\b|今天|明天|昨天|星期|周末|ปฏิทิน|วันที่|สัปดาห์|เดือน|นัดหมาย|ตารางเวลา|วันนี้|พรุ่งนี้/i],
    ["key", /\b(key|unlock)\b|กุญแจ|ปลดล็อก/i],
    ["lock", /\b(lock|password|security|private)\b|ล็อก|รหัสผ่าน|ความปลอดภัย/i],
    ["phone", /\b(phone|smartphone|mobile|call|app)\b|手机|电话|打电话|โทรศัพท์|มือถือ|โทร/i],
    ["laptop", /\b(computer|laptop|website|software|code|keyboard|email|screen)\b|电脑|邮箱|คอมพิวเตอร์|โน้ตบุ๊ก|เว็บไซต์|อีเมล/i],
    ["wifi", /\b(wifi|wi-fi|internet|network|signal)\b|网络|ไวไฟ|อินเทอร์เน็ต|สัญญาณ/i],
    ["book", /\b(book|read|library|dictionary|textbook|novel|study)\b|学习|书|读|หนังสือ|ห้องสมุด|อ่านหนังสือ/i],
    ["pen", /\b(pen|pencil|write|sign|sketch)\b|写|笔|签名|ปากกา|ดินสอ|เขียน|เซ็นชื่อ/i],
    ["money", /\b(money|cash|baht|dollar|salary|budget|profit|bank|coin|pay|price|cost)\b|钱|多少钱|价格|银行|现金|เงิน|บาท|เงินเดือน|งบประมาณ|กำไร|ธนาคาร|ราคา/i],
    ["card", /\b(credit card|debit card|wallet|receipt|bill|invoice|account)\b|买单|结账|信用卡|บัตรเครดิต|กระเป๋าเงิน|ใบเสร็จ|บิล/i],
    ["bag", /\b(bag|backpack|handbag|shopping|shop|store|market)\b|袋子|商店|包|市场|ถุง|กระเป๋า|ช้อปปิ้ง|ร้านค้า|ตลาด/i],
    ["gift", /\b(gift|present|souvenir|birthday|celebrate)\b|礼物|ของขวัญ|ของฝาก|วันเกิด|ฉลอง/i],
    ["shirt", /\b(shirt|t-shirt|clothes|clothing|dress|coat|jacket|outfit|fashion|wear)\b|衣服|穿|เสื้อ|ชุด|เสื้อผ้า/i],
    ["hospital", /\b(hospital|clinic|doctor|nurse|ambulance)\b|医院|医生|护士|โรงพยาบาล|คลินิก|หมอ|แพทย์|พยาบาล/i],
    ["medicine", /\b(medicine|pill|drug|vitamin|vaccine|pharmacy|sick|pain|headache)\b|吃药|药店|感冒|头疼|肚子疼|生病|ยา|ร้านขายยา|วิตามิน|วัคซีน|ป่วย/i],
    ["heart", /\b(heart|love|romance|crush)\b|爱|หัวใจ|ความรัก/i],
    ["smile", /\b(happy|smile|joy|laugh|glad|cheerful)\b|开心|高兴|มีความสุข|ยิ้ม|ดีใจ|หัวเราะ/i],
    ["sad", /\b(sad|cry|sorry|angry|upset|lonely)\b|对不起|抱歉|生气|难过|เศร้า|ร้องไห้|ขอโทษ|โกรธ/i],
    ["music", /\b(music|song|sing|guitar|piano|concert|band|dance)\b|เพลง|ดนตรี|ร้องเพลง|คอนเสิร์ต|เต้นรำ/i],
    ["camera", /\b(camera|photo|photograph|picture|movie|film|video|cinema)\b|กล้อง|ถ่ายรูป|ภาพยนตร์|วิดีโอ/i],
    ["palette", /\b(color|colour|red|blue|green|yellow|black|white|pink|purple|paint|art)\b|红|白|黑|蓝|绿|黄|สีแดง|สีขาว|สีดำ|สีน้ำเงิน|สีฟ้า|สีเขียว|สีเหลือง|ศิลปะ|วาดรูป/i],
    ["sport", /\b(sport|soccer|football|basketball|tennis|ball|stadium|gym)\b|กีฬา|ฟุตบอล|บาสเกตบอล|ยิม/i],
    ["run", /\b(run|jog|walk|exercise|workout|jump)\b|วิ่ง|เดิน|ออกกำลังกาย|กระโดด/i],
    ["trophy", /\b(win|winner|champion|award|prize|trophy|medal)\b|ชนะ|แชมป์|ถ้วยรางวัล|เหรียญรางวัล/i],
    ["crown", /\b(king|queen|royal|prince|princess)\b|กษัตริย์|ราชินี|ราชา/i],
    ["chart", /\b(chart|graph|stock|invest|investment|economy|sales)\b|กราฟ|หุ้น|ลงทุน|เศรษฐกิจ|ยอดขาย/i],
    ["arrowUp", /\b(increase|grow|rise|up|climb)\b|เพิ่มขึ้น|สูงขึ้น|เติบโต/i],
    ["arrowDown", /\b(decrease|drop|fall|down|reduce)\b|ลดลง|ตกลง/i],
    ["people", /\b(family|friend|friends|team|group|meeting|staff|boss|leader|tourist|guest|crowd|mother|father|sister|brother|parent|child|baby|teacher|student)\b|爸爸|妈妈|哥哥|姐姐|弟弟|妹妹|孩子|爷爷|奶奶|丈夫|妻子|朋友|家人|同事|老板|客户|老师|同学|ครอบครัว|เพื่อน|ทีม|ประชุม|พ่อ|แม่|พี่|น้อง|ลูก|ครู|นักเรียน|ลูกค้า/i],
    ["chat", /\b(chat|message|talk|speak|ask|answer|question|dialogue|conversation)\b|说话|聊天|问|回答|แชท|ข้อความ|พูดคุย|ถาม|ตอบ|สนทนา/i],
    ["megaphone", /\b(announce|announcement|news|broadcast|advert|advertisement|shout)\b|ประกาศ|ข่าวสาร|โฆษณา|ตะโกน/i],
    ["ear", /\b(ear|hear|listen)\b|听|ใบหู|ได้ยิน|ฟัง/i],
    ["thanks", /\b(thank|thanks|thank you|grateful|appreciate)\b|谢谢|感谢|ขอบคุณ/i],
    ["hand", /\b(hand|wave|clap|goodbye|bye|hello|hi|shake)\b|再见|拜拜|你好|ฝ่ามือ|โบกมือ|ปรบมือ|ลาก่อน|สวัสดี/i],
    ["shield", /\b(police|safety|guard|protect|rescue|emergency|warning)\b|警察|安全|ตำรวจ|ปลอดภัย|ป้องกัน|ฉุกเฉิน/i],
    ["globe", /\b(world|global|earth|country|international|language)\b|中国|泰国|โลก|ประเทศ|นานาชาติ|ภาษา/i],
    ["eye", /\b(eye|eyes|look|see|watch|mirror)\b|看|看见|ดวงตา|มองดู|กระจก/i],
    ["scale", /\b(justice|judge|court|law|fair|balance|weight)\b|ยุติธรรม|ศาล|กฎหมาย|สมดุล|น้ำหนัก/i],
    ["bulb", /\b(idea|brain|think|creative|solution|invent)\b|ไอเดีย|ความคิด|สร้างสรรค์|ประดิษฐ์/i],
    ["rocket", /\b(rocket|spaceship|space|astronaut)\b|จรวด|อวกาศ/i],
    ["numbers", /\b(number|one|two|three|four|five|six|seven|eight|nine|ten|hundred|thousand|million|percent|math|calculate)\b|一|二|三|四|五|六|七|八|九|十|百|千|万|数字|ตัวเลข|จำนวน|นับเลข|คณิตศาสตร์/i],
    ["check", /\b(yes|correct|right|true|confirm|approve|agree)\b|好的|可以|没问题|ใช่|ถูกต้อง|ยืนยัน|อนุมัติ|ตกลง/i],
    ["gear", /\b(tool|machine|engine|mechanic|repair|fix|factory)\b|เครื่องมือ|เครื่องจักร|ช่างซ่อม|ซ่อมแซม|โรงงาน/i]
  ];

  // Resolve ONLY genuinely matching concrete icon — NEVER random unrelated shapes!
  function resolveExactShape(wordObj, avoidMap) {
    var en = wordObj && wordObj.word ? String(wordObj.word) : "";
    var th = wordObj && wordObj.meaningTh ? String(wordObj.meaningTh) : "";
    var combined = en + " " + th;
    var avoid = avoidMap || {};

    for (var i = 0; i < KEYWORD_RULES.length; i++) {
      if (KEYWORD_RULES[i][1].test(combined)) {
        var k = KEYWORD_RULES[i][0];
        if (!avoid[k]) {
          return { key: k, specific: true };
        }
      }
    }
    return { key: null, specific: false };
  }

  function hasSpecificIcon(wordObj) {
    return resolveExactShape(wordObj).specific;
  }

  // Returns exact SVG ONLY if word has a truthful concrete illustration; otherwise "" (no fake drawing!)
  function getExactCardSvg(wordObj, avoidMap) {
    var res = resolveExactShape(wordObj, avoidMap);
    if (!res.specific || !res.key || !SHAPES[res.key]) return "";
    var shape = SHAPES[res.key];
    return svgWrap(shape.bg, shape.draw);
  }

  // Returns exact illustration if concrete, OR an honest Typographic Concept Badge if abstract (never a wrong object!)
  function getCardSvg(wordObj, catId, avoidMap) {
    var exact = getExactCardSvg(wordObj, avoidMap);
    if (exact) return exact;
    return buildConceptBadgeSvg(wordObj);
  }

  // True ONLY when every pair in a round has a unique, truthful concrete illustration
  function canUsePicMatch(pairs) {
    if (!Array.isArray(pairs) || pairs.length < 2) return false;
    var used = {};
    for (var i = 0; i < pairs.length; i++) {
      var res = resolveExactShape(pairs[i], used);
      if (!res.specific || !res.key) return false;
      used[res.key] = true;
    }
    return true;
  }

  // Guarantees 0 duplicate shapes & 0 fake misleading object icons!
  function buildRoundSvgs(pairs) {
    var used = {};
    var map = {};
    (pairs || []).forEach(function (item) {
      var res = resolveExactShape(item, used);
      if (res.specific && res.key && SHAPES[res.key]) {
        used[res.key] = true;
        var shape = SHAPES[res.key];
        map[item.id] = svgWrap(shape.bg, shape.draw);
      } else {
        map[item.id] = buildConceptBadgeSvg(item);
      }
    });
    return map;
  }

  // Pick N words prioritizing words with unique truthful illustrations first
  function pickVisualPairs(words, count) {
    var target = count || 4;
    var scored = (words || []).map(function (w) {
      var res = resolveExactShape(w);
      return { w: w, shape: res.key, specific: res.specific, rand: Math.random() };
    });
    scored.sort(function (a, b) {
      if (a.specific !== b.specific) return a.specific ? -1 : 1;
      return a.rand - b.rand;
    });

    var picked = [];
    var usedShapes = {};
    var usedWords = {};
    // Pass 1: unique exact concrete illustrations ONLY
    for (var i = 0; i < scored.length && picked.length < target; i++) {
      var item = scored[i];
      if (!item.specific || !item.shape) continue;
      var wk = (item.w.word || "").toLowerCase().trim();
      if (usedWords[wk] || usedShapes[item.shape]) continue;
      usedWords[wk] = true;
      usedShapes[item.shape] = true;
      picked.push(item.w);
    }
    // Pass 2: if category has fewer concrete picturable words than target, fill with concept-badge cards
    for (var j = 0; j < scored.length && picked.length < target; j++) {
      var item2 = scored[j];
      var wk2 = (item2.w.word || "").toLowerCase().trim();
      if (usedWords[wk2]) continue;
      usedWords[wk2] = true;
      picked.push(item2.w);
    }
    return picked;
  }

  window.LINGO_PICCARDS = {
    getCardSvg: getCardSvg,
    getExactCardSvg: getExactCardSvg,
    buildRoundSvgs: buildRoundSvgs,
    hasSpecificIcon: hasSpecificIcon,
    canUsePicMatch: canUsePicMatch,
    pickVisualPairs: pickVisualPairs
  };
})();
