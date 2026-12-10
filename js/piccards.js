(function () {
  "use strict";

  // Crisp, 100% offline SVG Picture Card Generator for all 32 categories
  // Zero external images, zero Unicode emojis.

  function svgWrap(bg, inner) {
    return (
      '<svg class="pic-card-svg" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect x="2" y="2" width="76" height="76" rx="18" fill="' + bg + '"/>' +
      inner +
      "</svg>"
    );
  }

  // Specific concrete visual shapes (drawn on 80x80 canvas)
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
      draw: '<circle cx="40" cy="44" r="21" fill="#FFF" stroke="#F97316" stroke-width="3"/><circle cx="40" cy="44" r="13" fill="#FDBA74"/><path d="M15 24 V60 M12 24 V34 M18 24 V34 M65 24 V60" stroke="#EA580C" stroke-width="2.8" stroke-linecap="round"/>'
    },
    rice: {
      bg: "#FEF9C3",
      draw: '<path d="M18 42 H62 C62 56 52 64 40 64 C28 64 18 56 18 42 Z" fill="#F59E0B"/><path d="M22 42 C24 31 32 27 40 27 C48 27 56 31 58 42 Z" fill="#FFF" stroke="#FDE047" stroke-width="2"/>'
    },
    fruit: {
      bg: "#FEE2E2",
      draw: '<path d="M40 24 C30 22 20 30 22 46 C24 58 33 63 40 60 C47 63 56 58 58 46 C60 30 50 22 40 24 Z" fill="#EF4444"/><path d="M40 24 C41 17 45 14 49 14" stroke="#78350F" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M40 20 C46 14 54 16 52 22 C48 24 42 23 40 20 Z" fill="#22C55E"/>'
    },
    cake: {
      bg: "#FCE7F3",
      draw: '<rect x="20" y="38" width="40" height="22" rx="4" fill="#F472B6"/><path d="M20 38 H60 V45 Q55 50 50 45 Q45 50 40 45 Q35 50 30 45 Q25 50 20 45 Z" fill="#FFF"/><rect x="38" y="24" width="4" height="14" fill="#FBBF24"/><circle cx="40" cy="20" r="4" fill="#EF4444"/>'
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
    cloud: {
      bg: "#F1F5F9",
      draw: '<path d="M22 50 A12 12 0 0 1 31 28 A15 15 0 0 1 60 32 A10 10 0 0 1 58 50 Z" fill="#64748B"/>'
    },
    fire: {
      bg: "#FFEDD5",
      draw: '<path d="M42 14 C48 26 58 33 58 46 A18 18 0 0 1 22 46 C22 35 30 28 33 22 C35 28 39 29 42 14 Z" fill="#EA580C"/><path d="M40 34 C44 40 48 44 48 50 A8 8 0 0 1 32 50 C32 44 36 40 40 34 Z" fill="#FDE047"/>'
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
    boat: {
      bg: "#E0F2FE",
      draw: '<polygon points="40,16 40,46 58,46" fill="#0EA5E9"/><path d="M16 48 H64 L56 60 H24 Z" fill="#0369A1"/>'
    },
    map: {
      bg: "#ECFDF5",
      draw: '<polygon points="14,22 31,16 49,24 66,18 66,58 49,64 31,56 14,62" fill="#10B981" opacity="0.25" stroke="#059669" stroke-width="2.5"/><circle cx="40" cy="36" r="6" fill="#EF4444"/><path d="M40 42 L40 50" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>'
    },
    ticket: {
      bg: "#FEF3C7",
      draw: '<rect x="14" y="26" width="52" height="28" rx="5" fill="#F59E0B"/><line x1="48" y1="26" x2="48" y2="54" stroke="#FFF" stroke-width="2.5" stroke-dasharray="4 3"/><rect x="20" y="34" width="20" height="4" rx="2" fill="#FFF"/><rect x="20" y="42" width="14" height="4" rx="2" fill="#FEF3C7"/>'
    },
    house: {
      bg: "#FEF3C7",
      draw: '<polygon points="14,40 40,16 66,40" fill="#DC2626"/><rect x="21" y="38" width="38" height="26" rx="2" fill="#F59E0B"/><rect x="34" y="47" width="12" height="17" rx="2" fill="#78350F"/>'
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
    bag: {
      bg: "#FCE7F3",
      draw: '<path d="M28 28 V24 A12 12 0 0 1 52 24 V28" stroke="#DB2777" stroke-width="4" fill="none"/><rect x="18" y="28" width="44" height="34" rx="6" fill="#EC4899"/>'
    },
    shirt: {
      bg: "#E0F2FE",
      draw: '<path d="M26 20 L14 30 L21 39 L26 34 V60 H54 V34 L59 39 L66 30 L54 20 L46 24 H34 Z" fill="#0284C7"/>'
    },
    hospital: {
      bg: "#FEE2E2",
      draw: '<rect x="18" y="20" width="44" height="44" rx="6" fill="#FFF" stroke="#EF4444" stroke-width="3"/><rect x="35" y="29" width="10" height="26" rx="2" fill="#EF4444"/><rect x="27" y="37" width="26" height="10" rx="2" fill="#EF4444"/>'
    },
    medicine: {
      bg: "#CCFBF1",
      draw: '<g transform="rotate(-40 40 40)"><rect x="22" y="31" width="36" height="18" rx="9" fill="#0D9488"/><path d="M40 31 H49 A9 9 0 0 1 49 49 H40 Z" fill="#F43F5E"/></g>'
    },
    heart: {
      bg: "#FFE4E6",
      draw: '<path d="M40 60 L20 41 A12 12 0 0 1 40 26 A12 12 0 0 1 60 41 Z" fill="#E11D48"/>'
    },
    music: {
      bg: "#F3E8FF",
      draw: '<path d="M32 52 V22 L58 17 V47" stroke="#7C3AED" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="27" cy="53" r="6" fill="#7C3AED"/><circle cx="53" cy="48" r="6" fill="#7C3AED"/>'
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
    ear: {
      bg: "#FCE7F3",
      draw: '<path d="M33 26 C33 17 50 16 52 28 C54 38 45 43 44 51 C43 57 35 61 31 56" fill="none" stroke="#DB2777" stroke-width="4.5" stroke-linecap="round"/><path d="M37 29 C43 27 46 34 40 39" fill="none" stroke="#DB2777" stroke-width="3" stroke-linecap="round"/>'
    },
    megaphone: {
      bg: "#FEF2F2",
      draw: '<path d="M20 34 L49 22 V56 L20 44 Z" fill="#EF4444"/><rect x="16" y="34" width="6" height="10" rx="2" fill="#991B1B"/><path d="M26 46 L30 58" stroke="#991B1B" stroke-width="4.5" stroke-linecap="round"/><path d="M55 32 Q61 39 55 46" stroke="#F97316" stroke-width="3" fill="none" stroke-linecap="round"/>'
    },
    gift: {
      bg: "#FDF2F8",
      draw: '<rect x="20" y="32" width="40" height="28" rx="4" fill="#EC4899"/><rect x="17" y="26" width="46" height="9" rx="3" fill="#DB2777"/><rect x="37" y="26" width="6" height="34" fill="#FDE047"/><path d="M40 26 C32 17 26 23 35 26 M40 26 C48 17 54 23 45 26" stroke="#FACC15" stroke-width="3" fill="none"/>'
    },
    calendar: {
      bg: "#E0E7FF",
      draw: '<rect x="18" y="22" width="44" height="40" rx="6" fill="#FFF" stroke="#4F46E5" stroke-width="2.5"/><rect x="18" y="22" width="44" height="12" rx="5" fill="#4F46E5"/><line x1="29" y1="17" x2="29" y2="26" stroke="#312E81" stroke-width="3.5" stroke-linecap="round"/><line x1="51" y1="17" x2="51" y2="26" stroke="#312E81" stroke-width="3.5" stroke-linecap="round"/><circle cx="31" cy="44" r="3" fill="#6366F1"/><circle cx="40" cy="44" r="3" fill="#6366F1"/><circle cx="49" cy="44" r="3" fill="#EF4444"/><circle cx="31" cy="53" r="3" fill="#6366F1"/><circle cx="40" cy="53" r="3" fill="#6366F1"/>'
    },
    compass: {
      bg: "#ECFDF5",
      draw: '<circle cx="40" cy="40" r="22" fill="#FFF" stroke="#059669" stroke-width="3"/><polygon points="40,23 46,40 40,37 34,40" fill="#EF4444"/><polygon points="40,57 46,40 40,43 34,40" fill="#059669"/>'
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
    building: {
      bg: "#E2E8F0",
      draw: '<rect x="22" y="18" width="36" height="44" rx="3" fill="#475569"/><rect x="28" y="24" width="6" height="6" fill="#FDE047"/><rect x="37" y="24" width="6" height="6" fill="#FDE047"/><rect x="46" y="24" width="6" height="6" fill="#BAE6FD"/><rect x="28" y="34" width="6" height="6" fill="#BAE6FD"/><rect x="37" y="34" width="6" height="6" fill="#FDE047"/><rect x="46" y="34" width="6" height="6" fill="#BAE6FD"/><rect x="35" y="48" width="10" height="14" fill="#1E293B"/>'
    },
    check: {
      bg: "#DCFCE7",
      draw: '<circle cx="40" cy="40" r="22" fill="#22C55E"/><path d="M29 40 L37 48 L52 32" stroke="#FFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
    },
    trash: {
      bg: "#F1F5F9",
      draw: '<rect x="27" y="29" width="26" height="31" rx="4" fill="#64748B"/><rect x="23" y="23" width="34" height="5" rx="2.5" fill="#475569"/><rect x="34" y="18" width="12" height="5" rx="2" fill="#475569"/><line x1="34" y1="36" x2="34" y2="53" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/><line x1="40" y1="36" x2="40" y2="53" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/><line x1="46" y1="36" x2="46" y2="53" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>'
    }
  };

  // Keyword -> Shape mapping (matches both English word AND Thai meaning!)
  var KEYWORD_RULES = [
    ["water", /\b(water|drink|thirsty|bottle|ice|soda|juice)\b|水|热水|冰水|去冰|ไม่ใส่น้ำแข็ง|น้ำดื่ม|ขวดน้ำ|กระหาย|เครื่องดื่ม|ดื่มน้ำ/i],
    ["coffee", /\b(coffee|espresso|latte|cafe|caffeine)\b|咖啡|กาแฟ|คาเฟ่/i],
    ["tea", /\b(tea|cup|mug|matcha)\b|茶|奶茶|น้ำชา|ชาเขียว|ชานม|ถ้วยชา|แก้วน้ำ/i],
    ["rice", /\b(rice|sticky rice|porridge|bowl|noodle|soup|curry)\b|米饭|面条|饺子|ข้าว|ก๋วยเตี๋ยว|ซุป|แกง/i],
    ["fruit", /\b(fruit|apple|mango|banana|orange|salad|vegetable|fresh)\b|水果|新鲜|สดใหม่|ผลไม้|ผัก|ของสด|อาหารสด|สลัด/i],
    ["cake", /\b(cake|sweet|dessert|sugar|bakery|bread|cookie|snack)\b|เค้ก|ขนม|หวาน|น้ำตาล|ปัง/i],
    ["food", /\b(eat|food|meal|breakfast|lunch|dinner|delicious|hungry|menu|restaurant|kitchen|cook|chef|dish|plate|meat|chicken|fish|nutrition|diet|nutrient)\b|菜单|服务员|好吃|餐厅|筷子|味道|地道|吃|ตะเกียบ|รสชาติ|อาหาร|โภชนาการ|กิน|มื้อ|อร่อย|หิว|ครัว|ปรุง/i],
    ["sun", /\b(sun|sunny|hot|warm|morning|day|bright|summer|solar)\b|晴天|夏天|暖和|早上|太阳|ร้อน|อบอุ่น|แดด|อาทิตย์|ตอนเช้า|สว่าง/i],
    ["moon", /\b(moon|night|sleep|dark|evening|dream|midnight)\b|晚安|睡觉|晚上|月亮|กลางคืน|หลับ|นอน|มืด|ความฝัน|พระจันทร์/i],
    ["star", /\b(star|galaxy|space|special|favorite|best|great|awesome)\b|推荐|机会|แนะนำ|โอกาส|ดวงดาว|พิเศษ|ยอดเยี่ยม|โปรด/i],
    ["rain", /\b(rain|storm|flood|wet|umbrella|monsoon|drizzle)\b|下雨|雨伞|湿润|ฝน|พายุ|น้ำท่วม|เปียก|ร่ม/i],
    ["cloud", /\b(cloud|sky|weather|fog|mist|air|wind|climate)\b|天气|刮风|空气|冬天|凉快|ลมพัด|อากาศ|หนาว|เย็นสบาย|ก้อนเมฆ|ท้องฟ้า|หมอก|สายลม/i],
    ["tree", /\b(tree|forest|plant|wood|park|garden|nature|green|leaf|eco)\b|ต้นไม้|ป่าไม้|พืช|สวน|ธรรมชาติ|ใบไม้/i],
    ["flower", /\b(flower|rose|jasmine|bloom|spring)\b|春天|彩虹|ดอกไม้|ฤดูใบไม้ผลิ|สายรุ้ง|กุหลาบ|บาน/i],
    ["mountain", /\b(mountain|hill|climb|hike|camp|peak)\b|风景|山|ทิวทัศน์|วิว|ภูเขา|ปีนเขา|แคมป์/i],
    ["river", /\b(river|ocean|sea|beach|wave|swim|island|lake)\b|แม่น้ำ|ทะเล|ชายหาด|ว่ายน้ำ|เกาะ/i],
    ["dog", /\b(dog|puppy|pet)\b|小狗|หมา|สุนัข|สัตว์เลี้ยง/i],
    ["cat", /\b(cat|kitten)\b|小猫|แมว/i],
    ["airplane", /\b(airplane|airport|flight|fly|boarding|departure|arrival|airline)\b|机场|登机牌|เครื่องบิน|สนามบิน|เที่ยวบิน|ขึ้นบิน/i],
    ["car", /\b(car|taxi|drive|trunk|tire|highway|traffic|parking|road|street)\b|出租车|รถยนต์|แท็กซี่|ขับรถ|ถนน|จราจร|ที่จอด/i],
    ["bus", /\b(bus|van|station|stop|passenger|commute)\b|รถเมล์|รถบัส|รถตู้|สถานี|ผู้โดยสาร/i],
    ["train", /\b(train|subway|bts|mrt|skytrain|rail|platform)\b|地铁|火车站|换乘|เปลี่ยนสาย|ต่อรถ|รถไฟ|รถไฟฟ้า|ชานชาลา/i],
    ["bicycle", /\b(bicycle|bike|cycle|ride|motorbike|helmet)\b|จักรยาน|มอเตอร์ไซค์|หมวกกันน็อก/i],
    ["boat", /\b(boat|ship|ferry|sail|port|harbor)\b|เรือ|ท่าเรือ/i],
    ["map", /\b(map|location|direction|landmark|destination|route|gps|navigation|lost|way|north|south|east|west)\b|地图|哪里|左|右|直走|แผนที่|ทิศทาง|เส้นทาง|ตำแหน่ง|หลงทาง/i],
    ["compass", /\b(explore|adventure|guide|compass|tour|journey)\b|旅游|导游|สำรวจ|ผจญภัย|นำทาง|ท่องเที่ยว/i],
    ["ticket", /\b(ticket|passport|visa|boarding pass|coupon|voucher)\b|护照|签证|门票|ตั๋ว|พาสปอร์ต|หนังสือเดินทาง|วีซ่า|คูปอง/i],
    ["trash", /\b(trash|garbage|waste|rubbish|litter)\b|垃圾|ขยะ/i],
    ["house", /\b(house|home|room|hotel|roof|door|gate|lease|rent|rental|apartment)\b|酒店|房间|家|สัญญาเช่า|เช่าระยะยาว|บ้าน|ห้อง|โรงแรม|ประตู|หลังคา/i],
    ["building", /\b(building|city|town|office|tower|mall|apartment|condo)\b|公司|办公室|城市|ตึก|อาคาร|เมือง|สำนักงาน|ห้าง|คอนโด/i],
    ["bed", /\b(bed|bedroom|pillow|blanket|rest|nap|stay)\b|休息|床|เตียง|หมอน|ผ้าห่ม|พักผ่อน|งีบ/i],
    ["chair", /\b(chair|sofa|desk|table|furniture|sit)\b|坐|桌子|เก้าอี้|โซฟา|โต๊ะ|เฟอร์นิเจอร์|นั่ง/i],
    ["clock", /\b(clock|time|hour|minute|second|early|late|deadline|delay|wait|watch)\b|现在|延误|提前|时间|点|小时|分钟|等|ตอนนี้|ล่วงหน้า|ล่าช้า|เวลา|นาฬิกา|ชั่วโมง|นาที|มาสาย|รอ/i],
    ["calendar", /\b(calendar|date|day|week|month|year|today|tomorrow|yesterday|schedule|appointment|monday|sunday)\b|预订|今天|明天|昨天|星期|周末|จอง|ปฏิทิน|วันที่|สัปดาห์|เดือน|วันนี้|พรุ่งนี้|นัดหมาย/i],
    ["key", /\b(key|open|unlock)\b|กุญแจ|ปลดล็อก/i],
    ["lock", /\b(lock|password|security|safe|private|protect)\b|ล็อก|รหัสผ่าน|ความปลอดภัย|ส่วนตัว/i],
    ["phone", /\b(phone|smartphone|call|app|mobile|charger)\b|手机|电话|打电话|扫码|充电|สแกน|ชาร์จ|โทรศัพท์|มือถือ|โทร|แอป|สายชาร์จ/i],
    ["laptop", /\b(computer|laptop|website|software|code|system|screen|keyboard|data|email)\b|电脑|邮箱|文件|คอมพิวเตอร์|โน้ตบุ๊ก|เว็บไซต์|ซอฟต์แวร์|ข้อมูล|อีเมล/i],
    ["wifi", /\b(wifi|wi-fi|internet|online|network|signal)\b|网络|微信|ไวไฟ|อินเทอร์เน็ต|ออนไลน์|เครือข่าย|สัญญาณ/i],
    ["fire", /\b(fire|burn|spicy|heat|fever|smoke|energy)\b|发烧|热|温度|辣|火|อุณหภูมิ|เปลวไฟ|ไฟไหม้|เผ็ด|เป็นไข้|พลังงาน|ควัน/i],
    ["book", /\b(book|read|study|school|library|class|learn|lesson|exam|dictionary|paper)\b|学习|书|读|หนังสือ|อ่าน|เรียน|โรงเรียน|สอบ|บทเรียน/i],
    ["pen", /\b(pen|pencil|write|draw|sign|note|sketch)\b|合同|写|笔|签名|สัญญา|ปากกา|ดินสอ|เขียน|จดบันทึก|เซ็นชื่อ/i],
    ["money", /\b(money|cash|baht|dollar|price|cost|salary|budget|profit|rich|save|pay|coin|bank)\b|钱|多少钱|价格|便宜|贵|银行|现金|块|เงินสด|เงินเดือน|บาท|ราคา|กำไร|จ่ายเงิน|ธนาคาร/i],
    ["card", /\b(card|credit|debit|wallet|account|receipt|bill|invoice)\b|买单|结账|信用卡|支付宝|บัตร|กระเป๋าเงิน|บัญชี|ใบเสร็จ|บิล/i],
    ["bag", /\b(bag|luggage|suitcase|backpack|shop|shopping|buy|sell|store|market)\b|袋子|买|卖|商店|行李|包|市场|ถุง|กระเป๋า|สัมภาระ|ซื้อ|ขาย|ตลาด|ร้าน/i],
    ["gift", /\b(gift|present|surprise|reward|bonus|birthday|celebrate)\b|免费|划算|礼物|惊喜|ฟรี|คุ้มค่า|ของขวัญ|เซอร์ไพรส์|รางวัล|วันเกิด|ฉลอง/i],
    ["shirt", /\b(shirt|t-shirt|clothes|dress|pants|coat|fashion|wear|outfit|hat|shoe|laundry|towel)\b|衣服|尺码|穿|颜色|号码|ซักผ้า|ผ้าที่ซัก|ผ้าเช็ดตัว|เสื้อผ้า|กางเกง|ชุด|สวมใส่|หมวก|รองเท้า/i],
    ["hospital", /\b(hospital|clinic|doctor|nurse|emergency|ambulance|patient)\b|医院|医生|护士|โรงพยาบาล|คลินิก|คุณหมอ|แพทย์|พยาบาล|ฉุกเฉิน/i],
    ["medicine", /\b(medicine|pill|drug|vitamin|vaccine|pharmacy|sick|pain|health)\b|吃药|药店|感冒|头疼|肚子疼|疼|生病|健康|ยารักษา|กินยา|วิตามิน|วัคซีน|ป่วย|เจ็บ|สุขภาพ/i],
    ["heart", /\b(heart|love|care|caring|kind|friendly|pulse|thank|thanks|thank you|grateful)\b|谢谢|感谢|照顾|爱|喜欢|ดูแล|ขอบคุณ|ขอบใจ|หัวใจ|ความรัก|ห่วงใย|ใจดี/i],
    ["smile", /\b(happy|smile|joy|laugh|glad|fun|cheerful|excited|hello|welcome)\b|你好|您好|欢迎|开心|高兴|สวัสดี|ยิ้ม|ความสุข|ดีใจ|สนุก|หัวเราะ/i],
    ["sad", /\b(sad|cry|sorry|angry|upset|worry|nervous|tired|bored)\b|对不起|抱歉|累|生气|难过|ขอโทษ|เศร้า|ร้องไห้|โกรธ|กังวล|เหนื่อย|เบื่อ/i],
    ["music", /\b(music|song|sing|guitar|concert|band|dance|sound|audio)\b|เพลง|ดนตรี|ร้องเพลง|เต้น|เสียงเพลง/i],
    ["camera", /\b(camera|photo|photograph|picture|movie|film|video|cinema)\b|กล้อง|รูปภาพ|ถ่ายรูป|หนัง|วิดีโอ/i],
    ["palette", /\b(color|red|blue|green|yellow|black|white|pink|art|paint|design)\b|红|白|黑|蓝|绿|黄|สีแดง|สีขาว|สีดำ|สีน้ำเงิน|สีฟ้า|สีเขียว|สีเหลือง|สีสัน|ระบายสี|ศิลปะ|วาดรูป|ออกแบบ/i],
    ["sport", /\b(sport|game|soccer|football|basketball|tennis|ball|stadium|gym|exercise)\b|กีฬา|เกม|ฟุตบอล|ออกกำลังกาย|ยิม/i],
    ["run", /\b(run|walk|jog|jump|fast|quick|hurry|move)\b|วิ่ง|เดิน|กระโดด|รวดเร็ว|รีบ/i],
    ["trophy", /\b(win|champion|award|prize|trophy|medal|success|achieve|goal)\b|ชนะ|แชมป์|รางวัล|สำเร็จ|เป้าหมาย/i],
    ["crown", /\b(king|queen|royal|vip|expert|master|pro|top|luxury)\b|ราชา|ผู้เชี่ยวชาญ|หรูหรา/i],
    ["chart", /\b(chart|graph|invest|stock|economy|business|company|report|sales)\b|กราฟ|ลงทุน|หุ้น|เศรษฐกิจ|ธุรกิจ|บริษัท/i],
    ["arrowUp", /\b(increase|grow|rise|up|high|improve|boost|more|plus|add)\b|เพิ่มขึ้น|สูงขึ้น|พัฒนา|เติบโต/i],
    ["arrowDown", /\b(decrease|drop|fall|down|low|reduce|cheap|discount|less)\b|ลดลง|ราคาถูก|ส่วนลด/i],
    ["people", /\b(family|friend|team|group|meeting|staff|boss|leader|tourist|guest|crowd|community|mother|father|sister|brother)\b|爸爸|妈妈|哥哥|姐姐|弟弟|妹妹|孩子|爷爷|奶奶|丈夫|妻子|亲戚|邻居|朋友|家人|同事|老板|客户|合作|认识|排队|关系|老师|同学|聚会|先生|小姐|พ่อ|แม่|พี่ชาย|พี่สาว|น้อง|ปู่|ย่า|ลูก|ญาติ|เพื่อนบ้าน|คุณครู|ลูกค้า|ร่วมมือ|เข้าคิว|รู้จัก|ครอบครัว|เพื่อน|ทีม|ประชุม|หัวหน้า|แขก/i],
    ["chat", /\b(hi|please|talk|speak|ask|answer|chat|message|comment|explain|say|tell)\b|请|请问|名字|说话|聊天|问|回答|ชื่อ|พูดคุย|ถาม|ตอบ|กรุณา|เชิญ|ข้อความ|อธิบาย/i],
    ["megaphone", /\b(announce|news|media|loud|shout|advert|broadcast|report)\b|ประกาศ|ข่าว|สื่อ|โฆษณา|เสียงดัง/i],
    ["ear", /\b(hear|listen|ear|quiet|noise|sound)\b|听|听懂|声音|รับฟัง|ได้ยิน|ใบหู|เงียบ|เสียงดัง/i],
    ["hand", /\b(hand|give|take|help|hold|touch|shake|wave|clap|goodbye|bye)\b|再见|明天见|拜拜|帮|给|拿|ฝ่ามือ|จับมือ|ช่วยเหลือ|โบกมือ|ลาก่อน|บ๊ายบาย/i],
    ["shield", /\b(police|law|rule|safe|safety|danger|warning|protect|guard|rescue)\b|海关|警察|安全|小心|帮助|ศุลกากร|ตำรวจ|ปลอดภัย|อันตราย|เตือน|ป้องกัน/i],
    ["globe", /\b(world|global|country|culture|international|earth|travel|language)\b|中国|泰国|中文|英文|ภาษา|โลก|ประเทศ|วัฒนธรรม|นานาชาติ/i],
    ["eye", /\b(look|see|watch|view|appear|face|eye|glasses|mirror|observe)\b|看|看见|找|มองดู|มองเห็น|ดวงตา|แว่นตา|กระจก/i],
    ["scale", /\b(vote|politics|policy|fair|equal|judge|balance|weight|heavy)\b|免税|大小|ขนาด|ปลอดภาษี|การเมือง|นโยบาย|ยุติธรรม|เท่าเทียม|น้ำหนัก/i],
    ["bulb", /\b(idea|think|smart|clever|creative|plan|solve|solution|know|understand)\b|解决|经验|知道|懂|想|聪明|แก้ไข|ประสบการณ์|ความคิด|ไอเดีย|ฉลาด|วางแผน|แก้ปัญหา|เข้าใจ/i],
    ["rocket", /\b(start|launch|fast|future|innovation|tech|ai|robot|startup|modern)\b|效率|开始|快|出发|ประสิทธิภาพ|เริ่มต้น|อนาคต|นวัตกรรม|เทคโนโลยี|หุ่นยนต์|ทันสมัย/i],
    ["numbers", /\b(number|one|two|three|ten|hundred|thousand|percent|count|math|calculate)\b|一|二|三|四|五|六|七|八|九|十|百|千|万|号|数字|ตัวเลข|จำนวน|นับเลข|เปอร์เซ็นต์/i],
    ["check", /\b(yes|ok|okay|agree|correct|right|true|confirm|approve|done|finish|ready|no problem|never mind)\b|没关系|不客气|好的|可以|行|没问题|ใช่|ตกลง|ไม่เป็นไร|ถูกต้อง|ยืนยัน|เสร็จ|พร้อม/i],
    ["gear", /\b(work|job|tool|machine|repair|fix|build|make|system|engine|mechanic)\b|工作|上班|加班|开会|做|ทำงาน|อาชีพ|เครื่องมือ|ซ่อม|สร้าง|ระบบ/i]
  ];

  // Category -> Diverse pool of fallback shapes so unmatched words in the same category STILL look distinct!
  var CAT_SHAPE_POOLS = {
    "cat-daily": ["sun", "clock", "smile", "hand", "calendar", "house", "check"],
    "cat-travel": ["airplane", "compass", "map", "ticket", "globe", "bag", "rocket"],
    "cat-work": ["gear", "laptop", "chart", "building", "calendar", "check", "people"],
    "cat-study": ["book", "pen", "bulb", "numbers", "calendar", "ear", "check"],
    "cat-science": ["bulb", "rocket", "globe", "eye", "numbers", "gear", "star"],
    "cat-politics": ["scale", "globe", "megaphone", "people", "shield", "building", "check"],
    "cat-business": ["chart", "money", "building", "handshake" in SHAPES ? "handshake" : "people", "arrowUp", "crown", "card"],
    "cat-invest": ["money", "chart", "arrowUp", "arrowDown", "card", "crown", "numbers"],
    "cat-tech": ["laptop", "phone", "wifi", "rocket", "gear", "lock", "bulb"],
    "cat-health": ["hospital", "medicine", "heart", "run", "water", "apple" in SHAPES ? "apple" : "fruit", "smile"],
    "cat-food": ["food", "rice", "fruit", "cake", "coffee", "tea", "water"],
    "cat-social": ["people", "chat", "smile", "hand", "heart", "gift", "ear"],
    "cat-media": ["music", "camera", "megaphone", "palette", "star", "ear", "eye"],
    "cat-nature": ["tree", "flower", "mountain", "river", "sun", "cloud", "rain"],
    "cat-grammar": ["pen", "book", "chat", "bulb", "check", "numbers", "calendar"],
    "cat-numbers": ["numbers", "clock", "calendar", "arrowUp", "arrowDown", "scale", "star"],
    "cat-phrasal": ["chat", "run", "hand", "bulb", "arrowUp", "arrowDown", "check"],
    "cat-shopping": ["bag", "money", "card", "gift", "shirt", "arrowDown", "check"],
    "cat-home": ["house", "bed", "chair", "key", "clock", "smile", "heart"],
    "cat-transport": ["car", "bus", "train", "bicycle", "boat", "airplane", "map"],
    "cat-weather": ["rain", "cloud", "sun", "moon", "river", "tree", "mountain"],
    "cat-sports": ["sport", "run", "trophy", "crown", "water", "arrowUp", "fire"],
    "cat-fashion": ["shirt", "palette", "star", "crown", "bag", "eye", "smile"],
    "cat-appearance": ["eye", "smile", "palette", "heart", "star", "shirt", "hand"],
    "cat-hobbies": ["camera", "music", "palette", "book", "bicycle", "mountain", "gift"],
    "cat-chat": ["chat", "smile", "ear", "megaphone", "hand", "phone", "heart"],
    "cat-restaurant": ["coffee", "food", "tea", "rice", "cake", "card", "smile"],
    "cat-emergency": ["shield", "hospital", "megaphone", "phone", "fire", "key", "lock"],
    "cat-city": ["map", "building", "bus", "car", "compass", "people", "clock"],
    "cat-family": ["heart", "people", "house", "gift", "smile", "camera", "hand"],
    "cat-verbs": ["run", "hand", "chat", "eye", "ear", "bulb", "check"],
    "cat-adjectives": ["star", "smile", "sad", "fire", "crown", "palette", "arrowUp"],
    "zh-daily": ["smile", "heart", "chat", "hand", "check", "clock", "sun", "sad"],
    "zh-travel": ["airplane", "compass", "map", "ticket", "train", "car", "bag"],
    "zh-food": ["food", "rice", "tea", "coffee", "water", "fruit", "cake"],
    "zh-numbers": ["numbers", "clock", "calendar", "arrowUp", "arrowDown", "scale", "star"],
    "zh-shopping": ["money", "bag", "card", "gift", "shirt", "arrowDown", "check"],
    "zh-work": ["gear", "laptop", "building", "people", "calendar", "chart", "check"],
    "zh-health": ["hospital", "medicine", "heart", "bed", "water", "run", "smile"],
    "zh-verbs": ["run", "hand", "chat", "eye", "ear", "bulb", "check"],
    "zh-family": ["people", "heart", "house", "smile", "gift", "dog", "cat"],
    "zh-weather": ["sun", "rain", "cloud", "flower", "palette", "tree", "fire"]
  };

  var ALL_SHAPE_KEYS = Object.keys(SHAPES);

  function hashWord(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0);
  }

  function resolveShapeKey(wordObj, catId, avoidMap) {
    var en = wordObj && wordObj.word ? String(wordObj.word) : "";
    var th = wordObj && wordObj.meaningTh ? String(wordObj.meaningTh) : "";
    var combined = en + " " + th;
    var avoid = avoidMap || {};

    // First pass: check all matching keyword rules, preferring one not yet used in this round
    var firstMatch = null;
    for (var i = 0; i < KEYWORD_RULES.length; i++) {
      if (KEYWORD_RULES[i][1].test(combined)) {
        var k = KEYWORD_RULES[i][0];
        if (!firstMatch) firstMatch = k;
        if (!avoid[k]) return { key: k, specific: true };
      }
    }
    if (firstMatch && !avoidMap) {
      return { key: firstMatch, specific: true };
    }

    // Fallback: pick deterministically from category's 7-icon pool, skipping any already used in this round
    var uid = (wordObj && wordObj.unitId) || catId || "";
    var pool = CAT_SHAPE_POOLS[uid] || ALL_SHAPE_KEYS;
    var h = hashWord((wordObj && (wordObj.id || wordObj.word)) || combined || "x");
    for (var p = 0; p < pool.length; p++) {
      var cand = pool[(h + p) % pool.length];
      if (SHAPES[cand] && !avoid[cand]) {
        return { key: cand, specific: Boolean(firstMatch) };
      }
    }
    // Last resort: pick from all 75+ shapes so no two cards in the same round ever collide!
    for (var g = 0; g < ALL_SHAPE_KEYS.length; g++) {
      var gCand = ALL_SHAPE_KEYS[(h + g) % ALL_SHAPE_KEYS.length];
      if (!avoid[gCand]) {
        return { key: gCand, specific: false };
      }
    }
    return { key: firstMatch || pool[0] || "star", specific: Boolean(firstMatch) };
  }

  function hasSpecificIcon(wordObj, catId) {
    return resolveShapeKey(wordObj, catId).specific;
  }

  function getCardSvg(wordObj, catId, avoidMap) {
    var res = resolveShapeKey(wordObj, catId, avoidMap);
    var shape = SHAPES[res.key] || SHAPES.star;
    return svgWrap(shape.bg, shape.draw);
  }

  // Guarantees 0 duplicate picture shapes across all cards in a round!
  function buildRoundSvgs(pairs, catId) {
    var used = {};
    var map = {};
    (pairs || []).forEach(function (item) {
      var res = resolveShapeKey(item, catId, used);
      used[res.key] = true;
      var shape = SHAPES[res.key] || SHAPES.star;
      map[item.id] = svgWrap(shape.bg, shape.draw);
    });
    return map;
  }

  // Pick N words from a category/level prioritizing words that have distinct shapes so each picture card in a round looks unique!
  function pickVisualPairs(words, count, catId) {
    var target = count || 4;
    var scored = (words || []).map(function (w) {
      var res = resolveShapeKey(w, catId);
      return { w: w, shape: res.key, specific: res.specific, rand: Math.random() };
    });
    scored.sort(function (a, b) {
      if (a.specific !== b.specific) return a.specific ? -1 : 1;
      return a.rand - b.rand;
    });

    var picked = [];
    var usedShapes = {};
    var usedWords = {};
    // Pass 1: unique shapes + specific icons
    for (var i = 0; i < scored.length && picked.length < target; i++) {
      var item = scored[i];
      var wk = (item.w.word || "").toLowerCase().trim();
      if (usedWords[wk] || usedShapes[item.shape]) continue;
      usedWords[wk] = true;
      usedShapes[item.shape] = true;
      picked.push(item.w);
    }
    // Pass 2: fill remainder if category has fewer unique shapes than target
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
    buildRoundSvgs: buildRoundSvgs,
    hasSpecificIcon: hasSpecificIcon,
    pickVisualPairs: pickVisualPairs
  };
})();
