(function () {
  "use strict";

  var PROGRESS_KEY = "baklae_reading_progress_v1";
  var SAVED_WORDS_KEY = "baklae_saved_reading_words_v1";
  var activeFilter = "ALL";
  var searchQuery = "";
  var activeArticle = null;
  var showThai = false;
  var quizAnswers = {};
  var selectedWord = null;
  var optionOrders = {};

  function getOptionOrder(articleId, qIdx, len) {
    var k = articleId + "#" + qIdx;
    if (!optionOrders[k] || optionOrders[k].length !== len) {
      var arr = [];
      for (var i = 0; i < len; i++) arr.push(i);
      for (var j = arr.length - 1; j > 0; j--) {
        var r = Math.floor(Math.random() * (j + 1));
        var tmp = arr[j]; arr[j] = arr[r]; arr[r] = tmp;
      }
      optionOrders[k] = arr;
    }
    return optionOrders[k];
  }

  function safeJson(key, fb) {
    try { return JSON.parse(localStorage.getItem(key) || "") || fb; } catch (e) { return fb; }
  }

  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getArticles() {
    return Array.isArray(window.BAKLAE_READING_ARTICLES) ? window.BAKLAE_READING_ARTICLES : [];
  }

  var globalVocabIndex = null;

  function buildGlobalVocabIndex() {
    if (globalVocabIndex) return globalVocabIndex;
    var map = {};
    var cats = (window.LINGO_DATA && window.LINGO_DATA.categories) || [];
    function addEntry(w) {
      if (!w) return;
      var term = String(w.word || w.en || "").trim();
      var th = String(w.meaningTh || w.th || "").trim();
      if (!term || !th) return;
      var k = term.toLowerCase();
      if (!map[k]) {
        map[k] = {
          word: term,
          ph: String(w.phoneticTh || w.phonetic || "").trim(),
          th: th,
          pos: String(w.pos || "").trim()
        };
      }
    }
    for (var i = 0; i < cats.length; i++) {
      var cat = cats[i];
      if (!cat) continue;
      if (Array.isArray(cat.words)) {
        for (var j = 0; j < cat.words.length; j++) addEntry(cat.words[j]);
      }
      if (cat.levels && typeof cat.levels === "object") {
        var lvlKeys = Object.keys(cat.levels);
        for (var li = 0; li < lvlKeys.length; li++) {
          var arr = cat.levels[lvlKeys[li]];
          if (!Array.isArray(arr)) continue;
          for (var wi = 0; wi < arr.length; wi++) {
            var it = arr[wi];
            if (it && Array.isArray(it.words)) {
              for (var k = 0; k < it.words.length; k++) addEntry(it.words[k]);
            } else {
              addEntry(it);
            }
          }
        }
      }
    }
    if (Object.keys(map).length > 0) globalVocabIndex = map;
    return map;
  }

  var BASIC_WORDS = {
    a: { ph: "อะ / เอ", th: "หนึ่ง (นำหน้านามเอกพจน์)", pos: "Article" },
    an: { ph: "แอน", th: "หนึ่ง (นำหน้านามขึ้นต้นเสียงสระ)", pos: "Article" },
    is: { ph: "อิส", th: "เป็น / อยู่ / คือ (เอกพจน์)", pos: "กริยา" },
    am: { ph: "แอม", th: "เป็น / อยู่ / คือ (ใช้กับ I) / ช่วงเช้า (AM)", pos: "กริยา/เวลา" },
    are: { ph: "อาร์", th: "เป็น / อยู่ / คือ (พหูพจน์)", pos: "กริยา" },
    was: { ph: "วอส", th: "เป็น / อยู่ / คือ (อดีต เอกพจน์)", pos: "กริยา" },
    were: { ph: "เวอ", th: "เป็น / อยู่ / คือ (อดีต พหูพจน์)", pos: "กริยา" },
    be: { ph: "บี", th: "เป็น / อยู่ / คือ", pos: "กริยา" },
    of: { ph: "ออฟ", th: "ของ / แห่ง", pos: "บุพบท" },
    pm: { ph: "พี-เอ็ม", th: "ช่วงบ่าย-กลางคืน (หลังเที่ยงวัน)", pos: "เวลา" },
    as: { ph: "แอส", th: "ในฐานะ / เช่นเดียวกับ / ขณะที่", pos: "สันธาน/บุพบท" },
    have: { ph: "แฮฟ", th: "มี / ได้ทำแล้ว", pos: "กริยา" },
    has: { ph: "แฮส", th: "มี (เอกพจน์)", pos: "กริยา" },
    had: { ph: "แฮด", th: "มี / เคย (อดีต)", pos: "กริยา" },
    every: { ph: "เอฟ-วรี", th: "ทุกๆ", pos: "คุณศัพท์" },
    baht: { ph: "บาท", th: "บาท (สกุลเงินไทย)", pos: "คำนาม" },
    than: { ph: "แดน", th: "กว่า (ใช้เปรียบเทียบ)", pos: "สันธาน" },
    daily: { ph: "เด-ลี", th: "ประจำวัน / ทุกวัน", pos: "คุณศัพท์/วิเศษณ์" },
    day: { ph: "เดย์", th: "วัน", pos: "คำนาม" },
    minute: { ph: "มิ-นิท", th: "นาที", pos: "คำนาม" },
    year: { ph: "เยียร์", th: "ปี", pos: "คำนาม" },
    month: { ph: "มันธ์", th: "เดือน", pos: "คำนาม" },
    within: { ph: "วิธ-อิน", th: "ภายใน (เวลา/ขอบเขต)", pos: "บุพบท" },
    dear: { ph: "เดียร์", th: "เรียน / ถึง (ขึ้นต้นอีเมลสุภาพ)", pos: "คุณศัพท์" },
    last: { ph: "ลาสท์", th: "ล่าสุด / ที่ผ่านมา / สุดท้าย", pos: "คุณศัพท์" },
    let: { ph: "เล็ท", th: "ปล่อยให้ / อนุญาตให้", pos: "กริยา" },
    everyone: { ph: "เอฟ-วรี-วัน", th: "ทุกคน", pos: "สรรพนาม" },
    next: { ph: "เน็กซท์", th: "ถัดไป / หน้า", pos: "คุณศัพท์" },
    remain: { ph: "ริ-เมน", th: "ยังคงอยู่ / เหลืออยู่", pos: "กริยา" },
    out: { ph: "เอาท์", th: "ออก / ข้างนอก", pos: "วิเศษณ์/บุพบท" },
    final: { ph: "ไฟ-นัล", th: "สุดท้าย / ขั้นสรุป", pos: "คุณศัพท์" },
    would: { ph: "วูด", th: "จะ / ต้องการ (สุภาพ)", pos: "กริยาช่วย" },
    payment: { ph: "เพย์-เมินท์", th: "การชำระเงิน", pos: "คำนาม" },
    get: { ph: "เก็ท", th: "ได้รับ / ไปถึง / กลายเป็น", pos: "กริยา" },
    getting: { ph: "เก็ท-ทิง", th: "กำลังได้รับ / เริ่มจะ", pos: "กริยา" },
    all: { ph: "ออล", th: "ทั้งหมด", pos: "คุณศัพท์" },
    only: { ph: "โอน-ลี", th: "เท่านั้น / เพียงแค่", pos: "วิเศษณ์" },
    about: { ph: "อะ-เบาท์", th: "เกี่ยวกับ / ประมาณ", pos: "บุพบท" },
    along: { ph: "อะ-ลอง", th: "ไปตาม / ตลอดแนว", pos: "บุพบท" },
    inside: { ph: "อิน-ไซด์", th: "ข้างใน / ภายใน", pos: "บุพบท" },
    line: { ph: "ไลน์", th: "เส้น / แถว / สาย", pos: "คำนาม" },
    lower: { ph: "โล-เออร์", th: "ลดลง / ต่ำลง", pos: "กริยา/คุณศัพท์" },
    use: { ph: "ยูส", th: "ใช้", pos: "กริยา" },
    rider: { ph: "ไร-เดอร์", th: "ผู้โดยสาร / คนขี่", pos: "คำนาม" },
    afternoon: { ph: "อาฟ-เทอร์-นูน", th: "ตอนบ่าย", pos: "คำนาม" },
    into: { ph: "อิน-ทู", th: "เข้าไปใน", pos: "บุพบท" },
    each: { ph: "อีช", th: "แต่ละ", pos: "คุณศัพท์" },
    make: { ph: "เมค", th: "ทำ / สร้าง", pos: "กริยา" },
    thai: { ph: "ไท", th: "ไทย / ภาษาไทย", pos: "คุณศัพท์/คำนาม" },
    khun: { ph: "คุณ", th: "คำนำหน้าชื่อสุภาพ (คุณ)", pos: "คำนาม" },
    purchase: { ph: "เพอร์-เชิส", th: "ซื้อ / การสั่งซื้อ", pos: "กริยา/คำนาม" },
    due: { ph: "ดิว", th: "ครบกำหนด / เนื่องจาก", pos: "คุณศัพท์" },
    ai: { ph: "เอ-ไอ", th: "ปัญญาประดิษฐ์ (AI)", pos: "คำนาม" },
    rely: { ph: "ริ-ไล", th: "พึ่งพา / อาศัย", pos: "กริยา" },
    slightly: { ph: "สไลท์-ลี", th: "เล็กน้อย", pos: "วิเศษณ์" },
    mobile: { ph: "โม-ไบล์", th: "มือถือ / เคลื่อนที่", pos: "คุณศัพท์/คำนาม" },
    top: { ph: "ท็อป", th: "ด้านบน / อันดับต้น", pos: "คำนาม/คุณศัพท์" },
    most: { ph: "โมสท์", th: "ส่วนใหญ่ / มากที่สุด", pos: "คุณศัพท์" },
    live: { ph: "ลิฟ / ไลฟ์", th: "อาศัยอยู่ / สด", pos: "กริยา/คุณศัพท์" },
    ready: { ph: "เรด-ดี", th: "พร้อม", pos: "คุณศัพท์" },
    go: { ph: "โก", th: "ไป", pos: "กริยา" },
    original: { ph: "ออ-ริ-จิ-นัล", th: "ดั้งเดิม / ต้นฉบับ", pos: "คุณศัพท์" },
    up: { ph: "อัพ", th: "ขึ้น / ด้านบน", pos: "วิเศษณ์" },
    own: { ph: "โอน", th: "ของตัวเอง / เป็นเจ้าของ", pos: "คุณศัพท์/กริยา" },
    noon: { ph: "นูน", th: "เที่ยงวัน (12:00 น.)", pos: "คำนาม" },
    took: { ph: "ทุค", th: "ใช้เวลา / พาไป (อดีตของ take)", pos: "กริยา" },
    solo: { ph: "โซ-โล", th: "คนเดียว / เดี่ยว", pos: "คุณศัพท์" },
    written: { ph: "ริท-เทิน", th: "ถูกเขียนขึ้น (กริยาช่อง 3 ของ write)", pos: "กริยา" },
    favorite: { ph: "เฟ-เวอ-ริท", th: "ที่ชื่นชอบ / โปรด", pos: "คุณศัพท์" },
    alone: { ph: "อะ-โลน", th: "ลำพัง / คนเดียว", pos: "วิเศษณ์" },
    taught: { ph: "ทอท", th: "สอน (อดีตของ teach)", pos: "กริยา" },
    step: { ph: "สเต็ป", th: "ก้าว / ขั้นตอน", pos: "กริยา/คำนาม" },
    kindly: { ph: "ไคนด์-ลี", th: "กรุณา / ด้วยความสุภาพ", pos: "วิเศษณ์" },
    pregnant: { ph: "เพร็ก-เนินท์", th: "ตั้งครรภ์", pos: "คุณศัพท์" },
    women: { ph: "วิม-มิน", th: "ผู้หญิง (พหูพจน์)", pos: "คำนาม" },
    children: { ph: "ชิล-เดริน", th: "เด็กๆ (พหูพจน์)", pos: "คำนาม" },
    officially: { ph: "ออฟ-ฟิ-เชิล-ลี", th: "อย่างเป็นทางการ", pos: "วิเศษณ์" },
    expected: { ph: "เอ็กซ์-เพ็ค-ทิด", th: "คาดว่า / ตามกำหนด", pos: "คุณศัพท์" },
    core: { ph: "คอร์", th: "แกนหลัก / สำคัญที่สุด", pos: "คำนาม/คุณศัพท์" },
    calendar: { ph: "แค-เลิน-เดอร์", th: "ปฏิทิน", pos: "คำนาม" },
    yourself: { ph: "ยัวร์-เซลฟ์", th: "ตัวคุณเอง", pos: "สรรพนาม" },
    silence: { ph: "ไซ-เลินซ์", th: "ความเงียบ", pos: "คำนาม" },
    surprised: { ph: "เซอร์-ไพรส์ด", th: "ประหลาดใจ", pos: "คุณศัพท์" },
    version: { ph: "เวอร์-ชัน", th: "รุ่น / ฉบับ", pos: "คำนาม" },
    begin: { ph: "บิ-กิน", th: "เริ่มต้น", pos: "กริยา" },
    starting: { ph: "สตาร์ท-ทิง", th: "ตั้งแต่วันที่ / เริ่มต้น", pos: "กริยา" },
    traveling: { ph: "แทร-เวอ-ลิง", th: "กำลังเดินทาง / การท่องเที่ยว", pos: "กริยา/คำนาม" },
    "check-out": { ph: "เช็ก-เอาต์", th: "แจ้งออก / เช็กเอาต์", pos: "คำนาม" },
    brew: { ph: "บรู", th: "ชง (กาแฟ/ชา)", pos: "กริยา/คำนาม" },
    combo: { ph: "คอม-โบ", th: "ชุดสุดคุ้ม / จับคู่", pos: "คำนาม" },
    croissant: { ph: "ครัว-ซองต์", th: "ครัวซองต์", pos: "คำนาม" },
    riverside: { ph: "ริ-เวอร์-ไซด์", th: "ริมแม่น้ำ", pos: "คำนาม/คุณศัพท์" },
    canal: { ph: "คะ-แนล", th: "คลอง", pos: "คำนาม" },
    sprint: { ph: "สปรินท์", th: "รอบทำงานสั้นๆ แบบเร่งความเร็ว", pos: "คำนาม" },
    bangkok: { ph: "แบง-ค็อก", th: "กรุงเทพฯ", pos: "ชื่อเฉพาะ" },
    kyoto: { ph: "เกียว-โต", th: "เกียวโต (ญี่ปุ่น)", pos: "ชื่อเฉพาะ" },
    chiang: { ph: "เชียง", th: "เชียง (เช่น Chiang Mai = เชียงใหม่)", pos: "ชื่อเฉพาะ" },
    mai: { ph: "ใหม่", th: "ใหม่ (ในชื่อ Chiang Mai)", pos: "ชื่อเฉพาะ" },
    nida: { ph: "นิดา", th: "ชื่อคน (นิดา)", pos: "ชื่อเฉพาะ" }
  };

  function lookupWord(wordRaw, article) {
    var clean = String(wordRaw || "").toLowerCase().replace(/[^a-z'-]/g, "");
    if (!clean) return null;
    if (article && article.glossary && article.glossary[clean]) {
      return { word: clean, ph: article.glossary[clean].ph, th: article.glossary[clean].th, pos: article.glossary[clean].pos };
    }
    var dict = buildGlobalVocabIndex();
    if (dict[clean]) {
      var exact = dict[clean];
      return { word: clean, ph: exact.ph, th: exact.th, pos: exact.pos };
    }
    if (BASIC_WORDS[clean]) {
      return { word: clean, ph: BASIC_WORDS[clean].ph, th: BASIC_WORDS[clean].th, pos: BASIC_WORDS[clean].pos };
    }
    var stems = [];
    if (clean.endsWith("ies") && clean.length > 4) stems.push(clean.slice(0, -3) + "y");
    if (clean.endsWith("es") && clean.length > 4) stems.push(clean.slice(0, -2));
    if (clean.endsWith("s") && clean.length > 3 && !clean.endsWith("ss")) stems.push(clean.slice(0, -1));
    if (clean.endsWith("ed") && clean.length > 4) { stems.push(clean.slice(0, -2)); stems.push(clean.slice(0, -1)); }
    if (clean.endsWith("ing") && clean.length > 5) { stems.push(clean.slice(0, -3)); stems.push(clean.slice(0, -3) + "e"); }
    for (var s = 0; s < stems.length; s++) {
      if (dict[stems[s]]) {
        var hit = dict[stems[s]];
        return { word: clean, ph: hit.ph, th: hit.th + " (รูปตั้งต้น: " + hit.word + ")", pos: hit.pos };
      }
      if (BASIC_WORDS[stems[s]]) {
        var bh = BASIC_WORDS[stems[s]];
        return { word: clean, ph: bh.ph, th: bh.th + " (รูปตั้งต้น: " + stems[s] + ")", pos: bh.pos };
      }
    }
    return { word: clean, ph: "", th: "แตะฟังเสียงหรือถามครู AI เพื่อดูคำแปลเชิงบริบท", pos: "" };
  }

  function renderHub() {
    var root = document.getElementById("readingLabContainer");
    if (!root) return;
    activeArticle = null;
    selectedWord = null;

    var list = getArticles();
    var prog = safeJson(PROGRESS_KEY, {});
    var savedMap = safeJson(SAVED_WORDS_KEY, {});
    var doneCount = Object.keys(prog).filter(function (k) { return prog[k] && prog[k].done; }).length;
    var savedCount = Object.keys(savedMap).length;

    var savedList = Object.keys(savedMap).map(function (k) { return savedMap[k]; }).sort(function (a, b) {
      return (b.savedAt || 0) - (a.savedAt || 0);
    });

    var contentHtml = "";
    if (activeFilter === "SAVED") {
      if (!savedList.length) {
        contentHtml = '<div class="wl-result-card"><p class="muted">ยังไม่มีคำศัพท์ที่เซฟไว้ ลองเปิดบทความแล้วแตะคำศัพท์เพื่อกด "+ เซฟคำศัพท์" ได้เลยครับ</p></div>';
      } else {
        contentHtml = '<div class="rl-saved-list">' + savedList.map(function (item) {
          return (
            '<div class="rl-saved-row">' +
              '<div class="rl-saved-info">' +
                '<strong>' + esc(item.word) + '</strong>' +
                (item.ph ? '<span class="muted"> /' + esc(item.ph) + '/</span>' : '') +
                '<p>' + esc(item.th || "") + '</p>' +
              '</div>' +
              '<div class="rl-saved-actions">' +
                '<button type="button" class="btn btn-outline btn-xs" data-rl-saved-speak="' + esc(item.word) + '">ฟัง</button>' +
                '<button type="button" class="btn btn-outline btn-xs rl-btn-del" data-rl-saved-del="' + esc(item.word) + '">ลบ</button>' +
              '</div>' +
            '</div>'
          );
        }).join("") + '</div>';
      }
    } else {
      var q = searchQuery.trim().toLowerCase();
      var filtered = list.filter(function (a) {
        var lvlOk = activeFilter === "ALL" || a.level === activeFilter;
        if (!lvlOk) return false;
        if (!q) return true;
        return (a.title + " " + a.titleTh + " " + a.category).toLowerCase().indexOf(q) !== -1;
      });
      contentHtml = filtered.length
        ? '<div class="wl-grid">' + filtered.map(function (a) {
          var isDone = Boolean(prog[a.id] && prog[a.id].done);
          return (
            '<button type="button" class="rl-card' + (isDone ? ' is-done' : '') + '" data-rl-id="' + esc(a.id) + '">' +
              '<div class="rl-card-top">' +
                '<span class="wl-level-pill is-' + esc(a.level.toLowerCase()) + '">' + esc(a.level) + '</span>' +
                '<span class="wl-cat-label">' + esc(a.category) + '</span>' +
                (isDone ? '<span class="wl-done-tag">อ่านจบแล้ว</span>' : '') +
              '</div>' +
              '<h3>' + esc(a.title) + '</h3>' +
              '<p>' + esc(a.titleTh) + '</p>' +
              '<div class="wl-card-foot">' + a.paragraphs.length + ' ย่อหน้า • แตะแปลคำศัพท์ + ควิซ ' + a.questions.length + ' ข้อ</div>' +
            '</button>'
          );
        }).join("") + '</div>'
        : '<div class="wl-result-card"><p class="muted">ไม่พบบทความที่ค้นหา ลองพิมพ์คำอื่นเช่น กาแฟ, อีเมล, ประชุม</p></div>';
    }

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnRlBackHome">กลับหน้าหลัก</button>' +
          '<span class="units-section-pill">อ่านจบ ' + doneCount + ' / ' + list.length + ' เรื่อง' + (savedCount ? ' • เซฟ ' + savedCount + ' คำ' : '') + '</span>' +
        '</div>' +
        '<div class="wl-hero">' +
          '<h1>อ่านบทความจับใจความ (A1–B2)</h1>' +
          '<p class="muted">ฝึกอ่านข่าว อีเมลงาน และบทความจริง ' + list.length + ' เรื่อง แตะที่คำศัพท์เพื่อดูคำแปล ฟังเสียง และเซฟเก็บไว้ทบทวนได้ทันที</p>' +
        '</div>' +
        '<div class="rl-search-wrap"><input type="search" id="rlSearchInput" class="gh-search" placeholder="ค้นหาบทความ เช่น กาแฟ, สนามบิน, อีเมล, ประชุม..." value="' + esc(searchQuery) + '" /></div>' +
        '<div class="wl-filter-row">' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "ALL" ? " is-active" : "") + '" data-rl-filter="ALL">ทั้งหมด (' + list.length + ')</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "A1" ? " is-active" : "") + '" data-rl-filter="A1">A1 มือใหม่</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "A2" ? " is-active" : "") + '" data-rl-filter="A2">A2 ชีวิตประจำวัน</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "B1" ? " is-active" : "") + '" data-rl-filter="B1">B1 การทำงาน</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "B2" ? " is-active" : "") + '" data-rl-filter="B2">B2 บทความเชิงลึก</button>' +
          '<button type="button" class="wl-filter-btn' + (activeFilter === "SAVED" ? " is-active" : "") + '" data-rl-filter="SAVED">คำที่เซฟไว้ (' + savedCount + ')</button>' +
        '</div>' +
        contentHtml +
      '</div>';

    root.querySelectorAll("[data-rl-saved-speak]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var w = btn.getAttribute("data-rl-saved-speak");
        if (w && window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakEnglish === "function") {
          window.LINGO_AUDIO.speakEnglish(w, { slow: true });
        }
      });
    });

    root.querySelectorAll("[data-rl-saved-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var w = btn.getAttribute("data-rl-saved-del");
        var map = safeJson(SAVED_WORDS_KEY, {});
        if (w && map[w]) {
          delete map[w];
          saveJson(SAVED_WORDS_KEY, map);
          renderHub();
        }
      });
    });

    document.getElementById("btnRlBackHome").addEventListener("click", function () {
      if (typeof window.__baklaeSwitchView === "function") window.__baklaeSwitchView("learn");
    });

    var rlSearch = document.getElementById("rlSearchInput");
    if (rlSearch) {
      rlSearch.addEventListener("input", function () {
        searchQuery = rlSearch.value;
        renderHub();
        var next = document.getElementById("rlSearchInput");
        if (next) { next.focus(); next.setSelectionRange(searchQuery.length, searchQuery.length); }
      });
    }

    root.querySelectorAll("[data-rl-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-rl-filter") || "ALL";
        renderHub();
      });
    });

    root.querySelectorAll("[data-rl-id]").forEach(function (card) {
      card.addEventListener("click", function () {
        var id = card.getAttribute("data-rl-id");
        var found = list.find(function (x) { return x.id === id; });
        if (found) {
          quizAnswers = {};
          selectedWord = null;
          showThai = false;
          renderReader(found);
        }
      });
    });
  }

  function tokenizeParagraph(text, article) {
    var gloss = (article && article.glossary) || {};
    return String(text || "").split(/(\s+)/).map(function (seg) {
      if (/^\s+$/.test(seg)) return seg;
      var m = seg.match(/^([^A-Za-z0-9'-]*)([A-Za-z0-9'-]+)([^A-Za-z0-9'-]*)$/);
      if (!m) return esc(seg);
      var lead = m[1], core = m[2], trail = m[3];
      var clean = core.toLowerCase();
      var isGloss = Boolean(gloss[clean]);
      return esc(lead) + '<span class="rl-token' + (isGloss ? ' is-gloss' : '') + '" role="button" tabindex="0" data-rl-word="' + esc(clean) + '">' + esc(core) + '</span>' + esc(trail);
    }).join("");
  }

  function renderReader(article) {
    var root = document.getElementById("readingLabContainer");
    if (!root) return;
    activeArticle = article;
    var savedMap = safeJson(SAVED_WORDS_KEY, {});

    var parasHtml = (article.paragraphs || []).map(function (p, idx) {
      return (
        '<div class="rl-para-block">' +
          '<div class="rl-para-tools">' +
            '<span class="rl-para-num">ย่อหน้า ' + (idx + 1) + '</span>' +
            '<button type="button" class="btn btn-outline btn-xs" data-rl-listen="' + idx + '">ฟังย่อหน้านี้</button>' +
          '</div>' +
          '<p class="rl-en-text">' + tokenizeParagraph(p.en, article) + '</p>' +
          (showThai ? '<p class="rl-th-text">' + esc(p.th) + '</p>' : '') +
        '</div>'
      );
    }).join("");

    var popoverHtml = selectedWord
      ? '<div class="rl-word-bar">' +
          '<div class="rl-word-info">' +
            '<strong>' + esc(selectedWord.word) + '</strong>' +
            (selectedWord.pos ? '<span class="rl-pos">' + esc(selectedWord.pos) + '</span>' : '') +
            (selectedWord.ph ? '<span class="muted">/' + esc(selectedWord.ph) + '/</span>' : '') +
            '<p>' + esc(selectedWord.th) + '</p>' +
          '</div>' +
          '<div class="rl-word-actions">' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnRlSpeakWord">ฟังเสียง</button>' +
            '<button type="button" class="btn btn-primary btn-xs" id="btnRlSaveWord">' +
              (savedMap[selectedWord.word] ? 'เซฟแล้ว' : '+ เซฟคำศัพท์') +
            '</button>' +
          '</div>' +
        '</div>'
      : '<div class="rl-word-hint">แตะคำที่มีเส้นประใต้คำ (หรือคำไหนก็ได้) เพื่อดูคำแปลและฟังเสียง</div>';

    var answeredCount = 0;
    var correctCount = 0;
    var qsHtml = (article.questions || []).map(function (q, qIdx) {
      var picked = typeof quizAnswers[qIdx] === "number" ? quizAnswers[qIdx] : -1;
      if (picked !== -1) {
        answeredCount += 1;
        if (picked === q.ans) correctCount += 1;
      }
      var order = getOptionOrder(article.id, qIdx, q.opts.length);
      var optsHtml = order.map(function (origIdx) {
        var o = q.opts[origIdx];
        var cls = "gh-drill-opt";
        if (picked !== -1) {
          if (origIdx === q.ans) cls += " is-correct";
          else if (origIdx === picked) cls += " is-wrong";
        }
        return '<button type="button" class="' + cls + '" data-rl-q="' + qIdx + '" data-rl-o="' + origIdx + '"' + (picked !== -1 ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join("");
      return (
        '<div class="gh-drill-q">' +
          '<p>' + (qIdx + 1) + '. ' + esc(q.q) + '</p>' +
          '<div class="gh-drill-opts">' + optsHtml + '</div>' +
          (picked !== -1 ? '<small class="gh-drill-exp">' + (picked === q.ans ? 'ถูกต้อง: ' : 'เฉลย: ') + esc(q.exp) + '</small>' : '') +
        '</div>'
      );
    }).join("");

    var totalQs = article.questions.length;
    var passNeed = Math.max(1, Math.ceil(totalQs * 0.66));
    var allAnswered = answeredCount === totalQs;
    var quizPassed = allAnswered && correctCount >= passNeed;

    root.innerHTML =
      '<div class="wl-wrap">' +
        '<div class="wl-topbar">' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnRlBackHub">กลับรายการบทความ</button>' +
          '<div class="rl-top-right">' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnRlToggleTh">' + (showThai ? 'ซ่อนคำแปลไทย' : 'ดูคำแปลไทย') + '</button>' +
            '<span class="wl-level-pill is-' + esc(article.level.toLowerCase()) + '">' + esc(article.level) + '</span>' +
          '</div>' +
        '</div>' +
        '<article class="rl-article-card">' +
          '<h2>' + esc(article.title) + '</h2>' +
          '<p class="muted rl-article-sub">' + esc(article.titleTh) + '</p>' +
          popoverHtml +
          parasHtml +
        '</article>' +
        '<div class="rl-quiz-card">' +
          '<div class="gh-drill-head">' +
            '<strong>คำถามจับใจความ (' + totalQs + ' ข้อ)</strong>' +
            (allAnswered ? '<span class="gh-drill-score">ได้ ' + correctCount + '/' + totalQs + (quizPassed ? ' • ผ่านแล้ว' : ' • ต้องถูก ≥ ' + passNeed + ' ข้อ') + '</span>' : '') +
          '</div>' +
          qsHtml +
          (allAnswered && !quizPassed
            ? '<div style="margin-top:12px;"><button type="button" class="btn btn-primary btn-sm" id="btnRlRetryQuiz">ลองทำควิซใหม่</button></div>'
            : '') +
        '</div>' +
      '</div>';

    document.getElementById("btnRlBackHub").addEventListener("click", renderHub);
    document.getElementById("btnRlToggleTh").addEventListener("click", function () {
      showThai = !showThai;
      renderReader(article);
    });

    root.querySelectorAll("[data-rl-listen]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-rl-listen"), 10);
        var para = article.paragraphs[idx];
        if (para && window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakEnglish === "function") {
          window.LINGO_AUDIO.speakEnglish(para.en);
        }
      });
    });

    root.querySelectorAll("[data-rl-word]").forEach(function (tok) {
      var pickWord = function () {
        var w = tok.getAttribute("data-rl-word");
        var prevY = window.scrollY || 0;
        selectedWord = lookupWord(w, article);
        renderReader(article);
        window.scrollTo(0, prevY);
      };
      tok.addEventListener("click", pickWord);
      tok.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          pickWord();
        }
      });
    });

    var spBtn = document.getElementById("btnRlSpeakWord");
    if (spBtn && selectedWord) {
      spBtn.addEventListener("click", function () {
        if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.speakEnglish === "function") {
          window.LINGO_AUDIO.speakEnglish(selectedWord.word, { slow: true });
        }
      });
    }

    var saveBtn = document.getElementById("btnRlSaveWord");
    if (saveBtn && selectedWord) {
      saveBtn.addEventListener("click", function () {
        var map = safeJson(SAVED_WORDS_KEY, {});
        if (map[selectedWord.word]) {
          delete map[selectedWord.word];
        } else {
          map[selectedWord.word] = {
            word: selectedWord.word,
            ph: selectedWord.ph || "",
            th: selectedWord.th || "",
            articleId: article.id,
            savedAt: Date.now()
          };
        }
        saveJson(SAVED_WORDS_KEY, map);
        renderReader(article);
      });
    }

    var retryBtn = document.getElementById("btnRlRetryQuiz");
    if (retryBtn) {
      retryBtn.addEventListener("click", function () {
        quizAnswers = {};
        renderReader(article);
      });
    }

    root.querySelectorAll("[data-rl-q]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qIdx = parseInt(btn.getAttribute("data-rl-q"), 10);
        var oIdx = parseInt(btn.getAttribute("data-rl-o"), 10);
        if (typeof quizAnswers[qIdx] === "number") return;
        quizAnswers[qIdx] = oIdx;

        var total = article.questions.length;
        var keys = Object.keys(quizAnswers);
        if (keys.length >= total) {
          var correct = 0;
          for (var qi = 0; qi < total; qi++) {
            if (quizAnswers[qi] === article.questions[qi].ans) correct += 1;
          }
          var need = Math.max(1, Math.ceil(total * 0.66));
          if (correct >= need) {
            var p = safeJson(PROGRESS_KEY, {});
            var already = Boolean(p[article.id] && p[article.id].done);
            p[article.id] = { done: true, updatedAt: Date.now() };
            saveJson(PROGRESS_KEY, p);
            if (!already && typeof window.__baklaeAddBonusXp === "function") {
              window.__baklaeAddBonusXp(20, "อ่านจบ: " + article.titleTh);
            }
            if (!already && window.BAKLAE_FX && typeof window.BAKLAE_FX.celebrate === "function") {
              window.BAKLAE_FX.celebrate({ grand: false });
            }
            if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
              window.BAKLAE_DAILY_PLAN.markStepDone("core");
            }
            if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.render === "function") {
              window.BAKLAE_DAILY_PLAN.render();
            }
          }
        }
        renderReader(article);
      });
    });
  }

  function open() {
    renderHub();
  }

  function stop() {
    if (window.LINGO_AUDIO && typeof window.LINGO_AUDIO.stopSpeaking === "function") {
      window.LINGO_AUDIO.stopSpeaking();
    }
  }

  window.BAKLAE_READING_LAB = {
    open: open,
    stop: stop
  };
})();
