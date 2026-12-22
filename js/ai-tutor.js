(function () {
  "use strict";

  var KEY_STORAGE = "baklae_gemini_key_v1";
  var PROXY_STORAGE = "baklae_gemini_proxy_v1";
  var MODEL_STORAGE = "baklae_gemini_model_v1";
  var DEFAULT_MODEL = "gemini-3.5-flash-lite";
  var LEGACY_MODEL_MAP = {
    "gemini-2.5-flash": "gemini-3.5-flash-lite",
    "gemini-2.5-pro": "gemini-4-hydrogen",
    "gemini-2.0-flash": "gemini-3.5-flash-lite",
    "gemini-3.5-pro": "gemini-4-hydrogen"
  };

  function normalizeModelName(raw) {
    var m = String(raw || "").trim();
    if (!m) return DEFAULT_MODEL;
    if (LEGACY_MODEL_MAP[m]) return LEGACY_MODEL_MAP[m];
    if (/^gemini-[12]\./i.test(m)) return DEFAULT_MODEL;
    return m;
  }

  function getConfig() {
    var apiKey = "";
    var proxyUrl = (typeof window.BAKLAE_GEMINI_PROXY_URL === "string" ? window.BAKLAE_GEMINI_PROXY_URL : "");
    var model = DEFAULT_MODEL;
    try {
      apiKey = localStorage.getItem(KEY_STORAGE) || "";
      proxyUrl = localStorage.getItem(PROXY_STORAGE) || proxyUrl || "";
      model = normalizeModelName(localStorage.getItem(MODEL_STORAGE) || DEFAULT_MODEL);
    } catch (e) {}
    return {
      apiKey: apiKey.trim(),
      proxyUrl: proxyUrl.trim(),
      model: normalizeModelName(model)
    };
  }

  function setConfig(next) {
    var cfg = getConfig();
    var apiKey = next && typeof next.apiKey === "string" ? next.apiKey.trim() : cfg.apiKey;
    var proxyUrl = next && typeof next.proxyUrl === "string" ? next.proxyUrl.trim() : cfg.proxyUrl;
    var model = next && typeof next.model === "string" && next.model.trim() ? next.model.trim() : cfg.model;
    try {
      if (apiKey) localStorage.setItem(KEY_STORAGE, apiKey);
      else localStorage.removeItem(KEY_STORAGE);

      if (proxyUrl) localStorage.setItem(PROXY_STORAGE, proxyUrl);
      else localStorage.removeItem(PROXY_STORAGE);

      localStorage.setItem(MODEL_STORAGE, model);
    } catch (e) {}
    return getConfig();
  }

  function clearConfigKeys() {
    try {
      localStorage.removeItem(KEY_STORAGE);
      localStorage.removeItem(PROXY_STORAGE);
    } catch (e) {}
    return getConfig();
  }

  function isLiveAiReady() {
    var cfg = getConfig();
    return Boolean(cfg.proxyUrl || cfg.apiKey);
  }

  function byLang(lang, map) {
    return map[lang] || map.th;
  }

  function getDialectLabel(lang) {
    if (lang === "isan") return "ภาษาไทยสำเนียงอีสานสุภาพ เป็นธรรมชาติ อ่านง่าย (ใช้คำอย่าง เด้อ/บ่/เฮ็ด พอเหมาะ ห้ามใช้คำแปลกหรืออักษรอื่นปน)";
    if (lang === "north") return "ภาษาไทยสำเนียงเหนือสุภาพ เป็นธรรมชาติ อ่านง่าย (ใช้คำอย่าง เจ้า/เน้อ/อู้ พอเหมาะ ห้ามใช้คำแปลกหรืออักษรอื่นปน)";
    if (lang === "south") return "ภาษาไทยสำเนียงใต้สุภาพ เป็นธรรมชาติ อ่านง่าย (ใช้คำอย่าง นะ/แหลง/หรอย พอเหมาะ ห้ามใช้คำแปลกหรืออักษรอื่นปน)";
    return "ภาษาไทยกลาง สุภาพ กระชับ เป็นกันเอง";
  }

  var ALLOWED_GRAMMAR_IDS_EN = [
    "grammar-S0", "grammar-WO1", "grammar-S1", "grammar-S2", "grammar-S3", "grammar-WO2",
    "grammar-S9", "grammar-WO3", "grammar-WO4", "grammar-S10", "grammar-WO5", "grammar-WO6",
    "grammar-WO7", "grammar-S5", "grammar-WO8", "grammar-S4", "grammar-S6", "grammar-S11",
    "grammar-WO9", "grammar-S7", "grammar-S8", "grammar-S12", "grammar-E1", "grammar-E2",
    "grammar-E3", "grammar-E4"
  ];
  var ALLOWED_GRAMMAR_IDS_ZH = [
    "zh-grammar-S0", "zh-grammar-S0b", "zh-grammar-S1", "zh-grammar-S2", "zh-grammar-S3",
    "zh-grammar-S4", "zh-grammar-S5", "zh-grammar-S6", "zh-grammar-S7"
  ];
  var ALLOWED_CAT_IDS_EN = [
    "cat-daily", "cat-travel", "cat-work", "cat-study", "cat-food", "cat-health",
    "cat-social", "cat-business", "cat-tech", "cat-invest", "cat-media", "cat-nature",
    "cat-science", "cat-politics"
  ];
  var ALLOWED_CAT_IDS_ZH = [
    "zh-daily", "zh-travel", "zh-food", "zh-numbers", "zh-shopping", "zh-work", "zh-health",
    "zh-verbs", "zh-family", "zh-weather", "zh-study", "zh-home", "zh-hobby", "zh-clothes", "zh-society"
  ];
  var ALLOWED_MODES = [
    "pronunciation", "grammar", "clips", "roleplay", "shadowing", "survival",
    "story", "vocab", "toeicbootcamp", "toeic", "hskbootcamp", "hsk", "hanzilab",
    "writing", "reading", "fables", "nativeswipe", "myscripts", "grammarHub",
    "dictation", "connectedSpeech", "recallSprint", "speakingTimer"
  ];
  var ALLOWED_ACTIONS = ["daily", "weak", "roadmap", "placement"];
  var ALLOWED_RP = ["cafe", "restaurant", "hotel", "airport", "shopping", "taxi", "friends", "doctor", "interview", "work"];

  function resolveActionCode(code, isZh) {
    var s = String(code || "").trim();
    if (!s) return "";
    var grammarList = isZh ? ALLOWED_GRAMMAR_IDS_ZH : ALLOWED_GRAMMAR_IDS_EN;
    var catList = isZh ? ALLOWED_CAT_IDS_ZH : ALLOWED_CAT_IDS_EN;

    // Accept bare target IDs if Gemini omits the kind prefix (e.g. "grammar-S0", "toeicbootcamp")
    if (s.indexOf(":") === -1) {
      if (grammarList.indexOf(s) !== -1) return "grammar:" + s;
      if (catList.indexOf(s) !== -1) return "unit:" + s;
      if (ALLOWED_MODES.indexOf(s) !== -1) return "mode:" + s;
      if (ALLOWED_ACTIONS.indexOf(s) !== -1) return "action:" + s;
      if (ALLOWED_RP.indexOf(s) !== -1) return "rp:" + s;
      return "";
    }

    var parts = s.split(":");
    var kind = parts[0].trim();
    var target = parts.slice(1).join(":").trim();
    if (!target) return "";
    if (kind === "grammar" && grammarList.indexOf(target) !== -1) return "grammar:" + target;
    if (kind === "unit" && catList.indexOf(target) !== -1) return "unit:" + target;
    if (kind === "mode" && ALLOWED_MODES.indexOf(target) !== -1) return "mode:" + target;
    if (kind === "action" && ALLOWED_ACTIONS.indexOf(target) !== -1) return "action:" + target;
    if (kind === "rp" && ALLOWED_RP.indexOf(target) !== -1) return "rp:" + target;
    return "";
  }

  function parseActionTags(rawText, isZh) {
    var text = String(rawText || "");
    var actions = [];
    var seen = {};
    function pushAction(rawCode, rawLabel) {
      var code = resolveActionCode(rawCode, isZh);
      var label = String(rawLabel || "").trim().slice(0, 44);
      if (label && code && !seen[code] && actions.length < 2) {
        seen[code] = true;
        actions.push({ code: code, label: label });
      }
      return "";
    }

    // Parse <btn:code|label>, [[GO:code|label]], or [GO:code|label]
    var cleaned = text
      .replace(/<btn:([^|>\n]+)\|([^>\n]+?)\s*\/?>/gi, function (_, c, l) { return pushAction(c, l); })
      .replace(/\[{1,2}(?:GO|ACTION):([^|\]\n]+)\|([^\]\n]+)\]{1,2}/gi, function (_, c, l) { return pushAction(c, l); });

    // Strip malformed tags, leaked scratchpad headers, and Markdown symbols cleanly
    cleaned = cleaned
      .replace(/<btn:[^\n>]*/gi, "")
      .replace(/\[{1,2}(?:GO|ACTION):[^\n]*/gi, "")
      .replace(/^\s*[\]`'`]*\s*(?:\*+\s*Refining text\s*\*+:?|\*+\s*Draft\s*\*+:?)\s*/gim, "")
      .replace(/^\s*\]+[`.\s]*/g, "")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/^\s*#{1,4}\s+/gm, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    return { text: cleaned, actions: actions };
  }

  function buildSystemInstruction(lang, profile) {
    var p = profile || {};
    var charName = p.charName || "บักแหล่";
    var isZh = (p.targetLang === "zh");
    var levelDesc = p.cefrEstimate || p.placementLevel || (isZh ? "มือใหม่เริ่มต้น (HSK 1)" : "มือใหม่เริ่มต้น (Pre-A1 / A1)");
    var masteredCount = Number(p.masteredCount || 0);
    var weakWords = Array.isArray(p.mistakeWords) && p.mistakeWords.length
      ? p.mistakeWords.slice(0, 6).join(", ")
      : "ยังไม่มี";
    var nextStepNote = p.nextGrammarId
      ? ("ด่านถัดไปของผู้เรียน: " + p.nextGrammarId + (p.nextGrammarTitle ? " (" + p.nextGrammarTitle + ")" : ""))
      : "ผ่านด่านปูพื้นฐานครบแล้ว";

    var styleRules = [
      "สไตล์และวิธีตอบ:",
      "- ภาษาพูด: ใช้" + getDialectLabel(lang) + " ด้วยตัวอักษรไทยธรรมดาล้วน (ไม่ใช้ ** หรือ #)",
      "- ตอบตรงเข้าประเด็น ไม่ต้องเกริ่นแนะนำตัวซ้ำหากผู้ใช้ไม่ได้ทักทายหรือถามชื่อ",
      "- ความยาวตามธรรมชาติ: คุยเล่น/ทักทาย/ถามชื่อ ตอบสั้น 1–2 ประโยค; ถามศัพท์ ให้ความหมาย + คำอ่าน + ประโยคตัวอย่าง: ...; ถามแกรมมาร์/ตรวจประโยค อธิบายเป็นข้อย่อย • กระชับไม่เกิน 130 คำ",
      "- ความถูกต้องทางไวยากรณ์: อธิบายให้แม่นยำตรงกับประโยคแนะนำ (เช่น เรื่องอดีตกับ yesterday ต้องชี้ว่าใช้ V2 และ was/were ไม่ใช่ am)"
    ].join("\n");

    var actionMenu = isZh
      ? [
          "รหัสบทเรียนจริงในแอป (ใส่เฉพาะตอนชวนฝึก):",
          "grammar:zh-grammar-S0 (ปูพื้นพินอิน 4 เสียง), grammar:zh-grammar-S0b (j/q/x & ü), grammar:zh-grammar-S1 (แต่งประโยค 是/很), grammar:zh-grammar-S2 (不/没有), grammar:zh-grammar-S3 (คำถาม), grammar:zh-grammar-S4 (ลักษณนาม), grammar:zh-grammar-S5 (เวลา/สถานที่), grammar:zh-grammar-S6 (想/要/会), grammar:zh-grammar-S7 (อดีต 了/过)",
          "unit:zh-daily (ประจำวัน), unit:zh-travel (ท่องเที่ยว), unit:zh-food (อาหาร/ชานม), unit:zh-work (งาน)",
          "mode:pronunciation (ฝึกออกเสียง), mode:clips (ฝึกฟัง), mode:roleplay (คุยสวมบทบาท), mode:shadowing (ฝึกพูดตาม), mode:hanzilab (คัดจีน), mode:hskbootcamp (ปูพื้น HSK), action:daily (ฝึกด่วน 5 นาที)"
        ].join("\n")
      : [
          "รหัสบทเรียนจริงในแอป (ใส่เฉพาะตอนชวนฝึก):",
          "grammar:grammar-S0 (ด่าน 0 ปูพื้น A-Z/อ่านคำ), grammar:grammar-WO1 (ด่าน 1 เรียงประโยค S+V+O), grammar:grammar-S3 (is/am/are), grammar:grammar-S10 (in/on/at), grammar:grammar-WO7 (Present Simple), grammar:grammar-S5 (ปฏิเสธ don't/doesn't), grammar:grammar-WO8 (กำลังทำ V-ing), grammar:grammar-S4 (อดีต V2), grammar:grammar-S11 (ตั้งคำถาม), grammar:grammar-WO9 (will/going to), grammar:grammar-E1 (ขอร้องสุภาพ)",
          "unit:cat-daily (ประจำวัน), unit:cat-travel (ท่องเที่ยว), unit:cat-work (ทำงาน), unit:cat-food (อาหาร)",
          "mode:pronunciation (ฝึกออกเสียง Phonics), mode:clips (ฝึกฟังฝรั่งพูดจริง), mode:roleplay (จำลองบทสนทนา/สัมภาษณ์งาน), mode:shadowing (ฝึกพูดตาม), mode:writing (ฝึกเขียนตรวจ AI), mode:reading (อ่านบทความ A2-B2), mode:fables (นิทานภาพ), mode:nativeswipe (ตำรา vs พูดจริง), mode:myscripts (ซ้อมบทพูดส่วนตัว), mode:grammarHub (แผนที่ 12 Tenses), mode:story (ฝึกอ่านนิทาน), mode:survival (ประโยคเอาตัวรอด), mode:toeicbootcamp (ปูพื้น TOEIC), mode:toeic (ห้องสอบ TOEIC), action:daily (ฝึกด่วน 5 นาที), action:roadmap (แผนเรียน 4 ขั้น)"
        ].join("\n");

    var actionPolicy = [
      "การใช้ปุ่มแนะนำบทเรียน (ต้องเป็นธรรมชาติ):",
      "- คุยเล่น ทักทาย บ่นเหนื่อย ขอบคุณ ถามคำแปล หรือส่งประโยคมาตรวจทั่วไป: ตอบเป็นข้อความอย่างเดียว ไม่ต้องใส่แท็ก <btn:...>",
      "- เมื่อผู้เรียนถามหาแนวทางฝึก อยากเริ่มเรียนจากศูนย์ อยากแก้ปัญหาเฉพาะด้าน (ฟังไม่ทัน/กลัวพูด/สัมภาษณ์งาน/ไปเที่ยว/สอบ TOEIC หรือ HSK): แนะนำให้ตรงเรื่อง (เช่น สัมภาษณ์งาน -> mode:roleplay, TOEIC -> mode:toeicbootcamp, ท่องเที่ยว -> mode:survival, เริ่มแต่งประโยคไม่มีพื้นฐาน -> grammar:grammar-WO1 หรือ grammar:grammar-S0) แล้วใส่ท้ายข้อความ 1–2 อันในรูปแบบ:",
      "  <btn:รหัส|ข้อความปุ่มสั้นๆ>",
      "- กฎเหล็ก: ถ้าข้อความชวนให้ผู้เรียนไปลองกดเรียน/ปูพื้นฐาน ต้องใส่แท็ก <btn:รหัส|ชื่อปุ่ม> ด้วยทุกครั้ง ห้ามชวนลอยๆ ไม่มีปุ่ม"
    ].join("\n");

    if (isZh) {
      return [
        "คุณคือ '" + charName + "' ครูสอนภาษาจีนกลาง AI (ระดับผู้เรียน: " + levelDesc + ", จำได้ " + masteredCount + " คำ, ทบทวน: " + weakWords + ", " + nextStepNote + ")",
        styleRules,
        "- ทุกประโยคและคำศัพท์จีนที่สอน ต้องใส่ อักษรจีน + พินอิน (วรรณยุกต์ครบ) + คำอ่านไทย",
        "- ถ้าส่งประโยคจีนมาตรวจ ชี้จุดแก้แล้วใส่ ประโยคแนะนำ: \"...อักษรจีน...\" + พินอิน + คำอ่านไทย",
        "",
        actionPolicy,
        "",
        actionMenu
      ].join("\n");
    }

    return [
      "คุณคือ '" + charName + "' ครูสอนภาษาอังกฤษ AI (ระดับผู้เรียน: " + levelDesc + ", จำได้ " + masteredCount + " คำ, ฝึกอยู่: " + weakWords + ", " + nextStepNote + ")",
      styleRules,
      "- อธิบายภาษาบ้านๆ เห็นภาพชัดเจน ไม่ใช้ศัพท์ไวยากรณ์ซับซ้อนเกินจำเป็น",
      "- ถ้าส่งประโยคมาตรวจ ชี้จุดแก้ให้ชัดแล้วใส่ ประโยคแนะนำ: \"...ประโยคที่ถูกต้อง...\" + คำอ่าน: ...",
      "- ถ้าถามความต่างของคำ ให้เทียบสั้นๆ พร้อมตัวอย่างสั้น + แปล + คำอ่านไทย",
      "",
      actionPolicy,
      "",
      actionMenu
    ].join("\n");
  }

  function extractEnglishSentenceForSpeech(text) {
    var s = String(text || "");
    var mZhLabel = s.match(/(?:ประโยคแนะนำ|ประโยคตัวอย่าง|ประโยคที่ถูกต้อง(?:คือ)?|ตัวอย่างประโยค)\s*:\s*["'“]?([\u4e00-\u9fff][^"'\n”(]{1,90})/);
    if (mZhLabel && mZhLabel[1]) return mZhLabel[1].trim();
    var mZhQuote = s.match(/["“]([\u4e00-\u9fff][^"”\n(]{1,90})/);
    if (mZhQuote && mZhQuote[1]) return mZhQuote[1].trim();
    var mZhStandalone = s.match(/(?:^|\n)([\u4e00-\u9fff][^\n(]{1,70})/);
    if (mZhStandalone && mZhStandalone[1]) return mZhStandalone[1].trim();
    var mLabel = s.match(/(?:ประโยคแนะนำ|ประโยคตัวอย่าง|ประโยคที่ถูกต้อง(?:คือ)?|ตัวอย่างประโยค)\s*:\s*["'“]?([A-Za-z][^"'\n”(]{3,110})["'”]?/);
    if (mLabel && mLabel[1]) return mLabel[1].trim();
    var mQuote = s.match(/["“]([A-Za-z][A-Za-z0-9\s',.?!-]{3,100})["”]/);
    if (mQuote && mQuote[1] && mQuote[1].split(/\s+/).length >= 2) return mQuote[1].trim();
    return "";
  }

  var GRAMMAR_QA_RULES_ZH = [
    {
      re: /(不|ไม่).*(没|เหมย)|(没|เหมย).*(不|ไม่)|ไม่.*มี.*จีน|ไม่มี.*พูดยังไง/i,
      enSample: "我没有现金。",
      reply: {
        th: "ความต่างของ 不 (bù) กับ 没有 (méiyǒu) จำง่ายๆ ครับ:\n• 不 (ปู้) = ใช้ปฏิเสธสิ่งทั่วไป นิสัย อนาคต คำคุณศัพท์ และ 是 (เช่น 不是 ไม่ใช่, 不辣 ไม่เผ็ด)\n• 没有 (เหมย โหย่ว) = ใช้ปฏิเสธคำว่า 有 (มี) และเรื่องในอดีตที่ 'ไม่ได้ทำ' (ห้ามพูด 不有 เด็ดขาด!)\n\nประโยคแนะนำ: \"我没有现金。\"\n• พินอิน: Wǒ méiyǒu xiànjīn.\n• คำอ่าน: หว่อ เหมย โหย่ว เซี่ยน จิน (ฉันไม่มีเงินสด)",
        isan: "จำแม่นๆ เลยเด้อ:\n• 不 (ปู้) = บ่ได้เฮ็ดทั่วไป บ่แม่น บ่เผ็ด (ใช้กับ 是 กับคำคุณศัพท์)\n• 没有 (เหมย โหย่ว) = บ่มี / อดีตที่บ่ได้เฮ็ด (ห้ามเว้า 不有 เด็ดขาดเด้อ!)\n\nประโยคแนะนำ: \"我没有现金。\"\n• พินอิน: Wǒ méiyǒu xiànjīn."
      }
    },
    {
      re: /พินอิน|วรรณยุกต์|เสียง\s*3|เสียง\s*4|pinyin|ผันเสียง/i,
      enSample: "你好，很高兴认识你。",
      reply: {
        th: "สรุปพินอิน 4 เสียงใน 30 วิครับ:\n• เสียง 1 (ā) = สูงเรียบ (มาาา)\n• เสียง 2 (á) = ไต่ขึ้นสูง (ม๋า?)\n• เสียง 3 (ǎ) = ลงต่ำแล้วตวัดขึ้น (หม่า-ม๋า)\n• เสียง 4 (à) = กระแทกตกแรง (ม่า!)\n• ทริคสำคัญ: เวลาเสียง 3 เจอเสียง 3 ติดกัน ตัวแรกจะผันเป็นเสียง 2 เช่น 你好 (nǐ hǎo) → อ่านว่า 'หนี ห่าว'!\n\nประโยคแนะนำ: \"你好，很高兴认识你。\"\n• พินอิน: Nǐ hǎo, hěn gāoxìng rènshi nǐ.",
        isan: "วรรณยุกต์จีนมี 4 เสียงหลักเด้อ:\n• เสียง 1 (ā) เรียบสูง | เสียง 2 (á) ขึ้นสูง | เสียง 3 (ǎ) ลงต่ำตวัด | เสียง 4 (à) กระแทกลงแรง\n• กฎสำคัญ: เสียง 3 ชนเสียง 3 ตัวหน้าผันเป็นเสียง 2 เช่น 你好 (nǐ hǎo) อ่านว่า หนี ห่าว โลดเด้อ!\n\nประโยคแนะนำ: \"你好，很高兴认识你。\""
      }
    },
    {
      re: /(是|ซื่อ).*(很|เหิ่น)|หน้าคุณศัพท์|สูง.*สวย.*จีน/i,
      enSample: "我很高兴。",
      reply: {
        th: "ห้ามใส่ 是 (เป็น/คือ) หน้าคำคุณศัพท์จีนเด็ดขาดครับ!\n• คำนามใช้ 是: 我是泰国人 (ฉันเป็นคนไทย)\n• คำคุณศัพท์ใช้ 很: 我很高兴 (ฉันดีใจ) ไม่ใช้ 我是高兴!\n\nประโยคแนะนำ: \"我很高兴。\"\n• พินอิน: Wǒ hěn gāoxìng.\n• คำอ่าน: หว่อ เหิ่น เกา ซิ่ง",
        isan: "ระวังกับดักไทยปนจีนเด้อ! หน้าคำคุณศัพท์ (เช่น ดีใจ เหนื่อย แซ่บ) ใช้ 很 เชื่อม ห้ามใส่ 是 เด้อ!\n\nประโยคแนะนำ: \"我很高兴。\"\n• พินอิน: Wǒ hěn gāoxìng."
      }
    },
    {
      re: /สั่งชานม|สั่งกาแฟ|ชานม|หวานน้อย|ไม่ใส่น้ำแข็ง|nǎichá/i,
      enSample: "我要一杯珍珠奶茶，少糖去冰。",
      reply: {
        th: "สูตรสั่งชานม/กาแฟแบบเซียนในเมืองจีน:\n• 珍珠奶茶 (zhēnzhū nǎichá) = ชานมไข่มุก\n• 少糖 (shǎotáng เส่า ถัง) = หวานน้อย (无糖 = ไม่หวาน)\n• 去冰 (qùbīng ชวี่ ปิง) = ไม่ใส่น้ำแข็ง (少冰 = น้ำแข็งน้อย)\n\nประโยคแนะนำ: \"我要一杯珍珠奶茶，少糖去冰。\"\n• พินอิน: Wǒ yào yì bēi zhēnzhū nǎichá, shǎotáng qùbīng.",
        isan: "เข้าคาเฟ่ร้านชานมจีนเว่าตามนี้ได้เลยเด้อ:\n• 少糖 (เส่า ถัง) = หวานน้อย | 去冰 (ชวี่ ปิง) = บ่ใส่น้ำแข็ง\n\nประโยคแนะนำ: \"我要一杯珍珠奶茶，少糖去冰。\"\n• พินอิน: Wǒ yào yì bēi zhēnzhū nǎichá, shǎotáng qùbīng."
      }
    },
    {
      re: /(?:q\s*(?:กับ|และ|\/)\s*x|zh.*(?:ch|sh))/i,
      enSample: "请问，谢谢，早上好",
      reply: {
        th: "วิธีแยกเสียงพินอินที่คนไทยสับสนบ่อยครับ:\n• x (ซ/ซี) = ยิ้มแบน ปลายลิ้นแตะหลังฟันล่าง พ่นลมเบาๆ ไม่มีลมพุ่งแรง (เช่น 谢谢 xièxie เซี่ย เสีย)\n• q (ช/ชี) = ท่าปากเหมือน x แต่พ่นลมออกมาแรงกว่า (เช่น 请 qǐng ฉิ่ง, 七 qī ชี)\n• zh / ch / sh = ม้วนปลายลิ้นขึ้นแตะเพดานแข็ง (ต่างจาก z / c / s ที่ลิ้นแบน)\n\nประโยคแนะนำ: \"请问，谢谢！\"\n• พินอิน: Qǐngwèn, xièxie!\n• คำอ่าน: ฉิ่ง เวิ่น, เซี่ย เสีย",
        isan: "จำง่ายๆ เด้อ:\n• x ออก ซี เบาๆ ยิ้มแบน (谢谢 xièxie เซี่ย เสีย)\n• q ออก ชี พ่นลมแฮงกว่า x (请 qǐng ฉิ่ง)\n• zh/ch/sh ม้วนปลายลิ้นขึ้นบนเด้อ!\n\nประโยคแนะนำ: \"请问，谢谢！\"\n• พินอิน: Qǐngwèn, xièxie!"
      }
    }
  ];

  var ZH_TRAP_PATTERNS = [
    { re: /我是.{0,4}(?:很|高兴|开心|漂亮|好|贵|便宜|累|热|冷|大|小)/, fix: "คำคุณศัพท์ภาษาจีนไม่ต้องมี 是 ให้ใช้ 很 เชื่อมแทน (พินอิน: Wǒ hěn gāoxìng หว่อ เหิ่น เกา ซิ่ง)" },
    { re: /(?:喜欢|想要|爱|吃|喝)是/, fix: "หลังกริยา 喜欢 / 想要 ไม่ต้องใส่ 是 ครับ ใช้กรรมต่อได้เลย เช่น 我很喜欢茶 (พินอิน: Wǒ hěn xǐhuan chá หว่อ เหิ่น สี่ ฮวน ฉา)" },
    { re: /我不有/, fix: "คำว่า 有 (มี) ห้ามปฏิเสธด้วย 不 ต้องใช้ 没有 (พินอิน: méiyǒu เหมย โหย่ว) แทน เช่น 我没有现金" },
    { re: /(?:二|èr)\s*(?:个|杯|张|本|块|人)/i, fix: "เลข 2 เมื่อวางหน้าลักษณนามต้องใช้ 两 (พินอิน: liǎng เหลี่ยง) เช่น 两杯 / 两个人 ไม่ใช่ 二杯" },
    { re: /(?:吃饭|工作|学习|睡觉).{0,6}在/, fix: "ในภาษาจีนต้องวาง '在 + สถานที่' ไว้ข้างหน้าคำกริยา (พินอิน: Wǒ zài cāntīng chīfàn ไม่ใช่ 我吃饭在餐厅)" }
  ];

  function analyzeUserSentenceZh(text, lang) {
    var notes = [];
    for (var i = 0; i < ZH_TRAP_PATTERNS.length; i++) {
      if (ZH_TRAP_PATTERNS[i].re.test(text)) notes.push(ZH_TRAP_PATTERNS[i].fix);
    }
    if (notes.length) {
      return byLang(lang, {
        th: "ตรวจประโยคภาษาจีนให้แล้วครับ:\n• " + notes.join("\n• "),
        isan: "บักแหล่ตรวจประโยคจีนให้แล้วเด้อ:\n• " + notes.join("\n• "),
        north: "บักแหล่ตรวจประโยคจีนหื้อแล้วเน้อ:\n• " + notes.join("\n• "),
        south: "บักแหล่ตรวจประโยคจีนให้แล้วนะ:\n• " + notes.join("\n• ")
      });
    }
    return byLang(lang, {
      th: "ประโยคภาษาจีนของคุณดูเป็นธรรมชาติและอ่านเข้าใจได้ดีเลยครับ!\n\nประโยคของคุณ: \"" + text + "\"\n• กดฟังเสียงจีนด้านล่างเทียบวรรณยุกต์และพินอิน (Pinyin) ได้เลยครับ",
      isan: "ประโยคจีนที่พิมพ์มาดีคักเลยเด้อ!\n\nประโยคของคุณ: \"" + text + "\"\n• กดฟังเสียงจีนข้างล่างเทียบวรรณยุกต์กับพินอิน (Pinyin) เบิ่งเด้อ!"
    });
  }

  // Rich built-in Thai grammar & Tinglish sentence analyzer (runs even offline / without API key)
  var GRAMMAR_QA_RULES = [
    {
      re: /(make|เมค).*(do|ดู)|(do|ดู).*(make|เมค)/i,
      enSample: "I always do my homework after I make breakfast.",
      reply: {
        th: "ความต่างง่ายๆ ของ Make กับ Do ครับ:\n• Do = เน้น 'ลงมือทำกิจกรรม / งาน / หน้าที่' (เช่น do homework ทำการบ้าน, do the dishes ล้างจาน, do exercise)\n• Make = เน้น 'สร้าง / ผลิต / ทำให้เกิดขึ้นใหม่' (เช่น make coffee ชงกาแฟ, make food ทำกับข้าว, make a mistake ทำพลาด, make money หาเงิน)\n\nประโยคแนะนำ: \"I always do my homework after I make breakfast.\"\n• คำอ่าน: ไอ ออล-เวย์ส ดู มาย โฮม-เวิร์ค แอฟ-เทอะ ไอ เมค เบรค-เฟิสท์\n• แปล: ฉันทำการบ้านเสมอหลังจากทำอาหารเช้าเสร็จ",
        isan: "จำง่ายๆ เด้อเรื่อง Make กับ Do:\n• Do = เฮ็ดงาน เฮ็ดกิจกรรมต่างๆ (เช่น do homework เฮ็ดการบ้าน, do chores เฮ็ดงานบ้าน)\n• Make = สร้างหรือปั้นของใหม่ขึ้นมา (เช่น make coffee ชงกาแฟ, make breakfast เฮ็ดข้าวเช้า)\n\nประโยคแนะนำ: \"I always do my homework after I make breakfast.\"\n• คำอ่าน: ไอ ออล-เวย์ส ดู มาย โฮม-เวิร์ค แอฟ-เทอะ ไอ เมค เบรค-เฟิสท์"
      }
    },
    {
      re: /(much|มัช).*(many|เมนี่)|(many|เมนี่).*(much|มัช)/i,
      enSample: "How much water do you need? How many apples do you have?",
      reply: {
        th: "วิธีใช้ Much กับ Many จำแค่นี้พอครับ:\n• Many = ใช้กับสิ่งที่ 'นับเป็นชิ้น/คน/อัน ได้' (เติม s เช่น many friends เพื่อนหลายคน, how many apples?)\n• Much = ใช้กับสิ่งที่ 'นับเป็นชิ้นไม่ได้ / เป็นของเหลว-นามธรรม' (เช่น much water น้ำ, much money เงิน, how much? ราคาเท่าไหร่?)\n• ทริคลัด: ถ้ากลัวใช้ผิด พูดว่า 'a lot of' แทนได้ทั้งสองแบบเลยครับ!\n\nประโยคแนะนำ: \"How much water do you need?\"\n• คำอ่าน: ฮาว มัช วอ-เทอะ ดู ยู นีด?",
        isan: "จำง่ายๆ เลยเด้อ:\n• Many = นับเป็นชิ้นเป็นอันได้ (หลายอัน เช่น many friends หมู่หลายคน)\n• Much = ของเหลว เงิน เวลา ที่นับเป็นอันบ่ได้ (เช่น much water, how much? ราคาเท่าใด๋)\n• คั่นบ่มั่นใจ ใช้คำว่า 'a lot of' (แปลว่าหลาย) แทนได้เบิดเลย!\n\nประโยคแนะนำ: \"How much water do you need?\""
      }
    },
    {
      re: /\b(in|on|at)\b.*(ต่าง|ใช้|ยังไง|ต่างกัน)|เวลา.*(in|on|at)/i,
      enSample: "I wake up at 7 AM on Monday in June.",
      reply: {
        th: "สูตร 3 ขั้นจำ In / On / At (จากกว้าง → แคบ):\n• IN (ใหญ่/กว้างที่สุด) = เดือน, ปี, ฤดู, เมือง/ประเทศ (เช่น in May, in 2026, in Bangkok)\n• ON (กลางๆ) = วัน, วันที่, บนพื้นผิว (เช่น on Monday, on May 5, on the table)\n• AT (เล็ก/เจาะจงสุด) = เวลาเป๊ะๆ, จุดนัดพบ (เช่น at 7:00, at home, at the airport)\n\nประโยคแนะนำ: \"I wake up at 7 AM on Monday.\"\n• คำอ่าน: ไอ เวค อัพ แอท เซ-เวิน เอ-เอ็ม ออน มัน-เดย์",
        isan: "ท่องสูตรสามเหลี่ยม In → On → At (ใหญ่ → น้อย) เด้อ:\n• IN = ใหญ่ๆ อย่างเดือน ปี เมือง (in Bangkok, in 2026)\n• ON = วัน หรืออยู่เทิงโต๊ะ (on Monday, on the table)\n• AT = เวลาเป๊ะๆ หรือหม่องเฉพาะ (at 7 AM, at home)\n\nประโยคแนะนำ: \"I wake up at 7 AM on Monday.\""
      }
    },
    {
      re: /(is|am|are|be).*(ต่าง|ใช้|ยังไง)|(do|does|did).*(ต่าง|ใช้|ยังไง)/i,
      enSample: "She is happy today, and she does not feel tired.",
      reply: {
        th: "แยก Is/Am/Are กับ Do/Does ง่ายนิดเดียวครับ:\n• Is / Am / Are = ใช้บอก 'สถานะ / ความรู้สึก / อาชีพ / ที่อยู่' (ไม่ต้องมีคำกริยาอื่น เช่น I am tired. เธอชื่อ/เป็น/อยู่/รู้สึก...)\n• Do / Does / Did = ใช้ช่วย 'คำกริยาที่ลงมือทำ' ในประโยคคำถามและปฏิเสธ (เช่น Do you like...? คุณชอบไหม?, I don't know ฉันไม่รู้, Did you go? เมื่อวานไปไหม?)\n\nประโยคแนะนำ: \"She is happy today.\"\n• คำอ่าน: ชี อิส แฮป-ปี้ ทูเดย์"
      }
    },
    {
      re: /(a|an|the).*(ต่าง|ใช้|ยังไง)|article/i,
      enSample: "I bought an apple and a coffee. The coffee is delicious.",
      reply: {
        th: "วิธีใช้ A / An / The แบบไม่ต้องท่องตำรา:\n• A = '1 อัน/ชิ้น' หน้าคำที่ขึ้นต้นด้วยเสียงพยัญชนะ (a book, a cat)\n• An = '1 อัน/ชิ้น' หน้าคำที่ขึ้นต้นด้วยเสียงสระ ออ/เอ/แอ/อิ (an apple, an hour)\n• The = 'อันนั้นแหละ' (รู้กันอยู่ทั้งคนพูดกับคนฟังแล้ว เช่น close the door ปิดประตูบานนั้นที)\n\nประโยคแนะนำ: \"I bought an apple and a coffee.\"\n• คำอ่าน: ไอ บอท แอน แอพ-เพิล แอนด์ อะ คอฟ-ฟี่"
      }
    },
    {
      re: /(สั่งกาแฟ|สั่งอาหาร|ร้านอาหาร|ร้านกาแฟ|คาเฟ่).*(สุภาพ|พูด|แต่งประโยค|ยังไง)/i,
      enSample: "Could I have an iced latte, not too sweet, please?",
      reply: {
        th: "สูตรสั่งกาแฟ/อาหารแบบสุภาพ ฝรั่งชมว่าพูดดีมากๆ ให้จำโครงนี้ครับ:\n• โครงหลัก: \"Could I have + [สิ่งที่ต้องการ] + , please?\"\n• หวานน้อย: \"less sweet\" หรือ \"not too sweet\"\n• ไม่เผ็ด: \"not spicy, please\"\n\nประโยคแนะนำ: \"Could I have an iced latte, not too sweet, please?\"\n• คำอ่าน: คุด ไอ แฮฟ แอน ไอซ์ด ลา-เต้ นอท ทู สวีท พลีส?\n• แปล: ขอลาเต้เย็นหวานน้อยแก้วนึงได้ไหมครับ?",
        isan: "เวลาไปสั่งกาแฟกับฝรั่ง ใช้ประโยคนี้สุภาพคักเลยเด้อ:\nประโยคแนะนำ: \"Could I have an iced latte, not too sweet, please?\"\n• คำอ่าน: คุด ไอ แฮฟ แอน ไอซ์ด ลา-เต้ นอท ทู สวีท พลีส?\n• แปล: ขอลาเต้เย็นแบบบ่หวานหลายจักแก้วเด้อครับ"
      }
    },
    {
      re: /(แนะนำตัว|ทักทาย|ฝรั่ง).*(พูดยังไง|แต่งประโยค)/i,
      enSample: "Hello! My name is Somchai. Nice to meet you.",
      reply: {
        th: "ชุดแนะนำตัวสั้นๆ จำไปใช้ได้ทันที 3 ประโยค:\n1. ทักทาย + ชื่อ: \"Hello! My name is [ชื่อคุณ].\"\n2. มาจากไหน: \"I am from Thailand.\"\n3. ยินดีที่ได้รู้จัก: \"Nice to meet you!\"\n\nประโยคแนะนำ: \"Hello! My name is Somchai. Nice to meet you.\"\n• คำอ่าน: เฮล-โล่ มาย เนม อิส สมชาย ไนซ์ ทู มีท ยู"
      }
    }
  ];

  var SENTENCE_TRAPS = [
    {
      re: /\bvery\s+(like|love|want|need|enjoy|hate)\b/i,
      note: "ห้ามเอา 'very' วางหน้าคำกริยา like/love ตรงๆ ต้องใช้ 'really' หน้ากริยา หรือเอา 'very much' ไปไว้ท้ายประโยค",
      fix: function (s) {
        return s.replace(/\bvery\s+(like|love|want|need|enjoy|hate)\b/gi, "really $1");
      }
    },
    {
      re: /\bsame\s+same\b/i,
      note: "ฝรั่งไม่พูดซ้ำว่า 'same same' ให้ใช้ 'pretty much the same' หรือ 'the same'",
      fix: function (s) { return s.replace(/\bsame\s+same\b/gi, "the same"); }
    },
    {
      re: /\bsleep(?:ed|t)?\s+(?:very\s+)?late\b/i,
      note: "'sleep late' ฝรั่งแปลว่า 'ตื่นสาย' ถ้าหมายถึง 'นอนดึก (ไม่ยอมนอน)' ต้องใช้ 'stay up late' (อดีต: stayed up late) ครับ",
      fix: function (s) { return s.replace(/\bsl(?:eep|ept|eeped)\s+(very\s+)?late\b/gi, "stayed up $1late"); }
    },
    {
      re: /\bgo\s+back\s+to\s+home\b|\bgo\s+to\s+home\b/i,
      note: "คำว่า 'home' ใช้บอกทิศทางได้ในตัว ไม่ต้องใส่ 'to' ข้างหน้า ใช้ 'go home' ได้เลย",
      fix: function (s) { return s.replace(/\bgo(?:\s+back)?\s+to\s+home\b/gi, "go home"); }
    },
    {
      re: /\bi\s+(?:am|'m)\s+boring\b/i,
      note: "'I am boring' แปลว่า 'ฉันเป็นคนน่าเบื่อ'! ถ้ารู้สึกเบื่อให้ใช้ -ed เป็น 'I am bored'",
      fix: function (s) { return s.replace(/\b(i\s+(?:am|'m))\s+boring\b/gi, "$1 bored"); }
    },
    {
      re: /\b(?:open|close)\s+the\s+(light|lights|tv|air|fan|ac|computer)\b/i,
      note: "เครื่องใช้ไฟฟ้า/ไฟ ใช้ 'turn on' (เปิด) กับ 'turn off' (ปิด) ไม่ใช้ open/close",
      fix: function (s) {
        return s
          .replace(/\bopen\s+the\s+(light|lights|tv|air|fan|ac|computer)\b/gi, "turn on the $1")
          .replace(/\bclose\s+the\s+(light|lights|tv|air|fan|ac|computer)\b/gi, "turn off the $1");
      }
    },
    {
      re: /\bcheck\s+bill\b/i,
      note: "เวลาขอเก็บเงินร้านอาหาร ใช้ 'Check, please.' หรือ 'Could I have the bill, please?' จะเป็นธรรมชาติกว่า 'check bill'",
      fix: function (s) { return s.replace(/\bcheck\s+bill\b/gi, "check, please"); }
    },
    {
      re: /\bi\s+have\s+(\d+)\s+years?(?:\s+old)?\b/i,
      note: "บอกอายุภาษาอังกฤษใช้ 'I am ... years old' ไม่ใช้ 'I have ...' ครับ",
      fix: function (s) { return s.replace(/\bi\s+have\s+(\d+)\s+years?(?:\s+old)?\b/gi, "I am $1 years old"); }
    },
    {
      re: /\bi\s+like\s+eat\b/i,
      note: "กริยาซ้อนหลัง like ให้เติม -ing (eating) หรือคั่นด้วย to (to eat)",
      fix: function (s) { return s.replace(/\bi\s+like\s+eat\b/gi, "I like eating"); }
    },
    {
      re: /\b(?:yesterday|last\s+night|last\s+week)\b.*\b(go|eat|buy|come|see|like)\b|\b(go|eat|buy|come|see|like)\b.*\b(?:yesterday|last\s+night|last\s+week)\b/i,
      note: "เห็นคำว่า 'yesterday / last night' (อดีต) ต้องเปลี่ยนกริยาเป็นรูปอดีต (ช่อง 2) ด้วยนะ เช่น go→went, eat→ate, buy→bought, like→liked",
      fix: function (s) {
        return s
          .replace(/\blike\b/gi, "liked")
          .replace(/\bgo\b/gi, "went")
          .replace(/\beat\b/gi, "ate")
          .replace(/\bbuy\b/gi, "bought")
          .replace(/\bcome\b/gi, "came")
          .replace(/\bsee\b/gi, "saw");
      }
    }
  ];

  function extractCandidateEnglish(raw) {
    var s = String(raw || "").trim();
    var mPrefix = s.match(/(?:ตรวจประโยค|ช่วยตรวจ|ช่วยแก้|แก้ประโยค|ถูกไหม|เช็คประโยค|check|fix)\s*[:：]?\s*(.+)$/i);
    if (mPrefix && mPrefix[1]) {
      s = mPrefix[1].trim();
    }
    var enChunks = s.match(/[A-Za-z][A-Za-z0-9\s',.?!-]{2,}/g);
    if (!enChunks) return "";
    enChunks.sort(function (a, b) { return b.length - a.length; });
    var best = enChunks[0].trim();
    return best.split(/\s+/).length >= 2 ? best : "";
  }

  function analyzeUserSentence(sentence, lang) {
    var corrected = sentence.trim();
    var notes = [];

    if (/\bi\b/.test(corrected)) {
      corrected = corrected.replace(/\bi\b/g, "I");
      notes.push("คำว่า 'I' (ฉัน) ต้องเขียนด้วยตัวพิมพ์ใหญ่เสมอครับ");
    }

    SENTENCE_TRAPS.forEach(function (trap) {
      if (trap.re.test(corrected)) {
        corrected = trap.fix(corrected);
        notes.push(trap.note);
      }
    });

    if (corrected.length > 0) {
      corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
      if (!/[.!?]$/.test(corrected)) corrected += ".";
    }

    if (notes.length > 0) {
      var intro = byLang(lang, {
        th: "เก่งมากครับที่กล้าพิมพ์ลองแต่งประโยค! มาดูจุดปรับให้เป็นธรรมชาติกัน:",
        isan: "เก่งคักที่กล้าลองแต่งประโยคเด้อ! มาเบิ่งจุดปรับให้เว้าคือฝรั่งกัน:",
        north: "เก่งแต๊ๆ ตี้กล้าลองแต่งประโยคเน้อ! มาผ่อจุดปรับหื้อเนียนกั๋น:",
        south: "เก่งจังหูที่กล้าลองแต่งประโยค! มาแลจุดปรับให้หรอยแบบฝรั่งกัน:"
      });
      var bullets = notes.map(function (n) { return "• " + n; }).join("\n");
      return (
        intro +
        "\n\nประโยคเดิม: \"" + sentence + "\"" +
        "\nประโยคแนะนำ: \"" + corrected + "\"\n\n" +
        bullets +
        "\n\n(กดปุ่มฟังเสียงด้านล่างเพื่อเช็กสำเนียงได้เลยครับ)"
      );
    }

    return byLang(lang, {
      th: "โครงสร้างประโยคของคุณอ่านเข้าใจได้และดูดีเลยครับ!\n\nประโยคแนะนำ: \"" + corrected + "\"\n• อย่าลืมขึ้นต้นด้วยตัวใหญ่ และปิดท้ายด้วยจุด (.) หรือ (?)\n• กดปุ่มฟังเสียงด้านล่างเพื่อเทียบสำเนียงได้เลยครับ",
      isan: "ประโยคที่พิมพ์มาอ่านเข้าใจง่ายดีแล้วเด้อ!\n\nประโยคแนะนำ: \"" + corrected + "\"\n• กดฟังเสียงข้างล่างลองเว้าตามเบิ่งเด้อ!",
      north: "ประโยคตี้ปิมมาอ่านเข้าใจง่ายดีแล้วเน้อ!\n\nประโยคแนะนำ: \"" + corrected + "\"\n• กดฟังเสียงตังลุ่มแล้วอู้ตามผ่อเน้อ!",
      south: "ประโยคที่พิมพ์มาอ่านรู้เรื่องดีเลยนะ!\n\nประโยคแนะนำ: \"" + corrected + "\"\n• กดฟังเสียงด้านล่างแล้วแหลงตามแล!"
    });
  }

  function localSmartReply(query, lang, profile) {
    var trimmed = String(query || "").trim();
    var isZhMode = Boolean(profile && profile.targetLang === "zh");
    if (!trimmed) {
      return { reply: window.LINGO_DATA.assistant.replyToUser("", lang), mode: "local", englishHighlight: "" };
    }

    if (!isZhMode && /(ไม่มีพื้นฐาน|ไม่เก่ง|ไม่เป็น|เริ่มจาก\s*0|เริ่มยังไง|อยากแต่งประโยค|เรียงประโยค)/.test(trimmed)) {
      var starterActs = [
        { code: "grammar:grammar-WO1", label: "ฝึกเรียงประโยคหลัก S + V + O" },
        { code: "grammar:grammar-S0", label: "ด่าน 0 ปูพื้นสระ & อ่านคำง่ายๆ" }
      ];
      return {
        reply: byLang(lang, {
          th: "เริ่มจากโครงสร้างสั้นที่สุดก่อนเลยครับ: [คนทำ] + [ทำอะไร] + [กับใคร/อะไร] (S + V + O)\n• เช่น I eat rice. (ฉัน กิน ข้าว)\n• ถ้ารู้ศัพท์ง่ายๆ แล้วลองจับมาวางต่อกัน 3 คำได้เลย ไม่ต้องกลัวผิด ลองกดเข้าด่านฝึกทีละขั้นด้านล่างดูครับ",
          isan: "เริ่มจากสูตร 3 คำง่ายๆ เลยเด้อ: [คนเฮ็ด] + [เฮ็ดหยัง] + [กับหยัง]\n• เช่น I eat rice. (ข่อย กิน ข้าว)\n• บ่ต้องย่านผิด กดลองเล่นด่านเรียงประโยคข้างล่างเบิ่งทีละขั้นได้เลย!"
        }),
        mode: "local",
        englishHighlight: "I eat rice every day.",
        recommendedActions: starterActs
      };
    }

    if (isZhMode && /(ไม่มีพื้นฐาน|ไม่เก่ง|เริ่มจาก\s*0|เริ่มยังไง|พินอิน|แต่งประโยค)/.test(trimmed)) {
      return {
        reply: byLang(lang, {
          th: "สำหรับคนเริ่มศูนย์ ภาษาจีนเริ่มแค่ 2 อย่างครับ: รู้จังหวะ 4 เสียงพินอิน + โครง [ใคร + ทำอะไร]\n• กดลองเล่นด่านปูพื้นพินอิน 4 เสียง หรือด่านแต่งประโยคแรกด้านล่างได้เลยครับ",
          isan: "เริ่มจากศูนย์บ่ยากเลยเด้อ จับแค่พินอิน 4 เสียงกับ [ไผ + เฮ็ดหยัง]\n• กดลองด่านข้างล่างได้เลย!"
        }),
        mode: "local",
        englishHighlight: "你好，我学习中文。",
        recommendedActions: [
          { code: "grammar:zh-grammar-S0", label: "ด่าน 0 ปูพื้นพินอิน & 4 เสียง" },
          { code: "grammar:zh-grammar-S1", label: "ด่าน 1 แต่งประโยคจีนพื้นฐาน" }
        ]
      };
    }

    if (isZhMode || /[\u4e00-\u9fff]/.test(trimmed)) {
      for (var zi = 0; zi < GRAMMAR_QA_RULES_ZH.length; zi++) {
        if (GRAMMAR_QA_RULES_ZH[zi].re.test(trimmed)) {
          var zReply = GRAMMAR_QA_RULES_ZH[zi].reply[lang] || GRAMMAR_QA_RULES_ZH[zi].reply.th;
          return {
            reply: zReply,
            mode: "local",
            englishHighlight: GRAMMAR_QA_RULES_ZH[zi].enSample || extractEnglishSentenceForSpeech(zReply)
          };
        }
      }
      var hasZhChars = /[\u4e00-\u9fff]{2,}/.test(trimmed);
      var isZhCheck = /ตรวจ|แก้|ถูกไหม|เช็ค|fix/i.test(trimmed);
      if (hasZhChars && (isZhCheck || trimmed.length >= 4)) {
        var matchedDict = window.LINGO_DATA && window.LINGO_DATA.assistant ? window.LINGO_DATA.assistant.replyToUser(trimmed, lang) : "";
        var foundExactWord = matchedDict && matchedDict.indexOf("คำว่า \"") === 0 && !isZhCheck && trimmed.length <= 4;
        if (foundExactWord) {
          return { reply: matchedDict, mode: "local", englishHighlight: trimmed };
        }
        var zAna = analyzeUserSentenceZh(trimmed, lang);
        return { reply: zAna, mode: "local", englishHighlight: extractEnglishSentenceForSpeech(zAna) || trimmed.replace(/[^\u4e00-\u9fff，。？！]/g, "") };
      }
    }

    // 1. Check English Grammar / Usage Q&A rules
    for (var i = 0; i < GRAMMAR_QA_RULES.length; i++) {
      if (GRAMMAR_QA_RULES[i].re.test(trimmed)) {
        var rText = GRAMMAR_QA_RULES[i].reply[lang] || GRAMMAR_QA_RULES[i].reply.th;
        return {
          reply: rText,
          mode: "local",
          englishHighlight: GRAMMAR_QA_RULES[i].enSample || extractEnglishSentenceForSpeech(rText)
        };
      }
    }

    // 2. Check if user typed an English sentence to proofread / check
    var isCheckIntent = /ตรวจ|ช่วยแก้|แก้ประโยค|ถูกไหม|เช็คประโยค|check|fix/i.test(trimmed);
    var candidateEn = extractCandidateEnglish(trimmed);
    if (!isZhMode && candidateEn && (isCheckIntent || candidateEn.split(/\s+/).length >= 3)) {
      var analysis = analyzeUserSentence(candidateEn, lang);
      return {
        reply: analysis,
        mode: "local",
        englishHighlight: extractEnglishSentenceForSpeech(analysis)
      };
    }

    // 3. Dictionary & canned quick prompt lookup via assistant.js
    var dictReply = window.LINGO_DATA && window.LINGO_DATA.assistant
      ? window.LINGO_DATA.assistant.replyToUser(trimmed, lang)
      : "";

    var isMissingFallback = dictReply.indexOf("ยังไม่มีในคลัง") !== -1 || dictReply.indexOf("ยังบ่มีข้อมูล") !== -1 || dictReply.indexOf("ยังไม่มีข้อมูล") !== -1;
    if (!isMissingFallback) {
      return { reply: dictReply, mode: "local", englishHighlight: extractEnglishSentenceForSpeech(dictReply) };
    }

    if (isZhMode) {
      var hintZh = byLang(lang, {
        th: "คำถามนี้ยังอยู่นอกคลังจีนพื้นฐานครับ — ลองถามเช่น \"不 กับ 没 ต่างกันยังไง?\", \"พินอิน 4 เสียง\", \"ขอประโยคสั่งชานมหวานน้อย\", หรือพิมพ์คำไทย/พินอิน เช่น 'nihao', 'ขอบคุณ', 'ห้องน้ำ' ได้เลยครับ",
        isan: "คำถามนี้บักแหล่ออฟไลน์ยังไม่ฮู้จ้า — ลองถาม \"不 กับ 没 ต่างกันจั่งใด๋\", \"พินอิน 4 เสียง\", หรือพิมพ์ 'nihao', 'ขอบคุณ' เบิ่งเด้อ!"
      });
      return { reply: hintZh, mode: "local", englishHighlight: "你好，很高兴认识你。" };
    }

    var hintApi = byLang(lang, {
      th: "ตอนนี้บักแหล่ตอบจากคลังความรู้พื้นฐานครับ — ลองพิมพ์คำถามยอดฮิต เช่น \"make กับ do ต่างกันยังไง?\", \"ขอประโยคสั่งกาแฟแบบสุภาพ\", หรือ \"ตรวจประโยค: I very like Thai food\" ได้เลยครับ",
      isan: "ตอนนี้บักแหล่ตอบจากคลังพื้นฐานเด้อ — ลองถาม \"make กับ do ต่างกันยังไง?\" หรือ \"ตรวจประโยค: I very like Thai food\" เบิ่งได้เลย!"
    });
    return { reply: hintApi, mode: "local", englishHighlight: "I really like Thai food." };
  }

  function isPureCasualChatter(query) {
    var q = String(query || "").trim();
    if (!q || q.length > 65) return false;
    var hasLearningIntent = /(ฝึก|เรียน|เริ่ม|พื้นฐาน|แต่งประโยค|แกรมมาร์|ไวยากรณ์|สอบ|toeic|hsk|ท่องเที่ยว|สัมภาษณ์|พูดไม่ออก|ฟังไม่|จำศัพท์|แก้ไง|ทำไง|แนะนำ.*บท|ช่วย.*แปล|ตรวจ|ต่างกัน|[A-Za-z]{3,}|[\u4e00-\u9fff]{2,})/i.test(q);
    if (hasLearningIntent) return false;
    return /^(?:สวัสดี|หวัดดี|ดีจ้า|ดีครับ|ดีค่ะ|ทัก|ชื่อ|ขอบคุณ|ขอบใจ|โอเค|ok|บาย|ลาก่อน|เหนื่อย|ท้อ|เบื่อ|ง่วง|หิว|เหงา)/i.test(q);
  }

  function callGeminiApi(query, lang, profile, historyList, customSystem) {
    var cfg = getConfig();
    var systemText = customSystem || buildSystemInstruction(lang, profile);

    var recentTurns = (Array.isArray(historyList) ? historyList : [])
      .slice(-8)
      .filter(function (m) { return m && m.text; })
      .map(function (m) {
        return {
          role: m.sender === "user" ? "user" : "model",
          parts: [{ text: String(m.text).slice(0, 1200) }]
        };
      });

    // Ensure last turn is the user's current query
    if (!recentTurns.length || recentTurns[recentTurns.length - 1].role !== "user" || recentTurns[recentTurns.length - 1].parts[0].text !== query) {
      recentTurns.push({ role: "user", parts: [{ text: query }] });
    }
    // Gemini API requires first turn in contents to have role 'user'
    while (recentTurns.length > 0 && recentTurns[0].role !== "user") {
      recentTurns.shift();
    }

    var bodyPayload = {
      systemInstruction: { parts: [{ text: systemText }] },
      contents: recentTurns,
      generationConfig: {
        temperature: 0.45,
        maxOutputTokens: 500
      }
    };

    function saveDiscoveredModel(modelId) {
      if (!modelId || !/^gemini-[a-z0-9.-]+$/i.test(modelId)) return;
      try {
        localStorage.setItem(MODEL_STORAGE, modelId);
      } catch (e) {}
    }

    function extractSuggestedModel(errText) {
      var m = String(errText || "").match(/(?:use|try|replace(?:\s+with)?)\s+models\/(gemini-[a-z0-9.-]+)/i);
      return m && m[1] ? m[1] : "";
    }

    function discoverLiveModels() {
      if (cfg.proxyUrl) {
        var cleanProxy = cfg.proxyUrl.replace(/\/+$/, "");
        return fetch(cleanProxy + "/models", { method: "GET" })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (j) {
            if (!j || !Array.isArray(j.models)) return [];
            return j.models.filter(function (m) { return /^gemini-[a-z0-9.-]+$/i.test(m); });
          })
          .catch(function () { return []; });
      }
      if (!cfg.apiKey) return Promise.resolve([]);
      return fetch(
        "https://generativelanguage.googleapis.com/v1beta/models?pageSize=60&key=" + encodeURIComponent(cfg.apiKey)
      )
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          var list = j && Array.isArray(j.models) ? j.models : [];
          return list
            .filter(function (m) {
              var id = String((m && m.name) || "").replace(/^models\//, "");
              var methods = Array.isArray(m && m.supportedGenerationMethods) ? m.supportedGenerationMethods : [];
              return (
                /^gemini-[a-z0-9.-]+$/i.test(id) &&
                !/(embedding|tts|image|omni|transcribe|genie|decision|lyria|robotics)/i.test(id) &&
                methods.indexOf("generateContent") !== -1
              );
            })
            .map(function (m) { return String(m.name).replace(/^models\//, ""); })
            .sort(function (a, b) {
              function rank(s) {
                var low = s.toLowerCase();
                var sc = low.indexOf("flash-lite") !== -1 ? 300 : (low.indexOf("flash") !== -1 ? 220 : (low.indexOf("hydrogen") !== -1 ? 210 : 120));
                var vm = low.match(/^gemini-(\d+)(?:\.(\d+))?/);
                if (vm) sc += parseInt(vm[1], 10) * 30 + (vm[2] ? parseInt(vm[2], 10) * 2 : 0);
                return sc;
              }
              return rank(b) - rank(a);
            });
        })
        .catch(function () { return []; });
    }

    function getAuthToken(forceRefresh) {
      var cloud = window.LINGO_CLOUD;
      if (!cloud || typeof cloud.getIdToken !== "function") return Promise.resolve("");
      return cloud.getIdToken(Boolean(forceRefresh)).catch(function () { return ""; });
    }

    function requestWithModel(targetModel, forceTokenRefresh) {
      var endpoint = cfg.proxyUrl
        ? cfg.proxyUrl
        : "https://generativelanguage.googleapis.com/v1beta/models/" +
          encodeURIComponent(targetModel) +
          ":generateContent?key=" +
          encodeURIComponent(cfg.apiKey);

      var tokenPromise = cfg.proxyUrl ? getAuthToken(forceTokenRefresh) : Promise.resolve("");

      return tokenPromise.then(function (idToken) {
        var controller = typeof AbortController === "function" ? new AbortController() : null;
        var timeoutId = controller ? setTimeout(function () { controller.abort(); }, 6000) : null;

        var reqHeaders = { "Content-Type": "application/json" };
        if (cfg.proxyUrl && idToken) {
          reqHeaders.Authorization = "Bearer " + idToken;
        }

        var fetchOpts = {
          method: "POST",
          headers: reqHeaders,
          body: JSON.stringify(cfg.proxyUrl ? Object.assign({ model: targetModel }, bodyPayload) : bodyPayload)
        };
        if (controller) fetchOpts.signal = controller.signal;

        function clearTimer() {
          if (timeoutId) { clearTimeout(timeoutId); timeoutId = null; }
        }

        return fetch(endpoint, fetchOpts).then(function (res) {
          clearTimer();
          if (!res.ok) {
            return res.text().then(function (errBody) {
              // Refresh Firebase token once on 401 when using proxy
              if (res.status === 401 && cfg.proxyUrl && !forceTokenRefresh) {
                return requestWithModel(targetModel, true);
              }
              var err = new Error("HTTP " + res.status + ": " + errBody.slice(0, 260));
              err.status = res.status;
              if (errBody.indexOf("DAILY_QUOTA_EXCEEDED") !== -1) {
                err.code = "DAILY_QUOTA_EXCEEDED";
              } else if (res.status === 401) {
                err.code = "AUTH_REQUIRED";
              }
              err.suggestedModel = extractSuggestedModel(errBody);
              throw err;
            });
          }
          var headerModel = res.headers && typeof res.headers.get === "function" ? res.headers.get("X-Baklae-Model") : "";
          return res.json().then(function (json) {
            var usedModel = (headerModel && /^gemini-[a-z0-9.-]+$/i.test(headerModel)) ? headerModel : targetModel;
            if (hadNotFound && usedModel && usedModel !== cfg.model) {
              saveDiscoveredModel(usedModel);
            }
            return json;
          });
        }).catch(function (err) {
          clearTimer();
          if (err && err.name === "AbortError") {
            var tErr = new Error("Request timeout (6s)");
            tErr.status = 504;
            throw tErr;
          }
          throw err;
        });
      });
    }

    var primaryModel = normalizeModelName(cfg.model || DEFAULT_MODEL);
    var fastAlt = primaryModel === "gemini-3.5-flash-lite" ? "gemini-3.5-flash" : "gemini-3.5-flash-lite";
    var attemptQueue = [
      { model: primaryModel, delayMs: 0 },
      { model: fastAlt, delayMs: 180 }
    ];

    var triedModels = {};
    var discoveryAttempted = false;
    var hadNotFound = false;

    function runAttempt(idx) {
      var step = attemptQueue[idx];
      triedModels[step.model] = true;
      var waitP = step.delayMs > 0
        ? new Promise(function (resolve) { setTimeout(resolve, step.delayMs); })
        : Promise.resolve();
      return waitP.then(function () {
        return requestWithModel(step.model);
      }).catch(function (err) {
        if (err && (err.code === "DAILY_QUOTA_EXCEEDED" || err.code === "AUTH_REQUIRED")) {
          throw err;
        }
        var st = err && err.status;
        if (st === 404) hadNotFound = true;
        var canRetry = !st || st === 400 || st === 404 || st === 429 || st >= 500;
        if (!canRetry) throw err;

        // If Google explicitly named a replacement model in a 404/error hint, inject it next!
        var hinted = err && err.suggestedModel;
        if (hinted && !triedModels[hinted]) {
          triedModels[hinted] = true;
          attemptQueue.splice(idx + 1, 0, { model: hinted, delayMs: 80 });
          return runAttempt(idx + 1);
        }

        if (idx + 1 < attemptQueue.length) {
          return runAttempt(idx + 1);
        }

        // Only call ListModels discovery when Google reports 404 (renamed/retired model)
        if (hadNotFound && !discoveryAttempted) {
          discoveryAttempted = true;
          return discoverLiveModels().then(function (liveList) {
            var injected = 0;
            (liveList || []).forEach(function (m) {
              if (!triedModels[m] && injected < 2) {
                injected += 1;
                attemptQueue.push({ model: m, delayMs: 100 });
              }
            });
            if (idx + 1 < attemptQueue.length) {
              return runAttempt(idx + 1);
            }
            throw err;
          });
        }
        throw err;
      });
    }

    return runAttempt(0).then(function (json) {
      var cand = json && json.candidates && json.candidates[0];
      var parts = cand && cand.content && cand.content.parts;
      var answerText = parts && parts.map(function (p) { return p.text || ""; }).join("").trim();
      if (!answerText && json && json.reply) answerText = String(json.reply).trim();
      if (!answerText) throw new Error("Empty response from Gemini API");
      var parsed = parseActionTags(answerText, Boolean(profile && profile.targetLang === "zh"));
      var suppressBtns = !customSystem && isPureCasualChatter(query);
      return {
        reply: parsed.text,
        mode: "gemini",
        englishHighlight: extractEnglishSentenceForSpeech(parsed.text),
        recommendedActions: suppressBtns ? [] : parsed.actions
      };
    });
  }

  function askTutor(opts) {
    var query = String((opts && opts.query) || "").trim();
    var lang = (opts && opts.lang) || "th";
    var profile = (opts && opts.profile) || {};
    var history = (opts && opts.history) || [];

    if (!isLiveAiReady()) {
      return Promise.resolve(localSmartReply(query, lang, profile));
    }

    return callGeminiApi(query, lang, profile, history).catch(function (err) {
      if (err && err.code === "DAILY_QUOTA_EXCEEDED") {
        return {
          reply: "วันนี้ใช้โควตาคุยกับครู AI ครบตามกำหนดแล้วครับ พรุ่งนี้กลับมาคุยต่อได้ใหม่นะ (ระหว่างนี้ใช้โหมดบทเรียน คำศัพท์ และฝึกฟังได้ไม่จำกัดเลยครับ)",
          mode: "quota",
          englishHighlight: "",
          recommendedActions: []
        };
      }
      if (err && err.code === "AUTH_REQUIRED") {
        return {
          reply: "เซสชัน Google หมดอายุ กรุณาล็อกอินใหม่อีกครั้งเพื่อคุยกับครู AI ครับ",
          mode: "auth-error",
          englishHighlight: "",
          recommendedActions: []
        };
      }
      if (typeof console !== "undefined" && console.warn) {
        console.warn("[Baklae AI Tutor] Fallback to offline coach:", err && err.message ? err.message : err);
      }
      var fallback = localSmartReply(query, lang, profile);
      var busyNote = byLang(lang, {
        th: "ตอนนี้ระบบ AI มีคนใช้งานพร้อมกันเยอะชั่วคราว บักแหล่ขอใช้โหมดโค้ชช่วยตอบให้ก่อนนะครับ",
        isan: "ตอนนี้ระบบ AI มีคนใช้หลายชั่วคราว บักแหล่ขอใช้โหมดโค้ชซ่อยตอบให้ก่อนเด้อครับ",
        north: "ตอนนี้ระบบ AI มีคนใจ้งานนักชั่วคราว บักแหล่ขอใจ้โหมดโค้ชจ้วยตอบหื้อก่อนเน้อครับ",
        south: "ตอนนี้ระบบ AI มีคนใช้เยอะชั่วคราว บักแหล่ขอใช้โหมดโค้ชช่วยตอบให้ก่อนนะ"
      });
      fallback.reply = "(" + busyNote + ")\n\n" + fallback.reply;
      fallback.mode = "local-fallback";
      return fallback;
    });
  }

  function testConnection() {
    if (!isLiveAiReady()) {
      return Promise.reject(new Error("กรุณาใส่ Gemini API Key หรือ Proxy URL ก่อนทดสอบ"));
    }
    return callGeminiApi("Say 'Ready!' in 1 short sentence in Thai.", "th", { charName: "บักแหล่" }, []);
  }

  var ROLEPLAY_SCENARIOS = [
    {
      id: "cafe",
      title: "สั่งกาแฟ",
      npcRole: "Barista",
      setting: "Sunny Cafe in Bangkok",
      turns: [
        {
          npcEn: "Hi! Welcome to Sunny Cafe. What can I get for you today?",
          npcTh: "สวัสดีครับ ยินดีต้อนรับสู่ Sunny Cafe วันนี้รับอะไรดีครับ?",
          hints: ["Could I have an iced latte, please?", "Do you have any non-coffee drinks?"]
        },
        {
          npcEn: "Sure! Would you like it hot or iced, and how sweet?",
          npcTh: "ได้เลยครับ รับร้อนหรือเย็นดี และอยากได้หวานระดับไหนครับ?",
          hints: ["Iced, not too sweet, please.", "Less sweet, please."]
        },
        {
          npcEn: "Got it! Would you like a pastry or cake to go with that?",
          npcTh: "รับทราบครับ รับขนมหรือเค้กทานคู่ด้วยไหมครับ?",
          hints: ["Yes, a croissant please.", "No, just the drink. Thanks!"]
        },
        {
          npcEn: "Anything else? You can pay by cash or QR code whenever you're ready.",
          npcTh: "รับอะไรเพิ่มไหมครับ? จ่ายเงินสดหรือสแกน QR ได้เลยนะครับ",
          hints: ["By QR code, please.", "How much is it in total?"]
        }
      ],
      closingEn: "Here you go! Enjoy your drink and have a great day!"
    },
    {
      id: "hotel",
      title: "เช็กอินโรงแรม",
      npcRole: "Receptionist",
      setting: "Hotel front desk",
      turns: [
        {
          npcEn: "Good afternoon! Welcome to Siam Hotel. Do you have a reservation?",
          npcTh: "สวัสดีครับ ยินดีต้อนรับสู่โรงแรมสยาม จองห้องไว้หรือยังครับ?",
          hints: ["Yes, I booked a room under Somchai.", "I have a reservation for 2 nights."]
        },
        {
          npcEn: "Found your booking! Could I see your passport or ID card, please?",
          npcTh: "เจอการจองแล้วครับ ขอดูพาสปอร์ตหรือบัตรประชาชนหน่อยได้ไหมครับ?",
          hints: ["Sure, here you go.", "Is breakfast included?"]
        },
        {
          npcEn: "Thank you! Breakfast is from 6:30 to 10 AM. Do you need anything for your room?",
          npcTh: "ขอบคุณครับ อาหารเช้า 6:30–10:00 น. อยากได้อะไรเพิ่มในห้องไหมครับ?",
          hints: ["Could I have the Wi-Fi password?", "What time is check-out?"]
        }
      ],
      closingEn: "Here is your key card for Room 405. Enjoy your stay!"
    },
    {
      id: "airport",
      title: "ถามทางสนามบิน",
      npcRole: "Airport Staff",
      setting: "International airport terminal",
      turns: [
        {
          npcEn: "Hi there! You look a bit lost. Where are you trying to go?",
          npcTh: "สวัสดีครับ ดูเหมือนกำลังหาทางอยู่ จะไปตรงไหนดีครับ?",
          hints: ["Excuse me, where is Gate 12?", "How do I get to baggage claim?"]
        },
        {
          npcEn: "Walk straight for 5 minutes and turn left after the coffee shop. Is your flight soon?",
          npcTh: "เดินตรงไป 5 นาทีแล้วเลี้ยวซ้ายหลังร้านกาแฟครับ ไฟลต์ใกล้หรือยังครับ?",
          hints: ["Yes, it boards in 40 minutes.", "Is there a restroom nearby?"]
        },
        {
          npcEn: "Don't worry, you have plenty of time! Need help with anything else?",
          npcTh: "ไม่ต้องห่วงครับ มีเวลาเหลือเฟือเลย อยากให้ช่วยอะไรเพิ่มไหมครับ?",
          hints: ["Where can I exchange money?", "That's super clear, thank you!"]
        }
      ],
      closingEn: "Have a safe and pleasant flight!"
    },
    {
      id: "interview",
      title: "สัมภาษณ์งาน",
      npcRole: "HR Manager",
      setting: "Casual job interview",
      turns: [
        {
          npcEn: "Nice to meet you! Could you tell me a little bit about yourself?",
          npcTh: "ยินดีที่ได้รู้จักครับ ช่วยแนะนำตัวเองคร่าวๆ หน่อยได้ไหมครับ?",
          hints: ["I'm Nida. I have 3 years of experience in sales.", "I'm a fast learner and love teamwork."]
        },
        {
          npcEn: "That sounds great! What made you interested in joining our team?",
          npcTh: "ฟังดูดีเลยครับ ทำไมถึงสนใจมาร่วมงานกับทีมของเราครับ?",
          hints: ["I admire your company and want to grow my skills.", "I really enjoy solving problems with a team."]
        },
        {
          npcEn: "Good answer! What would you say is your biggest strength?",
          npcTh: "ตอบได้ดีมากครับ คิดว่าจุดแข็งที่สุดของคุณคืออะไรครับ?",
          hints: ["I stay calm under pressure.", "I communicate well with customers."]
        }
      ],
      closingEn: "Thank you for chatting with us today! We'll be in touch soon."
    },
    {
      id: "restaurant",
      title: "สั่งอาหาร",
      npcRole: "Waiter",
      setting: "Cozy local restaurant",
      turns: [
        {
          npcEn: "Welcome! Table for how many today?",
          npcTh: "ยินดีต้อนรับครับ มากันกี่ท่านครับวันนี้?",
          hints: ["Table for two, please.", "Just one, near the window please."]
        },
        {
          npcEn: "Right this way! Here's the menu. Would you like something to drink first?",
          npcTh: "เชิญทางนี้เลยครับ นี่เมนูครับ รับเครื่องดื่มอะไรก่อนไหมครับ?",
          hints: ["Just water with ice, please.", "What do you recommend?"]
        },
        {
          npcEn: "Our grilled chicken and pasta are super popular! Are you ready to order?",
          npcTh: "ไก่ย่างกับพาสต้าของร้านฮิตมากครับ พร้อมสั่งหรือยังครับ?",
          hints: ["I'll try the pasta, not spicy please.", "Could I have a few more minutes?"]
        }
      ],
      closingEn: "Thanks for coming! Hope you enjoyed the meal."
    },
    {
      id: "shopping",
      title: "ช้อปปิ้ง",
      npcRole: "Shop Staff",
      setting: "Clothing store / weekend market",
      turns: [
        {
          npcEn: "Hi! Feel free to look around. Are you looking for anything special?",
          npcTh: "สวัสดีครับ เดินดูได้เลยนะครับ กำลังมองหาอะไรเป็นพิเศษไหมครับ?",
          hints: ["I'm looking for a casual jacket.", "Just browsing, thank you!"]
        },
        {
          npcEn: "Nice choice! What size do you usually wear?",
          npcTh: "เลือกสวยเลยครับ ปกติใส่ไซส์อะไรครับ?",
          hints: ["Medium, please. Can I try it on?", "Do you have this in black?"]
        },
        {
          npcEn: "The fitting room is right over there! Let me know if you need another size.",
          npcTh: "ห้องลองอยู่ทางโน้นเลยครับ ถ้าอยากเปลี่ยนไซส์บอกได้นะครับ",
          hints: ["How much is this one?", "Do you have any discount?"]
        }
      ],
      closingEn: "Thanks for shopping with us! Have a lovely day."
    },
    {
      id: "doctor",
      title: "ร้านยา / หาหมอ",
      npcRole: "Pharmacist",
      setting: "Local pharmacy",
      turns: [
        {
          npcEn: "Hello! How can I help you today? Are you feeling unwell?",
          npcTh: "สวัสดีครับ มีอะไรให้ช่วยไหมครับ วันนี้ไม่สบายหรือเปล่าครับ?",
          hints: ["I have a headache and a sore throat.", "I caught a cold yesterday."]
        },
        {
          npcEn: "I'm sorry to hear that. How long have you had these symptoms?",
          npcTh: "ขอให้หายไวๆ นะครับ เป็นอาการนี้มานานแค่ไหนแล้วครับ?",
          hints: ["Since yesterday morning.", "About two days now."]
        },
        {
          npcEn: "Got it. Do you have any medicine allergies?",
          npcTh: "รับทราบครับ มีประวัติแพ้ยาอะไรไหมครับ?",
          hints: ["No allergies that I know of.", "Yes, I'm allergic to penicillin."]
        }
      ],
      closingEn: "Take these after meals and get plenty of rest. Feel better soon!"
    },
    {
      id: "friends",
      title: "คุยเล่นเพื่อนใหม่",
      npcRole: "New Friend (Alex)",
      setting: "Weekend meetup / park",
      turns: [
        {
          npcEn: "Hey! I'm Alex. Nice to finally meet you! How's your week going?",
          npcTh: "เฮ้! ฉันอเล็กซ์ ยินดีที่ได้เจอกันนะ สัปดาห์นี้เป็นไงบ้าง?",
          hints: ["Pretty good! A bit busy with work.", "Nice to meet you too! I'm doing great."]
        },
        {
          npcEn: "Same here! What do you usually like to do on weekends?",
          npcTh: "เหมือนกันเลย! ปกติเสาร์อาทิตย์ชอบทำอะไรเหรอ?",
          hints: ["I love watching movies and eating good food.", "I usually hang out with friends or relax at home."]
        },
        {
          npcEn: "Oh nice! Have you watched anything good lately?",
          npcTh: "ดีเลย! ช่วงนี้ได้ดูหนังหรือซีรีส์เรื่องไหนสนุกๆ บ้างไหม?",
          hints: ["Yes, I just started a comedy series.", "Not really, any recommendations?"]
        }
      ],
      closingEn: "It was so fun chatting with you! Let's hang out again sometime."
    },
    {
      id: "taxi",
      title: "เรียกรถ / บอกทาง",
      npcRole: "Driver",
      setting: "City taxi ride",
      turns: [
        {
          npcEn: "Hi there! Where are we heading today?",
          npcTh: "สวัสดีครับ วันนี้ไปที่ไหนดีครับ?",
          hints: ["To Siam Paragon, please.", "Could you take me to the train station?"]
        },
        {
          npcEn: "Sure! Traffic is a little heavy right now. Should I take the tollway?",
          npcTh: "ได้ครับ ช่วงนี้รถติดนิดหน่อย ขึ้นทางด่วนไหมครับ?",
          hints: ["Yes, please. I'm in a bit of a hurry.", "No thanks, I have time."]
        },
        {
          npcEn: "Alright, we're getting close. Should I drop you off at the main entrance?",
          npcTh: "ใกล้ถึงแล้วครับ ให้จอดส่งที่ประตูทางเข้าหลักเลยไหมครับ?",
          hints: ["Right in front is great, thank you!", "You can drop me off at the corner."]
        }
      ],
      closingEn: "We're here! Have a great rest of your day."
    },
    {
      id: "work",
      title: "คุยงาน / ประชุม",
      npcRole: "Coworker (Jamie)",
      setting: "Office team chat",
      turns: [
        {
          npcEn: "Hey! Do you have a quick minute to talk about the project?",
          npcTh: "เฮ้! มีเวลาว่างสักแป๊บคุยเรื่องโปรเจกต์ไหม?",
          hints: ["Sure, what's up?", "I'm free for 10 minutes."]
        },
        {
          npcEn: "Great! How is your part going? Do you think we can finish by Friday?",
          npcTh: "เยี่ยมเลย! ส่วนของคุณคืบหน้ายังไงบ้าง คิดว่าจะทันวันศุกร์ไหม?",
          hints: ["Almost done, just waiting for feedback.", "It might be tight. Could we meet tomorrow?"]
        },
        {
          npcEn: "Makes sense. Let's sync tomorrow morning so we stay on track.",
          npcTh: "เข้าใจเลย งั้นพรุ่งนี้เช้าเรามาอัปเดตกันอีกทีนะจะได้ทันแผน",
          hints: ["Sounds good! How about 10 AM?", "Perfect, I'll send you a calendar invite."]
        }
      ],
      closingEn: "Awesome, thanks for the update! Talk to you tomorrow."
    }
  ];

  var ROLEPLAY_SCENARIOS_ZH = [
    {
      id: "cafe",
      title: "สั่งชานม",
      npcRole: "店员 (พนักงาน)",
      setting: "Bubble tea shop in Shanghai",
      turns: [
        {
          npcEn: "你好！欢迎光临，请问今天想喝点什么？",
          npcPinyin: "Nǐ hǎo! Huānyíng guānglín, qǐngwèn jīntiān xiǎng hē diǎn shénme?",
          npcTh: "สวัสดีครับ ยินดีต้อนรับ วันนี้รับเครื่องดื่มอะไรดีครับ?",
          hints: ["我要一杯珍珠奶茶。 (Wǒ yào yì bēi zhēnzhū nǎichá.)", "我要一杯冰美式咖啡。 (Wǒ yào yì bēi bīng měishì.)"]
        },
        {
          npcEn: "好的！请问甜度和冰块要怎么选？",
          npcPinyin: "Hǎo de! Qǐngwèn tiándù hé bīngkuài yào zěnme xuǎn?",
          npcTh: "ได้เลยครับ รับหวานระดับไหนและน้ำแข็งยังไงดีครับ?",
          hints: ["少糖、去冰，谢谢！ (Shǎotáng, qùbīng, xièxie!)", "半糖、少冰。 (Bàntáng, shǎobīng.)"]
        },
        {
          npcEn: "一共十八块钱，请问用支付宝还是微信支付？",
          npcPinyin: "Yígòng shíbā kuài qián, qǐngwèn yòng Zhīfùbǎo háishi Wēixìn zhīfù?",
          npcTh: "ทั้งหมด 18 หยวนครับ จ่ายด้วย Alipay หรือ WeChat Pay ดีครับ?",
          hints: ["我用支付宝扫码，谢谢！ (Wǒ yòng Zhīfùbǎo sǎomǎ, xièxie!)", "用微信支付，给你扫码！ (Yòng Wēixìn zhīfù!)"]
        }
      ],
      closingEn: "支付成功！这是您的奶茶，祝您今天开心！"
    },
    {
      id: "hotel",
      title: "เช็กอินโรงแรม",
      npcRole: "前台 (ฟรอนต์โรงแรม)",
      setting: "Hotel front desk in Beijing",
      turns: [
        {
          npcEn: "您好！欢迎入住北京酒店，请问有预订吗？",
          npcPinyin: "Nínhǎo! Huānyíng rùzhù Běijīng jiǔdiàn, qǐngwèn yǒu yùdìng ma?",
          npcTh: "สวัสดีครับ ยินดีต้อนรับสู่โรงแรมปักกิ่ง ไม่ทราบว่าจองไว้หรือยังครับ?",
          hints: ["我预订了房间，这是我的护照。 (Wǒ yùdìng le fángjiān.)", "你好，我订了两晚。 (Nǐ hǎo, wǒ dìng le liǎng wǎn.)"]
        },
        {
          npcEn: "找到您的预订了！早餐七点开始，还需要别的帮助吗？",
          npcPinyin: "Zhǎodào nín de yùdìng le! Zǎocān qī diǎn kāishǐ, hái xūyào biéde bāngzhù ma?",
          npcTh: "เจอการจองแล้วครับ มื้อเช้าเริ่มเจ็ดโมง ต้องการทราบอะไรเพิ่มไหมครับ?",
          hints: ["请问Wi-Fi密码是多少？ (Wi-Fi mìmǎ shì duōshao?)", "请问电梯在哪里？ (Diàntī zài nǎlǐ?)"]
        },
        {
          npcEn: "这是您的房卡，密码在卡套上。祝您住得愉快！",
          npcPinyin: "Zhè shì nín de fángkǎ, mìmǎ zài kǎtào shàng. Zhù nín zhù de yúkuài!",
          npcTh: "นี่คีย์การ์ดห้องครับ รหัสไวไฟอยู่บนซอง ขอให้พักอย่างมีความสุขนะครับ!",
          hints: ["谢谢你的帮忙！ (Xièxie nǐ de bāngmáng!)", "太好了，非常感谢！ (Tài hǎo le, fēicháng gǎnxiè!)"]
        }
      ],
      closingEn: "不客气！有需要随时联系前台！"
    },
    {
      id: "airport",
      title: "ถามทาง",
      npcRole: "热心路人 (คนท้องถิ่น)",
      setting: "Street / subway entrance",
      turns: [
        {
          npcEn: "你好！我看你像是在找路，要去哪里呢？",
          npcPinyin: "Nǐ hǎo! Wǒ kàn nǐ xiàngshì zài zhǎolù, yào qù nǎlǐ ne?",
          npcTh: "สวัสดีครับ เห็นกำลังมองหาทางอยู่ จะไปไหนเหรอครับ?",
          hints: ["不好意思，请问地铁站在哪里？ (Dìtiězhàn zài nǎlǐ?)", "请问怎么去机场？ (Zěnme qù jīchǎng?)"]
        },
        {
          npcEn: "一直直走五分钟，然后往右边转就看到了！",
          npcPinyin: "Yìzhí zhízǒu wǔ fēnzhōng, ránhòu wǎng yòubiān zhuǎn jiù kàndào le!",
          npcTh: "เดินตรงไป 5 นาที แล้วเลี้ยวขวาก็เห็นแล้วครับ!",
          hints: ["请问离这里远吗？ (Lí zhèlǐ yuǎn ma?)", "太清楚了，谢谢！ (Tài qīngchu le, xièxie!)"]
        }
      ],
      closingEn: "祝你旅途愉快！"
    },
    {
      id: "shopping",
      title: "ต่อราคาตลาด",
      npcRole: "老板娘 (แม่ค้าใจดี)",
      setting: "Night market stall",
      turns: [
        {
          npcEn: "欢迎光临！看看这件礼物，很适合带回泰国！",
          npcPinyin: "Huānyíng guānglín! Kànkan zhè jiàn lǐwù, hěn shìhé dài huí Tàiguó!",
          npcTh: "ยินดีต้อนรับจ้า! ดูของฝากชิ้นนี้สิ เหมาะหิ้วกลับไทยมากเลย!",
          hints: ["请问这个多少钱？ (Zhège duōshao qián?)", "颜色很好看，多少钱？ (Duōshao qián?)"]
        },
        {
          npcEn: "给你优惠价，只要八十块钱！",
          npcPinyin: "Gěi nǐ yōuhuìjià, zhǐyào bāshí kuài qián!",
          npcTh: "คิดราคาพิเศษให้เลย แค่ 80 หยวน!",
          hints: ["太贵了，能便宜一点吗？ (Tài guì le, néng piányi yìdiǎn ma?)", "可以打折吗？ (Kěyǐ dǎzhé ma?)"]
        }
      ],
      closingEn: "谢谢惠顾！欢迎再来！"
    },
    {
      id: "restaurant",
      title: "สั่งอาหารจีน",
      npcRole: "服务员 (พนักงาน)",
      setting: "Chinese restaurant",
      turns: [
        {
          npcEn: "您好，请问几位？这是菜单。",
          npcPinyin: "Nínhǎo, qǐngwèn jǐ wèi? Zhè shì càidān.",
          npcTh: "สวัสดีครับ มากี่ท่านครับ นี่เมนูครับ",
          hints: ["两位，谢谢。 (Liǎng wèi, xièxie.)", "有什么推荐的菜吗？ (Yǒu shénme tuījiàn de cài ma?)"]
        },
        {
          npcEn: "好的，请问要辣还是不辣？",
          npcPinyin: "Hǎo de, qǐngwèn yào là háishi bù là?",
          npcTh: "ได้ครับ เอาเผ็ดหรือไม่เผ็ดดีครับ?",
          hints: ["不要太辣，谢谢。 (Bú yào tài là, xièxie.)", "我要微辣。 (Wǒ yào wēi là.)"]
        }
      ],
      closingEn: "好的，马上给您上菜！请慢用！"
    },
    {
      id: "friends",
      title: "คุยเล่นเพื่อนจีน",
      npcRole: "朋友小王 (เพื่อนใหม่)",
      setting: "Casual chat with a Chinese friend",
      turns: [
        {
          npcEn: "你好！我叫小王，很高兴认识你！你喜欢中国的什么？",
          npcPinyin: "Nǐ hǎo! Wǒ jiào Xiǎowáng, hěn gāoxìng rènshi nǐ! Nǐ xǐhuan Zhōngguó de shénme?",
          npcTh: "สวัสดี! ฉันชื่อเสี่ยวหวัง ยินดีที่ได้รู้จักนะ ชอบอะไรในจีนบ้าง?",
          hints: ["我很高兴认识你！我喜欢中国菜。 (Wǒ xǐhuan Zhōngguó cài.)", "我想去上海旅游。 (Wǒ xiǎng qù Shànghǎi lǚyóu.)"]
        }
      ],
      closingEn: "和你聊天真开心！下次再一起玩！"
    },
    {
      id: "interview",
      title: "สัมภาษณ์งานจีน",
      npcRole: "面试官 (ผู้สัมภาษณ์)",
      setting: "Basic Chinese job interview",
      turns: [
        {
          npcEn: "你好，请简单介绍一下你自己吧。",
          npcPinyin: "Nǐ hǎo, qǐng jiǎndān jièshào yíxià nǐ zìjǐ ba.",
          npcTh: "สวัสดีครับ ช่วยแนะนำตัวเองสั้นๆ หน่อยครับ",
          hints: ["你好，我是泰国人，我会说中文和英语。", "我工作三年了，很喜欢学习新东西。"]
        }
      ],
      closingEn: "谢谢你今天来参加面试，我们会尽快联系你！"
    }
  ];

  function getRoleplayScenario(scenarioId, profile) {
    var raw = String(scenarioId || "");
    var isZh = Boolean((profile && profile.targetLang === "zh") || raw.indexOf("zh-") === 0);
    var cleanId = raw.replace(/^zh-/, "");
    if (cleanId === "market") cleanId = "shopping";
    var list = isZh ? ROLEPLAY_SCENARIOS_ZH : ROLEPLAY_SCENARIOS;
    return list.find(function (s) { return s.id === cleanId || s.id === raw; }) || list[0];
  }

  function startRoleplay(scenarioId, lang, profile) {
    var sc = getRoleplayScenario(scenarioId, profile);
    var t0 = sc.turns[0];
    var isZh = Boolean(profile && profile.targetLang === "zh");
    var rpState = {
      active: true,
      scenarioId: sc.id,
      targetLang: isZh ? "zh" : "en",
      title: sc.title,
      npcRole: sc.npcRole,
      setting: sc.setting || sc.title,
      turnIndex: 0,
      trapHits: 0,
      transcript: []
    };
    var introHint = byLang(lang, {
      th: (isZh ? "พิมพ์คุยภาษาจีน/พินอินได้เรื่อยๆ ตามธรรมชาติ" : "พิมพ์คุยภาษาอังกฤษได้เรื่อยๆ ตามธรรมชาติ") + " กด \"จบการซ้อม\" เมื่อพอใจครับ",
      isan: (isZh ? "พิมพ์คุยจีน/พินอินได้เรื่อยๆ เด้อ" : "พิมพ์คุยอังกฤษได้เรื่อยๆ เด้อ") + " กด \"จบการซ้อม\" ตอนอยากเลิกได้เลย",
      north: (isZh ? "อู้จีน/พินอินได้เรื่อยๆ เน้อเจ้า" : "อู้อังกฤษได้เรื่อยๆ เน้อเจ้า") + " กด \"จบการซ้อม\" เมื่อพร้อมได้เลย",
      south: (isZh ? "พิมพ์คุยจีน/พินอินได้เรื่อยๆ เลยนะ" : "พิมพ์คุยอังกฤษได้เรื่อยๆ เลยนะ") + " กด \"จบการซ้อม\" ตอนอยากจบได้เลย"
    });
    var introText =
      "โหมดซ้อมคุย: " + sc.title + "\n\n" +
      sc.npcRole + ": \"" + t0.npcEn + "\"\n" +
      (t0.npcPinyin ? "[" + t0.npcPinyin + "]\n" : "") +
      "(" + t0.npcTh + ")\n\n" +
      introHint;
    return {
      roleplayState: rpState,
      reply: introText,
      englishHighlight: t0.npcEn,
      hints: t0.hints
    };
  }

  function advanceRoleplay(opts) {
    var rp = opts && opts.roleplayState;
    var userText = String((opts && opts.userText) || "").trim();
    var lang = (opts && opts.lang) || "th";
    var profile = Object.assign({}, (opts && opts.profile) || {}, { targetLang: (rp && rp.targetLang) || (opts && opts.profile && opts.profile.targetLang) || "en" });
    var sc = getRoleplayScenario(rp && rp.scenarioId, profile);
    if (!rp || !sc) return Promise.reject(new Error("Roleplay not initialized"));

    var isZh = profile.targetLang === "zh";
    var trapList = isZh ? ZH_TRAP_PATTERNS : SENTENCE_TRAPS;
    var hadTrap = trapList.some(function (t) { return t.re.test(userText); });
    if (hadTrap) rp.trapHits += 1;
    rp.transcript.push({ turn: rp.turnIndex + 1, user: userText });

    var curTurnIdx = rp.turnIndex;
    var nextTurnIdx = curTurnIdx + 1;
    // Open-ended natural conversation while live AI is active — never cut off at 3 turns!
    var finished = false;

    if (isLiveAiReady()) {
      var targetLangDesc = isZh ? "ภาษาจีนกลาง (พร้อมพินอิน)" : "ภาษาอังกฤษ";
      var rpSystem = [
        "คุณคือ '" + sc.npcRole + "' ในสถานการณ์จำลอง: " + sc.title + " (" + (sc.setting || sc.title) + ")",
        "เป้าหมาย: สวมบทบาทคุยกับผู้เรียนให้ **เป็นธรรมชาติเหมือนคนจริงคุยกัน** ต่อเนื่องได้เรื่อยๆ ไม่ตัดจบเองจนกว่าผู้เรียนจะบอกลาหรือกดจบการซ้อม",
        "รูปแบบการตอบ (กระชับ อ่านง่าย ไม่เยิ่นเย้อ):",
        "1. พูดตอบในบทบาท " + sc.npcRole + " เป็น" + targetLangDesc + " 1–2 ประโยคสั้นๆ ที่เข้ากับสิ่งที่ผู้เรียนพิมพ์มา และชวนคุยต่ออย่างเป็นธรรมชาติ",
        "2. แปลประโยคที่คุณพูดเป็นภาษาไทยสั้นๆ ในวงเล็บ (...) บนบรรทัดถัดไป",
        "3. ถ้าข้อความผู้เรียนมีข้อผิดหรือใช้คำไม่เป็นธรรมชาติ ค่อยเพิ่มท้ายข้อความแค่ 1 บรรทัด: โค้ชแนะนำ: \"...ประโยคที่ดีขึ้น...\" (ถ้าพูดดีแล้วไม่ต้องชมยาวหรือไม่ต้องใส่บรรทัดนี้)",
        "4. ใช้ตัวอักษรธรรมดา ห้ามใส่ ** หรือ # และห้ามเขียนคำว่า '(เทิร์น ...)'"
      ].join("\n");

      return callGeminiApi(userText, lang, profile, opts.history || [], rpSystem).then(function (res) {
        rp.turnIndex = nextTurnIdx;
        var nextHints = sc.turns[nextTurnIdx] ? sc.turns[nextTurnIdx].hints : [];
        return {
          roleplayState: rp,
          reply: res.reply,
          englishHighlight: res.englishHighlight,
          hints: nextHints,
          finished: false
        };
      }).catch(function () {
        return buildOfflineRoleplayTurn(rp, sc, userText, lang, nextTurnIdx, false);
      });
    }

    return Promise.resolve(buildOfflineRoleplayTurn(rp, sc, userText, lang, nextTurnIdx, finished));
  }

  function looksMeaningfulRoleplayReply(userText, isZh) {
    var clean = String(userText || "").trim();
    if (!clean) return false;
    if (isZh) {
      if (/[\u4e00-\u9fff]{2,}/.test(clean)) return true;
      var pyWords = clean.replace(/[^a-zA-Z\s]/g, " ").trim().split(/\s+/).filter(function (w) { return w.length >= 2; });
      return pyWords.length >= 2 && /[aeiouü]/i.test(clean);
    }
    var enWords = clean.replace(/[^a-zA-Z'\s]/g, " ").trim().split(/\s+/).filter(function (w) { return w.length >= 2; });
    if (enWords.length < 2) return false;
    var hasVowel = enWords.some(function (w) { return /[aeiouy]/i.test(w); });
    return hasVowel;
  }

  function buildOfflineRoleplayTurn(rp, sc, userText, lang, nextTurnIdx, finished) {
    var isZh = Boolean(rp && rp.targetLang === "zh");
    var trapList = isZh ? ZH_TRAP_PATTERNS : SENTENCE_TRAPS;
    var meaningful = looksMeaningfulRoleplayReply(userText, isZh);
    if (!meaningful) {
      rp.trapHits = (rp.trapHits || 0) + 2;
    }
    var coachNote = !meaningful
      ? byLang(lang, {
          th: "คำตอบนี้สั้นหรือยังไม่ใช่ประโยค" + (isZh ? "ภาษาจีน/พินอิน" : "ภาษาอังกฤษ") + "ครับ ลองจิ้มตัวอย่างประโยคด้านล่างแล้วพิมพ์ตามได้เลยครับ",
          isan: "คำตอบนี้สั้นโพดหรือยังบ่แม่นประโยค" + (isZh ? "จีน/พินอิน" : "อังกฤษ") + "เด้อ ลองจิ้มตัวอย่างข้างล่างแล้วฝึกตามเบิ่ง!",
          north: "คำตอบนี้สั้นไปหรือยังบ่ใจ้ประโยค" + (isZh ? "จีน/พินอิน" : "อังกฤษ") + "เน้อ ลองจิ้มตัวอย่างข้างล่างแล้วฝึกตามผ่อ!",
          south: "คำตอบนี้สั้นไปหรือยังไม่ใช่ประโยค" + (isZh ? "จีน/พินอิน" : "อังกฤษ") + "นะ ลองจิ้มตัวอย่างด้านล่างแล้วฝึกตามแล!"
        })
      : trapList.some(function (t) { return t.re.test(userText); })
        ? (isZh ? analyzeUserSentenceZh(userText, lang) : analyzeUserSentence(userText, lang).split("\n\n").slice(1, 3).join("\n"))
        : "";

    rp.turnIndex = nextTurnIdx;
    var safeIdx = nextTurnIdx % sc.turns.length;
    var nextT = sc.turns[safeIdx];
    var replyText =
      sc.npcRole + ": \"" + nextT.npcEn + "\"\n" +
      (nextT.npcPinyin ? "[" + nextT.npcPinyin + "]\n" : "") +
      "(" + nextT.npcTh + ")" +
      (coachNote ? "\n\n" + coachNote : "");
    return {
      roleplayState: rp,
      reply: replyText,
      englishHighlight: nextT.npcEn,
      hints: nextT.hints,
      finished: false
    };
  }

  function evaluateWriting(opts) {
    var o = opts || {};
    var promptObj = o.prompt || {};
    var userText = String(o.userText || "").trim();
    var lang = o.lang || "th";

    function buildOfflineWritingFeedback() {
      var words = userText ? userText.split(/\s+/).filter(Boolean).length : 0;
      var lower = userText.toLowerCase();
      var kws = promptObj.keywords || [];
      var hits = kws.filter(function (k) { return lower.indexOf(k) !== -1; }).length;
      var fixes = [];
      var correctedText = userText;
      SENTENCE_TRAPS.forEach(function (tr) {
        if (tr.re && tr.re.test(userText)) {
          var match = userText.match(tr.re);
          var rawChunk = match ? match[0] : "";
          var fixedChunk = (typeof tr.fix === "function" && rawChunk) ? tr.fix(rawChunk) : rawChunk;
          if (typeof tr.fix === "function") {
            correctedText = tr.fix(correctedText);
          }
          if (rawChunk && fixedChunk && rawChunk.toLowerCase() !== fixedChunk.toLowerCase()) {
            fixes.push({
              from: rawChunk,
              to: fixedChunk,
              reasonTh: tr.note || ""
            });
          } else if (tr.note) {
            fixes.push({
              from: rawChunk || "จุดที่ควรระวัง",
              to: fixedChunk || "ปรับสำนวนให้เป็นธรรมชาติขึ้น",
              reasonTh: tr.note
            });
          }
        }
      });
      var offTopic = kws.length > 0 && (hits === 0 || (kws.length >= 3 && hits < 2));
      var taskScore = offTopic ? 3 : Math.min(10, Math.max(4, Math.round(5 + (hits / Math.max(1, kws.length)) * 5)));
      var gramScore = Math.max(4, Math.min(9, 8 - fixes.length));
      var natScore = offTopic ? 4 : Math.max(4, Math.min(9, Math.round((gramScore + taskScore) / 2) - (words < (promptObj.minWords || 15) ? 1 : 0)));
      var overall = offTopic
        ? Math.min(52, Math.round((gramScore + natScore + 6 + taskScore) * 2.1))
        : Math.min(92, Math.round((gramScore + natScore + 8 + taskScore) * 2.5));
      return {
        viaAi: false,
        scores: { grammar: gramScore, naturalness: natScore, tone: offTopic ? 6 : 8, task: taskScore },
        overall: overall,
        corrected: correctedText,
        nativeRewrite: promptObj.sampleNatural || correctedText,
        fixes: fixes.slice(0, 4),
        praiseTh: offTopic
          ? "คำตอบยังไม่ค่อยตรงกับโจทย์ ลองเช็กหัวข้อสิ่งที่ควรมีด้านบนแล้วปรับเพิ่มนะครับ"
          : (words < (promptObj.minWords || 15)
            ? "เริ่มต้นดีแล้ว ลองเขียนขยายเพิ่มให้ครบอย่างน้อย " + (promptObj.minWords || 15) + " คำนะครับ"
            : (fixes.length
              ? "จับจุดสำคัญได้เกือบหมดแล้ว ลองดูจุดที่แก้ด้านล่างเพื่อใช้ได้เป๊ะขึ้นนะครับ"
              : "สื่อสารได้ชัดเจนดีครับ ลองเทียบสำนวนกับฉบับเจ้าของภาษาด้านล่างได้เลย"))
      };
    }

    var isSignedIn = Boolean(
      (window.BAKLAE_ACCOUNT && typeof window.BAKLAE_ACCOUNT.isSignedIn === "function" && window.BAKLAE_ACCOUNT.isSignedIn()) ||
      (window.LINGO_CLOUD && typeof window.LINGO_CLOUD.getCurrentUser === "function" && window.LINGO_CLOUD.getCurrentUser())
    );
    if (!isLiveAiReady() || !isSignedIn) {
      return Promise.resolve(buildOfflineWritingFeedback());
    }

    var sysPrompt =
      "You are a concise, friendly English writing coach for Thai learners. " +
      "Return ONLY valid JSON (no markdown fences) with keys: " +
      '{"scores":{"grammar":0-10,"naturalness":0-10,"tone":0-10,"task":0-10},"overall":0-100,"corrected":"...","nativeRewrite":"...","fixes":[{"from":"...","to":"...","reasonTh":"..."}],"praiseTh":"..."}. ' +
      "Keep reasonTh and praiseTh concise and natural in Thai.";

    var userPrompt =
      "Task: " + (promptObj.title || "") + " (" + (promptObj.level || "A2") + ")\n" +
      "Situation: " + (promptObj.situationTh || "") + "\n" +
      "Checklist: " + (promptObj.checklistTh || []).join("; ") + "\n" +
      "Learner's writing:\n" + userText;

    return callGeminiApi(userPrompt, lang, { charName: "บักแหล่" }, [], sysPrompt)
      .then(function (raw) {
        var cleaned = String(raw || "").replace(/```json|```/gi, "").trim();
        var s = cleaned.indexOf("{");
        var e = cleaned.lastIndexOf("}");
        if (s !== -1 && e > s) {
          var parsed = JSON.parse(cleaned.slice(s, e + 1));
          if (parsed && typeof parsed.overall === "number") {
            parsed.viaAi = true;
            return parsed;
          }
        }
        return buildOfflineWritingFeedback();
      })
      .catch(function () {
        return buildOfflineWritingFeedback();
      });
  }

  function evaluateSpeaking(opts) {
    var o = opts || {};
    var promptObj = o.prompt || {};
    var userText = String(o.userText || "").trim();
    var lang = o.lang || "th";
    var fallbackFn = (typeof o.fallback === "function") ? o.fallback : function () { return null; };

    var isSignedIn = Boolean(
      (window.BAKLAE_ACCOUNT && typeof window.BAKLAE_ACCOUNT.isSignedIn === "function" && window.BAKLAE_ACCOUNT.isSignedIn()) ||
      (window.LINGO_CLOUD && typeof window.LINGO_CLOUD.getCurrentUser === "function" && window.LINGO_CLOUD.getCurrentUser())
    );
    if (!isLiveAiReady() || !isSignedIn || !userText) {
      return Promise.resolve(fallbackFn());
    }

    var sysPrompt =
      "You are a friendly, honest English speaking coach for Thai learners. " +
      "Evaluate the learner's 1-minute spoken transcript. Return ONLY valid JSON (no markdown fences) with keys: " +
      '{"scores":{"fluency":0-10,"grammar":0-10,"vocab":0-10,"task":0-10},"overall":0-100,"feedbackTh":"...","nativeRewrite":"..."}. ' +
      "Ensure feedbackTh matches the overall score honestly (if overall < 65, give gentle actionable advice instead of saying it is great). " +
      "Keep feedbackTh concise and natural in Thai.";

    var userPrompt =
      "Prompt: " + (promptObj.title || "") + " (" + (promptObj.level || "B1") + ")\n" +
      "Goal (Thai): " + (promptObj.th || "") + "\n" +
      "Outline: " + (promptObj.outline || []).join("; ") + "\n" +
      "Learner's transcript:\n" + userText;

    return callGeminiApi(userPrompt, lang, { charName: "บักแหล่" }, [], sysPrompt)
      .then(function (raw) {
        var cleaned = String(raw || "").replace(/```json|```/gi, "").trim();
        var s = cleaned.indexOf("{");
        var e = cleaned.lastIndexOf("}");
        if (s !== -1 && e > s) {
          var parsed = JSON.parse(cleaned.slice(s, e + 1));
          if (parsed && typeof parsed.overall === "number" && parsed.scores) {
            parsed.viaAi = true;
            parsed.overall = Math.max(0, Math.min(100, Math.round(parsed.overall)));
            return parsed;
          }
        }
        return fallbackFn();
      })
      .catch(function () {
        return fallbackFn();
      });
  }

  window.BAKLAE_AI_TUTOR = {
    getConfig: getConfig,
    setConfig: setConfig,
    clearConfigKeys: clearConfigKeys,
    isLiveAiReady: isLiveAiReady,
    askTutor: askTutor,
    evaluateWriting: evaluateWriting,
    evaluateSpeaking: evaluateSpeaking,
    testConnection: testConnection,
    extractEnglishSentenceForSpeech: extractEnglishSentenceForSpeech,
    ROLEPLAY_SCENARIOS: ROLEPLAY_SCENARIOS,
    startRoleplay: startRoleplay,
    advanceRoleplay: advanceRoleplay
  };
})();
