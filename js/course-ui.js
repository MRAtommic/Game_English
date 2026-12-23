(function () {
  "use strict";

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hasChineseChars(str) {
    return /[\u4e00-\u9fff]/.test(String(str || ""));
  }

  function stripPinyinTones(str) {
    return String(str || "")
      .replace(/[üǖǘǚǜ]/gi, "u")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function getPinyinToneNum(token) {
    if (/[āōēīūǖĀŌĒĪŪǕ]/.test(token)) return 1;
    if (/[áóéíúǘÁÓÉÍÚǗ]/.test(token)) return 2;
    if (/[ǎǒěǐǔǚǍǑĚǏǓǙ]/.test(token)) return 3;
    if (/[àòèìùǜÀÒÈÌÙǛ]/.test(token)) return 4;
    return 0;
  }

  function formatPinyinHtml(pinyinStr) {
    var raw = String(pinyinStr || "").trim();
    if (!raw) return "";
    return raw.split(/(\s+)/).map(function (part) {
      if (!part || /^\s+$/.test(part)) return part;
      var tone = getPinyinToneNum(part);
      return '<span class="tone-' + tone + '">' + escapeHtml(part) + "</span>";
    }).join("");
  }

  var ZH_LEARNING_TRACKS = [
    {
      id: "zh-track-1",
      title: "เส้นทางจีน 1: ทักทาย ตัวเลข อาหาร & เที่ยว (HSK 1)",
      catIds: ["zh-daily", "zh-numbers", "zh-food", "zh-travel", "zh-family"]
    },
    {
      id: "zh-track-2",
      title: "เส้นทางจีน 2: ชอปปิง บ้าน สุขภาพ การเรียน & กริยา (HSK 2)",
      catIds: ["zh-shopping", "zh-home", "zh-health", "zh-study", "zh-verbs"]
    },
    {
      id: "zh-track-3",
      title: "เส้นทางจีน 3: ทำงาน อากาศ แฟชั่น งานอดิเรก & เมือง (HSK 3)",
      catIds: ["zh-work", "zh-weather", "zh-clothes", "zh-hobby", "zh-society"]
    }
  ];

  var COURSE_TEXTS = {
    brandCourseSub: { zh: "คอร์สภาษาจีนกลาง", en: "คอร์สภาษาอังกฤษ" },
    heroCourseKicker: { zh: "คอร์สภาษาจีนกลาง • พูดได้ 4 ภาค", en: "คอร์สภาษาอังกฤษ • พูดได้ 4 ภาค" },
    unitsSectionSub: {
      zh: 'เลือกหมวดภาษาจีนที่สนใจเพื่อเริ่มฝึกคำศัพท์ พินอิน หรือกด "ท่องศัพท์" ก่อน',
      en: 'เลือกหมวดที่สนใจเพื่อเริ่มฝึกคำศัพท์ หรือกด "ท่องศัพท์" เพื่อดูคำอ่านก่อน'
    },
    grammarPageTitle: { zh: "ด่านปูพื้นฐานจีน & พินอิน (9 ด่าน)", en: "ด่านปูพื้นฐานแต่งประโยค (26 ด่าน)" },
    grammarPageSub: {
      zh: "เริ่มจาก 4 เสียงวรรณยุกต์จีน พินอิน แล้วฝึกเรียงประโยค SVO + คำลักษณะนามทันที!",
      en: "เรียนทีละเรื่องสั้นๆ แล้วเล่นเกมเรียงประโยค + เติมคำทันที เล่นจบรับ XP เหมือนด่านปกติเลย!"
    },
    tinglishSectionTitle: { zh: "แก้ประโยคแปลตรงตัว (จีนกลาง)", en: "แก้ประโยคแปลตรงตัว" },
    tinglishSectionSub: {
      zh: "ประโยคที่คนไทยมักแปลตรงตัวแบบไทยจนคนจีนงง เช่น ไม่เอาคำว่า 是 หน้าคำคุณศัพท์ หรือลืมคำลักษณะนาม",
      en: "64 ประโยคที่คนไทยชอบแปลตรงตัวจนฝรั่งงง — มาฝึกแก้ให้พูดเป็นธรรมชาติเหมือนเจ้าของภาษา!"
    },
    storyHubSub: {
      zh: "ฝึกคุยภาษาจีนกลางพร้อมพินอินในคาเฟ่ โรงแรม รถไฟความเร็วสูง ร้านยา และตลาดกลางคืนจริง",
      en: "เรียนภาษาอังกฤษผ่านเรื่องราวสมจริง ช่วยเหลือชาวต่างชาติ สัมภาษณ์งาน และอีกมากมาย"
    },
    statsCategoryTitle: {
      zh: "ความคืบหน้าแยกตามหมวดหมู่จีน (15 หมวด • 360 คำ)",
      en: "ความคืบหน้าแยกตามหมวดหมู่ (32 หมวด)"
    },
    pronPageTitle: {
      zh: "ห้องฝึก 4 เสียงวรรณยุกต์จีน & พูดตาม",
      en: "ห้องฝึกออกเสียง & พูดตาม"
    },
    pronPageSub: {
      zh: "ฝึกแยกเสียงคู่ยาก จีนกลาง Q/X, ZH/CH/SH, ป/พ และ 4 เสียงวรรณยุกต์ (mā má mǎ mà) พร้อมฝึกพูดตามทีละคำ",
      en: "ฝึกปูพื้นอ่านออก A–Z, แยกคู่เสียง R/L, V/W, TH, SH/CH และพูดตามประโยคพร้อมไฮไลต์สีเขียว/ส้มทีละคำ"
    },
    btnPronTabPairs: { zh: "คู่เสียงจีนยาก & วรรณยุกต์", en: "คู่เสียงจุดตาย (R/L, V/W, TH)" },
    btnPronTabMatrix: { zh: "ตารางพินอิน & 4 เสียง (แตะฟัง)", en: "ตารางสระ & เสียงผสม (แตะฟัง)" },
    studyPhonicsLegend: {
      zh: "สีพินอิน: เสียง 1 (สามัญเข้ม) • 2 (จัตวา) • 3 (เอกต่ำ) • 4 (โทตก)",
      en: "สีฟ้า = สระ (A E I O U) • สีจาง = ตัวใบ้ไม่ออกเสียง"
    },
    placementSubtitle: {
      zh: "7 ข้อปรับระดับอัตโนมัติ (HSK 1–3 • ศัพท์ พินอิน ไวยากรณ์ กับดัก ฟัง) พร้อมข้ามบทง่าย (+10 XP)",
      en: "7 ข้อปรับความยากตามคำตอบจริง (ฟัง • ศัพท์ • ไวยากรณ์ • กับดักภาษาไทย) พร้อมข้ามบทง่ายให้อัตโนมัติ (+10 XP)"
    },
    pronSidebarSub: {
      zh: "พินอิน 4 วรรณยุกต์ + พูดตาม",
      en: "Phonics A–Z • R/L, V/W, TH"
    },
    roleplaySidebarSub: { zh: "12 ฉาก • กดไมค์", en: "16 ฉาก • กดไมค์" },
    shadowingSidebarSub: { zh: "12 ชุด • วนซ้ำ A-B", en: "16 ชุด • วนซ้ำ A-B" },
    clipsSidebarSub: { zh: "14 คลิปตอบคำถาม", en: "26 คลิปตอบคำถาม" },
    onboardingTitle: {
      zh: "พร้อมฝึกจีนกลางแบบคนไทยหรือยังครับ?",
      en: "พร้อมฝึกอังกฤษแบบคนไทยหรือยังครับ?"
    },
    btnOnboardPhonics: {
      zh: "ปูพื้น 4 เสียงวรรณยุกต์จีน & พินอิน",
      en: "ปูพื้นสระ A E I O U (มือใหม่)"
    }
  };

  function syncCourseDomLabels(isZh) {
    var langKey = isZh ? "zh" : "en";
    if (typeof document !== "undefined") {
      document.title = isZh
        ? "ครูสอนภาษาบักแหล่ — คอร์สภาษาจีนกลาง & HSK"
        : "ครูสอนภาษาบักแหล่ — คอร์สภาษาอังกฤษ & TOEIC";
    }
    Object.keys(COURSE_TEXTS).forEach(function (id) {
      var el = $(id);
      if (el) el.textContent = COURSE_TEXTS[id][langKey];
    });
    if ($("vocabSearchInput")) {
      $("vocabSearchInput").placeholder = isZh
        ? "ค้นหาคำจีน พินอิน หรือไทย เช่น 你好, nihao, ขอบคุณ..."
        : "ค้นหาคำศัพท์ เช่น hello, profit, algorithm...";
    }
    if ($("chatInput")) {
      $("chatInput").placeholder = isZh
        ? "ถามอิสระ หรือพิมพ์ประโยคจีน / พินอินให้บักแหล่ตรวจได้เลย..."
        : "ถามอิสระ หรือพิมพ์ประโยคอังกฤษให้บักแหล่ตรวจได้เลย...";
    }
    if ($("quickPrompts")) {
      $("quickPrompts").innerHTML = isZh
        ? '<button class="prompt-chip" data-prompt="ตรวจประโยคจีนนี้ให้หน่อย: 我很喜欢是茶" type="button">ตรวจประโยคจีน</button>' +
          '<button class="prompt-chip" data-prompt="พินอิน q กับ x กับ zh ออกเสียงต่างกันยังไง?" type="button">q / x / zh ต่างยังไง?</button>' +
          '<button class="prompt-chip" data-prompt="ขอประโยคสั่งชานมไข่มุกภาษาจีน" type="button">สั่งชานมจีน</button>' +
          '<button class="prompt-chip" data-prompt="สุ่มคำศัพท์" type="button">สุ่มคำศัพท์จีน 1 คำ</button>'
        : '<button class="prompt-chip" data-prompt="ตรวจประโยคนี้ให้หน่อย: I very like Thai food yesterday" type="button">ช่วยตรวจประโยคอังกฤษ</button>' +
          '<button class="prompt-chip" data-prompt="make กับ do ต่างกันยังไง?" type="button">make กับ do ต่างยังไง?</button>' +
          '<button class="prompt-chip" data-prompt="ขอประโยคสั่งกาแฟแบบสุภาพ" type="button">สั่งกาแฟแบบสุภาพ</button>' +
          '<button class="prompt-chip" data-prompt="สุ่มคำศัพท์" type="button">สุ่มคำศัพท์ 1 คำ</button>';
    }
    if ($("grammarHubTabs")) {
      var gStagesBtn = $("grammarHubTabs").querySelector('[data-gh-tab="stages"]');
      var gSheetBtn = $("grammarHubTabs").querySelector('[data-gh-tab="cheatsheet"]');
      var gTingBtn = $("grammarHubTabs").querySelector('[data-gh-tab="tinglish"]');
      if (gStagesBtn) gStagesBtn.textContent = isZh ? "ด่านฝึก 9 ด่าน" : "ด่านฝึก 26 ด่าน";
      if (gSheetBtn) gSheetBtn.hidden = isZh;
      if (gTingBtn) gTingBtn.textContent = isZh ? "แก้กับดักแปลจีน 5 ชุด" : "แก้ Tinglish 8 ชุด";
    }
    if ($("roleplayScenarioBtns")) {
      $("roleplayScenarioBtns").innerHTML = isZh
        ? '<button class="prompt-chip" data-roleplay="zh-cafe" type="button">สั่งชานมจีน</button>' +
          '<button class="prompt-chip" data-roleplay="zh-hotel" type="button">เช็กอินโรงแรมจีน</button>' +
          '<button class="prompt-chip" data-roleplay="zh-airport" type="button">ถามทางสนามบินจีน</button>' +
          '<button class="prompt-chip" data-roleplay="zh-market" type="button">ต่อราคาตลาด</button>'
        : '<button class="prompt-chip" data-roleplay="cafe" type="button">สั่งกาแฟ</button>' +
          '<button class="prompt-chip" data-roleplay="restaurant" type="button">สั่งอาหาร</button>' +
          '<button class="prompt-chip" data-roleplay="hotel" type="button">เช็กอินโรงแรม</button>' +
          '<button class="prompt-chip" data-roleplay="airport" type="button">ถามทางสนามบิน</button>' +
          '<button class="prompt-chip" data-roleplay="shopping" type="button">ช้อปปิ้ง</button>' +
          '<button class="prompt-chip" data-roleplay="taxi" type="button">เรียกรถ / บอกทาง</button>' +
          '<button class="prompt-chip" data-roleplay="friends" type="button">คุยเล่นเพื่อนใหม่</button>' +
          '<button class="prompt-chip" data-roleplay="doctor" type="button">ร้านยา / หาหมอ</button>' +
          '<button class="prompt-chip" data-roleplay="interview" type="button">สัมภาษณ์งาน</button>' +
          '<button class="prompt-chip" data-roleplay="work" type="button">คุยงาน / ประชุม</button>';
    }
  }

  window.LINGO_COURSE_UI = {
    hasChineseChars: hasChineseChars,
    stripPinyinTones: stripPinyinTones,
    getPinyinToneNum: getPinyinToneNum,
    formatPinyinHtml: formatPinyinHtml,
    ZH_LEARNING_TRACKS: ZH_LEARNING_TRACKS,
    syncCourseDomLabels: syncCourseDomLabels
  };
})();
