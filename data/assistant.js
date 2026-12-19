(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};

  var WARDROBE_ITEMS = [
    {
      id: "shirt-default",
      slot: "shirt",
      name: "เสื้อสีครามผ้าขาวม้า",
      desc: "ชุดประจำตัวของบักแหล่ เรียบง่ายเป็นกันเอง",
      price: 0
    },
    {
      id: "shirt-morhom",
      slot: "shirt",
      name: "เสื้อม่อฮ่อมพื้นเมือง",
      desc: "ผ้าฝ้ายย้อมครามเข้ม คอจีนกระดุมผ้า ใส่แล้วดูภูมิฐาน",
      price: 30
    },
    {
      id: "shirt-khit",
      slot: "shirt",
      name: "เสื้อลายผ้าขิดอีสาน",
      desc: "เสื้อคลุมแต่งลายทอขิดสีแดงทอง เท่แบบวัยรุ่นอีสาน",
      price: 55
    },
    {
      id: "shirt-raj",
      slot: "shirt",
      name: "ชุดไทยราชปะแตน (ภาคกลาง)",
      desc: "ชุดไทยชายสุดเนี้ยบ กระดุมทองหรูหรา ใส่แล้วสง่าทันตา",
      price: 95
    },
    {
      id: "shirt-sabai",
      slot: "shirt",
      name: "ชุดไทยห่มสไบสีทอง",
      desc: "สไบเฉียงสีทองอร่ามคู่ผ้าไหมไทย สวยสง่าแบบไทยแท้",
      price: 90
    },
    {
      id: "shirt-chutthai",
      slot: "shirt",
      name: "ชุดไทยจักรีสีชมพูกลีบบัว",
      desc: "สไบลูกไม้ปักดิ้นทองสีชมพูอ่อน งดงามอ่อนช้อย",
      price: 110
    },
    {
      id: "shirt-lanna",
      slot: "shirt",
      name: "ชุดล้านนาเสื้อปั๊ด (ภาคเหนือ)",
      desc: "เสื้อปั๊ดป้ายข้างแต่งแถบผ้าทอล้านนา สไตล์เจ้านายฝ่ายเหนือ",
      price: 45
    },
    {
      id: "shirt-phaekhama",
      slot: "shirt",
      name: "ชุดไหมมัดหมี่ (ภาคอีสาน)",
      desc: "เสื้อผ้าไหมมัดหมี่สีม่วงครามทอมือ ลายขิดขอบทอง",
      price: 60
    },
    {
      id: "shirt-batik",
      slot: "shirt",
      name: "เสื้อบาติกอันดามัน (ภาคใต้)",
      desc: "เสื้อผ้าปาเต๊ะลายคลื่นทะเลสีฟ้าคราม สดใสสไตล์ปักษ์ใต้",
      price: 50
    },
    {
      id: "shirt-yaya",
      slot: "shirt",
      name: "ชุดบาบ๋า-ย่าหยา (ภาคใต้)",
      desc: "เสื้อลูกไม้ย่าหยาสีขาวมุกปักลายดอกไม้ สวยหวานแบบภูเก็ต",
      price: 75
    },
    {
      id: "shirt-chong",
      slot: "shirt",
      name: "ชุดไทยประยุกต์ (ภาคกลาง)",
      desc: "เสื้อไทยแขนกระบอกสีเขียวใบตองขลิบทอง เรียบหรูดูดี",
      price: 70
    },
    {
      id: "head-default",
      slot: "head",
      name: "ทรงผมธรรมชาติ (ไม่ใส่หมวก)",
      desc: "ทรงผมแสกข้างสไตล์วัยรุ่นหล่อใส พร้อมลุยฝึกศัพท์",
      price: 0
    },
    {
      id: "head-ngob",
      slot: "head",
      name: "งอบสานไม้ไผ่",
      desc: "งอบไทยแท้สานมือ กันแดดกันฝนได้สบาย",
      price: 40
    },
    {
      id: "head-cap",
      slot: "head",
      name: "หมวกแก๊ปสีเขียวใบไม้",
      desc: "หมวกแก๊ปสไตล์นักเรียนอินเตอร์ คล่องแคล่วสดใส",
      price: 65
    },
    {
      id: "head-chada",
      slot: "head",
      name: "มงกุฎทองยอดแหลม",
      desc: "ไอเทมระดับตำนาน สำหรับคนขยันเก็บ XP ตัวจริง",
      price: 120
    },
    {
      id: "head-flower",
      slot: "head",
      name: "ดอกเอื้องทัดหู (ล้านนา)",
      desc: "ดอกเอื้องสีเหลืองทองทัดหูสุดละมุน กลิ่นอายภาคเหนือ",
      price: 35
    },
    {
      id: "acc-none",
      slot: "accessory",
      name: "ไม่ใส่ของแต่งเพิ่ม",
      desc: "ลุคธรรมชาติ สบายๆ",
      price: 0
    },
    {
      id: "acc-glasses",
      slot: "accessory",
      name: "แว่นตากลมเด็กเรียน",
      desc: "ใส่แล้วดูเป็นสายวิชาการ จำคำศัพท์แม่นขึ้น",
      price: 25
    },
    {
      id: "acc-sunglasses",
      slot: "accessory",
      name: "แว่นกันแดดสีเข้ม",
      desc: "เท่แบบไม่ต้องพูดเยอะ ออกเสียงคำไหนก็ดูโปร",
      price: 50
    },
    {
      id: "acc-khaen",
      slot: "accessory",
      name: "แคนอีสานพาดบ่า",
      desc: "เครื่องดนตรีพื้นบ้านคู่ใจ ม่วนซื่นทุกบทเรียน",
      price: 80
    },
    {
      id: "bg-default",
      slot: "bg",
      name: "พื้นหลังครีมใบตองอ่อน",
      desc: "ฉากหลังเรียบง่ายสบายตา ใช้เป็นค่าเริ่มต้น",
      price: 0
    },
    {
      id: "bg-field",
      slot: "bg",
      name: "ทุ่งนาอีสานยามเย็น",
      desc: "บรรยากาศแสงอาทิตย์ตกเหนือท้องทุ่งสีเขียวขจี",
      price: 35
    },
    {
      id: "bg-templefair",
      slot: "bg",
      name: "งานวัดยามค่ำคืน",
      desc: "ไฟราวสีสันสดใสและธงงานบุญสุดครึกครื้น",
      price: 60
    },
    {
      id: "bg-cafe",
      slot: "bg",
      name: "คาเฟ่ไม้สไตล์ไทย",
      desc: "มุมนั่งฝึกศัพท์อบอุ่นพร้อมโคมไฟและต้นไม้",
      price: 75
    },
    {
      id: "streak-shield",
      slot: "consumable",
      name: "ยันต์กันไฟ Streak ดับ",
      desc: "ช่วยรักษาสถิติวันต่อเนื่องอัตโนมัติถ้าเผลอขาดเรียน 1 วัน (พกได้สูงสุด 2 ชิ้น)",
      price: 40
    }
  ];

  var QUESTS = [
    { id: "q-lesson", title: "ผ่านด่านฝึก 1 ด่านวันนี้", target: 1, reward: 4, metric: "lessonsToday" },
    { id: "q-combo", title: "ตอบถูกติดกัน 4 ข้อในด่าน", target: 4, reward: 4, metric: "maxComboToday" },
    { id: "q-listen", title: "กดฟังเสียงคำศัพท์ 5 ครั้ง", target: 5, reward: 3, metric: "audioToday" },
    { id: "q-two-lessons", title: "ขยันคูณสอง: ผ่าน 2 ด่านวันนี้", target: 2, reward: 7, metric: "lessonsToday" },
    { id: "q-combo6", title: "มือปืนแม่นยำ: คอมโบ 6 ข้อติดกัน", target: 6, reward: 6, metric: "maxComboToday" },
    { id: "q-speed", title: "เล่นโหมดท้าทาย 60 วิ 1 รอบ", target: 1, reward: 5, metric: "speedRunsToday" },
    { id: "q-daily5", title: "ทำแผนฝึกด่วน 5 นาทีให้จบ 1 รอบ", target: 1, reward: 6, metric: "dailyPlanRunsToday" },
    { id: "q-pron", title: "ฝึกพูด/แยกเสียงในห้องออกเสียง (+6 XP)", target: 6, reward: 4, metric: "pronXpToday" },
    { id: "q-listen10", title: "ซึมซับสำเนียง: กดฟังเสียง 10 ครั้ง", target: 10, reward: 5, metric: "audioToday" }
  ];

  var BADGES = [
    { id: "starter", name: "มือใหม่ใจสู้", desc: "เริ่มต้นฝึกคำศัพท์กับบักแหล่" },
    { id: "three-lessons", name: "นักเรียนขยัน", desc: "ผ่านด่านสะสมครบ 3 ด่าน" },
    { id: "perfectionist", name: "แม่นเป๊ะ 100%", desc: "ผ่านด่านด้วยความแม่นยำ 100%" },
    { id: "fashionista", name: "สายเปย์บักแหล่", desc: "แลกชุดหรือไอเทมแต่งตัวให้บักแหล่" },
    { id: "speedster", name: "เจ้าพ่อสปีด", desc: "ทำคะแนนโหมด 60 วิ ได้ 8 คะแนนขึ้นไป" },
    { id: "vocab-master", name: "คลังศัพท์เดินได้", desc: "จำคำศัพท์แม่นยำครบ 20 คำขึ้นไป" }
  ];

  function renderBackgroundSvg(bgId, clipId) {
    var inner = "";
    if (bgId === "bg-field") {
      inner =
        '<rect x="0" y="0" width="100" height="100" fill="#F9C784"/>' +
        '<rect x="0" y="0" width="100" height="58" fill="#F4A261"/>' +
        '<circle cx="74" cy="34" r="11" fill="#FFE8A3"/>' +
        '<path d="M0 64 Q30 55 58 63 Q80 68 100 60 L100 100 L0 100 Z" fill="#52944B"/>' +
        '<path d="M0 76 Q45 70 100 78 L100 100 L0 100 Z" fill="#3B7A37"/>';
    } else if (bgId === "bg-templefair") {
      inner =
        '<rect x="0" y="0" width="100" height="100" fill="#1E2749"/>' +
        '<path d="M4 16 Q50 32 96 16" fill="none" stroke="#FAF6EE" stroke-width="1.4"/>' +
        '<circle cx="18" cy="21" r="3" fill="#FF6B6B"/>' +
        '<circle cx="34" cy="24" r="3" fill="#FFD166"/>' +
        '<circle cx="50" cy="25" r="3" fill="#06D6A0"/>' +
        '<circle cx="66" cy="24" r="3" fill="#FF6B6B"/>' +
        '<circle cx="82" cy="21" r="3" fill="#FFD166"/>' +
        '<circle cx="20" cy="48" r="1.4" fill="#FFF" opacity="0.7"/>' +
        '<circle cx="84" cy="42" r="1.6" fill="#FFF" opacity="0.7"/>';
    } else if (bgId === "bg-cafe") {
      inner =
        '<rect x="0" y="0" width="100" height="100" fill="#EFE2CE"/>' +
        '<rect x="0" y="68" width="100" height="32" fill="#C9A27A"/>' +
        '<line x1="22" y1="0" x2="22" y2="20" stroke="#4A3728" stroke-width="1.6"/>' +
        '<path d="M14 20 L30 20 L26 14 L18 14 Z" fill="#D97706"/>' +
        '<ellipse cx="82" cy="63" rx="8" ry="12" fill="#4F8A5B"/>';
    } else {
      inner = '<rect x="0" y="0" width="100" height="100" fill="#F3EAD8"/>';
    }

    return (
      '<defs><clipPath id="' + clipId + '"><circle cx="50" cy="50" r="46"/></clipPath></defs>' +
      '<g clip-path="url(#' + clipId + ')">' + inner + "</g>" +
      '<circle cx="50" cy="50" r="47" fill="none" stroke="#2E8B57" stroke-width="3"/>'
    );
  }

  function renderShirtSvg(shirtId) {
    if (shirtId === "shirt-morhom") {
      return (
        '<path d="M22 92 C24 74 36 70 50 70 C64 70 76 74 78 92 Z" fill="#1D3557"/>' +
        '<path d="M41 70 L50 78 L59 70" fill="none" stroke="#8ECAE6" stroke-width="2.2"/>' +
        '<line x1="50" y1="77" x2="50" y2="92" stroke="#8ECAE6" stroke-width="2"/>' +
        '<circle cx="50" cy="81" r="1.4" fill="#FAF6EE"/>' +
        '<circle cx="50" cy="87" r="1.4" fill="#FAF6EE"/>'
      );
    }
    if (shirtId === "shirt-khit") {
      return (
        '<path d="M22 92 C24 74 36 70 50 70 C64 70 76 74 78 92 Z" fill="#8C2D19"/>' +
        '<path d="M36 71 L38 92 M64 71 L62 92" stroke="#E69F26" stroke-width="3.2"/>' +
        '<path d="M36 79 L41 76 L36 73 M64 79 L59 76 L64 73" stroke="#FAF6EE" stroke-width="1.6" fill="none"/>' +
        '<path d="M44 71 L50 92 L56 71 Z" fill="#FAF6EE"/>'
      );
    }
    if (shirtId === "shirt-raj") {
      return (
        '<path d="M22 92 C24 74 36 70 50 70 C64 70 76 74 78 92 Z" fill="#F4EAD5" stroke="#C9A86A" stroke-width="1.5"/>' +
        '<rect x="43" y="69" width="14" height="6" rx="2" fill="#E6D5B3" stroke="#C9A86A" stroke-width="1.2"/>' +
        '<line x1="50" y1="75" x2="50" y2="92" stroke="#C9A86A" stroke-width="1.8"/>' +
        '<circle cx="50" cy="80" r="1.7" fill="#D97706"/>' +
        '<circle cx="50" cy="87" r="1.7" fill="#D97706"/>'
      );
    }
    if (shirtId === "shirt-sabai") {
      return (
        '<path d="M24 92 C26 75 37 71 50 71 C63 71 74 75 76 92 Z" fill="#7B2CBF"/>' +
        '<path d="M30 72 L66 92 L76 92 L40 70 Z" fill="#F4B400" stroke="#B7791F" stroke-width="1.1"/>' +
        '<path d="M34 73 L69 92" stroke="#FFF3C4" stroke-width="1.4" opacity="0.85"/>' +
        '<circle cx="38" cy="76" r="2" fill="#D97706"/>'
      );
    }
    if (shirtId === "shirt-chutthai") {
      return (
        '<path d="M24 92 C26 75 37 71 50 71 C63 71 74 75 76 92 Z" fill="#F9A8D4"/>' +
        '<path d="M29 72 L65 92 L76 92 L41 70 Z" fill="#F472B6" stroke="#DB2777" stroke-width="1.1"/>' +
        '<path d="M33 72 L68 92" stroke="#FDE68A" stroke-width="2" stroke-dasharray="2.5 2"/>' +
        '<circle cx="39" cy="76" r="2.2" fill="#F59E0B"/>'
      );
    }
    if (shirtId === "shirt-lanna") {
      return (
        '<path d="M22 92 C24 74 36 70 50 70 C64 70 76 74 78 92 Z" fill="#FAF6EE" stroke="#D1C7B7" stroke-width="1.2"/>' +
        '<path d="M38 70 L58 92" stroke="#B91C1C" stroke-width="3.6"/>' +
        '<path d="M38 70 L58 92" stroke="#F59E0B" stroke-width="1.1"/>' +
        '<circle cx="52" cy="83" r="1.5" fill="#B91C1C"/>' +
        '<circle cx="56" cy="88" r="1.5" fill="#B91C1C"/>'
      );
    }
    if (shirtId === "shirt-phaekhama") {
      return (
        '<path d="M22 92 C24 74 36 70 50 70 C64 70 76 74 78 92 Z" fill="#4C1D95"/>' +
        '<path d="M33 72 L50 86 L67 72" fill="none" stroke="#F59E0B" stroke-width="2.4"/>' +
        '<path d="M27 83 Q50 88 73 83" stroke="#DDD6FE" stroke-width="1.5" stroke-dasharray="3 2" fill="none"/>'
      );
    }
    if (shirtId === "shirt-batik") {
      return (
        '<path d="M22 92 C24 74 36 70 50 70 C64 70 76 74 78 92 Z" fill="#0284C7"/>' +
        '<path d="M40 70 L50 80 L60 70" fill="#E0F2FE" stroke="#0369A1" stroke-width="1.2"/>' +
        '<circle cx="34" cy="83" r="3" fill="#38BDF8" opacity="0.8"/>' +
        '<circle cx="65" cy="82" r="2.8" fill="#FDE047" opacity="0.85"/>' +
        '<path d="M26 89 Q38 83 50 89 Q62 95 74 89" stroke="#BAE6FD" stroke-width="1.6" fill="none"/>'
      );
    }
    if (shirtId === "shirt-yaya") {
      return (
        '<path d="M22 92 C24 74 36 70 50 70 C64 70 76 74 78 92 Z" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="1.3"/>' +
        '<path d="M41 70 L50 89 L59 70" fill="none" stroke="#EC4899" stroke-width="1.6" stroke-dasharray="2 2"/>' +
        '<circle cx="36" cy="82" r="2.1" fill="#F472B6" opacity="0.75"/>' +
        '<circle cx="64" cy="82" r="2.1" fill="#F472B6" opacity="0.75"/>' +
        '<circle cx="50" cy="79" r="1.7" fill="#F59E0B"/>'
      );
    }
    if (shirtId === "shirt-chong") {
      return (
        '<path d="M22 92 C24 74 36 70 50 70 C64 70 76 74 78 92 Z" fill="#2E8B57"/>' +
        '<path d="M41 70 Q50 78 59 70" fill="none" stroke="#FBBF24" stroke-width="2.4"/>' +
        '<path d="M25 87 L75 87" stroke="#FBBF24" stroke-width="1.6" opacity="0.85"/>'
      );
    }
    return (
      '<path d="M22 92 C24 74 36 70 50 70 C64 70 76 74 78 92 Z" fill="#2B6CB0"/>' +
      '<path d="M32 72 Q50 82 68 72 L65 82 Q50 89 35 82 Z" fill="#C84B31"/>' +
      '<path d="M38 74 L41 83 M46 76 L48 85 M54 76 L52 85 M62 74 L59 83" stroke="#FAF6EE" stroke-width="2" opacity="0.85"/>'
    );
  }

  function renderHeadSvg(headId) {
    if (headId === "head-ngob") {
      return (
        '<path d="M12 28 Q50 3 88 28 Q50 33 12 28 Z" fill="#D9A760" stroke="#8C5E22" stroke-width="2"/>' +
        '<path d="M32 21 Q50 7 68 21" fill="none" stroke="#8C5E22" stroke-width="1.8"/>' +
        '<path d="M22 25 Q50 20 78 25" fill="none" stroke="#8C5E22" stroke-width="1.4"/>'
      );
    }
    if (headId === "head-cap") {
      return (
        '<path d="M28 29 C28 13 40 10 50 10 C62 10 72 15 72 29 Z" fill="#2E8B57" stroke="#1E5D3A" stroke-width="1.7"/>' +
        '<path d="M28 28 Q54 23 82 30 Q64 34 46 31 Z" fill="#216A41"/>' +
        '<circle cx="50" cy="19" r="3.4" fill="#FAF6EE"/>'
      );
    }
    if (headId === "head-chada") {
      return (
        '<path d="M31 25 L36 12 L43 18 L50 3 L57 18 L64 12 L69 25 Z" fill="#F2B705" stroke="#9A6B00" stroke-width="1.7" stroke-linejoin="round"/>' +
        '<rect x="31" y="23" width="38" height="5" rx="2" fill="#D97706" stroke="#9A6B00" stroke-width="1.3"/>' +
        '<circle cx="50" cy="18" r="2.2" fill="#C84B31"/>'
      );
    }
    if (headId === "head-flower") {
      return (
        '<g transform="translate(69 34)">' +
        '<circle cx="0" cy="-3" r="3.2" fill="#FDE047" stroke="#CA8A04" stroke-width="0.8"/>' +
        '<circle cx="3" cy="0" r="3.2" fill="#FEF08A" stroke="#CA8A04" stroke-width="0.8"/>' +
        '<circle cx="0" cy="3" r="3.2" fill="#FDE047" stroke="#CA8A04" stroke-width="0.8"/>' +
        '<circle cx="-3" cy="0" r="3.2" fill="#FEF08A" stroke="#CA8A04" stroke-width="0.8"/>' +
        '<circle cx="0" cy="0" r="1.7" fill="#EA580C"/>' +
        "</g>"
      );
    }
    return "";
  }

  function renderAccessorySvg(accId) {
    if (accId === "acc-glasses") {
      return (
        '<circle cx="41" cy="44" r="6.8" fill="none" stroke="#3D2B1F" stroke-width="2"/>' +
        '<circle cx="59" cy="44" r="6.8" fill="none" stroke="#3D2B1F" stroke-width="2"/>' +
        '<line x1="47.8" y1="44" x2="52.2" y2="44" stroke="#3D2B1F" stroke-width="2"/>'
      );
    }
    if (accId === "acc-sunglasses") {
      return (
        '<rect x="33" y="39" width="15" height="10" rx="3.5" fill="#1B201E" stroke="#000" stroke-width="1.4"/>' +
        '<rect x="52" y="39" width="15" height="10" rx="3.5" fill="#1B201E" stroke="#000" stroke-width="1.4"/>' +
        '<line x1="48" y1="42" x2="52" y2="42" stroke="#1B201E" stroke-width="2.2"/>' +
        '<line x1="36" y1="41.5" x2="41" y2="41.5" stroke="#FFF" stroke-width="1.2" opacity="0.5"/>' +
        '<line x1="55" y1="41.5" x2="60" y2="41.5" stroke="#FFF" stroke-width="1.2" opacity="0.5"/>'
      );
    }
    if (accId === "acc-khaen") {
      return (
        '<g transform="rotate(-18 76 74)">' +
        '<rect x="70" y="42" width="3" height="44" rx="1" fill="#D9A760" stroke="#7A5218" stroke-width="0.9"/>' +
        '<rect x="74" y="38" width="3" height="48" rx="1" fill="#E6B973" stroke="#7A5218" stroke-width="0.9"/>' +
        '<rect x="78" y="44" width="3" height="42" rx="1" fill="#D9A760" stroke="#7A5218" stroke-width="0.9"/>' +
        '<rect x="69" y="64" width="13" height="7" rx="2" fill="#5C3A16"/>' +
        "</g>"
      );
    }
    return "";
  }

  var SKIN_TONES = [
    { id: "fair", name: "ขาวอมชมพู", face: "#F6CBA8", neck: "#E8B48E", shadow: "#D59A72", ear: "#EBB995", nose: "#D1956E" },
    { id: "warm", name: "ขาวเหลืองไทย", face: "#F0BA8E", neck: "#E0A478", shadow: "#C98B60", ear: "#E5AA80", nose: "#C6865D" },
    { id: "tan", name: "ผิวสองสี", face: "#D99B6C", neck: "#C88758", shadow: "#AE7044", ear: "#CE9062", nose: "#A6693E" },
    { id: "deep", name: "ผิวเข้มคม", face: "#B6764C", neck: "#A3643D", shadow: "#8B502C", ear: "#AA6B42", nose: "#824A28" }
  ];

  var HAIR_STYLES = [
    { id: "comma", name: "แสกคอมม่า (ชาย)" },
    { id: "twoblock", name: "ทูบล็อกหน้าม้า" },
    { id: "slick", name: "ปาดเสยเปิดหน้า" },
    { id: "mullet", name: "มัลเล็ตวัยรุ่น" },
    { id: "longwave", name: "ผมยาวลอนสวย" },
    { id: "bob", name: "ผมบ๊อบประบ่า" },
    { id: "ponytail", name: "รวบหางม้าน่ารัก" }
  ];

  var HAIR_COLORS = [
    { id: "black", name: "ดำธรรมชาติ", main: "#1F1918", shine: "#403432" },
    { id: "darkbrown", name: "น้ำตาลเข้ม", main: "#4A3222", shine: "#6E4D36" },
    { id: "caramel", name: "น้ำตาลคาราเมล", main: "#7D4E2A", shine: "#A36B3F" },
    { id: "blonde", name: "บลอนด์ทอง", main: "#C69A42", shine: "#E2BA64" }
  ];

  function findById(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function renderHairBackSvg(hairStyleId, hc) {
    if (hairStyleId === "mullet") {
      return (
        '<path d="M27 42 C24 54 25 65 29 70 L35 66 L33 44 Z" fill="' + hc.main + '"/>' +
        '<path d="M73 42 C76 54 75 65 71 70 L65 66 L67 44 Z" fill="' + hc.main + '"/>'
      );
    }
    if (hairStyleId === "longwave") {
      return (
        '<path d="M26 36 C21 52 21 72 25 84 L38 78 L34 40 Z" fill="' + hc.main + '"/>' +
        '<path d="M74 36 C79 52 79 72 75 84 L62 78 L66 40 Z" fill="' + hc.main + '"/>'
      );
    }
    if (hairStyleId === "bob") {
      return (
        '<path d="M27 36 C23 50 24 62 30 67 L37 62 L34 40 Z" fill="' + hc.main + '"/>' +
        '<path d="M73 36 C77 50 76 62 70 67 L63 62 L66 40 Z" fill="' + hc.main + '"/>'
      );
    }
    if (hairStyleId === "ponytail") {
      return (
        '<path d="M50 18 C64 14 78 24 76 46 C75 56 71 64 67 68 C66 56 68 42 58 29 Z" fill="' + hc.main + '"/>' +
        '<circle cx="64" cy="24" r="3" fill="#EC4899"/>'
      );
    }
    return "";
  }

  function renderHairSvg(hairStyleId, hc) {
    if (hairStyleId === "longwave" || hairStyleId === "bob" || hairStyleId === "ponytail") {
      return (
        '<path d="M29 41 C28 22 37 12.5 50 12.5 C63 12.5 72 22 71 41 C69 32 64 26 57 25 C52 24.5 50 28 49 32 C47 26.5 41 25 36 27.5 C32 30 30 35 29 41 Z" fill="' + hc.main + '"/>' +
        '<path d="M38 18 Q50 14 62 18" stroke="' + hc.shine + '" stroke-width="1.7" fill="none" stroke-linecap="round" opacity="0.8"/>'
      );
    }
    if (hairStyleId === "twoblock") {
      return (
        '<path d="M29.5 41 C28 23 37 13 50 13 C63 13 72 23 70.5 41 C69 34 65 30 61 29 L57 36 L53 29 L48 37 L44 29 L39 36 L35 30 C32 32 30.5 36 29.5 41 Z" fill="' + hc.main + '"/>' +
        '<path d="M38 19 Q50 15 62 19" stroke="' + hc.shine + '" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.75"/>'
      );
    }
    if (hairStyleId === "slick") {
      return (
        '<path d="M29.5 40 C28.5 24 36 12 50 11.5 C64 12 71.5 24 70.5 40 C68.5 31 63 23 50 22.5 C37 23 31.5 31 29.5 40 Z" fill="' + hc.main + '"/>' +
        '<path d="M39 17.5 Q50 13 61 17.5" stroke="' + hc.shine + '" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.8"/>' +
        '<path d="M43 20 Q50 17 57 20" stroke="' + hc.shine + '" stroke-width="1.3" fill="none" stroke-linecap="round" opacity="0.6"/>'
      );
    }
    if (hairStyleId === "mullet") {
      return (
        '<path d="M29.5 41 C28 23 37 13 50 13 C63 13 72 23 70.5 41 C68 33 63 27 56 26.5 L51 35 L46 26.5 C38 27 32 33 29.5 41 Z" fill="' + hc.main + '"/>' +
        '<path d="M48 21 C44 26 40 31 38 37 C42 33 46 29 49 24 Z" fill="' + hc.main + '"/>' +
        '<path d="M39 18.5 Q49 15 60 18.5" stroke="' + hc.shine + '" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.75"/>'
      );
    }
    // default: comma
    return (
      '<path d="M29.5 41 C28 24 37 13.5 50 13.5 C63 13.5 72 24 70.5 41 C69.5 33.5 66 28.5 61 27 C57 25.8 53 28 51.5 33.5 C50 28.5 46 25 41 26.5 C35 28.2 31 33.5 29.5 41 Z" fill="' + hc.main + '"/>' +
      '<path d="M47 21 C43 26 39 31 37 36.5 C40.5 33.5 45 29.5 49 24.5 Z" fill="' + hc.main + '"/>' +
      '<path d="M52 21.5 C56.5 26 60.5 31 62 36 C58.5 33 54.5 29 51 24.5 Z" fill="' + hc.main + '"/>' +
      '<path d="M39 19.5 Q47 16 56 18.5" stroke="' + hc.shine + '" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.7"/>'
    );
  }

  function getSleeveColor(shirtId) {
    if (shirtId === "shirt-morhom") return "#1D3557";
    if (shirtId === "shirt-khit") return "#8C2D19";
    if (shirtId === "shirt-raj") return "#F4EAD5";
    if (shirtId === "shirt-sabai") return "#7B2CBF";
    if (shirtId === "shirt-chutthai") return "#F9A8D4";
    if (shirtId === "shirt-lanna") return "#FAF6EE";
    if (shirtId === "shirt-phaekhama") return "#4C1D95";
    if (shirtId === "shirt-batik") return "#0284C7";
    if (shirtId === "shirt-yaya") return "#FFFDF9";
    if (shirtId === "shirt-chong") return "#2E8B57";
    return "#2B6CB0";
  }

  function renderArmsSvg(mood, shirtId, skin) {
    var sleeve = getSleeveColor(shirtId);
    var leftArm =
      '<g class="baklae-arm-left">' +
      '<path d="M28 77 L22 92" stroke="' + sleeve + '" stroke-width="7.5" stroke-linecap="round"/>' +
      '<circle cx="22" cy="93" r="4.1" fill="' + skin.face + '"/>' +
      "</g>";

    if (mood === "cheer") {
      leftArm =
        '<g class="baklae-arm-left">' +
        '<path d="M29 77 Q19 73 17 59" stroke="' + skin.face + '" stroke-width="5.2" fill="none" stroke-linecap="round"/>' +
        '<path d="M29 77 Q22 75 20 69" stroke="' + sleeve + '" stroke-width="7.4" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="16.8" cy="56.5" rx="3.8" ry="4.2" fill="' + skin.face + '"/>' +
        "</g>";
      var rightCheer =
        '<g class="baklae-arm-right">' +
        '<path d="M71 77 Q81 73 83 59" stroke="' + skin.face + '" stroke-width="5.2" fill="none" stroke-linecap="round"/>' +
        '<path d="M71 77 Q78 75 80 69" stroke="' + sleeve + '" stroke-width="7.4" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="83.2" cy="56.5" rx="3.8" ry="4.2" fill="' + skin.face + '"/>' +
        "</g>";
      return leftArm + rightCheer;
    }

    if (mood === "wave") {
      return (
        leftArm +
        '<g class="baklae-arm-right">' +
        '<path d="M71 77 Q82 74 83 59" stroke="' + skin.face + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<path d="M71 77 Q78 75 80 70" stroke="' + sleeve + '" stroke-width="7.4" fill="none" stroke-linecap="round"/>' +
        '<g class="baklae-forearm">' +
        '<ellipse cx="83" cy="56" rx="4" ry="4.4" fill="' + skin.face + '"/>' +
        "</g>" +
        "</g>"
      );
    }

    if (mood === "snack") {
      return (
        leftArm +
        '<g class="baklae-arm-right">' +
        '<path d="M72 78 L81 84" stroke="' + sleeve + '" stroke-width="7.2" stroke-linecap="round"/>' +
        '<g class="baklae-forearm">' +
        '<path d="M81 84 L64 68" stroke="' + skin.face + '" stroke-width="4.8" stroke-linecap="round"/>' +
        '<circle cx="63" cy="67" r="3.9" fill="' + skin.face + '"/>' +
        '<path d="M56 61 L64 59 L65 67 L57 67 Z" fill="#52944B" stroke="#2E6B34" stroke-width="0.9"/>' +
        '<circle cx="59" cy="61" r="2.8" fill="#FFFDF5" stroke="#D9CBB2" stroke-width="0.8"/>' +
        "</g>" +
        "</g>"
      );
    }

    if (mood === "drink") {
      return (
        leftArm +
        '<g class="baklae-arm-right">' +
        '<path d="M72 78 L81 85" stroke="' + sleeve + '" stroke-width="7.2" stroke-linecap="round"/>' +
        '<g class="baklae-forearm">' +
        '<path d="M81 85 L66 70" stroke="' + skin.face + '" stroke-width="4.8" stroke-linecap="round"/>' +
        '<line x1="62" y1="64" x2="53" y2="57" stroke="#FF9600" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M59 64 L69 64 L67 76 L61 76 Z" fill="#E3F5FF" stroke="#1CB0F6" stroke-width="1.2"/>' +
        '<path d="M60.2 68 L67.8 68 L66.6 75 L61.4 75 Z" fill="#C9783B" opacity="0.85"/>' +
        '<circle cx="66" cy="70" r="3.8" fill="' + skin.face + '"/>' +
        "</g>" +
        "</g>"
      );
    }

    if (mood === "think") {
      return (
        leftArm +
        '<g class="baklae-arm-right">' +
        '<path d="M72 78 L80 84" stroke="' + sleeve + '" stroke-width="7.2" stroke-linecap="round"/>' +
        '<g class="baklae-forearm">' +
        '<path d="M80 84 L57 66" stroke="' + skin.face + '" stroke-width="4.8" stroke-linecap="round"/>' +
        '<circle cx="55.5" cy="64.5" r="3.8" fill="' + skin.face + '"/>' +
        "</g>" +
        "</g>"
      );
    }

    if (mood === "fire") {
      return (
        '<g class="baklae-arm-left">' +
        '<path d="M29 77 Q18 70 15 54" stroke="' + skin.face + '" stroke-width="5.2" fill="none" stroke-linecap="round"/>' +
        '<path d="M29 77 Q22 74 19 67" stroke="' + sleeve + '" stroke-width="7.4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="15" cy="52" r="4.3" fill="' + skin.face + '"/>' +
        "</g>" +
        '<g class="baklae-arm-right">' +
        '<path d="M71 77 Q82 70 85 54" stroke="' + skin.face + '" stroke-width="5.2" fill="none" stroke-linecap="round"/>' +
        '<path d="M71 77 Q78 74 81 67" stroke="' + sleeve + '" stroke-width="7.4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="85" cy="52" r="4.3" fill="' + skin.face + '"/>' +
        "</g>"
      );
    }

    if (mood === "smug") {
      return (
        leftArm +
        '<g class="baklae-arm-right">' +
        '<path d="M72 78 L82 82" stroke="' + sleeve + '" stroke-width="7.2" stroke-linecap="round"/>' +
        '<g class="baklae-forearm">' +
        '<path d="M82 82 L78 64" stroke="' + skin.face + '" stroke-width="4.8" stroke-linecap="round"/>' +
        '<circle cx="78" cy="63" r="4.1" fill="' + skin.face + '"/>' +
        '<path d="M78 60 L78 53" stroke="' + skin.face + '" stroke-width="3.1" stroke-linecap="round"/>' +
        "</g>" +
        "</g>"
      );
    }

    if (mood === "shock") {
      return (
        '<g class="baklae-arm-left">' +
        '<path d="M29 78 L21 67 L32 54" stroke="' + skin.face + '" stroke-width="4.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M29 78 L23 70" stroke="' + sleeve + '" stroke-width="7.2" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="32.5" cy="52.5" rx="3.7" ry="4.4" fill="' + skin.face + '"/>' +
        "</g>" +
        '<g class="baklae-arm-right">' +
        '<path d="M71 78 L79 67 L68 54" stroke="' + skin.face + '" stroke-width="4.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M71 78 L77 70" stroke="' + sleeve + '" stroke-width="7.2" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="67.5" cy="52.5" rx="3.7" ry="4.4" fill="' + skin.face + '"/>' +
        "</g>"
      );
    }

    if (mood === "facepalm") {
      return (
        leftArm +
        '<g class="baklae-arm-right">' +
        '<path d="M72 78 L80 68" stroke="' + sleeve + '" stroke-width="7.2" stroke-linecap="round"/>' +
        '<g class="baklae-forearm">' +
        '<path d="M80 68 L57 44" stroke="' + skin.face + '" stroke-width="5" stroke-linecap="round"/>' +
        '<ellipse cx="54" cy="40" rx="6.2" ry="5.1" fill="' + skin.face + '" stroke="' + skin.shadow + '" stroke-width="0.9"/>' +
        "</g>" +
        "</g>"
      );
    }

    if (mood === "tease") {
      return (
        leftArm +
        '<g class="baklae-arm-right">' +
        '<path d="M71 77 Q81 74 83 62" stroke="' + skin.face + '" stroke-width="4.9" fill="none" stroke-linecap="round"/>' +
        '<path d="M71 77 Q78 75 80 70" stroke="' + sleeve + '" stroke-width="7.4" fill="none" stroke-linecap="round"/>' +
        '<g class="baklae-forearm">' +
        '<circle cx="83" cy="60" r="3.9" fill="' + skin.face + '"/>' +
        '<path d="M81 58 L78.5 51.5 M84.5 58 L86.5 51.5" stroke="' + skin.face + '" stroke-width="2.4" stroke-linecap="round"/>' +
        "</g>" +
        "</g>"
      );
    }

    if (mood === "cry") {
      return (
        '<g class="baklae-arm-left">' +
        '<path d="M29 78 L22 65 L35 55" stroke="' + skin.face + '" stroke-width="4.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M29 78 L24 69" stroke="' + sleeve + '" stroke-width="7.2" fill="none" stroke-linecap="round"/>' +
        '<circle cx="36" cy="54" r="3.8" fill="' + skin.face + '"/>' +
        "</g>" +
        '<g class="baklae-arm-right">' +
        '<path d="M71 78 L78 65 L65 55" stroke="' + skin.face + '" stroke-width="4.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M71 78 L76 69" stroke="' + sleeve + '" stroke-width="7.2" fill="none" stroke-linecap="round"/>' +
        '<circle cx="64" cy="54" r="3.8" fill="' + skin.face + '"/>' +
        "</g>"
      );
    }

    var rightArm =
      '<g class="baklae-arm-right">' +
      '<path d="M72 77 L78 92" stroke="' + sleeve + '" stroke-width="7.5" stroke-linecap="round"/>' +
      '<circle cx="78" cy="93" r="4.1" fill="' + skin.face + '"/>' +
      "</g>";

    return leftArm + rightArm;
  }

  function renderMoodFxSvg(mood) {
    if (mood === "fire") {
      return (
        '<g class="baklae-fx baklae-fx-fire">' +
        '<path d="M15 24 L17.5 18 L20 24 L26 26.5 L20 29 L17.5 35 L15 29 L9 26.5 Z" fill="#F59E0B"/>' +
        '<path d="M82 18 L84 13 L86 18 L91 20 L86 22 L84 27 L82 22 L77 20 Z" fill="#FBBF24"/>' +
        '<circle cx="22" cy="14" r="2.2" fill="#F97316"/>' +
        '<circle cx="84" cy="34" r="2" fill="#F59E0B"/>' +
        "</g>"
      );
    }
    if (mood === "smug") {
      return (
        '<g class="baklae-fx baklae-fx-spark">' +
        '<path d="M81 20 L83 14 L85 20 L91 22 L85 24 L83 30 L81 24 L75 22 Z" fill="#38BDF8"/>' +
        "</g>"
      );
    }
    if (mood === "shock") {
      return (
        '<g class="baklae-fx baklae-fx-shock">' +
        '<path d="M81 23 C81 23 85.5 29 85.5 32 A4.5 4.5 0 0 1 76.5 32 C76.5 29 81 23 81 23 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="1"/>' +
        '<rect x="14.5" y="15" width="3.5" height="11" rx="1.7" fill="#EF4444"/>' +
        '<circle cx="16.2" cy="30" r="2" fill="#EF4444"/>' +
        "</g>"
      );
    }
    if (mood === "facepalm") {
      return (
        '<g class="baklae-fx baklae-fx-sweat">' +
        '<path d="M77 25 C77 25 81 30 81 32.8 A4 4 0 0 1 73 32.8 C73 30 77 25 77 25 Z" fill="#60A5FA" stroke="#2563EB" stroke-width="0.9"/>' +
        "</g>"
      );
    }
    if (mood === "tease") {
      return (
        '<g class="baklae-fx baklae-fx-spark">' +
        '<path d="M16 20 L18 15 L20 20 L25 22 L20 24 L18 29 L16 24 L11 22 Z" fill="#EC4899"/>' +
        "</g>"
      );
    }
    if (mood === "sleep") {
      return (
        '<g class="baklae-fx baklae-fx-zzz">' +
        '<text x="72" y="29" font-size="11" font-weight="900" fill="#6366F1" font-family="Nunito,sans-serif">Z</text>' +
        '<text x="81" y="20" font-size="8.5" font-weight="900" fill="#818CF8" font-family="Nunito,sans-serif">z</text>' +
        "</g>"
      );
    }
    return "";
  }

  // =========================================================================
  // v138: Feminine face pass — softer round face & chin, slimmer neck, bigger sparkling eyes,
  // winged lashes, thin arched brows, glossy pink lips, stronger blush & soft eyeshadow.
  // (Only runs when equipped.gender === "female"; male face stays untouched.)
  // =========================================================================
  function feminizeFaceSvg(svg) {
    if (!svg) return svg;
    var out = String(svg);
    function swap(from, to) { out = out.split(from).join(to); }

    // Rounder face with softer V-shaped chin (instead of the sharp masculine jaw)
    swap("M31.5 34 C31.5 22 39.5 17 50 17 C60.5 17 68.5 22 68.5 34 L67.2 48.5 C66.2 57.2 57.5 64.2 50 65.2 C42.5 64.2 33.8 57.2 32.8 48.5 Z",
         "M32.5 35 C32.5 23 39.8 17.5 50 17.5 C60.2 17.5 67.5 23 67.5 35 L66.6 46 C65.4 56 58.4 64.6 50 66 C41.6 64.6 34.6 56 33.4 46 Z");

    // Slimmer, more delicate neck
    swap("M44 61 L44 73 Q50 76 56 73 L56 61 Z", "M45.6 61 L45.6 73 Q50 75.4 54.4 73 L54.4 61 Z");
    swap("M44 63 Q50 67 56 63 L56 66 Q50 69 44 66 Z", "M45.6 63 Q50 66.4 54.4 63 L54.4 65.6 Q50 68.6 45.6 65.6 Z");

    // Bigger rosy blush
    out = out.replace(/<ellipse cx="(37\.5|62\.5)" cy="50\.5"[^>]*\/>/g, function (m, cx) {
      return '<ellipse cx="' + cx + '" cy="51" rx="5" ry="2.7" fill="#F58BA0" opacity="0.5"/>';
    });

    // Smaller, softer nose + soft pink eyeshadow above the eyes
    swap("M50 42.5 L49.3 49.5 Q50.2 51 51.6 49.5",
         "M50 45.5 L49.6 49.2 Q50.4 50.3 51.3 49.2");
    out = out.replace(/(<path d="M50 45\.5 L49\.6 49\.2 Q50\.4 50\.3 51\.3 49\.2"[^>]*\/>)/,
      '<ellipse cx="41" cy="41.6" rx="5.4" ry="2.3" fill="#F4A6BA" opacity="0.34"/>' +
      '<ellipse cx="59" cy="41.6" rx="5.4" ry="2.3" fill="#F4A6BA" opacity="0.34"/>' +
      '$1');

    // Thin high-arched brows (neutral state)
    swap("M35 38.5 Q40 36.2 45.5 38.2", "M34.8 38 Q40 33.6 46 36.6");
    swap("M54.5 38.2 Q60 36.2 65 38.5", "M54 36.6 Q60 33.6 65.2 38");

    // Big sparkling eyes with winged lashes (neutral state)
    swap("M36.5 43.2 Q41 40.5 45.5 43.2", "M35.6 43.6 Q41 38.6 46.4 43.6");
    swap("M54.5 43.2 Q59 40.5 63.5 43.2", "M53.6 43.6 Q59 38.6 64.4 43.6");
    swap("M36 42.6 L33.8 40.6 M64 42.6 L66.2 40.6", "M35.6 43.4 L32.4 40.8 M64.4 43.4 L67.6 40.8");
    swap('stroke="#1E1815" stroke-width="1.5" stroke-linecap="round"/>', 'stroke="#1E1815" stroke-width="2.3" stroke-linecap="round"/>');
    swap('rx="4.1" ry="3.5" fill="#FFFDFB"', 'rx="4.6" ry="4.3" fill="#FFFDFB"');
    swap('r="2.7" fill="#231915"', 'r="3.3" fill="#231915"');
    swap('r="1.05" fill="#FFF"', 'r="1.4" fill="#FFF"');

    // Glossy pink lips instead of a thin masculine smile line
    swap("#D85B5B", "#EE7C8F");
    swap("#8E3535", "#B83B55");
    out = out.replace(/<path d="M43 55\.5 Q50 60\.5 57 54\.8" stroke="#9C5248" stroke-width="2\.2" fill="none" stroke-linecap="round"\/>/g,
      '<path d="M44.4 56.2 Q47 54.3 50 55.8 Q53 54.3 55.6 56.2 Q50 62.4 44.4 56.2 Z" fill="#F07C93" stroke="#B83B55" stroke-width="1" stroke-linejoin="round"/>' +
      '<path d="M46.6 57.4 Q50 59.2 53.4 57.4" stroke="#FFE4EA" stroke-width="0.9" fill="none" stroke-linecap="round" opacity="0.85"/>');
    return out;
  }

  function getBakLaeSvg(mood, equipped) {
    var base = getBakLaeSvgBase(mood, equipped);
    return equipped && equipped.gender === "female" ? feminizeFaceSvg(base) : base;
  }

  function getBakLaeSvgBase(mood, equipped) {
    var eq = equipped || {};
    var isFemale = eq.gender === "female";
    var skin = findById(SKIN_TONES, eq.skin || "fair");
    var hairColor = findById(HAIR_COLORS, eq.hairColor || "black");
    var hairStyleId = eq.hairStyle || (isFemale ? "longwave" : "comma");
    var shirtId = eq.shirt || "shirt-default";

    var brows =
      mood === "oops" || mood === "cry"
        ? '<path d="M35 38 Q40 37 45 39.5" stroke="' + hairColor.main + '" stroke-width="' + (isFemale ? "1.7" : "2.1") + '" fill="none" stroke-linecap="round"/><path d="M55 39.5 Q60 37 65 38" stroke="' + hairColor.main + '" stroke-width="' + (isFemale ? "1.7" : "2.1") + '" fill="none" stroke-linecap="round"/>'
        : mood === "shock"
        ? '<path d="M35 35.5 Q40.5 32 46 35.5" stroke="' + hairColor.main + '" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M54 35.5 Q59.5 32 65 35.5" stroke="' + hairColor.main + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
        : mood === "smug"
        ? '<path d="M35 39 Q40 38 45.5 39" stroke="' + hairColor.main + '" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M54 37.5 Q59.5 32.5 65.5 36.2" stroke="' + hairColor.main + '" stroke-width="2.3" fill="none" stroke-linecap="round"/>'
        : mood === "facepalm"
        ? '<path d="M35 37.5 L45 40" stroke="' + hairColor.main + '" stroke-width="2.2" stroke-linecap="round"/><path d="M65 37.5 L55 40" stroke="' + hairColor.main + '" stroke-width="2.2" stroke-linecap="round"/>'
        : mood === "sleep"
        ? '<path d="M36 39 Q41 37.8 45.5 39" stroke="' + hairColor.main + '" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M54.5 39 Q59 37.8 64 39" stroke="' + hairColor.main + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
        : '<path d="M35 38.5 Q40 36.2 45.5 38.2" stroke="' + hairColor.main + '" stroke-width="' + (isFemale ? "1.7" : "2.2") + '" fill="none" stroke-linecap="round"/><path d="M54.5 38.2 Q60 36.2 65 38.5" stroke="' + hairColor.main + '" stroke-width="' + (isFemale ? "1.7" : "2.2") + '" fill="none" stroke-linecap="round"/>';

    var lashes = isFemale
      ? '<path d="M36 42.6 L33.8 40.6 M64 42.6 L66.2 40.6" stroke="#1E1815" stroke-width="1.5" stroke-linecap="round"/>'
      : "";

    // ดวงตาเรียวคม + อารมณ์การ์ตูนกวนๆ สไตล์ Duolingo
    var eyes =
      mood === "cheer"
        ? '<path d="M36 44.5 Q41 40 46 44.5" stroke="#1E1815" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M54 44.5 Q59 40 64 44.5" stroke="#1E1815" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
        : mood === "fire"
        ? '<path d="M41 39.5 L42.5 42.8 L46 43.2 L43.3 45.4 L44.1 48.8 L41 47 L37.9 48.8 L38.7 45.4 L36 43.2 L39.5 42.8 Z" fill="#F59E0B" stroke="#B45309" stroke-width="0.7"/>' +
          '<path d="M59 39.5 L60.5 42.8 L64 43.2 L61.3 45.4 L62.1 48.8 L59 47 L55.9 48.8 L56.7 45.4 L54 43.2 L57.5 42.8 Z" fill="#F59E0B" stroke="#B45309" stroke-width="0.7"/>'
        : mood === "shock"
        ? '<circle cx="41" cy="44" r="4.9" fill="#FFFDFB" stroke="#1E1815" stroke-width="1.8"/>' +
          '<circle cx="59" cy="44" r="4.9" fill="#FFFDFB" stroke="#1E1815" stroke-width="1.8"/>' +
          '<circle cx="41" cy="44" r="1.4" fill="#1E1815"/><circle cx="59" cy="44" r="1.4" fill="#1E1815"/>'
        : mood === "facepalm"
        ? '<path d="M36.5 42 L44.5 44.5 L36.5 47" stroke="#1E1815" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M63.5 42 L55.5 44.5 L63.5 47" stroke="#1E1815" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
        : mood === "cry"
        ? '<path d="M38 46 L38 61" stroke="#38BDF8" stroke-width="3.6" stroke-linecap="round" opacity="0.82"/>' +
          '<path d="M62 46 L62 61" stroke="#38BDF8" stroke-width="3.6" stroke-linecap="round" opacity="0.82"/>' +
          '<path d="M36.5 42.5 L44.5 44.8 L36.5 47" stroke="#1E1815" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M63.5 42.5 L55.5 44.8 L63.5 47" stroke="#1E1815" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
        : mood === "tease"
        ? '<path d="M36.5 42 L44.5 44.5 L36.5 47" stroke="#1E1815" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<ellipse cx="59" cy="44.3" rx="4.2" ry="3.5" fill="#FFFDFB"/>' +
          '<circle cx="58.5" cy="44.2" r="2.7" fill="#231915"/><circle cx="59.5" cy="43.1" r="1.1" fill="#FFF"/>'
        : mood === "smug"
        ? '<path d="M36 43.2 L46 43.2" stroke="#1E1815" stroke-width="2.2" stroke-linecap="round"/>' +
          '<path d="M54 42.8 L64 42.8" stroke="#1E1815" stroke-width="2.2" stroke-linecap="round"/>' +
          '<path d="M36.8 43.4 A4.2 3.1 0 0 0 45.2 43.4 Z" fill="#FFFDFB"/>' +
          '<path d="M54.8 43 A4.2 3.1 0 0 0 63.2 43 Z" fill="#FFFDFB"/>' +
          '<circle cx="42" cy="44.6" r="2.1" fill="#231915"/><circle cx="60" cy="44.2" r="2.1" fill="#231915"/>'
        : mood === "sleep"
        ? '<path d="M36 44.5 Q41 47.5 46 44.5" stroke="#1E1815" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
          '<path d="M54 44.5 Q59 47.5 64 44.5" stroke="#1E1815" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
        : '<path d="M36.5 43.2 Q41 40.5 45.5 43.2" stroke="#1E1815" stroke-width="1.9" fill="none" stroke-linecap="round"/>' +
          '<path d="M54.5 43.2 Q59 40.5 63.5 43.2" stroke="#1E1815" stroke-width="1.9" fill="none" stroke-linecap="round"/>' +
          lashes +
          '<ellipse cx="41" cy="44.3" rx="4.1" ry="' + (isFemale ? "3.5" : "3.2") + '" fill="#FFFDFB"/>' +
          '<ellipse cx="59" cy="44.3" rx="4.1" ry="' + (isFemale ? "3.5" : "3.2") + '" fill="#FFFDFB"/>' +
          '<g class="baklae-pupils">' +
          '<circle cx="41" cy="44.2" r="2.7" fill="#231915"/>' +
          '<circle cx="59" cy="44.2" r="2.7" fill="#231915"/>' +
          '<circle cx="42" cy="43.1" r="1.05" fill="#FFF"/>' +
          '<circle cx="60" cy="43.1" r="1.05" fill="#FFF"/>' +
          "</g>";

    // รอยยิ้มหล่อละมุน + ปากกวนๆ ตามอารมณ์
    var mouth =
      mood === "cheer" || mood === "fire"
        ? '<path d="M41.5 55 Q50 64 58.5 55 Z" fill="#D85B5B" stroke="#8E3535" stroke-width="1.4"/><path d="M43.5 56.2 Q50 58 56.5 56.2" stroke="#FFF" stroke-width="1.7" fill="none" stroke-linecap="round"/>'
        : mood === "smug"
        ? '<path d="M43.5 56.5 Q51.5 58.8 58 53.2" stroke="#8E3535" stroke-width="2.3" fill="none" stroke-linecap="round"/>'
        : mood === "shock"
        ? '<ellipse cx="50" cy="57.5" rx="4.2" ry="5.1" fill="#8E3535" stroke="#5C1D1D" stroke-width="1.4"/><ellipse cx="50" cy="59.5" rx="2.4" ry="1.8" fill="#F87171"/>'
        : mood === "facepalm"
        ? '<path d="M44 57 Q47 55 50 57 Q53 59 56 57" stroke="#8E3535" stroke-width="2.1" fill="none" stroke-linecap="round"/>'
        : mood === "tease"
        ? '<path d="M43 55.2 Q50 59.5 57 54.8" stroke="#8E3535" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
          '<path d="M48 57 Q51.5 64 55 57 Z" fill="#FB7185" stroke="#BE123C" stroke-width="1.1"/>'
        : mood === "cry"
        ? '<path d="M44 59 Q50 53.5 56 59 Q50 61.5 44 59 Z" fill="#D85B5B" stroke="#8E3535" stroke-width="1.4"/>'
        : mood === "sleep"
        ? '<circle cx="50" cy="57.2" r="2.6" fill="#C9645B" stroke="#8E3535" stroke-width="1.2"/>'
        : mood === "snack"
        ? '<ellipse cx="50" cy="56.5" rx="4.2" ry="3.1" fill="#D85B5B" stroke="#8E3535" stroke-width="1.3"/>'
        : mood === "drink"
        ? '<ellipse cx="50" cy="57" rx="2.5" ry="2.2" fill="#C9645B" stroke="#8E3535" stroke-width="1.2"/>'
        : mood === "oops"
        ? '<path d="M45 57.5 Q50 55.5 55 57.5" stroke="#8E3535" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
        : mood === "think"
        ? '<path d="M44 57 Q50 56 56 55" stroke="#9C5248" stroke-width="2.1" fill="none" stroke-linecap="round"/>'
        : '<path d="M43 55.5 Q50 60.5 57 54.8" stroke="#9C5248" stroke-width="2.2" fill="none" stroke-linecap="round"/>';

    var clipId = "blClip_" + Math.random().toString(36).slice(2, 8);
    var moodClass = "mood-" + (mood || "happy");
    return (
      '<svg class="baklae-svg ' + moodClass + '" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      renderBackgroundSvg(eq.bg || "bg-default", clipId) +
      '<g clip-path="url(#' + clipId + ')">' +
      '<g class="baklae-rig">' +
      '<g class="baklae-torso">' +
      renderShirtSvg(shirtId) +
      "</g>" +
      '<g class="baklae-head-group">' +
      renderHairBackSvg(hairStyleId, hairColor) +
      // ลำคอเรียวและเงาคาง
      '<path d="M44 61 L44 73 Q50 76 56 73 L56 61 Z" fill="' + skin.neck + '"/>' +
      '<path d="M44 63 Q50 67 56 63 L56 66 Q50 69 44 66 Z" fill="' + skin.shadow + '" opacity="0.65"/>' +
      // ใบหู
      '<ellipse cx="30.5" cy="46.5" rx="3.4" ry="5.5" fill="' + skin.ear + '"/>' +
      '<ellipse cx="69.5" cy="46.5" rx="3.4" ry="5.5" fill="' + skin.ear + '"/>' +
      // กรอบหน้าเรียวสันกรามคมสไตล์พระเอกไทย
      '<path d="M31.5 34 C31.5 22 39.5 17 50 17 C60.5 17 68.5 22 68.5 34 L67.2 48.5 C66.2 57.2 57.5 64.2 50 65.2 C42.5 64.2 33.8 57.2 32.8 48.5 Z" fill="' + skin.face + '"/>' +
      // แก้มอมชมพูอ่อนๆ
      '<ellipse cx="37.5" cy="50.5" rx="3.8" ry="1.9" fill="#E88B84" opacity="0.32"/>' +
      '<ellipse cx="62.5" cy="50.5" rx="3.8" ry="1.9" fill="#E88B84" opacity="0.32"/>' +
      // สันจมูกเรียว
      '<path d="M50 42.5 L49.3 49.5 Q50.2 51 51.6 49.5" stroke="' + skin.nose + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      brows +
      '<g class="baklae-eyes">' +
      eyes +
      "</g>" +
      '<g class="baklae-mouth">' +
      mouth +
      "</g>" +
      renderHairSvg(hairStyleId, hairColor) +
      renderHeadSvg(eq.head || "head-default") +
      renderAccessorySvg(eq.accessory || "acc-none") +
      "</g>" +
      renderArmsSvg(mood || "happy", shirtId, skin) +
      "</g>" +
      renderMoodFxSvg(mood || "happy") +
      "</g>" +
      '<circle cx="50" cy="50" r="47" fill="none" stroke="' + (mood === "fire" ? "#F59E0B" : mood === "shock" || mood === "cry" ? "#EF4444" : mood === "smug" || mood === "tease" ? "#6366F1" : "#58CC02") + '" stroke-width="3"/>' +
      "</svg>"
    );
  }

  var DIALOGUE = {
    th: {
      langName: "ไทยกลาง",
      badge: "โหมดภาษาไทยกลาง",
      tinyTag: "ไทยกลาง",
      fabLabel: "ถามบักแหล่",
      drawerSub: "ผู้ช่วยภาษาไทยกลาง (เปลี่ยนเป็นอีสานได้ด้านล่าง)",
      heroGreetings: [
        "สวัสดีครับ ผมชื่อ 'บักแหล่' ยินดีต้อนรับนะครับ มาเริ่มต้นฝึกคำศัพท์ง่ายๆ ไปด้วยกันทีละคำเลย",
        "พร้อมฝึกหรือยังครับ? ลองกดปุ่ม 'ท่องศัพท์' ก่อนเริ่มเล่นก็ได้นะ จะได้เห็นคำอ่านภาษาไทยชัดๆ",
        "ไม่เคยเรียนมาก่อนก็เริ่มได้สบายครับ กดฟังเสียงแบบช้าๆ แล้วค่อยๆ อ่านตามไปด้วยกันนะ"
      ],
      switchedToast: "เปลี่ยนมาพูดภาษาไทยกลางแล้วครับ มีคำไหนสงสัยถามบักแหล่ได้เลยนะ",
      lessonStart: [
        "เริ่มกันเลยครับ ค่อยๆ อ่านและกดฟังเสียงได้ตลอด ไม่ต้องรีบนะ",
        "สู้ๆ ครับ ข้อนี้ไม่ยาก ลองดูคำอ่านภาษาไทยช่วยได้เลย"
      ],
      correct: [
        "เก่งมากครับ ถูกต้องเลย",
        "เยี่ยมมากครับ จำคำนี้ได้แม่นแล้วนะ",
        "สุดยอด ไปต่อข้อถัดไปกันเลยครับ",
        "ถูกต้องครับ พัฒนาไวมากเลย"
      ],
      wrong: [
        "ไม่เป็นไรนะครับ ผิดเป็นครู ดูคำตอบที่ถูกต้องด้านล่างแล้วจำไว้ใช้รอบหน้ากัน",
        "เกือบถูกแล้วครับ ลองอ่านคำแปลกับคำอ่านช้าๆ อีกทีนะ เดี๋ยวก็จำได้",
        "ไม่ต้องกังวลครับ คนเก่งทุกคนก็เคยตอบผิดมาก่อน สู้ต่อนะ"
      ],
      complete: [
        "โอ้โห ไม่ธรรมดาเลยนะเนี่ย นึกว่าแอบเปิดโพย! เก่งขนาดนี้ ไปลุยด่านถัดไปกันต่อเลยไหม?",
        "แหม ตอบไวจนบักแหล่เกือบตามไม่ทัน ไฟกำลังแรงแบบนี้ รีบไปเก็บด่านถัดไปกันต่อเลย!",
        "เอาเรื่องอยู่นะเรา เพิ่งเริ่มก็ตึงซะแล้ว อย่าเพิ่งหยุดครับ ไปต่อด่านถัดไปกันโลด!",
        "ผ่านเฉย! สงสัยสมองกำลังแล่นฉิว พักหายใจสองวิ แล้วกดไปด่านถัดไปกันเลยครับ"
      ],
      completeFinal: "จบครบทุกด่านแล้วครับ โหดมาก! กดกลับไปทบทวนด่านไหนก็ได้ตามสบายเลยนะ",
      completeZeroXp: "อ้าว รอบนี้ตอบผิดเยอะไปหน่อยนะ เลยยังไม่ได้ XP ครับ ลองทวนคำศัพท์แล้วมาแก้มือใหม่!",
      completeReplayFull: "แม่นเป๊ะ 100% ขนาดด่านเก่ายังเก็บเรียบ! เอาไปเลย +1 XP ค่าขยัน ไปลุยด่านใหม่ต่อกันไหม?",
      completeReplayLow: "ผ่านด่านซ้ำแล้วครับ แต่ด่านที่เคยผ่านแล้วต้องตอบถูก 100% เท่านั้นถึงจะได้ +1 XP นะ!",
      studyIntro: "ลองกดปุ่มฟังเสียงปกติ หรือกดปุ่มฟังแบบช้าๆ เพื่อฝึกออกเสียงตามนะครับ",
      noHearts: "หัวใจหมดแล้วครับ กดปุ่ม 'เติมหัวใจฟรี' เพื่อฝึกต่อได้เลยนะ"
    },
    isan: {
      langName: "อีสาน",
      badge: "โหมดภาษาอีสาน (บ้านเฮา)",
      tinyTag: "อีสาน",
      fabLabel: "ถามบักแหล่เด้อ",
      drawerSub: "ผู้ช่วยเว่าอีสานม่วนซื่น (สลับเป็นไทยกลางได้เด้อ)",
      heroGreetings: [
        "สบายดีเด้อ! ข่อยซื่อ 'บักแหล่' มาเด้อมาฝึกคำศัพท์ง่ายๆ นำกัน บ่ต้องย่านผิด เฮาค่อยๆ ฝึกไปทีละคำ",
        "มื้อนี้พร้อมลุยแล้วไป๊? กด 'ท่องศัพท์' เบิ่งคำอ่านไทยก่อนกะได้เด้อ บักแหล่ซ่อยเบิ่งอยู่ข้างๆ นี่ล่ะ",
        "บ่มีพื้นฐานมาก่อนกะเรียนได้สบายมาก กดฟังเสียงซ้าๆ แล้วเว่าตามบักแหล่เลยเด้อ สู้ๆ"
      ],
      switchedToast: "เปลี่ยนมาเว่าภาษาอีสานแล้วเด้อ มีคำใด๋งึดหรืองง ถามบักแหล่มาโลด",
      lessonStart: [
        "มาลุยกันเลยเด้อ ค่อยๆ เบิ่ง ค่อยๆ กดฟังเสียงเอา บ่ต้องฟ้าว",
        "ตั้งใจเบิ่งดีๆ เด้อ ข้อนี้กล้วยๆ เลย ลองกดฟังเสียงซ่อยกะได้"
      ],
      correct: [
        "แม่นแล้วเด้อ เก่งคักขนาด!",
        "คักอีหลี ถืกเป๊ะเลยพี่น้อง",
        "สุดยอดหลาย ไปข้อต่อไปกันโลด",
        "เก่งแท้ๆ จำแม่นปานจับวางเลยเด้อ"
      ],
      wrong: [
        "บ่เป็นหยังเด้อ ผิดส่ำนี้จิ๊บๆ เบิ่งเฉลยข้างล่างแล้วจำไว้ รอบหน้าถืกแน่นอน",
        "เกือบแม่นแล้วตั๊วะ ลองอ่านคำแปลช้าๆ อีกเทื่อเด้อ เดี๋ยวกะจำได้เอง",
        "อย่าฟ้าวท้อเด้อ ผิดเทื่อนี้ เทื่อหน้าเฮาสิเก่งกว่าเก่า ลุยต่อเลย"
      ],
      complete: [
        "ป๊าดดด เก่งจนบักแหล่งึด นึกว่าแอบเบิ่งโพย! ฮ้อนวิชาปานนี้ ไปลุยด่านถัดไปกันโลดไป๊!",
        "เอาเรื่องคักเด้อพี่น้อง กดไวปานฟ้าผ่า อย่าฟ้าวเซาเด้อ มาต่อด่านถัดไปกันเลย!",
        "โอ๊ย ตึงคักขนาด! สมองกำลังแล่นปานรถไถซิ่ง รีบกดไปด่านถัดไปนำบักแหล่โลด!",
        "ผ่านสบายปานปอกกล้วยเข้าปาก เก่งส่ำนี้ด่านหน้าบ่คณามือดอก ไปต่อกันเลยบ่?"
      ],
      completeFinal: "จบเบิดทุกด่านแล้วเด้อ! โหดคักอีหลี กลับไปทวนด่านเก่าหรือเบิ่งสมุดคำศัพท์ต่อได้เลย!",
      completeZeroXp: "อุ๊ย รอบนี้ตอบผิดหลายไปจักหน่อยเด้อ เลยยังบ่ได้ XP ไปเบิ่งศัพท์อีกนิดแล้วมาแก้มือใหม่โลด!",
      completeReplayFull: "แม่นคัก 100% เต็ม! ขนาดด่านเก่ายังเก็บเรียบ เอาไปเลย +1 XP ค่าขยัน ไปลุยด่านใหม่ต่อกันโลด!",
      completeReplayLow: "ผ่านด่านซ้ำแล้วเด้อ แต่ด่านที่เคยผ่านแล้วต้องถืก 100% เต็มจั่งสิได้ +1 XP รอบหน้าเอาใหม่!",
      studyIntro: "ลองกดปุ่มฟังเสียงเบิ่งเด้อ คั่นฝรั่งเว่าไวโพด กดปุ่มฟังแบบซ้าๆ ได้เลย",
      noHearts: "หัวใจเบิดแล้วเด้อ กดปุ่ม 'เติมหัวใจฟรี' โลด บักแหล่แจกให้ฟรีบ่คิดเงิน"
    },
    north: {
      langName: "เหนือ (คำเมือง)",
      badge: "โหมดภาษาเหนือ (คำเมือง)",
      tinyTag: "เหนือ",
      fabLabel: "ถามบักแหล่เน้อ",
      drawerSub: "ผู้ช่วยอู้กำเมืองม่วนๆ (สลับภาษาได้ตังลุ่มเน้อ)",
      heroGreetings: [
        "สวัสดีเน้อ! ข้าเจ้าจื้อ 'บักแหล่' ยินดีต้อนฮับเน้อ มาฝึกคำศัพท์ง่ายๆ ไปตวยกั๋นทีละคำเต๊อะ",
        "วันนี้พร้อมลุยแล้วก๋า? กดปุ่ม 'ท่องศัพท์' ผ่อคำอ่านภาษาไทยก่อนกะได้เน้อ บักแหล่อยู่จ้วยข้างๆ นี่ล่ะ",
        "บ่เกยเฮียนมาก่อนกะเริ่มได้สบายเน้อ กดฟังเสียงจ้าๆ แล้วอู้ตามไปตวยกั๋นเน้อ"
      ],
      switchedToast: "เปลี่ยนมาอู้กำเมืองแล้วเน้อ มีคำไหนสงสัยถามบักแหล่มาได้เลยเน้อ",
      lessonStart: [
        "เริ่มกั๋นเลยเน้อ ก้อยๆ อ่าน ก้อยๆ กดฟังเสียงเอา บ่ต้องฮีบเน้อ",
        "สู้ๆ เน้อ ข้อนี้บ่ยาก ลองผ่อคำอ่านภาษาไทยจ้วยได้เลย"
      ],
      correct: [
        "เก่งแต๊ๆ เลย ถูกเป๊ะ!",
        "ม่วนขนาด จำคำนี้ได้แม่นแล้วเน้อ",
        "สุดยอดเลย ไปข้อต่อไปกั๋นเต๊อะ",
        "ถูกแล้วเน้อ พัฒนาไวขนาดเลย"
      ],
      wrong: [
        "บ่เป๋นหยังเน้อ ผิดเป๋นครู ผ่อเฉลยตังลุ่มแล้วจำไว้ใจ้รอบหน้าเน้อ",
        "เกือบถูกแล้วเน้อ ลองอ่านคำแปลกั๋บคำอ่านจ้าๆ แหมกำเด้อ",
        "บ่ต้องกั๋วเน้อ คนเก่งทุกคนกะเกยตอบผิดมาก่อน สู้ต่อเน้อ"
      ],
      complete: [
        "ป๊าดโท๊ะ เก่งจนบักแหล่ต๊กใจ๋! ฮ้อนวิชาปานนี้ ไปลุยด่านต่อไปกั๋นเต๊อะ",
        "ตอบไวขนาด บักแหล่เกือบตามบ่ตัน ไปเก็บด่านต่อไปกั๋นเลยเน้อ!",
        "เอาเรื่องแต๊ๆ นา สมองกำลังแล่นดี ไปต่อด่านต่อไปกั๋นเลย!",
        "ผ่านฉลุยเลยเน้อ พักหายใจ๋สองวิ แล้วไปลุยด่านต่อไปกั๋นเต๊อะ"
      ],
      completeFinal: "จบครบทุกด่านแล้วเน้อ! เก่งแต๊ๆ กดกลับไปทวนด่านไหนกะได้ตามสบายเลยเน้อ",
      completeZeroXp: "อุ๊ย รอบนี้ตอบผิดหลายไปหน้อยเน้อ เลยยังบ่ได้ XP ลองทวนคำศัพท์แล้วมาแก้มือใหม่เน้อ!",
      completeReplayFull: "แม่นเป๊ะ 100% ขนาดด่านเก่ายังเก็บเรียบ! เอาไปเลย +1 XP ค่าขยัน ไปลุยด่านใหม่ต่อกั๋นเต๊อะ!",
      completeReplayLow: "ผ่านด่านซ้ำแล้วเน้อ แต่ด่านตี้เกยผ่านแล้วต้องถูก 100% เท่านั้นถึงจะได้ +1 XP เน้อ!",
      studyIntro: "ลองกดปุ่มฟังเสียงปกติ หรือกดฟังแบบจ้าๆ เพื่อฝึกอู้ตามเน้อ",
      noHearts: "หัวใจ๋หมดแล้วเน้อ กดปุ่ม 'เติมหัวใจฟรี' เพื่อฝึกต่อได้เลยเน้อ"
    },
    south: {
      langName: "ใต้ (แหลงใต้)",
      badge: "โหมดภาษาใต้ (แหลงใต้)",
      tinyTag: "ใต้",
      fabLabel: "ถามบักแหล่ต๊ะ",
      drawerSub: "ผู้ช่วยแหลงใต้หรอยๆ (สลับภาษาได้นะ)",
      heroGreetings: [
        "หวัดดีครับ! ผมชื่อ 'บักแหล่' ยินดีต้อนรับนะ มาฝึกคำศัพท์ง่ายๆ ไปด้วยกันทีละคำเลยเหอ",
        "วันนี้พร้อมลุยแล้วหม้าย? กดปุ่ม 'ท่องศัพท์' แลคำอ่านภาษาไทยก่อนกะได้นะ บักแหล่ช่วยแลอยู่ข้างๆ นี่แหละ",
        "ไม่เคยเรียนมาก่อนกะเริ่มได้สบาย กดฟังเสียงช้าๆ แล้วแหลงตามไปด้วยกันนะ สู้ๆ"
      ],
      switchedToast: "เปลี่ยนมาแหลงใต้แล้วนะ มีคำไหนสงสัยถามบักแหล่มาได้เลยต๊ะ",
      lessonStart: [
        "เริ่มกันเลยนะ ค่อยๆ แล ค่อยๆ กดฟังเสียงเอา ไม่ต้องรีบ",
        "สู้ๆ นะ ข้อนี้ไม่ยาก ลองแลคำอ่านภาษาไทยช่วยได้เลย"
      ],
      correct: [
        "เก่งจังหู! ถูกเป๊ะเลย",
        "หรอยแรง! จำคำนี้ได้แม่นแล้วนะ",
        "สุดยอด ไปข้อถัดไปกันเลยเหอ",
        "ถูกแล้วนะ พัฒนาไวจังหูเลย"
      ],
      wrong: [
        "ไม่พรือนะ ผิดเป็นครู แลเฉลยข้างล่างแล้วจำไว้ใช้รอบหน้ากัน",
        "เกือบถูกแล้วนะ ลองอ่านคำแปลกับคำอ่านช้าๆ อีกทีนะ เดี๋ยวก็จำได้",
        "ไม่ต้องกังวล คนเก่งทุกคนกะเคยตอบผิดมาก่อน สู้ต่อนะ"
      ],
      complete: [
        "อัยย๊ะ! เก่งจังหู นึกว่าแอบแลโพย! เก่งขนาดนี้ ไปลุยด่านถัดไปกันต่อเลยหม้าย?",
        "ตอบไวจังหู บักแหล่เกือบตามไม่ทัน ไฟกำลังแรง รีบไปเก็บด่านถัดไปกันเลย!",
        "เอาเรื่องอยู่นะเรา อย่าเพิ่งหยุด ไปต่อด่านถัดไปกันเลยเหอ!",
        "ผ่านฉลุย! พักหายใจสองวิ แล้วกดไปด่านถัดไปกันเลยนะ"
      ],
      completeFinal: "จบครบทุกด่านแล้วนะ! โหดจังหู กลับไปทวนด่านไหนกะได้ตามสบายเลย",
      completeZeroXp: "อ้าว รอบนี้ตอบผิดเยอะไปหิดนะ เลยยังไม่ได้ XP ลองทวนคำศัพท์แล้วมาแก้มือใหม่ต๊ะ!",
      completeReplayFull: "แม่นเป๊ะ 100% ขนาดด่านเก่ายังเก็บเรียบ! เอาไปเลย +1 XP ค่าขยัน ไปลุยด่านใหม่ต่อกันเหอ!",
      completeReplayLow: "ผ่านด่านซ้ำแล้วนะ แต่ด่านที่เคยผ่านแล้วต้องถูก 100% เท่านั้นถึงจะได้ +1 XP นะ!",
      studyIntro: "ลองกดปุ่มฟังเสียงปกติ หรือกดฟังแบบช้าๆ เพื่อฝึกแหลงตามนะ",
      noHearts: "หัวใจหมดแล้วนะ กดปุ่ม 'เติมหัวใจฟรี' เพื่อฝึกต่อได้เลยต๊ะ"
    }
  };

  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function getAllAssistantWords() {
    var cats = window.LINGO_DATA.categories || [];
    var all = [];
    for (var i = 0; i < cats.length; i++) {
      var lvls = cats[i].levels || {};
      ["beginner", "intermediate", "advanced"].forEach(function (k) {
        if (Array.isArray(lvls[k])) all = all.concat(lvls[k]);
      });
    }
    return all;
  }

  function stripPinyinTones(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ü/g, "u")
      .replace(/Ü/g, "U");
  }

  function findWordInQuery(queryLower) {
    var words = getAllAssistantWords();
    var rawQ = String(queryLower || "").trim().toLowerCase();
    if (!rawQ) return null;

    var cleanedQ = rawQ.replace(/(?:ช่วย)?แปล|คำว่า|ภาษาจีน|ภาษาอังกฤษ|พินอิน|อ่านว่า|คืออะไร|\?/g, " ").replace(/\s+/g, " ").trim();
    var q = cleanedQ || rawQ;
    var qNoTones = stripPinyinTones(q).replace(/[^a-z0-9]/g, "");
    var asciiMatches = stripPinyinTones(q).match(/[a-z][a-z\s'-]{1,}/g) || [];
    var asciiCompact = asciiMatches.join("").replace(/\s+/g, "");
    var isAscii = /^[a-z0-9\s'-]+$/.test(q);
    var best = null;
    var bestScore = 0;

    for (var j = 0; j < words.length; j++) {
      var w = words[j];
      var en = String(w.word || "").toLowerCase();
      var pinyinNoTone = w.pinyin ? stripPinyinTones(w.pinyin).toLowerCase() : "";
      var pinyinCompact = pinyinNoTone.replace(/\s+/g, "");
      var thFull = String(w.meaningTh || "").toLowerCase();
      var thParts = thFull.split(/[\/,()]+/).map(function (s) { return s.trim(); }).filter(Boolean);
      var score = 0;

      if (en === q || (pinyinNoTone && (pinyinNoTone === q || (qNoTones && pinyinCompact === qNoTones) || (asciiCompact && pinyinCompact === asciiCompact)))) {
        score = 1000;
      } else if ((isAscii && q.length >= 2) || asciiMatches.length > 0) {
        var checkStr = isAscii ? q : asciiMatches.join(" ").trim();
        var escapedEn = en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        if (en && checkStr && /^[a-z]/.test(en) && new RegExp("(^|\\b)" + escapedEn + "(\\b|$)", "i").test(checkStr)) {
          score = 500 + en.length;
        } else if (pinyinCompact && asciiCompact && (pinyinCompact === asciiCompact || (asciiCompact.length >= 3 && pinyinCompact.indexOf(asciiCompact) !== -1))) {
          score = 450 + asciiCompact.length;
        }
      }
      if (score === 0 && /[\u4e00-\u9fff]/.test(rawQ) && en && rawQ.indexOf(en) !== -1) {
        score = 800 + en.length;
      }

      if (score === 0) {
        for (var p = 0; p < thParts.length; p++) {
          var part = thParts[p];
          if (!part) continue;
          if (part === q) {
            score = Math.max(score, 900);
          } else if (part.length >= 2 && q.indexOf(part) !== -1) {
            score = Math.max(score, 400 + part.length);
          } else if (q.length >= 2 && part.indexOf(q) !== -1) {
            score = Math.max(score, 200 + q.length);
          }
        }
      }

      if (score > bestScore) {
        bestScore = score;
        best = w;
        if (score >= 1000) break;
      }
    }
    return best;
  }

  function getRandomWord() {
    var all = getAllAssistantWords();
    return pickRandom(all);
  }

  function byLang(lang, map) {
    return map[lang] || map.th;
  }

  function getDialectTip(wordObj, lang) {
    if (!wordObj) return "";
    if (window.LINGO_DATA && typeof window.LINGO_DATA.getDialectTip === "function") {
      return window.LINGO_DATA.getDialectTip(wordObj, lang);
    }
    if (lang === "isan") return wordObj.tipIsan || wordObj.tipTh || "";
    if (lang === "north" && wordObj.tipNorth) return wordObj.tipNorth;
    if (lang === "south" && wordObj.tipSouth) return wordObj.tipSouth;
    return wordObj.tipTh || "";
  }

  function replyToUser(rawText, lang) {
    var text = (rawText || "").trim();
    var lower = text.toLowerCase();

    if (!text) {
      return byLang(lang, {
        th: "พิมพ์คำศัพท์ หรือคำถามที่อยากรู้มาได้เลยครับ",
        isan: "พิมพ์คำถามหรือคำศัพท์มาให้บักแหล่ซ่อยเบิ่งได้เลยเด้อ",
        north: "ปิมคำถามหรือคำศัพท์มาหื้อบักแหล่จ้วยผ่อได้เลยเน้อ",
        south: "พิมพ์คำถามหรือคำศัพท์มาให้บักแหล่ช่วยแลได้เลยนะ"
      });
    }

    if (lower.indexOf("สุ่มคำศัพท์") !== -1 || lower.indexOf("random") !== -1) {
      var rw = getRandomWord();
      var tip = getDialectTip(rw, lang);
      var wordDisplay = rw.word + (rw.pinyin ? " (" + rw.pinyin + ")" : "");
      var exDisplay = rw.exampleEn + (rw.examplePinyin ? " (" + rw.examplePinyin + ")" : "");
      return byLang(lang, {
        th: "สุ่มมาให้แล้วครับ คำนี้คือ \"",
        isan: "จัดให้เลย! คำนี้คือ \"",
        north: "สุ่มมาหื้อแล้วเน้อ คำนี้คือ \"",
        south: "สุ่มมาให้แล้วนะ คำนี้คือ \""
      }) +
        wordDisplay +
        "\" อ่านว่า \"" +
        rw.phoneticTh +
        "\" แปลว่า \"" +
        rw.meaningTh +
        "\"\nตัวอย่าง: " +
        exDisplay +
        "\nทริคบักแหล่: " +
        tip;
    }

    if (
      lower.indexOf("วิธีเริ่มต้น") !== -1 ||
      lower.indexOf("เริ่มยังไง") !== -1 ||
      lower.indexOf("เล่นยังไง") !== -1
    ) {
      return byLang(lang, {
        th: "เริ่มต้นง่ายๆ เลยครับ:\n1) กดปุ่ม 'ท่องศัพท์' ในบทที่ 1 เพื่อดูคำอ่านภาษาไทยและฟังเสียง\n2) พอคุ้นแล้วกด 'เริ่มฝึก' เพื่อเล่นแบบฝึกหัดสั้นๆ\n3) ถ้าข้อไหนไม่มั่นใจ กด 'ขอคำใบ้' หรือพิมพ์ถามบักแหล่ได้ตลอดครับ",
        isan: "เริ่มต้นง่ายๆ เลยเด้อ:\n1) กด 'ท่องศัพท์' ในบทที่ 1 เพื่อเบิ่งคำอ่านไทยและกดฟังเสียง\n2) พอกะจำได้แล้ว กด 'เริ่มฝึก' เฮ็ดแบบฝึกหัดสั้นๆ\n3) สงสัยคำใด๋ กดปุ่ม 'ขอคำใบ้' หรือทักถามบักแหล่ได้ตลอดเลย",
        north: "เริ่มต้นง่ายๆ เลยเน้อ:\n1) กด 'ท่องศัพท์' ในบทที่ 1 เพื่อผ่อคำอ่านไทยและกดฟังเสียง\n2) พอจำได้แล้ว กด 'เริ่มฝึก' ยะแบบฝึกหัดสั้นๆ\n3) สงสัยคำไหน กดปุ่ม 'ขอคำใบ้' หรือทักถามบักแหล่ได้ตลอดเน้อ",
        south: "เริ่มต้นง่ายๆ เลยนะ:\n1) กด 'ท่องศัพท์' ในบทที่ 1 เพื่อแลคำอ่านไทยและกดฟังเสียง\n2) พอจำได้แล้ว กด 'เริ่มฝึก' ทำแบบฝึกหัดสั้นๆ\n3) สงสัยคำไหน กดปุ่ม 'ขอคำใบ้' หรือทักถามบักแหล่ได้ตลอดต๊ะ"
      });
    }

    if (lower.indexOf("อ่านไม่ออก") !== -1 || lower.indexOf("ออกเสียง") !== -1) {
      return byLang(lang, {
        th: "ไม่ต้องกังวลเลยครับ ทุกคำศัพท์จะมี 'คำอ่านภาษาไทย' กำกับไว้ให้ และมีปุ่ม 'ฟังแบบช้าๆ' ด้วย ค่อยๆ ออกเสียงตามทีละพยางค์นะครับ",
        isan: "บ่ต้องห่วงเลยเด้อ ในทุกคำศัพท์บักแหล่เขียน 'คำอ่านภาษาไทย' ไว้ให้เบิดแล้ว และยังมีปุ่ม 'ฟังแบบช้าๆ' ให้กดฟังเสียงฝรั่งซ้าๆ นำ ค่อยๆ เว่าตามรับรองคล่องแน่นอน",
        north: "บ่ต้องกั๋วเลยเน้อ ทุกคำศัพท์บักแหล่เขียน 'คำอ่านภาษาไทย' ไว้หื้อหมดแล้ว แถมมีปุ่ม 'ฟังแบบจ้าๆ' หื้อกดฟังตวย ก้อยๆ อู้ตามรับรองเก่งแน่นอน",
        south: "ไม่ต้องกังวลเลยนะ ทุกคำศัพท์บักแหล่เขียน 'คำอ่านภาษาไทย' ไว้ให้หมดแล้ว แล้วกะมีปุ่ม 'ฟังแบบช้าๆ' ให้กดฟังด้วย ค่อยๆ แหลงตามรับรองคล่องแน่นอน"
      });
    }

    if (lower.indexOf("กำลังใจ") !== -1 || lower.indexOf("ท้อ") !== -1 || lower.indexOf("ยาก") !== -1) {
      return byLang(lang, {
        th: "สู้ๆ นะครับ การเรียนภาษาเหมือนการปลูกต้นไม้ วันละ 5-10 นาทีก็เก่งขึ้นทุกวันแล้วครับ บักแหล่เอาใจช่วยเต็มที่เลย",
        isan: "สู้ๆ เด้อพี่น้อง เก่งภาษาบ่ได้วัดกันมื้อเดียว เฮาฝึกมื้อละ 5-10 คำ หนึ่งเดือนกะได้หลายร้อยคำแล้ว บักแหล่เป็นกำลังใจให้เต็มร้อยเลย",
        north: "สู้ๆ เน้อปี่น้อง เก่งภาษาบ่ได้วัดกั๋นวันเดียว เฮาฝึกวันละ 5-10 คำ เดือนเดียวกะได้หลายร้อยคำแล้ว บักแหล่เป๋นกำลังใจ๋หื้อเต็มร้อยเลย",
        south: "สู้ๆ นะน้อง เก่งภาษาไม่ได้วัดกันวันเดียว เราฝึกวันละ 5-10 คำ เดือนนึงกะได้หลายร้อยคำแล้ว บักแหล่เป็นกำลังใจให้เต็มร้อยเลย"
      });
    }

    if (
      lower.indexOf("สวัสดี") !== -1 ||
      lower.indexOf("สบายดี") !== -1 ||
      lower.indexOf("บักแหล่") !== -1
    ) {
      return byLang(lang, {
        th: "สวัสดีครับ บักแหล่พร้อมช่วยฝึกภาษาแล้วครับ อยากถามคำศัพท์คำไหนพิมพ์มาได้เลยนะ",
        isan: "สบายดีเด้อ! บักแหล่อยู่นี่พร้อมซ่อยฝึกภาษาแล้ว อยากให้แปลคำใด๋ หรืออยากฝึกบทใด๋ บอกมาโลด",
        north: "สวัสดีเน้อ! บักแหล่อยู่นี่พร้อมจ้วยฝึกภาษาแล้ว ใคร่ฮู้คำไหนหรือใคร่ฝึกบทไหน ปิมมาได้เลยเน้อ",
        south: "หวัดดีครับ! บักแหล่อยู่นี่พร้อมช่วยฝึกภาษาแล้ว อยากให้แปลคำไหน หรืออยากฝึกบทไหน บอกมาได้เลยต๊ะ"
      });
    }

    var matched = findWordInQuery(lower);
    if (matched) {
      var mTip = getDialectTip(matched, lang);
      return "คำว่า \"" +
        matched.word + (matched.pinyin ? " (" + matched.pinyin + ")" : "") +
        "\"\n• คำอ่านไทย: " +
        matched.phoneticTh +
        "\n• ความหมาย: " +
        matched.meaningTh +
        "\n• ตัวอย่าง: \"" +
        matched.exampleEn + "\"" +
        (matched.examplePinyin ? " [" + matched.examplePinyin + "]" : "") +
        " (" + matched.exampleTh + ")" +
        "\n• ทริคบักแหล่: " +
        mTip;
    }

    return byLang(lang, {
      th: "คำว่า \"" + text + "\" ยังไม่มีในคลังคำศัพท์ทั้ง 32 หมวดหมู่ตอนนี้ครับ ลองพิมพ์คำในบทเรียน เช่น hello, passport, profit, algorithm หรือกดปุ่ม 'สุ่มคำศัพท์ 1 คำ' ดูนะครับ",
      isan: "อืม... คำว่า \"" + text + "\" บักแหล่ยังบ่มีข้อมูลในคลังคำศัพท์ทั้ง 32 หมวดหมู่ตอนนี้เด้อ ลองพิมพ์คำอย่าง hello, passport, profit, algorithm หรือกด 'สุ่มคำศัพท์ 1 คำ' เบิ่งกะได้",
      north: "อืม... คำว่า \"" + text + "\" บักแหล่ยังบ่มีข้อมูลในคลัง 32 หมวดหมู่ตอนนี้เน้อ ลองปิมคำอย่าง hello, passport, profit, algorithm หรือกด 'สุ่มคำศัพท์ 1 คำ' ผ่อกะได้",
      south: "อืม... คำว่า \"" + text + "\" บักแหล่ยังไม่มีข้อมูลในคลัง 32 หมวดหมู่ตอนนี้นะ ลองพิมพ์คำอย่าง hello, passport, profit, algorithm หรือกด 'สุ่มคำศัพท์ 1 คำ' แลกะได้"
    });
  }

  function buildExerciseHint(exercise, lang) {
    if (!exercise) return "";

    if (exercise.type === "intro") {
      return byLang(lang, {
        th: "กดฟังเสียงและจำคำอ่าน '" + exercise.word.phoneticTh + "' ไว้นะครับ แล้วค่อยกดไปต่อ",
        isan: "กดฟังเสียงแล้วจำความหมายให้แม่นเด้อ คำนี้อ่านว่า '" + exercise.word.phoneticTh + "'",
        north: "กดฟังเสียงแล้วจำความหมายหื้อแม่นเน้อ คำนี้อ่านว่า '" + exercise.word.phoneticTh + "'",
        south: "กดฟังเสียงแล้วจำความหมายให้แม่นนะ คำนี้อ่านว่า '" + exercise.word.phoneticTh + "'"
      });
    }
    if (exercise.type === "mc-en-to-th") {
      var tip = getDialectTip(exercise.word, lang);
      return "คำใบ้: คำนี้อ่านว่า '" + exercise.word.phoneticTh + "' — " + tip;
    }
    if (exercise.type === "mc-th-to-en") {
      var firstLetter = exercise.word.word.charAt(0).toUpperCase();
      return byLang(lang, {
        th: "คำใบ้: คำตอบขึ้นต้นด้วยตัว '" + firstLetter + "' และอ่านว่า '" + exercise.word.phoneticTh + "' ครับ",
        isan: "คำใบ้: ขึ้นต้นด้วยโต '" + firstLetter + "' แล้วอ่านว่า '" + exercise.word.phoneticTh + "' เด้อ",
        north: "คำใบ้: ขึ้นต้นด้วยตั๋ว '" + firstLetter + "' แล้วอ่านว่า '" + exercise.word.phoneticTh + "' เน้อ",
        south: "คำใบ้: ขึ้นต้นด้วยตัว '" + firstLetter + "' แล้วอ่านว่า '" + exercise.word.phoneticTh + "' นะ"
      });
    }
    if (exercise.type === "match") {
      var pair = exercise.pairs[0];
      return byLang(lang, {
        th: "คำใบ้: ลองจับคู่ '" + pair.word + "' กับ '" + pair.meaningTh + "' ก่อนเลยครับ",
        isan: "คำใบ้: จับคู่คำแรกก่อนเลย '" + pair.word + "' คู่กับ '" + pair.meaningTh + "' เด้อ",
        north: "คำใบ้: จับคู่คำแรกก่อนเลย '" + pair.word + "' กั๋บ '" + pair.meaningTh + "' เน้อ",
        south: "คำใบ้: จับคู่คำแรกก่อนเลย '" + pair.word + "' กับ '" + pair.meaningTh + "' นะ"
      });
    }
    if (exercise.type === "spell") {
      var w = exercise.word.word;
      return byLang(lang, {
        th: "คำใบ้: คำนี้มี " + w.length + " ตัวอักษร ขึ้นต้นด้วย '" + w.charAt(0).toUpperCase() + "' และลงท้ายด้วย '" + w.charAt(w.length - 1).toUpperCase() + "' ครับ",
        isan: "คำใบ้: คำนี้มี " + w.length + " โตอักษร ขึ้นต้นด้วย '" + w.charAt(0).toUpperCase() + "' ลงท้ายด้วย '" + w.charAt(w.length - 1).toUpperCase() + "' เด้อ",
        north: "คำใบ้: คำนี้มี " + w.length + " ตั๋วอักษร ขึ้นต้นด้วย '" + w.charAt(0).toUpperCase() + "' ลงท้ายด้วย '" + w.charAt(w.length - 1).toUpperCase() + "' เน้อ",
        south: "คำใบ้: คำนี้มี " + w.length + " ตัวอักษร ขึ้นต้นด้วย '" + w.charAt(0).toUpperCase() + "' ลงท้ายด้วย '" + w.charAt(w.length - 1).toUpperCase() + "' นะ"
      });
    }
    if (exercise.type === "listen") {
      var lTip = getDialectTip(exercise.word, lang);
      return "คำใบ้: กดฟังแบบช้าๆ นะ คำนี้เป็น" + exercise.word.pos + " — " + lTip;
    }
    if (exercise.type === "sentence") {
      return byLang(lang, {
        th: "คำใบ้: ประโยคนี้เริ่มต้นด้วยคำว่า '" + exercise.sentence.words[0] + "' ครับ!",
        isan: "คำใบ้: ประโยคนี้ขึ้นต้นด้วยคำว่า '" + exercise.sentence.words[0] + "' เด้อ!",
        north: "คำใบ้: ประโยคนี้ขึ้นต้นด้วยคำว่า '" + exercise.sentence.words[0] + "' เน้อ!",
        south: "คำใบ้: ประโยคนี้ขึ้นต้นด้วยคำว่า '" + exercise.sentence.words[0] + "' นะ!"
      });
    }
    if (exercise.type === "speak") {
      return byLang(lang, {
        th: "คำใบ้: กดฟังเสียงก่อน แล้วค่อยพูดตามคำอ่านว่า '" + exercise.word.phoneticTh + "' นะครับ!",
        isan: "คำใบ้: กดฟังเสียงฝรั่งก่อน แล้วค่อยๆ เว่าตามว่า '" + exercise.word.phoneticTh + "' เด้อ!",
        north: "คำใบ้: กดฟังเสียงก่อน แล้วก้อยๆ อู้ตามว่า '" + exercise.word.phoneticTh + "' เน้อ!",
        south: "คำใบ้: กดฟังเสียงก่อน แล้วค่อยๆ แหลงตามว่า '" + exercise.word.phoneticTh + "' นะ!"
      });
    }
    if (exercise.type === "pic-match" && exercise.pairs && exercise.pairs.length) {
      var pPair = exercise.pairs[0];
      return byLang(lang, {
        th: "คำใบ้: ลองจับคู่รูปภาพของคำว่า '" + pPair.word + "' (แปลว่า " + pPair.meaningTh + ") ก่อนเลยครับ",
        isan: "คำใบ้: ลองจับคู่ฮูปภาพของคำว่า '" + pPair.word + "' (แปลว่า " + pPair.meaningTh + ") ก่อนเลยเด้อ",
        north: "คำใบ้: ลองจับคู่ฮูปภาพของคำว่า '" + pPair.word + "' (แปลว่า " + pPair.meaningTh + ") ก่อนเลยเน้อ",
        south: "คำใบ้: ลองจับคู่รูปภาพของคำว่า '" + pPair.word + "' (แปลว่า " + pPair.meaningTh + ") ก่อนเลยนะ"
      });
    }
    if (exercise.type === "grammar-teach") {
      return byLang(lang, {
        th: "คำใบ้: อ่านโครงสร้างประโยคและลองกดฟังเสียงตัวอย่างด้านบนก่อน แล้วกด 'เข้าใจแล้ว เริ่มเล่นเลย!' นะครับ",
        isan: "คำใบ้: อ่านโครงสร้างประโยคกับฟังเสียงตัวอย่างเทิงพู้นก่อน แล้วกด 'เข้าใจแล้ว เริ่มเล่นเลย!' เด้อ",
        north: "คำใบ้: อ่านโครงสร้างประโยคกั๋บฟังเสียงตัวอย่างตางบนก่อน แล้วกด 'เข้าใจแล้ว เริ่มเล่นเลย!' เน้อ",
        south: "คำใบ้: อ่านโครงสร้างประโยคกับฟังเสียงตัวอย่างข้างบนก่อน แล้วกด 'เข้าใจแล้ว เริ่มเล่นเลย!' นะ"
      });
    }
    if (exercise.type === "grammar-mc") {
      var gHint = exercise.explainTh || exercise.qTh || "สังเกตประธานและช่วงเวลาในประโยคดีๆ นะครับ";
      return "คำใบ้: " + gHint;
    }
    if (exercise.type === "tinglish-fix") {
      var tHint = exercise.intentTh
        ? "นึกว่าฝรั่งจะพูดความหมายว่า \"" + exercise.intentTh + "\" แบบธรรมชาติยังไง ไม่ต้องแปลตรงตัวคำต่อคำครับ"
        : (exercise.explainTh || "ระวังคำแปลตรงตัวจากภาษาไทยนะครับ");
      return "คำใบ้: " + tHint;
    }
    if (exercise.type === "cloze" && exercise.word) {
      return byLang(lang, {
        th: "คำใบ้: คำที่หายไปแปลว่า '" + exercise.word.meaningTh + "' (" + exercise.word.pos + ") ลองฟังเสียงประโยคด้านบนแล้วเลือกให้ตรงความหมายนะครับ",
        isan: "คำใบ้: คำที่หายไปแปลว่า '" + exercise.word.meaningTh + "' เด้อ ลองกดฟังเสียงประโยคเทิงพู้นซ่อยเบิ่ง!",
        north: "คำใบ้: คำตี้หายไปแปลว่า '" + exercise.word.meaningTh + "' เน้อ ลองฟังเสียงประโยคตังบนจ้วยเน้อ!",
        south: "คำใบ้: คำที่หายไปแปลว่า '" + exercise.word.meaningTh + "' นะ ลองกดฟังเสียงประโยคข้างบนช่วยแล!"
      });
    }
    return byLang(lang, {
      th: "ลองฟังเสียงหรืออ่านโจทย์ช้าๆ อีกครั้งนะครับ บักแหล่เป็นกำลังใจให้!",
      isan: "ลองฟังเสียงหรืออ่านโจทย์ซ้าๆ อีกเทื่อเด้อ บักแหล่เป็นกำลังใจให้!",
      north: "ลองฟังเสียงหรืออ่านโจทย์จ้าๆ แหมกำเน้อ บักแหล่เป๋นกำลังใจ๋หื้อ!",
      south: "ลองฟังเสียงหรืออ่านโจทย์ช้าๆ อีกทีนะ บักแหล่เป็นกำลังใจให้!"
    });
  }

  function getLowerColor(shirtId) {
    if (shirtId === "shirt-sabai") return "#581C87";
    if (shirtId === "shirt-chutthai") return "#BE185D";
    if (shirtId === "shirt-raj" || shirtId === "shirt-chong") return "#78350F";
    if (shirtId === "shirt-lanna") return "#991B1B";
    if (shirtId === "shirt-phaekhama") return "#312E81";
    if (shirtId === "shirt-batik" || shirtId === "shirt-yaya") return "#0369A1";
    return "#1E293B";
  }

  function getBakLaeFullBodySvg(mood, equipped) {
    var base = getBakLaeFullBodySvgBase(mood, equipped);
    return equipped && equipped.gender === "female" ? feminizeFaceSvg(base) : base;
  }

  function getBakLaeFullBodySvgBase(mood, equipped) {
    var eq = equipped || {};
    var isFemale = eq.gender === "female";
    var skin = findById(SKIN_TONES, eq.skin || "fair");
    var hairColor = findById(HAIR_COLORS, eq.hairColor || "black");
    var hairStyleId = eq.hairStyle || (isFemale ? "longwave" : "comma");
    var shirtId = eq.shirt || "shirt-default";
    var sleeve = getSleeveColor(shirtId);
    var lowerCol = getLowerColor(shirtId);
    var isSkirt = isFemale || shirtId === "shirt-sabai" || shirtId === "shirt-chutthai" || shirtId === "shirt-yaya";

    var brows =
      mood === "oops"
        ? '<path d="M35 38 Q40 37 45 39.5" stroke="' + hairColor.main + '" stroke-width="' + (isFemale ? "1.7" : "2.1") + '" fill="none" stroke-linecap="round"/><path d="M55 39.5 Q60 37 65 38" stroke="' + hairColor.main + '" stroke-width="' + (isFemale ? "1.7" : "2.1") + '" fill="none" stroke-linecap="round"/>'
        : '<path d="M35 38.5 Q40 36.2 45.5 38.2" stroke="' + hairColor.main + '" stroke-width="' + (isFemale ? "1.7" : "2.2") + '" fill="none" stroke-linecap="round"/><path d="M54.5 38.2 Q60 36.2 65 38.5" stroke="' + hairColor.main + '" stroke-width="' + (isFemale ? "1.7" : "2.2") + '" fill="none" stroke-linecap="round"/>';
    var lashes = isFemale
      ? '<path d="M36 42.6 L33.8 40.6 M64 42.6 L66.2 40.6" stroke="#1E1815" stroke-width="1.5" stroke-linecap="round"/>'
      : "";
    var eyes =
      mood === "cheer"
        ? '<path d="M36 44.5 Q41 40 46 44.5" stroke="#1E1815" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M54 44.5 Q59 40 64 44.5" stroke="#1E1815" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
        : '<path d="M36.5 43.2 Q41 40.5 45.5 43.2" stroke="#1E1815" stroke-width="1.9" fill="none" stroke-linecap="round"/>' +
          '<path d="M54.5 43.2 Q59 40.5 63.5 43.2" stroke="#1E1815" stroke-width="1.9" fill="none" stroke-linecap="round"/>' +
          lashes +
          '<ellipse cx="41" cy="44.3" rx="4.1" ry="' + (isFemale ? "3.5" : "3.2") + '" fill="#FFFDFB"/>' +
          '<ellipse cx="59" cy="44.3" rx="4.1" ry="' + (isFemale ? "3.5" : "3.2") + '" fill="#FFFDFB"/>' +
          '<circle cx="41.5" cy="44.2" r="2.7" fill="#231915"/><circle cx="59.5" cy="44.2" r="2.7" fill="#231915"/>' +
          '<circle cx="42.4" cy="43.1" r="1.05" fill="#FFF"/><circle cx="60.4" cy="43.1" r="1.05" fill="#FFF"/>';
    var mouth =
      mood === "cheer"
        ? '<path d="M42 55.5 Q50 63.5 58 55.5 Z" fill="#D85B5B" stroke="#8E3535" stroke-width="1.4"/><path d="M44 56.5 Q50 58 56 56.5" stroke="#FFF" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
        : mood === "oops"
        ? '<path d="M45 57.5 Q50 55.5 55 57.5" stroke="#8E3535" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
        : '<path d="M43 55.5 Q50 60.5 57 54.8" stroke="#9C5248" stroke-width="2.2" fill="none" stroke-linecap="round"/>';

    var legsSvg =
      '<g class="walk-leg-l">' +
        '<rect x="46" y="122" width="11" height="34" rx="5" fill="' + (isSkirt ? skin.neck : lowerCol) + '"/>' +
        '<ellipse cx="52" cy="157" rx="8" ry="4.5" fill="#1E293B"/>' +
      "</g>" +
      '<g class="walk-leg-r">' +
        '<rect x="63" y="122" width="11" height="34" rx="5" fill="' + (isSkirt ? skin.face : lowerCol) + '"/>' +
        '<ellipse cx="69" cy="157" rx="8" ry="4.5" fill="#0F172A"/>' +
      "</g>";

    var lowerGarmentSvg = isSkirt
      ? '<path d="M40 100 L80 100 L84 142 Q60 147 36 142 Z" fill="' + lowerCol + '"/>' +
        '<path d="M37 136 Q60 141 83 136" stroke="#FBBF24" stroke-width="2" fill="none" opacity="0.85"/>'
      : '<path d="M40 100 L80 100 L78 128 L62 128 L60 114 L58 128 L42 128 Z" fill="' + lowerCol + '"/>';

    return (
      '<svg class="fullbody-svg" viewBox="0 0 120 172" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="161" rx="28" ry="6" fill="rgba(0,0,0,0.34)"/>' +
      legsSvg +
      lowerGarmentSvg +
      '<g class="walk-arm-l">' +
        '<path d="M40 82 L30 112" stroke="' + sleeve + '" stroke-width="8" stroke-linecap="round"/>' +
        '<circle cx="29" cy="114" r="4.5" fill="' + skin.face + '"/>' +
      "</g>" +
      '<g transform="translate(10, 8)">' +
        renderShirtSvg(shirtId) +
      "</g>" +
      '<g class="walk-arm-r">' +
        '<path d="M80 82 L90 112" stroke="' + sleeve + '" stroke-width="8" stroke-linecap="round"/>' +
        '<circle cx="91" cy="114" r="4.5" fill="' + skin.face + '"/>' +
      "</g>" +
      '<g transform="translate(10, 6)">' +
        renderHairBackSvg(hairStyleId, hairColor) +
        '<path d="M44 61 L44 73 Q50 76 56 73 L56 61 Z" fill="' + skin.neck + '"/>' +
        '<path d="M44 63 Q50 67 56 63 L56 66 Q50 69 44 66 Z" fill="' + skin.shadow + '" opacity="0.65"/>' +
        '<ellipse cx="30.5" cy="46.5" rx="3.4" ry="5.5" fill="' + skin.ear + '"/>' +
        '<ellipse cx="69.5" cy="46.5" rx="3.4" ry="5.5" fill="' + skin.ear + '"/>' +
        '<path d="M31.5 34 C31.5 22 39.5 17 50 17 C60.5 17 68.5 22 68.5 34 L67.2 48.5 C66.2 57.2 57.5 64.2 50 65.2 C42.5 64.2 33.8 57.2 32.8 48.5 Z" fill="' + skin.face + '"/>' +
        '<ellipse cx="37.5" cy="50.5" rx="3.8" ry="1.9" fill="#E88B84" opacity="' + (isFemale ? "0.45" : "0.3") + '"/>' +
        '<ellipse cx="62.5" cy="50.5" rx="3.8" ry="1.9" fill="#E88B84" opacity="' + (isFemale ? "0.45" : "0.3") + '"/>' +
        '<path d="M50 42.5 L49.3 49.5 Q50.2 51 51.6 49.5" stroke="' + skin.nose + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        brows + eyes + mouth +
        renderHairSvg(hairStyleId, hairColor) +
        renderHeadSvg(eq.head || "head-default") +
        renderAccessorySvg(eq.accessory || "acc-none") +
      "</g>" +
      "</svg>"
    );
  }

  var REACTIONS = {
    combo: {
      th: [
        "โห ไฟลุกแล้ว! กินข้าวกับพจนานุกรมมาเหรอครับเนี่ย!",
        "ตอบถูกรัวขนาดนี้ บักแหล่ยอมแพ้แล้วครับจารย์!",
        "คมกริบ! คอมโบติดไฟแล้ว อย่าเพิ่งหยุดนะ!",
        "แหม แอบไปติวกับฝรั่งมาใช่ไหมครับ ตอบแม่นเกิน!"
      ],
      isan: [
        "ป๊าดโท๊ะ! ไฟลุกแล้วเด้อ กินข้าวกับดิกชันนารีมาติ!",
        "แม่นคักปานจับวาง บักแหล่ยกนิ้วให้เลยเด้อ!",
        "ฮ้อนวิชาคัก! ตอบถืกรัวปานเปิดสูตรโกงเลย!"
      ],
      north: [
        "ป๊าดโท๊ะ! ไฟลุกแล้วเน้อ กิ๋นข้าวกับพจนานุกรมมาก๋า!",
        "แม่นแต๊ๆ เลย บักแหล่ขอคารวะอาจารย์เลยเน้อ!",
        "ฮ้อนวิชาขนาด! ตอบถูกติดกั๋นรัวเลย!"
      ],
      south: [
        "อัยย๊ะ! ไฟลุกแล้วนะ กินข้าวกับดิกชันนารีมาเหอ!",
        "แม่นจังหู! ตอบถูกรัวแบบนี้ บักแหล่ยอมเลย!",
        "โหดแรง! คอมโบติดไฟแล้ว ไปต่อเลยเหอ!"
      ]
    },
    wrongFirst: {
      th: [
        "อุ๊ย! มือลั่นใช่ไหมครับ บักแหล่เห็นนะ... ดูเฉลยแล้วเอาใหม่!",
        "อ้าว! เกือบแล้วนะ สะดุดยอดหญ้านิดเดียว ลุกขึ้นมาสู้ต่อ!",
        "แฮ่ๆ ผิดนิดหน่อยไม่เป็นไรครับ คนหล่อคนสวยก็เคยกดพลาดกันทั้งนั้น!"
      ],
      isan: [
        "เอ๊า! นิ้วมันลื่นแม่นบ่ครับ บักแหล่เห็นเด้อ เอาใหม่ๆ!",
        "อุ๊ย! พลาดนิดเดียวเอง เบิ่งเฉลยแล้วซัดต่อโลด!",
        "บ่เป็นหยังเด้อ ผิดจักหน่อยจั่งสิจำแม่น!"
      ],
      north: [
        "เอ๊า! มือลั่นก๋าครับ บักแหล่หันเน้อ ผ่อเฉลยแล้วเอาใหม่!",
        "อุ๊ย! เกือบถูกแล้วเน้อ ลุกขึ้นมาสู้ต่อเลย!",
        "บ่เป๋นหยังเน้อ ผิดหน้อยเดียวเดี๋ยวก็จำได้!"
      ],
      south: [
        "อ้าว! มือลั่นใช่หม้าย บักแหล่แลเห็นนะ เอาใหม่ๆ!",
        "อุ๊ย! พลาดไปหิดเดียวเอง แลเฉลยแล้วลุยต่อเลย!",
        "ไม่พรือนะ คนเก่งก็เคยกดพลาดกันทั้งนั้นแหละ!"
      ]
    },
    wrongStreak: {
      th: [
        "ไม่เป็นไรเลยครับ! หายใจเข้าลึกๆ เดี๋ยวบักแหล่ช่วยใบ้ให้ด้านล่างนะ",
        "ข้อนี้ยากนิดนึงครับ กดฟังเสียงซ้ำช้าๆ แล้วดูคำใบ้ด้านล่างไปด้วยกันนะ!",
        "ผิดแล้วจำได้แม่นกว่าเดิมอีกครับ ลองอ่านคำใบ้ที่บักแหล่เตรียมให้ดูนะ"
      ],
      isan: [
        "บ่เป็นหยังเลยเด้อ! ใจเย็นๆ เดี๋ยวบักแหล่ซ่อยใบ้ให้ข้างล่างนะ",
        "ข้อนี้ยากจักหน่อย กดฟังเสียงอีกเทื่อแล้วเบิ่งคำใบ้ข้างล่างนำกันเด้อ!",
        "ผิดแล้วเฮาสิจำแม่นกว่าเก่าอีก! ลองอ่านคำใบ้ที่บักแหล่ซ่อยใบ้เบิ่งเด้อ"
      ],
      north: [
        "บ่เป๋นหยังเลยเน้อ! ใจ๋เย็นๆ เดี๋ยวบักแหล่จ้วยใบ้หื้อตังลุ่มเน้อ",
        "ข้อนี้ยากไปหน้อย กดฟังเสียงแหมกำแล้วผ่อคำใบ้ตังลุ่มตวยกั๋นเน้อ!",
        "ผิดแล้วจำได้แม่นกว่าเก่าแหม! ลองผ่อคำใบ้ตี้บักแหล่จ้วยใบ้เน้อ"
      ],
      south: [
        "ไม่พรือเลยนะ! ใจเย็นๆ เดี๋ยวบักแหล่ช่วยใบ้ให้ข้างล่างต๊ะ",
        "ข้อนี้ยากไปหิด กดฟังเสียงซ้ำอีกทีแล้วแลคำใบ้ข้างล่างด้วยกันนะ!",
        "ผิดแล้วจำได้แม่นกว่าเดิมอีก! ลองอ่านคำใบ้ที่บักแหล่ช่วยดูนะ"
      ]
    },
    lowHearts: {
      th: [
        "หัวใจเหลือดวงเดียวแล้วนะ! บักแหล่ลุ้นจนเหงื่อแตกแล้ว!",
        "ดวงสุดท้ายแล้วครับ! ตั้งสติให้มั่น เราต้องรอดไปด้วยกัน!"
      ],
      isan: [
        "หัวใจเหลือดวงเดียวแล้วเด้อ! บักแหล่ลุ้นจนเหงื่อแตกแล้ว!",
        "ดวงสุดท้ายแล้วพี่น้อง! ตั้งสติดีๆ เฮาต้องรอดเด้อ!"
      ],
      north: [
        "หัวใจ๋เหลือดวงเดียวแล้วเน้อ! บักแหล่ลุ้นจนเหงื่อแตกแล้ว!",
        "ดวงสุดท้ายแล้วเน้อ! ตั้งสติหื้อดี เฮาต้องรอดเน้อ!"
      ],
      south: [
        "หัวใจเหลือดวงเดียวแล้วนะ! บักแหล่ลุ้นจนเหงื่อแตกแล้ว!",
        "ดวงสุดท้ายแล้วเหอ! ตั้งสติดีๆ เราต้องรอดนะ!"
      ]
    },
    poke: {
      th: [
        "เฮ้ย! จิ้มแก้มบักแหล่ทำไมครับ ไปจิ้มคำตอบนู่น!",
        "จั๊กจี้นะครับ! กดเริ่มฝึกดีกว่า เดี๋ยวบักแหล่แจก XP!",
        "แฮร่! แอบอู้ใช่ไหม บักแหล่จับตาดูอยู่นะ!",
        "จิ้มอีกทีบักแหล่จะให้ท่องศัพท์ 10 คำรวดเลยนะ!",
        "รู้แล้วว่าบักแหล่หล่อ ไม่ต้องจิ้มบ่อยก็ได้ครับ เขิน!"
      ],
      isan: [
        "เฮ้ย! มาจิ้มแก้มบักแหล่เฮ็ดหยัง ไปกดเริ่มเรียนพู่น!",
        "จั๊กจี้เด้อ! มาฝึกศัพท์ดีกว่า เดี๋ยวแจก XP ให้!",
        "แฮร่! แอบอู้แม่นบ่ บักแหล่จับตาเบิ่งอยู่เด้อ!",
        "ฮู้แล้วว่าบักแหล่หล่อ บ่ต้องจิ้มดุหลายกะได้ เขินเด้!"
      ],
      north: [
        "เฮ้ย! มาจิ้มแก้มบักแหล่ยะหยัง ไปกดเริ่มเรียนปู้น!",
        "จั๊กจี้เน้อ! มาฝึกศัพท์ดีกว่า เดี๋ยวแจก XP หื้อ!",
        "แฮร่! แอบอู้ก๋า บักแหล่ผ่ออยู่เน้อ!",
        "ฮู้แล้วว่าบักแหล่หล่อ บ่ต้องจิ้มบ่อยกะได้ เขินเน้อ!"
      ],
      south: [
        "เฮ้ย! มาจิ้มแก้มบักแหล่ทำพรือ ไปกดเริ่มเรียนนู่น!",
        "จั๊กจี้นะ! มาฝึกศัพท์ดีกว่า เดี๋ยวแจก XP ให้!",
        "แฮร่! แอบอู้อยู่ใช่หม้าย บักแหล่แลอยู่นะ!",
        "รู้แล้วว่าบักแหล่หล่อ ไม่ต้องจิ้มบ่อยกะได้ เขินนะ!"
      ]
    },
    idleSleep: {
      th: [
        "คร่อก... ฟี้... บักแหล่หลับรอแล้วนะ กดตอบหรือกดขอคำใบ้ได้เลยครับ!",
        "ฮัลโหล~ ยังอยู่ไหมครับ? ถ้างงกดปุ่ม 'ขอคำใบ้' ให้บักแหล่ช่วยได้นะ!"
      ],
      isan: [
        "คร่อก... ฟี้... บักแหล่หลับรอแล้วเด้อ คั่นงงกด 'ขอคำใบ้' โลด!",
        "ฮัลโหล~ ยังอยู่บ่นี่? กดปุ่ม 'ขอคำใบ้' ให้บักแหล่ซ่อยได้เด้อ!"
      ],
      north: [
        "คร่อก... ฟี้... บักแหล่หลับรอแล้วเน้อ ถ้าบ่ฮู้กด 'ขอคำใบ้' ได้เลย!",
        "ฮัลโหล~ ยังอยู่ก๋า? กด 'ขอคำใบ้' หื้อบักแหล่จ้วยได้เน้อ!"
      ],
      south: [
        "คร่อก... ฟี้... บักแหล่หลับรอแล้วนะ ถ้างงกด 'ขอคำใบ้' ได้เลย!",
        "ฮัลโหล~ ยังอยู่หม้าย? กด 'ขอคำใบ้' ให้บักแหล่ช่วยได้นะ!"
      ]
    },
    minigameStart: {
      th: [
        "มาเลยครับ! มาดูกันว่าจะไวกว่าบักแหล่ไหม!",
        "วอร์มนิ้วให้พร้อมนะ รอบนี้บักแหล่เชียร์ข้างสนาม!"
      ],
      isan: [
        "มาโลดพี่น้อง! มาเบิ่งกันว่าสิไวกว่าบักแหล่บ่!",
        "วอร์มนิ้วไว้เด้อ รอบนี้บักแหล่เชียร์ข้างสนาม!"
      ],
      north: [
        "มาเลยเน้อ! มาผ่อกั๋นว่าจะไวกว่าบักแหล่ก๋า!",
        "วอร์มนิ้วไว้เน้อ รอบนี้บักแหล่เชียร์ข้างสนาม!"
      ],
      south: [
        "มาเลยเหอ! มาแลกันว่าจะไวกว่าบักแหล่หม้าย!",
        "วอร์มนิ้วไว้เลย รอบนี้บักแหล่เชียร์ข้างสนาม!"
      ]
    },
    minigameHit: {
      th: [
        "ปัง! โคตรไวเลยครับ!",
        "แม่นเป๊ะ! อย่าหยุดมือนะ!",
        "สวยงาม! เอาอีกๆ!"
      ],
      isan: [
        "ปัง! ไวคักเลยพี่น้อง!",
        "แม่นเป๊ะ! ซัดต่อโลด!",
        "งามหลาย! เอาอีกๆ!"
      ],
      north: [
        "ปัง! ไวขนาดเลยเน้อ!",
        "แม่นเป๊ะ! ไปต่อเลย!",
        "งามแต๊ๆ! เอาแหม!"
      ],
      south: [
        "ปัง! ไวจังหูเลยนะ!",
        "แม่นเป๊ะ! ลุยต่อเลย!",
        "หรอยแรง! เอาอีกๆ!"
      ]
    },
    minigameWin: {
      th: [
        "โอ้โห ตัวตึงประจำหมวดนี้มาเอง! รับ XP ไปเลยครับ!",
        "ชนะใสๆ! เก่งจนบักแหล่ต้องขอลายเซ็นแล้ว!"
      ],
      isan: [
        "โอ้โห ตัวตึงประจำหมวดมาเองเลยเด้อ! รับ XP ไปโลด!",
        "ซนะใสๆ! เก่งจนบักแหล่ต้องขอลายเซ็นแล้วเด้อ!"
      ],
      north: [
        "โอ้โห ตัวตึงประจำหมวดมาเองเลยเน้อ! รับ XP ไปเลย!",
        "ชนะใสๆ! เก่งจนบักแหล่ต้องขอลายเซ็นแล้วเน้อ!"
      ],
      south: [
        "โอ้โห ตัวตึงประจำหมวดมาเองเลยนะ! รับ XP ไปเลย!",
        "ชนะใสๆ! เก่งจนบักแหล่ต้องขอลายเซ็นแล้วนะ!"
      ]
    },
    minigameFail: {
      th: [
        "แง้! เกือบได้แล้วแท้ๆ กดเริ่มใหม่มาล้างแค้นกันครับ!",
        "ไม่เป็นไรครับ วอร์มเครื่องเสร็จแล้ว รอบหน้าเอาให้ยับ!"
      ],
      isan: [
        "แง้! เกือบได้แล้วแท้ๆ กดเริ่มใหม่มาล้างแค้นกันเด้อ!",
        "บ่เป็นหยังเด้อ วอร์มเครื่องแล้ว รอบหน้าเอาให้ยับ!"
      ],
      north: [
        "แง้! เกือบได้แล้วแต๊ๆ กดเริ่มใหม่มาแก้มือกั๋นเน้อ!",
        "บ่เป๋นหยังเน้อ วอร์มเครื่องแล้ว รอบหน้าเอาหื้อชนะ!"
      ],
      south: [
        "แง้! เกือบได้แล้วแท้ๆ กดเริ่มใหม่มาล้างแค้นกันนะ!",
        "ไม่พรือนะ วอร์มเครื่องเสร็จแล้ว รอบหน้าเอาให้ชนะเลย!"
      ]
    }
  };

  function getReaction(key, lang) {
    var bucket = REACTIONS[key];
    if (!bucket) return "";
    var list = bucket[lang] || bucket.th || [];
    return list.length ? pickRandom(list) : "";
  }

  window.LINGO_DATA.assistant = {
    wardrobeItems: WARDROBE_ITEMS,
    skinTones: SKIN_TONES,
    hairStyles: HAIR_STYLES,
    hairColors: HAIR_COLORS,
    quests: QUESTS,
    badges: BADGES,
    getAvatarSvg: getBakLaeSvg,
    getFullBodySvg: getBakLaeFullBodySvg,
    dialogue: DIALOGUE,
    reactions: REACTIONS,
    getReaction: getReaction,
    pickRandom: pickRandom,
    replyToUser: replyToUser,
    buildExerciseHint: buildExerciseHint
  };
})();
