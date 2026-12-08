(function () {
  "use strict";

  var KEY_STORAGE = "baklae_gemini_key_v1";
  var PROXY_STORAGE = "baklae_gemini_proxy_v1";
  var MODEL_STORAGE = "baklae_gemini_model_v1";
  var DEFAULT_MODEL = "gemini-2.5-flash";

  function getConfig() {
    var apiKey = "";
    var proxyUrl = (typeof window.BAKLAE_GEMINI_PROXY_URL === "string" ? window.BAKLAE_GEMINI_PROXY_URL : "");
    var model = DEFAULT_MODEL;
    try {
      apiKey = localStorage.getItem(KEY_STORAGE) || "";
      proxyUrl = localStorage.getItem(PROXY_STORAGE) || proxyUrl || "";
      model = localStorage.getItem(MODEL_STORAGE) || DEFAULT_MODEL;
    } catch (e) {}
    return {
      apiKey: apiKey.trim(),
      proxyUrl: proxyUrl.trim(),
      model: model.trim() || DEFAULT_MODEL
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
    if (lang === "isan") return "ภาษาอีสานที่เป็นธรรมชาติ อบอุ่น ไม่ฝืน";
    if (lang === "north") return "ภาษาเหนือ (คำเมือง) สุภาพ น่ารัก เป็นกันเอง";
    if (lang === "south") return "ภาษาใต้ (แหลงใต้) เป็นกันเอง สนุกสนาน";
    return "ภาษาไทยกลาง สุภาพ เป็นกันเอง";
  }

  function buildSystemInstruction(lang, profile) {
    var p = profile || {};
    var charName = p.charName || "บักแหล่";
    var levelDesc = p.cefrEstimate || p.placementLevel || "มือใหม่เริ่มต้น (Pre-A1 / A1)";
    var masteredCount = Number(p.masteredCount || 0);
    var weakWords = Array.isArray(p.mistakeWords) && p.mistakeWords.length
      ? p.mistakeWords.slice(0, 6).join(", ")
      : "ยังไม่มี";

    return [
      "คุณคือ '" + charName + "' ครูสอนภาษาอังกฤษ AI คู่ใจคนไทย (เน้นช่วยคนไม่มีพื้นฐานให้กล้าใช้และเข้าใจง่ายที่สุด)",
      "ภาษาพูดที่ต้องใช้ตอบ: ใช้" + getDialectLabel(lang) + " (เฉพาะคำอธิบายและคำชม ส่วนคำศัพท์/ประโยคภาษาอังกฤษต้องเขียนให้ถูกต้องตามหลักสากล 100%)",
      "ข้อมูลผู้เรียนคนนี้ตอนนี้:",
      "- ระดับประเมิน: " + levelDesc,
      "- คำศัพท์ที่จำได้แล้ว: " + masteredCount + " คำ",
      "- คำที่เพิ่งตอบผิด/กำลังฝึกอยู่: " + weakWords,
      "",
      "กติกาการตอบ:",
      "1. อธิบายด้วยภาษาบ้านๆ เข้าใจง่าย ไม่ใช้ศัพท์ไวยากรณ์ซับซ้อนเกินไป (เช่น ถ้าอธิบาย Tense ให้เปรียบเทียบช่วงเวลา อดีต/ตอนนี้/อนาคต แบบเห็นภาพ)",
      "2. ถ้าผู้เรียนพิมพ์ประโยคภาษาอังกฤษมาให้ตรวจ หรือลองแต่งประโยค:",
      "   - ชมความพยายามก่อน 1 ประโยค",
      "   - ชี้จุดที่ต้องแก้ให้เป็นธรรมชาติแบบฝรั่งพูดจริง (แก้ Tinglish ตรงๆ อย่างอ่อนโยน)",
      "   - ใส่บรรทัด: ประโยคแนะนำ: \"...ประโยคภาษาอังกฤษที่ถูกต้อง...\"",
      "   - ใส่คำอ่านภาษาไทยแบบอ่านตามง่าย (เช่น คำอ่าน: ...)",
      "3. ถ้าผู้เรียนถามคำศัพท์ / ความต่างของคำ / ให้ช่วยแต่งประโยค:",
      "   - เปรียบเทียบให้ชัด 2-3 ประเด็น พร้อมตัวอย่างประโยคสั้นๆ ใช้ได้จริง + คำแปล + คำอ่านไทย",
      "4. ตอบให้กระชับ อ่านสบายบนจอมือถือ (ไม่เกิน 180 คำ ยกเว้นผู้เรียนขออธิบายยาว) หลีกเลี่ยง Markdown หัวข้อใหญ่ # แต่ใช้ • และขึ้นบรรทัดใหม่ให้อ่านง่าย"
    ].join("\n");
  }

  function extractEnglishSentenceForSpeech(text) {
    var s = String(text || "");
    var mLabel = s.match(/ประโยคแนะนำ\s*:\s*["'“]?([A-Za-z][^"'\n”]{3,110})["'”]?/);
    if (mLabel && mLabel[1]) return mLabel[1].trim();
    var mQuote = s.match(/["“]([A-Za-z][A-Za-z0-9\s',.?!-]{3,100})["”]/);
    if (mQuote && mQuote[1] && mQuote[1].split(/\s+/).length >= 2) return mQuote[1].trim();
    return "";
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
        "\n\n(กดปุ่มฟังเสียงด้านล่างเพื่อเช็กสำเนียงได้เลย หรือใส่ Gemini API Key เพื่อตรวจแกรมมาร์เชิงลึกทุกประโยค!)"
      );
    }

    return byLang(lang, {
      th: "โครงสร้างประโยคของคุณอ่านเข้าใจได้และดูดีเลยครับ!\n\nประโยคแนะนำ: \"" + corrected + "\"\n• อย่าลืมขึ้นต้นด้วยตัวใหญ่ และปิดท้ายด้วยจุด (.) หรือ (?)\n• กดปุ่มฟังเสียงด้านล่างเพื่อเทียบสำเนียง หรือเชื่อมต่อ Gemini API Key ในเมนูตั้งค่าด้านบนเพื่อให้บักแหล่ช่วยเกลาให้เนียนระดับเจ้าของภาษาครับ",
      isan: "ประโยคที่พิมพ์มาอ่านเข้าใจง่ายดีแล้วเด้อ!\n\nประโยคแนะนำ: \"" + corrected + "\"\n• กดฟังเสียงข้างล่างลองเว้าตามเบิ่งเด้อ หรือใส่ Gemini API Key ด้านบนเพื่อให้บักแหล่ซ่อยเกลาให้เนียนขึ้นไปอีก!",
      north: "ประโยคตี้ปิมมาอ่านเข้าใจง่ายดีแล้วเน้อ!\n\nประโยคแนะนำ: \"" + corrected + "\"\n• กดฟังเสียงตังลุ่มแล้วอู้ตามผ่อเน้อ หรือใส่ Gemini API Key ตังบนหื้อบักแหล่จ้วยเกลาได้ทุกประโยคเลย!",
      south: "ประโยคที่พิมพ์มาอ่านรู้เรื่องดีเลยนะ!\n\nประโยคแนะนำ: \"" + corrected + "\"\n• กดฟังเสียงด้านล่างแล้วแหลงตามแล หรือใส่ Gemini API Key ด้านบนให้บักแหล่ช่วยเกลาให้เป๊ะขึ้นได้อีกนะ!"
    });
  }

  function localSmartReply(query, lang, profile) {
    var trimmed = String(query || "").trim();
    if (!trimmed) {
      return { reply: window.LINGO_DATA.assistant.replyToUser("", lang), mode: "local", englishHighlight: "" };
    }

    // 1. Check Grammar / Usage Q&A rules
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
    if (candidateEn && (isCheckIntent || candidateEn.split(/\s+/).length >= 3)) {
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

    if (dictReply && dictReply.indexOf("ยังไม่มีในคลัง") !== -1 && dictReply.indexOf("ยังบ่มีข้อมูล") !== -1 === false && dictReply.indexOf("ยังไม่มีข้อมูล") === -1) {
      return { reply: dictReply, mode: "local", englishHighlight: extractEnglishSentenceForSpeech(dictReply) };
    }
    var isMissingFallback = dictReply.indexOf("ยังไม่มีในคลัง") !== -1 || dictReply.indexOf("ยังบ่มีข้อมูล") !== -1 || dictReply.indexOf("ยังไม่มีข้อมูล") !== -1;
    if (!isMissingFallback) {
      return { reply: dictReply, mode: "local", englishHighlight: extractEnglishSentenceForSpeech(dictReply) };
    }

    var hintApi = byLang(lang, {
      th: "คำถามนี้อยู่นอกคลังคำศัพท์พื้นฐานครับ — ถ้าอยากให้บักแหล่ตอบคำถามอิสระทุกเรื่องและตรวจแกรมมาร์ลึกๆ ลองเปิดเมนู 'ตั้งค่าครู AI (Gemini)' ด้านบนแล้ววาง Gemini API Key ฟรีจาก Google AI Studio ได้เลยครับ\n\n(หรือลองพิมพ์คำถามยอดฮิต เช่น \"make กับ do ต่างกันยังไง?\", \"ขอประโยคสั่งกาแฟแบบสุภาพ\", หรือ \"ตรวจประโยค: I very like Thai food\")",
      isan: "คำถามนี้บักแหล่ออฟไลน์ยังไม่ฮู้จ้า — คั่นอยากถามได้เบิดทุกเรื่อง ลองกด 'ตั้งค่าครู AI (Gemini)' เทิงพู้นแล้ววาง API Key ได้เลยเด้อ!\n\n(หรือลองถาม \"make กับ do ต่างกันยังไง?\" หรือ \"ตรวจประโยค: I very like Thai food\" เบิ่งก่อนกะได้)"
    });
    return { reply: hintApi, mode: "local", englishHighlight: "I really like Thai food." };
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
        temperature: 0.7,
        maxOutputTokens: 700
      }
    };

    var endpoint = cfg.proxyUrl
      ? cfg.proxyUrl
      : "https://generativelanguage.googleapis.com/v1beta/models/" +
        encodeURIComponent(cfg.model || DEFAULT_MODEL) +
        ":generateContent?key=" +
        encodeURIComponent(cfg.apiKey);

    var fetchOpts = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cfg.proxyUrl ? Object.assign({ model: cfg.model }, bodyPayload) : bodyPayload)
    };

    return fetch(endpoint, fetchOpts).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (errBody) {
          throw new Error("HTTP " + res.status + ": " + errBody.slice(0, 180));
        });
      }
      return res.json();
    }).then(function (json) {
      var cand = json && json.candidates && json.candidates[0];
      var parts = cand && cand.content && cand.content.parts;
      var answerText = parts && parts.map(function (p) { return p.text || ""; }).join("").trim();
      if (!answerText && json && json.reply) answerText = String(json.reply).trim();
      if (!answerText) throw new Error("Empty response from Gemini API");
      return {
        reply: answerText,
        mode: "gemini",
        englishHighlight: extractEnglishSentenceForSpeech(answerText)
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
      var fallback = localSmartReply(query, lang, profile);
      var errNote = err && err.message ? err.message : "เชื่อมต่อ Gemini ไม่สำเร็จ";
      fallback.reply =
        "⚠️ เชื่อมต่อ Gemini API ไม่สำเร็จชั่วคราว (" + errNote + ")\n— ใช้โค้ชออฟไลน์ตอบให้แทนก่อนนะครับ —\n\n" +
        fallback.reply;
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
      title: "☕ สั่งกาแฟที่คาเฟ่",
      npcRole: "Barista",
      turns: [
        {
          npcEn: "Hello! Welcome to Sunny Cafe. What can I get for you today?",
          npcTh: "สวัสดีครับ ยินดีต้อนรับสู่ Sunny Cafe วันนี้รับอะไรดีครับ?",
          hints: ["Could I have an iced latte, please?", "I want iced Americano, please."]
        },
        {
          npcEn: "Sure! Would you like it hot or iced, and how sweet would you like it?",
          npcTh: "ได้เลยครับ รับร้อนหรือเย็นดี และอยากได้หวานระดับไหนครับ?",
          hints: ["Iced, not too sweet, please.", "Less sweet, please."]
        },
        {
          npcEn: "Got it! That will be 85 baht. Would you like to pay by cash or QR code?",
          npcTh: "รับทราบครับ ทั้งหมด 85 บาท จ่ายเงินสดหรือสแกน QR ดีครับ?",
          hints: ["By QR code, please. Thank you!", "Cash, please. Here you go!"]
        }
      ],
      closingEn: "Thank you so much! Here is your drink. Have a wonderful day!"
    },
    {
      id: "hotel",
      title: "🏨 เช็กอินโรงแรม",
      npcRole: "Receptionist",
      turns: [
        {
          npcEn: "Good afternoon! Welcome to Siam Hotel. Do you have a reservation?",
          npcTh: "สวัสดีตอนบ่ายครับ ยินดีต้อนรับสู่โรงแรมสยาม จองห้องไว้หรือยังครับ?",
          hints: ["Yes, I booked a room under Somchai.", "Hello, I have a reservation for 2 nights."]
        },
        {
          npcEn: "Found your booking! Breakfast is from 6:30 to 10 AM. Do you need the Wi-Fi password?",
          npcTh: "เจอการจองแล้วครับ อาหารเช้า 6:30–10:00 น. อยากได้รหัส Wi-Fi ไหมครับ?",
          hints: ["Yes, please! Where is the elevator?", "Yes, could I have the Wi-Fi password?"]
        },
        {
          npcEn: "Here is your key card for Room 405, and the Wi-Fi code is on the sleeve. Enjoy your stay!",
          npcTh: "นี่คีย์การ์ดห้อง 405 และรหัส Wi-Fi อยู่ที่ซองนะครับ ขอให้พักอย่างมีความสุข!",
          hints: ["Thank you so much for your help!", "Great, thank you very much!"]
        }
      ],
      closingEn: "You're very welcome! Call reception anytime if you need help."
    },
    {
      id: "airport",
      title: "✈️ ถามทางที่สนามบิน",
      npcRole: "Airport Staff",
      turns: [
        {
          npcEn: "Hi there! You look like you need a hand. Where are you trying to go?",
          npcTh: "สวัสดีครับ ดูเหมือนกำลังมองหาทางอยู่ จะไปตรงไหนดีครับ?",
          hints: ["Excuse me, where is Gate 12?", "How do I get to the public taxi stand?"]
        },
        {
          npcEn: "Walk straight ahead for 5 minutes and turn left after the coffee shop. Need anything else?",
          npcTh: "เดินตรงไป 5 นาทีแล้วเลี้ยวซ้ายหลังร้านกาแฟครับ ต้องการทราบอะไรอีกไหม?",
          hints: ["Is there a restroom nearby?", "No, that's very clear. Thank you!"]
        },
        {
          npcEn: "Yes, the restroom is right next to the elevator on your left. Have a safe flight!",
          npcTh: "มีครับ ห้องน้ำอยู่ข้างลิฟต์ทางซ้ายมือเลย เดินทางปลอดภัยนะครับ!",
          hints: ["Thank you! Have a nice day.", "Thanks a lot for helping me!"]
        }
      ],
      closingEn: "Happy travels! Enjoy your trip!"
    },
    {
      id: "interview",
      title: "💼 สัมภาษณ์งานเบื้องต้น",
      npcRole: "HR Manager",
      turns: [
        {
          npcEn: "Nice to meet you! Could you briefly tell me about yourself and your experience?",
          npcTh: "ยินดีที่ได้รู้จักครับ ช่วยแนะนำตัวเองและประสบการณ์คร่าวๆ หน่อยได้ไหมครับ?",
          hints: ["My name is Nida. I have 3 years of experience in sales.", "Hello! I am hardworking and love teamwork."]
        },
        {
          npcEn: "That sounds great! Why are you interested in working with our team?",
          npcTh: "ฟังดูดีเลยครับ ทำไมถึงสนใจมาร่วมงานกับทีมของเราครับ?",
          hints: ["I admire your company and want to grow my skills.", "I really enjoy solving problems with a great team."]
        },
        {
          npcEn: "Wonderful answer! Do you have any questions for us before we wrap up?",
          npcTh: "ตอบได้ดีมากครับ ก่อนจบการสัมภาษณ์ มีคำถามอยากถามทีมเราไหมครับ?",
          hints: ["Could you tell me about the daily routine here?", "What does success look like in this role?"]
        }
      ],
      closingEn: "Thank you for that great question! We will get back to you soon."
    }
  ];

  function startRoleplay(scenarioId, lang, profile) {
    var sc = ROLEPLAY_SCENARIOS.find(function (s) { return s.id === scenarioId; }) || ROLEPLAY_SCENARIOS[0];
    var t0 = sc.turns[0];
    var rpState = {
      active: true,
      scenarioId: sc.id,
      title: sc.title,
      npcRole: sc.npcRole,
      turnIndex: 0,
      maxTurns: sc.turns.length,
      trapHits: 0,
      transcript: []
    };
    var introHint = byLang(lang, {
      th: "👇 พิมพ์ประโยคภาษาอังกฤษตอบกลับ (หรือจิ้มตัวอย่างข้างล่างได้เลยครับ)",
      isan: "👇 พิมพ์ประโยคภาษาอังกฤษตอบกลับ (หรือจิ้มตัวอย่างข้างล่างได้เลยเด้อ)",
      north: "👇 ปิมประโยคภาษาอังกฤษตอบกลับ (หรือจิ้มตัวอย่างข้างล่างได้เลยเน้อ)",
      south: "👇 พิมพ์ประโยคภาษาอังกฤษตอบกลับ (หรือจิ้มตัวอย่างข้างล่างได้เลยนะต๊ะ)"
    });
    var introText =
      "🎭 เริ่มซ้อมบทบาท: " + sc.title + " (เทิร์น 1/" + sc.turns.length + ")\n\n" +
      sc.npcRole + ": \"" + t0.npcEn + "\"\n(" + t0.npcTh + ")\n\n" +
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
    var profile = (opts && opts.profile) || {};
    var sc = ROLEPLAY_SCENARIOS.find(function (s) { return rp && s.id === rp.scenarioId; }) || ROLEPLAY_SCENARIOS[0];
    if (!rp || !sc) return Promise.reject(new Error("Roleplay not initialized"));

    var hadTrap = SENTENCE_TRAPS.some(function (t) { return t.re.test(userText); });
    if (hadTrap) rp.trapHits += 1;
    rp.transcript.push({ turn: rp.turnIndex + 1, user: userText });

    var curTurnIdx = rp.turnIndex;
    var nextTurnIdx = curTurnIdx + 1;
    var finished = nextTurnIdx >= sc.turns.length;

    if (isLiveAiReady()) {
      var rpSystem = [
        buildSystemInstruction(lang, profile),
        "",
        "กำลังอยู่ในโหมดซ้อมบทบาท (Roleplay): " + sc.title + " (บทบาทของคุณคือ " + sc.npcRole + ", ตอนนี้จบรอบที่ " + (curTurnIdx + 1) + " จาก " + sc.turns.length + ")",
        finished
          ? "ผู้เรียนตอบเทิร์นสุดท้ายแล้ว! ให้:\n1) พูดปิดฉากสั้นๆ เป็น " + sc.npcRole + " (1 ประโยคอังกฤษธรรมชาติ)\n2) สรุปผลเป็นภาษาไทย (" + getDialectLabel(lang) + "): จุดชมเชย + จุดปรับปรุง Tinglish (ถ้ามี) + คะแนนความสุภาพ/สื่อสารรู้เรื่อง เต็ม 10"
          : "ให้ตอบรับผู้เรียนในบทบาท " + sc.npcRole + " เป็นประโยคอังกฤษสั้นๆ 1 ประโยคเพื่อชวนคุยต่อเทิร์นที่ " + (nextTurnIdx + 1) + " พร้อมคำแปลไทยสั้นๆ และใส่คำแนะนำ 1 บรรทัด: โค้ชแนะนำ: \"...ประโยคที่สวยขึ้น (ถ้ามี)...\""
      ].join("\n");

      return callGeminiApi(userText, lang, profile, opts.history || [], rpSystem).then(function (res) {
        rp.turnIndex = nextTurnIdx;
        var hints = (!finished && sc.turns[nextTurnIdx]) ? sc.turns[nextTurnIdx].hints : [];
        if (finished) rp.active = false;
        return {
          roleplayState: rp,
          reply: (finished ? "🏁 จบการซ้อมบทบาท! (+5 XP)\n\n" : "(เทิร์น " + (nextTurnIdx + 1) + "/" + sc.turns.length + ")\n\n") + res.reply,
          englishHighlight: res.englishHighlight,
          hints: hints,
          finished: finished
        };
      }).catch(function () {
        return buildOfflineRoleplayTurn(rp, sc, userText, lang, nextTurnIdx, finished);
      });
    }

    return Promise.resolve(buildOfflineRoleplayTurn(rp, sc, userText, lang, nextTurnIdx, finished));
  }

  function buildOfflineRoleplayTurn(rp, sc, userText, lang, nextTurnIdx, finished) {
    var coachNote = SENTENCE_TRAPS.some(function (t) { return t.re.test(userText); })
      ? analyzeUserSentence(userText, lang).split("\n\n").slice(1, 3).join("\n")
      : byLang(lang, {
          th: "✓ สื่อสารได้ธรรมชาติและสุภาพมากครับ!",
          isan: "✓ เว้าได้สุภาพและฮู้เรื่องคักเลยเด้อ!",
          north: "✓ อู้ได้สุภาพและเข้าใจ๋ง่ายแต๊ๆ เน้อ!",
          south: "✓ แหลงได้สุภาพและรู้เรื่องดีเลยนะ!"
        });

    rp.turnIndex = nextTurnIdx;
    if (finished) {
      rp.active = false;
      var score = Math.max(7, 10 - rp.trapHits);
      var closingOutro = byLang(lang, {
        th: "• ทดสอบพิมพ์คุยรอบใหม่หรือเปลี่ยนสถานการณ์ได้เลยครับ!",
        isan: "• ลองพิมพ์คุยรอบใหม่หรือเปลี่ยนสถานการณ์ได้เลยเด้อ!",
        north: "• ลองปิมอู้รอบใหม่หรือเปลี่ยนสถานการณ์ได้เลยเน้อ!",
        south: "• ลองพิมพ์แหลงรอบใหม่หรือเปลี่ยนสถานการณ์ได้เลยนะต๊ะ!"
      });
      var closingReply =
        sc.npcRole + ": \"" + sc.closingEn + "\"\n\n" +
        coachNote + "\n\n" +
        "🏁 สรุปผลการซ้อมบทบาท " + sc.title + " (+5 XP)\n" +
        "• คะแนนสื่อสาร: " + score + " / 10\n" +
        closingOutro;
      return {
        roleplayState: rp,
        reply: closingReply,
        englishHighlight: sc.closingEn,
        hints: [],
        finished: true
      };
    }

    var nextT = sc.turns[nextTurnIdx];
    var replyText =
      coachNote + "\n\n" +
      "(เทิร์น " + (nextTurnIdx + 1) + "/" + sc.turns.length + ") " + sc.npcRole + ": \"" + nextT.npcEn + "\"\n(" + nextT.npcTh + ")";
    return {
      roleplayState: rp,
      reply: replyText,
      englishHighlight: nextT.npcEn,
      hints: nextT.hints,
      finished: false
    };
  }

  window.BAKLAE_AI_TUTOR = {
    getConfig: getConfig,
    setConfig: setConfig,
    clearConfigKeys: clearConfigKeys,
    isLiveAiReady: isLiveAiReady,
    askTutor: askTutor,
    testConnection: testConnection,
    extractEnglishSentenceForSpeech: extractEnglishSentenceForSpeech,
    ROLEPLAY_SCENARIOS: ROLEPLAY_SCENARIOS,
    startRoleplay: startRoleplay,
    advanceRoleplay: advanceRoleplay
  };
})();
