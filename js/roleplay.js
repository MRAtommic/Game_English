(function () {
  "use strict";

  // Mode 1: Interactive Roleplay Simulator (v112)
  // Real multi-voice Neural audio + Live Web Speech mic recognition + 3-style replies + Baklae coaching
  var hooks = null;
  var activeScenario = null;
  var curTurnIdx = 0;
  var chatLog = [];
  var totalScore = 0;
  var completedCount = 0;
  var showHelp = true;
  var showOptionsPanel = true;
  var currentAudio = null;
  var recognition = null;
  var isListening = false;
  var lastMicResult = null;
  var STORAGE_KEY = "baklae_roleplay_progress_v1";

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(obj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (e) {}
  }

  function getScenarios() {
    var d = window.LINGO_DATA;
    return (d && Array.isArray(d.ROLEPLAY_SCENARIOS)) ? d.ROLEPLAY_SCENARIOS : [];
  }

  function stopAll() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (e) {}
      currentAudio = null;
    }
    if (recognition && isListening) {
      try { recognition.stop(); } catch (e) {}
      isListening = false;
    }
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.stopSpeaking === "function") {
      try { window.LINGO_AUDIO.stopSpeaking(); } catch (e) {}
    }
  }

  function playPartnerAudio(scenarioId, turnIndex, fallbackText, lang, forceSlow) {
    stopAll();
    if (forceSlow || (activeScenario && activeScenario.useTts)) {
      speakTts(fallbackText, lang, Boolean(forceSlow));
      return;
    }
    var url = "assets/roleplay/audio/" + scenarioId + "-t" + (turnIndex + 1) + ".mp3";
    try {
      var a = new Audio(url);
      currentAudio = a;
      a.onerror = function () {
        if (currentAudio !== a) return;
        currentAudio = null;
        speakTts(fallbackText, lang);
      };
      var p = a.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          if (currentAudio === a) {
            currentAudio = null;
            speakTts(fallbackText, lang);
          }
        });
      }
    } catch (e) {
      speakTts(fallbackText, lang);
    }
  }

  function speakTts(text, lang, slow) {
    if (!window.LINGO_AUDIO) return;
    if (lang === "zh" && typeof window.LINGO_AUDIO.speakChinese === "function") {
      window.LINGO_AUDIO.speakChinese(text, Boolean(slow));
    } else if (typeof window.LINGO_AUDIO.speakEnglish === "function") {
      window.LINGO_AUDIO.speakEnglish(text, Boolean(slow));
    }
  }

  function normalizeText(str, lang) {
    var s = String(str || "").toLowerCase();
    if (lang === "zh") {
      return s.replace(/[^\u4e00-\u9fff0-9]/g, "");
    }
    return s.replace(/[^a-z0-9\s']/g, " ").replace(/\s+/g, " ").trim();
  }

  var EN_STOPWORDS = {
    a: 1, an: 1, the: 1, i: 1, me: 1, my: 1, you: 1, your: 1, it: 1, is: 1, am: 1, are: 1,
    to: 1, of: 1, in: 1, on: 1, at: 1, for: 1, and: 1, or: 1, be: 1, do: 1, that: 1, this: 1,
    so: 1, very: 1, just: 1, with: 1
  };
  var ZH_STOPCHARS = {
    "的": 1, "了": 1, "我": 1, "你": 1, "您": 1, "他": 1, "她": 1, "们": 1,
    "是": 1, "在": 1, "吧": 1, "呀": 1, "啊": 1, "呢": 1, "吗": 1, "就": 1, "也": 1, "都": 1,
    "好": 1, "很": 1, "想": 1, "要": 1, "去": 1, "来": 1, "有": 1, "不": 1, "没": 1, "这": 1,
    "那": 1, "个": 1, "一": 1, "点": 1, "请": 1, "问": 1, "今": 1, "天": 1, "能": 1, "可": 1,
    "以": 1, "会": 1, "对": 1, "挺": 1, "真": 1, "太": 1, "哦": 1, "啦": 1, "给": 1, "和": 1,
    "还": 1, "再": 1, "把": 1, "跟": 1, "看": 1, "说": 1, "用": 1, "做": 1, "到": 1, "下": 1, "上": 1
  };

  function wordsRoughMatch(a, b) {
    if (a === b) return true;
    // Learner-friendly tolerance: minor plural/tense/contraction slip on 4+ letter words (e.g. want/wanted, bag/bags)
    if (a.length >= 4 && b.length >= 4) {
      if (a.indexOf(b) === 0 && a.length - b.length <= 2) return true;
      if (b.indexOf(a) === 0 && b.length - a.length <= 2) return true;
    }
    return false;
  }

  function lcsCount(targetArr, spokenArr, fuzzy) {
    var m = targetArr.length;
    var n = spokenArr.length;
    if (!m || !n) return 0;
    var dp = [];
    for (var i = 0; i <= m; i++) dp[i] = new Array(n + 1).fill(0);
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        var eq = fuzzy ? wordsRoughMatch(targetArr[r - 1], spokenArr[c - 1]) : (targetArr[r - 1] === spokenArr[c - 1]);
        dp[r][c] = eq ? dp[r - 1][c - 1] + 1 : Math.max(dp[r - 1][c], dp[r][c - 1]);
      }
    }
    return dp[m][n];
  }

  // Learner-friendly F1.4 score (favors recall so small accent slips pass, while blocking garbage stuffing!)
  function fBetaPct(matched, targetLen, spokenLen) {
    if (!matched || !targetLen || !spokenLen) return 0;
    var recall = matched / targetLen;
    var precision = matched / spokenLen;
    var beta2 = 1.96; // beta = 1.4
    var score = ((1 + beta2) * precision * recall) / (beta2 * precision + recall);
    return Math.max(0, Math.min(100, Math.round(score * 100)));
  }

  var EN_POLITE = {
    please: 1, thank: 1, thanks: 1, appreciate: 1, could: 1, would: 1, may: 1, excuse: 1,
    sorry: 1, sure: 1, glad: 1, happy: 1, wonderful: 1, great: 1, awesome: 1, kindly: 1, welcome: 1
  };
  var ZH_POLITE = ["请问", "麻烦", "谢谢", "感谢", "不好意思", "您好", "可以吗", "行吗", "辛苦", "客气", "好的", "明白"];

  var EN_CONCEPTS = {
    drink: ["coffee","latte","cappuccino","americano","espresso","mocha","tea","matcha","chocolate","juice","water","smoothie","drink","cup","iced","ice","hot","order","want","have","get","give","brew","frappe","macchiato","milk"],
    size_milk: ["small","medium","large","big","regular","tall","grande","venti","oat","soy","almond","coconut","skim","whole","dairy","milk","sugar","sweet","less","ice","extra","size","none","normal"],
    food_togo: ["here","go","takeaway","take","away","stay","sit","eat","croissant","cake","muffin","sandwich","cookie","pastry","bread","food","snack","hungry","nothing","drink","only","bagel","donut"],
    warm_name: ["warm","warmed","heat","heated","hot","cold","name","call","under","alex","john","mike","anna","david","sarah","yes","sure","nope","fine","okay","good","no"],
    payment: ["card","credit","debit","visa","mastercard","cash","pay","apple","tap","scan","receipt","bill","total","change","dollar","dollars","price","much","cost","wallet"],
    thanks_bye: ["thank","thanks","appreciate","great","good","nice","wonderful","day","night","evening","bye","goodbye","see","soon","take","care","shift","weekend","welcome","will","cheers","later"],
    documents: ["passport","boarding","pass","ticket","id","visa","paper","papers","document","documents","here","sure","morning","afternoon","evening","hello","hi"],
    purpose: ["travel","traveling","trip","vacation","holiday","tourist","tourism","sightseeing","visit","visiting","business","work","conference","meeting","friend","friends","family","fun","relax","explore","study"],
    duration_hotel: ["day","days","night","nights","week","weeks","month","stay","staying","hotel","hostel","airbnb","resort","downtown","center","city","booked","near","one","two","three","four","five","six","seven","eight","nine","ten"],
    solo_job: ["alone","solo","myself","friend","friends","family","partner","wife","husband","group","work","job","engineer","designer","teacher","student","doctor","nurse","office","company","manager","developer","staff","worker","business","thailand","bangkok"],
    return_customs: ["return","back","fly","flying","flight","ticket","sunday","monday","tuesday","wednesday","thursday","friday","saturday","declare","nothing","food","gift","gifts","customs","yes","no","none","clear"],
    checkin: ["check","checkin","reservation","reserve","booked","booking","room","name","online","night","nights","stay","staying","passport"],
    room_pref: ["quiet","silent","peaceful","non","smoking","smoke","high","higher","upper","floor","view","elevator","lift","twin","king","double","queen","bed","away","clean","window","balcony"],
    hotel_info: ["breakfast","morning","eat","food","time","serve","served","floor","where","wifi","password","internet","checkout","check","out","late","noon","extend","bags","bag","luggage","suitcase","manage","help","hand","fine","myself"],
    interview_intro: ["experience","year","years","work","worked","background","service","customer","skill","skills","learner","quick","team","teams","solve","solving","problem","problems","love","enjoy","hardworking","graduated","company","career","international","marketing","sales","tech","design","manage"],
    interview_strength: ["strength","strong","calm","pressure","organize","organized","reliable","deadline","time","deliver","communicate","communication","leader","leadership","teamwork","teammates","detail","creative","fast","problem","help","focused","patient"],
    interview_challenge: ["challenge","problem","issue","client","customer","urgent","deadline","project","team","listen","listened","solve","solved","fix","fixed","resolve","resolved","coordinate","step","steps","calm","result","together","finish","finished","early"],
    interview_why: ["company","product","products","culture","innovative","grow","growth","career","contribute","contributing","role","position","match","matches","skills","learn","improve","mission","team","admire","love","like","supportive"],
    interview_question: ["question","questions","success","month","months","team","culture","next","step","hear","back","expect","role","enjoy","typical","day","training","feedback","update","excited","opportunity","forward"],
    pharmacy_symptom: ["sick","ill","cold","flu","sore","throat","stuffy","runny","nose","cough","coughing","sneeze","fever","headache","stomach","hurt","hurts","pain","ache","dizzy","tired","yesterday","medicine","pharmacy","help","feel","feeling"],
    pharmacy_allergy: ["allergy","allergies","allergic","fever","temperature","cough","dry","wet","medicine","drug","drugs","pill","tablet","none","no","yes","slight","mild","little","healthy"],
    pharmacy_usage: ["drowsy","sleepy","sleep","awake","drive","sightsee","sightseeing","work","non","tablet","pill","pills","hour","hours","meal","meals","food","eat","eating","water","warm","avoid","alcohol","tissue","tissues","handy","total","much","cost","card","cash"],
    store_return: ["return","exchange","swap","change","refund","money","jacket","coat","shirt","pants","shoes","dress","item","size","small","smaller","large","larger","medium","tight","big","loose","fit","fits","yesterday","receipt","tag","tags","try","tried","black","blue","olive","green","color","suit","policy","bag","paper","glove"]
  };

  var ZH_CONCEPTS = {
    drink: ["奶茶","咖啡","绿茶","红茶","乌龙","拿铁","美式","果汁","珍珠","芝士","中杯","大杯","小杯","一杯","喝茶","喝水","点单"],
    ice_sugar: ["少冰","去冰","正常冰","热饮","加冰","半糖","微糖","无糖","少糖","全糖","布丁","椰果","珍珠","小料","甜度","加料"],
    takeaway_pay: ["打包","带走","堂食","喝不完","划算","微信","支付宝","扫码","二维码","支付","付款","付钱","付好","现金","刷卡","转过去","核对"],
    bargain: ["多少钱","怎么卖","便宜","砍价","优惠","打折","老板","扇子","蓝色","红色","颜色","成交","两把","一把","礼物","爽快","真心","太贵"],
    directions: ["地铁","地铁站","怎么走","红绿灯","左拐","右拐","往前走","直走","故宫","号线","换乘","进站","买票","乘车码","指路","走路","几分钟"],
    hotel: ["入住","预订","订房","房间","护照","无烟","安静","楼层","早餐","几点","包含","退房","行李","寄存","前台","延迟","电梯","房卡","刷卡","密码"],
    pharmacy: ["感冒","喉咙","嗓子","流鼻涕","咳嗽","发烧","头痛","过敏","感冒药","犯困","睡觉","温水","饭后","三次","一袋","饮食","杯子","提醒","不舒服"],
    hotpot_time: ["有空","几点","见面","碰头","下班","取号","排队","准时","周五","不见不散"],
    hotpot_food: ["火锅","鸳鸯锅","微辣","麻辣","番茄","吃辣","虾滑","牛肉","青菜","蔬菜","豆腐","菌菇","金针菇","配菜","毛肚"],
    hotpot_pay: ["请客","aa","下次","微信","定位","不见不散","到时候见"],
    thanks_bye: ["谢谢","感谢","辛苦","客气","再见","拜拜","慢走","保重","生意兴隆","贴心","大忙","吉言","到时候见","收到了"]
  };

  function getTurnConceptBank(turn, scenario, lang) {
    var bank = {};
    var conceptMap = lang === "zh" ? ZH_CONCEPTS : EN_CONCEPTS;
    // Combine text from options + partner prompt to auto-detect ALL relevant concept groups for this turn
    var combined = (turn.partnerText || "") + " " + (turn.options || []).map(function (o) { return o.text; }).join(" ");
    var normComb = normalizeText(combined, lang);

    // 1. Always add meaningful words from the 3 sample options themselves
    (turn.options || []).forEach(function (opt) {
      var nt = normalizeText(opt.text, lang);
      if (lang === "zh") {
        nt.split("").forEach(function (ch) {
          if (!ZH_STOPCHARS[ch]) bank[ch] = 1;
        });
      } else {
        nt.split(" ").filter(Boolean).forEach(function (w) {
          if (w.length >= 2 && !EN_STOPWORDS[w]) bank[w] = 1;
        });
      }
    });

    // 2. Activate matching domain concept groups so ANY valid freestyle synonym works!
    Object.keys(conceptMap).forEach(function (groupKey) {
      var terms = conceptMap[groupKey];
      var hits = 0;
      for (var i = 0; i < terms.length; i++) {
        var term = terms[i];
        if (lang === "zh") {
          if (normComb.indexOf(term) !== -1) hits++;
        } else {
          var reWord = new RegExp("(^|\\s)" + term + "(\\s|$)");
          if (reWord.test(normComb)) hits++;
        }
        if (hits >= 2) break;
      }
      if (hits >= 2) {
        terms.forEach(function (t) { bank[t] = 1; });
      }
    });

    return bank;
  }

  function evaluateFreestyleSemantic(spoken, turn, scenario, lang) {
    var normSpoken = normalizeText(spoken, lang);
    if (!normSpoken) return { pct: 0, passed: false, breakdown: null, isFreestyle: false };

    // Reject pure numbers unless the turn expects numbers/prices/times
    var compactDigits = normSpoken.replace(/\s+/g, "");
    if (/^\d+$/.test(compactDigits)) {
      var optDigits = normalizeText((turn.options || []).map(function (o) { return o.text; }).join(" "), lang);
      if (optDigits.indexOf(compactDigits) === -1) {
        return { pct: 0, passed: false, breakdown: null, isFreestyle: false };
      }
    }

    var bank = getTurnConceptBank(turn, scenario, lang);
    var relevantHits = 0;
    var uniqueHitMap = {};
    var totalTokens = 0;
    var uniqueSpokenTokens = {};
    var politeHits = 0;

    if (lang === "zh") {
      var chars = normSpoken.split("");
      totalTokens = chars.length;
      chars.forEach(function (c) { uniqueSpokenTokens[c] = 1; });

      var zhMultiHits = 0;
      var zhSingleHits = 0;
      // Check multi-char concept terms first (strong signal!), then single chars
      Object.keys(bank).forEach(function (term) {
        if (term.length >= 2 && normSpoken.indexOf(term) !== -1 && !uniqueHitMap[term]) {
          uniqueHitMap[term] = 1;
          relevantHits += 2;
          zhMultiHits += 1;
        }
      });
      chars.forEach(function (c) {
        if (!ZH_STOPCHARS[c] && bank[c] && !uniqueHitMap[c]) {
          uniqueHitMap[c] = 1;
          relevantHits += 1;
          zhSingleHits += 1;
        }
      });
      ZH_POLITE.forEach(function (p) {
        if (normSpoken.indexOf(p) !== -1) politeHits++;
      });
      // Prevent random gibberish accidentally matching 1 single Hanzi character (e.g. "恐龙" matching "龙" in "乌龙茶")
      if (zhMultiHits === 0 && zhSingleHits < 2) {
        return { pct: 0, passed: false, breakdown: null, isFreestyle: false };
      }
    } else {
      var words = normSpoken.split(" ").filter(Boolean);
      totalTokens = words.length;
      words.forEach(function (w) { uniqueSpokenTokens[w] = 1; });

      var bankKeys = Object.keys(bank);
      words.forEach(function (w) {
        if (w.length < 2 || EN_STOPWORDS[w]) return;
        if (EN_POLITE[w]) politeHits++;
        if (uniqueHitMap[w]) return;
        if (bank[w] || bankKeys.some(function (bk) { return wordsRoughMatch(w, bk); })) {
          uniqueHitMap[w] = 1;
          relevantHits += 1;
        }
      });
    }

    // Anti-spam check: repetitive single-word spam (e.g. "coffee coffee coffee coffee") or ultra-low uniqueness
    var uniqCount = Object.keys(uniqueSpokenTokens).length;
    var diversity = totalTokens ? (uniqCount / totalTokens) : 0;
    if (totalTokens >= 4 && diversity < 0.45) {
      return { pct: 18, passed: false, breakdown: null, isFreestyle: false };
    }

    // Must have real domain relevance (at least 1 strong topic word; if only polite word like "please" on non-thanks turn, require >= 2)
    var isThanksTurn = Boolean(bank["thank"] || bank["thanks"] || bank["谢谢"] || bank["再见"]);
    var nonPoliteHits = 0;
    Object.keys(uniqueHitMap).forEach(function (k) {
      if (lang === "en" ? !EN_POLITE[k] : ZH_POLITE.indexOf(k) === -1) nonPoliteHits++;
    });
    if (relevantHits === 0 || (!isThanksTurn && nonPoliteHits === 0)) {
      return { pct: 0, passed: false, breakdown: null, isFreestyle: false };
    }

    // Anti-garbage-stuffing precision check: at least 28% of spoken content words/chars should relate to the context or politeness
    var matchedSpan = relevantHits + politeHits;
    var relevanceRatio = totalTokens ? Math.min(1, (matchedSpan * (lang === "zh" ? 1.15 : 1.35)) / totalTokens) : 0;
    if (totalTokens >= (lang === "zh" ? 18 : 14) && relevanceRatio < 0.32) {
      return { pct: 32, passed: false, breakdown: null, isFreestyle: false };
    }

    // 4-Dimension Transparent Score (Max 100):
    // 1. Relevance (0..50)
    var dimRelevance = relevantHits >= 3 ? 50 : (relevantHits === 2 ? 44 : 36);
    // 2. Sentence Completeness (0..22)
    var dimSentence = lang === "zh"
      ? (totalTokens >= 6 ? 22 : totalTokens >= 4 ? 17 : totalTokens >= 2 ? 12 : 8)
      : (totalTokens >= 5 ? 22 : totalTokens >= 3 ? 17 : totalTokens === 2 ? 12 : 8);
    // 3. Politeness & Natural Tone (0..18)
    var dimPolite = politeHits >= 2 ? 18 : (politeHits === 1 ? 14 : 6);
    // 4. Conciseness / Clarity (0..10)
    var dimClarity = Math.round(Math.min(1, relevanceRatio + 0.15) * 10);

    var totalPct = Math.max(0, Math.min(98, dimRelevance + dimSentence + dimPolite + dimClarity));
    var passed = totalPct >= 55 && (isThanksTurn || nonPoliteHits >= 1);

    return {
      pct: totalPct,
      passed: passed,
      isFreestyle: true,
      breakdown: {
        relevance: dimRelevance,
        sentence: dimSentence,
        polite: dimPolite,
        clarity: dimClarity
      }
    };
  }

  function scoreSpokenAgainstOptions(spoken, options, lang, turn, scenario) {
    var normSpoken = normalizeText(spoken, lang);
    if (!normSpoken) return { bestOpt: options[0], pct: 0, passed: false, keywordHits: 0, isFreestyle: false, breakdown: null };

    // Reject pure numbers/gibberish unless an option actually contains those digits
    var isPureDigits = /^\d+$/.test(normSpoken.replace(/\s+/g, ""));
    var bestPct = 0;
    var bestKwHits = 0;
    var bestPrec = 0;
    var bestOpt = options[0];

    options.forEach(function (opt) {
      var normTarget = normalizeText(opt.text, lang);
      if (!normTarget) return;
      if (isPureDigits && normTarget.indexOf(normSpoken.replace(/\s+/g, "")) === -1) return;

      var pct = 0;
      var kwHits = 0;
      var prec = 0;

      if (lang === "zh") {
        var tChars = normTarget.split("");
        var sChars = normSpoken.split("");
        var lcs = lcsCount(tChars, sChars, false);
        pct = fBetaPct(lcs, tChars.length, sChars.length);
        prec = sChars.length ? (lcs / sChars.length) : 0;
        var seen = {};
        tChars.forEach(function (c) {
          if (!ZH_STOPCHARS[c] && !seen[c]) {
            seen[c] = true;
            if (sChars.indexOf(c) !== -1) kwHits++;
          }
        });
      } else {
        var tWords = normTarget.split(" ").filter(Boolean);
        var sWords = normSpoken.split(" ").filter(Boolean);
        var lcsEn = lcsCount(tWords, sWords, true);
        pct = fBetaPct(lcsEn, tWords.length, sWords.length);
        prec = sWords.length ? (lcsEn / sWords.length) : 0;
        var seenW = {};
        tWords.forEach(function (w) {
          if (w.length >= 2 && !EN_STOPWORDS[w] && !seenW[w]) {
            seenW[w] = true;
            if (sWords.some(function (sw) { return wordsRoughMatch(w, sw); })) kwHits++;
          }
        });
      }

      if (pct > bestPct || (pct === bestPct && kwHits > bestKwHits)) {
        bestPct = pct;
        bestKwHits = kwHits;
        bestPrec = prec;
        bestOpt = opt;
      }
    });

    // Path A: Direct/Close Match against sample answers
    var shortOption = normalizeText(bestOpt.text, lang).replace(/\s+/g, "").length <= (lang === "zh" ? 4 : 16);
    var minKw = shortOption ? 1 : 2;
    var directPassed = bestPct >= 48 && bestKwHits >= minKw && bestPrec >= 0.35;

    // Path B: Smart Freestyle Semantic Intent Scorer (allows learner's OWN natural relevant sentences!)
    var free = turn ? evaluateFreestyleSemantic(spoken, turn, scenario, lang) : { pct: 0, passed: false, breakdown: null };

    if (directPassed && bestPct >= free.pct) {
      return {
        bestOpt: bestOpt,
        pct: Math.max(0, Math.min(100, bestPct)),
        passed: true,
        keywordHits: bestKwHits,
        isFreestyle: false,
        breakdown: null
      };
    }

    if (free.passed) {
      return {
        bestOpt: bestOpt,
        pct: free.pct,
        passed: true,
        keywordHits: Math.max(1, bestKwHits),
        isFreestyle: true,
        breakdown: free.breakdown
      };
    }

    return {
      bestOpt: bestOpt,
      pct: Math.max(bestPct >= 48 && bestPrec < 0.35 ? 32 : bestPct, free.pct),
      passed: false,
      keywordHits: bestKwHits,
      isFreestyle: false,
      breakdown: null
    };
  }

  function renderHub() {
    stopAll();
    activeScenario = null;
    var root = $("roleplayRoot");
    if (!root) return;

    var curLang = hooks && typeof hooks.getTargetLang === "function" ? hooks.getTargetLang() : "en";
    var isZh = curLang === "zh";
    var list = getScenarios().filter(function (s) { return s.lang === curLang; });
    var prog = loadProgress();
    var doneCount = list.filter(function (s) { return prog[s.id] && prog[s.id].done; }).length;

    root.innerHTML =
      '<div class="studio-wrap">' +
        '<div class="studio-topbar">' +
          '<button class="btn btn-outline btn-xs studio-back-btn" id="btnRpBackHome" type="button">' +
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
            '<span>หน้าหลัก</span>' +
          '</button>' +
          '<span class="studio-counter">ฝึกแล้ว ' + doneCount + " / " + list.length + " สถานการณ์</span>" +
        "</div>" +
        '<div class="studio-hero is-rp">' +
          '<span class="studio-kicker">' + (isZh ? "ซ้อมพูดจีนโต้ตอบจริง • เสียง Neural" : "ซ้อมคุยอังกฤษโต้ตอบจริง • กดไมค์พูดได้") + "</span>" +
          "<h1>" + (isZh ? "จำลองบทสนทนาภาษาจีน (情景对话)" : "จำลองบทสนทนาโต้ตอบจริง") + "</h1>" +
          '<p class="muted">' + (isZh
            ? "ฟังเจ้าของภาษาพูดจริง แล้วกดไมค์พูดโต้ตอบหรือเลือกสไตล์คำตอบ พร้อมพินอินและคำแนะนำจากบักแหล่"
            : "ฝึกโต้ตอบในสถานการณ์จริง กดไมค์พูดตอบเองหรือเลือกตอบ 3 สไตล์ พร้อมฟังเสียงเจ้าของภาษาและคำแนะนำจากบักแหล่") +
          "</p>" +
        "</div>" +
        '<div class="studio-cards-grid">' +
          list.map(function (sc) {
            var p = prog[sc.id];
            var isDone = Boolean(p && p.done);
            var best = p && p.bestScore ? p.bestScore : 0;
            return (
              '<article class="studio-card" style="--st-accent:' + escapeHtml(sc.accent) + '">' +
                '<div class="studio-card-top">' +
                  '<span class="studio-level-pill">' + escapeHtml(sc.level) + "</span>" +
                  (isDone ? '<span class="studio-done-pill">ผ่านแล้ว ' + best + "%</span>" : '<span class="studio-meta-pill">' + sc.turns.length + " รอบโต้ตอบ</span>") +
                "</div>" +
                '<h2>' + escapeHtml(sc.titleEn) + "</h2>" +
                '<p class="studio-card-th">' + escapeHtml(sc.titleTh) + "</p>" +
                '<p class="studio-card-desc muted">' + escapeHtml(sc.settingTh) + "</p>" +
                '<div class="studio-card-partner">คู่สนทนา: <strong>' + escapeHtml(sc.partnerName) + "</strong> (" + escapeHtml(sc.partnerRole) + ")</div>" +
                '<button type="button" class="btn btn-soft btn-sm studio-card-btn" data-open-rp="' + escapeHtml(sc.id) + '">' +
                  (isDone ? "ซ้อมโต้ตอบอีกรอบ" : "เริ่มคุยสถานการณ์นี้") +
                "</button>" +
              "</article>"
            );
          }).join("") +
        "</div>" +
      "</div>";

    $("btnRpBackHome").addEventListener("click", function () {
      stopAll();
      if (hooks && typeof hooks.goHome === "function") hooks.goHome();
    });
    root.querySelectorAll("[data-open-rp]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        startScenario(btn.getAttribute("data-open-rp"));
      });
    });
  }

  function startScenario(id) {
    var found = getScenarios().find(function (s) { return s.id === id; });
    if (!found) return;
    stopAll();
    activeScenario = found;
    curTurnIdx = 0;
    chatLog = [];
    totalScore = 0;
    completedCount = 0;
    lastMicResult = null;
    pushPartnerTurn(0);
    renderSession();
  }

  function pushPartnerTurn(idx) {
    var turn = activeScenario.turns[idx];
    if (!turn) return;
    chatLog.push({
      who: "partner",
      turnIdx: idx,
      text: turn.partnerText,
      pinyin: turn.partnerPinyin || "",
      th: turn.partnerTh
    });
    playPartnerAudio(activeScenario.id, idx, turn.partnerText, activeScenario.lang);
  }

  function submitUserReply(opt, spokenText, spokenScore, freestyleMeta) {
    if (!activeScenario) return;
    stopAll();
    var earned = typeof spokenScore === "number" ? spokenScore : (opt.score || 90);
    totalScore += earned;
    completedCount += 1;
    lastMicResult = null;

    var coachTip = opt.tip;
    var styleLabel = opt.style;
    if (spokenText) {
      var isTyped = Boolean(freestyleMeta && freestyleMeta.isTyped);
      if (freestyleMeta && freestyleMeta.isFreestyle) {
        styleLabel = isTyped
          ? (earned >= 85 ? ("พิมพ์ตอบเองยอดเยี่ยม • " + earned + "%") : ("พิมพ์ตอบตรงประเด็น • " + earned + "%"))
          : (earned >= 85 ? ("คิดตอบเองยอดเยี่ยม • " + earned + "%") : ("ตอบอิสระตรงประเด็น • " + earned + "%"));
        var bd = freestyleMeta.breakdown;
        if (bd && bd.sentence <= 12) {
          coachTip = 'ตรงประเด็นรอดแล้วครับ! รอบหน้าลองแต่งเป็นประโยคเต็มพร้อมคำสุภาพ เช่น "' + opt.text + '" จะยิ่งดูโปรขึ้นอีกเยอะเลย!';
        } else if (bd && bd.polite < 14) {
          coachTip = 'สื่อสารตรงเรื่องและเข้าใจง่ายมาก! ลองเติมคำสุภาพ (เช่น please / 麻烦 / 谢谢) หรือลองดูสำนวนเจ้าของภาษา: "' + opt.text + '"';
        } else {
          coachTip = 'เก่งมาก! คิดคำตอบเองได้ตรงสถานการณ์ เป็นประโยคชัดเจน และสุภาพเป็นธรรมชาติมากครับ! (ตัวอย่างอีกแบบ: "' + opt.text + '")';
        }
      } else {
        styleLabel = (isTyped ? "พิมพ์โต้ตอบ • แม่น " : "พูดด้วยไมค์ • แม่น ") + earned + "%";
      }
    }

    chatLog.push({
      who: "user",
      text: spokenText || opt.text,
      pinyin: spokenText ? "" : (opt.pinyin || ""),
      th: opt.th,
      tip: coachTip,
      style: styleLabel,
      score: earned,
      breakdown: (freestyleMeta && freestyleMeta.breakdown) || null
    });

    if (window.LINGO_AUDIO && window.LINGO_AUDIO.playCorrect) {
      window.LINGO_AUDIO.playCorrect();
    }

    curTurnIdx += 1;
    if (curTurnIdx < activeScenario.turns.length) {
      renderSession();
      setTimeout(function () {
        if (!activeScenario || curTurnIdx >= activeScenario.turns.length) return;
        pushPartnerTurn(curTurnIdx);
        renderSession();
      }, 650);
    } else {
      finishScenario();
    }
  }

  function finishScenario() {
    var avg = Math.round(totalScore / Math.max(1, completedCount));
    var prog = loadProgress();
    var prev = prog[activeScenario.id];
    var xp = (prev && prev.done) ? 12 : 25;
    prog[activeScenario.id] = {
      done: true,
      bestScore: Math.max(avg, (prev && prev.bestScore) || 0),
      updatedAt: Date.now()
    };
    saveProgress(prog);
    if (hooks && typeof hooks.awardXp === "function") {
      hooks.awardXp(xp, "ซ้อม Roleplay: " + activeScenario.titleTh);
    }
    renderSession(avg, xp);
  }

  function startMicListening() {
    if (!activeScenario || curTurnIdx >= activeScenario.turns.length) return;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      lastMicResult = { error: "เบราว์เซอร์นี้ไม่รองรับไมค์พูดอัตโนมัติ — แตะเลือกสไตล์คำตอบด้านล่างได้เลยครับ" };
      renderSession();
      return;
    }
    stopAll();
    var rec = new SR();
    recognition = rec;
    rec.lang = activeScenario.lang === "zh" ? "zh-CN" : "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    isListening = true;
    lastMicResult = null;
    renderSession();

    rec.onresult = function (ev) {
      isListening = false;
      var spoken = (ev.results && ev.results[0] && ev.results[0][0]) ? ev.results[0][0].transcript : "";
      var turn = activeScenario.turns[curTurnIdx];
      var match = scoreSpokenAgainstOptions(spoken, turn.options, activeScenario.lang, turn, activeScenario);
      if (!match.passed) {
        if (window.LINGO_AUDIO && window.LINGO_AUDIO.playWrong) {
          window.LINGO_AUDIO.playWrong();
        }
        lastMicResult = {
          error: 'ยังไม่เกี่ยวกับสถานการณ์รอบนี้ครับ (คะแนน ' + match.pct + '%) — ระบบได้ยินว่า "' + spoken + '" ลองตอบอิสระให้ตรงภารกิจ "' + turn.goalTh + '" หรือดูตัวอย่างด้านล่างได้เลย!'
        };
        renderSession();
        return;
      }
      submitUserReply(match.bestOpt, spoken, match.pct, match);
    };
    rec.onerror = function (ev) {
      isListening = false;
      lastMicResult = { error: ev && ev.error === "not-allowed" ? "กรุณาอนุญาตการใช้ไมโครโฟนในเบราว์เซอร์ก่อนนะครับ" : "ไม่ได้ยินเสียงพูด ลองกดไมค์พูดอีกครั้ง หรือแตะเลือกคำตอบด้านล่างได้เลยครับ" };
      renderSession();
    };
    rec.onend = function () {
      if (isListening) {
        isListening = false;
        renderSession();
      }
    };
    try {
      rec.start();
    } catch (e) {
      isListening = false;
      renderSession();
    }
  }

  function renderSession(finalAvg, xpAwarded) {
    var root = $("roleplayRoot");
    if (!root || !activeScenario) return;
    var isFinished = typeof finalAvg === "number";
    var totalTurns = activeScenario.turns.length;
    var curTurn = !isFinished ? activeScenario.turns[curTurnIdx] : null;
    var pct = Math.min(100, Math.round((completedCount / totalTurns) * 100));

    var chatHtml = chatLog.map(function (msg, i) {
      if (msg.who === "partner") {
        return (
          '<div class="rp-msg is-partner">' +
            '<div class="rp-avatar" aria-hidden="true">' + escapeHtml(activeScenario.partnerName.slice(0, 1)) + "</div>" +
            '<div class="rp-bubble">' +
              '<div class="rp-bubble-head">' +
                '<strong>' + escapeHtml(activeScenario.partnerName) + "</strong>" +
                '<div class="rp-bubble-actions">' +
                  '<button type="button" class="rp-replay-btn" data-rp-replay="' + msg.turnIdx + '" aria-label="ฟังซ้ำ">' +
                    '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>' +
                    '<span>ฟังซ้ำ</span>' +
                  "</button>" +
                  '<button type="button" class="rp-replay-btn is-slow" data-rp-replay-slow="' + msg.turnIdx + '" aria-label="ฟังช้าลง">' +
                    '<span>ฟังช้า</span>' +
                  "</button>" +
                "</div>" +
              "</div>" +
              '<p class="rp-text">' + escapeHtml(msg.text) + "</p>" +
              (showHelp && msg.pinyin ? '<p class="rp-pinyin">' + escapeHtml(msg.pinyin) + "</p>" : "") +
              (showHelp && msg.th ? '<p class="rp-th">' + escapeHtml(msg.th) + "</p>" : "") +
            "</div>" +
          "</div>"
        );
      }
      var bdHtml = msg.breakdown
        ? '<div class="rp-score-pills">' +
            '<span>ตรงประเด็น ' + msg.breakdown.relevance + "/50</span>" +
            '<span>ประโยค ' + msg.breakdown.sentence + "/22</span>" +
            '<span>สุภาพ ' + msg.breakdown.polite + "/18</span>" +
          "</div>"
        : "";
      return (
        '<div class="rp-msg is-user">' +
          '<div class="rp-bubble">' +
            '<div class="rp-bubble-head">' +
              '<span class="rp-style-chip">' + escapeHtml(msg.style || "คำตอบของคุณ") + "</span>" +
            "</div>" +
            '<p class="rp-text">' + escapeHtml(msg.text) + "</p>" +
            (showHelp && msg.pinyin ? '<p class="rp-pinyin">' + escapeHtml(msg.pinyin) + "</p>" : "") +
            bdHtml +
            (msg.tip ? '<div class="rp-coach-tip"><strong>บักแหล่แนะนำ:</strong> ' + escapeHtml(msg.tip) + "</div>" : "") +
          "</div>" +
        "</div>"
      );
    }).join("");

    var replyPanelHtml = "";
    if (isFinished) {
      replyPanelHtml =
        '<div class="rp-finish-card">' +
          '<span class="studio-kicker">จบการสนทนา • +' + xpAwarded + " XP</span>" +
          '<h3>ความธรรมชาติเฉลี่ย ' + finalAvg + "%</h3>" +
          '<p class="muted">เยี่ยมมาก! คุณโต้ตอบสถานการณ์ "' + escapeHtml(activeScenario.titleTh) + '" ได้ครบทั้ง ' + totalTurns + " รอบ</p>" +
          '<div class="rp-finish-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" id="btnRpReplay">ซ้อมอีกรอบ</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnRpDoneHub">เลือกสถานการณ์อื่น</button>' +
          "</div>" +
        "</div>";
    } else if (curTurn) {
      var clarifyPhrases = activeScenario.lang === "zh"
        ? [
            { text: "请再说一遍。", th: "ขอโทษ พูดอีกครั้งได้ไหม" },
            { text: "请说慢一点。", th: "พูดช้าลงหน่อยครับ" }
          ]
        : [
            { text: "Sorry, could you say that again?", th: "ขอโทษ ช่วยพูดซ้ำอีกทีได้ไหม" },
            { text: "Could you speak slower, please?", th: "ช่วยพูดช้าลงหน่อยได้ไหม" }
          ];
      replyPanelHtml =
        '<div class="rp-reply-dock">' +
          '<div class="rp-goal-bar">' +
            '<span class="rp-goal-label">ภารกิจรอบนี้:</span> ' +
            '<strong>' + escapeHtml(curTurn.goalTh) + "</strong>" +
          "</div>" +
          '<div class="rp-mic-row">' +
            '<button type="button" class="btn ' + (isListening ? "btn-danger" : "btn-primary") + ' btn-sm rp-mic-btn" id="btnRpMic">' +
              '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>' +
              '<span>' + (isListening ? "กำลังฟังเสียงพูด... (แตะเพื่อหยุด)" : "กดไมค์พูดโต้ตอบจริง") + "</span>" +
            "</button>" +
          "</div>" +
          '<form class="rp-text-form" id="rpTextForm">' +
            '<input type="text" class="rp-text-input" id="rpTextInput" placeholder="' + (activeScenario.lang === "zh" ? "หรือพิมพ์โต้ตอบภาษาจีนเองเลย..." : "หรือพิมพ์โต้ตอบภาษาอังกฤษเองจากศูนย์...") + '" autocomplete="off" />' +
            '<button type="button" class="btn btn-secondary btn-sm" id="btnRpTextSend">ส่งคำตอบ</button>' +
          "</form>" +
          (showHelp ? '<div class="rp-clarify-bar"><span>ฟังไม่ทัน? แตะใช้ประโยคขอให้พูดซ้ำ:</span>' +
            clarifyPhrases.map(function (cp) {
              return '<button type="button" class="rp-clarify-chip" data-rp-clarify="' + escapeHtml(cp.text) + '" title="' + escapeHtml(cp.th) + '">' + escapeHtml(cp.text) + "</button>";
            }).join("") +
          "</div>" : "") +
          (lastMicResult && lastMicResult.error ? '<p class="rp-mic-note">' + escapeHtml(lastMicResult.error) + "</p>" : "") +
          '<div class="rp-options-head">' +
            '<span>หรือแตะเลือกสไตล์คำตอบ</span>' +
            '<button type="button" class="rp-toggle-opts-btn" id="btnRpToggleOpts">' + (showOptionsPanel ? "ซ่อนโพย (ฝึกพูดเอง)" : "ดูตัวเลือก 3 สไตล์") + "</button>" +
          "</div>" +
          (showOptionsPanel ? '<div class="rp-options-list">' +
            curTurn.options.map(function (opt, idx) {
              return (
                '<div class="rp-opt-row">' +
                  '<button type="button" class="rp-opt-btn" data-rp-pick="' + idx + '">' +
                    '<span class="rp-opt-style">' + escapeHtml(opt.style) + "</span>" +
                    '<span class="rp-opt-text">' + escapeHtml(opt.text) + "</span>" +
                    (showHelp && opt.pinyin ? '<span class="rp-opt-pinyin">' + escapeHtml(opt.pinyin) + "</span>" : "") +
                    (showHelp ? '<span class="rp-opt-th">' + escapeHtml(opt.th) + "</span>" : "") +
                  "</button>" +
                  '<button type="button" class="rp-opt-listen" data-rp-sample="' + idx + '" title="ฟังตัวอย่างประโยคนี้" aria-label="ฟังตัวอย่าง">' +
                    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>' +
                  "</button>" +
                "</div>"
              );
            }).join("") +
          "</div>" : '<p class="rp-blind-hint muted">ซ่อนโพยอยู่ — ลองกดไมค์พูดโต้ตอบตามภารกิจด้านบนได้เลยครับ!</p>') +
        "</div>";
    }

    root.innerHTML =
      '<div class="studio-wrap" style="--st-accent:' + escapeHtml(activeScenario.accent) + '">' +
        '<div class="studio-topbar">' +
          '<button class="btn btn-outline btn-xs studio-back-btn" id="btnRpBackHub" type="button">' +
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>' +
            '<span>กลับ</span>' +
          "</button>" +
          '<strong class="studio-topbar-title">' + escapeHtml(activeScenario.titleTh) + "</strong>" +
          '<button class="btn btn-outline btn-xs" id="btnRpToggleHelp" type="button">' + (showHelp ? "ปิดแปล" : "เปิดแปล") + "</button>" +
        "</div>" +
        '<div class="studio-progress-bar"><div class="studio-progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="rp-chat-stage" id="rpChatStage">' + chatHtml + "</div>" +
        replyPanelHtml +
      "</div>";

    var chatStage = $("rpChatStage");
    if (chatStage) chatStage.scrollTop = chatStage.scrollHeight;

    $("btnRpBackHub").addEventListener("click", renderHub);
    $("btnRpToggleHelp").addEventListener("click", function () {
      showHelp = !showHelp;
      renderSession(finalAvg, xpAwarded);
    });

    root.querySelectorAll("[data-rp-replay]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tIdx = Number(btn.getAttribute("data-rp-replay"));
        var t = activeScenario.turns[tIdx];
        if (t) playPartnerAudio(activeScenario.id, tIdx, t.partnerText, activeScenario.lang, false);
      });
    });

    root.querySelectorAll("[data-rp-replay-slow]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tIdx = Number(btn.getAttribute("data-rp-replay-slow"));
        var t = activeScenario.turns[tIdx];
        if (t) playPartnerAudio(activeScenario.id, tIdx, t.partnerText, activeScenario.lang, true);
      });
    });

    root.querySelectorAll("[data-rp-clarify]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var phrase = btn.getAttribute("data-rp-clarify");
        if (phrase && curTurn) {
          var replaySlowPartner = function () {
            if (activeScenario && curTurnIdx < activeScenario.turns.length) {
              playPartnerAudio(activeScenario.id, curTurnIdx, activeScenario.turns[curTurnIdx].partnerText, activeScenario.lang, true);
            }
          };
          if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakEnglish === "function") {
            window.LINGO_AUDIO.speakEnglish(phrase, false, replaySlowPartner);
          } else {
            replaySlowPartner();
          }
        }
      });
    });

    if (isFinished) {
      $("btnRpReplay").addEventListener("click", function () { startScenario(activeScenario.id); });
      $("btnRpDoneHub").addEventListener("click", renderHub);
    } else if (curTurn) {
      var toggleOptsBtn = $("btnRpToggleOpts");
      if (toggleOptsBtn) {
        toggleOptsBtn.addEventListener("click", function () {
          showOptionsPanel = !showOptionsPanel;
          renderSession(finalAvg, xpAwarded);
        });
      }
      var micBtn = $("btnRpMic");
      if (micBtn) {
        micBtn.addEventListener("click", function () {
          if (isListening) {
            stopAll();
            renderSession();
          } else {
            startMicListening();
          }
        });
      }
      var rpTextForm = $("rpTextForm");
      var rpSendBtn = $("btnRpTextSend");
      var submitTypedRoleplay = function () {
        var inp = $("rpTextInput");
        var typed = inp ? String(inp.value || "").trim() : "";
        if (!typed || !curTurn) return;
        var match = scoreSpokenAgainstOptions(typed, curTurn.options, activeScenario.lang, curTurn, activeScenario);
        if (!match.passed) {
          if (window.LINGO_AUDIO && window.LINGO_AUDIO.playWrong) window.LINGO_AUDIO.playWrong();
          lastMicResult = {
            error: 'คำตอบยังคลาดจากภารกิจ "' + curTurn.goalTh + '" (ได้ ' + match.pct + '%) ลองปรับประโยคอีกนิด หรือกดดูตัวอย่างด้านล่างได้ครับ'
          };
          renderSession();
          return;
        }
        submitUserReply(match.bestOpt, typed, match.pct, Object.assign({}, match, { isTyped: true }));
      };
      if (rpTextForm) {
        rpTextForm.addEventListener("submit", function (ev) {
          ev.preventDefault();
          submitTypedRoleplay();
        });
      }
      if (rpSendBtn) {
        rpSendBtn.addEventListener("click", submitTypedRoleplay);
      }
      root.querySelectorAll("[data-rp-pick]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = Number(btn.getAttribute("data-rp-pick"));
          var opt = curTurn.options[idx];
          if (opt) submitUserReply(opt, null, null);
        });
      });
      root.querySelectorAll("[data-rp-sample]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = Number(btn.getAttribute("data-rp-sample"));
          var opt = curTurn.options[idx];
          if (opt) speakTts(opt.text, activeScenario.lang);
        });
      });
    }
  }

  function init(appHooks) {
    hooks = appHooks || {};
  }

  function openHub() {
    if (hooks && typeof hooks.showView === "function") {
      hooks.showView("roleplay");
    }
    renderHub();
  }

  window.LINGO_ROLEPLAY = {
    init: init,
    openHub: openHub,
    stop: stopAll
  };
})();
