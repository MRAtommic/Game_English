/* ==========================================================================
   Baklae My Scripts & Presentation Coach Studio (v130)
   - Strictly isolated per account key (guest / Google UID — zero cross-account mixing)
   - Add / Edit / Delete personal English or Chinese scripts & dialogues
   - Smart paste auto-splitter (paragraphs -> lines/sentences + Speaker: labels)
   - Line-by-Line OR Full Presentation Run rehearsal modes
   - Teleprompter memory modes: Full / First-Words Hint / Blind Memorization
   - Simultaneous MediaRecorder audio playback + Continuous SpeechRecognition
   - True DP/LCS word-by-word alignment, WPM pacing analysis & tap-to-hear missed words
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_PREFIX = "baklae_my_scripts_v1::";
  var PREFS_KEY = "baklae_ms_display_prefs_v1";

  var hooks = {
    showView: function () {},
    goHome: function () {},
    getTargetLang: function () { return "en"; },
    getAccountKey: function () { return "guest"; },
    getAccountLabel: function () { return "ผู้เรียน (Guest)"; },
    awardXp: function () {},
    showToast: function () {}
  };

  function loadDisplayPrefs() {
    try {
      var raw = localStorage.getItem(PREFS_KEY);
      var p = raw ? JSON.parse(raw) : {};
      return {
        showReadingTh: p.showReadingTh !== false,
        showMeaningTh: p.showMeaningTh !== false,
        micMode: p.micMode === "check" ? "check" : "both"
      };
    } catch (e) {
      return { showReadingTh: true, showMeaningTh: true, micMode: "both" };
    }
  }

  function saveDisplayPrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({
        showReadingTh: Boolean(showReadingTh),
        showMeaningTh: Boolean(showMeaningTh),
        micMode: captureMode === "check" ? "check" : "both"
      }));
    } catch (e) {}
  }

  var initPrefs = loadDisplayPrefs();

  // UI state
  var mode = "hub"; // hub | editor | practice
  var activeScriptId = null;
  var editingScriptId = null;
  var editorDraft = null;
  var practiceMode = "line"; // line | full
  var memoryMode = "full"; // full | hint | blind
  var showReadingTh = initPrefs.showReadingTh;
  var showMeaningTh = initPrefs.showMeaningTh;
  var curLineIdx = 0;
  var playbackRate = 1.0;
  var pendingDeleteId = null;
  var selectedSpan = null; // { start, end, text, readingTh }
  var tappedWordInfo = null; // { word, readingTh, meaningTh }
  var isTranslating = false;
  var pickSpanMode = false;
  var pickSpanStartIdx = -1;
  var optionsOpen = false;

  // Live recording & recognition state
  var isMobileDevice = /Android|iPhone|iPad|iPod/i.test((typeof navigator !== "undefined" && navigator.userAgent) || "");
  var captureMode = initPrefs.micMode || "both"; // both = record own voice + compare | check = SR only (no mic conflict)
  var isRecording = false;
  var isFinalizing = false;
  var recStartMs = 0;
  var recTimerId = 0;
  var finalizeTimerId = 0;
  var mediaStartDelayId = 0;
  var srRestartTimerId = 0;
  var mediaStream = null;
  var mediaRecorder = null;
  var audioCtx = null;
  var micAnalyser = null;
  var micLevelData = null;
  var audioChunks = [];
  var lastRecordingUrl = "";
  var lastRecordingExt = "webm";
  var recognition = null;
  var committedTranscript = "";
  var sessionFinalTranscript = "";
  var interimTranscript = "";
  var lastSrError = "";
  var srHasStarted = false;
  var srAudioActive = false;
  var srSpeechActive = false;
  var srResultCount = 0;
  var noSpeechCount = 0;
  var lastResultAt = 0;
  var lastLiveCombined = "";
  var lastLiveMatchPct = 0;
  var firstVoiceDetectedMs = 0;
  var autoHealedToCheckOnly = false;
  var srStatusNote = "";
  var mediaStartedForSession = false;
  var sessionFinalized = false;
  var effectiveRecLang = "en";
  var lastAnalysis = null;
  var manualStopRequested = false;
  var activeScriptRef = null;
  var speakHighlightTimer = 0;

  function $(id) { return document.getElementById(id); }

  function getAudio() { return window.LINGO_AUDIO || null; }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getStorageKey() {
    var acc = (hooks && typeof hooks.getAccountKey === "function" ? hooks.getAccountKey() : "guest") || "guest";
    return STORAGE_PREFIX + String(acc).trim();
  }

  function loadScripts() {
    try {
      var raw = localStorage.getItem(getStorageKey());
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveScripts(list) {
    try {
      localStorage.setItem(getStorageKey(), JSON.stringify(Array.isArray(list) ? list : []));
    } catch (e) {}
  }

  function findScript(id) {
    var list = loadScripts();
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id) return list[i];
    }
    return null;
  }

  function updateScript(updated) {
    var list = loadScripts();
    var replaced = false;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === updated.id) {
        list[i] = updated;
        replaced = true;
        break;
      }
    }
    if (!replaced) list.unshift(updated);
    saveScripts(list);
  }

  function deleteScriptById(id) {
    var list = loadScripts().filter(function (s) { return s && s.id !== id; });
    saveScripts(list);
  }

  // ---------------- Smart Text Splitting (Paragraph / Dialogue -> Practice Lines) ----------------
  function splitRawTextToLines(rawText) {
    var text = String(rawText || "").replace(/\r\n/g, "\n").trim();
    if (!text) return [];
    var rawLines = text.split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
    var out = [];

    rawLines.forEach(function (ln) {
      var speaker = "";
      var body = ln;
      // Detect optional dialogue prefix e.g. "Me: Hello" or "A: Good morning"
      var spMatch = ln.match(/^([A-Za-z0-9\u0E00-\u0E7F\u4E00-\u9FFF _-]{1,22})[:：]\s*(.+)$/);
      if (spMatch && spMatch[2]) {
        speaker = spMatch[1].trim();
        body = spMatch[2].trim();
      }
      // If a single line is very long (>140 chars or >2 sentences), split cleanly by sentence boundaries
      if (body.length > 140) {
        var sentences = body.match(/[^.!?。！？]+[.!?。！？]+|[^.!?。！？]+$/g) || [body];
        var buf = "";
        sentences.forEach(function (sent) {
          var s = sent.trim();
          if (!s) return;
          if (buf && (buf.length + s.length) > 130) {
            out.push({ speaker: speaker, text: buf.trim(), readingTh: "", noteTh: "" });
            buf = s;
          } else {
            buf = buf ? (buf + " " + s) : s;
          }
        });
        if (buf.trim()) out.push({ speaker: speaker, text: buf.trim(), readingTh: "", noteTh: "" });
      } else {
        out.push({ speaker: speaker, text: body, readingTh: "", noteTh: "" });
      }
    });
    return out;
  }

  // ---------------- Auto Thai Phonetic & Dictionary Lookup Engine ----------------
  var BUILTIN_EN_PHONETICS = {
    "a": "อะ", "an": "แอน", "the": "เดอะ", "i": "ไอ", "you": "ยู", "we": "วี", "they": "เดย์",
    "he": "ฮี", "she": "ชี", "it": "อิท", "me": "มี", "us": "อัส", "them": "เด็ม", "him": "ฮิม", "her": "เฮอร์",
    "my": "มาย", "your": "ยัวร์", "our": "อาว-เออร์", "their": "แดร์", "his": "ฮิส", "its": "อิทส์",
    "this": "ดิส", "that": "แดท", "these": "ดีส", "those": "โดส", "here": "เฮียร์", "there": "แดร์",
    "is": "อิส", "am": "แอม", "are": "อาร์", "was": "วอส", "were": "เวอ", "be": "บี", "been": "บีน", "being": "บี-อิ้ง",
    "have": "แฮฟ", "has": "แฮส", "had": "แฮด", "do": "ดู", "does": "ดาส", "did": "ดิด", "done": "ดัน",
    "will": "วิล", "would": "วูด", "can": "แคน", "could": "คูด", "should": "ชูด", "must": "มัสต์", "may": "เมย์", "might": "ไมท์",
    "i'm": "ไอม์", "you're": "ยัวร์", "we're": "เวียร์", "they're": "แดร์", "it's": "อิทส์", "that's": "แดทส์",
    "don't": "โดนท์", "doesn't": "ดาซ-ซึนท์", "didn't": "ดิด-ดึนท์", "can't": "แคนท์", "won't": "โวนท์", "let's": "เลทส์",
    "i'd": "ไอด์", "i'll": "ไอล์", "i've": "ไอฟ์", "we'll": "วีล", "we've": "วีฟ",
    "and": "แอนด์", "or": "ออร์", "but": "บัท", "so": "โซ", "because": "บี-คอส", "if": "อิฟ", "when": "เว็น", "while": "ไวล์",
    "in": "อิน", "on": "ออน", "at": "แอท", "to": "ทู", "for": "ฟอร์", "from": "ฟรอม", "with": "วิธ", "without": "วิธ-เอาท์",
    "of": "ออฟ", "about": "อะ-เบาท์", "into": "อิน-ทู", "over": "โอ-เวอร์", "under": "อัน-เดอร์", "by": "บาย", "as": "แอส",
    "not": "นอท", "no": "โน", "yes": "เยส", "all": "ออล", "some": "ซัม", "any": "เอ-นี", "many": "เม-นี", "much": "มัช",
    "more": "มอร์", "most": "โมสต์", "very": "เว-รี", "really": "เรียล-ลี", "just": "จัสต์", "only": "โอน-ลี", "also": "ออล-โซ",
    "good": "กูด", "morning": "มอร์-นิ่ง", "afternoon": "อาฟ-เทอร์-นูน", "evening": "อีฟ-นิ่ง", "hello": "เฮล-โล", "hi": "ไฮ",
    "everyone": "เอฟ-วรี-วัน", "everybody": "เอฟ-วรี-บอ-ดี", "ladies": "เล-ดีส์", "gentlemen": "เจน-เทิล-เมน",
    "thank": "แธงก์", "thanks": "แธงกส์", "welcome": "เวล-คัม", "today": "ทู-เดย์", "tonight": "ทู-ไนท์", "tomorrow": "ทู-มอ-โรว์",
    "like": "ไลก์", "love": "เลิฟ", "want": "วอนท์", "wanted": "วอน-เท็ด", "need": "นีด", "know": "โนว์", "think": "ธิงก์",
    "present": "พรี-เซนต์", "presentation": "พรี-เซน-เท-ชั่น", "topic": "ทอป-ปิก", "project": "โพร-เจกต์", "main": "เมน",
    "share": "แชร์", "show": "โชว์", "talk": "ทอล์ก", "speak": "สปีก", "tell": "เทล", "explain": "เอ็กซ์-เพลน", "introduce": "อิน-โทร-ดิวซ์",
    "introduction": "อิน-โทร-ดัก-ชั่น", "overview": "โอ-เวอร์-วิว", "summary": "ซัม-มะ-รี", "conclusion": "คอน-คลู-ชั่น",
    "first": "เฟิร์สต์", "firstly": "เฟิร์สต์-ลี", "second": "เซก-เคินด์", "secondly": "เซก-เคินด์-ลี", "third": "เธิร์ด", "finally": "ไฟ-แนล-ลี",
    "next": "เน็กซ์", "then": "เด็น", "now": "นาว", "however": "ฮาว-เอฟ-เวอร์", "therefore": "แดร์-ฟอร์", "moreover": "มอร์-โอ-เวอร์",
    "one": "วัน", "two": "ทู", "three": "ธรี", "four": "โฟร์", "five": "ไฟฟ์", "six": "ซิกซ์", "seven": "เซฟ-เวิน", "eight": "เอท", "nine": "ไนน์", "ten": "เท็น",
    "key": "คีย์", "point": "พอยท์", "points": "พอยท์ส", "idea": "ไอ-เดีย", "ideas": "ไอ-เดียส์", "finding": "ไฟน์-ดิ้ง", "findings": "ไฟน์-ดิ้งส์",
    "take": "เทก", "look": "ลุก", "see": "ซี", "make": "เมก", "give": "กิฟ", "get": "เก็ท", "go": "โก", "come": "คัม", "use": "ยูส", "work": "เวิร์ก",
    "problem": "พรอบ-เบลิม", "problems": "พรอบ-เบลิมส์", "solution": "โซ-ลู-ชั่น", "solve": "ซอล์ฟ", "result": "รี-ซัลท์", "results": "รี-ซัลท์ส",
    "reason": "รี-ซึน", "why": "วาย", "what": "วอท", "who": "ฮู", "where": "แวร์", "how": "ฮาว", "which": "วิช",
    "matter": "แมท-เทอร์", "matters": "แมท-เทอร์ส", "important": "อิม-พอร์-แทนต์", "special": "สเป-เชียล", "example": "เอ็กซ์-แซม-เพิล",
    "attention": "อะ-เทน-ชั่น", "question": "เควส-ชั่น", "questions": "เควส-ชั่นส์", "answer": "แอน-เซอร์", "happy": "แฮป-ปี้", "glad": "แกลด",
    "please": "พลีส", "feel": "ฟีล", "free": "ฟรี", "ask": "อาสก์", "listen": "ลิส-ซึน", "listening": "ลิส-ซึน-นิ่ง",
    "data": "เด-ต้า", "research": "รี-เสิร์ช", "study": "สตัด-ดี", "team": "ทีม", "group": "กรุ๊ป", "company": "คัม-พะ-นี",
    "business": "บิส-เนส", "market": "มาร์-เก็ท", "customer": "คัส-โท-เมอร์", "customers": "คัส-โท-เมอร์ส", "product": "พรอ-ดักท์",
    "service": "เซอร์-วิส", "system": "ซิส-เท็ม", "design": "ดี-ไซน์", "technology": "เทค-โน-โล-จี", "future": "ฟิว-เจอร์",
    "world": "เวิลด์", "people": "พี-เพิล", "time": "ไทม์", "year": "เยียร์", "years": "เยียร์ส", "day": "เดย์", "life": "ไลฟ์",
    "help": "เฮลป์", "helps": "เฮลป์ส", "improve": "อิม-พรูฟ", "better": "เบท-เทอร์", "best": "เบสต์", "new": "นิว", "great": "เกรท",
    "different": "ดิฟ-เฟอ-เรนท์", "same": "เซม", "big": "บิ๊ก", "small": "สมอลล์", "high": "ไฮ", "low": "โลว์", "fast": "ฟาสต์", "easy": "อี-ซี่",
    "experience": "เอ็กซ์-พี-เรียนซ์", "environment": "เอน-ไว-รอน-เมนต์", "development": "ดี-เวล-ลอป-เมนต์", "information": "อิน-ฟอร์-เม-ชั่น",
    "education": "เอด-ดู-เค-ชั่น", "student": "สทิว-เดนท์", "students": "สทิว-เดนท์ส", "teacher": "ทีช-เชอร์", "class": "คลาส",
    "english": "อิง-ลิช", "thai": "ไทย", "thailand": "ไทย-แลนด์", "chinese": "ไช-นีส", "language": "แลง-เกวจ", "communication": "คอม-มิว-นิ-เค-ชั่น",
    "begin": "บี-กิน", "start": "สตาร์ท", "end": "เอนด์", "finish": "ฟิน-นิช", "move": "มูฟ", "slide": "สไลด์", "part": "พาร์ท",
    "focus": "โฟ-กัส", "goal": "โกล", "plan": "แพลน", "step": "สเต็ป", "steps": "สเต็ปส์", "way": "เวย์", "ways": "เวย์ส",
    "benefit": "เบ-เน-ฟิท", "benefits": "เบ-เน-ฟิทส์", "challenge": "แชล-เลนจ์", "opportunity": "ออพ-พอร์-ทู-นิ-ตี้",
    "percent": "เปอร์-เซ็นต์", "number": "นัม-เบอร์", "growth": "โกรธ", "change": "เชนจ์", "create": "ครี-เอท", "build": "บิลด์",
    "learn": "เลิร์น", "learning": "เลิร์น-นิ่ง", "practice": "แพรก-ทิส", "speaking": "สปีก-กิ้ง", "understand": "อัน-เดอร์-สแตนด์",
    "believe": "บี-ลีฟ", "hope": "โฮป", "enjoy": "เอน-จอย", "together": "ทู-เก็ต-เดอร์", "everyone's": "เอฟ-วรี-วันส์"
  };

  var dictCache = null;

  function buildAppVocabDict() {
    if (dictCache) return dictCache;
    var enMap = {};
    var zhMap = {};
    var data = window.LINGO_DATA || {};
    function ingestCats(cats, targetMap, isZh) {
      if (!Array.isArray(cats)) return;
      cats.forEach(function (cat) {
        var levels = (cat && cat.levels) || {};
        Object.keys(levels).forEach(function (lv) {
          var arr = levels[lv];
          if (!Array.isArray(arr)) return;
          arr.forEach(function (item) {
            if (!item || !item.word) return;
            var key = isZh ? String(item.word).trim() : normalizeEnWord(item.word);
            if (!key || targetMap[key]) return;
            targetMap[key] = {
              phoneticTh: item.phoneticTh || "",
              pinyin: item.pinyin || "",
              meaningTh: item.meaningTh || ""
            };
          });
        });
      });
    }
    ingestCats(data.categories, enMap, false);
    if (data.zh) ingestCats(data.zh.categories, zhMap, true);
    dictCache = { en: enMap, zh: zhMap };
    return dictCache;
  }

  function ruleBasedEnToThai(word) {
    var w = normalizeEnWord(word).replace(/'/g, "");
    if (!w) return "";
    if (/^\d+$/.test(w)) return w;
    // Strip common inflections and look up stem first
    var d = buildAppVocabDict().en;
    if (w.length > 4) {
      var stems = [];
      if (w.endsWith("ing")) stems.push([w.slice(0, -3), "อิ้ง"], [w.slice(0, -3) + "e", "อิ้ง"]);
      if (w.endsWith("ies")) stems.push([w.slice(0, -3) + "y", "ส์"]);
      if (w.endsWith("ed")) stems.push([w.slice(0, -2), "ด"], [w.slice(0, -1), "ด"]);
      if (w.endsWith("s") && !w.endsWith("ss")) stems.push([w.slice(0, -1), "ส์"]);
      if (w.endsWith("ly")) stems.push([w.slice(0, -2), "-ลี่"]);
      for (var si = 0; si < stems.length; si++) {
        var st = stems[si][0], suf = stems[si][1];
        var hit = BUILTIN_EN_PHONETICS[st] || (d[st] && d[st].phoneticTh);
        if (hit) return hit + (suf.charAt(0) === "-" ? suf : suf);
      }
    }

    // Readable syllable-aware grapheme transliteration fallback for unknown English words
    var s = w;
    var suffixTh = "";
    var suffixRules = [
      [/tion$/, "-ชั่น"], [/sion$/, "-ชั่น"], [/ment$/, "-เมนต์"], [/ness$/, "-เนส"],
      [/able$/, "-เอ-เบิล"], [/ible$/, "-อิ-เบิล"], [/ful$/, "-ฟูล"], [/less$/, "-เลส"],
      [/ous$/, "-อัส"], [/ive$/, "-อีฟ"], [/ity$/, "-อิ-ตี้"], [/ize$/, "-ไอซ์"],
      [/ing$/, "-อิ้ง"], [/ght$/, "ท์"], [/ck$/, "ก"], [/sh$/, "ช"], [/ch$/, "ช"], [/th$/, "ธ"]
    ];
    for (var ri = 0; ri < suffixRules.length; ri++) {
      if (s.length > 4 && suffixRules[ri][0].test(s)) {
        s = s.replace(suffixRules[ri][0], "");
        suffixTh = suffixRules[ri][1] + suffixTh;
        break;
      }
    }

    var map = [
      ["ph", "ฟ"], ["sh", "ช"], ["ch", "ช"], ["th", "ท"], ["wh", "ว"], ["qu", "คว"], ["ck", "ก"], ["ng", "ง"],
      ["ee", "อี"], ["ea", "อี"], ["oo", "อู"], ["ai", "เอ"], ["ay", "เอ"], ["oi", "ออย"], ["oy", "ออย"],
      ["ou", "เอา"], ["ow", "เอา"], ["au", "ออ"], ["aw", "ออ"], ["ar", "อาร์"], ["er", "เออร์"], ["ir", "เออร์"], ["ur", "เออร์"], ["or", "ออร์"],
      ["a", "แอะ"], ["e", "เอะ"], ["i", "อิ"], ["o", "ออ"], ["u", "อั"], ["y", "อี"],
      ["b", "บ"], ["c", "ค"], ["d", "ด"], ["f", "ฟ"], ["g", "ก"], ["h", "ฮ"], ["j", "จ"], ["k", "ค"], ["l", "ล"],
      ["m", "ม"], ["n", "น"], ["p", "พ"], ["q", "ค"], ["r", "ร"], ["s", "ส"], ["t", "ท"], ["v", "ว"], ["w", "ว"], ["x", "กซ์"], ["z", "ซ"]
    ];
    var out = "";
    var pos = 0;
    while (pos < s.length) {
      var matched = false;
      for (var mi = 0; mi < map.length; mi++) {
        var pat = map[mi][0];
        if (s.slice(pos, pos + pat.length) === pat) {
          out += map[mi][1];
          pos += pat.length;
          matched = true;
          break;
        }
      }
      if (!matched) pos += 1;
    }
    return (out + suffixTh).replace(/^-+/, "") || word;
  }

  function lookupWordInfo(word, lang) {
    var dict = buildAppVocabDict();
    if (lang === "zh") {
      var z = dict.zh[String(word || "").trim()];
      if (z) return { readingTh: (z.phoneticTh || z.pinyin || ""), meaningTh: z.meaningTh || "" };
      return { readingTh: "", meaningTh: "" };
    }
    var norm = normalizeEnWord(word);
    if (!norm) return { readingTh: "", meaningTh: "" };
    var fromBuilt = BUILTIN_EN_PHONETICS[norm];
    var fromDict = dict.en[norm];
    var reading = fromBuilt || (fromDict && fromDict.phoneticTh) || ruleBasedEnToThai(norm);
    var meaning = (fromDict && fromDict.meaningTh) || "";
    return { readingTh: reading, meaningTh: meaning };
  }

  function autoGenerateThaiReading(text, lang) {
    var str = String(text || "").trim();
    if (!str) return "";
    if (lang === "zh") {
      // Greedy longest-match against 360-word HSK dictionary (max len 4)
      var zhMap = buildAppVocabDict().zh;
      var outZh = [];
      var i = 0;
      while (i < str.length) {
        if (!/[\u4E00-\u9FFF]/.test(str[i])) { i++; continue; }
        var found = null;
        for (var len = Math.min(4, str.length - i); len >= 1; len--) {
          var sub = str.slice(i, i + len);
          if (zhMap[sub] && (zhMap[sub].phoneticTh || zhMap[sub].pinyin)) {
            found = zhMap[sub].phoneticTh || zhMap[sub].pinyin;
            i += len;
            break;
          }
        }
        if (found) outZh.push(found);
        else i += 1;
      }
      return outZh.join(" · ");
    }
    var tokens = tokenizeTarget(str, "en");
    return tokens.map(function (t) { return lookupWordInfo(t.speak, "en").readingTh; }).filter(Boolean).join(" ");
  }

  function getLineThaiReading(line, lang) {
    if (!line) return "";
    if (line.readingTh && line.readingTh.trim()) return line.readingTh.trim();
    return autoGenerateThaiReading(line.text, lang);
  }

  function translateTextToThai(text, lang) {
    var clean = String(text || "").trim();
    if (!clean) return Promise.resolve("");
    var pair = lang === "zh" ? "zh-CN|th" : "en|th";
    var endpoint = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(clean.slice(0, 480)) + "&langpair=" + encodeURIComponent(pair);
    if (typeof fetch !== "function") return Promise.resolve("");
    return fetch(endpoint)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var tr = data && data.responseData && data.responseData.translatedText ? String(data.responseData.translatedText).trim() : "";
        if (!tr || tr.toUpperCase().indexOf("MYMEMORY WARNING") !== -1) return "";
        return tr;
      })
      .catch(function () { return ""; });
  }

  // ---------------- Word Tokenization & True DP/LCS Alignment ----------------
  var CONTRACTIONS = {
    "i'm": ["i", "am"], "you're": ["you", "are"], "we're": ["we", "are"], "they're": ["they", "are"],
    "he's": ["he", "is"], "she's": ["she", "is"], "it's": ["it", "is"], "that's": ["that", "is"],
    "there's": ["there", "is"], "what's": ["what", "is"], "who's": ["who", "is"], "here's": ["here", "is"],
    "i've": ["i", "have"], "you've": ["you", "have"], "we've": ["we", "have"], "they've": ["they", "have"],
    "i'll": ["i", "will"], "you'll": ["you", "will"], "we'll": ["we", "will"], "they'll": ["they", "will"],
    "he'll": ["he", "will"], "she'll": ["she", "will"], "it'll": ["it", "will"],
    "i'd": ["i", "would"], "you'd": ["you", "would"], "we'd": ["we", "would"], "they'd": ["they", "would"],
    "don't": ["do", "not"], "doesn't": ["does", "not"], "didn't": ["did", "not"],
    "can't": ["cannot"], "cannot": ["cannot"], "won't": ["will", "not"], "wouldn't": ["would", "not"],
    "shouldn't": ["should", "not"], "couldn't": ["could", "not"], "isn't": ["is", "not"],
    "aren't": ["are", "not"], "wasn't": ["was", "not"], "weren't": ["were", "not"],
    "haven't": ["have", "not"], "hasn't": ["has", "not"], "hadn't": ["had", "not"],
    "let's": ["let", "us"], "gonna": ["going", "to"], "wanna": ["want", "to"]
  };

  var NUMBER_WORD_MAP = {
    "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five",
    "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten",
    "11": "eleven", "12": "twelve", "13": "thirteen", "14": "fourteen", "15": "fifteen",
    "16": "sixteen", "17": "seventeen", "18": "eighteen", "19": "nineteen", "20": "twenty",
    "30": "thirty", "40": "forty", "50": "fifty", "60": "sixty", "70": "seventy",
    "80": "eighty", "90": "ninety", "100": "hundred", "1000": "thousand",
    "1st": "first", "2nd": "second", "3rd": "third", "4th": "fourth", "5th": "fifth",
    "6th": "sixth", "7th": "seventh", "8th": "eighth", "9th": "ninth", "10th": "tenth"
  };

  var HOMOPHONE_GROUPS = [
    ["to", "too", "two"],
    ["for", "four"],
    ["there", "their", "theyre"],
    ["here", "hear"],
    ["our", "hour"],
    ["know", "no"],
    ["right", "write"],
    ["by", "buy", "bye"],
    ["one", "won"],
    ["see", "sea"],
    ["be", "bee"],
    ["meet", "meat"],
    ["week", "weak"],
    ["son", "sun"],
    ["new", "knew"],
    ["piece", "peace"],
    ["break", "brake"],
    ["weather", "whether"]
  ];
  var HOMOPHONE_CANON = {};
  HOMOPHONE_GROUPS.forEach(function (grp) {
    var canon = grp[0];
    grp.forEach(function (w) { HOMOPHONE_CANON[w] = canon; });
  });

  var ZH_TRAD_TO_SIMP = {
    "這": "这", "個": "个", "們": "们", "說": "说", "話": "话", "語": "语",
    "學": "学", "習": "习", "國": "国", "時": "时", "間": "间", "會": "会",
    "來": "来", "去": "去", "開": "开", "關": "关", "愛": "爱", "謝": "谢",
    "請": "请", "對": "对", "錯": "错", "歡": "欢", "迎": "迎", "聽": "听",
    "問": "问", "題": "题", "點": "点", "錢": "钱", "東": "东", "西": "西",
    "樣": "样", "動": "动", "進": "进", "後": "后", "裡": "里", "現": "现"
  };

  function canonicalEnToken(w) {
    var s = String(w || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!s) return "";
    if (NUMBER_WORD_MAP[s]) s = NUMBER_WORD_MAP[s];
    if (HOMOPHONE_CANON[s]) s = HOMOPHONE_CANON[s];
    return s;
  }

  function canonicalZhChar(c) {
    var ch = String(c || "").toLowerCase();
    return ZH_TRAD_TO_SIMP[ch] || ch;
  }

  function detectEffectiveLang(targetText, declaredLang) {
    var str = String(targetText || "").trim();
    if (!str) return declaredLang === "zh" ? "zh" : "en";
    var zhCount = (str.match(/[\u4E00-\u9FFF]/g) || []).length;
    var enWords = (str.match(/[A-Za-z]+/g) || []).length;
    if (declaredLang === "zh" && zhCount === 0 && enWords >= 3) return "en";
    if (declaredLang !== "zh" && zhCount >= 2 && enWords === 0) return "zh";
    return declaredLang === "zh" ? "zh" : "en";
  }

  function normalizeEnWord(w) {
    return String(w || "")
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "");
  }

  function tokenizeTarget(text, lang) {
    var str = String(text || "").trim();
    if (!str) return [];
    if (lang === "zh") {
      var chars = str.match(/[\u4E00-\u9FFF]|[A-Za-z0-9]+/g) || [];
      return chars.map(function (c) {
        return { display: c, norm: canonicalZhChar(c), speak: c };
      });
    }
    var raw = str.split(/\s+/).filter(Boolean);
    var tokens = [];
    raw.forEach(function (r) {
      // Split hyphenated or slashed compounds like "well-known" or "24/7" into matchable tokens
      if (/[-\/—–]/.test(r) && !/^[-—–]+$/.test(r)) {
        var parts = r.split(/[-\/—–]+/).filter(Boolean);
        if (parts.length > 1) {
          parts.forEach(function (p) {
            var cp = normalizeEnWord(p);
            if (!cp) return;
            tokens.push({ display: p, norm: cp, speak: cp });
          });
          return;
        }
      }
      var clean = normalizeEnWord(r);
      if (!clean) return;
      tokens.push({ display: r, norm: clean, speak: clean });
    });
    return tokens;
  }

  function expandNormList(tokens, lang) {
    if (lang === "zh") {
      return tokens.map(function (t, i) { return { norm: canonicalZhChar(t.norm), srcIdx: i }; });
    }
    var out = [];
    tokens.forEach(function (t, i) {
      var exp = CONTRACTIONS[t.norm];
      if (exp) {
        exp.forEach(function (sub) { out.push({ norm: canonicalEnToken(sub), srcIdx: i }); });
      } else {
        out.push({ norm: canonicalEnToken(t.norm), srcIdx: i });
      }
    });
    return out;
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var prev = new Array(n + 1);
    var cur = new Array(n + 1);
    for (var j = 0; j <= n; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      cur[0] = i;
      for (var k = 1; k <= n; k++) {
        var cost = a.charCodeAt(i - 1) === b.charCodeAt(k - 1) ? 0 : 1;
        cur[k] = Math.min(prev[k] + 1, cur[k - 1] + 1, prev[k - 1] + cost);
      }
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[n];
  }

  function wordsCloseMatch(a, b, lang) {
    if (!a || !b) return false;
    if (a === b) return true;
    if (lang === "zh") return canonicalZhChar(a) === canonicalZhChar(b);
    var ca = canonicalEnToken(a);
    var cb = canonicalEnToken(b);
    if (ca && cb && ca === cb) return true;
    // Allow tiny ASR spelling slip on words >= 4 chars (plural -s/-ed or Levenshtein <= 1)
    if (ca.length >= 4 && cb.length >= 4) {
      if (ca + "s" === cb || cb + "s" === ca || ca + "ed" === cb || cb + "ed" === ca) {
        return true;
      }
      if (Math.abs(ca.length - cb.length) <= 1 && levenshtein(ca, cb) <= 1) {
        return true;
      }
    }
    return false;
  }

  function analyzeSpeech(targetText, spokenText, lang, durationSec) {
    var targetTokens = tokenizeTarget(targetText, lang);
    var spokenTokens = tokenizeTarget(spokenText, lang);
    if (!targetTokens.length) {
      return { pct: 0, matched: 0, total: 0, wpm: 0, durationSec: durationSec || 0, chips: [], spoken: spokenText || "" };
    }

    var tExp = expandNormList(targetTokens, lang);
    var sExp = expandNormList(spokenTokens, lang);
    var m = tExp.length, n = sExp.length;

    // DP LCS alignment (guard huge speeches > 600 words with sliding window match)
    var matchedSrc = {};
    if (m * n <= 250000) {
      var dp = new Array(m + 1);
      for (var i = 0; i <= m; i++) dp[i] = new Uint16Array(n + 1);
      for (var r = 1; r <= m; r++) {
        for (var c = 1; c <= n; c++) {
          if (wordsCloseMatch(tExp[r - 1].norm, sExp[c - 1].norm, lang)) {
            dp[r][c] = dp[r - 1][c - 1] + 1;
          } else {
            dp[r][c] = dp[r - 1][c] >= dp[r][c - 1] ? dp[r - 1][c] : dp[r][c - 1];
          }
        }
      }
      // Backtrack matched indices
      var ri = m, ci = n;
      var srcHitCount = {};
      var srcNeedCount = {};
      for (var x = 0; x < m; x++) srcNeedCount[tExp[x].srcIdx] = (srcNeedCount[tExp[x].srcIdx] || 0) + 1;
      while (ri > 0 && ci > 0) {
        if (wordsCloseMatch(tExp[ri - 1].norm, sExp[ci - 1].norm, lang)) {
          var sIdx = tExp[ri - 1].srcIdx;
          srcHitCount[sIdx] = (srcHitCount[sIdx] || 0) + 1;
          ri--; ci--;
        } else if (dp[ri - 1][ci] >= dp[ri][ci - 1]) {
          ri--;
        } else {
          ci--;
        }
      }
      Object.keys(srcNeedCount).forEach(function (k) {
        if ((srcHitCount[k] || 0) >= srcNeedCount[k]) matchedSrc[k] = true;
      });
    } else {
      // Fast greedy window fallback for very long speeches (>500 words)
      var pos = 0;
      for (var ti = 0; ti < targetTokens.length; ti++) {
        var found = false;
        var limit = Math.min(spokenTokens.length, pos + 18);
        for (var si = pos; si < limit; si++) {
          if (wordsCloseMatch(targetTokens[ti].norm, spokenTokens[si].norm, lang)) {
            matchedSrc[ti] = true;
            pos = si + 1;
            found = true;
            break;
          }
        }
        if (!found && pos > 0 && pos < spokenTokens.length) {
          // keep pos steady so one skipped word doesn't break alignment
        }
      }
    }

    var matchedCount = 0;
    var chips = targetTokens.map(function (tok, idx) {
      var ok = Boolean(matchedSrc[idx]);
      if (ok) matchedCount += 1;
      return { display: tok.display, speak: tok.speak, ok: ok };
    });

    var pct = Math.round((matchedCount / targetTokens.length) * 100);
    var sec = durationSec > 0 ? Math.max(1, Math.round(durationSec)) : 0;
    var spokenCount = spokenTokens.length;
    var wpm = (sec > 0 && spokenCount > 0) ? Math.round((spokenCount / sec) * 60) : 0;

    return {
      pct: pct,
      matched: matchedCount,
      total: targetTokens.length,
      wpm: wpm,
      durationSec: sec,
      chips: chips,
      spoken: String(spokenText || "").trim()
    };
  }

  function formatHintText(text, lang) {
    var str = String(text || "").trim();
    if (!str) return "";
    if (lang === "zh") {
      if (str.length <= 3) return str.slice(0, 1) + " _____";
      return str.slice(0, 2) + " " + str.slice(2).replace(/[\u4E00-\u9FFF]/g, "＿");
    }
    var words = str.split(/\s+/);
    if (words.length <= 2) return words[0] + " ____";
    return words.slice(0, 2).join(" ") + " " + words.slice(2).map(function (w) {
      var punct = w.match(/[.!?,;:]+$/);
      return "____" + (punct ? punct[0] : "");
    }).join(" ");
  }

  function formatSec(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var mm = String(Math.floor(s / 60)).padStart(2, "0");
    var ss = String(s % 60).padStart(2, "0");
    return mm + ":" + ss;
  }

  // ---------------- Stop & Cleanup ----------------
  function cleanupAudioMeter() {
    micAnalyser = null;
    micLevelData = null;
    if (audioCtx) {
      var ctxRef = audioCtx;
      audioCtx = null;
      try { ctxRef.close(); } catch (e) {}
    }
  }

  function stopMediaOnly(onStopped) {
    cleanupAudioMeter();
    var hasActiveMr = mediaRecorder && mediaRecorder.state !== "inactive";
    if (hasActiveMr) {
      if (typeof onStopped === "function") {
        var prevOnStop = mediaRecorder.onstop;
        var called = false;
        var doneOnce = function () {
          if (called) return;
          called = true;
          onStopped();
        };
        mediaRecorder.onstop = function (ev) {
          if (typeof prevOnStop === "function") prevOnStop.call(this, ev);
          doneOnce();
        };
        setTimeout(doneOnce, 450);
      }
      try { mediaRecorder.stop(); } catch (e) {
        if (typeof onStopped === "function") onStopped();
      }
    } else if (typeof onStopped === "function") {
      onStopped();
    }
    if (mediaStream) {
      try {
        mediaStream.getTracks().forEach(function (tr) { tr.stop(); });
      } catch (e) {}
      mediaStream = null;
    }
  }

  function stopRecordingOnly() {
    manualStopRequested = true;
    isRecording = false;
    isFinalizing = false;
    if (recTimerId) { clearInterval(recTimerId); recTimerId = 0; }
    if (finalizeTimerId) { clearTimeout(finalizeTimerId); finalizeTimerId = 0; }
    if (mediaStartDelayId) { clearTimeout(mediaStartDelayId); mediaStartDelayId = 0; }
    if (srRestartTimerId) { clearTimeout(srRestartTimerId); srRestartTimerId = 0; }
    if (recognition) {
      var rRef = recognition;
      recognition = null;
      try { rRef.onend = null; rRef.onerror = null; rRef.onresult = null; rRef.onstart = null; rRef.onaudiostart = null; rRef.onspeechstart = null; rRef.abort(); } catch (e) {
        try { rRef.stop(); } catch (e2) {}
      }
    }
    stopMediaOnly();
  }

  function revokeLastRecording() {
    if (lastRecordingUrl) {
      try { URL.revokeObjectURL(lastRecordingUrl); } catch (e) {}
      lastRecordingUrl = "";
    }
  }

  function stopAll() {
    stopRecordingOnly();
    var audio = getAudio();
    if (audio && typeof audio.stopSpeaking === "function") audio.stopSpeaking();
    if (audio && typeof audio.stopListening === "function") audio.stopListening();
  }

  // ---------------- Audio Playback of Native Model ----------------
  function playNativeModel(script) {
    var audio = getAudio();
    if (!audio || !script) return;
    audio.stopSpeaking();
    var slow = playbackRate < 0.9;
    var isZh = script.lang === "zh";

    if (practiceMode === "line") {
      var ln = script.lines[curLineIdx];
      if (!ln) return;
      if (isZh && typeof audio.speakChinese === "function") audio.speakChinese(ln.text, slow);
      else if (typeof audio.speakEnglish === "function") audio.speakEnglish(ln.text, slow);
      return;
    }

    // Full Run: speak every line sequentially without cutting off!
    if (typeof audio.speakSequence === "function") {
      var seq = script.lines.map(function (ln) {
        return { text: ln.text, lang: isZh ? "zh" : "en", slow: slow };
      });
      audio.speakSequence(seq, { pauseMs: 420 });
    } else {
      var joined = script.lines.map(function (l) { return l.text; }).join(" ");
      if (isZh && typeof audio.speakChinese === "function") audio.speakChinese(joined, slow);
      else if (typeof audio.speakEnglish === "function") audio.speakEnglish(joined, slow);
    }
  }

  // ---------------- Start / Finish Simultaneous Recording + Speech Recognition ----------------
  function getActiveTargetText(script) {
    if (!script || !script.lines || !script.lines.length) return "";
    if (practiceMode === "line") {
      var ln = script.lines[curLineIdx];
      return ln ? ln.text : "";
    }
    return script.lines.map(function (l) { return l.text; }).join(" ");
  }

  function speakSingleUnit(text, lang, slow) {
    var audio = getAudio();
    if (!audio || !text) return;
    if (typeof audio.stopSpeaking === "function") audio.stopSpeaking();
    if (lang === "zh" && typeof audio.speakChinese === "function") audio.speakChinese(text, Boolean(slow));
    else if (typeof audio.speakEnglish === "function") audio.speakEnglish(text, Boolean(slow));
  }

  function renderInteractiveWordsHtml(text, lang, startWidx) {
    var tokens = tokenizeTarget(text, lang);
    if (!tokens.length) return escapeHtml(text);
    var idx = Number(startWidx || 0);
    if (lang === "zh") {
      // Preserve punctuation while making every Hanzi/word segment tappable
      var out = "";
      var parts = String(text || "").match(/[\u4E00-\u9FFF]|[A-Za-z0-9]+|[^\u4E00-\u9FFFA-Za-z0-9]+/g) || [text];
      parts.forEach(function (part) {
        if (/^[\u4E00-\u9FFF]$|^[A-Za-z0-9]+$/.test(part)) {
          out += '<button type="button" class="ms-tap-word" data-ms-tap-word="' + escapeHtml(part) + '" data-ms-widx="' + idx + '" title="แตะเพื่อฟังคำนี้">' + escapeHtml(part) + '</button>';
          idx += 1;
        } else {
          out += '<span class="ms-tap-punct">' + escapeHtml(part) + '</span>';
        }
      });
      return out;
    }
    return tokens.map(function (tok, i) {
      return '<button type="button" class="ms-tap-word" data-ms-tap-word="' + escapeHtml(tok.speak) + '" data-ms-widx="' + (idx + i) + '" title="แตะเพื่อฟังคำนี้">' + escapeHtml(tok.display) + '</button>';
    }).join(" ");
  }

  function mergeTranscriptParts(base, next) {
    var a = String(base || "").replace(/\s+/g, " ").trim();
    var b = String(next || "").replace(/\s+/g, " ").trim();
    if (!a) return b;
    if (!b) return a;
    if (a === b) return a;
    if (a.toLowerCase().endsWith(b.toLowerCase())) return a;
    if (b.toLowerCase().startsWith(a.toLowerCase())) return b;
    // Dedupe word overlap at the seam (up to 6 words)
    var aw = a.split(" ");
    var bw = b.split(" ");
    var maxOv = Math.min(6, aw.length, bw.length);
    for (var len = maxOv; len >= 1; len--) {
      var tail = aw.slice(aw.length - len).join(" ").toLowerCase();
      var head = bw.slice(0, len).join(" ").toLowerCase();
      if (tail === head) {
        return aw.concat(bw.slice(len)).join(" ");
      }
    }
    return a + " " + b;
  }

  function getCombinedTranscript() {
    var out = mergeTranscriptParts(committedTranscript, sessionFinalTranscript);
    return mergeTranscriptParts(out, interimTranscript);
  }

  function pickBestAlternative(res, targetText, effLang) {
    if (!res || !res.length) return "";
    var bestTxt = (res[0] && res[0].transcript) ? String(res[0].transcript).trim() : "";
    if (res.length <= 1 || !targetText) return bestTxt;
    var bestScore = -1;
    var targetTokens = tokenizeTarget(targetText, effLang);
    var targetSet = {};
    targetTokens.forEach(function (t) {
      var k = effLang === "zh" ? canonicalZhChar(t.norm) : canonicalEnToken(t.norm);
      if (k) targetSet[k] = true;
    });
    var limit = Math.min(3, res.length);
    for (var i = 0; i < limit; i++) {
      var cand = (res[i] && res[i].transcript) ? String(res[i].transcript).trim() : "";
      if (!cand) continue;
      var toks = tokenizeTarget(cand, effLang);
      var hits = 0;
      toks.forEach(function (t) {
        var k = effLang === "zh" ? canonicalZhChar(t.norm) : canonicalEnToken(t.norm);
        if (k && targetSet[k]) hits += 1;
      });
      if (hits > bestScore) {
        bestScore = hits;
        bestTxt = cand;
      }
    }
    return bestTxt;
  }

  function finishSessionAfterSrEnd(script) {
    if (sessionFinalized) return;
    stopMediaOnly(function () {
      finalizeAnalysisNow(script, null);
    });
  }

  function triggerAutoHealToCheckOnly(script) {
    if (autoHealedToCheckOnly || !isRecording || manualStopRequested) return;
    autoHealedToCheckOnly = true;
    // Persist single-mic mode so this device won't hit the 2.8s-4.2s collision gap on every line
    captureMode = "check";
    saveDisplayPrefs();
    srStatusNote = "ตรวจพบไมค์อุปกรณ์นี้ชนกัน — สลับเป็นโหมดตรวจบท (ไม่ชนไมค์) ให้อัตโนมัติแล้วครับ";
    if (srRestartTimerId) { clearTimeout(srRestartTimerId); srRestartTimerId = 0; }
    // Release MediaRecorder lock while keeping any audioChunks recorded so far!
    stopMediaOnly();
    // Restart SpeechRecognition cleanly with a brand-new instance and no mic hardware contention
    if (recognition) {
      var oldRec = recognition;
      recognition = null;
      try { oldRec.onend = null; oldRec.onerror = null; oldRec.onresult = null; oldRec.onstart = null; oldRec.onaudiostart = null; oldRec.onspeechstart = null; oldRec.abort(); } catch (e) {}
    }
    srRestartTimerId = setTimeout(function () {
      srRestartTimerId = 0;
      if (!isRecording || manualStopRequested) return;
      lastSrError = "";
      startSpeechRecognition(effectiveRecLang, script, function () {
        finishSessionAfterSrEnd(script);
      });
      updateLiveRecUI();
    }, 160);
  }

  function updateLiveRecUI() {
    var timerEl = $("msRecTimer");
    if (timerEl) timerEl.textContent = formatSec((Date.now() - recStartMs) / 1000);

    // Update live mic volume meter when MediaRecorder stream is active
    var lvlEl = $("msMicLevelFill");
    if (lvlEl && micAnalyser && micLevelData) {
      try {
        micAnalyser.getByteTimeDomainData(micLevelData);
        var sum = 0;
        for (var i = 0; i < micLevelData.length; i++) {
          var v = (micLevelData[i] - 128) / 128;
          sum += v * v;
        }
        var rms = Math.sqrt(sum / micLevelData.length);
        var pctLvl = Math.min(100, Math.round(rms * 380));
        lvlEl.style.width = Math.max(4, pctLvl) + "%";
        if (rms >= 0.025 && !firstVoiceDetectedMs) {
          firstVoiceDetectedMs = Date.now();
        }
      } catch (e) {}
    }

    // Smart Auto-Heal Mic-Conflict Watchdog (Desktop: 2.8s after voice RMS; Mobile: 4.2s of MediaRecorder chunks with 0 SR results)
    if (isRecording && !manualStopRequested && captureMode === "both" && !autoHealedToCheckOnly && srResultCount === 0) {
      if (lastSrError === "audio-capture" || lastSrError === "aborted") {
        triggerAutoHealToCheckOnly(activeScriptRef);
      } else if (firstVoiceDetectedMs > 0 && Date.now() - firstVoiceDetectedMs >= 2800) {
        triggerAutoHealToCheckOnly(activeScriptRef);
      } else if (isMobileDevice && audioChunks.length >= 4 && !srSpeechActive && Date.now() - recStartMs >= 4200) {
        triggerAutoHealToCheckOnly(activeScriptRef);
      }
    }

    var combined = getCombinedTranscript();
    var liveEl = $("msLiveTranscript");
    if (liveEl) {
      var langLabel = effectiveRecLang === "zh" ? "ZH" : "EN";
      if (captureMode === "audio") {
        liveEl.textContent = "กำลังบันทึกเสียงพูดของคุณไว้ฟังย้อนหลัง...";
      } else if (lastSrError === "not-allowed" || lastSrError === "service-not-allowed") {
        liveEl.textContent = "ยังไม่ได้รับสิทธิ์ไมโครโฟน — กรุณากดอนุญาตสิทธิ์ไมค์ที่แถบที่อยู่เบราว์เซอร์ครับ";
      } else if (lastSrError === "unsupported") {
        liveEl.textContent = "เบราว์เซอร์นี้ไม่รองรับการถอดเสียงสด แนะนำเปิดใน Google Chrome / Safari (ยังอัดฟังเสียงตัวเองได้ปกติครับ)";
      } else if (lastSrError === "network") {
        liveEl.textContent = "บริการถอดเสียงของเบราว์เซอร์เชื่อมต่ออินเทอร์เน็ตไม่ได้ (กำลังลองใหม่อัตโนมัติ...)";
      } else if (lastSrError === "insecure") {
        liveEl.textContent = "เบราว์เซอร์บล็อกไมค์บน HTTP — กรุณาเปิดผ่าน HTTPS หรือ localhost ครับ";
      } else if (combined) {
        liveEl.textContent = (srStatusNote ? "[" + srStatusNote + "] " : "") + combined;
      } else if (srStatusNote) {
        liveEl.textContent = srStatusNote;
      } else if (!srHasStarted && !srAudioActive) {
        liveEl.textContent = "กำลังเชื่อมต่อไมค์ (" + langLabel + ")...";
      } else {
        liveEl.textContent = "กำลังฟัง (" + langLabel + ")... พูดตามบทได้เลยครับ";
      }
    }

    // Inline diagnostic hint when no speech is detected instead of failing silently
    var hintEl = $("msLiveHint");
    if (hintEl) {
      var elapsedMs = recStartMs ? (Date.now() - recStartMs) : 0;
      var hasFatalErr = lastSrError === "not-allowed" || lastSrError === "service-not-allowed" || lastSrError === "unsupported" || lastSrError === "network" || lastSrError === "insecure";
      var showSilenceWarn = !hasFatalErr && captureMode !== "audio" && srHasStarted && srResultCount === 0 && !srSpeechActive && (noSpeechCount > 0 || elapsedMs >= 3000);
      if (showSilenceWarn) {
        hintEl.hidden = false;
        hintEl.textContent = captureMode === "both"
          ? "ยังไม่ได้ยินเสียงพูดเลย — ลองพูดใกล้ไมค์ หรือสลับเป็นโหมด 'ตรวจอย่างเดียว' ในตัวเลือกครับ"
          : "ยังไม่ได้ยินเสียงพูดเลย — ลองเช็กไมค์อุปกรณ์ / พูดใกล้ขึ้น / เปิดผ่าน Google Chrome ครับ";
      } else if (!hasFatalErr && captureMode !== "audio" && srResultCount > 0 && lastResultAt > 0 && Date.now() - lastResultAt >= 5500 && noSpeechCount > 0) {
        hintEl.hidden = false;
        hintEl.textContent = "ช่วงนี้ยังจับเสียงต่อไม่ได้ — พูดชัดขึ้นใกล้ไมค์ได้เลยครับ";
      } else {
        hintEl.hidden = true;
      }
    }

    // Run full DP alignment only when transcript actually changed (prevents 180ms CPU churn)
    if (activeScriptRef && captureMode !== "audio" && combined !== lastLiveCombined) {
      lastLiveCombined = combined;
      var target = getActiveTargetText(activeScriptRef);
      var liveRes = analyzeSpeech(target, combined, effectiveRecLang, 0);
      lastLiveMatchPct = liveRes.pct || 0;
      var pctEl = $("msLiveMatchPct");
      var fillEl = $("msLiveMatchFill");
      if (pctEl) pctEl.textContent = liveRes.pct + "% (" + liveRes.matched + "/" + liveRes.total + " คำ)";
      if (fillEl) fillEl.style.width = liveRes.pct + "%";
      if (memoryMode === "full" && liveRes.chips && liveRes.chips.length) {
        var root = $("myScriptsRoot");
        if (root) {
          root.querySelectorAll(".ms-tap-word[data-ms-widx]").forEach(function (el) {
            var wi = Number(el.getAttribute("data-ms-widx"));
            var hit = Boolean(liveRes.chips[wi] && liveRes.chips[wi].ok);
            el.classList.toggle("is-live-hit", hit);
          });
        }
      }
    }
  }

  function startSpeechRecognition(lang, scriptObj, onFinalStopDone) {
    if (typeof window !== "undefined" && window.isSecureContext === false) {
      lastSrError = "insecure";
      return false;
    }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      lastSrError = "unsupported";
      return false;
    }
    var targetText = scriptObj ? getActiveTargetText(scriptObj) : "";
    try {
      var rec = new SR();
      rec.lang = lang === "zh" ? "zh-CN" : "en-US";
      // Android Chrome handles continuous=false + clean restart MUCH more reliably than continuous=true
      rec.continuous = !isMobileDevice;
      rec.interimResults = true;
      rec.maxAlternatives = 3;

      sessionFinalTranscript = "";
      interimTranscript = "";

      rec.onstart = function () {
        srHasStarted = true;
        // Start MediaRecorder AFTER SR acquires user activation & opens (only in simultaneous mode)
        if (captureMode === "both" && !autoHealedToCheckOnly && !mediaStartedForSession && isRecording && !manualStopRequested) {
          mediaStartedForSession = true;
          if (mediaStartDelayId) { clearTimeout(mediaStartDelayId); mediaStartDelayId = 0; }
          startMediaCapture(scriptObj, null);
        }
        updateLiveRecUI();
      };
      rec.onaudiostart = function () { srAudioActive = true; };
      rec.onspeechstart = function () { srSpeechActive = true; };

      rec.onresult = function (e) {
        lastSrError = "";
        srResultCount += 1;
        lastResultAt = Date.now();
        noSpeechCount = 0;
        var finals = [];
        var interims = [];
        for (var i = 0; i < e.results.length; i++) {
          var res = e.results[i];
          var txt = pickBestAlternative(res, targetText, lang);
          if (!txt) continue;
          if (res.isFinal) finals.push(txt);
          else interims.push(txt);
        }
        sessionFinalTranscript = finals.join(" ");
        interimTranscript = interims.join(" ");
        updateLiveRecUI();
      };

      rec.onerror = function (e) {
        var code = (e && e.error) ? String(e.error) : "error";
        if (code === "no-speech") {
          noSpeechCount += 1;
          updateLiveRecUI();
          return;
        }
        if (code === "aborted" && captureMode !== "both") {
          // Transient abort in check-only mode: let onend spawn a fresh SR instance
          return;
        }
        lastSrError = code;
        if (captureMode === "both" && !autoHealedToCheckOnly && (code === "audio-capture" || code === "aborted")) {
          triggerAutoHealToCheckOnly(scriptObj);
          return;
        }
        updateLiveRecUI();
      };

      rec.onend = function () {
        // Commit BOTH final AND interim transcripts without dropping trailing words!
        var sessionCombined = mergeTranscriptParts(sessionFinalTranscript, interimTranscript);
        if (sessionCombined) {
          committedTranscript = mergeTranscriptParts(committedTranscript, sessionCombined);
          sessionFinalTranscript = "";
          interimTranscript = "";
        }

        if (isFinalizing && recognition === rec) {
          recognition = null;
          if (typeof onFinalStopDone === "function") onFinalStopDone();
          return;
        }

        // Auto-restart smoothly with a BRAND-NEW SpeechRecognition instance
        // (reusing an ended/stopped instance causes flaky states in Chrome/Safari)
        if (isRecording && !manualStopRequested && recognition === rec) {
          if (lastSrError === "not-allowed" || lastSrError === "service-not-allowed" || lastSrError === "audio-capture") {
            return;
          }
          try {
            rec.onend = null;
            rec.onerror = null;
            rec.onresult = null;
            rec.onstart = null;
            rec.onaudiostart = null;
            rec.onspeechstart = null;
          } catch (e) {}
          recognition = null;
          if (srRestartTimerId) clearTimeout(srRestartTimerId);
          var delayMs = (lastSrError === "network") ? 450 : 60;
          srRestartTimerId = setTimeout(function () {
            srRestartTimerId = 0;
            if (!isRecording || manualStopRequested) return;
            startSpeechRecognition(lang, scriptObj, onFinalStopDone);
          }, delayMs);
        }
      };

      recognition = rec;
      rec.start();
      return true;
    } catch (e) {
      lastSrError = "error";
      return false;
    }
  }

  function startMediaCapture(script, afterStartedCb) {
    if (!(navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === "function" && typeof window.MediaRecorder === "function")) {
      if (typeof afterStartedCb === "function") afterStartedCb(false);
      return;
    }
    var audioConstraints = {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true
    };
    navigator.mediaDevices.getUserMedia({ audio: audioConstraints }).then(function (stream) {
      if (!isRecording || (autoHealedToCheckOnly && captureMode !== "audio")) {
        stream.getTracks().forEach(function (t) { t.stop(); });
        return;
      }
      mediaStream = stream;

      // Attach live mic level analyser safely (avoid extra AudioContext pressure on mobile)
      if (!isMobileDevice) {
        try {
          var AC = window.AudioContext || window.webkitAudioContext;
          if (AC) {
            audioCtx = new AC();
            var src = audioCtx.createMediaStreamSource(stream);
            micAnalyser = audioCtx.createAnalyser();
            micAnalyser.fftSize = 256;
            micLevelData = new Uint8Array(micAnalyser.fftSize);
            src.connect(micAnalyser);
          }
        } catch (e) {}
      }

      var mimeType = "";
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) {
        mimeType = "audio/webm;codecs=opus";
        lastRecordingExt = "webm";
      } else if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported("audio/mp4")) {
        mimeType = "audio/mp4";
        lastRecordingExt = "m4a";
      } else {
        lastRecordingExt = "webm";
      }
      try {
        mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType: mimeType }) : new MediaRecorder(stream);
      } catch (e) {
        mediaRecorder = new MediaRecorder(stream);
      }
      mediaRecorder.ondataavailable = function (ev) {
        if (ev.data && ev.data.size > 0) audioChunks.push(ev.data);
      };
      mediaRecorder.onstop = function () {
        if (audioChunks.length) {
          var blob = new Blob(audioChunks, { type: (mediaRecorder && mediaRecorder.mimeType) || "audio/webm" });
          revokeLastRecording();
          lastRecordingUrl = URL.createObjectURL(blob);
          var player = $("msSelfAudio");
          var dl = $("msDownloadAudio");
          var wrap = $("msAudioWrap");
          if (player) { player.src = lastRecordingUrl; }
          if (dl) { dl.href = lastRecordingUrl; dl.download = "baklae-speech." + lastRecordingExt; }
          if (wrap) wrap.hidden = false;
        }
      };
      mediaRecorder.start(250);
      if (typeof afterStartedCb === "function") afterStartedCb(true);
    }).catch(function () {
      if ($("msMicWarn")) {
        $("msMicWarn").hidden = false;
        $("msMicWarn").textContent = "ไม่สามารถอัดไฟล์เสียงได้ — แต่ระบบตรวจคำพูดยังคงทำงานต่อได้ครับ (ตรวจสอบสิทธิ์ไมค์ในเบราว์เซอร์)";
      }
      if (typeof afterStartedCb === "function") afterStartedCb(false);
    });
  }

  function startRecordingSession(script) {
    var audio = getAudio();
    if (audio && typeof audio.stopSpeaking === "function") audio.stopSpeaking();
    if (audio && typeof audio.stopListening === "function") audio.stopListening();
    revokeLastRecording();
    lastAnalysis = null;
    committedTranscript = "";
    sessionFinalTranscript = "";
    interimTranscript = "";
    lastSrError = "";
    srHasStarted = false;
    srAudioActive = false;
    srSpeechActive = false;
    srResultCount = 0;
    noSpeechCount = 0;
    lastResultAt = 0;
    lastLiveCombined = "";
    lastLiveMatchPct = 0;
    firstVoiceDetectedMs = 0;
    autoHealedToCheckOnly = false;
    srStatusNote = "";
    mediaStartedForSession = false;
    sessionFinalized = false;
    if (srRestartTimerId) { clearTimeout(srRestartTimerId); srRestartTimerId = 0; }
    audioChunks = [];
    manualStopRequested = false;
    isFinalizing = false;
    activeScriptRef = script;
    effectiveRecLang = detectEffectiveLang(getActiveTargetText(script), script.lang);

    isRecording = true;
    recStartMs = Date.now();
    renderPractice(script);

    if (captureMode === "audio") {
      startMediaCapture(script, null);
    } else {
      // CRITICAL: Start SpeechRecognition SYNCHRONOUSLY inside click handler BEFORE getUserMedia!
      // Preserves user gesture on iOS Safari / Mobile Chrome and avoids locking hardware mic first.
      var ok = startSpeechRecognition(effectiveRecLang, script, function () {
        finishSessionAfterSrEnd(script);
      });
      if (!ok) {
        updateLiveRecUI();
        // If SR failed/unsupported in "both" mode, still record playable audio clip
        if (captureMode === "both" && !mediaStartedForSession) {
          mediaStartedForSession = true;
          startMediaCapture(script, null);
        }
      } else if (captureMode === "both") {
        // Fallback: if rec.onstart hasn't fired within 180ms, start MediaRecorder anyway
        mediaStartDelayId = setTimeout(function () {
          if (isRecording && !manualStopRequested && !autoHealedToCheckOnly && !mediaStartedForSession) {
            mediaStartedForSession = true;
            startMediaCapture(script, null);
          }
        }, 180);
      }
    }

    recTimerId = setInterval(updateLiveRecUI, 250);
  }

  function requestStopAndAnalyze(script) {
    if (!isRecording && !isFinalizing) return;
    manualStopRequested = true;
    isRecording = false;
    if (recTimerId) { clearInterval(recTimerId); recTimerId = 0; }
    if (mediaStartDelayId) { clearTimeout(mediaStartDelayId); mediaStartDelayId = 0; }
    if (srRestartTimerId) { clearTimeout(srRestartTimerId); srRestartTimerId = 0; }

    var finishWithMediaFlush = function () {
      // Stop MediaRecorder AFTER SpeechRecognition finishes flushing, and wait for Blob URL before re-render!
      stopMediaOnly(function () {
        finalizeAnalysisNow(script, null);
      });
    };

    // If SpeechRecognition is active, call rec.stop() FIRST while mic is still open,
    // using a smart flush timeout so fast/complete utterances finalize immediately!
    if (recognition && captureMode !== "audio") {
      isFinalizing = true;
      var stopBtn = $("btnMsStopRec");
      if (stopBtn) {
        stopBtn.disabled = true;
        stopBtn.textContent = "กำลังถอดเสียงและวิเคราะห์ผล...";
      }
      var idleSinceResult = lastResultAt > 0 ? (Date.now() - lastResultAt) : 0;
      var flushWaitMs = 1100;
      if (srResultCount > 0 && lastLiveMatchPct >= 95 && idleSinceResult >= 450) {
        flushWaitMs = 400;
      } else if (srResultCount > 0 && idleSinceResult >= 900) {
        flushWaitMs = 550;
      }
      var rRef = recognition;
      try {
        rRef.stop();
      } catch (e) {
        finishWithMediaFlush();
        return;
      }
      finalizeTimerId = setTimeout(function () {
        if (isFinalizing) {
          isFinalizing = false;
          finishWithMediaFlush();
        }
      }, flushWaitMs);
    } else {
      finishWithMediaFlush();
    }
  }

  function finalizeAnalysisNow(script, manualTypedText) {
    if (manualTypedText == null && sessionFinalized) return;
    if (manualTypedText == null) sessionFinalized = true;
    if (finalizeTimerId) { clearTimeout(finalizeTimerId); finalizeTimerId = 0; }
    var isManual = manualTypedText != null;
    var elapsedSec = isManual ? 0 : (recStartMs ? Math.max(1, (Date.now() - recStartMs) / 1000) : 1);
    var spoken = isManual ? String(manualTypedText).trim() : getCombinedTranscript();

    stopRecordingOnly();

    if (captureMode === "audio" && !isManual) {
      lastAnalysis = { pct: 0, matched: 0, total: 0, wpm: 0, durationSec: elapsedSec, chips: [], spoken: "", audioOnly: true };
      renderPractice(script);
      return;
    }

    var target = getActiveTargetText(script);
    var scoreLang = isManual ? detectEffectiveLang(target, script.lang) : (effectiveRecLang || script.lang);
    var res = analyzeSpeech(target, spoken, scoreLang, elapsedSec);
    res.srError = lastSrError;
    res.captureMode = captureMode;
    res.autoHealed = autoHealedToCheckOnly;
    lastAnalysis = res;

    // Save best score for this script/line strictly inside this user's account storage!
    if (res.spoken) {
      var fresh = findScript(script.id) || script;
      fresh.lineBests = fresh.lineBests || {};
      if (practiceMode === "line") {
        fresh.lineBests[curLineIdx] = Math.max(Number(fresh.lineBests[curLineIdx] || 0), res.pct);
      } else {
        fresh.bestFullPct = Math.max(Number(fresh.bestFullPct || 0), res.pct);
      }
      var scores = Object.keys(fresh.lineBests).map(function (k) { return Number(fresh.lineBests[k] || 0); });
      if (fresh.bestFullPct) scores.push(Number(fresh.bestFullPct));
      fresh.bestPct = scores.length ? Math.max.apply(null, scores) : res.pct;
      fresh.lastPracticedAt = Date.now();
      updateScript(fresh);
      script = fresh;

      var audio = getAudio();
      if (res.pct >= 75) {
        if (audio && typeof audio.playCorrect === "function") audio.playCorrect();
        if (hooks && typeof hooks.awardXp === "function") {
          hooks.awardXp(practiceMode === "full" ? 20 : 8, "ซ้อมบทพูดส่วนตัว (" + res.pct + "%)");
        }
      } else {
        if (audio && typeof audio.playPop === "function") audio.playPop();
      }
    }

    renderPractice(script);
  }

  function finishRecordingAndAnalyze(script, manualTypedText) {
    if (manualTypedText != null) {
      finalizeAnalysisNow(script, manualTypedText);
    } else {
      requestStopAndAnalyze(script);
    }
  }

  // ---------------- Sample Presentation Builder (Optional 1-tap starter) ----------------
  function createSampleScript() {
    var isZh = hooks.getTargetLang() === "zh";
    var now = Date.now();
    if (isZh) {
      return {
        id: "ms-" + now,
        lang: "zh",
        title: "ตัวอย่าง: แนะนำตัวและพรีเซนต์สั้นๆ (HSK)",
        createdAt: now,
        updatedAt: now,
        bestPct: 0,
        lineBests: {},
        lines: [
          { speaker: "เปิดเรื่อง", text: "大家好，今天很高兴能在这里做演讲。", readingTh: "ต้า เจีย ห่าว, จิน เทียน เหิ่น เกา ซิ่ง เหนิง ไจ้ เจ้อ หลี่ จั้ว เหยี่ยน เจี่ยง", noteTh: "สวัสดีทุกคน วันนี้ดีใจมากที่ได้มาพรีเซนต์ที่นี่" },
          { speaker: "เนื้อหา", text: "我今天想分享的主题是如何每天轻松学中文。", readingTh: "หว่อ จิน เทียน เสี่ยง เฟิน เสี่ยง เตอ จู่ ถี ชื่อ หรู เหอ เหม่ย เทียน ชิง ซง เสวีย จง เหวิน", noteTh: "หัวข้อที่อยากแชร์วันนี้คือวิธีเรียนจีนง่ายๆ ทุกวัน" },
          { speaker: "สรุป", text: "谢谢大家的聆听，欢迎提出任何问题。", readingTh: "เซี่ย เสีย ต้า เจีย เตอ หลิง ทิง, ฮวาน อิ๋ง ถี ชู เริ่น เหอ เวิ่น ถี", noteTh: "ขอบคุณทุกคนที่รับฟัง ยินดีตอบทุกคำถามครับ" }
        ]
      };
    }
    return {
      id: "ms-" + now,
      lang: "en",
      title: "ตัวอย่าง: พรีเซนต์ภาษาอังกฤษ (Opening & Closing)",
      createdAt: now,
      updatedAt: now,
      bestPct: 0,
      lineBests: {},
      lines: [
        { speaker: "Opening", text: "Good morning everyone, thank you so much for being here today.", readingTh: "กูด มอร์-นิ่ง เอฟ-วรี-วัน, แธงก์ ยู โซ มัช ฟอร์ บี-อิ้ง เฮียร์ ทู-เดย์", noteTh: "สวัสดีตอนเช้าทุกคน ขอบคุณมากที่มาร่วมฟังวันนี้ครับ" },
        { speaker: "Topic", text: "Today, I would like to present our main project and share three key findings with you.", readingTh: "ทู-เดย์ ไอ วูด ไลก์ ทู พรี-เซนต์ อาว-เออร์ เมน โพร-เจกต์ แอนด์ แชร์ ธรี คีย์ ไฟน์-ดิ้งส์ วิธ ยู", noteTh: "วันนี้ผมขอนำเสนอโปรเจกต์หลักและแชร์ 3 ประเด็นสำคัญครับ" },
        { speaker: "Detail", text: "First, let's take a look at the problem we wanted to solve and why it matters.", readingTh: "เฟิร์สต์ เลทส์ เทก อะ ลุก แอท เดอะ พรอบ-เบลิม วี วอน-เท็ด ทู ซอล์ฟ แอนด์ วาย อิท แมท-เทอร์ส", noteTh: "อย่างแรก มาดูปัญหาที่เราต้องการแก้และเหตุผลว่าทำไมมันสำคัญ" },
        { speaker: "Closing", text: "Thank you for your attention. If you have any questions, I would be happy to answer them.", readingTh: "แธงก์ ยู ฟอร์ ยัวร์ อะ-เทน-ชั่น, อิฟ ยู แฮฟ เอ-นี เควส-ชั่นส์ ไอ วูด บี แฮป-ปี้ ทู แอน-เซอร์ เด็ม", noteTh: "ขอบคุณที่รับฟังครับ หากมีคำถามยินดีตอบเลยครับ" }
      ]
    };
  }

  // ---------------- Render Hub ----------------
  function renderHub() {
    mode = "hub";
    stopAll();
    var root = $("myScriptsRoot");
    if (!root) return;
    var scripts = loadScripts();
    var accLabel = (hooks && typeof hooks.getAccountLabel === "function") ? hooks.getAccountLabel() : "ผู้เรียน";

    var cardsHtml = "";
    if (!scripts.length) {
      cardsHtml =
        '<div class="ms-empty-card">' +
          '<div class="ms-empty-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>' +
          '</div>' +
          '<h3>ยังไม่มีบทพูดส่วนตัวในบัญชีนี้</h3>' +
          '<p class="muted">เพิ่มสคริปต์พรีเซนต์หรือบทสนทนาที่ต้องสอบได้เลย ระบบจะช่วยอ่านออกเสียง วิเคราะห์คำพูดตรงเป๊ะทีละคำ และอัดเสียงให้คุณฟังย้อนหลังได้ทันที</p>' +
          '<div class="ms-empty-actions">' +
            '<button type="button" class="btn btn-primary" id="btnMsCreateFirst">+ เพิ่มบทพูดของฉัน</button>' +
            '<button type="button" class="btn btn-outline" id="btnMsAddSample">ลองโหลดบทพรีเซนต์ตัวอย่าง</button>' +
          '</div>' +
        '</div>';
    } else {
      cardsHtml = '<div class="ms-cards-grid">' + scripts.map(function (sc) {
        var lineCnt = (sc.lines || []).length;
        var preview = sc.lines && sc.lines[0] ? sc.lines[0].text : "";
        var best = Number(sc.bestPct || 0);
        var isPendingDel = pendingDeleteId === sc.id;
        return (
          '<article class="ms-script-card">' +
            '<div class="ms-card-top">' +
              '<span class="ms-lang-pill ' + (sc.lang === "zh" ? "is-zh" : "is-en") + '">' + (sc.lang === "zh" ? "จีน (ZH)" : "อังกฤษ (EN)") + '</span>' +
              '<span class="ms-meta-pill">' + lineCnt + ' ท่อน' + (best > 0 ? ' • สูงสุด ' + best + '%' : '') + '</span>' +
            '</div>' +
            '<h3 class="ms-card-title">' + escapeHtml(sc.title) + '</h3>' +
            '<p class="ms-card-preview">' + escapeHtml(preview) + '</p>' +
            (isPendingDel
              ? '<div class="ms-del-confirm">' +
                  '<span>ยืนยันลบบทนี้?</span>' +
                  '<div class="ms-del-btns">' +
                    '<button type="button" class="btn btn-danger btn-xs" data-ms-del-yes="' + escapeHtml(sc.id) + '">ลบเลย</button>' +
                    '<button type="button" class="btn btn-outline btn-xs" data-ms-del-no="1">ยกเลิก</button>' +
                  '</div>' +
                '</div>'
              : '<div class="ms-card-actions">' +
                  '<button type="button" class="btn btn-primary btn-sm ms-btn-start" data-ms-practice="' + escapeHtml(sc.id) + '">ซ้อมพูด &amp; อัดเสียง</button>' +
                  '<button type="button" class="btn btn-outline btn-sm" data-ms-edit="' + escapeHtml(sc.id) + '">แก้ไข</button>' +
                  '<button type="button" class="btn btn-ghost btn-sm" data-ms-del="' + escapeHtml(sc.id) + '" aria-label="ลบบทนี้">ลบ</button>' +
                '</div>') +
          '</article>'
        );
      }).join("") + '</div>';
    }

    root.innerHTML =
      '<div class="studio-topbar">' +
        '<button type="button" class="btn btn-outline btn-xs" id="btnMsBackHome">&lsaquo; หน้าหลัก</button>' +
        '<strong class="studio-topbar-title">ซ้อมบทพูดส่วนตัว</strong>' +
        '<button type="button" class="btn btn-primary btn-xs" id="btnMsNewTop">+ เพิ่มบท</button>' +
      '</div>' +
      '<div class="ms-hero-banner">' +
        '<div class="ms-hero-copy">' +
          '<span class="ms-account-pill">คลังส่วนตัวของ: ' + escapeHtml(accLabel) + ' (แยกเฉพาะบัญชีนี้)</span>' +
          '<h2>สตูดิโอท่องบท &amp; พรีเซนต์</h2>' +
          '<p>เพิ่มสคริปต์เอง แตะหรือลากคลุมคำเพื่อฟังเสียง พร้อมคำอ่านไทย คำแปล และอัดเสียงตรวจตรงตามบท</p>' +
        '</div>' +
        '<div class="ms-hero-tools">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnMsExportJson">สำรองไฟล์ (.json)</button>' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnMsImportJson">นำเข้าบท</button>' +
          '<input type="file" id="msImportFileInput" accept="application/json,.json" hidden />' +
        '</div>' +
      '</div>' +
      cardsHtml;

    if ($("btnMsBackHome")) $("btnMsBackHome").onclick = function () { stopAll(); hooks.goHome(); };
    if ($("btnMsNewTop")) $("btnMsNewTop").onclick = function () { openEditor(null); };
    if ($("btnMsCreateFirst")) $("btnMsCreateFirst").onclick = function () { openEditor(null); };
    if ($("btnMsAddSample")) $("btnMsAddSample").onclick = function () {
      var sample = createSampleScript();
      updateScript(sample);
      if (hooks.showToast) hooks.showToast("เพิ่มบทตัวอย่างแล้ว", "กด 'ซ้อมพูด & อัดเสียง' เพื่อลองได้เลย", "trophy");
      renderHub();
    };
    if ($("btnMsExportJson")) $("btnMsExportJson").onclick = function () {
      var data = loadScripts();
      if (!data.length) {
        if (hooks.showToast) hooks.showToast("ยังไม่มีบทให้สำรอง", "ลองเพิ่มบทพูดก่อนนะครับ", "info");
        return;
      }
      var blob = new Blob([JSON.stringify({ version: 1, scripts: data }, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "baklae-my-scripts.json";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    };
    if ($("btnMsImportJson") && $("msImportFileInput")) {
      $("btnMsImportJson").onclick = function () { $("msImportFileInput").click(); };
      $("msImportFileInput").onchange = function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var parsed = JSON.parse(String(reader.result || "{}"));
            var incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.scripts) ? parsed.scripts : []);
            var cur = loadScripts();
            var existingIds = {};
            cur.forEach(function (s) { existingIds[s.id] = true; });
            var added = 0;
            incoming.forEach(function (sc) {
              if (!sc || !sc.title || !Array.isArray(sc.lines) || !sc.lines.length) return;
              var copy = Object.assign({}, sc);
              if (!copy.id || existingIds[copy.id]) copy.id = "ms-" + Date.now() + "-" + Math.floor(Math.random() * 9999);
              cur.unshift(copy);
              added += 1;
            });
            saveScripts(cur);
            if (hooks.showToast) hooks.showToast("นำเข้าสำเร็จ", "เพิ่มบทพูดเข้าบัญชีนี้แล้ว " + added + " บท", "trophy");
            renderHub();
          } catch (err) {
            if (hooks.showToast) hooks.showToast("ไฟล์ไม่ถูกต้อง", "กรุณาเลือกไฟล์ .json ที่สำรองจากระบบนี้ครับ", "info");
          }
        };
        reader.readAsText(file);
      };
    }

    root.querySelectorAll("[data-ms-practice]").forEach(function (btn) {
      btn.onclick = function () {
        var sc = findScript(btn.getAttribute("data-ms-practice"));
        if (!sc) return;
        activeScriptId = sc.id;
        curLineIdx = 0;
        practiceMode = "line";
        memoryMode = "full";
        lastAnalysis = null;
        revokeLastRecording();
        renderPractice(sc);
      };
    });
    root.querySelectorAll("[data-ms-edit]").forEach(function (btn) {
      btn.onclick = function () { openEditor(btn.getAttribute("data-ms-edit")); };
    });
    root.querySelectorAll("[data-ms-del]").forEach(function (btn) {
      btn.onclick = function () {
        pendingDeleteId = btn.getAttribute("data-ms-del");
        renderHub();
      };
    });
    root.querySelectorAll("[data-ms-del-yes]").forEach(function (btn) {
      btn.onclick = function () {
        deleteScriptById(btn.getAttribute("data-ms-del-yes"));
        pendingDeleteId = null;
        if (hooks.showToast) hooks.showToast("ลบบทพูดแล้ว", "ลบออกจากบัญชีนี้เรียบร้อย", "info");
        renderHub();
      };
    });
    root.querySelectorAll("[data-ms-del-no]").forEach(function (btn) {
      btn.onclick = function () {
        pendingDeleteId = null;
        renderHub();
      };
    });
  }

  // ---------------- Render Script Editor ----------------
  function openEditor(scriptId) {
    stopAll();
    mode = "editor";
    editingScriptId = scriptId || null;
    var existing = scriptId ? findScript(scriptId) : null;
    if (existing) {
      editorDraft = {
        id: existing.id,
        lang: existing.lang === "zh" ? "zh" : "en",
        title: existing.title || "",
        lines: (existing.lines || []).map(function (l) {
          return { speaker: l.speaker || "", text: l.text || "", readingTh: l.readingTh || "", noteTh: l.noteTh || "" };
        }),
        bestPct: existing.bestPct || 0,
        bestFullPct: existing.bestFullPct || 0,
        lineBests: Object.assign({}, existing.lineBests || {}),
        createdAt: existing.createdAt || Date.now()
      };
    } else {
      editorDraft = {
        id: "ms-" + Date.now(),
        lang: hooks.getTargetLang() === "zh" ? "zh" : "en",
        title: "",
        lines: [{ speaker: "", text: "", readingTh: "", noteTh: "" }],
        bestPct: 0,
        bestFullPct: 0,
        lineBests: {},
        createdAt: Date.now()
      };
    }
    renderEditor();
  }

  function syncDraftInputsFromDom() {
    if (!editorDraft) return;
    if ($("msEditTitle")) editorDraft.title = $("msEditTitle").value;
    var rows = document.querySelectorAll(".ms-edit-line-row");
    var next = [];
    rows.forEach(function (row) {
      var sp = row.querySelector(".ms-in-speaker");
      var tx = row.querySelector(".ms-in-text");
      var rd = row.querySelector(".ms-in-reading");
      var nt = row.querySelector(".ms-in-note");
      next.push({
        speaker: sp ? sp.value.trim() : "",
        text: tx ? tx.value.trim() : "",
        readingTh: rd ? rd.value.trim() : "",
        noteTh: nt ? nt.value.trim() : ""
      });
    });
    if (next.length) editorDraft.lines = next;
  }

  function renderEditor() {
    var root = $("myScriptsRoot");
    if (!root || !editorDraft) return;
    var isZh = editorDraft.lang === "zh";

    var linesHtml = editorDraft.lines.map(function (ln, idx) {
      return (
        '<div class="ms-edit-line-row" data-line-idx="' + idx + '">' +
          '<div class="ms-edit-line-head">' +
            '<span class="ms-line-num">ท่อนที่ ' + (idx + 1) + '</span>' +
            '<input type="text" class="ms-in-speaker" value="' + escapeHtml(ln.speaker) + '" placeholder="ผู้พูด/หัวข้อ (ไม่ใส่ก็ได้ เช่น Slide 1, A)" maxlength="28" />' +
            '<div class="ms-line-order-btns">' +
              '<button type="button" class="ms-mini-icon-btn" data-ms-up="' + idx + '" ' + (idx === 0 ? "disabled" : "") + ' title="เลื่อนขึ้น">&uarr;</button>' +
              '<button type="button" class="ms-mini-icon-btn" data-ms-down="' + idx + '" ' + (idx === editorDraft.lines.length - 1 ? "disabled" : "") + ' title="เลื่อนลง">&darr;</button>' +
              '<button type="button" class="ms-mini-icon-btn is-del" data-ms-rm-line="' + idx + '" ' + (editorDraft.lines.length <= 1 ? "disabled" : "") + ' title="ลบท่อนนี้">&times;</button>' +
            '</div>' +
          '</div>' +
          '<textarea class="ms-in-text" rows="2" placeholder="' + (isZh ? "พิมพ์ประโยคภาษาจีนที่ต้องพูด..." : "พิมพ์ประโยคภาษาอังกฤษที่ต้องพูด (เช่น Good morning everyone...)") + '">' + escapeHtml(ln.text) + '</textarea>' +
          '<input type="text" class="ms-in-reading" value="' + escapeHtml(ln.readingTh || "") + '" placeholder="คำอ่านออกเสียงไทย (เว้นว่างได้ — ระบบสร้างให้อัตโนมัติ)" />' +
          '<input type="text" class="ms-in-note" value="' + escapeHtml(ln.noteTh) + '" placeholder="คำแปลภาษาไทย (พิมพ์เอง หรือกดปุ่มแปลอัตโนมัติ)" />' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      '<div class="studio-topbar">' +
        '<button type="button" class="btn btn-outline btn-xs" id="btnMsEditorCancel">&lsaquo; กลับคลังบท</button>' +
        '<strong class="studio-topbar-title">' + (editingScriptId ? "แก้ไขบทพูด" : "เพิ่มบทพูดใหม่") + '</strong>' +
        '<button type="button" class="btn btn-primary btn-xs" id="btnMsSaveTop">บันทึก</button>' +
      '</div>' +
      '<div class="ms-editor-card">' +
        '<div class="ms-field-row">' +
          '<label for="msEditTitle">ชื่อบทพูด / หัวข้อพรีเซนต์</label>' +
          '<input type="text" id="msEditTitle" class="ms-input-lg" value="' + escapeHtml(editorDraft.title) + '" placeholder="เช่น พรีเซนต์วิชาอังกฤษ (Part 1) หรือ บทสนทนาสอบปลายภาค" maxlength="80" />' +
        '</div>' +
        '<div class="ms-field-row ms-lang-row">' +
          '<span>ภาษาของบทพูด:</span>' +
          '<div class="segmented-control" role="group">' +
            '<button type="button" class="seg-btn ' + (!isZh ? "is-active" : "") + '" data-ms-edit-lang="en">อังกฤษ (EN)</button>' +
            '<button type="button" class="seg-btn ' + (isZh ? "is-active" : "") + '" data-ms-edit-lang="zh">จีน (ZH)</button>' +
          '</div>' +
        '</div>' +
        '<details class="ms-quick-paste">' +
          '<summary>วางบททีเดียวทั้งย่อหน้า (แบ่งท่อนให้อัตโนมัติ)</summary>' +
          '<div class="ms-quick-paste-body">' +
            '<textarea id="msQuickPasteInput" rows="4" placeholder="วางสคริปต์พรีเซนต์หรือบทสนทนาทั้งหมดตรงนี้ได้เลย (รองรับรูปแบบ A: ... / B: ... หรือวางเป็นย่อหน้ายาวๆ แล้วกดแบ่งท่อน)"></textarea>' +
            '<div class="ms-quick-paste-actions">' +
              '<button type="button" class="btn btn-secondary btn-xs" id="btnMsAutoSplitReplace">แทนที่ด้วยบทนี้</button>' +
              '<button type="button" class="btn btn-outline btn-xs" id="btnMsAutoSplitAppend">ต่อท้ายท่อนเดิม</button>' +
            '</div>' +
          '</div>' +
        '</details>' +
        '<div class="ms-lines-head">' +
          '<strong>เนื้อหาแต่ละท่อน (' + editorDraft.lines.length + ' ท่อน)</strong>' +
          '<div class="ms-lines-head-btns">' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnMsAutoFillThai">เติมคำอ่าน &amp; แปลไทย</button>' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnMsAddLine">+ เพิ่มท่อน</button>' +
          '</div>' +
        '</div>' +
        '<div class="ms-edit-lines-list">' + linesHtml + '</div>' +
        '<div class="ms-editor-footer">' +
          '<button type="button" class="btn btn-primary btn-block" id="btnMsSaveAndPractice">บันทึกและเริ่มซ้อมพูดเลย</button>' +
        '</div>' +
      '</div>';

    if ($("btnMsEditorCancel")) $("btnMsEditorCancel").onclick = renderHub;

    function doSave(openPracticeAfter) {
      syncDraftInputsFromDom();
      var title = String(editorDraft.title || "").trim();
      var validLines = editorDraft.lines.filter(function (l) { return l.text && l.text.trim(); });
      if (!validLines.length) {
        if (hooks.showToast) hooks.showToast("ยังไม่มีข้อความในบท", "กรุณาพิมพ์บทพูดอย่างน้อย 1 ท่อนนะครับ", "info");
        return;
      }
      if (!title) {
        title = validLines[0].text.slice(0, 32) + (validLines[0].text.length > 32 ? "..." : "");
      }
      var saved = {
        id: editorDraft.id,
        lang: editorDraft.lang,
        title: title,
        lines: validLines,
        bestPct: editorDraft.bestPct || 0,
        bestFullPct: editorDraft.bestFullPct || 0,
        lineBests: editorDraft.lineBests || {},
        createdAt: editorDraft.createdAt || Date.now(),
        updatedAt: Date.now()
      };
      updateScript(saved);
      if (hooks.showToast) hooks.showToast("บันทึกบทพูดเรียบร้อย!", "เก็บไว้ในคลังส่วนตัวของบัญชีคุณแล้ว", "trophy");
      if (openPracticeAfter) {
        activeScriptId = saved.id;
        curLineIdx = 0;
        practiceMode = "line";
        memoryMode = "full";
        lastAnalysis = null;
        revokeLastRecording();
        renderPractice(saved);
      } else {
        renderHub();
      }
    }

    if ($("btnMsSaveTop")) $("btnMsSaveTop").onclick = function () { doSave(false); };
    if ($("btnMsSaveAndPractice")) $("btnMsSaveAndPractice").onclick = function () { doSave(true); };

    root.querySelectorAll("[data-ms-edit-lang]").forEach(function (btn) {
      btn.onclick = function () {
        syncDraftInputsFromDom();
        editorDraft.lang = btn.getAttribute("data-ms-edit-lang") === "zh" ? "zh" : "en";
        renderEditor();
      };
    });

    if ($("btnMsAddLine")) $("btnMsAddLine").onclick = function () {
      syncDraftInputsFromDom();
      editorDraft.lines.push({ speaker: "", text: "", readingTh: "", noteTh: "" });
      renderEditor();
    };

    if ($("btnMsAutoFillThai")) $("btnMsAutoFillThai").onclick = function () {
      syncDraftInputsFromDom();
      var btn = $("btnMsAutoFillThai");
      if (btn) { btn.disabled = true; btn.textContent = "กำลังสร้าง..."; }
      var tasks = editorDraft.lines.map(function (ln) {
        if (!ln.text || !ln.text.trim()) return Promise.resolve();
        if (!ln.readingTh) ln.readingTh = autoGenerateThaiReading(ln.text, editorDraft.lang);
        if (!ln.noteTh) {
          return translateTextToThai(ln.text, editorDraft.lang).then(function (tr) {
            if (tr) ln.noteTh = tr;
          });
        }
        return Promise.resolve();
      });
      Promise.all(tasks).then(function () {
        if (hooks.showToast) hooks.showToast("เติมคำอ่านไทยเรียบร้อย!", "ปรับแก้คำอ่านหรือคำแปลเองเพิ่มเติมได้เลยครับ", "trophy");
        renderEditor();
      });
    };

    function handleQuickSplit(append) {
      var raw = $("msQuickPasteInput") ? $("msQuickPasteInput").value : "";
      var parts = splitRawTextToLines(raw);
      if (!parts.length) {
        if (hooks.showToast) hooks.showToast("กรุณาวางข้อความก่อน", "วางบทพูดในช่องด้านบนแล้วกดแบ่งท่อนครับ", "info");
        return;
      }
      syncDraftInputsFromDom();
      if (append) {
        var existing = editorDraft.lines.filter(function (l) { return l.text.trim(); });
        editorDraft.lines = existing.concat(parts);
      } else {
        editorDraft.lines = parts;
      }
      if (hooks.showToast) hooks.showToast("แบ่งท่อนอัตโนมัติแล้ว", "ได้ทั้งหมด " + parts.length + " ท่อน พร้อมซ้อม!", "trophy");
      renderEditor();
    }
    if ($("btnMsAutoSplitReplace")) $("btnMsAutoSplitReplace").onclick = function () { handleQuickSplit(false); };
    if ($("btnMsAutoSplitAppend")) $("btnMsAutoSplitAppend").onclick = function () { handleQuickSplit(true); };

    root.querySelectorAll("[data-ms-up]").forEach(function (btn) {
      btn.onclick = function () {
        syncDraftInputsFromDom();
        var i = Number(btn.getAttribute("data-ms-up"));
        if (i > 0) {
          var tmp = editorDraft.lines[i - 1];
          editorDraft.lines[i - 1] = editorDraft.lines[i];
          editorDraft.lines[i] = tmp;
          renderEditor();
        }
      };
    });
    root.querySelectorAll("[data-ms-down]").forEach(function (btn) {
      btn.onclick = function () {
        syncDraftInputsFromDom();
        var i = Number(btn.getAttribute("data-ms-down"));
        if (i < editorDraft.lines.length - 1) {
          var tmp = editorDraft.lines[i + 1];
          editorDraft.lines[i + 1] = editorDraft.lines[i];
          editorDraft.lines[i] = tmp;
          renderEditor();
        }
      };
    });
    root.querySelectorAll("[data-ms-rm-line]").forEach(function (btn) {
      btn.onclick = function () {
        syncDraftInputsFromDom();
        var i = Number(btn.getAttribute("data-ms-rm-line"));
        if (editorDraft.lines.length > 1) {
          editorDraft.lines.splice(i, 1);
          renderEditor();
        }
      };
    });
  }

  // ---------------- Render Rehearsal Studio ----------------
  function getGradeInfo(pct) {
    if (pct >= 92) return { grade: "A+", cls: "is-great", title: "เป๊ะระดับโปร! พร้อมขึ้นพรีเซนต์จริงแล้ว" };
    if (pct >= 80) return { grade: "A", cls: "is-great", title: "ดีเยี่ยม! พูดตรงบทชัดเจนมาก" };
    if (pct >= 65) return { grade: "B", cls: "is-good", title: "ผ่านสบาย! แตะคำสีส้มเพื่อเกลาอีกนิดจะเป๊ะมาก" };
    return { grade: "C", cls: "is-try", title: "ยังตกหล่นบางช่วง ลองฟังเสียงตัวเองแล้วซ้อมอีกรอบนะ!" };
  }

  function getPaceFeedback(wpm, lang) {
    if (!wpm) return "";
    if (lang === "zh") {
      if (wpm < 90) return "ช้าและชัด เหมาะมือใหม่";
      if (wpm <= 190) return "จังหวะกำลังดีเป็นธรรมชาติ";
      return "ค่อนข้างเร็ว ลองเว้นหายใจอีกนิด";
    }
    if (wpm < 90) return "ช้านิดหน่อย ลองเชื่อมคำให้ลื่นขึ้น";
    if (wpm <= 155) return "จังหวะกำลังดีมากสำหรับพรีเซนต์ (110–150 คำ/นาที)";
    return "เร็วไปนิด ลองชะลอให้ผู้ฟังตามทัน";
  }

  function renderPractice(script) {
    mode = "practice";
    activeScriptRef = script;
    var root = $("myScriptsRoot");
    if (!root || !script) return;
    if (curLineIdx >= script.lines.length) curLineIdx = 0;

    var curLine = script.lines[curLineIdx];
    var isZh = script.lang === "zh";
    var curBest = Number((script.lineBests && script.lineBests[curLineIdx]) || 0);

    // Slim Story-style progress bars inside card (replaces bulky pill row!)
    var stepBarsHtml = "";
    if (practiceMode === "line" && script.lines.length > 1) {
      stepBarsHtml = '<div class="ms-step-bars" role="tablist" aria-label="เลือกท่อน">' + script.lines.map(function (ln, i) {
        var b = Number((script.lineBests && script.lineBests[i]) || 0);
        return '<button type="button" class="ms-step-bar ' + (i === curLineIdx ? "is-active" : "") + (b >= 80 ? " is-done" : "") + '" data-ms-jump="' + i + '" title="ท่อนที่ ' + (i + 1) + (b > 0 ? ' (' + b + '%)' : '') + '" aria-label="ท่อนที่ ' + (i + 1) + '"></button>';
      }).join("") + '</div>';
    }

    var speakerSvg = '<svg class="ui-icon-xs" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
    var slidersSvg = '<svg class="ui-icon-xs" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>';

    // Script Display Area (honors Full / Hint / Blind + Thai reading & translation toggles + Tap & Press-Drag to Speak!)
    var scriptDisplayHtml = "";
    var curReadingTh = getLineThaiReading(curLine, script.lang);
    var curNoteTh = (curLine && curLine.noteTh) ? curLine.noteTh.trim() : "";

    var pickBannerHtml = (pickSpanMode && memoryMode === "full")
      ? '<div class="ms-pick-banner">' +
          '<span>' + (pickSpanStartIdx >= 0 ? 'แตะคำสุดท้ายเพื่อฟังช่วงที่เลือก' : 'โหมดเลือกช่วงคำ: แตะคำเริ่มต้นก่อนเลย') + '</span>' +
          '<button type="button" class="ms-pick-cancel" id="btnMsCancelPick">ปิด</button>' +
        '</div>'
      : '';

    var spanBarHtml = selectedSpan
      ? '<div class="ms-span-bar" id="msSpanBar">' +
          '<span class="ms-span-badge">เลือกไว้ ' + selectedSpan.count + ' คำ</span>' +
          '<div class="ms-span-actions">' +
            '<button type="button" class="btn btn-primary btn-xs" id="btnMsReplaySpan">ฟังช่วงนี้</button>' +
            '<button type="button" class="btn btn-ghost btn-xs" id="btnMsClearSpan" aria-label="ล้างช่วงที่เลือก">&times;</button>' +
          '</div>' +
        '</div>'
      : '<div class="ms-span-bar" id="msSpanBar" hidden></div>';

    var wordCalloutHtml = tappedWordInfo
      ? '<div class="ms-word-callout" id="msWordCallout">' +
          '<span class="ms-wc-word">' + escapeHtml(tappedWordInfo.word) + '</span>' +
          (tappedWordInfo.readingTh ? '<span class="ms-wc-arrow">&rarr;</span><strong class="ms-wc-read">' + escapeHtml(tappedWordInfo.readingTh) + '</strong>' : '') +
          (tappedWordInfo.meaningTh ? '<span class="ms-wc-mean">(' + escapeHtml(tappedWordInfo.meaningTh) + ')</span>' : '') +
        '</div>'
      : '<div class="ms-word-callout" id="msWordCallout" hidden></div>';

    if (memoryMode === "blind") {
      scriptDisplayHtml =
        '<div class="ms-blind-box">' +
          '<strong>โหมดซ่อนบท (ท่องปากเปล่า)</strong>' +
          '<p class="muted">กดพูดจากความจำได้เลย พูดจบระบบจะเฉลยเทียบคำต่อคำ</p>' +
          (practiceMode === "line" && showReadingTh && curReadingTh ? '<p class="ms-reading-line">' + escapeHtml(curReadingTh) + '</p>' : '') +
          (practiceMode === "line" && showMeaningTh && curNoteTh ? '<p class="ms-meaning-line">' + escapeHtml(curNoteTh) + '</p>' : '') +
        '</div>';
    } else if (practiceMode === "line") {
      var lineContentHtml = memoryMode === "hint"
        ? escapeHtml(formatHintText(curLine.text, script.lang))
        : renderInteractiveWordsHtml(curLine.text, script.lang, 0);
      var leftMeta =
        '<div class="ms-line-meta-left">' +
          (curLine.speaker ? '<span class="ms-speaker-tag">' + escapeHtml(curLine.speaker) + '</span>' : '') +
          '<span class="ms-step-counter">ท่อน ' + (curLineIdx + 1) + '/' + script.lines.length + (curBest > 0 ? ' · ' + curBest + '%' : '') + '</span>' +
        '</div>';
      scriptDisplayHtml =
        '<div class="ms-script-line-focus" id="msLineFocusBox">' +
          '<div class="ms-line-focus-head">' +
            leftMeta +
            '<button type="button" class="ms-line-speak-btn" data-ms-speak-line="' + curLineIdx + '" title="กดเพื่อฟังทั้งประโยคนี้">' + speakerSvg + '<span>ฟังประโยค</span></button>' +
          '</div>' +
          pickBannerHtml +
          '<div class="ms-main-text" id="msInteractiveScriptArea">' + lineContentHtml + '</div>' +
          wordCalloutHtml +
          spanBarHtml +
          ((showReadingTh && curReadingTh) || showMeaningTh
            ? '<div class="ms-assist-lines">' +
                (showReadingTh && curReadingTh ? '<p class="ms-reading-line">' + escapeHtml(curReadingTh) + '</p>' : '') +
                (showMeaningTh
                  ? (curNoteTh
                      ? '<p class="ms-meaning-line">' + escapeHtml(curNoteTh) + '</p>'
                      : '<button type="button" class="ms-inline-tr-btn" id="btnMsTranslateLine"' + (isTranslating ? ' disabled' : '') + '>' + (isTranslating ? 'กำลังแปลไทย...' : '+ แปลไทยอัตโนมัติ') + '</button>')
                  : '') +
              '</div>'
            : '') +
        '</div>';
    } else {
      var runningOffset = 0;
      var hasMissingTranslation = script.lines.some(function (l) { return l.text && !l.noteTh; });
      scriptDisplayHtml =
        pickBannerHtml +
        wordCalloutHtml +
        spanBarHtml +
        '<div class="ms-full-script-list" id="msInteractiveScriptArea">' + script.lines.map(function (ln, idx) {
          var lineHtml = memoryMode === "hint"
            ? escapeHtml(formatHintText(ln.text, script.lang))
            : renderInteractiveWordsHtml(ln.text, script.lang, runningOffset);
          runningOffset += tokenizeTarget(ln.text, script.lang).length;
          var rTh = showReadingTh ? getLineThaiReading(ln, script.lang) : "";
          var mTh = showMeaningTh && ln.noteTh ? ln.noteTh.trim() : "";
          return '<div class="ms-full-line-item" data-ms-line-row="' + idx + '">' +
            '<span class="ms-full-idx">' + (idx + 1) + '</span>' +
            '<div class="ms-full-line-body">' +
              (ln.speaker ? '<span class="ms-speaker-inline">' + escapeHtml(ln.speaker) + ':</span> ' : '') +
              '<span class="ms-full-text">' + lineHtml + '</span>' +
              (rTh ? '<div class="ms-full-reading">' + escapeHtml(rTh) + '</div>' : '') +
              (mTh ? '<div class="ms-full-note">' + escapeHtml(mTh) + '</div>' : '') +
            '</div>' +
            '<button type="button" class="ms-line-icon-speak" data-ms-speak-line="' + idx + '" title="ฟังประโยคท่อนที่ ' + (idx + 1) + '" aria-label="ฟังประโยคท่อนที่ ' + (idx + 1) + '">' + speakerSvg + '</button>' +
          '</div>';
        }).join("") + '</div>' +
        (showMeaningTh && hasMissingTranslation
          ? '<div class="ms-translate-all-row"><button type="button" class="ms-inline-tr-btn" id="btnMsTranslateAll"' + (isTranslating ? ' disabled' : '') + '>' + (isTranslating ? 'กำลังแปลไทยทั้งบท...' : '+ แปลไทยทั้งบทอัตโนมัติ') + '</button></div>'
          : '');
    }

    // Clean, unambiguous Action Panel — ZERO cryptic 3-tab mic selector!
    var recPanelHtml = "";
    if (isRecording) {
      recPanelHtml =
        '<div class="ms-recording-live">' +
          '<div class="ms-rec-status-row">' +
            '<span class="ms-rec-dot" aria-hidden="true"></span>' +
            '<strong>' + (captureMode === "audio" ? "กำลังอัดเสียงของคุณ..." : "กำลังฟัง &amp; ตรวจเทียบกับบทแบบสด...") + '</strong>' +
            '<span class="ms-rec-timer" id="msRecTimer">00:00</span>' +
          '</div>' +
          (captureMode !== "check" && !isMobileDevice
            ? '<div class="ms-mic-meter-row"><span>ระดับเสียงไมค์</span><div class="ms-mic-meter-track"><div class="ms-mic-meter-fill" id="msMicLevelFill" style="width:6%"></div></div></div>'
            : '') +
          (captureMode !== "audio"
            ? '<div class="ms-live-match-row">' +
                '<span>ตรงตามบทแล้ว: <strong id="msLiveMatchPct">0%</strong></span>' +
                '<div class="ms-live-match-track"><div class="ms-live-match-fill" id="msLiveMatchFill" style="width:0%"></div></div>' +
              '</div>'
            : '') +
          '<p class="ms-live-transcript" id="msLiveTranscript">' + (captureMode === "audio" ? "กำลังบันทึกเสียงพูดของคุณไว้ฟังย้อนหลัง..." : "กำลังฟังเสียงของคุณ... พูดตามบทได้เลยครับ") + '</p>' +
          '<p class="ms-live-hint" id="msLiveHint" hidden></p>' +
          '<button type="button" class="btn btn-danger btn-block ms-stop-rec-btn" id="btnMsStopRec">' + (captureMode === "audio" ? "หยุดอัด &amp; ฟังเสียงตัวเอง" : "หยุดพูด &amp; ตรวจความเป๊ะ") + '</button>' +
        '</div>';
    } else {
      recPanelHtml =
        '<div class="ms-controls-row">' +
          '<button type="button" class="btn btn-primary ms-rec-main-btn" id="btnMsStartRec">' +
            '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>' +
            '<span>' + (captureMode === "check" ? "เริ่มพูด &amp; ตรวจตรงตามบท" : "อัดเสียง &amp; ตรวจตรงตามบท") + '</span>' +
          '</button>' +
          '<div class="ms-sub-controls">' +
            '<button type="button" class="btn btn-outline ms-sub-btn" id="btnMsListenModel">ฟังต้นแบบ</button>' +
            '<button type="button" class="btn btn-outline ms-sub-btn ms-rate-btn" id="btnMsToggleRate">' + (playbackRate < 0.9 ? "0.75x" : "1.0x") + '</button>' +
          '</div>' +
        '</div>' +
        '<p class="ms-mic-warn" id="msMicWarn" hidden></p>';
    }

    // Analysis Result + Self-Recording Playback Card
    var resultHtml = "";
    if (!isRecording && (lastAnalysis || lastRecordingUrl)) {
      var audioPlayerHtml =
        '<div class="ms-self-audio-box" id="msAudioWrap"' + (lastRecordingUrl ? "" : " hidden") + '>' +
          '<div class="ms-self-audio-head">' +
            '<strong>ฟังเสียงของคุณ (ตรงกับผลเทียบบทด้านล่าง)</strong>' +
            '<a class="btn btn-outline btn-xs" id="msDownloadAudio" href="' + escapeHtml(lastRecordingUrl) + '" download="baklae-speech.' + lastRecordingExt + '">โหลดเสียง</a>' +
          '</div>' +
          '<audio id="msSelfAudio" controls src="' + escapeHtml(lastRecordingUrl) + '" class="ms-audio-el"></audio>' +
        '</div>';

      var analysisBodyHtml = "";
      if (lastAnalysis && lastAnalysis.spoken) {
        var g = getGradeInfo(lastAnalysis.pct);
        var paceTxt = getPaceFeedback(lastAnalysis.wpm, script.lang);
        var chipsHtml = lastAnalysis.chips.map(function (ch) {
          if (ch.ok) {
            return '<button type="button" class="ms-wchip is-ok" data-ms-speak-word="' + escapeHtml(ch.speak) + '" title="แตะเพื่อฟังการออกเสียงคำนี้">' + escapeHtml(ch.display) + '</button>';
          }
          return '<button type="button" class="ms-wchip is-miss" data-ms-speak-word="' + escapeHtml(ch.speak) + '" title="แตะเพื่อฟังการออกเสียงคำนี้ช้าๆ">' + escapeHtml(ch.display) + '</button>';
        }).join(" ");

        analysisBodyHtml =
          '<div class="ms-grade-header ' + g.cls + '">' +
            '<div class="ms-grade-badge">' + g.grade + '</div>' +
            '<div class="ms-grade-copy">' +
              '<strong>ตรงตามบท ' + lastAnalysis.pct + '% (' + lastAnalysis.matched + '/' + lastAnalysis.total + ' คำ)</strong>' +
              '<small>' + g.title + '</small>' +
            '</div>' +
          '</div>' +
          (lastAnalysis.durationSec > 0
            ? '<div class="ms-metrics-strip">' +
                '<span>เวลาพูด: <strong>' + lastAnalysis.durationSec + ' วินาที</strong></span>' +
                (lastAnalysis.wpm ? '<span>ความเร็ว: <strong>' + lastAnalysis.wpm + ' คำ/นาที</strong>' + (paceTxt ? ' (' + paceTxt + ')' : '') + '</span>' : '') +
              '</div>'
            : '') +
          '<div class="ms-diff-section">' +
            '<div class="ms-diff-legend"><span class="ms-dot-ok"></span> พูดตรงเป๊ะ &nbsp;&nbsp; <span class="ms-dot-miss"></span> ตกหล่น/เพี้ยน (แตะคำไหนก็ได้เพื่อฟังเสียง)</div>' +
            '<div class="ms-word-diff">' + chipsHtml + '</div>' +
          '</div>' +
          '<details class="ms-heard-details"><summary>ดูข้อความที่ระบบได้ยินจากไมค์</summary><p>' + escapeHtml(lastAnalysis.spoken) + '</p></details>';
      } else if (lastAnalysis && lastAnalysis.audioOnly) {
        analysisBodyHtml =
          '<div class="ms-no-speech-box">' +
            '<strong>บันทึกเสียงเรียบร้อยแล้ว!</strong>' +
            '<p class="muted">กดฟังเสียงตัวเองด้านบนเพื่อเช็กน้ำเสียงและจังหวะพูดได้เลย หรือสลับไปโหมด <strong>ตรวจบท (ไม่ชนไมค์)</strong> เพื่อตรวจคำพูดตรงตามบทครับ</p>' +
          '</div>';
      } else if (lastAnalysis && !lastAnalysis.spoken) {
        var errCode = lastAnalysis.srError || "";
        var reasonTxt = "ลองพูดใกล้ไมค์ให้ชัดขึ้น และเว้นสัก 1 วินาทีหลังพูดจบก่อนกดหยุดครับ";
        if (errCode === "insecure") {
          reasonTxt = "เบราว์เซอร์บล็อกการใช้ไมค์บน HTTP — กรุณาเปิดเว็บผ่าน HTTPS หรือ localhost ครับ";
        } else if (errCode === "audio-capture" || (lastAnalysis.captureMode === "both" && lastRecordingUrl)) {
          reasonTxt = "ไมโครโฟนอุปกรณ์นี้ไม่สามารถอัดไฟล์เสียงพร้อมถอดคำพูดในเวลาเดียวกันได้ — กดปุ่มด้านล่างเพื่อสลับเป็นโหมด 'ตรวจบท (ไม่ชนไมค์)' แล้วลองพูดใหม่ได้เลยครับ!";
        } else if (errCode === "not-allowed" || errCode === "service-not-allowed") {
          reasonTxt = "เบราว์เซอร์ยังไม่ได้รับอนุญาตให้ใช้ไมโครโฟน กรุณากดอนุญาตสิทธิ์ไมค์แล้วลองใหม่ครับ";
        } else if (errCode === "network") {
          reasonTxt = "บริการถอดเสียงของเบราว์เซอร์เชื่อมต่ออินเทอร์เน็ตไม่ได้ กรุณาเช็กเน็ตหรือลองเปิดใน Google Chrome ครับ";
        } else if (errCode === "unsupported") {
          reasonTxt = "เบราว์เซอร์นี้ยังไม่รองรับระบบถอดเสียงอัตโนมัติ แนะนำเปิดผ่าน Google Chrome ครับ";
        }
        analysisBodyHtml =
          '<div class="ms-no-speech-box">' +
            '<strong>ระบบถอดเสียงไม่ได้ยินคำพูดชัดเจน' + (errCode ? ' (' + escapeHtml(errCode) + ')' : '') + '</strong>' +
            '<p class="muted">' + reasonTxt + '</p>' +
            (lastAnalysis.captureMode === "both"
              ? '<button type="button" class="btn btn-primary btn-sm" id="btnMsRetryCheckOnly">ลองใหม่แบบตรวจคำพูดอย่างเดียว (ไม่ชนไมค์)</button>'
              : '') +
          '</div>';
      }

      resultHtml = '<div class="ms-result-card">' + audioPlayerHtml + analysisBodyHtml + '</div>';
    }

    var navFooterHtml = practiceMode === "line" && script.lines.length > 1
      ? '<div class="ms-nav-footer">' +
          '<button type="button" class="btn btn-outline" id="btnMsPrevLine" ' + (curLineIdx === 0 ? "disabled" : "") + '>&lsaquo; ท่อนก่อนหน้า</button>' +
          '<button type="button" class="btn btn-primary" id="btnMsNextLine" ' + (curLineIdx >= script.lines.length - 1 ? "disabled" : "") + '>ท่อนถัดไป &rsaquo;</button>' +
        '</div>'
      : "";

    var optionsPanelHtml = optionsOpen
      ? '<div class="ms-options-panel" id="msOptionsPanel">' +
          '<div class="ms-opt-row">' +
            '<span>รูปแบบซ้อม</span>' +
            '<div class="segmented-control ms-seg-compact" role="group">' +
              '<button type="button" class="seg-btn ' + (practiceMode === "line" ? "is-active" : "") + '" data-ms-pmode="line">ทีละท่อน</button>' +
              '<button type="button" class="seg-btn ' + (practiceMode === "full" ? "is-active" : "") + '" data-ms-pmode="full">ทั้งบท</button>' +
            '</div>' +
          '</div>' +
          '<div class="ms-opt-row">' +
            '<span>การแสดงบท</span>' +
            '<div class="segmented-control ms-seg-compact" role="group">' +
              '<button type="button" class="seg-btn ' + (memoryMode === "full" ? "is-active" : "") + '" data-ms-mmode="full">แสดง</button>' +
              '<button type="button" class="seg-btn ' + (memoryMode === "hint" ? "is-active" : "") + '" data-ms-mmode="hint">ใบ้คำ</button>' +
              '<button type="button" class="seg-btn ' + (memoryMode === "blind" ? "is-active" : "") + '" data-ms-mmode="blind">ซ่อน</button>' +
            '</div>' +
          '</div>' +
          '<div class="ms-opt-row">' +
            '<span>โหมดไมค์</span>' +
            '<div class="segmented-control ms-seg-compact" role="group">' +
              '<button type="button" class="seg-btn ' + (captureMode !== "check" ? "is-active" : "") + '" data-ms-cmode="both">อัด + ตรวจ</button>' +
              '<button type="button" class="seg-btn ' + (captureMode === "check" ? "is-active" : "") + '" data-ms-cmode="check">ตรวจอย่างเดียว</button>' +
            '</div>' +
          '</div>' +
          '<div class="ms-opt-switches">' +
            '<button type="button" class="ms-toggle-chip ' + (showReadingTh ? "is-on" : "") + '" id="btnMsToggleReading"><span class="ms-tc-dot"></span><span>คำอ่านไทย</span></button>' +
            '<button type="button" class="ms-toggle-chip ' + (showMeaningTh ? "is-on" : "") + '" id="btnMsToggleMeaning"><span class="ms-tc-dot"></span><span>แปลไทย</span></button>' +
            (memoryMode === "full"
              ? '<button type="button" class="ms-toggle-chip ' + (pickSpanMode ? "is-on" : "") + '" id="btnMsTogglePickSpan"><span class="ms-tc-dot"></span><span>เลือกช่วงคำ</span></button>'
              : '') +
          '</div>' +
        '</div>'
      : '';

    root.innerHTML =
      '<div class="studio-topbar">' +
        '<button type="button" class="btn btn-outline btn-xs" id="btnMsBackToHub">&lsaquo; คลังบท</button>' +
        '<strong class="studio-topbar-title">' + escapeHtml(script.title) + '</strong>' +
        '<div class="ms-topbar-right">' +
          '<button type="button" class="btn btn-outline btn-xs ms-opt-trigger ' + (optionsOpen ? "is-active" : "") + '" id="btnMsToggleOptions" title="ตั้งค่าการแสดงผล">' + slidersSvg + '<span>ตัวเลือก</span></button>' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnMsEditThis">แก้ไข</button>' +
        '</div>' +
      '</div>' +
      optionsPanelHtml +
      '<div class="ms-practice-card">' +
        stepBarsHtml +
        scriptDisplayHtml +
        recPanelHtml +
      '</div>' +
      resultHtml +
      navFooterHtml;

    if ($("btnMsBackToHub")) $("btnMsBackToHub").onclick = function () { stopAll(); optionsOpen = false; renderHub(); };
    if ($("btnMsEditThis")) $("btnMsEditThis").onclick = function () { stopAll(); optionsOpen = false; openEditor(script.id); };
    if ($("btnMsToggleOptions")) $("btnMsToggleOptions").onclick = function () {
      optionsOpen = !optionsOpen;
      renderPractice(script);
    };
    if ($("btnMsCancelPick")) $("btnMsCancelPick").onclick = function () {
      pickSpanMode = false;
      pickSpanStartIdx = -1;
      renderPractice(script);
    };

    if ($("btnMsToggleReading")) $("btnMsToggleReading").onclick = function () {
      showReadingTh = !showReadingTh;
      saveDisplayPrefs();
      renderPractice(script);
    };
    if ($("btnMsToggleMeaning")) $("btnMsToggleMeaning").onclick = function () {
      showMeaningTh = !showMeaningTh;
      saveDisplayPrefs();
      renderPractice(script);
    };
    if ($("btnMsTogglePickSpan")) $("btnMsTogglePickSpan").onclick = function () {
      pickSpanMode = !pickSpanMode;
      pickSpanStartIdx = -1;
      if (!pickSpanMode) selectedSpan = null;
      renderPractice(script);
    };

    if ($("btnMsTranslateLine")) $("btnMsTranslateLine").onclick = function () {
      if (isTranslating || !curLine || !curLine.text) return;
      isTranslating = true;
      renderPractice(script);
      translateTextToThai(curLine.text, script.lang).then(function (tr) {
        isTranslating = false;
        if (tr) {
          var fresh = findScript(script.id) || script;
          if (fresh.lines[curLineIdx]) fresh.lines[curLineIdx].noteTh = tr;
          updateScript(fresh);
          script = fresh;
          if (hooks.showToast) hooks.showToast("แปลไทยสำเร็จ!", "บันทึกคำแปลเก็บไว้ในบทนี้ให้แล้ว", "trophy");
        } else if (hooks.showToast) {
          hooks.showToast("แปลอัตโนมัติไม่สำเร็จ", "ลองเช็กอินเทอร์เน็ต หรือกดปุ่ม 'แก้ไข' เพื่อพิมพ์คำแปลเองได้ครับ", "info");
        }
        renderPractice(script);
      });
    };

    if ($("btnMsTranslateAll")) $("btnMsTranslateAll").onclick = function () {
      if (isTranslating) return;
      isTranslating = true;
      renderPractice(script);
      var fresh = findScript(script.id) || script;
      var tasks = fresh.lines.map(function (ln) {
        if (!ln.text || (ln.noteTh && ln.noteTh.trim())) return Promise.resolve();
        return translateTextToThai(ln.text, fresh.lang).then(function (tr) {
          if (tr) ln.noteTh = tr;
        });
      });
      Promise.all(tasks).then(function () {
        isTranslating = false;
        updateScript(fresh);
        if (hooks.showToast) hooks.showToast("แปลไทยทั้งบทเรียบร้อย!", "บันทึกคำแปลเก็บไว้ให้แล้วครับ", "trophy");
        renderPractice(fresh);
      });
    };

    root.querySelectorAll("[data-ms-pmode]").forEach(function (btn) {
      btn.onclick = function () {
        if (isRecording) stopRecordingOnly();
        practiceMode = btn.getAttribute("data-ms-pmode") === "full" ? "full" : "line";
        selectedSpan = null;
        tappedWordInfo = null;
        lastAnalysis = null;
        renderPractice(script);
      };
    });
    root.querySelectorAll("[data-ms-mmode]").forEach(function (btn) {
      btn.onclick = function () {
        memoryMode = btn.getAttribute("data-ms-mmode") || "full";
        selectedSpan = null;
        tappedWordInfo = null;
        renderPractice(script);
      };
    });
    root.querySelectorAll("[data-ms-jump]").forEach(function (btn) {
      btn.onclick = function () {
        if (isRecording) stopRecordingOnly();
        curLineIdx = Number(btn.getAttribute("data-ms-jump")) || 0;
        selectedSpan = null;
        tappedWordInfo = null;
        lastAnalysis = null;
        renderPractice(script);
      };
    });

    root.querySelectorAll("[data-ms-cmode]").forEach(function (btn) {
      btn.onclick = function () {
        if (isRecording) stopRecordingOnly();
        captureMode = btn.getAttribute("data-ms-cmode") === "check" ? "check" : "both";
        saveDisplayPrefs();
        renderPractice(script);
      };
    });

    if ($("btnMsRetryCheckOnly")) $("btnMsRetryCheckOnly").onclick = function () {
      captureMode = "check";
      saveDisplayPrefs();
      lastAnalysis = null;
      startRecordingSession(script);
    };

    if ($("btnMsStartRec")) $("btnMsStartRec").onclick = function () {
      startRecordingSession(script);
    };
    if ($("btnMsStopRec")) $("btnMsStopRec").onclick = function () { finishRecordingAndAnalyze(script, null); };
    if ($("btnMsListenModel")) $("btnMsListenModel").onclick = function () { playNativeModel(script); };
    if ($("btnMsToggleRate")) $("btnMsToggleRate").onclick = function () {
      playbackRate = playbackRate < 0.9 ? 1.0 : 0.75;
      renderPractice(script);
    };
    if ($("btnMsPrevLine")) $("btnMsPrevLine").onclick = function () {
      if (curLineIdx > 0) { stopAll(); curLineIdx -= 1; selectedSpan = null; tappedWordInfo = null; lastAnalysis = null; renderPractice(script); }
    };
    if ($("btnMsNextLine")) $("btnMsNextLine").onclick = function () {
      if (curLineIdx < script.lines.length - 1) { stopAll(); curLineIdx += 1; selectedSpan = null; tappedWordInfo = null; lastAnalysis = null; renderPractice(script); }
    };
    if ($("btnMsManualCheck")) $("btnMsManualCheck").onclick = function () {
      var val = $("msManualTranscript") ? $("msManualTranscript").value.trim() : "";
      if (!val) return;
      finishRecordingAndAnalyze(script, val);
    };

    function applySpanHighlight(minIdx, maxIdx) {
      var wordEls = root.querySelectorAll(".ms-tap-word[data-ms-widx]");
      var picked = [];
      wordEls.forEach(function (el) {
        var wi = Number(el.getAttribute("data-ms-widx"));
        var inside = minIdx >= 0 && wi >= minIdx && wi <= maxIdx;
        el.classList.toggle("is-range-sel", inside);
        if (inside) picked.push(el.textContent.trim());
      });
      return picked;
    }

    function updateSpanBarDom(spanObj) {
      var bar = $("msSpanBar");
      if (!bar) return;
      if (!spanObj || !spanObj.text) {
        bar.hidden = true;
        bar.innerHTML = "";
        return;
      }
      bar.hidden = false;
      bar.innerHTML =
        '<span class="ms-span-badge">เลือกไว้ ' + spanObj.count + ' คำ</span>' +
        '<div class="ms-span-actions">' +
          '<button type="button" class="btn btn-primary btn-xs" id="btnMsReplaySpan">ฟังช่วงนี้</button>' +
          '<button type="button" class="btn btn-ghost btn-xs" id="btnMsClearSpan" aria-label="ล้างช่วงที่เลือก">&times;</button>' +
        '</div>';
      if ($("btnMsReplaySpan")) $("btnMsReplaySpan").onclick = function () {
        speakSingleUnit(spanObj.text, script.lang, playbackRate < 0.9);
      };
      if ($("btnMsClearSpan")) $("btnMsClearSpan").onclick = function () {
        selectedSpan = null;
        applySpanHighlight(-1, -1);
        updateSpanBarDom(null);
      };
    }

    function updateWordCalloutDom(info) {
      var box = $("msWordCallout");
      if (!box) return;
      if (!info || !info.word) {
        box.hidden = true;
        box.innerHTML = "";
        return;
      }
      box.hidden = false;
      box.innerHTML =
        '<span class="ms-wc-word">' + escapeHtml(info.word) + '</span>' +
        (info.readingTh ? '<span class="ms-wc-arrow">&rarr;</span><strong class="ms-wc-read">' + escapeHtml(info.readingTh) + '</strong>' : '') +
        (info.meaningTh ? '<span class="ms-wc-mean">(' + escapeHtml(info.meaningTh) + ')</span>' : '');
    }

    if (selectedSpan) {
      applySpanHighlight(selectedSpan.start, selectedSpan.end);
      updateSpanBarDom(selectedSpan);
    }

    // Unified Tap-Word + Mobile Touch Press-Hold-Drag + Desktop Mouse Drag + 2-Tap Pick Mode!
    var interactiveArea = $("msInteractiveScriptArea");
    if (interactiveArea && memoryMode === "full") {
      var dragStartIdx = -1;
      var dragCurIdx = -1;
      var dragStartX = 0;
      var dragStartY = 0;
      var isRangeSelecting = false;
      var holdTimer = 0;
      var dragMovedEnough = false;
      var lastTouchEndMs = 0;

      function clearHoldTimer() {
        if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0; }
      }

      // Finds the word directly under (x, y) OR nearest word within 18px (handles gaps between words/lines!)
      function getWordElAtPoint(x, y) {
        var el = document.elementFromPoint(x, y);
        var hit = el && el.closest ? el.closest(".ms-tap-word[data-ms-widx]") : null;
        if (hit) return hit;
        var all = interactiveArea.querySelectorAll(".ms-tap-word[data-ms-widx]");
        var best = null;
        var bestDist = 22;
        for (var i = 0; i < all.length; i++) {
          var rc = all[i].getBoundingClientRect();
          var cx = Math.max(rc.left, Math.min(x, rc.right));
          var cy = Math.max(rc.top, Math.min(y, rc.bottom));
          var d = Math.hypot(x - cx, y - cy);
          if (d < bestDist) {
            bestDist = d;
            best = all[i];
          }
        }
        return best;
      }

      function updateSelectionRange(startI, endI, liveHint) {
        var lo = Math.min(startI, endI);
        var hi = Math.max(startI, endI);
        var picked = applySpanHighlight(lo, hi);
        var joined = picked.join(isZh ? "" : " ");
        selectedSpan = {
          start: lo,
          end: hi,
          count: picked.length,
          text: joined,
          readingTh: autoGenerateThaiReading(joined, script.lang)
        };
        tappedWordInfo = null;
        updateWordCalloutDom(null);
        updateSpanBarDom(selectedSpan);
        if (liveHint) {
          var badge = $("msSpanBar") && $("msSpanBar").querySelector(".ms-span-badge");
          if (badge) badge.textContent = liveHint;
        }
      }

      function handleSingleWordTap(wIdx) {
        // If user enabled 2-tap "เลือกช่วงคำ" mode: 1st tap sets start, 2nd tap sets end & reads span!
        if (pickSpanMode) {
          if (pickSpanStartIdx < 0) {
            pickSpanStartIdx = wIdx;
            updateSelectionRange(wIdx, wIdx, "เลือกคำเริ่มต้นแล้ว — แตะคำสุดท้ายได้เลย!");
            var chip = $("btnMsTogglePickSpan");
            if (chip) {
              var sp = chip.querySelector("span:last-child");
              if (sp) sp.textContent = "แตะคำสุดท้ายเลย!";
            }
            return;
          }
          var s0 = pickSpanStartIdx;
          pickSpanStartIdx = -1;
          pickSpanMode = false;
          updateSelectionRange(s0, wIdx, null);
          var chip2 = $("btnMsTogglePickSpan");
          if (chip2) {
            chip2.classList.remove("is-on");
            var sp2 = chip2.querySelector("span:last-child");
            if (sp2) sp2.textContent = "เลือกช่วงคำ";
          }
          if (selectedSpan && selectedSpan.text) {
            speakSingleUnit(selectedSpan.text, script.lang, playbackRate < 0.9);
          }
          return;
        }

        var singleBtn = root.querySelector('.ms-tap-word[data-ms-widx="' + wIdx + '"]');
        if (!singleBtn) return;
        var word = singleBtn.getAttribute("data-ms-tap-word");
        if (!word) return;
        selectedSpan = null;
        applySpanHighlight(-1, -1);
        updateSpanBarDom(null);
        root.querySelectorAll(".ms-tap-word.is-speaking, .ms-full-line-item.is-speaking").forEach(function (el) {
          el.classList.remove("is-speaking");
        });
        singleBtn.classList.add("is-speaking");
        if (speakHighlightTimer) clearTimeout(speakHighlightTimer);
        speakHighlightTimer = setTimeout(function () { singleBtn.classList.remove("is-speaking"); }, 950);
        var wInfo = lookupWordInfo(word, script.lang);
        tappedWordInfo = { word: singleBtn.textContent.trim(), readingTh: wInfo.readingTh, meaningTh: wInfo.meaningTh };
        updateWordCalloutDom(tappedWordInfo);
        speakSingleUnit(word, script.lang, playbackRate < 0.9);
      }

      // ---- 1) NATIVE MOBILE TOUCH HANDLERS (100% reliable on Android Chrome & iOS Safari!) ----
      interactiveArea.addEventListener("touchstart", function (ev) {
        if (!ev.touches || ev.touches.length !== 1) return;
        var t = ev.touches[0];
        var targetWord = ev.target && ev.target.closest ? ev.target.closest(".ms-tap-word[data-ms-widx]") : null;
        if (!targetWord) return;

        dragStartIdx = Number(targetWord.getAttribute("data-ms-widx"));
        dragCurIdx = dragStartIdx;
        dragStartX = t.clientX;
        dragStartY = t.clientY;
        isRangeSelecting = false;
        dragMovedEnough = false;
        clearHoldTimer();

        if (!pickSpanMode) {
          holdTimer = setTimeout(function () {
            if (dragStartIdx < 0) return;
            isRangeSelecting = true;
            if (navigator.vibrate) { try { navigator.vibrate(18); } catch (e) {} }
            updateSelectionRange(dragStartIdx, dragStartIdx, "กำลังเลือกช่วงคำ — ลากนิ้วไปถึงคำสุดท้ายแล้วปล่อย");
          }, 180);
        }
      }, { passive: true });

      interactiveArea.addEventListener("touchmove", function (ev) {
        if (dragStartIdx < 0 || !ev.touches || !ev.touches.length) return;
        var t = ev.touches[0];
        var dx = Math.abs(t.clientX - dragStartX);
        var dy = Math.abs(t.clientY - dragStartY);

        if (!isRangeSelecting) {
          // If user drags horizontally across words, immediately enter range selection!
          if (!pickSpanMode && dx > 12 && dx >= dy) {
            clearHoldTimer();
            isRangeSelecting = true;
            dragMovedEnough = true;
          } else if (dy > 14 && dy > dx) {
            // Genuine vertical scroll -> cancel hold so scrolling feels natural
            clearHoldTimer();
            dragStartIdx = -1;
            return;
          } else {
            return;
          }
        }

        // Range selection is ACTIVE -> lock out browser scroll completely!
        if (ev.cancelable) ev.preventDefault();
        var overEl = getWordElAtPoint(t.clientX, t.clientY);
        if (!overEl) return;
        var overIdx = Number(overEl.getAttribute("data-ms-widx"));
        if (overIdx !== dragStartIdx) dragMovedEnough = true;
        if (overIdx !== dragCurIdx || dragMovedEnough) {
          dragCurIdx = overIdx;
          updateSelectionRange(dragStartIdx, dragCurIdx, "กำลังเลือก (" + (Math.abs(dragCurIdx - dragStartIdx) + 1) + " คำ) — ปล่อยนิ้วเพื่อฟัง");
        }
      }, { passive: false });

      function finishTouchGesture() {
        lastTouchEndMs = Date.now();
        clearHoldTimer();
        var sIdx = dragStartIdx;
        var eIdx = dragCurIdx;
        var wasRange = isRangeSelecting;
        var moved = dragMovedEnough;
        dragStartIdx = -1;
        dragCurIdx = -1;
        isRangeSelecting = false;
        dragMovedEnough = false;
        if (sIdx < 0) return;

        if (wasRange && (eIdx !== sIdx || moved) && selectedSpan && selectedSpan.text) {
          updateSelectionRange(sIdx, eIdx, null);
          speakSingleUnit(selectedSpan.text, script.lang, playbackRate < 0.9);
          return;
        }
        handleSingleWordTap(sIdx);
      }

      interactiveArea.addEventListener("touchend", function () {
        if (dragStartIdx < 0) return;
        finishTouchGesture();
      });
      interactiveArea.addEventListener("touchcancel", function () {
        clearHoldTimer();
        dragStartIdx = -1;
        dragCurIdx = -1;
        isRangeSelecting = false;
        dragMovedEnough = false;
      });

      // ---- 2) DESKTOP MOUSE HANDLERS (click 1 word OR click-drag across words) ----
      function onMouseMove(ev) {
        if (dragStartIdx < 0) return;
        var overEl = getWordElAtPoint(ev.clientX, ev.clientY);
        if (!overEl) return;
        var overIdx = Number(overEl.getAttribute("data-ms-widx"));
        if (overIdx !== dragStartIdx) {
          dragMovedEnough = true;
          isRangeSelecting = true;
        }
        if (isRangeSelecting) {
          dragCurIdx = overIdx;
          updateSelectionRange(dragStartIdx, dragCurIdx, null);
        }
      }

      function onMouseUp() {
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", onMouseUp);
        var sIdx = dragStartIdx;
        var eIdx = dragCurIdx;
        var wasRange = isRangeSelecting && (eIdx !== sIdx || dragMovedEnough);
        dragStartIdx = -1;
        dragCurIdx = -1;
        isRangeSelecting = false;
        dragMovedEnough = false;
        if (sIdx < 0) return;

        if (wasRange && selectedSpan && selectedSpan.text) {
          speakSingleUnit(selectedSpan.text, script.lang, playbackRate < 0.9);
          return;
        }
        handleSingleWordTap(sIdx);
      }

      interactiveArea.addEventListener("mousedown", function (ev) {
        if (Date.now() - lastTouchEndMs < 550) return; // ignore emulated mouse events after touch
        if (ev.button !== 0) return;
        var targetWord = ev.target && ev.target.closest ? ev.target.closest(".ms-tap-word[data-ms-widx]") : null;
        if (!targetWord) return;
        dragStartIdx = Number(targetWord.getAttribute("data-ms-widx"));
        dragCurIdx = dragStartIdx;
        dragStartX = ev.clientX;
        dragStartY = ev.clientY;
        isRangeSelecting = false;
        dragMovedEnough = false;
        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseup", onMouseUp);
      });

      // Prevent native iOS/Android context menu on long-press of script words
      interactiveArea.addEventListener("contextmenu", function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest(".ms-tap-word")) {
          ev.preventDefault();
        }
      });

      // Keep keyboard accessibility (Enter / Space) on single word buttons
      root.querySelectorAll(".ms-tap-word[data-ms-tap-word]").forEach(function (btn) {
        btn.onkeydown = function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            handleSingleWordTap(Number(btn.getAttribute("data-ms-widx")));
          }
        };
      });
    }

    // Tap ANY sentence speaker button to hear that exact sentence immediately!
    root.querySelectorAll("[data-ms-speak-line]").forEach(function (btn) {
      btn.onclick = function (ev) {
        ev.stopPropagation();
        var li = Number(btn.getAttribute("data-ms-speak-line"));
        var ln = script.lines[li];
        if (!ln || !ln.text) return;
        root.querySelectorAll(".ms-tap-word.is-speaking, .ms-full-line-item.is-speaking, .ms-script-line-focus.is-speaking").forEach(function (el) {
          el.classList.remove("is-speaking");
        });
        var rowEl = root.querySelector('[data-ms-line-row="' + li + '"]') || $("msLineFocusBox");
        if (rowEl) {
          rowEl.classList.add("is-speaking");
          if (speakHighlightTimer) clearTimeout(speakHighlightTimer);
          speakHighlightTimer = setTimeout(function () { rowEl.classList.remove("is-speaking"); }, 2200);
        }
        speakSingleUnit(ln.text, script.lang, playbackRate < 0.9);
      };
    });

    // Tap ANY word chip in the analysis diff (both green & orange!) to hear it
    root.querySelectorAll("[data-ms-speak-word]").forEach(function (btn) {
      btn.onclick = function () {
        var word = btn.getAttribute("data-ms-speak-word");
        if (!word) return;
        speakSingleUnit(word, script.lang, true);
      };
    });

    if (isRecording) updateLiveRecUI();
  }

  function init(nextHooks) {
    hooks = Object.assign({}, hooks, nextHooks || {});
  }

  function openHub() {
    if (hooks && typeof hooks.showView === "function") hooks.showView("myscripts");
    renderHub();
  }

  function onAccountChanged() {
    // Strictly reset active session & reload ONLY the new account's scripts!
    stopAll();
    revokeLastRecording();
    activeScriptId = null;
    editingScriptId = null;
    editorDraft = null;
    selectedSpan = null;
    tappedWordInfo = null;
    lastAnalysis = null;
    pendingDeleteId = null;
    var viewEl = $("viewMyScripts");
    if (viewEl && viewEl.classList.contains("is-active")) {
      renderHub();
    }
  }

  window.LINGO_MY_SCRIPTS = {
    init: init,
    openHub: openHub,
    stop: stopAll,
    onAccountChanged: onAccountChanged,
    // Expose pure helpers for automated QA testing
    _analyzeSpeech: analyzeSpeech,
    _splitRawTextToLines: splitRawTextToLines,
    _autoGenerateThaiReading: autoGenerateThaiReading,
    _detectEffectiveLang: detectEffectiveLang,
    _mergeTranscriptParts: mergeTranscriptParts
  };
})();
