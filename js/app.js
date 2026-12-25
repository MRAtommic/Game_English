(function () {
  var STORAGE_KEY = "baklae_english_v1";
  var DAILY_GOAL_XP = 20;
  var MAX_HEARTS = 5;
  var HEART_REGEN_MS = 3 * 60 * 1000; // +1 หัวใจทุกๆ 3 นาที (สูงสุด 5 ดวง)

  var DATA = window.LINGO_DATA;
  var AUDIO = window.LINGO_AUDIO;
  var PICCARDS = window.LINGO_PICCARDS || null;
  var MINIGAMES = window.LINGO_MINIGAMES || null;
  var PRON = window.LINGO_PRONUNCIATION || null;
  var CLOUD = window.LINGO_CLOUD || null;
  var AI_TUTOR = window.BAKLAE_AI_TUTOR || null;
  var COURSE_UI = window.LINGO_COURSE_UI || null;
  var PLACEMENT_ENGINE = window.LINGO_PLACEMENT || null;
  var ENGAGEMENT = window.BAKLAE_ENGAGEMENT || null;
  var HSK_EXAM = window.LINGO_HSK_EXAM || null;
  var ASSISTANT = DATA.assistant;

  var state = loadState();
  var currentView = "learn";
  var currentUnitIndex = 0;
  var currentLevelId = state.placementLevel || "beginner";
  var currentChapterNum = 1;
  var currentStudy = { unitIndex: 0, levelId: "all", chapterNum: 0, wordIndex: 0 };
  var currentLesson = null;
  var currentShopSlot = "all";
  var currentUnitFilter = "all";
  var unitGameWordScope = "learned";
  var unitSearchTimer = null;
  var speedState = { active: false, timerId: null, timeLeft: 60, score: 0, question: null, queue: [], lastWordId: "" };
  var chatUi = null;
  var guidedRecIndex = 0;
  var cachedSmartRecs = [];

  // Story Mode State
  var currentStoryId = null;
  var currentSceneIdx = 0;
  var currentQuizIdx = 0;
  var storySceneScore = 0;
  var storyQuizScore = 0;
  var storyAnswered = false;
  var storyQuizAnswered = false;
  var storyHintVisible = false;
  var currentSceneChoices = [];

  // DOM shortcuts
  function $(id) {
    return document.getElementById(id);
  }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }

  function parseDateKey(key) {
    if (!key || typeof key !== "string") return null;
    var parts = key.split("-");
    if (parts.length !== 3) return null;
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10) - 1;
    var d = parseInt(parts[2], 10);
    var dt = new Date(y, m, d);
    return isNaN(dt.getTime()) ? null : dt;
  }

  function getActiveAccountKey() {
    if (CLOUD && typeof CLOUD.getCurrentUser === "function") {
      var cu = CLOUD.getCurrentUser();
      if (cu && cu.uid) return "google-" + cu.uid;
    }
    try {
      var rawG = localStorage.getItem("baklae_google_user_v1");
      if (rawG) {
        var g = JSON.parse(rawG);
        if (g && g.sub) return "google-" + g.sub;
      }
    } catch (e) { }
    return "guest";
  }

  function getScopedStorageKey(accountKey) {
    return STORAGE_KEY + "::" + (accountKey || getActiveAccountKey());
  }
  window.__baklaeGetAccountKey = getActiveAccountKey;

  // =========================================================================
  // MID-SESSION AUTO-SAVE & RESUME (จำจุดที่เล่นค้างไว้เมื่อออกกลางคัน)
  // =========================================================================
  var MID_SESSION_KEY = "baklae_mid_session_v1";
  var MID_SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 วัน

  function getMidSessionStorageKey(accountKey) {
    return MID_SESSION_KEY + "::" + (accountKey || getActiveAccountKey());
  }

  // =========================================================================
  // ENGAGEMENT STORE (XP x2 Boost, Streak Repair, Daily Expression, Absence)
  // =========================================================================
  var ENGAGEMENT_KEY = "baklae_engagement_v1";
  var dailyExprOffset = 0;
  var dailyExprRepeatTimers = [];

  function getEngagementStorageKey(accountKey) {
    return ENGAGEMENT_KEY + "::" + (accountKey || getActiveAccountKey());
  }

  function loadEngagementStore() {
    try {
      var raw = localStorage.getItem(getEngagementStorageKey());
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch (e) { }
    return {};
  }

  function saveEngagementStore(obj) {
    try {
      localStorage.setItem(getEngagementStorageKey(), JSON.stringify(obj || {}));
    } catch (e) { }
  }

  function isXpBoostActive() {
    var st = loadEngagementStore();
    return Boolean(st.xpBoostUntil && st.xpBoostUntil > Date.now());
  }

  function activateXpBoost(minutes) {
    var st = loadEngagementStore();
    var durMs = (minutes || 10) * 60 * 1000;
    st.xpBoostUntil = Date.now() + durMs;
    st.lastBoostDate = todayKey();
    saveEngagementStore(st);
    renderEngagementHud();
  }

  function getActiveStreakRepairOffer() {
    var st = loadEngagementStore();
    var offer = st.brokenStreakOffer;
    if (!offer || !offer.prevStreak || offer.dateKey !== todayKey()) return null;
    return offer;
  }

  function renderEngagementHud() {
    var st = loadEngagementStore();
    // 1. XP x2 Boost countdown pill
    var boostPill = $("xpBoostPill");
    var boostTimer = $("xpBoostTimer");
    if (boostPill && boostTimer) {
      var remainMs = (st.xpBoostUntil || 0) - Date.now();
      if (remainMs > 0) {
        var sec = Math.ceil(remainMs / 1000);
        var mm = String(Math.floor(sec / 60)).padStart(2, "0");
        var ss = String(sec % 60).padStart(2, "0");
        boostTimer.textContent = mm + ":" + ss;
        boostPill.hidden = false;
      } else {
        boostPill.hidden = true;
      }
    }
    // 2. Streak Repair banner
    var repairBanner = $("streakRepairBanner");
    var offer = getActiveStreakRepairOffer();
    if (repairBanner) {
      if (offer) {
        if ($("streakRepairTitle")) {
          $("streakRepairTitle").textContent = "ไฟ " + offer.prevStreak + " วันเกือบดับ!";
        }
        repairBanner.hidden = false;
      } else {
        repairBanner.hidden = true;
      }
    }
    // 3. Daily Expression preview inside Quick Hub
    var previewEl = $("dailyExprPreview");
    if (previewEl && ENGAGEMENT && typeof ENGAGEMENT.getDailyExpression === "function") {
      var expr = ENGAGEMENT.getDailyExpression(isChineseCourse() ? "zh" : "en", 0);
      if (expr) {
        var doneToday = st.dailyExprDoneDate === todayKey();
        previewEl.textContent = (doneToday ? "ฝึกแล้ววันนี้ ✓ • " : "") + '"' + expr.phrase + '" — ' + expr.meaningTh;
      }
    }
  }

  function clearDailyExprTimers() {
    dailyExprRepeatTimers.forEach(function (t) { clearTimeout(t); });
    dailyExprRepeatTimers = [];
  }

  function renderDailyExprModal(moodOverride) {
    if (!ENGAGEMENT || typeof ENGAGEMENT.getDailyExpression !== "function") return;
    var isZh = isChineseCourse();
    var expr = ENGAGEMENT.getDailyExpression(isZh ? "zh" : "en", dailyExprOffset);
    if (!expr) return;
    var lang = state.assistantLang || "th";
    var dlg = ASSISTANT.dialogue[lang] || ASSISTANT.dialogue.th;

    if ($("dailyExprCourseBadge")) {
      $("dailyExprCourseBadge").textContent = isZh ? "วลีเด็ดจีนวันนี้ (30 วิ)" : "วลีเด็ดอังกฤษวันนี้ (30 วิ)";
    }
    if ($("dailyExprAvatar")) {
      $("dailyExprAvatar").innerHTML = ASSISTANT.getAvatarSvg(moodOverride || "happy", state.equippedOutfit);
    }
    if ($("dailyExprPhrase")) $("dailyExprPhrase").textContent = expr.phrase;
    if ($("dailyExprPinyin")) {
      if (expr.pinyin) {
        $("dailyExprPinyin").innerHTML = formatPinyinHtml(expr.pinyin);
        $("dailyExprPinyin").hidden = false;
      } else {
        $("dailyExprPinyin").hidden = true;
      }
    }
    if ($("dailyExprPhonetic")) {
      $("dailyExprPhonetic").textContent = state.hidePhonetics
        ? "คำอ่าน: (ซ่อนเพื่อฝึกอ่านจริง)"
        : "คำอ่าน: " + expr.phoneticTh;
    }
    if ($("dailyExprMeaning")) $("dailyExprMeaning").textContent = expr.meaningTh;
    if ($("dailyExprDialectLabel")) {
      $("dailyExprDialectLabel").textContent = getCharName() + "แปลแบบ" + dlg.langName + ":";
    }
    if ($("dailyExprDialectText")) {
      $("dailyExprDialectText").textContent = (expr.dialects && (expr.dialects[lang] || expr.dialects.th)) || expr.meaningTh;
    }
    if ($("dailyExprContext")) $("dailyExprContext").textContent = expr.contextTh || "";
    if ($("dailyExprGradeBox")) $("dailyExprGradeBox").hidden = true;
  }

  function openDailyExprModal() {
    clearDailyExprTimers();
    renderDailyExprModal("happy");
    if ($("dailyExprModal")) $("dailyExprModal").hidden = false;
    var expr = ENGAGEMENT && ENGAGEMENT.getDailyExpression(isChineseCourse() ? "zh" : "en", dailyExprOffset);
    if (expr) AUDIO.speakEnglish(expr.phrase, false);
  }

  function awardDailyExprXp() {
    var st = loadEngagementStore();
    if (st.dailyExprDoneDate === todayKey()) return 0;
    st.dailyExprDoneDate = todayKey();
    saveEngagementStore(st);
    addEarnedXp(5);
    saveState(true);
    updateHud();
    return 5;
  }

  function showDailyExprGrade(grade, pct, spokenText) {
    var box = $("dailyExprGradeBox");
    var badge = $("dailyExprGradeBadge");
    var titleEl = $("dailyExprGradeTitle");
    var detailEl = $("dailyExprGradeDetail");
    if (!box || !badge || !titleEl || !detailEl) return;

    var bonus = awardDailyExprXp();
    var mood = grade === "A" ? "cheer" : grade === "B" ? "happy" : "tease";
    if ($("dailyExprAvatar")) {
      $("dailyExprAvatar").innerHTML = ASSISTANT.getAvatarSvg(mood, state.equippedOutfit);
    }
    badge.textContent = grade;
    badge.className = "daily-expr-grade-badge is-grade-" + grade.toLowerCase();
    titleEl.textContent = grade === "A"
      ? "เป๊ะระดับเจ้าของภาษา!" + (bonus ? " (+5 XP)" : "")
      : grade === "B"
        ? "พูดรู้เรื่องแล้ว เยี่ยมเลย!" + (bonus ? " (+5 XP)" : "")
        : "เกือบเป๊ะแล้ว ลองฟังช้าๆ แล้วพูดซ้ำอีกทีนะ!" + (bonus ? " (+5 XP)" : "");
    detailEl.textContent = spokenText
      ? ('ได้ยินว่า: "' + spokenText + '" • ความแม่นยำ ' + pct + "%")
      : ("ความแม่นยำ " + pct + "%");
    box.hidden = false;
    AUDIO[grade === "C" ? "playPop" : "playCorrect"]();
  }

  function runDailyExprMic() {
    if (!ENGAGEMENT) return;
    var expr = ENGAGEMENT.getDailyExpression(isChineseCourse() ? "zh" : "en", dailyExprOffset);
    if (!expr) return;
    var btn = $("btnExprSpeakMic");
    if (!AUDIO.isSpeechRecognitionSupported()) {
      showToast("ยังไม่รองรับไมโครโฟน", "กรุณาเปิดด้วย Chrome หรือ Edge เพื่อตรวจเสียงพูดจริงครับ", "info");
      if ($("dailyExprGradeDetail")) {
        $("dailyExprGradeDetail").textContent = "เบราว์เซอร์นี้ยังไม่รองรับไมโครโฟน — แนะนำเปิดใน Chrome/Edge เพื่อตรวจเสียงจริง (ไม่มีการให้เกรดปลอมครับ)";
      }
      return;
    }
    if (btn) {
      btn.disabled = true;
      btn.textContent = "กำลังฟัง... พูดได้เลย!";
    }
    AUDIO.listenEnglishSpeech(
      function (alts) {
        if (btn) {
          btn.disabled = false;
          btn.textContent = "กดไมค์พูดตาม (รับเกรด A/B/C)";
        }
        var best = { pct: 0, text: alts[0] || "" };
        alts.forEach(function (a) {
          var sc = scoreSpokenWords(expr.phrase, a);
          if (sc.pct > best.pct) best = { pct: sc.pct, text: a };
        });
        var grade = best.pct >= 80 ? "A" : best.pct >= 50 ? "B" : "C";
        showDailyExprGrade(grade, best.pct, best.text);
      },
      function () {
        if (btn) {
          btn.disabled = false;
          btn.textContent = "กดไมค์พูดตาม (รับเกรด A/B/C)";
        }
        showToast("ไม่ได้ยินเสียงพูด", "ลองกดปุ่มไมค์แล้วพูดใกล้ๆ อีกทีนะครับ", "info");
      }
    );
  }

  function startStreakRepairLesson() {
    var offer = getActiveStreakRepairOffer();
    if (!offer) return;
    var pool = getAllWords();
    if (!pool.length) return;
    var picked = shuffle(pool).slice(0, 5);
    startLesson(
      { id: "streak-repair", title: "ภารกิจกู้ไฟต่อเนื่อง " + offer.prevStreak + " วัน" },
      {
        id: "streak-repair",
        num: "กู้ไฟ",
        label: "ภารกิจกู้ไฟ " + offer.prevStreak + " วัน",
        words: picked,
        isStreakRepair: true,
        repairPrevStreak: offer.prevStreak
      },
      { forceFresh: true }
    );
  }

  function startQuickWinLesson() {
    if (!ENGAGEMENT || typeof ENGAGEMENT.buildQuickWinWords !== "function") return;
    var isZh = isChineseCourse();
    var words = ENGAGEMENT.buildQuickWinWords(isZh);
    var quickExercises = [];
    words.forEach(function (w) {
      quickExercises.push({ type: "intro", word: w });
    });
    words.forEach(function (w) {
      quickExercises.push({
        type: "mc-en-to-th",
        word: w,
        options: shuffle(words.slice())
      });
    });
    startLesson(
      { id: "quick-win", title: isZh ? "มินิด่านเปิดหัว 30 วิ (จีน)" : "มินิด่านเปิดหัว 30 วิ" },
      {
        id: "quick-win-" + (isZh ? "zh" : "en"),
        num: "30 วิ",
        label: "มินิด่านเปิดหัว 30 วิ",
        words: words,
        customExercises: quickExercises,
        isQuickWin: true
      },
      { forceFresh: true }
    );
  }

  function loadMidSessions() {
    var empty = { latest: null, lessons: {}, stories: {} };
    try {
      var raw = localStorage.getItem(getMidSessionStorageKey());
      if (!raw) return empty;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return empty;
      var now = Date.now();
      var lessons = {};
      var stories = {};
      if (parsed.lessons && typeof parsed.lessons === "object") {
        Object.keys(parsed.lessons).forEach(function (k) {
          var cp = parsed.lessons[k];
          if (cp && cp.exercises && cp.exercises.length && cp.index > 0 && cp.index < cp.exercises.length && (now - (cp.savedAt || 0)) < MID_SESSION_TTL_MS) {
            lessons[k] = cp;
          }
        });
      }
      if (parsed.stories && typeof parsed.stories === "object") {
        Object.keys(parsed.stories).forEach(function (k) {
          var cp = parsed.stories[k];
          if (cp && cp.storyId && (now - (cp.savedAt || 0)) < MID_SESSION_TTL_MS) {
            stories[k] = cp;
          }
        });
      }
      var latest = parsed.latest || null;
      if (latest && latest.kind === "lesson" && !lessons[latest.key]) latest = null;
      if (latest && latest.kind === "story" && !stories[latest.key]) latest = null;
      return { latest: latest, lessons: lessons, stories: stories };
    } catch (e) {
      return empty;
    }
  }

  function trimMidMap(mapObj, maxKeep) {
    var keys = Object.keys(mapObj || {});
    if (keys.length <= maxKeep) return mapObj;
    keys.sort(function (a, b) { return (mapObj[b].savedAt || 0) - (mapObj[a].savedAt || 0); });
    var kept = {};
    keys.slice(0, maxKeep).forEach(function (k) { kept[k] = mapObj[k]; });
    return kept;
  }

  function pickMostRecentMidEntry(store) {
    var best = null;
    Object.keys(store.lessons || {}).forEach(function (k) {
      var cp = store.lessons[k];
      if (!best || (cp.savedAt || 0) > (best.savedAt || 0)) {
        best = { kind: "lesson", key: k, savedAt: cp.savedAt || 0 };
      }
    });
    Object.keys(store.stories || {}).forEach(function (k) {
      var cp = store.stories[k];
      if (!best || (cp.savedAt || 0) > (best.savedAt || 0)) {
        best = { kind: "story", key: k, savedAt: cp.savedAt || 0 };
      }
    });
    return best;
  }

  function saveMidSessions(store) {
    try {
      store.lessons = trimMidMap(store.lessons, 12);
      store.stories = trimMidMap(store.stories, 12);
      if (store.latest) {
        if (store.latest.kind === "lesson" && !store.lessons[store.latest.key]) store.latest = pickMostRecentMidEntry(store);
        if (store.latest.kind === "story" && !store.stories[store.latest.key]) store.latest = pickMostRecentMidEntry(store);
      } else {
        store.latest = pickMostRecentMidEntry(store);
      }
      localStorage.setItem(getMidSessionStorageKey(), JSON.stringify(store));
    } catch (e) { }
  }

  function getLessonCheckpointKey(lessonId, lang) {
    return (lang || (state && state.targetLang) || "en") + "::" + String(lessonId || "");
  }

  function getStoryCheckpointKey(storyId, lang) {
    return (lang || (state && state.targetLang) || "en") + "::" + String(storyId || "");
  }

  function getLessonCheckpoint(lessonId, lang) {
    if (!lessonId) return null;
    var store = loadMidSessions();
    return store.lessons[getLessonCheckpointKey(lessonId, lang)] || null;
  }

  function getStoryCheckpoint(storyId, lang) {
    if (!storyId) return null;
    var store = loadMidSessions();
    return store.stories[getStoryCheckpointKey(storyId, lang)] || null;
  }

  function saveLessonCheckpoint() {
    if (!currentLesson || !currentLesson.meta || !currentLesson.meta.id) return false;
    if (!Array.isArray(currentLesson.exercises) || !currentLesson.exercises.length) return false;
    var ex = currentLesson.exercises[currentLesson.index];
    var isTeachCard = Boolean(ex && (ex.type === "intro" || ex.type === "grammar-teach"));
    var resumeIdx = (currentLesson.checked && !isTeachCard) ? currentLesson.index + 1 : currentLesson.index;
    if (resumeIdx <= 0) return false;
    if (resumeIdx >= currentLesson.exercises.length) {
      clearLessonCheckpoint(currentLesson.meta.id);
      return false;
    }
    var lang = (state && state.targetLang) || "en";
    var key = getLessonCheckpointKey(currentLesson.meta.id, lang);
    var unitTitle = (currentLesson.unit && currentLesson.unit.title) ? currentLesson.unit.title : "";
    var metaLabel = currentLesson.meta.label || (currentLesson.meta.num ? ("ด่าน " + currentLesson.meta.num) : "");
    var displayTitle = (unitTitle && metaLabel && unitTitle !== metaLabel)
      ? (unitTitle + " • " + metaLabel)
      : (metaLabel || unitTitle || "บทเรียนที่เล่นค้างไว้");
    var store = loadMidSessions();
    var now = Date.now();
    store.lessons[key] = {
      kind: "lesson",
      key: key,
      targetLang: lang,
      lessonId: currentLesson.meta.id,
      title: displayTitle,
      unitId: currentLesson.unit && currentLesson.unit.id ? currentLesson.unit.id : "",
      unitTitle: unitTitle,
      unitColor: currentLesson.unit && currentLesson.unit.color ? currentLesson.unit.color : "",
      unitColorDark: currentLesson.unit && currentLesson.unit.colorDark ? currentLesson.unit.colorDark : "",
      unitIndex: currentUnitIndex,
      levelId: (currentLesson.meta && currentLesson.meta.levelId) || currentLevelId || "beginner",
      chapterNum: (currentLesson.meta && currentLesson.meta.chapterNum) || currentChapterNum || 1,
      meta: currentLesson.meta,
      exercises: currentLesson.exercises,
      index: resumeIdx,
      total: currentLesson.exercises.length,
      correctCount: currentLesson.correctCount || 0,
      gradableCount: currentLesson.gradableCount || 0,
      combo: currentLesson.combo || 0,
      maxCombo: currentLesson.maxCombo || 0,
      wrongStreak: currentLesson.wrongStreak || 0,
      savedAt: now
    };
    store.latest = { kind: "lesson", key: key, savedAt: now };
    saveMidSessions(store);
    return true;
  }

  function clearLessonCheckpoint(lessonId, lang) {
    if (!lessonId) return;
    var store = loadMidSessions();
    var key = getLessonCheckpointKey(lessonId, lang);
    if (store.lessons[key]) {
      delete store.lessons[key];
      saveMidSessions(store);
    }
    renderResumeSessionCard();
  }

  function saveStoryCheckpoint(phaseOverride) {
    if (!currentStoryId) return false;
    var story = typeof getCurrentStory === "function" ? getCurrentStory() : null;
    if (!story || !story.scenes || !story.scenes.length) return false;
    var phase = phaseOverride || (currentView === "storyquiz" ? "quiz" : "scene");
    var nextSceneIdx = currentSceneIdx;
    var nextQuizIdx = currentQuizIdx;
    var totalScenes = story.scenes.length;
    var totalQuiz = story.quiz ? story.quiz.length : 0;

    if (phase === "scene") {
      if (storyAnswered) {
        if (currentSceneIdx + 1 >= totalScenes) {
          if (totalQuiz > 0) {
            phase = "quiz";
            nextQuizIdx = 0;
          } else {
            clearStoryCheckpoint(story.id);
            return false;
          }
        } else {
          nextSceneIdx = currentSceneIdx + 1;
        }
      }
      if (phase === "scene" && nextSceneIdx <= 0) return false;
    } else if (phase === "quiz") {
      if (storyQuizAnswered) {
        if (currentQuizIdx + 1 >= totalQuiz) {
          clearStoryCheckpoint(story.id);
          return false;
        }
        nextQuizIdx = currentQuizIdx + 1;
      }
    }

    var lang = (state && state.targetLang) || "en";
    var key = getStoryCheckpointKey(story.id, lang);
    var store = loadMidSessions();
    var now = Date.now();
    store.stories[key] = {
      kind: "story",
      key: key,
      targetLang: lang,
      storyId: story.id,
      title: "สถานการณ์: " + (story.titleTh || story.id),
      phase: phase,
      sceneIdx: nextSceneIdx,
      quizIdx: nextQuizIdx,
      totalScenes: totalScenes,
      totalQuiz: totalQuiz,
      storySceneScore: storySceneScore || 0,
      storyQuizScore: storyQuizScore || 0,
      savedAt: now
    };
    store.latest = { kind: "story", key: key, savedAt: now };
    saveMidSessions(store);
    return true;
  }

  function clearStoryCheckpoint(storyId, lang) {
    if (!storyId) return;
    var store = loadMidSessions();
    var key = getStoryCheckpointKey(storyId, lang);
    if (store.stories[key]) {
      delete store.stories[key];
      saveMidSessions(store);
    }
    renderResumeSessionCard();
  }

  function getLatestMidSessionForCurrentLang() {
    var lang = (state && state.targetLang) || "en";
    var store = loadMidSessions();
    var best = null;
    Object.keys(store.lessons || {}).forEach(function (k) {
      var cp = store.lessons[k];
      if (cp && cp.targetLang === lang && (!best || (cp.savedAt || 0) > (best.savedAt || 0))) {
        best = cp;
      }
    });
    Object.keys(store.stories || {}).forEach(function (k) {
      var cp = store.stories[k];
      if (cp && cp.targetLang === lang && (!best || (cp.savedAt || 0) > (best.savedAt || 0))) {
        best = cp;
      }
    });
    return best;
  }

  function renderResumeSessionCard() {
    var card = $("resumeSessionCard");
    if (!card) return;
    var cp = getLatestMidSessionForCurrentLang();
    if (!cp) {
      card.hidden = true;
      return false;
    }
    var titleEl = $("resumeSessionTitle");
    var stepEl = $("resumeSessionStep");
    var subEl = $("resumeSessionSub");
    var fillEl = $("resumeProgressFill");
    if (cp.kind === "lesson") {
      var pct = Math.max(5, Math.min(99, Math.round((cp.index / cp.total) * 100)));
      if (titleEl) titleEl.textContent = cp.title || "บทเรียนที่เล่นค้างไว้";
      if (stepEl) stepEl.textContent = "ข้อ " + (cp.index + 1) + " / " + cp.total;
      if (subEl) {
        subEl.textContent = "ทำไปแล้ว " + cp.index + " ข้อ" +
          (cp.correctCount > 0 ? " • ตอบถูก " + cp.correctCount + " ข้อ" : "") +
          " — กดเล่นต่อจากจุดเดิมได้เลยไม่ต้องเริ่มใหม่";
      }
      if (fillEl) fillEl.style.width = pct + "%";
    } else if (cp.kind === "story") {
      var totalSteps = (cp.totalScenes || 0) + (cp.totalQuiz || 0);
      var doneSteps = cp.phase === "quiz" ? (cp.totalScenes || 0) + (cp.quizIdx || 0) : (cp.sceneIdx || 0);
      var pctS = totalSteps > 0 ? Math.max(8, Math.min(99, Math.round((doneSteps / totalSteps) * 100))) : 50;
      if (titleEl) titleEl.textContent = cp.title || "สถานการณ์ที่เล่นค้างไว้";
      if (stepEl) {
        stepEl.textContent = cp.phase === "quiz"
          ? ("ทดสอบข้อ " + ((cp.quizIdx || 0) + 1) + " / " + (cp.totalQuiz || 1))
          : ("ฉาก " + ((cp.sceneIdx || 0) + 1) + " / " + (cp.totalScenes || 1));
      }
      if (subEl) subEl.textContent = "กดเล่นต่อจากฉากที่ค้างไว้ได้เลย ไม่ต้องเริ่มบทสนทนาใหม่";
      if (fillEl) fillEl.style.width = pctS + "%";
    }
    card.hidden = false;
    return true;
  }

  function resumeLatestMidSession() {
    var cp = getLatestMidSessionForCurrentLang();
    if (!cp) {
      renderResumeSessionCard();
      return;
    }
    if (cp.kind === "story") {
      openStory(cp.storyId);
      return;
    }
    var resolvedUnit = null;
    if (cp.unitId && DATA && Array.isArray(DATA.categories)) {
      resolvedUnit = DATA.categories.find(function (c) { return c.id === cp.unitId; }) || null;
    }
    if (!resolvedUnit) {
      resolvedUnit = {
        id: cp.unitId || cp.lessonId,
        title: cp.unitTitle || cp.title || "บทเรียน",
        color: cp.unitColor || "#0F766E",
        colorDark: cp.unitColorDark || "#115E59"
      };
    }
    if (typeof cp.unitIndex === "number" && cp.unitIndex >= 0) currentUnitIndex = cp.unitIndex;
    if (cp.levelId) currentLevelId = cp.levelId;
    if (cp.chapterNum) currentChapterNum = cp.chapterNum;
    startLesson(resolvedUnit, cp.meta);
  }

  function buildDefaultState() {
    return {
      xp: 0,
      totalXp: 0,
      dailyXp: 0,
      weeklyXp: 0,
      lastWeekKey: (CLOUD && typeof CLOUD.getIsoWeekKey === "function") ? CLOUD.getIsoWeekKey() : "",
      streak: 0,
      streakShields: 1,
      hearts: MAX_HEARTS,
      lastHeartRegenAt: 0,
      completedLessons: [],
      mistakeIds: [],
      mistakeGrammarIds: [],
      bookmarkedIds: [],
      masteredIds: [],
      srsMap: {},
      speedBestScore: 0,
      unlockedBadges: ["starter"],
      activeBadge: "starter",
      dailyMetrics: {
        lessonsToday: 0,
        maxComboToday: 0,
        audioToday: 0,
        speedRunsToday: 0,
        dailyPlanRunsToday: 0,
        freeHeartRefillsToday: 0,
        pronXpToday: 0,
        roleplayDoneToday: 0,
        claimedQuests: []
      },
      ownedItems: ["shirt-default", "head-default", "acc-none", "bg-default"],
      equippedOutfit: {
        gender: "male",
        shirt: "shirt-default",
        head: "head-default",
        accessory: "acc-none",
        bg: "bg-default",
        skin: "fair",
        hairStyle: "comma",
        hairColor: "black"
      },
      characterName: "บักแหล่",
      assistantLang: "th",
      targetLang: "en",
      theme: "light",
      soundEnabled: true,
      baklaeVoiceEnabled: true,
      preferredThaiVoiceURI: "",
      voiceGender: "female",
      speechSpeed: "normal",
      hidePhonetics: false,
      placementLevel: "",
      cefrEstimate: "",
      placementRewarded: false,
      testedOutLessons: [],
      placementSkillScores: null,
      courseMeta: {
        en: { placementLevel: "", cefrEstimate: "", placementRewarded: false, testedOutLessons: [], placementSkillScores: null },
        zh: { placementLevel: "", cefrEstimate: "", placementRewarded: false, testedOutLessons: [], placementSkillScores: null }
      },
      lastDate: todayKey(),
      lastStreakDate: "",
      updatedAt: 0
    };
  }

  function normalizeLoadedState(parsed) {
    var fallback = buildDefaultState();
    var merged = Object.assign({}, fallback, parsed || {});
    if (typeof merged.totalXp !== "number") merged.totalXp = merged.xp || 0;
    if (!Array.isArray(merged.ownedItems)) merged.ownedItems = fallback.ownedItems.slice();
    if (merged.ownedItems.indexOf("bg-default") === -1) merged.ownedItems.push("bg-default");
    if (!Array.isArray(merged.mistakeIds)) merged.mistakeIds = [];
    if (!Array.isArray(merged.mistakeGrammarIds)) merged.mistakeGrammarIds = [];
    if (!Array.isArray(merged.bookmarkedIds)) merged.bookmarkedIds = [];
    if (!Array.isArray(merged.masteredIds)) merged.masteredIds = [];
    if (!merged.srsMap || typeof merged.srsMap !== "object") merged.srsMap = {};
    if (!Array.isArray(merged.unlockedBadges)) merged.unlockedBadges = ["starter"];
    if (!Array.isArray(merged.completedLessons)) merged.completedLessons = [];
    if (!Array.isArray(merged.testedOutLessons)) merged.testedOutLessons = [];
    if (typeof merged.cefrEstimate !== "string") merged.cefrEstimate = "";
    if (merged.targetLang !== "zh" && merged.targetLang !== "en") merged.targetLang = "en";
    var cmDef = fallback.courseMeta;
    var parsedCm = (parsed && parsed.courseMeta && typeof parsed.courseMeta === "object") ? parsed.courseMeta : {};
    merged.courseMeta = {
      en: Object.assign({}, cmDef.en, parsedCm.en || {}),
      zh: Object.assign({}, cmDef.zh, parsedCm.zh || {})
    };
    if (!parsedCm[merged.targetLang] && merged.placementLevel) {
      merged.courseMeta[merged.targetLang] = {
        placementLevel: merged.placementLevel || "",
        cefrEstimate: merged.cefrEstimate || "",
        placementRewarded: Boolean(merged.placementRewarded),
        testedOutLessons: Array.isArray(merged.testedOutLessons) ? merged.testedOutLessons.slice() : [],
        placementSkillScores: merged.placementSkillScores || null
      };
    }
    var activeCourseMeta = merged.courseMeta[merged.targetLang] || cmDef.en;
    merged.placementLevel = activeCourseMeta.placementLevel || "";
    merged.cefrEstimate = activeCourseMeta.cefrEstimate || "";
    merged.placementRewarded = Boolean(activeCourseMeta.placementRewarded);
    merged.testedOutLessons = Array.isArray(activeCourseMeta.testedOutLessons) ? activeCourseMeta.testedOutLessons.slice() : [];
    merged.placementSkillScores = activeCourseMeta.placementSkillScores || null;
    merged.completedLessons = merged.completedLessons.map(function (id) {
      return id.replace(/^(cat-[a-z]+-(?:beginner|intermediate|advanced))-(L[123])$/, "$1-C1-$2");
    });
    merged.equippedOutfit = Object.assign({}, fallback.equippedOutfit, (parsed && parsed.equippedOutfit) || {});
    merged.dailyMetrics = Object.assign({}, fallback.dailyMetrics, (parsed && parsed.dailyMetrics) || {});
    if (!Array.isArray(merged.dailyMetrics.claimedQuests)) merged.dailyMetrics.claimedQuests = [];
    merged.hearts = Math.min(MAX_HEARTS, Math.max(0, typeof merged.hearts === "number" ? merged.hearts : MAX_HEARTS));
    merged.lastHeartRegenAt = typeof merged.lastHeartRegenAt === "number" ? merged.lastHeartRegenAt : 0;
    if (merged.hearts >= MAX_HEARTS) {
      merged.lastHeartRegenAt = 0;
    } else if (!merged.lastHeartRegenAt) {
      merged.lastHeartRegenAt = Date.now();
    }
    merged.streakShields = Math.max(0, Math.min(2, Number(merged.streakShields || 0)));
    if (merged.lastDate !== todayKey()) {
      var prevStreakDt = parseDateKey(merged.lastStreakDate || merged.lastDate);
      var todayDt = parseDateKey(todayKey());
      if (prevStreakDt && todayDt) {
        var dayDiff = Math.round((todayDt.getTime() - prevStreakDt.getTime()) / 86400000);
        if (dayDiff === 2 && merged.streakShields > 0 && merged.streak > 0) {
          merged.streakShields -= 1;
          var yest = new Date(todayDt.getTime() - 86400000);
          merged.lastStreakDate = yest.getFullYear() + "-" + (yest.getMonth() + 1) + "-" + yest.getDate();
          merged._shieldSavedNotice = merged.streak;
        } else if (dayDiff > 1) {
          var prevBrokenStreak = Number(merged.streak || 0);
          if (dayDiff === 2 && prevBrokenStreak >= 2) {
            var engOffer = loadEngagementStore();
            engOffer.brokenStreakOffer = { prevStreak: prevBrokenStreak, dateKey: todayKey() };
            saveEngagementStore(engOffer);
          }
          if (dayDiff >= 3) {
            var engAbs = loadEngagementStore();
            engAbs.daysAbsent = dayDiff;
            engAbs.daysAbsentDate = todayKey();
            saveEngagementStore(engAbs);
          }
          merged.streak = 0;
        }
      }
      merged.dailyXp = 0;
      merged.hearts = MAX_HEARTS;
      merged.lastHeartRegenAt = 0;
      merged.dailyMetrics = { lessonsToday: 0, maxComboToday: 0, audioToday: 0, speedRunsToday: 0, dailyPlanRunsToday: 0, freeHeartRefillsToday: 0, pronXpToday: 0, roleplayDoneToday: 0, claimedQuests: [] };
      merged.lastDate = todayKey();
    }
    var curWk = (CLOUD && typeof CLOUD.getIsoWeekKey === "function") ? CLOUD.getIsoWeekKey() : "";
    if (curWk && merged.lastWeekKey !== curWk) {
      merged.weeklyXp = 0;
      merged.lastWeekKey = curWk;
    }
    return merged;
  }

  function loadState(accountKey) {
    try {
      var scopedKey = getScopedStorageKey(accountKey);
      var raw = localStorage.getItem(scopedKey);
      if (!raw) {
        var legacy = localStorage.getItem(STORAGE_KEY);
        if (legacy) {
          raw = legacy;
          try { localStorage.setItem(scopedKey, legacy); } catch (e) { }
        }
      }
      if (!raw) return buildDefaultState();
      return normalizeLoadedState(JSON.parse(raw));
    } catch (e) {
      return buildDefaultState();
    }
  }

  // V123: Cloud-sync bridge for all 10 special/exam modes via Firestore-approved minigameBests map
  function readJsonStorageSafe(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function writeJsonStorageSafe(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch (e) { }
  }

  function exportAllBestsForCloud() {
    var out = MINIGAMES && typeof MINIGAMES.exportBests === "function"
      ? Object.assign({}, MINIGAMES.exportBests())
      : {};
    var accKey = getActiveAccountKey();
    var fb = readJsonStorageSafe("baklae_fables_progress_v1");
    Object.keys(fb).forEach(function (id) {
      if (fb[id] && fb[id].completed) out["m::fb::" + id] = 100 + Math.max(0, Number(fb[id].bestScore || 0));
    });
    var rp = readJsonStorageSafe("baklae_roleplay_progress_v1");
    Object.keys(rp).forEach(function (id) {
      if (rp[id] && rp[id].done) out["m::rp::" + id] = 1000 + Math.max(0, Number(rp[id].bestScore || 0));
    });
    var sh = readJsonStorageSafe("baklae_shadowing_progress_v1");
    Object.keys(sh).forEach(function (id) {
      if (sh[id] && sh[id].done) out["m::sh::" + id] = 1;
    });
    try {
      var nsBest = Number(localStorage.getItem("baklae_native_swipe_best_v1") || 0) || 0;
      if (nsBest > 0) out["m::ns::best"] = Math.round(nsBest);
    } catch (e) { }
    var hz = readJsonStorageSafe("baklae_hanzi_mastery_v1");
    Object.keys(hz).forEach(function (ch) {
      var val = Number(hz[ch] || 0);
      if (val > 0 || hz[ch] === true) out["m::hz::" + ch] = Math.max(1, Math.round(val || 1));
    });
    var cl = readJsonStorageSafe("baklae_clips_best_v1");
    Object.keys(cl).forEach(function (id) {
      if (cl[id] && cl[id].total) {
        out["m::cl::" + id] = Math.round(Number(cl[id].total || 0)) * 100 + Math.round(Number(cl[id].correct || 0));
      }
    });
    var hsk = readJsonStorageSafe("baklae_hsk_exams_v1::" + accKey);
    Object.keys(hsk).forEach(function (id) {
      if (hsk[id] && hsk[id].maxScore) {
        out["m::hsk::" + id] = (hsk[id].passed ? 100000 : 0) + Math.round(Number(hsk[id].maxScore || 200)) * 1000 + Math.round(Number(hsk[id].score || 0));
      }
    });
    var hskb = readJsonStorageSafe("baklae_hsk_bootcamp_v1");
    Object.keys(hskb).forEach(function (id) {
      if (hskb[id] && hskb[id].completed) {
        out["m::hskb::" + id] = Math.max(1, Number(hskb[id].stars || 1)) * 10000 + Math.round(Number(hskb[id].total || 5)) * 100 + Math.round(Number(hskb[id].bestCorrect || 0));
      }
    });
    var toeic = readJsonStorageSafe("baklae_toeic_best_v1");
    Object.keys(toeic).forEach(function (id) {
      if (toeic[id] && Number(toeic[id].scaledTotal || 0) > 0) {
        out["m::toeic::" + id] = Math.round(Number(toeic[id].scaledTotal || 0));
      }
    });
    var toeicb = readJsonStorageSafe("baklae_toeic_bootcamp_v1");
    Object.keys(toeicb).forEach(function (id) {
      if (toeicb[id] && toeicb[id].completed) {
        out["m::toeicb::" + id] = Math.max(1, Number(toeicb[id].stars || 1)) * 10000 + Math.round(Number(toeicb[id].total || 5)) * 100 + Math.round(Number(toeicb[id].bestCorrect || 0));
      }
    });
    var wl = readJsonStorageSafe("baklae_writing_progress_v1");
    Object.keys(wl).forEach(function (id) {
      if (wl[id] && wl[id].passed) out["m::wl::" + id] = 1000 + Math.max(0, Number(wl[id].bestScore || 0));
    });
    var rl = readJsonStorageSafe("baklae_reading_progress_v1");
    Object.keys(rl).forEach(function (id) {
      if (rl[id] && rl[id].done) out["m::rl::" + id] = 1;
    });
    var gh = readJsonStorageSafe("baklae_grammar_hub_v1");
    Object.keys(gh).forEach(function (id) {
      if (gh[id] && gh[id].done) out["m::gh::" + id] = 1;
    });
    var dt = readJsonStorageSafe("baklae_dictation_progress_v1");
    Object.keys(dt).forEach(function (id) {
      if (dt[id] && dt[id].done) out["m::dt::" + id] = 1000 + Math.max(0, Number(dt[id].best || 0));
    });
    var cs = readJsonStorageSafe("baklae_connected_progress_v1");
    Object.keys(cs).forEach(function (id) {
      if (cs[id] && cs[id].done) out["m::cs::" + id] = 1;
    });
    var rs = readJsonStorageSafe("baklae_recall_sprint_v1");
    Object.keys(rs).forEach(function (id) {
      if (rs[id] && rs[id].done) out["m::rs::" + id] = 1000 + Math.max(0, Number(rs[id].best || 0));
    });
    var st = readJsonStorageSafe("baklae_speaking_timer_v1");
    Object.keys(st).forEach(function (id) {
      if (st[id] && st[id].done) out["m::st::" + id] = 1000 + Math.max(0, Number(st[id].best || 0));
    });
    return out;
  }

  function importAllBestsFromCloud(bests) {
    if (!bests || typeof bests !== "object") return;
    var pureMini = {};
    var accKey = getActiveAccountKey();
    var fb = readJsonStorageSafe("baklae_fables_progress_v1");
    var rp = readJsonStorageSafe("baklae_roleplay_progress_v1");
    var sh = readJsonStorageSafe("baklae_shadowing_progress_v1");
    var hz = readJsonStorageSafe("baklae_hanzi_mastery_v1");
    var cl = readJsonStorageSafe("baklae_clips_best_v1");
    var hsk = readJsonStorageSafe("baklae_hsk_exams_v1::" + accKey);
    var hskb = readJsonStorageSafe("baklae_hsk_bootcamp_v1");
    var toeic = readJsonStorageSafe("baklae_toeic_best_v1");
    var toeicb = readJsonStorageSafe("baklae_toeic_bootcamp_v1");
    var wl = readJsonStorageSafe("baklae_writing_progress_v1");
    var rl = readJsonStorageSafe("baklae_reading_progress_v1");
    var gh = readJsonStorageSafe("baklae_grammar_hub_v1");
    var dt = readJsonStorageSafe("baklae_dictation_progress_v1");
    var cs = readJsonStorageSafe("baklae_connected_progress_v1");
    var rs = readJsonStorageSafe("baklae_recall_sprint_v1");
    var st = readJsonStorageSafe("baklae_speaking_timer_v1");
    var fbDirty = false, rpDirty = false, shDirty = false, hzDirty = false, clDirty = false;
    var hskDirty = false, hskbDirty = false, toeicDirty = false, toeicbDirty = false;
    var wlDirty = false, rlDirty = false, ghDirty = false;
    var dtDirty = false, csDirty = false, rsDirty = false, stDirty = false;
    var now = Date.now();

    Object.keys(bests).forEach(function (k) {
      var val = Number(bests[k] || 0);
      if (!isFinite(val) || val <= 0) return;
      if (k.indexOf("m::") !== 0) {
        pureMini[k] = val;
        return;
      }
      var id;
      if (k.indexOf("m::fb::") === 0 && val >= 100) {
        id = k.slice(7);
        var fScore = val - 100;
        if (!fb[id] || !fb[id].completed || fScore > Number(fb[id].bestScore || 0)) {
          fb[id] = { completed: true, bestScore: Math.max(fScore, Number((fb[id] && fb[id].bestScore) || 0)), updatedAt: now };
          fbDirty = true;
        }
      } else if (k.indexOf("m::rp::") === 0 && val >= 1000) {
        id = k.slice(7);
        var rScore = val - 1000;
        if (!rp[id] || !rp[id].done || rScore > Number(rp[id].bestScore || 0)) {
          rp[id] = { done: true, bestScore: Math.max(rScore, Number((rp[id] && rp[id].bestScore) || 0)), updatedAt: now };
          rpDirty = true;
        }
      } else if (k.indexOf("m::sh::") === 0) {
        id = k.slice(7);
        if (!sh[id] || !sh[id].done) {
          sh[id] = { done: true, updatedAt: now };
          shDirty = true;
        }
      } else if (k === "m::ns::best") {
        try {
          var prevNs = Number(localStorage.getItem("baklae_native_swipe_best_v1") || 0) || 0;
          if (val > prevNs) localStorage.setItem("baklae_native_swipe_best_v1", String(Math.round(val)));
        } catch (e) { }
      } else if (k.indexOf("m::hz::") === 0) {
        id = k.slice(7);
        var prevHz = Number(hz[id] || 0);
        if (val > prevHz) {
          hz[id] = Math.round(val);
          hzDirty = true;
        }
      } else if (k.indexOf("m::cl::") === 0 && val >= 100) {
        id = k.slice(7);
        var cTotal = Math.floor(val / 100);
        var cCorr = val % 100;
        if (!cl[id] || cCorr > Number(cl[id].correct || 0)) {
          cl[id] = { correct: cCorr, total: cTotal, updatedAt: now };
          clDirty = true;
        }
      } else if (k.indexOf("m::hsk::") === 0) {
        id = k.slice(8);
        var passed = val >= 100000;
        var rem = val % 100000;
        var maxS = Math.floor(rem / 1000);
        var sc = rem % 1000;
        if (!hsk[id] || sc > Number(hsk[id].score || 0) || (passed && !hsk[id].passed)) {
          hsk[id] = { score: Math.max(sc, Number((hsk[id] && hsk[id].score) || 0)), maxScore: maxS || 200, passed: Boolean(passed || (hsk[id] && hsk[id].passed)), updatedAt: now };
          hskDirty = true;
        }
      } else if (k.indexOf("m::hskb::") === 0) {
        id = k.slice(9);
        var stars = Math.floor(val / 10000);
        var hTot = Math.floor((val % 10000) / 100);
        var hCor = val % 100;
        if (!hskb[id] || !hskb[id].completed || stars > Number(hskb[id].stars || 0) || hCor > Number(hskb[id].bestCorrect || 0)) {
          hskb[id] = { completed: true, bestCorrect: Math.max(hCor, Number((hskb[id] && hskb[id].bestCorrect) || 0)), total: hTot || 5, stars: Math.max(stars, Number((hskb[id] && hskb[id].stars) || 0)), updatedAt: now };
          hskbDirty = true;
        }
      } else if (k.indexOf("m::toeic::") === 0) {
        id = k.slice(10);
        if (!toeic[id] || val > Number(toeic[id].scaledTotal || 0)) {
          var band = val >= 860 ? "ระดับเชี่ยวชาญ (C1)" : val >= 730 ? "ระดับทำงานคล่อง (B2)" : val >= 550 ? "ระดับใช้งานได้จริง (B1)" : "ระดับพื้นฐาน (A2)";
          toeic[id] = { scaledTotal: Math.round(val), maxTotal: 990, band: band, updatedAt: now };
          toeicDirty = true;
        }
      } else if (k.indexOf("m::toeicb::") === 0) {
        id = k.slice(11);
        var tStars = Math.floor(val / 10000);
        var tTot = Math.floor((val % 10000) / 100);
        var tCor = val % 100;
        if (!toeicb[id] || !toeicb[id].completed || tStars > Number(toeicb[id].stars || 0) || tCor > Number(toeicb[id].bestCorrect || 0)) {
          toeicb[id] = { completed: true, bestCorrect: Math.max(tCor, Number((toeicb[id] && toeicb[id].bestCorrect) || 0)), total: tTot || 5, stars: Math.max(tStars, Number((toeicb[id] && toeicb[id].stars) || 0)), updatedAt: now };
          toeicbDirty = true;
        }
      } else if (k.indexOf("m::wl::") === 0) {
        id = k.slice(7);
        var wScore = val >= 1000 ? val - 1000 : val;
        if (!wl[id] || !wl[id].passed || wScore > Number(wl[id].bestScore || 0)) {
          wl[id] = Object.assign({}, wl[id] || {}, { passed: true, bestScore: Math.max(wScore, Number((wl[id] && wl[id].bestScore) || 0)), updatedAt: now });
          wlDirty = true;
        }
      } else if (k.indexOf("m::rl::") === 0) {
        id = k.slice(7);
        if (!rl[id] || !rl[id].done) {
          rl[id] = { done: true, updatedAt: now };
          rlDirty = true;
        }
      } else if (k.indexOf("m::gh::") === 0) {
        id = k.slice(7);
        if (!gh[id] || !gh[id].done) {
          gh[id] = { done: true, updatedAt: now };
          ghDirty = true;
        }
      } else if (k.indexOf("m::dt::") === 0) {
        id = k.slice(7);
        var dtBest = val >= 1000 ? val - 1000 : val;
        if (!dt[id] || !dt[id].done || dtBest > Number(dt[id].best || 0)) {
          dt[id] = { done: true, best: Math.max(dtBest, Number((dt[id] && dt[id].best) || 0)), updatedAt: now };
          dtDirty = true;
        }
      } else if (k.indexOf("m::cs::") === 0) {
        id = k.slice(7);
        if (!cs[id] || !cs[id].done) {
          cs[id] = { done: true, updatedAt: now };
          csDirty = true;
        }
      } else if (k.indexOf("m::rs::") === 0) {
        id = k.slice(7);
        var rsBest = val >= 1000 ? val - 1000 : val;
        if (!rs[id] || !rs[id].done || rsBest > Number(rs[id].best || 0)) {
          rs[id] = { done: true, best: Math.max(rsBest, Number((rs[id] && rs[id].best) || 0)), updatedAt: now };
          rsDirty = true;
        }
      } else if (k.indexOf("m::st::") === 0) {
        id = k.slice(7);
        var stBest = val >= 1000 ? val - 1000 : val;
        if (!st[id] || !st[id].done || stBest > Number(st[id].best || 0)) {
          st[id] = { done: true, best: Math.max(stBest, Number((st[id] && st[id].best) || 0)), updatedAt: now };
          stDirty = true;
        }
      }
    });

    if (MINIGAMES && typeof MINIGAMES.importBests === "function") MINIGAMES.importBests(pureMini);
    if (fbDirty) writeJsonStorageSafe("baklae_fables_progress_v1", fb);
    if (rpDirty) writeJsonStorageSafe("baklae_roleplay_progress_v1", rp);
    if (shDirty) writeJsonStorageSafe("baklae_shadowing_progress_v1", sh);
    if (hzDirty) writeJsonStorageSafe("baklae_hanzi_mastery_v1", hz);
    if (clDirty) writeJsonStorageSafe("baklae_clips_best_v1", cl);
    if (hskDirty) writeJsonStorageSafe("baklae_hsk_exams_v1::" + accKey, hsk);
    if (hskbDirty) writeJsonStorageSafe("baklae_hsk_bootcamp_v1", hskb);
    if (toeicDirty) writeJsonStorageSafe("baklae_toeic_best_v1", toeic);
    if (toeicbDirty) writeJsonStorageSafe("baklae_toeic_bootcamp_v1", toeicb);
    if (wlDirty) writeJsonStorageSafe("baklae_writing_progress_v1", wl);
    if (rlDirty) writeJsonStorageSafe("baklae_reading_progress_v1", rl);
    if (ghDirty) writeJsonStorageSafe("baklae_grammar_hub_v1", gh);
    if (dtDirty) writeJsonStorageSafe("baklae_dictation_progress_v1", dt);
    if (csDirty) writeJsonStorageSafe("baklae_connected_progress_v1", cs);
    if (rsDirty) writeJsonStorageSafe("baklae_recall_sprint_v1", rs);
    if (stDirty) writeJsonStorageSafe("baklae_speaking_timer_v1", st);
  }

  function saveState(immediateCloud) {
    state.updatedAt = Date.now();
    try {
      var json = JSON.stringify(state);
      localStorage.setItem(getScopedStorageKey(), json);
      if (getActiveAccountKey() === "guest") {
        localStorage.setItem(STORAGE_KEY, json);
      }
    } catch (e) {
      // Ignore storage quota errors
    }
    if (CLOUD) {
      var bests = exportAllBestsForCloud();
      if (immediateCloud) {
        CLOUD.flushSave(state, bests);
        if (typeof CLOUD.updateWeeklyLeaderboard === "function") CLOUD.updateWeeklyLeaderboard(state);
      } else {
        CLOUD.scheduleSave(state, bests);
      }
    }
  }

  function refreshAllAfterStateSwap() {
    applyTargetLanguageDatasets(state.targetLang || "en");
    initVocabFilter();
    applyTheme(state.theme || "light");
    if (AUDIO) {
      AUDIO.setSoundEnabled(state.soundEnabled);
      AUDIO.setBaklaeVoiceEnabled(state.baklaeVoiceEnabled);
      AUDIO.setPreferredThaiVoice(state.preferredThaiVoiceURI || "");
      AUDIO.setVoiceGender(state.voiceGender || "female");
      AUDIO.setSpeechSpeed(state.speechSpeed || "normal");
    }
    document.querySelectorAll("[data-voice-gender]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-voice-gender") === (state.voiceGender || "female"));
    });
    renderThaiVoiceSelector();
    syncCharacterNameUI();
    syncLanguageUI(false);
    updateHud();
    renderAvatars("happy");
    renderLearningPath();
    renderResumeSessionCard();
    if (currentView === "unit") renderUnitDetail(currentUnitIndex, currentLevelId);
    if (currentView === "shop") renderWardrobeShop();
    if (currentView === "stats") renderStatsView();
    if (window.LINGO_MY_SCRIPTS && typeof window.LINGO_MY_SCRIPTS.onAccountChanged === "function") {
      window.LINGO_MY_SCRIPTS.onAccountChanged();
    }
  }

  function syncAccountState(isManualTrigger) {
    var accKey = getActiveAccountKey();
    if (accKey === "guest") {
      state = loadState("guest");
      refreshAllAfterStateSwap();
      return;
    }

    var localAccountState = loadState(accKey);
    var guestRaw = localStorage.getItem(getScopedStorageKey("guest"));
    var candidateState = localAccountState;
    if (guestRaw && CLOUD && typeof CLOUD.mergeStates === "function") {
      try {
        var guestParsed = JSON.parse(guestRaw);
        if (guestParsed && ((guestParsed.completedLessons && guestParsed.completedLessons.length) || guestParsed.totalXp > 0)) {
          if (!localAccountState.completedLessons.length && localAccountState.totalXp === 0) {
            candidateState = normalizeLoadedState(CLOUD.mergeStates(guestParsed, localAccountState));
          }
        }
      } catch (e) { }
    }

    state = candidateState;
    try {
      localStorage.setItem(getScopedStorageKey(accKey), JSON.stringify(state));
    } catch (e) { }
    refreshAllAfterStateSwap();

    if (CLOUD && CLOUD.isConfigured() && CLOUD.getCurrentUser()) {
      var localBests = exportAllBestsForCloud();
      CLOUD.pullAndMerge(state, localBests).then(function (res) {
        if (!res || (!res.synced && !res.hadCloudData)) {
          if (isManualTrigger) {
            var errTag = res && res.errorCode ? " (" + res.errorCode + ")" : "";
            showToast("ซิงก์คลาวด์ไม่สำเร็จ" + errTag, "ตรวจสอบอินเทอร์เน็ต หรือกดออกจากระบบแล้วเข้าสู่ระบบ Google ใหม่อีกครั้งครับ", "info");
          }
          return;
        }
        state = normalizeLoadedState(res.state);
        try {
          localStorage.setItem(getScopedStorageKey(accKey), JSON.stringify(state));
        } catch (e) { }
        if (res.minigameBests) {
          importAllBestsFromCloud(res.minigameBests);
        }
        refreshAllAfterStateSwap();
        if (res.synced && !res.writeFailed && (res.hadCloudData || isManualTrigger)) {
          showToast("ซิงก์ข้อมูลคลาวด์สำเร็จ!", "ความคืบหน้าและชุดแต่งตัวทั้งหมดตรงกับบัญชี Google ของคุณแล้ว", "trophy");
        } else if (res.writeFailed && isManualTrigger) {
          var wTag = res.errorCode ? " (" + res.errorCode + ")" : "";
          showToast("ดึงข้อมูลได้แล้ว แต่บันทึกกลับคลาวด์ไม่สำเร็จ" + wTag, "ลองกดออกจากระบบแล้วล็อกอิน Google ใหม่อีกครั้งนะครับ", "info");
        }
      });
    } else if (isManualTrigger && CLOUD && CLOUD.isConfigured()) {
      showToast("เซสชัน Google หมดอายุ", "กำลังเปิดหน้าต่างยืนยันบัญชี Google เพื่อซิงก์คลาวด์ให้ใหม่ครับ", "info");
      CLOUD.signInWithGooglePopup().catch(function () { });
    }
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getLevels() {
    return DATA.levels || [];
  }

  function getLevelMeta(levelId) {
    var levels = getLevels();
    for (var i = 0; i < levels.length; i++) {
      if (levels[i].id === levelId) return levels[i];
    }
    return levels[0] || { id: "beginner", name: "มือใหม่", badge: "ระดับ 1" };
  }

  function getCategoryLevelWords(cat, levelId) {
    if (!cat || !cat.levels) return [];
    return cat.levels[levelId] || [];
  }

  function getCategoryAllWords(cat) {
    var list = [];
    if (!cat) return list;
    getLevels().forEach(function (lvl) {
      getCategoryLevelWords(cat, lvl.id).forEach(function (w) {
        list.push(
          Object.assign(
            {
              unitId: cat.id,
              unitTitle: cat.title,
              levelId: lvl.id,
              levelName: lvl.name,
              levelBadge: lvl.badge
            },
            w
          )
        );
      });
    });
    return list;
  }

  var _allWordsCache = null;
  var _wordByIdCache = null;
  var _wordsByLowerCache = null;
  var _uniqueWordCountCache = null;

  function ensureWordCaches() {
    if (_allWordsCache) return;
    var list = [];
    var byId = {};
    var byLower = {};
    var uniqueSeen = {};
    var uniqueCount = 0;

    (DATA.categories || []).forEach(function (cat) {
      getLevels().forEach(function (lvl) {
        getCategoryLevelWords(cat, lvl.id).forEach(function (w) {
          var item = Object.assign(
            {
              unitId: cat.id,
              unitTitle: cat.title,
              levelId: lvl.id,
              levelName: lvl.name,
              levelBadge: lvl.badge
            },
            w
          );
          list.push(item);
          if (item.id) byId[item.id] = item;
          var key = (item.word || "").toLowerCase().trim();
          if (key) {
            if (!byLower[key]) byLower[key] = [];
            byLower[key].push(item);
            if (!uniqueSeen[key]) {
              uniqueSeen[key] = true;
              uniqueCount += 1;
            }
          }
        });
      });
    });

    _allWordsCache = list;
    _wordByIdCache = byId;
    _wordsByLowerCache = byLower;
    _uniqueWordCountCache = uniqueCount;
  }

  function getAllWords() {
    ensureWordCaches();
    return _allWordsCache;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripChoiceMeaningExtras(raw) {
    var s = String(raw || "").trim();
    if (!s) return "";
    var noParens = s.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
    if (!noParens) noParens = s;
    var primary = noParens.split(/\s*\/\s*/)[0].trim();
    return primary.length >= 2 ? primary : noParens;
  }

  function buildChoiceLabelMap(options) {
    var list = Array.isArray(options) ? options : [];
    var counts = {};
    var shorts = list.map(function (o) {
      var sh = stripChoiceMeaningExtras(o && o.meaningTh);
      var key = sh.toLowerCase();
      counts[key] = (counts[key] || 0) + 1;
      return sh;
    });
    return list.map(function (o, i) {
      var sh = shorts[i];
      var key = sh.toLowerCase();
      if (!sh || counts[key] > 1) return String((o && o.meaningTh) || sh || "");
      return sh;
    });
  }

  function hasChineseChars(str) {
    return COURSE_UI ? COURSE_UI.hasChineseChars(str) : /[\u4e00-\u9fff]/.test(String(str || ""));
  }

  function isChineseCourse() {
    return Boolean(state && state.targetLang === "zh" && DATA && DATA.zh);
  }

  function stripPinyinTones(str) {
    return COURSE_UI
      ? COURSE_UI.stripPinyinTones(str)
      : String(str || "").replace(/[üǖǘǚǜ]/gi, "u").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function formatPinyinHtml(pinyinStr) {
    return COURSE_UI ? COURSE_UI.formatPinyinHtml(pinyinStr) : escapeHtml(pinyinStr);
  }

  function lookupWordPinyin(token) {
    var clean = String(token || "").trim();
    if (!clean) return "";
    ensureWordCaches();
    var arr = _wordsByLowerCache && _wordsByLowerCache[clean.toLowerCase()];
    if (arr && arr[0] && arr[0].pinyin) return arr[0].pinyin;
    return "";
  }

  function getUniqueWordCount() {
    ensureWordCaches();
    return _uniqueWordCountCache;
  }

  function getUniqueMasteredCount() {
    ensureWordCaches();
    var seen = {};
    var count = 0;
    state.masteredIds.forEach(function (id) {
      var item = _wordByIdCache[id];
      var k = item ? (item.word || "").toLowerCase().trim() : id;
      if (k && !seen[k]) {
        seen[k] = true;
        count += 1;
      }
    });
    return count;
  }

  function markWordMastered(wordObj, forceMaster) {
    if (!wordObj) return;
    if (!forceMaster) {
      var srsEntry = state.srsMap && state.srsMap[wordObj.id];
      if (!srsEntry || Number(srsEntry.reps || 0) < 2) return;
    }
    if (state.masteredIds.indexOf(wordObj.id) === -1) {
      state.masteredIds.push(wordObj.id);
    }
    var targetText = (wordObj.word || "").toLowerCase().trim();
    if (!targetText) return;
    ensureWordCaches();
    // Deduplicate across categories in O(1) lookup
    (_wordsByLowerCache[targetText] || []).forEach(function (w) {
      if (state.masteredIds.indexOf(w.id) === -1) {
        state.masteredIds.push(w.id);
      }
    });
  }

  function getOrderedLessonIds() {
    var ids = [];
    (DATA.categories || []).forEach(function (cat) {
      getLevels().forEach(function (lvl) {
        getUnitLessonsMeta(cat, lvl.id).forEach(function (m) {
          ids.push(m.id);
        });
      });
    });
    return ids;
  }

  function ensureTodayRollover() {
    var tk = todayKey();
    if (state.lastDate === tk) return false;
    var prevStreakDt = parseDateKey(state.lastStreakDate || state.lastDate);
    var todayDt = parseDateKey(tk);
    if (prevStreakDt && todayDt) {
      var dayDiff = Math.round((todayDt.getTime() - prevStreakDt.getTime()) / 86400000);
      if (dayDiff === 2 && Number(state.streakShields || 0) > 0 && Number(state.streak || 0) > 0) {
        state.streakShields -= 1;
        var yest = new Date(todayDt.getTime() - 86400000);
        state.lastStreakDate = yest.getFullYear() + "-" + (yest.getMonth() + 1) + "-" + yest.getDate();
        if (hasInitialized && typeof showToast === "function") {
          showToast("โล่กันไฟดับทำงานให้แล้ว!", "รักษาไฟต่อเนื่อง " + state.streak + " วันไว้เรียบร้อย (เหลือโล่ " + state.streakShields + "/2)", "trophy");
        }
      } else if (dayDiff > 1) {
        state.streak = 0;
      }
    }
    state.dailyXp = 0;
    state.hearts = MAX_HEARTS;
    state.lastHeartRegenAt = 0;
    state.dailyMetrics = { lessonsToday: 0, maxComboToday: 0, audioToday: 0, speedRunsToday: 0, dailyPlanRunsToday: 0, freeHeartRefillsToday: 0, pronXpToday: 0, roleplayDoneToday: 0, claimedQuests: [] };
    state.lastDate = tk;
    return true;
  }

  function addEarnedXp(amount) {
    var val = Math.max(0, Number(amount || 0));
    if (!val) return 0;
    if (isXpBoostActive()) {
      val = val * 2;
    }
    ensureTodayRollover();
    var tk = todayKey();
    if (state.lastStreakDate !== tk || Number(state.streak || 0) === 0) {
      var prevDt = state.lastStreakDate ? parseDateKey(state.lastStreakDate) : null;
      var todayDt = parseDateKey(tk);
      var diff = (prevDt && todayDt) ? Math.round((todayDt.getTime() - prevDt.getTime()) / 86400000) : 0;
      if (diff === 1) {
        state.streak = (typeof state.streak === "number" ? state.streak : 0) + 1;
      } else if (diff > 1 || Number(state.streak || 0) === 0) {
        state.streak = 1;
      }
      state.lastStreakDate = tk;
    }
    var curWk = (CLOUD && typeof CLOUD.getIsoWeekKey === "function") ? CLOUD.getIsoWeekKey() : "";
    if (curWk && state.lastWeekKey !== curWk) {
      state.weeklyXp = 0;
      state.lastWeekKey = curWk;
    }
    state.xp += val;
    state.totalXp += val;
    state.dailyXp += val;
    state.weeklyXp = Number(state.weeklyXp || 0) + val;
    return val;
  }

  function isLessonUnlocked(lessonId) {
    var match = lessonId.match(/^(.+)-C(\d+)-L([123])$/);
    if (!match) return true;
    var prefix = match[1];
    var chNum = parseInt(match[2], 10);
    var stageNum = parseInt(match[3], 10);

    if (stageNum === 1) {
      if (chNum === 1) return true;
      return state.completedLessons.indexOf(prefix + "-C" + (chNum - 1) + "-L3") !== -1;
    }
    if (stageNum === 2) {
      return state.completedLessons.indexOf(prefix + "-C" + chNum + "-L1") !== -1;
    }
    if (stageNum === 3) {
      return state.completedLessons.indexOf(prefix + "-C" + chNum + "-L2") !== -1;
    }
    return true;
  }

  function renderAvatars(mood) {
    var eq = state.equippedOutfit;
    var svgNormal = ASSISTANT.getAvatarSvg(mood || "happy", eq);
    $("brandAvatar").innerHTML = ASSISTANT.getAvatarSvg("happy", eq);
    $("heroAvatarBox").innerHTML = svgNormal;
    $("lessonAvatarBox").innerHTML = svgNormal;
    $("studyTipAvatar").innerHTML = ASSISTANT.getAvatarSvg("happy", eq);
    $("fabAvatar").innerHTML = ASSISTANT.getAvatarSvg("happy", eq);
    $("drawerAvatar").innerHTML = ASSISTANT.getAvatarSvg("happy", eq);
    $("completeAvatar").innerHTML = ASSISTANT.getAvatarSvg("cheer", eq);
    if ($("shopPreviewAvatar")) {
      $("shopPreviewAvatar").innerHTML = ASSISTANT.getAvatarSvg("cheer", eq);
    }
  }

  function setHeroMood(mood) {
    var box = $("heroAvatarBox");
    if (!box) return;
    box.innerHTML = ASSISTANT.getAvatarSvg(mood || "happy", state.equippedOutfit);
  }

  function setLessonMood(mood) {
    var box = $("lessonAvatarBox");
    if (!box) return;
    box.innerHTML = ASSISTANT.getAvatarSvg(mood || "happy", state.equippedOutfit);
  }

  function setMiniGameCompanion(mood, msgText) {
    var av = $("mgCompanionAvatar");
    var msg = $("mgCompanionMsg");
    var nm = $("mgCompanionName");
    if (nm) nm.textContent = getCharName();
    if (av) {
      av.innerHTML = ASSISTANT.getAvatarSvg(mood || "happy", state.equippedOutfit);
      av.classList.remove("is-react-pop");
      void av.offsetWidth;
      av.classList.add("is-react-pop");
    }
    if (msg && msgText) {
      msg.textContent = withCharName(msgText);
    }
  }

  function pokeBaklae(zone) {
    var pokeMoods = ["tease", "smug", "shock", "cheer"];
    var mood = pokeMoods[Math.floor(Math.random() * pokeMoods.length)];
    var line = ASSISTANT.getReaction ? ASSISTANT.getReaction("poke", state.assistantLang) : "แฮร่! จิ้มบักแหล่ทำไมครับ!";
    AUDIO.playPop();

    if (zone === "hero") {
      setHeroMood(mood);
      if ($("heroSpeechText")) $("heroSpeechText").textContent = withCharName(line);
      var hb = $("heroAvatarBox");
      if (hb) {
        hb.classList.remove("is-poked");
        void hb.offsetWidth;
        hb.classList.add("is-poked");
      }
      if (companionActionTimer) clearTimeout(companionActionTimer);
      companionActionTimer = setTimeout(function () {
        if (currentView === "learn") setHeroMood("happy");
      }, 3200);
    } else if (zone === "lesson") {
      setLessonMood(mood);
      if ($("lessonAssistantMsg")) $("lessonAssistantMsg").textContent = withCharName(line);
      var lb = $("lessonAvatarBox");
      if (lb) {
        lb.classList.remove("is-poked");
        void lb.offsetWidth;
        lb.classList.add("is-poked");
      }
    } else if (zone === "minigame") {
      setMiniGameCompanion(mood, line);
    }
  }

  function consumeHeart() {
    var wasFull = state.hearts >= MAX_HEARTS;
    state.hearts = Math.max(0, state.hearts - 1);
    if (state.hearts < MAX_HEARTS && (wasFull || !state.lastHeartRegenAt)) {
      state.lastHeartRegenAt = Date.now();
    }
  }

  function refillHeartsFull() {
    state.hearts = MAX_HEARTS;
    state.lastHeartRegenAt = 0;
  }

  function syncHeartRegen(silent) {
    if (state.hearts >= MAX_HEARTS) {
      state.hearts = MAX_HEARTS;
      if (state.lastHeartRegenAt) {
        state.lastHeartRegenAt = 0;
        saveState();
      }
      return false;
    }
    var now = Date.now();
    if (!state.lastHeartRegenAt || state.lastHeartRegenAt > now) {
      state.lastHeartRegenAt = now;
      saveState();
      return false;
    }
    var elapsed = now - state.lastHeartRegenAt;
    if (elapsed < HEART_REGEN_MS) return false;

    var gained = Math.floor(elapsed / HEART_REGEN_MS);
    var prevHearts = state.hearts;
    state.hearts = Math.min(MAX_HEARTS, state.hearts + gained);
    var actualGained = state.hearts - prevHearts;
    if (state.hearts >= MAX_HEARTS) {
      state.lastHeartRegenAt = 0;
    } else {
      state.lastHeartRegenAt += gained * HEART_REGEN_MS;
    }
    saveState();
    if (!silent && actualGained > 0 && hasInitialized) {
      showToast("เติมหัวใจ +" + actualGained + " ดวง", "หัวใจปัจจุบัน " + state.hearts + " / " + MAX_HEARTS + " ดวง");
    }
    return actualGained > 0;
  }

  function formatHeartCountdown() {
    if (state.hearts >= MAX_HEARTS || !state.lastHeartRegenAt) return "";
    var remainMs = Math.max(0, HEART_REGEN_MS - (Date.now() - state.lastHeartRegenAt));
    var totalSec = Math.ceil(remainMs / 1000);
    var mins = Math.floor(totalSec / 60);
    var secs = totalSec % 60;
    return mins + ":" + (secs < 10 ? "0" : "") + secs;
  }

  function renderHeartTimerElements() {
    var isLow = state.hearts < MAX_HEARTS;
    var badgeText = isLow ? formatHeartCountdown() : "";

    var timerEl = $("heartRegenTimer");
    if (timerEl) {
      timerEl.textContent = badgeText;
      timerEl.hidden = !isLow;
    }
    var lessonTimerEl = $("lessonHeartTimer");
    if (lessonTimerEl) {
      lessonTimerEl.textContent = badgeText;
      lessonTimerEl.hidden = !isLow;
    }
  }

  function updateHeartTimerUi() {
    var changed = syncHeartRegen(false);
    if (changed) {
      updateHud();
      return;
    }
    if ($("heartRegenTimer")) {
      renderHeartTimerElements();
    }
    renderEngagementHud();
  }

  function startHeartRegenLoop() {
    syncHeartRegen(true);
    updateHeartTimerUi();
    setInterval(updateHeartTimerUi, 1000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) {
        if (ensureTodayRollover()) {
          saveState();
          updateHud();
        }
        updateHeartTimerUi();
      }
    });
  }

  function updateHud() {
    syncHeartRegen(true);
    $("statStreak").textContent = state.streak;
    $("statXp").textContent = Math.max(Number(state.totalXp || 0), Number(state.xp || 0));
    $("statHearts").textContent = state.hearts;
    $("lessonHearts").textContent = state.hearts;
    if ($("heartRegenTimer")) {
      renderHeartTimerElements();
    }
    renderEngagementHud();

    var pct = Math.min(100, Math.round((state.dailyXp / DAILY_GOAL_XP) * 100));
    $("dailyGoalCount").textContent = state.dailyXp + " / " + DAILY_GOAL_XP + " XP";
    $("dailyGoalFill").style.width = pct + "%";
    if ($("heroSpeechText") && ENGAGEMENT && typeof ENGAGEMENT.getContextGreeting === "function" && Number(state.dailyXp || 0) > 0) {
      var curHeroMsg = $("heroSpeechText").textContent || "";
      if (curHeroMsg.indexOf("เหลืออีกแค่") !== -1 || curHeroMsg.indexOf("ยินดีต้อนรับ") !== -1) {
        var updGreet = ENGAGEMENT.getContextGreeting({
          lang: state.assistantLang || "th",
          daysAbsent: 0,
          dailyXp: Number(state.dailyXp || 0),
          totalXp: Number(state.totalXp || 0),
          dailyGoal: DAILY_GOAL_XP,
          targetLang: state.targetLang || "en",
          charName: getCharName()
        });
        if (updGreet && updGreet.text) $("heroSpeechText").textContent = updGreet.text;
        if (updGreet && updGreet.mood) setHeroMood(updGreet.mood);
      }
    }
    var shCount = Math.max(0, Math.min(2, Number(state.streakShields || 0)));
    if ($("streakShieldCount")) $("streakShieldCount").textContent = shCount + "/2";
    if ($("btnBuyStreakShield")) {
      $("btnBuyStreakShield").hidden = shCount >= 2;
      $("btnBuyStreakShield").disabled = Number(state.xp || 0) < 50;
    }

    $("btnRefillHearts").hidden = state.hearts >= MAX_HEARTS;
    if (state.hearts < MAX_HEARTS) {
      $("btnRefillHearts").textContent = "ทวน 6 คำรับหัวใจเต็ม (ฟรี)";
    }

    var phonBtn = $("btnTogglePhonetics");
    if (phonBtn) {
      phonBtn.textContent = state.hidePhonetics
        ? "คำอ่านไทย: ซ่อน (ฝึกอ่านจริง)"
        : "คำอ่านไทย: แสดง";
    }

    var btnSound = $("btnSoundToggle");
    btnSound.classList.toggle("is-muted", !state.soundEnabled);
    var btnAuthSound = $("btnAuthToggleSound");
    if (btnAuthSound) {
      btnAuthSound.textContent = state.soundEnabled ? "เสียงระบบ: เปิด" : "เสียงระบบ: ปิด";
      btnAuthSound.classList.toggle("is-muted", !state.soundEnabled);
    }
    AUDIO.setSoundEnabled(state.soundEnabled);
    AUDIO.setBaklaeVoiceEnabled(state.baklaeVoiceEnabled);
    AUDIO.setPreferredThaiVoice(state.preferredThaiVoiceURI);
    AUDIO.setVoiceGender(state.voiceGender || "female");
    AUDIO.setSpeechSpeed(state.speechSpeed || "normal");
    document.querySelectorAll("[data-voice-gender]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-voice-gender") === (state.voiceGender || "female"));
    });

    document.querySelectorAll("[data-speech-speed]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-speech-speed") === (state.speechSpeed || "normal"));
    });

    var voiceBtn = $("btnToggleBaklaeVoice");
    if (voiceBtn) {
      voiceBtn.textContent =
        "เสียง: " + (state.baklaeVoiceEnabled ? "เปิด" : "ปิด");
    }

    var placeBtn = $("btnOpenPlacement");
    if (placeBtn) {
      placeBtn.textContent = state.placementLevel
        ? "ระดับ: " + getLevelMeta(state.placementLevel).name
        : "วัดระดับ";
    }

    renderHomeWidgets();
  }

  function getActiveBadgeObj() {
    var list = ASSISTANT.badges || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.activeBadge) return list[i];
    }
    return list[0] || { id: "starter", name: "มือใหม่ใจสู้" };
  }

  var hasInitialized = false;
  var notifiedQuests = {};
  var activeToastEl = null;
  var activeToastTimer = null;
  var activeToastRemoveTimer = null;

  function dismissActiveToast() {
    if (activeToastTimer) { clearTimeout(activeToastTimer); activeToastTimer = null; }
    if (!activeToastEl) return;
    var el = activeToastEl;
    activeToastEl = null;
    el.classList.remove("is-visible");
    activeToastRemoveTimer = setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
      activeToastRemoveTimer = null;
    }, 220);
  }

  function showToast(title, subtitle, icon) {
    var box = $("toastContainer");
    if (!box) return;
    var iconSvg = icon === "trophy"
      ? '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>'
      : '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    var html =
      '<span class="toast-icon">' + iconSvg + "</span>" +
      '<div class="toast-body">' +
      "<strong>" + escapeHtml(title) + "</strong>" +
      (subtitle ? "<small>" + escapeHtml(subtitle) + "</small>" : "") +
      "</div>" +
      '<span class="toast-dismiss" aria-hidden="true">&times;</span>';

    if (activeToastTimer) { clearTimeout(activeToastTimer); activeToastTimer = null; }
    if (activeToastRemoveTimer) { clearTimeout(activeToastRemoveTimer); activeToastRemoveTimer = null; }

    // V124: Single-slot toast — smoothly replace in place instead of stacking downward!
    if (activeToastEl && activeToastEl.parentNode === box) {
      activeToastEl.innerHTML = html;
      activeToastEl.classList.remove("is-updating");
      void activeToastEl.offsetWidth;
      activeToastEl.classList.add("is-visible", "is-updating");
    } else {
      box.innerHTML = "";
      var el = document.createElement("div");
      el.className = "toast-item";
      el.setAttribute("role", "status");
      el.setAttribute("title", "แตะเพื่อปิด");
      el.innerHTML = html;
      el.addEventListener("click", dismissActiveToast);
      box.appendChild(el);
      activeToastEl = el;
      requestAnimationFrame(function () {
        if (activeToastEl === el) el.classList.add("is-visible");
      });
    }

    var duration = subtitle && String(subtitle).length > 42 ? 3200 : 2500;
    activeToastTimer = setTimeout(dismissActiveToast, duration);
  }

  function applyTheme(theme) {
    var t = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    var iconEl = $("themeIcon");
    if (iconEl) {
      iconEl.innerHTML = t === "dark"
        ? '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
        : '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
    if ($("themeLabel")) $("themeLabel").textContent = t === "dark" ? "โหมดสว่าง" : "โหมดมืด";
  }

  function evaluateBadges() {
    var changed = false;
    function unlock(id) {
      if (state.unlockedBadges.indexOf(id) === -1) {
        state.unlockedBadges.push(id);
        changed = true;
        if (hasInitialized) {
          var badgeObj = (ASSISTANT.badges || []).find(function (b) { return b.id === id; });
          if (badgeObj) {
            AUDIO.playComplete({ silentFx: currentView === "shop" });
            showToast("ปลดล็อกฉายาใหม่!", badgeObj.name + " — " + badgeObj.desc, "trophy");
          }
        }
      }
    }
    if (state.completedLessons.length >= 3) unlock("three-lessons");
    if (state.ownedItems.length > 4) unlock("fashionista");
    if (state.speedBestScore >= 8) unlock("speedster");
    if (state.masteredIds.length >= 20) unlock("vocab-master");
    if (changed) saveState();
  }

  function recordSrsReview(wordId, isCorrect) {
    if (!wordId) return;
    if (!state.srsMap || typeof state.srsMap !== "object") state.srsMap = {};
    var cur = state.srsMap[wordId];
    var now = Date.now();
    if (isCorrect) {
      var elapsed = cur && cur.lastReviewed ? (now - cur.lastReviewed) : Infinity;
      var nextInterval = 1;
      if (cur && cur.interval > 0) {
        nextInterval = elapsed >= 12 * 3600 * 1000 ? Math.min(180, cur.interval * 2) : cur.interval;
      }
      state.srsMap[wordId] = {
        interval: nextInterval,
        reps: (cur && cur.reps ? cur.reps : 0) + 1,
        lastReviewed: now,
        nextReview: now + nextInterval * 86400000
      };
    } else {
      state.srsMap[wordId] = {
        interval: 0,
        reps: 0,
        lastReviewed: now,
        nextReview: now
      };
    }
  }

  function getDueSrsWords() {
    var map = state.srsMap || {};
    var now = Date.now();
    return getAllWords().filter(function (w) {
      var entry = map[w.id];
      return entry && entry.nextReview <= now;
    });
  }

  function getCourseMistakeIds() {
    ensureWordCaches();
    return (state.mistakeIds || []).filter(function (id) {
      return Boolean(_wordByIdCache && _wordByIdCache[id]);
    });
  }

  function getCourseGrammarMistakeIds() {
    var isZh = isChineseCourse();
    return (state.mistakeGrammarIds || []).filter(function (mgId) {
      var isZhEntry = String(mgId || "").indexOf("zh-") === 0;
      return isZh ? isZhEntry : !isZhEntry;
    });
  }

  function getCourseSpeedBest() {
    if (isChineseCourse()) {
      return Number(state.speedBestScoreZh || 0);
    }
    return Number(state.speedBestScoreEn != null ? state.speedBestScoreEn : (state.speedBestScore || 0));
  }

  function setCourseSpeedBest(score) {
    if (isChineseCourse()) {
      state.speedBestScoreZh = score;
    } else {
      state.speedBestScoreEn = score;
    }
    state.speedBestScore = Math.max(Number(state.speedBestScoreEn || 0), Number(state.speedBestScoreZh || 0), score);
  }

  function getCourseCompletedLessonCount() {
    var zhMode = isChineseCourse();
    var validPrefix = {};
    (DATA.categories || []).forEach(function (c) { validPrefix[c.id + "-"] = true; });
    ((DATA && DATA.GRAMMAR_STAGES) || []).forEach(function (g) { validPrefix[g.id] = true; });
    ((DATA && DATA.TINGLISH_SETS) || []).forEach(function (t) { validPrefix[t.id] = true; });
    return (state.completedLessons || []).filter(function (id) {
      if (!id || id.indexOf("story-") === 0 || id.indexOf("camp-") === 0) return false;
      if (validPrefix[id]) return true;
      var isZhId = id.indexOf("zh-") === 0 || id.indexOf("hsk-") === 0;
      return zhMode ? isZhId : !isZhId;
    }).length;
  }

  function renderHomeWidgets() {
    evaluateBadges();
    var activeBadge = getActiveBadgeObj();
    if ($("heroTitleTag")) $("heroTitleTag").textContent = activeBadge.name;

    var uniqueTotal = getUniqueWordCount();
    var uniqueMastered = getUniqueMasteredCount();
    if ($("speedBestLabel")) {
      $("speedBestLabel").textContent = "สถิติสูงสุด " + getCourseSpeedBest() + " คะแนน";
    }
    if ($("masteryCountLabel")) {
      var milestones = [20, 50, 150, 400, 1000, uniqueTotal];
      var nextGoal = milestones.find(function (m) { return uniqueMastered < m; }) || uniqueTotal;
      var tierIdx = Math.max(1, milestones.indexOf(nextGoal) + 1);
      $("masteryCountLabel").textContent =
        "ขั้นที่ " + tierIdx + ": จำได้ " + uniqueMastered + " / " + nextGoal + " คำ (คลัง " + uniqueTotal + ")";
    }
    if ($("dailyGoalSub") && ASSISTANT && Array.isArray(ASSISTANT.wardrobeItems)) {
      var nextUnlock = ASSISTANT.wardrobeItems
        .filter(function (it) { return it.price > 0 && state.ownedItems.indexOf(it.id) === -1; })
        .sort(function (a, b) { return a.price - b.price; })[0];
      if (nextUnlock) {
        var need = Math.max(0, nextUnlock.price - state.xp);
        $("dailyGoalSub").textContent = need === 0
          ? "มี XP พอแลก '" + nextUnlock.name + "' แล้ว! ไปตู้เสื้อผ้าเลย"
          : "อีก " + need + " XP ปลดล็อก '" + nextUnlock.name + "' ให้" + getCharName() + "!";
      } else {
        $("dailyGoalSub").textContent = "เก็บ XP แลกไอเทมพิเศษในร้านค้า!";
      }
    }
    renderGuidedNextCard();
    // Consolidated Smart Review row inside Quick Practice Hub
    var dueWords = getDueSrsWords();
    var cMistakes = getCourseMistakeIds();
    if ($("weakDrillLabel")) {
      var gMistakes = getCourseGrammarMistakeIds().length;
      if (cMistakes.length > 0 || gMistakes > 0 || dueWords.length > 0) {
        $("weakDrillLabel").textContent =
          "ผิด " + cMistakes.length + (gMistakes ? " • ประโยค " + gMistakes : "") + " • รอทวน " + dueWords.length;
      } else {
        $("weakDrillLabel").textContent = "ทวนคำผิดและคำใกล้ลืม";
      }
    }

    renderQuests();
  }

  function startTinglishSet(setObj) {
    if (!setObj || !Array.isArray(setObj.items)) return;
    var exercises = setObj.items.map(function (it) {
      var cloned = Object.assign({ type: "tinglish-fix", _grammarMistakeId: "tinglish::" + it.id }, it);
      if (Array.isArray(it.options) && typeof it.answerIdx === "number") {
        var tagged = shuffle(it.options.map(function (opt, oi) {
          return { opt: opt, isAns: oi === it.answerIdx };
        }));
        cloned.options = tagged.map(function (t) { return t.opt; });
        cloned.answerIdx = tagged.findIndex(function (t) { return t.isAns; });
      }
      return cloned;
    });
    startLesson({ id: "tinglish", title: "แก้กับดักภาษาอังกฤษคนไทย" }, {
      id: setObj.id,
      num: "ชุด " + setObj.order,
      label: setObj.title,
      isTinglishStage: true,
      customExercises: exercises
    });
  }

  function findNextVocabTarget(preferredLevelId) {
    var cats = DATA.categories || [];
    var catById = {};
    cats.forEach(function (c, idx) { catById[c.id] = { cat: c, idx: idx }; });
    var orderedCats = [];
    LEARNING_TRACKS.forEach(function (tr) {
      (tr.catIds || []).forEach(function (cid) {
        if (catById[cid]) orderedCats.push(catById[cid]);
      });
    });
    cats.forEach(function (c, idx) {
      if (!orderedCats.some(function (o) { return o.cat.id === c.id; })) {
        orderedCats.push({ cat: c, idx: idx });
      }
    });

    var lvlOrder = [preferredLevelId || "beginner", "beginner", "intermediate", "advanced"];
    var tried = {};
    for (var l = 0; l < lvlOrder.length; l++) {
      var lvlId = lvlOrder[l];
      if (tried[lvlId]) continue;
      tried[lvlId] = true;
      var lvlMeta = getLevelMeta(lvlId);
      for (var c = 0; c < orderedCats.length; c++) {
        var entry = orderedCats[c];
        var metas = getUnitLessonsMeta(entry.cat, lvlId);
        for (var m = 0; m < metas.length; m++) {
          if (state.completedLessons.indexOf(metas[m].id) === -1) {
            return {
              cat: entry.cat,
              catIdx: entry.idx,
              lvlId: lvlId,
              lvlName: lvlMeta ? lvlMeta.name : lvlId,
              meta: metas[m]
            };
          }
        }
      }
    }
    return null;
  }

  function computeSmartRecommendations() {
    var completed = state.completedLessons || [];
    var mistakes = getCourseMistakeIds();
    var dueWords = getDueSrsWords();
    var recs = [];

    // 0. True beginner starter milestones (until done or user tests out via placement)
    var isZh = isChineseCourse();
    var starterG0Id = isZh ? "zh-grammar-S0" : "grammar-S0";
    var starterG1Id = isZh ? "zh-grammar-S1" : "grammar-S1";
    var starterC1Id = isZh ? "zh-daily-beginner-C1-L1" : "cat-daily-beginner-C1-L1";
    var starterStoryId = isZh ? "zh-story-tea" : "story-first-steps";

    if (!state.placementLevel) {
      if (completed.indexOf(starterG0Id) === -1) {
        recs.push({
          kicker: "เริ่มต้น 0→1 สำหรับมือใหม่",
          title: isZh ? "ด่าน 0: ปูพื้น 4 เสียงวรรณยุกต์จีน & พินอิน (mā má mǎ mà)" : "ด่าน 0: ปูพื้นจากศูนย์ (สระ A E I O U & อ่านคำง่ายๆ)",
          sub: isZh ? "เข้าใจเสียงวรรณยุกต์จีน 4 เสียงใน 3 นาที อ่านพินอินได้ทุกคำ" : "เข้าใจหลักออกเสียงใน 3 นาที ทำให้อ่านคำศัพท์อังกฤษออกเร็วขึ้น 3 เท่า",
          btnLabel: "เริ่มด่าน 0",
          run: function () {
            var s0 = GRAMMAR_STAGES.find(function (s) { return s.id === starterG0Id; }) || GRAMMAR_STAGES[0];
            if (s0) startGrammarStage(s0);
          }
        });
      }
      if (completed.indexOf(starterC1Id) === -1) {
        recs.push({
          kicker: "บทแรกที่แนะนำสำหรับคุณ",
          title: isZh ? "คำศัพท์จีนชุดแรก: ทักทาย (你好 nǐ hǎo, 谢谢 xièxie)" : "คำศัพท์ชุดแรก: ทักทายและคำพื้นฐาน (Hello, Please, Sorry)",
          sub: "ฝึก 4 คำสำคัญพร้อมภาพประกอบและเสียงพากย์ช้าๆ",
          btnLabel: "เริ่มบทที่ 1",
          run: function () { openUnitDetail(0, "beginner"); }
        });
      }
      if (completed.indexOf(starterG1Id) === -1) {
        recs.push({
          kicker: "ต่อยอดแต่งประโยคแรก",
          title: isZh ? "พื้นฐานแต่งประโยคจีน: 我 / 你 / 他 + 是 / 有" : "พื้นฐานแต่งประโยค: 7 คำสรรพนาม (I, You, We, They, He, She, It)",
          sub: "นำคำที่เพิ่งเรียนมาต่อเป็นประโยคสั้นๆ พูดสื่อสารได้จริง",
          btnLabel: "หัดแต่งประโยค",
          run: function () {
            var s1 = GRAMMAR_STAGES.find(function (s) { return s.id === starterG1Id; }) || GRAMMAR_STAGES[1];
            if (s1) startGrammarStage(s1);
          }
        });
      }
      if (completed.indexOf("story-" + starterStoryId) === -1) {
        recs.push({
          kicker: "ลองสนามจริง (3 คำ)",
          title: isZh ? "สถานการณ์ก้าวแรก: ทักทายและสั่งชานมจีน (奶茶)" : "สถานการณ์ก้าวแรก: ทักทายและสั่งน้ำที่คาเฟ่",
          sub: "จำลองสถานการณ์สั้นๆ ใช้คำพื้นฐานโต้ตอบได้ทันที",
          btnLabel: "เริ่มคุยจริง",
          run: function () { openStory(starterStoryId); }
        });
      }
    }

    var goalGap = Math.max(0, DAILY_GOAL_XP - Number(state.dailyXp || 0));
    var goalTag = goalGap > 0 ? "แนะนำถัดไป" : "เป้าวันนี้ครบแล้ว";

    // 1. Urgent Memory Rescue (mistakes / due SRS)
    if (mistakes.length >= 3 || dueWords.length >= 4) {
      recs.push({
        kicker: "สมองกำลังจะลืม • แนะนำรีบซ่อม",
        title: "เจาะจุดอ่อน 3 นาที (คำผิด " + mistakes.length + " • ถึงรอบทวน " + dueWords.length + " คำ)",
        sub: "ทวนคำที่พลาดบ่อยและคำที่ใกล้ลืมเพื่อล็อกลงความจำระยะยาว",
        btnLabel: "ซ่อมทันที",
        run: startWeakSpotDrill
      });
    }

    // 2. Smart CAT Placement opportunity for users who haven't tested yet after some progress
    var vocabDoneCount = completed.filter(function (id) { return id.indexOf("-C") !== -1; }).length;
    if (!state.placementLevel && vocabDoneCount >= 4) {
      recs.push({
        kicker: "เช็กระดับ & ข้ามบทที่ง่ายเกินไป",
        title: "ทำแบบทดสอบวัดระดับอัจฉริยะ (CAT) เพื่อปลดล็อกข้ามบทพื้นฐาน (+10 XP)",
        sub: "ระบบปรับความยากอัตโนมัติใน 7 ข้อ และข้ามบทง่ายให้อัตโนมัติถ้าคุณมีพื้นฐานแล้ว",
        btnLabel: "วัดระดับเลย",
        run: startPlacementTest
      });
    }

    // 3. Grammar / Tinglish / Story / Vocab balanced progression
    var prefLvl = state.placementLevel || currentLevelId || "beginner";
    var nextVocab = findNextVocabTarget(prefLvl);
    var nextGrammar = GRAMMAR_STAGES.find(function (s) { return completed.indexOf(s.id) === -1; });
    var tinglishSets = (DATA && DATA.TINGLISH_SETS) || [];
    var nextTinglish = tinglishSets.find(function (t) { return completed.indexOf(t.id) === -1; });
    var stories = (DATA && DATA.stories) || [];
    var nextStory = stories.find(function (st) {
      return completed.indexOf("story-" + st.id) === -1 && (!state.placementLevel || st.difficulty === prefLvl || prefLvl === "beginner");
    }) || stories.find(function (st) { return completed.indexOf("story-" + st.id) === -1; });

    var preferGrammarNow = nextGrammar && (vocabDoneCount > 0 && vocabDoneCount % 3 === 2);
    if (preferGrammarNow) {
      recs.push({
        kicker: goalTag + " เสริมโครงสร้างประโยค",
        title: nextGrammar.title,
        sub: nextGrammar.subtitle,
        btnLabel: "เรียนไวยากรณ์",
        run: function () { startGrammarStage(nextGrammar); }
      });
    }

    if (nextVocab) {
      recs.push({
        kicker: goalTag,
        title: nextVocab.cat.title.replace(/^หมวดที่ \d+:\s*/, "") + " — บทที่ " + nextVocab.meta.chapterNum + " (" + nextVocab.lvlName + ")",
        sub: nextVocab.meta.label + " • เก็บ +10 XP และปลดล็อกด่านถัดไป",
        btnLabel: "ลุยด่านนี้",
        run: function () { startLesson(nextVocab.cat, nextVocab.meta); }
      });
    }

    if (nextTinglish && vocabDoneCount >= 2) {
      recs.push({
        kicker: goalTag + " แก้กับดักคนไทย",
        title: "แก้ประโยคแปลตรงตัว: " + nextTinglish.title,
        sub: nextTinglish.subtitle,
        btnLabel: "แก้ 8 กับดัก",
        run: function () { startTinglishSet(nextTinglish); }
      });
    }

    if (nextStory) {
      recs.push({
        kicker: goalTag + " ฝึกใช้ในสถานการณ์จริง",
        title: "จำลองสถานการณ์: " + nextStory.titleTh,
        sub: nextStory.setting + " • สนทนาโต้ตอบจริง (+ " + nextStory.xpReward + " XP)",
        btnLabel: "เข้าสู่ฉาก",
        run: function () { openStory(nextStory.id); }
      });
    }

    if (nextGrammar && !preferGrammarNow) {
      recs.push({
        kicker: goalTag + " แต่งประโยค",
        title: nextGrammar.title,
        sub: nextGrammar.subtitle,
        btnLabel: "ฝึกแต่งประโยค",
        run: function () { startGrammarStage(nextGrammar); }
      });
    }

    if (Number((state.dailyMetrics && state.dailyMetrics.pronXpToday) || 0) === 0) {
      recs.push({
        kicker: goalTag + " ฝึกพูด & ออกเสียง",
        title: isChineseCourse()
          ? "ห้องฝึก 4 เสียงวรรณยุกต์จีน (พินอิน) & พูดตาม"
          : "ห้องฝึกออกเสียงจุดตาย R/L, V/W, TH & พูดตาม",
        sub: "ฝึกแยกเสียงและพูดตามทีละคำ เก็บโบนัสสูงสุด +30 XP/วัน",
        btnLabel: "เข้าห้องฝึกพูด",
        run: function () {
          switchView("pronunciation");
          if (PRON && typeof PRON.open === "function") {
            PRON.open({
              hidePhonetics: Boolean(state.hidePhonetics),
              onRewardXp: function (amt) {
                var earnedToday = Number(state.dailyMetrics.pronXpToday || 0);
                var allowed = Math.max(0, Math.min(Number(amt || 0), 30 - earnedToday));
                if (allowed > 0) {
                  state.dailyMetrics.pronXpToday = earnedToday + allowed;
                  addEarnedXp(allowed);
                  saveState(true);
                  updateHud();
                }
              }
            });
          }
        }
      });
    }

    if (!recs.length) {
      recs.push({
        kicker: "ท้าทายความไว & ทบทวนศัพท์",
        title: "โหมดจับเวลา 60 วินาที หรือ แผนฝึกด่วน 5 นาที",
        sub: "รักษาสถิติความคล่องและทบทวนคำศัพท์ให้แม่นขึ้นทุกวัน",
        btnLabel: "เริ่มฝึกด่วน",
        run: startDailyPlan
      });
    }

    return recs;
  }

  function renderGuidedNextCard() {
    var hasResume = renderResumeSessionCard();
    var card = $("guidedNextCard");
    var kickerEl = $("guidedNextKicker");
    var titleEl = $("guidedNextTitle");
    var subEl = $("guidedNextSub");
    var btn = $("btnGuidedNext");
    var cycleBtn = $("btnCycleGuidedNext");
    if (!card || !titleEl || !subEl || !btn) return;
    if (hasResume) {
      card.hidden = true;
      return;
    }

    cachedSmartRecs = computeSmartRecommendations();
    if (!cachedSmartRecs.length) {
      card.hidden = true;
      return;
    }
    if (guidedRecIndex >= cachedSmartRecs.length) guidedRecIndex = 0;
    var rec = cachedSmartRecs[guidedRecIndex];

    if (kickerEl) kickerEl.textContent = rec.kicker + (cachedSmartRecs.length > 1 ? " (" + (guidedRecIndex + 1) + "/" + cachedSmartRecs.length + ")" : "");
    titleEl.textContent = rec.title;
    subEl.textContent = rec.sub;
    btn.textContent = rec.btnLabel || "ไปเลย";
    btn.onclick = rec.run;

    if (cycleBtn) {
      cycleBtn.hidden = cachedSmartRecs.length <= 1;
    }
    card.hidden = false;
  }

  function spawnConfetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var layer = document.createElement("div");
    layer.className = "confetti-layer";
    var colors = ["#0F766E", "#F59E0B", "#4F46E5", "#10B981", "#EC4899", "#38BDF8"];
    for (var i = 0; i < 28; i++) {
      var piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.round(Math.random() * 98) + "vw";
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.35).toFixed(2) + "s";
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    setTimeout(function () {
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }, 1900);
  }

  function getTodayQuests() {
    var pool = (ASSISTANT && ASSISTANT.quests) || [];
    if (pool.length <= 3) return pool;
    var first = pool[0];
    var rest = pool.slice(1);
    var seedStr = todayKey();
    var hash = 0;
    for (var i = 0; i < seedStr.length; i++) {
      hash = (hash * 31 + seedStr.charCodeAt(i)) >>> 0;
    }
    var q2 = rest[hash % rest.length];
    var q3 = rest[(hash + 3) % rest.length];
    if (q3 === q2) q3 = rest[(hash + 4) % rest.length];
    return [first, q2, q3];
  }

  function renderQuests() {
    var container = $("questsList");
    if (!container) return;
    container.innerHTML = "";

    getTodayQuests().forEach(function (q) {
      var val = Math.min(q.target, state.dailyMetrics[q.metric] || 0);
      var pct = Math.round((val / q.target) * 100);
      var claimed = state.dailyMetrics.claimedQuests.indexOf(q.id) !== -1;
      var ready = val >= q.target && !claimed;
      if (hasInitialized && ready && !notifiedQuests[q.id]) {
        notifiedQuests[q.id] = true;
        showToast("ภารกิจรายวันสำเร็จ!", q.title + " (+ " + q.reward + " XP)", "⭐");
      }

      var row = document.createElement("div");
      row.className = "quest-row";

      var info = document.createElement("div");
      info.className = "quest-info";
      info.innerHTML =
        "<strong>" + q.title + "</strong>" +
        '<div class="quest-bar-wrap">' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="quest-progress-text">' + val + " / " + q.target + "</span>" +
        "</div>";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-sm " + (ready ? "btn-primary" : "btn-outline");
      if (claimed) {
        btn.textContent = "รับแล้ว";
        btn.disabled = true;
      } else if (ready) {
        btn.textContent = "รับ +" + q.reward + " XP";
        btn.addEventListener("click", function () {
          state.dailyMetrics.claimedQuests.push(q.id);
          addEarnedXp(q.reward);
          saveState();
          AUDIO.playComplete();
          spawnConfetti();
          updateHud();
        });
      } else {
        btn.textContent = "+" + q.reward + " XP";
        btn.disabled = true;
      }

      row.appendChild(info);
      row.appendChild(btn);
      container.appendChild(row);
    });
  }

  function renderThaiVoiceSelector() {
    var select = $("thaiVoiceSelect");
    var hint = $("voiceQualityHint");
    if (!select || !hint) return;

    var info = AUDIO.getActiveThaiVoiceInfo();
    select.innerHTML = "";

    var autoOpt = document.createElement("option");
    autoOpt.value = "";
    autoOpt.textContent =
      (state.voiceGender || "female") === "female"
        ? "อัตโนมัติ (แนะนำ: เสียงหญิงธรรมชาติ)"
        : "อัตโนมัติ (แนะนำ: เสียงชายธรรมชาติ)";
    if (!state.preferredThaiVoiceURI) autoOpt.selected = true;
    select.appendChild(autoOpt);

    if (!info.allVoices.length) {
      select.disabled = false;
      hint.textContent = "กำลังใช้ชุดเสียงธรรมชาติในแอป (สลับเสียงหญิง / ชาย ได้ทันที)";
      hint.classList.add("is-natural");
      return;
    }

    select.disabled = false;
    info.allVoices.forEach(function (v) {
      var opt = document.createElement("option");
      opt.value = v.voiceURI;
      opt.textContent = v.name;
      if (state.preferredThaiVoiceURI && v.voiceURI === state.preferredThaiVoiceURI) opt.selected = true;
      select.appendChild(opt);
    });

    var wantMale = (state.voiceGender || "female") === "male";
    var hasMaleThai = info.allVoices.some(function (v) {
      var n = (v.name || "").toLowerCase();
      return n.indexOf("niwat") !== -1 || n.indexOf("pattara") !== -1 || (n.indexOf("male") !== -1 && n.indexOf("female") === -1);
    });
    if (wantMale && !hasMaleThai) {
      hint.textContent = "อุปกรณ์นี้ไม่มีเสียงชายไทยในระบบ ระบบจึงใช้เสียงชายในชุดเสียง + ปรับโทนทุ้มให้แทน (แนะนำ Edge เพื่อเสียงชาย Niwat แท้ 100%)";
      hint.classList.remove("is-natural");
    } else if (info.isNatural) {
      hint.textContent = "กำลังใช้เสียงธรรมชาติ (" + info.name + ")";
      hint.classList.add("is-natural");
    } else {
      hint.textContent =
        "กำลังใช้เสียงในแอป (เลือกเสียงระบบเพิ่มเติมได้ — แนะนำ Microsoft Edge เพื่อเสียง Niwat/Premwadee)";
      hint.classList.remove("is-natural");
    }
  }

  function getCharName() {
    return (state.characterName || "บักแหล่").trim() || "บักแหล่";
  }

  function withCharName(text) {
    var name = getCharName();
    return name === "บักแหล่" ? text : String(text || "").replace(/บักแหล่/g, name);
  }

  function syncCharacterNameUI() {
    var name = getCharName();
    if (AUDIO && typeof AUDIO.setCharacterName === "function") {
      AUDIO.setCharacterName(name);
    }
    var dlg = ASSISTANT.dialogue[state.assistantLang] || ASSISTANT.dialogue.th;
    if ($("brandCharName")) $("brandCharName").textContent = name;
    if ($("heroCharName")) $("heroCharName").textContent = name;
    if ($("lessonCharName")) $("lessonCharName").textContent = name;
    if ($("navShopLabel")) $("navShopLabel").textContent = "แต่งตัว" + name;
    if ($("shopHeroTitle")) $("shopHeroTitle").textContent = "ตู้เสื้อผ้าแต่งตัว" + name;
    if ($("btnHeroListen")) {
      $("btnHeroListen").setAttribute("title", "ฟังเสียง" + name);
      $("btnHeroListen").setAttribute("aria-label", "ฟังเสียง" + name);
    }
    if ($("btnOpenChatFromHero")) {
      $("btnOpenChatFromHero").setAttribute("title", "ถาม" + name);
      $("btnOpenChatFromHero").setAttribute("aria-label", "ถาม" + name);
    }
    var langKey = state.assistantLang || "th";
    var shortDialectMap = { th: "ไทยกลาง", isan: "อีสาน", north: "คำเมือง", south: "แหลงใต้" };
    if ($("currentLangLabel")) {
      $("currentLangLabel").innerHTML =
        '<span class="lang-label-desktop">' + escapeHtml("สำเนียง: " + dlg.langName) + "</span>" +
        '<span class="lang-label-mobile">' + escapeHtml(shortDialectMap[langKey] || dlg.langName) + "</span>";
    }
    if ($("fabLabel")) $("fabLabel").textContent = withCharName(dlg.fabLabel);
    if ($("charNameInput") && document.activeElement !== $("charNameInput")) {
      $("charNameInput").value = name;
    }
  }

  function tDialect(map) {
    return map[state.assistantLang] || map.th;
  }

  function syncLanguageUI(announceInChat) {
    var lang = state.assistantLang;
    var dlg = ASSISTANT.dialogue[lang] || ASSISTANT.dialogue.th;

    syncCharacterNameUI();
    $("currentLangDot").setAttribute("data-lang", lang);
    $("currentLangDot").classList.toggle("is-isan", lang !== "th");

    var options = document.querySelectorAll(".lang-option");
    options.forEach(function (el) {
      el.classList.toggle("is-selected", el.getAttribute("data-lang") === lang);
    });

    var switchBtns = document.querySelectorAll("[data-set-lang]");
    switchBtns.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-set-lang") === lang);
    });

    $("heroDialectBadge").textContent = dlg.badge;
    $("heroDialectBadge").setAttribute("data-lang", lang);
    $("heroDialectBadge").classList.toggle("is-isan", lang === "isan");
    var isContextGreet = !announceInChat && ENGAGEMENT && typeof ENGAGEMENT.getContextGreeting === "function";
    if (isContextGreet) {
      var engSt = loadEngagementStore();
      var absDays = (engSt.daysAbsentDate === todayKey()) ? Number(engSt.daysAbsent || 0) : 0;
      var ctxGreet = ENGAGEMENT.getContextGreeting({
        lang: lang,
        daysAbsent: absDays,
        dailyXp: Number(state.dailyXp || 0),
        totalXp: Number(state.totalXp || 0),
        dailyGoal: DAILY_GOAL_XP,
        targetLang: state.targetLang || "en",
        charName: getCharName()
      });
      $("heroSpeechText").textContent = ctxGreet.text;
      if (ctxGreet.mood) setHeroMood(ctxGreet.mood);
    } else {
      $("heroSpeechText").textContent = withCharName(
        announceInChat ? dlg.switchedToast : ASSISTANT.pickRandom(dlg.heroGreetings)
      );
    }

    $("lessonDialectTag").textContent = dlg.tinyTag;
    $("lessonDialectTag").setAttribute("data-lang", lang);
    $("lessonDialectTag").classList.toggle("is-isan", lang === "isan");

    $("fabLabel").textContent = withCharName(dlg.fabLabel);
    $("drawerSubtitle").textContent = dlg.drawerSub;

    if (currentView === "study") {
      renderStudyCard();
    }

    if (announceInChat) {
      var msg = withCharName(dlg.switchedToast);
      if (chatUi && typeof chatUi.appendMessage === "function") {
        chatUi.appendMessage("bot", msg);
      }
      AUDIO.speakThai(msg, 60);
    }
  }

  function setAssistantLanguage(lang) {
    if (lang !== "th" && lang !== "isan" && lang !== "north" && lang !== "south") return;
    if (state.assistantLang === lang) return;
    state.assistantLang = lang;
    saveState();
    AUDIO.playPop();
    syncLanguageUI(true);
  }

  var EN_LEARNING_TRACKS = null;
  var ZH_LEARNING_TRACKS = (COURSE_UI && COURSE_UI.ZH_LEARNING_TRACKS) || [
    { id: "zh-track-1", title: "เส้นทางจีน 1: ทักทาย เที่ยว อาหาร & ตัวเลข (เริ่มตรงนี้)", catIds: ["zh-daily", "zh-travel", "zh-food", "zh-numbers"] },
    { id: "zh-track-2", title: "เส้นทางจีน 2: ช้อปปิ้ง งาน สุขภาพ & กริยาใช้บ่อย", catIds: ["zh-shopping", "zh-work", "zh-health", "zh-verbs"] },
    { id: "zh-track-3", title: "เส้นทางจีน 3: ครอบครัว อากาศ ฤดูกาล & สีสัน", catIds: ["zh-family", "zh-weather"] }
  ];

  function snapshotEnglishData() {
    if (!DATA || DATA._en) return;
    DATA._en = {
      levels: (DATA.levels || []).slice(),
      categories: (DATA.categories || []).slice(),
      sentences: (DATA.sentences || []).slice(),
      GRAMMAR_STAGES: (DATA.GRAMMAR_STAGES || []).slice(),
      TINGLISH_SETS: (DATA.TINGLISH_SETS || []).slice(),
      PRONUNCIATION: DATA.PRONUNCIATION || null,
      stories: (DATA.stories || []).slice(),
      STORY_SCENES_META: DATA.STORY_SCENES_META || {},
      SURVIVAL_CATEGORIES: (DATA.SURVIVAL_CATEGORIES || []).slice(),
      PLACEMENT_BANK: (DATA.PLACEMENT_BANK || []).slice(),
      CAMPAIGN_CHAPTERS: (DATA.CAMPAIGN_CHAPTERS || []).slice()
    };
    if (!EN_LEARNING_TRACKS) EN_LEARNING_TRACKS = LEARNING_TRACKS.slice();
  }

  function applyTargetLanguageDatasets(lang) {
    snapshotEnglishData();
    var target = (lang === "zh" && DATA && DATA.zh) ? "zh" : "en";
    var src = target === "zh" ? DATA.zh : DATA._en;

    if (src) {
      DATA.levels = src.levels || DATA._en.levels;
      DATA.categories = src.categories || [];
      DATA.sentences = src.sentences || [];
      DATA.GRAMMAR_STAGES = src.GRAMMAR_STAGES || [];
      DATA.TINGLISH_SETS = src.TINGLISH_SETS || [];
      DATA.PRONUNCIATION = src.PRONUNCIATION || DATA._en.PRONUNCIATION;
      DATA.stories = src.stories || [];
      DATA.STORY_SCENES_META = src.STORY_SCENES_META || DATA._en.STORY_SCENES_META;
      DATA.SURVIVAL_CATEGORIES = src.SURVIVAL_CATEGORIES || [];
      DATA.PLACEMENT_BANK = src.PLACEMENT_BANK || [];
      DATA.CAMPAIGN_CHAPTERS = target === "zh" ? [] : (DATA._en.CAMPAIGN_CHAPTERS || []);
    }

    GRAMMAR_STAGES = DATA.GRAMMAR_STAGES || [];
    LEARNING_TRACKS = target === "zh" ? ZH_LEARNING_TRACKS.slice() : (EN_LEARNING_TRACKS || LEARNING_TRACKS);

    _allWordsCache = null;
    _wordByIdCache = null;
    _wordsByLowerCache = null;
    _uniqueWordCountCache = 0;

    if (AUDIO && typeof AUDIO.setTargetLang === "function") {
      AUDIO.setTargetLang(target);
    }

    document.querySelectorAll("[data-target-lang]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-target-lang") === target);
    });

    var isZh = target === "zh";
    if ($("toeicExamBanner")) $("toeicExamBanner").hidden = isZh;
    if ($("dailyPlanCard")) $("dailyPlanCard").hidden = !isZh;
    if ($("hskExamBanner")) $("hskExamBanner").hidden = !isZh;
    var bentoRow = document.querySelector(".home-bento-row");
    if (bentoRow) bentoRow.classList.toggle("is-single-bento", !isZh);
    if ($("hskExamQuickRow")) $("hskExamQuickRow").hidden = !isZh;
    if ($("btnOpenHanziLabHome")) $("btnOpenHanziLabHome").hidden = !isZh;
    document.querySelectorAll(".is-en-only").forEach(function (el) { el.hidden = isZh; });
    if (isZh) {
      if (window.BAKLAE_GRAMMAR_HUB && typeof window.BAKLAE_GRAMMAR_HUB.openTab === "function") {
        window.BAKLAE_GRAMMAR_HUB.openTab("stages");
      } else {
        var gSheet = $("grammarCheatsheetMount");
        var gStages = $("grammarStagesGrid");
        var gTingHead = document.querySelector("#viewGrammar .tinglish-section-head");
        var gTingGrid = $("tinglishSetsGrid");
        if (gSheet) gSheet.hidden = true;
        if (gStages) gStages.hidden = false;
        if (gTingHead) gTingHead.hidden = true;
        if (gTingGrid) gTingGrid.hidden = true;
      }
    }
    if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.render === "function") {
      window.BAKLAE_DAILY_PLAN.render();
    }
    if (COURSE_UI && typeof COURSE_UI.syncCourseDomLabels === "function") {
      COURSE_UI.syncCourseDomLabels(isZh);
    }
  }

  function syncActiveCourseMeta(nextLang) {
    if (!state.courseMeta || typeof state.courseMeta !== "object") {
      state.courseMeta = { en: {}, zh: {} };
    }
    var target = nextLang === "zh" ? "zh" : "en";
    var prevLang = state.targetLang === "zh" ? "zh" : "en";
    if (prevLang !== target) {
      state.courseMeta[prevLang] = {
        placementLevel: state.placementLevel || "",
        cefrEstimate: state.cefrEstimate || "",
        placementRewarded: Boolean(state.placementRewarded),
        testedOutLessons: Array.isArray(state.testedOutLessons) ? state.testedOutLessons.slice() : [],
        placementSkillScores: state.placementSkillScores || null
      };
      var dest = state.courseMeta[target] || {};
      state.placementLevel = dest.placementLevel || "";
      state.cefrEstimate = dest.cefrEstimate || "";
      state.placementRewarded = Boolean(dest.placementRewarded);
      state.testedOutLessons = Array.isArray(dest.testedOutLessons) ? dest.testedOutLessons.slice() : [];
      state.placementSkillScores = dest.placementSkillScores || null;
    }
  }

  function setTargetLanguage(lang) {
    var nextLang = lang === "zh" ? "zh" : "en";
    if (state.targetLang === nextLang) return;
    syncActiveCourseMeta(nextLang);
    state.targetLang = nextLang;
    currentUnitIndex = 0;
    currentChapterNum = 1;
    currentLevelId = state.placementLevel || "beginner";
    activeSurvivalCatId = "";
    if (chatUi && typeof chatUi.onCourseChanged === "function") {
      chatUi.onCourseChanged(nextLang);
    }

    applyTargetLanguageDatasets(nextLang);
    initVocabFilter();
    saveState(true);
    // V123: Stop ALL active media/mic players before switching courses so old-language audio never leaks
    if (AUDIO && typeof AUDIO.stopSpeaking === "function") AUDIO.stopSpeaking();
    if (AUDIO && typeof AUDIO.stopListening === "function") AUDIO.stopListening();
    if (window.LINGO_FABLES && typeof window.LINGO_FABLES.stopNarration === "function") window.LINGO_FABLES.stopNarration();
    if (window.LINGO_ROLEPLAY && typeof window.LINGO_ROLEPLAY.stop === "function") window.LINGO_ROLEPLAY.stop();
    if (window.LINGO_SHADOWING && typeof window.LINGO_SHADOWING.stop === "function") window.LINGO_SHADOWING.stop();
    if (window.LINGO_LISTENING_CLIPS && typeof window.LINGO_LISTENING_CLIPS.stop === "function") window.LINGO_LISTENING_CLIPS.stop();
    if (window.LINGO_NATIVE_SWIPE && typeof window.LINGO_NATIVE_SWIPE.stop === "function") window.LINGO_NATIVE_SWIPE.stop();
    if (window.LINGO_HANZI_LAB && typeof window.LINGO_HANZI_LAB.stop === "function") window.LINGO_HANZI_LAB.stop();
    if (window.LINGO_MY_SCRIPTS && typeof window.LINGO_MY_SCRIPTS.stop === "function") window.LINGO_MY_SCRIPTS.stop();
    if (PRON && typeof PRON.stop === "function") PRON.stop();
    AUDIO.playPop();
    syncLanguageUI(false);
    updateHud();
    renderLearningPath();
    renderVocabBook(true);
    var inActiveSession =
      currentView === "lesson" ||
      currentView === "study" ||
      currentView === "storyscene" ||
      currentView === "storyquiz" ||
      currentView === "storycomplete" ||
      currentView === "minigame" ||
      currentView === "speed" ||
      currentView === "hsk" ||
      currentView === "hskbootcamp" ||
      currentView === "toeic" ||
      currentView === "toeicbootcamp";
    if (inActiveSession) {
      currentLesson = null;
      switchView("learn");
    } else if (currentView === "clips" && window.LINGO_LISTENING_CLIPS && $("listeningClipsStage")) {
      window.LINGO_LISTENING_CLIPS.open($("listeningClipsStage"), {
        getLang: function () { return isChineseCourse() ? "zh" : "en"; }
      });
    } else if (currentView === "fables" && window.LINGO_FABLES) {
      window.LINGO_FABLES.openHub();
    } else if (currentView === "roleplay" && window.LINGO_ROLEPLAY) {
      window.LINGO_ROLEPLAY.openHub();
    } else if (currentView === "shadowing" && window.LINGO_SHADOWING) {
      window.LINGO_SHADOWING.openHub();
    } else if (currentView === "nativeswipe" && window.LINGO_NATIVE_SWIPE) {
      window.LINGO_NATIVE_SWIPE.openHub();
    } else if (currentView === "hanzilab") {
      if (nextLang !== "zh") switchView("learn");
      else if (window.LINGO_HANZI_LAB) window.LINGO_HANZI_LAB.openHub();
    } else if (currentView === "unit") {
      openUnitDetail(0, currentLevelId);
    } else if (currentView === "grammar") {
      renderGrammarView();
    } else if (currentView === "story") {
      renderStoryHub();
    } else if (currentView === "survival") {
      renderSurvivalView();
    } else if (currentView === "pronunciation" && PRON && typeof PRON.open === "function") {
      PRON.open({ hidePhonetics: Boolean(state.hidePhonetics) });
    } else if (currentView === "stats") {
      renderStatsView();
    }
    showToast(
      nextLang === "zh" ? "สลับเป็นโหมดภาษาจีนกลางแล้ว!" : "สลับเป็นโหมดภาษาอังกฤษแล้ว!",
      nextLang === "zh" ? "พร้อมพินอิน 4 เสียง คำศัพท์ 360 คำ (15 หมวด) และครู AI ภาษาจีน" : "กลับมาฝึกภาษาอังกฤษ 32 หมวดตามปกติ",
      "trophy"
    );
  }

  var VIEW_IDS = {
    learn: "viewLearn",
    practice: "viewPracticeHub",
    unit: "viewUnit",
    minigame: "viewMiniGame",
    vocab: "viewVocab",
    grammar: "viewGrammar",
    shop: "viewShop",
    stats: "viewStats",
    lesson: "viewLesson",
    study: "viewStudy",
    speed: "viewSpeed",
    story: "viewStory",
    storyscene: "viewStoryScene",
    storyquiz: "viewStoryQuiz",
    storycomplete: "viewStoryComplete",
    survival: "viewSurvival",
    pronunciation: "viewPronunciation",
    hsk: "viewHskExam",
    hskbootcamp: "viewHskBootcamp",
    toeic: "viewToeicExam",
    toeicbootcamp: "viewToeicBootcamp",
    clips: "viewListeningClips",
    fables: "viewFables",
    roleplay: "viewRoleplay",
    shadowing: "viewShadowing",
    nativeswipe: "viewNativeSwipe",
    hanzilab: "viewHanziLab",
    myscripts: "viewMyScripts",
    writingLab: "viewWritingLab",
    readingLab: "viewReadingLab",
    dictation: "viewDictation",
    connectedSpeech: "viewConnectedSpeech",
    recallSprint: "viewRecallSprint",
    speakingTimer: "viewSpeakingTimer"
  };

  window.__baklaeSwitchView = switchView;
  window.__baklaeAddBonusXp = function (xpAmt, label, opts) {
    var credited = addEarnedXp(xpAmt);
    if (!(opts && opts.skipLessonCount) && String(label || "").indexOf("แผนเรียน 10 นาที") === -1) {
      state.dailyMetrics.lessonsToday = Number(state.dailyMetrics.lessonsToday || 0) + 1;
    }
    saveState(true);
    updateHud();
    if (credited > 0) {
      showToast("ได้รับโบนัส XP", (label || "ทำภารกิจสำเร็จ") + " (+" + credited + " XP)", "trophy");
    }
  };

  var lastHubView = "learn";
  function switchView(viewName, options) {
    var prevView = currentView;
    if (viewName === "learn" || viewName === "practice") {
      lastHubView = viewName;
    }
    if (prevView !== viewName) {
      // V123: Always silence TTS & active microphone recognition on view changes so audio never bleeds across tabs
      if (AUDIO && typeof AUDIO.stopSpeaking === "function") AUDIO.stopSpeaking();
      if (AUDIO && typeof AUDIO.stopListening === "function") AUDIO.stopListening();
      // v148: Clear lingering Baklae reaction sprites/fireworks so they never follow across views!
      if (window.BAKLAE_FX && typeof window.BAKLAE_FX.clear === "function") window.BAKLAE_FX.clear();
      // v210: Dismiss lingering toasts cleanly when navigating to another tab/view
      if (typeof dismissActiveToast === "function") dismissActiveToast();
    }
    if (prevView === "pronunciation" && viewName !== "pronunciation" && PRON && typeof PRON.stop === "function") {
      PRON.stop();
    }
    if (prevView === "lesson" && viewName !== "lesson") {
      saveLessonCheckpoint();
    }
    if ((prevView === "storyscene" || prevView === "storyquiz") && viewName !== "storyscene" && viewName !== "storyquiz" && viewName !== "storycomplete") {
      saveStoryCheckpoint(prevView === "storyquiz" ? "quiz" : "scene");
    }
    if (currentView === "speed" && viewName !== "speed") {
      stopSpeedTimer();
    }
    if (currentView === "minigame" && viewName !== "minigame" && MINIGAMES) {
      MINIGAMES.stop();
    }
    if (currentView === "vocab" && viewName !== "vocab" && typeof stopVocabAudioLoop === "function") {
      stopVocabAudioLoop();
    }
    if (currentView === "hsk" && viewName !== "hsk" && HSK_EXAM && typeof HSK_EXAM.stop === "function") {
      HSK_EXAM.stop();
    }
    if (currentView === "hskbootcamp" && viewName !== "hskbootcamp" && window.LINGO_HSK_BOOTCAMP && typeof window.LINGO_HSK_BOOTCAMP.stop === "function") {
      window.LINGO_HSK_BOOTCAMP.stop();
    }
    if (currentView === "toeic" && viewName !== "toeic" && window.LINGO_TOEIC_EXAM && typeof window.LINGO_TOEIC_EXAM.stop === "function") {
      window.LINGO_TOEIC_EXAM.stop();
    }
    if (currentView === "toeicbootcamp" && viewName !== "toeicbootcamp" && window.LINGO_TOEIC_BOOTCAMP && typeof window.LINGO_TOEIC_BOOTCAMP.stop === "function") {
      window.LINGO_TOEIC_BOOTCAMP.stop();
    }
    if (currentView === "clips" && viewName !== "clips" && window.LINGO_LISTENING_CLIPS && typeof window.LINGO_LISTENING_CLIPS.stop === "function") {
      window.LINGO_LISTENING_CLIPS.stop();
    }
    if (currentView === "fables" && viewName !== "fables" && window.LINGO_FABLES && typeof window.LINGO_FABLES.stopNarration === "function") {
      window.LINGO_FABLES.stopNarration();
    }
    if (currentView === "roleplay" && viewName !== "roleplay" && window.LINGO_ROLEPLAY && typeof window.LINGO_ROLEPLAY.stop === "function") {
      window.LINGO_ROLEPLAY.stop();
    }
    if (currentView === "shadowing" && viewName !== "shadowing" && window.LINGO_SHADOWING && typeof window.LINGO_SHADOWING.stop === "function") {
      window.LINGO_SHADOWING.stop();
    }
    if (currentView === "nativeswipe" && viewName !== "nativeswipe" && window.LINGO_NATIVE_SWIPE && typeof window.LINGO_NATIVE_SWIPE.stop === "function") {
      window.LINGO_NATIVE_SWIPE.stop();
    }
    if (currentView === "dictation" && viewName !== "dictation" && window.BAKLAE_DICTATION && typeof window.BAKLAE_DICTATION.stop === "function") {
      window.BAKLAE_DICTATION.stop();
    }
    if (currentView === "connectedSpeech" && viewName !== "connectedSpeech" && window.BAKLAE_CONNECTED && typeof window.BAKLAE_CONNECTED.stop === "function") {
      window.BAKLAE_CONNECTED.stop();
    }
    if (currentView === "recallSprint" && viewName !== "recallSprint" && window.BAKLAE_RECALL_SPRINT_LAB && typeof window.BAKLAE_RECALL_SPRINT_LAB.stop === "function") {
      window.BAKLAE_RECALL_SPRINT_LAB.stop();
    }
    if (currentView === "speakingTimer" && viewName !== "speakingTimer" && window.BAKLAE_SPEAKING_TIMER && typeof window.BAKLAE_SPEAKING_TIMER.stop === "function") {
      window.BAKLAE_SPEAKING_TIMER.stop();
    }
    if (currentView === "hanzilab" && viewName !== "hanzilab" && window.LINGO_HANZI_LAB && typeof window.LINGO_HANZI_LAB.stop === "function") {
      window.LINGO_HANZI_LAB.stop();
    }
    if (currentView === "myscripts" && viewName !== "myscripts" && window.LINGO_MY_SCRIPTS && typeof window.LINGO_MY_SCRIPTS.stop === "function") {
      window.LINGO_MY_SCRIPTS.stop();
    }
    if (currentView === "writingLab" && viewName !== "writingLab" && window.BAKLAE_WRITING_LAB && typeof window.BAKLAE_WRITING_LAB.stop === "function") {
      window.BAKLAE_WRITING_LAB.stop();
    }
    if (currentView === "readingLab" && viewName !== "readingLab" && window.BAKLAE_READING_LAB && typeof window.BAKLAE_READING_LAB.stop === "function") {
      window.BAKLAE_READING_LAB.stop();
    }
    if ((viewName === "learn" || viewName === "stats") && window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.render === "function") {
      setTimeout(function () { window.BAKLAE_DAILY_PLAN.render(); }, 40);
    }
    currentView = viewName;
    if (!(options && options.fromPopState) && prevView !== viewName && window.history && typeof window.history.pushState === "function") {
      try {
        window.history.pushState({ view: viewName }, "");
      } catch (e) { }
    }
    Object.keys(VIEW_IDS).forEach(function (v) {
      var el = $(VIEW_IDS[v]);
      if (el) el.classList.toggle("is-active", v === viewName);
    });

    document.querySelectorAll(".nav-tab").forEach(function (tab) {
      var targetView = tab.getAttribute("data-view");
      var isPracticeSubView = viewName === "practice" || viewName === "story" || viewName === "storyscene" ||
        viewName === "storyquiz" || viewName === "storycomplete" || viewName === "survival" ||
        viewName === "pronunciation" || viewName === "hsk" || viewName === "hskbootcamp" ||
        viewName === "toeic" || viewName === "toeicbootcamp" || viewName === "clips" ||
        viewName === "fables" || viewName === "roleplay" || viewName === "shadowing" ||
        viewName === "nativeswipe" || viewName === "hanzilab" || viewName === "myscripts" ||
        viewName === "writingLab" || viewName === "readingLab" || viewName === "dictation" ||
        viewName === "connectedSpeech" || viewName === "recallSprint" || viewName === "speakingTimer";
      var isActive = targetView === viewName ||
        (targetView === "learn" && viewName === "unit") ||
        (targetView === "practice" && isPracticeSubView) ||
        (targetView === "stats" && viewName === "shop");
      tab.classList.toggle("is-active", isActive);
    });

    var isImmersive =
      viewName === "lesson" ||
      viewName === "study" ||
      viewName === "speed" ||
      viewName === "minigame" ||
      viewName === "storyscene" ||
      viewName === "storyquiz" ||
      viewName === "storycomplete";
    var showFab =
      viewName === "unit" ||
      viewName === "vocab" ||
      viewName === "grammar" ||
      viewName === "shop" ||
      viewName === "story" ||
      viewName === "stats" ||
      viewName === "survival" ||
      viewName === "pronunciation";
    if ($("btnOpenChatFab")) $("btnOpenChatFab").hidden = !showFab;
    document.body.classList.toggle("is-immersive", isImmersive);
    document.body.classList.toggle("is-learn-view", viewName === "learn");
    if (prevView === "learn" && viewName !== "learn" && typeof dismissActiveToast === "function") {
      dismissActiveToast();
    }
    if (viewName === "learn") renderGuidedNextCard();
    if (prevView !== viewName && typeof window.baklaeTrack === "function") {
      window.baklaeTrack("view_open", { view_name: viewName, target_lang: state.targetLang || "en" });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getLevelChapters(cat, levelId) {
    var lvl = getLevelMeta(levelId || "beginner");
    var words = getCategoryLevelWords(cat, lvl.id);
    var titles = (cat.chapterTitles && cat.chapterTitles[lvl.id]) || [];
    var numChapters = Math.max(1, Math.ceil(words.length / 8));
    var chapters = [];

    for (var c = 1; c <= numChapters; c++) {
      var sliceWords = words.slice((c - 1) * 8, c * 8);
      var prefix = cat.id + "-" + lvl.id + "-C" + c;
      var rawTitle = titles[c - 1] || ("บทที่ " + c);
      var shortTitle = rawTitle.replace(/^บทที่ \d+:\s*/, "");

      chapters.push({
        chapterNum: c,
        title: "บทที่ " + c + ": " + shortTitle,
        shortTitle: shortTitle,
        words: sliceWords,
        lessons: [
          {
            id: prefix + "-L1",
            levelId: lvl.id,
            levelName: lvl.name,
            chapterNum: c,
            num: "1",
            label: "ด่าน 1: คำชุดแรก (4 คำ)",
            words: sliceWords.slice(0, 4),
            shift: ""
          },
          {
            id: prefix + "-L2",
            levelId: lvl.id,
            levelName: lvl.name,
            chapterNum: c,
            num: "2",
            label: "ด่าน 2: คำชุดหลัง (4 คำ)",
            words: sliceWords.slice(4, 8),
            shift: ""
          },
          {
            id: prefix + "-L3",
            levelId: lvl.id,
            levelName: lvl.name,
            chapterNum: c,
            num: "ทวน",
            label: "ด่านทบทวนรวม 8 คำ",
            words: sliceWords.slice(),
            shift: ""
          }
        ]
      });
    }
    return chapters;
  }

  function getUnitLessonsMeta(cat, levelId) {
    var all = [];
    getLevelChapters(cat, levelId).forEach(function (ch) {
      all = all.concat(ch.lessons);
    });
    return all;
  }

  function getNextLessonTarget(currentLessonId) {
    if (currentLessonId && currentLessonId.indexOf("grammar-S") === 0) {
      for (var g = 0; g < GRAMMAR_STAGES.length; g++) {
        if (GRAMMAR_STAGES[g].id === currentLessonId && g + 1 < GRAMMAR_STAGES.length) {
          return buildGrammarStageTarget(GRAMMAR_STAGES[g + 1]);
        }
      }
      return null;
    }
    var sequence = [];
    (DATA.categories || []).forEach(function (cat) {
      getLevels().forEach(function (lvl) {
        getUnitLessonsMeta(cat, lvl.id).forEach(function (meta) {
          sequence.push({ unit: cat, meta: meta });
        });
      });
    });
    for (var i = 0; i < sequence.length; i++) {
      if (sequence[i].meta.id === currentLessonId && i + 1 < sequence.length) {
        return sequence[i + 1];
      }
    }
    return null;
  }

  // Render Compact Category Cards on Home
  function renderDailyPlanCard() {
    var card = $("dailyPlanCard");
    if (!card) return;
    var doneRuns = (state.dailyMetrics && state.dailyMetrics.dailyPlanRunsToday) || 0;
    var dueCount = getDueSrsWords().length;
    var mistakeCount = getCourseMistakeIds().length;
    var revCount = Math.min(3, dueCount + mistakeCount);

    var statusEl = $("dailyPlanStatus");
    var btnEl = $("btnStartDailyPlan");
    var subEl = $("dailyPlanSub");

    if (subEl) {
      subEl.textContent = revCount > 0
        ? "ทวน " + revCount + " คำ + ศัพท์ใหม่ 4 คำ"
        : "วอร์ม 2 คำ + ศัพท์ใหม่ 4 คำ";
    }
    if (doneRuns > 0) {
      card.classList.add("is-done");
      if (statusEl) statusEl.textContent = "ครบแล้ว";
      if (btnEl) btnEl.textContent = "ฝึกต่อ";
    } else {
      card.classList.remove("is-done");
      if (statusEl) statusEl.textContent = "+15 XP";
      if (btnEl) btnEl.textContent = "เริ่มเลย";
    }
  }

  function startDailyPlan() {
    var cats = DATA.categories || [];
    var allWords = getAllWords();
    if (!allWords.length) return;

    // 1. Pick up to 3 due SRS / mistake words for memory warm-up
    var due = getDueSrsWords();
    var mistakes = allWords.filter(function (w) {
      return (state.mistakeIds || []).indexOf(w.id) !== -1;
    });
    var reviewSeen = {};
    var reviewWords = [];
    due.concat(mistakes).forEach(function (w) {
      if (w && !reviewSeen[w.id] && reviewWords.length < 3) {
        reviewSeen[w.id] = true;
        reviewWords.push(w);
      }
    });
    if (reviewWords.length === 0) {
      // Fall back to 2 mastered words if user has any
      var mastered = allWords.filter(function (w) {
        return state.masteredIds.indexOf(w.id) !== -1;
      });
      reviewWords = shuffle(mastered).slice(0, 2);
    }

    // 2. Pick 4 unmastered new words from active/earliest incomplete category & level
    var targetCat = cats[currentUnitIndex] || cats[0];
    var targetLevelId = currentLevelId || "beginner";
    var catLevelWords = getCategoryLevelWords(targetCat, targetLevelId);
    var unmastered = catLevelWords.filter(function (w) {
      return state.masteredIds.indexOf(w.id) === -1 && !reviewSeen[w.id];
    });
    if (unmastered.length < 4) {
      var anyUnmastered = allWords.filter(function (w) {
        return state.masteredIds.indexOf(w.id) === -1 && !reviewSeen[w.id];
      });
      unmastered = unmastered.concat(anyUnmastered);
    }
    var newWords = unmastered.slice(0, 4);
    if (newWords.length < 4) {
      newWords = shuffle(catLevelWords.length >= 4 ? catLevelWords : allWords).slice(0, 4);
    }

    var pool = getLevelDistractorPool(targetCat, targetLevelId);
    var exercises = [];

    // Stage A: Warm-up review (words user already met)
    reviewWords.forEach(function (w, idx) {
      var opts = shuffle([w].concat(pickUniqueDistractors(pool, w, 3, targetCat.id)));
      exercises.push({
        type: idx % 2 === 0 ? "mc-en-to-th" : "listen",
        word: w,
        options: opts
      });
    });

    // Stage B: Teach 2 new words -> test 2 -> teach 2 new words -> test 2 (zero surprise!)
    if (newWords[0]) exercises.push({ type: "intro", word: newWords[0] });
    if (newWords[1]) exercises.push({ type: "intro", word: newWords[1] });
    if (newWords[0]) {
      exercises.push({
        type: "mc-en-to-th",
        word: newWords[0],
        options: shuffle([newWords[0]].concat(pickUniqueDistractors(pool, newWords[0], 3, targetCat.id)))
      });
    }
    if (newWords[1]) {
      exercises.push({
        type: "listen",
        word: newWords[1],
        options: shuffle([newWords[1]].concat(pickUniqueDistractors(pool, newWords[1], 3, targetCat.id)))
      });
    }
    if (newWords[2]) exercises.push({ type: "intro", word: newWords[2] });
    if (newWords[3]) exercises.push({ type: "intro", word: newWords[3] });
    if (newWords[2]) {
      exercises.push({
        type: "mc-th-to-en",
        word: newWords[2],
        options: shuffle([newWords[2]].concat(pickUniqueDistractors(pool, newWords[2], 3, targetCat.id)))
      });
    }
    if (newWords[3]) {
      exercises.push({ type: "speak", word: newWords[3] });
    }

    // Stage C: Picture-Word Match ONLY if all 4 taught words have genuine exact illustrations; else clean word-meaning match
    if (newWords.length >= 4) {
      var dailyPairs = shuffle(newWords.slice(0, 4));
      var useDailyPic = Boolean(PICCARDS && typeof PICCARDS.canUsePicMatch === "function" && PICCARDS.canUsePicMatch(dailyPairs));
      exercises.push({
        type: useDailyPic ? "pic-match" : "match",
        pairs: dailyPairs,
        catId: targetCat.id
      });
    }
    var planSent = pickLessonSentence(targetCat, newWords, { levelId: targetLevelId });
    if (planSent) {
      exercises.push({ type: "sentence", sentence: planSent });
    }

    startLesson(targetCat, {
      id: "daily-plan-" + todayKey(),
      num: "5 นาที",
      label: "แผนฝึกประจำวัน 5 นาที",
      levelId: targetLevelId,
      isDailyPlan: true,
      customExercises: exercises
    });
  }

  var LEARNING_TRACKS = [
    {
      id: "track-1",
      title: "เส้นทาง 1: พื้นฐาน & ชีวิตประจำวัน (เริ่มตรงนี้)",
      catIds: ["cat-daily", "cat-numbers", "cat-food", "cat-restaurant", "cat-family", "cat-shopping", "cat-travel"]
    },
    {
      id: "track-2",
      title: "เส้นทาง 2: ชีวิตในเมือง การเรียน & สุขภาพ",
      catIds: ["cat-home", "cat-study", "cat-health", "cat-transport", "cat-city", "cat-emergency"]
    },
    {
      id: "track-3",
      title: "เส้นทาง 3: การทำงาน ออฟฟิศ & การสื่อสาร",
      catIds: ["cat-work", "cat-grammar", "cat-chat", "cat-verbs", "cat-adjectives", "cat-phrasal", "cat-appearance"]
    },
    {
      id: "track-4",
      title: "เส้นทาง 4: สังคม ไลฟ์สไตล์ & สิ่งแวดล้อม",
      catIds: ["cat-social", "cat-hobbies", "cat-fashion", "cat-sports", "cat-weather", "cat-nature", "cat-media"]
    },
    {
      id: "track-5",
      title: "เส้นทาง 5: ธุรกิจ การเงิน ไอที & ข่าวสารขั้นสูง",
      catIds: ["cat-business", "cat-invest", "cat-tech", "cat-science", "cat-politics"]
    }
  ];

  var CAT_ICON_PATHS = {
    daily: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    travel: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    transport: '<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M7 17v2"/><path d="M17 17v2"/><path d="M3 11h18"/><circle cx="7.5" cy="14" r="1"/><circle cx="16.5" cy="14" r="1"/>',
    food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    shopping: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    work: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    finance: '<line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    study: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    science: '<path d="M10 2v7.31"/><path d="M14 9.3V2"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/>',
    tech: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    health: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 7v6"/><path d="M9 10h6"/>',
    emergency: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    family: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    weather: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    nature: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    sports: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    media: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    city: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
    fashion: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    verbs: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    grammar: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    numbers: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
    politics: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-8h6v8"/>'
  };

  var CAT_ID_TO_ICON = {
    "cat-daily": "daily", "zh-daily": "daily",
    "cat-travel": "travel", "zh-travel": "travel",
    "cat-transport": "transport",
    "cat-food": "food", "cat-restaurant": "food", "zh-food": "food",
    "cat-shopping": "shopping", "zh-shopping": "shopping",
    "cat-work": "work", "zh-work": "work", "cat-business": "work",
    "cat-invest": "finance",
    "cat-study": "study",
    "cat-science": "science",
    "cat-tech": "tech",
    "cat-health": "health", "zh-health": "health",
    "cat-emergency": "emergency",
    "cat-family": "family", "zh-family": "family", "cat-social": "family", "cat-appearance": "family",
    "cat-chat": "chat",
    "cat-weather": "weather", "zh-weather": "weather",
    "cat-nature": "nature",
    "cat-sports": "sports",
    "cat-hobbies": "media", "cat-media": "media",
    "cat-home": "home",
    "cat-city": "city",
    "cat-fashion": "fashion",
    "cat-verbs": "verbs", "zh-verbs": "verbs", "cat-phrasal": "verbs",
    "cat-adjectives": "grammar", "cat-grammar": "grammar",
    "cat-numbers": "numbers", "zh-numbers": "numbers",
    "cat-politics": "politics"
  };

  function getCategoryIconSvg(catId) {
    var key = CAT_ID_TO_ICON[catId] || "daily";
    var body = CAT_ICON_PATHS[key] || CAT_ICON_PATHS.daily;
    return '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  function renderLearningPath() {
    renderDailyPlanCard();
    var container = $("unitsContainer");
    container.innerHTML = "";
    var levels = getLevels();
    var searchQ = ($("unitSearchInput") ? $("unitSearchInput").value : "").trim().toLowerCase();
    var renderedCount = 0;
    var trackBuckets = LEARNING_TRACKS.map(function (tr) {
      return { track: tr, cards: [], doneCount: 0, totalCount: 0 };
    });

    (DATA.categories || []).forEach(function (cat, catIdx) {
      var doneCount = 0;
      var totalStages = 0;
      var totalWords = 0;
      var totalCh = 0;
      var firstIncompleteLevel = levels[0] ? levels[0].id : "beginner";
      var foundIncomplete = false;

      var levelStats = levels.map(function (lvl) {
        var chapters = getLevelChapters(cat, lvl.id);
        var lvlWords = getCategoryLevelWords(cat, lvl.id);
        var lvlDoneStages = 0;
        var lvlTotalStages = 0;
        var lvlDoneChapters = 0;

        chapters.forEach(function (ch) {
          var chDone = 0;
          ch.lessons.forEach(function (m) {
            lvlTotalStages += 1;
            if (state.completedLessons.indexOf(m.id) !== -1) {
              lvlDoneStages += 1;
              chDone += 1;
            }
          });
          if (ch.lessons.length > 0 && chDone === ch.lessons.length) {
            lvlDoneChapters += 1;
          }
        });

        doneCount += lvlDoneStages;
        totalStages += lvlTotalStages;
        totalWords += lvlWords.length;
        totalCh += chapters.length;
        if (!foundIncomplete && lvlDoneStages < lvlTotalStages) {
          firstIncompleteLevel = lvl.id;
          foundIncomplete = true;
        }
        return {
          lvl: lvl,
          doneStages: lvlDoneStages,
          doneChapters: lvlDoneChapters,
          totalChapters: chapters.length,
          totalStages: lvlTotalStages
        };
      });

      var pct = totalStages ? Math.round((doneCount / totalStages) * 100) : 0;
      var catDone = totalStages > 0 && doneCount === totalStages;

      if (doneCount === 0 && state.placementLevel) {
        var placedMeta = getLevelMeta(state.placementLevel);
        if (placedMeta && placedMeta.id) {
          firstIncompleteLevel = placedMeta.id;
        }
      }

      if (currentUnitFilter === "done" && !catDone) return;
      if (currentUnitFilter === "in_progress" && (doneCount === 0 || catDone)) return;
      if (currentUnitFilter === "not_started" && doneCount > 0) return;

      if (searchQ) {
        var hay = (cat.title + " " + cat.subtitle + " " + cat.order).toLowerCase();
        if (hay.indexOf(searchQ) === -1) return;
      }

      var pillText = "";
      var pillClass = "";
      if (catDone) {
        pillText = "ครบแล้ว";
        pillClass = "is-done";
      } else if (doneCount > 0) {
        pillText = doneCount + "/" + totalStages;
        pillClass = "is-active";
      } else {
        pillText = totalWords + " คำ";
      }

      var card = document.createElement("article");
      card.className = "unit-summary-card is-clean-card" + (doneCount > 0 && !catDone ? " is-current-focus" : "");
      card.style.setProperty("--unit-color", cat.color);
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.addEventListener("click", function () {
        openUnitDetail(catIdx, firstIncompleteLevel);
      });
      card.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          openUnitDetail(catIdx, firstIncompleteLevel);
        }
      });

      var headRow = document.createElement("div");
      headRow.className = "unit-clean-head";

      var catIcon = document.createElement("span");
      catIcon.className = "unit-cat-icon";
      catIcon.style.color = cat.color;
      catIcon.innerHTML = getCategoryIconSvg(cat.id);

      var titleWrap = document.createElement("div");
      titleWrap.className = "unit-clean-title-wrap";

      var title = document.createElement("h3");
      title.className = "unit-clean-title";
      title.textContent = cat.title.replace(/^หมวดที่ \d+:\s*/, "");

      var meta = document.createElement("span");
      meta.className = "unit-clean-meta";
      meta.textContent = totalCh + " บท • " + totalStages + " ด่าน" + (doneCount > 0 ? " • " + pct + "%" : "");

      titleWrap.appendChild(title);
      titleWrap.appendChild(meta);

      var pill = document.createElement("span");
      pill.className = "unit-clean-pill" + (pillClass ? " " + pillClass : "");
      pill.textContent = pillText;

      headRow.appendChild(catIcon);
      headRow.appendChild(titleWrap);
      headRow.appendChild(pill);

      var progressRow = document.createElement("div");
      progressRow.className = "unit-clean-progress-row";

      var bar = document.createElement("div");
      bar.className = "unit-clean-bar";
      bar.innerHTML = '<div class="unit-clean-bar-fill" style="width:' + pct + '%; background:' + cat.color + '"></div>';

      var targetStudyCh = findDefaultChapterNum(cat, firstIncompleteLevel);
      var studyLink = document.createElement("button");
      studyLink.type = "button";
      studyLink.className = "unit-clean-study-link";
      studyLink.textContent = "ท่องศัพท์";
      studyLink.addEventListener("click", function (ev) {
        ev.stopPropagation();
        openStudyMode(catIdx, firstIncompleteLevel, targetStudyCh);
      });

      progressRow.appendChild(bar);
      progressRow.appendChild(studyLink);

      card.appendChild(headRow);
      card.appendChild(progressRow);

      var bucket = trackBuckets.find(function (b) {
        return b.track.catIds.indexOf(cat.id) !== -1;
      }) || trackBuckets[trackBuckets.length - 1];
      bucket.cards.push({ el: card, orderIdx: bucket.track.catIds.indexOf(cat.id) });
      bucket.doneCount += doneCount;
      bucket.totalCount += totalStages;
      renderedCount += 1;
    });

    trackBuckets.forEach(function (b, idx) {
      if (!b.cards.length) return;
      b.cards.sort(function (a, c) {
        var ai = a.orderIdx === -1 ? 999 : a.orderIdx;
        var ci = c.orderIdx === -1 ? 999 : c.orderIdx;
        return ai - ci;
      });
      var details = document.createElement("details");
      details.className = "track-group";
      if (idx === 0 || b.doneCount > 0 || searchQ || currentUnitFilter !== "all") {
        details.open = true;
      }
      var summary = document.createElement("summary");
      summary.className = "track-group-summary";
      summary.innerHTML =
        "<span>" + escapeHtml(b.track.title) + "</span>" +
        '<span class="track-group-meta">' + b.cards.length + " หมวด • " + b.doneCount + "/" + b.totalCount + " ด่าน</span>";
      var grid = document.createElement("div");
      grid.className = "track-group-grid";
      b.cards.forEach(function (item) { grid.appendChild(item.el); });
      details.appendChild(summary);
      details.appendChild(grid);
      container.appendChild(details);
    });

    if (renderedCount === 0) {
      var emptyMsg = document.createElement("p");
      emptyMsg.className = "muted units-empty-msg";
      emptyMsg.textContent = "ไม่พบหมวดหมู่ที่ตรงกับเงื่อนไข ลองล้างคำค้นหาหรือเลือก \"ทั้งหมด\" ดูนะครับ";
      container.appendChild(emptyMsg);
    }

    if (currentView === "unit") {
      renderUnitDetail(currentUnitIndex, currentLevelId);
    }
  }

  function findDefaultChapterNum(cat, levelId) {
    var chapters = getLevelChapters(cat, levelId);
    for (var i = 0; i < chapters.length; i++) {
      var ch = chapters[i];
      var chDone = ch.lessons.every(function (m) {
        return state.completedLessons.indexOf(m.id) !== -1;
      });
      if (!chDone) return ch.chapterNum;
    }
    return 1;
  }

  function openUnitDetail(unitIdx, levelId) {
    currentUnitIndex = unitIdx;
    if (levelId) {
      currentLevelId = levelId;
    } else if (!getLevelMeta(currentLevelId)) {
      currentLevelId = "beginner";
    }
    var cat = (DATA.categories || [])[unitIdx];
    if (cat) {
      currentChapterNum = findDefaultChapterNum(cat, currentLevelId);
    }
    renderUnitDetail(currentUnitIndex, currentLevelId);
    switchView("unit");
  }

  function setUnitSubTab(tabName) {
    var isGames = tabName === "games";
    document.querySelectorAll("#unitSubTabs [data-unit-subtab]").forEach(function (b) {
      var active = b.getAttribute("data-unit-subtab") === tabName;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    if ($("unitGamesArcade")) $("unitGamesArcade").hidden = !isGames;
    if ($("unitLevelTabs")) $("unitLevelTabs").hidden = isGames;
    if ($("unitDetailPath")) $("unitDetailPath").hidden = isGames;
  }

  function renderUnitDetail(unitIdx, levelId) {
    var cat = (DATA.categories || [])[unitIdx];
    if (!cat) return;
    var activeLvl = getLevelMeta(levelId || currentLevelId);
    currentLevelId = activeLvl.id;

    var levels = getLevels();
    var totalDone = 0;
    var totalStages = 0;
    levels.forEach(function (lvl) {
      var metas = getUnitLessonsMeta(cat, lvl.id);
      totalStages += metas.length;
      metas.forEach(function (m) {
        if (state.completedLessons.indexOf(m.id) !== -1) totalDone += 1;
      });
    });

    var chapters = getLevelChapters(cat, activeLvl.id);
    var levelDoneStages = 0;
    var levelTotalStages = 0;
    var levelDoneChapters = 0;
    chapters.forEach(function (ch) {
      var chDone = 0;
      ch.lessons.forEach(function (m) {
        levelTotalStages += 1;
        if (state.completedLessons.indexOf(m.id) !== -1) {
          levelDoneStages += 1;
          chDone += 1;
        }
      });
      if (chDone === ch.lessons.length) levelDoneChapters += 1;
    });

    $("unitDetailBanner").style.backgroundColor = cat.color;
    $("unitDetailTitle").textContent = cat.title;
    $("unitDetailSub").textContent =
      cat.subtitle + " • " + activeLvl.badge + ": " + activeLvl.name + " (" + chapters.length + " บท / " + levelTotalStages + " ด่าน)";
    $("unitDetailProgress").textContent =
      "ผ่าน " + totalDone + "/" + totalStages + " ด่าน · " + levelDoneChapters + "/" + chapters.length + " บท";
    renderUnitGamesArcade(cat, activeLvl);
    setUnitSubTab("lessons");

    var tabsBar = $("unitLevelTabs");
    if (tabsBar) {
      tabsBar.innerHTML = "";
      levels.forEach(function (lvl) {
        var lvlChapters = getLevelChapters(cat, lvl.id);
        var lvlDoneCh = 0;
        lvlChapters.forEach(function (ch) {
          var allDone = ch.lessons.every(function (m) {
            return state.completedLessons.indexOf(m.id) !== -1;
          });
          if (allDone) lvlDoneCh += 1;
        });

        var tabBtn = document.createElement("button");
        tabBtn.type = "button";
        tabBtn.className = "level-tab-btn" + (lvl.id === activeLvl.id ? " is-active" : "");
        tabBtn.setAttribute("role", "tab");
        tabBtn.setAttribute("aria-selected", String(lvl.id === activeLvl.id));
        if (lvl.id === activeLvl.id) {
          tabBtn.style.borderColor = cat.color;
          tabBtn.style.color = cat.colorDark;
        }
        tabBtn.innerHTML =
          '<span class="level-tab-badge">' + lvl.badge + "</span>" +
          '<span class="level-tab-name">' + lvl.name + "</span>" +
          '<span class="level-tab-count">' + lvlDoneCh + "/" + lvlChapters.length + " บท</span>";
        tabBtn.addEventListener("click", function () {
          currentLevelId = lvl.id;
          currentChapterNum = findDefaultChapterNum(cat, lvl.id);
          renderUnitDetail(unitIdx, lvl.id);
        });
        tabsBar.appendChild(tabBtn);
      });
    }

    var path = $("unitDetailPath");
    path.innerHTML = "";

    chapters.forEach(function (ch) {
      var chDoneCount = 0;
      var chUnlockedCount = 0;
      ch.lessons.forEach(function (m) {
        if (state.completedLessons.indexOf(m.id) !== -1) chDoneCount += 1;
        if (isLessonUnlocked(m.id)) chUnlockedCount += 1;
      });
      var chAllDone = chDoneCount === ch.lessons.length;
      var chUnlocked = chUnlockedCount > 0;
      var isExpanded = currentChapterNum === ch.chapterNum;

      var chCard = document.createElement("div");
      chCard.className =
        "chapter-card" +
        (isExpanded ? " is-expanded" : "") +
        (chUnlocked ? "" : " is-locked") +
        (chAllDone ? " is-done" : "");
      chCard.style.setProperty("--unit-color", cat.color);

      var head = document.createElement("div");
      head.className = "chapter-card-head";
      head.setAttribute("role", "button");
      head.setAttribute("tabindex", "0");
      head.setAttribute("aria-expanded", String(isExpanded));

      var chInfo = document.createElement("div");
      chInfo.className = "chapter-card-info";

      var chBadge = document.createElement("span");
      chBadge.className = "chapter-num-pill";
      chBadge.style.backgroundColor = chUnlocked ? cat.color : "#AEB6AA";
      chBadge.textContent = "บทที่ " + ch.chapterNum;

      var chTitleWrap = document.createElement("div");
      chTitleWrap.className = "chapter-title-wrap";
      chTitleWrap.innerHTML =
        '<strong class="chapter-card-title">' +
        ch.shortTitle +
        '</strong><span class="chapter-card-meta">' +
        chDoneCount +
        "/" +
        ch.lessons.length +
        " ด่าน • " +
        ch.words.length +
        " คำ (" +
        (chAllDone ? "ผ่านครบแล้ว" : chUnlocked ? "พร้อมฝึก" : "ผ่านบทก่อนหน้าเพื่อปลดล็อก") +
        ")</span>";

      chInfo.appendChild(chBadge);
      chInfo.appendChild(chTitleWrap);

      var chRight = document.createElement("div");
      chRight.className = "chapter-card-right";

      var studyChBtn = document.createElement("button");
      studyChBtn.type = "button";
      studyChBtn.className = "btn btn-outline btn-xs";
      studyChBtn.textContent = "ท่อง " + ch.words.length + " คำ";
      studyChBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        openStudyMode(unitIdx, activeLvl.id, ch.chapterNum);
      });

      var chev = document.createElement("span");
      chev.className = "chapter-chevron";
      chev.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';

      chRight.appendChild(studyChBtn);
      chRight.appendChild(chev);

      head.appendChild(chInfo);
      head.appendChild(chRight);

      head.addEventListener("click", function () {
        currentChapterNum = isExpanded ? 0 : ch.chapterNum;
        renderUnitDetail(unitIdx, activeLvl.id);
      });
      head.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          currentChapterNum = isExpanded ? 0 : ch.chapterNum;
          renderUnitDetail(unitIdx, activeLvl.id);
        }
      });

      chCard.appendChild(head);

      if (isExpanded) {
        var body = document.createElement("div");
        body.className = "chapter-card-body";

        var row = document.createElement("div");
        row.className = "chapter-stages-row";
        var nextUpAssigned = false;

        ch.lessons.forEach(function (meta) {
          var unlocked = isLessonUnlocked(meta.id);
          var done = state.completedLessons.indexOf(meta.id) !== -1;
          var savedCp = getLessonCheckpoint(meta.id);

          var stageItem = document.createElement("div");
          stageItem.className = "chapter-stage-item";

          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "lesson-node-btn";
          if (!unlocked) btn.classList.add("is-locked");
          if (done) btn.classList.add("is-done");
          if (savedCp) btn.classList.add("is-in-progress");
          if (unlocked && !done && !nextUpAssigned) {
            btn.classList.add("is-next-up");
            nextUpAssigned = true;
          }
          btn.style.backgroundColor = cat.color;
          btn.style.borderColor = cat.colorDark;
          btn.disabled = !unlocked;
          btn.textContent = savedCp ? "ต่อ" : (done ? "ผ่าน" : meta.num);
          btn.setAttribute("aria-label", ch.title + " - " + meta.label);
          btn.addEventListener("click", function () {
            startLesson(cat, meta);
          });

          var label = document.createElement("div");
          label.className = "lesson-node-label";
          var statusText = savedCp
            ? ("ค้างไว้ ข้อ " + (savedCp.index + 1) + "/" + savedCp.total + " (กดเพื่อเล่นต่อ)")
            : done
              ? "เรียนจบแล้ว (ฝึกซ้ำได้)"
              : unlocked
                ? "พร้อมฝึกแล้ว"
                : "ผ่านด่านก่อนหน้าเพื่อปลดล็อก";
          label.innerHTML =
            meta.label +
            '<span class="lesson-node-status ' +
            (savedCp ? "is-in-progress" : (done ? "is-done" : "")) +
            '">' +
            statusText +
            "</span>";

          stageItem.appendChild(btn);
          stageItem.appendChild(label);
          row.appendChild(stageItem);
        });

        body.appendChild(row);
        chCard.appendChild(body);
      }

      path.appendChild(chCard);
    });

    // Phase 3B: Category Boss Quiz Card (10 mixed exercises, >=80% unlocks gold category medal +20 XP)
    var bossId = "boss-" + cat.id + "-" + activeLvl.id;
    var bossDone = state.completedLessons.indexOf(bossId) !== -1;
    var bossCard = document.createElement("div");
    bossCard.className = "boss-stage-card" + (bossDone ? " is-cleared" : "");
    bossCard.innerHTML =
      '<div class="boss-stage-info">' +
      '<span class="boss-stage-badge">' + (bossDone ? "พิชิตบอสแล้ว ✓" : "ท้าดวลท้ายหมวด") + "</span>" +
      '<strong class="boss-stage-title">ด่านบอสประจำหมวด: ' + escapeHtml(cat.title) + " (" + escapeHtml(activeLvl.name) + ")</strong>" +
      '<p class="boss-stage-desc">ทดสอบรวม 10 ข้อ (ฟังเสียง + แปล + จับคู่รูป + สะกด + เรียงประโยค) • ผ่าน ≥ 80% รับโบนัส +20 XP</p>' +
      "</div>" +
      '<button type="button" class="btn btn-primary btn-sm" id="btnStartCategoryBoss">' +
      (bossDone ? "ท้าดวลซ้ำ" : "ลุยด่านบอส") +
      "</button>";
    path.appendChild(bossCard);
    var bossBtn = $("btnStartCategoryBoss");
    if (bossBtn) {
      bossBtn.addEventListener("click", function () {
        startCategoryBoss(unitIdx, activeLvl.id);
      });
    }
  }

  function startCategoryBoss(unitIdx, levelId) {
    var cat = (DATA.categories || [])[unitIdx];
    if (!cat) return;
    var activeLvl = getLevelMeta(levelId || currentLevelId);
    var pool = getCategoryLevelWords(cat, activeLvl.id);
    if (pool.length < 8) pool = getCategoryAllWords(cat);
    var distPool = getLevelDistractorPool(cat, activeLvl.id);
    var chosen = shuffle(pool).slice(0, Math.min(8, pool.length));
    var exercises = [];

    if (chosen[0]) exercises.push({ type: "listen", word: chosen[0], options: shuffle([chosen[0]].concat(pickUniqueDistractors(distPool, chosen[0], 3, cat.id))) });
    if (chosen[1]) exercises.push({ type: "mc-en-to-th", word: chosen[1], options: shuffle([chosen[1]].concat(pickUniqueDistractors(distPool, chosen[1], 3, cat.id))) });
    if (chosen[2]) exercises.push({ type: "mc-th-to-en", word: chosen[2], options: shuffle([chosen[2]].concat(pickUniqueDistractors(distPool, chosen[2], 3, cat.id))) });
    if (chosen[3]) exercises.push({ type: "mc-en-to-th", word: chosen[3], options: shuffle([chosen[3]].concat(pickUniqueDistractors(distPool, chosen[3], 3, cat.id))) });
    if (chosen.length >= 4) {
      var bossPairs1 = shuffle(chosen.slice(0, 4));
      var useBossPic1 = Boolean(PICCARDS && typeof PICCARDS.canUsePicMatch === "function" && PICCARDS.canUsePicMatch(bossPairs1));
      exercises.push({ type: useBossPic1 ? "pic-match" : "match", pairs: bossPairs1, catId: cat.id });
    }
    if (chosen[4]) exercises.push({ type: "listen", word: chosen[4], options: shuffle([chosen[4]].concat(pickUniqueDistractors(distPool, chosen[4], 3, cat.id))) });
    if (chosen[5]) exercises.push({ type: "mc-th-to-en", word: chosen[5], options: shuffle([chosen[5]].concat(pickUniqueDistractors(distPool, chosen[5], 3, cat.id))) });

    var spellPick = chosen.find(function (w) {
      if (!w) return false;
      if (/^[A-Za-z]{3,8}$/.test(w.word)) return true;
      var py = w.pinyin ? stripPinyinTones(w.pinyin).replace(/[^A-Za-z]/g, "") : "";
      return py.length >= 2 && py.length <= 8;
    });
    if (spellPick) exercises.push({ type: "spell", word: spellPick });

    if (chosen.length >= 8) {
      var bossPairs2 = shuffle(chosen.slice(4, 8));
      var useBossPic2 = Boolean(PICCARDS && typeof PICCARDS.canUsePicMatch === "function" && PICCARDS.canUsePicMatch(bossPairs2));
      exercises.push({ type: useBossPic2 ? "pic-match" : "match", pairs: bossPairs2, catId: cat.id });
    }
    var bossSent = pickLessonSentence(cat, chosen, { levelId: activeLvl.id });
    if (bossSent) exercises.push({ type: "sentence", sentence: bossSent });

    startLesson(cat, {
      id: "boss-" + cat.id + "-" + activeLvl.id,
      num: "BOSS",
      label: "ด่านบอส: " + cat.title + " (" + activeLvl.name + ")",
      levelId: activeLvl.id,
      isBossStage: true,
      customExercises: exercises
    });
  }

  // Vocabulary Book View
  function initVocabFilter() {
    var sel = $("vocabUnitFilter");
    if (!sel) return;
    sel.innerHTML = '<option value="all">ทุกหมวดหมู่ (' + (DATA.categories || []).length + " หมวด)</option>";
    (DATA.categories || []).forEach(function (cat) {
      var opt = document.createElement("option");
      opt.value = cat.id;
      opt.textContent = cat.title;
      sel.appendChild(opt);
    });
    sel.value = "all";
  }

  var VOCAB_PAGE_SIZE = 48;
  var vocabShownCount = VOCAB_PAGE_SIZE;
  var vocabSearchTimer = null;
  var vocabBookmarkedOnly = false;
  var vocabLoopState = { active: false, timerId: null, list: [], idx: 0 };

  function stopVocabAudioLoop() {
    if (vocabLoopState.timerId) {
      clearTimeout(vocabLoopState.timerId);
      vocabLoopState.timerId = null;
    }
    vocabLoopState.active = false;
    var bar = $("vocabAudioLoopBar");
    if (bar) bar.hidden = true;
    var btn = $("btnVocabAudioLoop");
    if (btn) btn.textContent = "ฟังทวนอัตโนมัติ";
    document.querySelectorAll(".vocab-card.is-loop-playing").forEach(function (el) {
      el.classList.remove("is-loop-playing");
    });
  }

  function stepVocabAudioLoop() {
    if (!vocabLoopState.active || !vocabLoopState.list.length) {
      stopVocabAudioLoop();
      return;
    }
    if (vocabLoopState.idx >= vocabLoopState.list.length) {
      vocabLoopState.idx = 0;
    }
    var item = vocabLoopState.list[vocabLoopState.idx];
    if ($("vocabLoopNowPlaying")) {
      $("vocabLoopNowPlaying").textContent = item.word + " — " + item.meaningTh + " (" + (vocabLoopState.idx + 1) + "/" + vocabLoopState.list.length + ")";
    }
    document.querySelectorAll(".vocab-card.is-loop-playing").forEach(function (el) {
      el.classList.remove("is-loop-playing");
    });
    var activeCard = document.querySelector('.vocab-card[data-word-id="' + item.id + '"]');
    if (activeCard) {
      activeCard.classList.add("is-loop-playing");
    }

    AUDIO.speakEnglish(item.word, false);
    vocabLoopState.timerId = setTimeout(function () {
      if (!vocabLoopState.active) return;
      AUDIO.speakThai(item.meaningTh, 0, true);
      vocabLoopState.timerId = setTimeout(function () {
        if (!vocabLoopState.active) return;
        vocabLoopState.idx += 1;
        stepVocabAudioLoop();
      }, 2200);
    }, 1250);
  }

  function startVocabAudioLoop(words) {
    if (!words || !words.length) {
      showToast("ไม่มีคำศัพท์ให้เล่น", "ลองเลือกหมวดหมู่หรือล้างตัวกรองก่อนนะครับ");
      return;
    }
    stopVocabAudioLoop();
    vocabLoopState.active = true;
    vocabLoopState.list = words.slice(0, 60);
    vocabLoopState.idx = 0;
    if ($("vocabAudioLoopBar")) $("vocabAudioLoopBar").hidden = false;
    if ($("btnVocabAudioLoop")) $("btnVocabAudioLoop").textContent = "หยุดฟังวน";
    stepVocabAudioLoop();
  }

  function renderVocabBook(resetPage) {
    if (resetPage !== false) {
      vocabShownCount = VOCAB_PAGE_SIZE;
    }
    var query = ($("vocabSearchInput").value || "").trim().toLowerCase();
    var unitFilter = $("vocabUnitFilter").value;
    var levelFilter = $("vocabLevelFilter") ? $("vocabLevelFilter").value : "all";
    var bmIds = Array.isArray(state.bookmarkedIds) ? state.bookmarkedIds : [];
    if ($("btnVocabFilterBookmarked")) {
      $("btnVocabFilterBookmarked").classList.toggle("is-saved", vocabBookmarkedOnly);
      $("btnVocabFilterBookmarked").textContent = (vocabBookmarkedOnly ? "แสดงทั้งหมด • ปักหมุด (" : "คำที่ปักหมุด (") + bmIds.length + ")";
    }

    var grid = $("vocabGrid");
    grid.innerHTML = "";

    var oldMore = $("vocabLoadMoreWrap");
    if (oldMore) oldMore.remove();

    var allVocabList = getAllWords();
    var masteredWordSet = {};
    var masteredIdSet = {};
    (state.masteredIds || []).forEach(function (mid) { masteredIdSet[mid] = true; });
    allVocabList.forEach(function (w) {
      if (masteredIdSet[w.id] && w.word) {
        masteredWordSet[w.word.toLowerCase().trim()] = true;
      }
    });

    var filteredWords = allVocabList.filter(function (w) {
      if (vocabBookmarkedOnly && bmIds.indexOf(w.id) === -1) return false;
      if (unitFilter !== "all" && w.unitId !== unitFilter) return false;
      if (levelFilter !== "all" && w.levelId !== levelFilter) return false;
      if (!query) return true;
      var pyNorm = w.pinyin ? stripPinyinTones(w.pinyin).toLowerCase() : "";
      var qNorm = stripPinyinTones(query);
      return (
        w.word.toLowerCase().indexOf(query) !== -1 ||
        w.meaningTh.toLowerCase().indexOf(query) !== -1 ||
        w.phoneticTh.toLowerCase().indexOf(query) !== -1 ||
        (pyNorm && (pyNorm.indexOf(qNorm) !== -1 || pyNorm.replace(/\s+/g, "").indexOf(qNorm.replace(/\s+/g, "")) !== -1))
      );
    });

    var words = filteredWords;
    if (unitFilter === "all" && !vocabBookmarkedOnly) {
      var seenEnMap = {};
      var deduped = [];
      filteredWords.forEach(function (w) {
        var wk = (w.word || "").toLowerCase().trim();
        if (!wk) {
          deduped.push(w);
          return;
        }
        if (seenEnMap[wk] === undefined) {
          seenEnMap[wk] = deduped.length;
          deduped.push(w);
        } else if (bmIds.indexOf(w.id) !== -1 || masteredIdSet[w.id]) {
          // Prefer bookmarked or mastered copy if user already interacted with it
          var prevIdx = seenEnMap[wk];
          if (bmIds.indexOf(deduped[prevIdx].id) === -1) {
            deduped[prevIdx] = w;
          }
        }
      });
      words = deduped;
    }

    if (words.length === 0) {
      grid.innerHTML =
        '<p class="muted">' +
        (vocabBookmarkedOnly ? "ยังไม่มีคำที่ปักหมุดไว้ กดปุ่มปักหมุดคำยากจากหน้าเรียนหรือสมุดศัพท์ได้เลยครับ" : "ไม่พบคำศัพท์ที่ค้นหา ลองพิมพ์คำอื่นดูนะครับ") +
        "</p>";
      return;
    }

    var visibleWords = words.slice(0, vocabShownCount);

    if ($("vocabMasterySummary")) {
      $("vocabMasterySummary").textContent =
        "จำแม่นแล้ว " +
        getUniqueMasteredCount() +
        " จาก " +
        words.length +
        " คำ • ปักหมุด " +
        bmIds.length +
        " คำ • กำลังแสดง " +
        visibleWords.length +
        " / " +
        words.length +
        " คำ";
    }

    var SPEAKER_SVG = '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
    var STAR_SVG_OUTLINE = '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    var STAR_SVG_FILLED = '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

    visibleWords.forEach(function (w) {
      var isMastered = Boolean(masteredIdSet[w.id] || masteredWordSet[(w.word || "").toLowerCase().trim()]);
      var isSaved = bmIds.indexOf(w.id) !== -1;
      var card = document.createElement("div");
      card.className = "vocab-card" + (isMastered ? " is-mastered" : "");
      card.setAttribute("data-word-id", w.id);

      var shortLevel = String(w.levelBadge || w.levelName || "").replace(/^.*\(([^)]+)\).*$/, "$1").trim() || w.levelName;
      var shortUnit = String(w.unitTitle || "").split(":")[0].trim();
      var phoneticStr = state.hidePhonetics ? "ซ่อนคำอ่าน" : w.phoneticTh;

      card.innerHTML =
        '<div class="vocab-card-top">' +
        '<div class="vocab-meta-line">' +
        (isMastered
          ? '<span class="vocab-chip is-mastered">จำได้แล้ว</span>'
          : '<span class="vocab-chip">' + escapeHtml(shortLevel) + '</span>') +
        '<span class="vocab-meta-text" title="' + escapeHtml(shortUnit + " · " + w.pos) + '">' + escapeHtml(shortUnit) + ' · ' + escapeHtml(w.pos) + '</span>' +
        '</div>' +
        '<button type="button" class="vocab-bm-icon' + (isSaved ? " is-saved" : "") + '" aria-label="' + (isSaved ? "นำออกจากคำที่ปักหมุด" : "ปักหมุดคำนี้") + '" title="' + (isSaved ? "นำออกจากคำที่ปักหมุด" : "ปักหมุดคำนี้") + '">' +
        (isSaved ? STAR_SVG_FILLED : STAR_SVG_OUTLINE) +
        '</button>' +
        '</div>' +
        '<div class="vocab-hero-block">' +
        '<div class="vocab-word-en">' + formatPhonicsWordHtml(w.word) + '</div>' +
        '<div class="vocab-reading-row">' +
        (w.pinyin ? '<span class="vocab-pinyin-inline">' + formatPinyinHtml(w.pinyin) + '</span><span class="vocab-reading-dot" aria-hidden="true">·</span>' : '') +
        '<span class="vocab-phonetic' + (state.hidePhonetics ? ' is-hidden-hint' : '') + '">' + escapeHtml(phoneticStr) + '</span>' +
        '</div>' +
        '<div class="vocab-meaning-th">' + escapeHtml(w.meaningTh) + '</div>' +
        '</div>' +
        '<div class="vocab-example">' +
        '<div class="vocab-ex-main">' + escapeHtml(w.exampleEn) + '</div>' +
        (w.examplePinyin ? '<div class="vocab-ex-pinyin">' + escapeHtml(w.examplePinyin) + '</div>' : '') +
        '<div class="vocab-ex-th">' + escapeHtml(w.exampleTh) + '</div>' +
        '</div>';

      var btnBm = card.querySelector(".vocab-bm-icon");
      if (btnBm) {
        btnBm.addEventListener("click", function () {
          var nowSaved = toggleWordBookmark(w.id);
          btnBm.classList.toggle("is-saved", nowSaved);
          btnBm.innerHTML = nowSaved ? STAR_SVG_FILLED : STAR_SVG_OUTLINE;
          btnBm.title = nowSaved ? "นำออกจากคำที่ปักหมุด" : "ปักหมุดคำนี้";
          btnBm.setAttribute("aria-label", btnBm.title);
          if (vocabBookmarkedOnly) renderVocabBook(false);
          else if ($("btnVocabFilterBookmarked")) {
            $("btnVocabFilterBookmarked").textContent = "คำที่ปักหมุด (" + (state.bookmarkedIds || []).length + ")";
          }
        });
      }

      var actions = document.createElement("div");
      actions.className = "vocab-audio-actions";

      var btnNormal = document.createElement("button");
      btnNormal.type = "button";
      btnNormal.className = "vocab-play-btn";
      btnNormal.innerHTML = SPEAKER_SVG + "<span>ฟังเสียง</span>";
      btnNormal.addEventListener("click", function () {
        AUDIO.speakEnglish(w.word, false);
      });

      var btnSlow = document.createElement("button");
      btnSlow.type = "button";
      btnSlow.className = "vocab-slow-btn";
      btnSlow.textContent = "ช้าๆ";
      btnSlow.addEventListener("click", function () {
        AUDIO.speakEnglish(w.word, true);
      });

      actions.appendChild(btnNormal);
      actions.appendChild(btnSlow);
      card.appendChild(actions);
      grid.appendChild(card);
    });

    if (words.length > visibleWords.length) {
      var remain = words.length - visibleWords.length;
      var moreWrap = document.createElement("div");
      moreWrap.id = "vocabLoadMoreWrap";
      moreWrap.className = "vocab-load-more-wrap";

      var moreBtn = document.createElement("button");
      moreBtn.type = "button";
      moreBtn.className = "btn btn-secondary";
      moreBtn.textContent = "แสดงเพิ่มอีก " + Math.min(VOCAB_PAGE_SIZE, remain) + " คำ (เหลือ " + remain + " คำ)";
      moreBtn.addEventListener("click", function () {
        vocabShownCount += VOCAB_PAGE_SIZE;
        renderVocabBook(false);
      });
      moreWrap.appendChild(moreBtn);
      grid.parentNode.insertBefore(moreWrap, grid.nextSibling);
    }
  }

  // Wardrobe Shop
  var SLOT_LABELS = {
    shirt: "เสื้อ / ชุด",
    head: "หมวก / ศีรษะ",
    accessory: "ของแต่งเพิ่ม",
    bg: "ฉากหลัง",
    consumable: "ไอเทมช่วยชีวิต"
  };

  function renderPersonalizeControls() {
    var genderRow = $("genderToggleRow");
    var skinRow = $("skinToneRow");
    var hairColorRow = $("hairColorRow");
    var hairStyleRow = $("hairStyleRow");
    if (!skinRow || !hairColorRow || !hairStyleRow) return;

    if (genderRow) {
      genderRow.innerHTML = "";
      [
        { id: "male", label: "ชาย (หนุ่ม)" },
        { id: "female", label: "หญิง (สาว)" }
      ].forEach(function (g) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hair-pill-btn" + ((state.equippedOutfit.gender || "male") === g.id ? " is-active" : "");
        btn.textContent = g.label;
        btn.addEventListener("click", function () {
          state.equippedOutfit.gender = g.id;
          if (g.id === "female" && state.equippedOutfit.hairStyle === "comma") {
            state.equippedOutfit.hairStyle = "longwave";
          } else if (g.id === "male" && state.equippedOutfit.hairStyle === "longwave") {
            state.equippedOutfit.hairStyle = "comma";
          }
          AUDIO.playPop();
          saveState();
          renderAvatars("cheer");
          renderWardrobeShop();
        });
        genderRow.appendChild(btn);
      });
    }

    skinRow.innerHTML = "";
    (ASSISTANT.skinTones || []).forEach(function (tone) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn" + (state.equippedOutfit.skin === tone.id ? " is-active" : "");
      btn.style.backgroundColor = tone.face;
      btn.title = tone.name;
      btn.setAttribute("aria-label", "สีผิว " + tone.name);
      btn.addEventListener("click", function () {
        state.equippedOutfit.skin = tone.id;
        AUDIO.playPop();
        saveState();
        renderAvatars("cheer");
        renderWardrobeShop();
      });
      skinRow.appendChild(btn);
    });

    hairColorRow.innerHTML = "";
    (ASSISTANT.hairColors || []).forEach(function (hc) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn" + (state.equippedOutfit.hairColor === hc.id ? " is-active" : "");
      btn.style.backgroundColor = hc.main;
      btn.title = hc.name;
      btn.setAttribute("aria-label", "สีผม " + hc.name);
      btn.addEventListener("click", function () {
        state.equippedOutfit.hairColor = hc.id;
        AUDIO.playPop();
        saveState();
        renderAvatars("cheer");
        renderWardrobeShop();
      });
      hairColorRow.appendChild(btn);
    });

    hairStyleRow.innerHTML = "";
    (ASSISTANT.hairStyles || []).forEach(function (hs) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hair-pill-btn" + (state.equippedOutfit.hairStyle === hs.id ? " is-active" : "");
      btn.textContent = hs.name;
      btn.addEventListener("click", function () {
        state.equippedOutfit.hairStyle = hs.id;
        AUDIO.playPop();
        saveState();
        renderAvatars("cheer");
        renderWardrobeShop();
      });
      hairStyleRow.appendChild(btn);
    });
  }

  function renderWardrobeShop() {
    if ($("shopXpBalance")) $("shopXpBalance").textContent = state.xp + " XP";
    if ($("shopTotalXp")) $("shopTotalXp").textContent = state.totalXp + " XP";
    if ($("shopPreviewAvatar")) {
      $("shopPreviewAvatar").innerHTML = ASSISTANT.getAvatarSvg("cheer", state.equippedOutfit);
    }
    renderPersonalizeControls();

    var grid = $("wardrobeGrid");
    if (!grid) return;
    grid.innerHTML = "";

    var items = (ASSISTANT.wardrobeItems || []).filter(function (item) {
      return currentShopSlot === "all" || item.slot === currentShopSlot;
    });

    items.forEach(function (item) {
      var isConsumable = item.slot === "consumable";
      var shieldQty = Number(state.streakShields || 0);
      var owned = isConsumable ? false : state.ownedItems.indexOf(item.id) !== -1;
      var equipped = isConsumable ? false : state.equippedOutfit[item.slot] === item.id;

      var previewOutfit = Object.assign({}, state.equippedOutfit);
      if (!isConsumable) previewOutfit[item.slot] = item.id;

      var card = document.createElement("div");
      card.className = "wardrobe-card" + (equipped ? " is-equipped" : "");

      var thumb = document.createElement("div");
      thumb.className = "wardrobe-thumb";
      thumb.innerHTML = isConsumable
        ? '<svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true"><circle cx="40" cy="40" r="34" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/><path d="M40 16 L58 24 V42 C58 54 49 62 40 66 C31 62 22 54 22 42 V24 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/><path d="M41.5 27 C41.5 27 33 34 33 42 A8.5 8.5 0 0 0 50 42 C50 38 48 34 46 31.5 C45.5 34 44 35.5 42.5 36 C43 33 42.5 30 41.5 27 Z" fill="#FFFFFF"/></svg>'
        : ASSISTANT.getAvatarSvg("happy", previewOutfit);

      var slotTag = document.createElement("span");
      slotTag.className = "wardrobe-slot-tag";
      slotTag.textContent = SLOT_LABELS[item.slot] || item.slot;

      var nameEl = document.createElement("div");
      nameEl.className = "wardrobe-name";
      nameEl.textContent = isConsumable ? item.name + " (มี " + shieldQty + "/2)" : item.name;

      var descEl = document.createElement("p");
      descEl.className = "wardrobe-desc";
      descEl.textContent = item.desc;

      var priceEl = document.createElement("div");
      priceEl.className = "wardrobe-price";
      priceEl.textContent = item.price === 0 ? "ของเริ่มต้น" : "ราคา " + item.price + " XP";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-sm btn-block ";

      if (isConsumable) {
        if (shieldQty >= 2) {
          btn.className += "btn-outline";
          btn.textContent = "พกเต็ม 2 ชิ้นแล้ว";
          btn.disabled = true;
        } else if (state.xp >= item.price) {
          btn.className += "btn-primary";
          btn.textContent = "แลกเลย (" + item.price + " XP)";
        } else {
          btn.className += "btn-outline";
          btn.textContent = "ขาดอีก " + (item.price - state.xp) + " XP";
          btn.disabled = true;
        }
      } else if (equipped) {
        btn.className += "btn-outline";
        btn.textContent = "กำลังใส่อยู่";
        btn.disabled = true;
      } else if (owned) {
        btn.className += "btn-secondary";
        btn.textContent = "สวมใส่ชุดนี้";
      } else if (state.xp >= item.price) {
        btn.className += "btn-primary";
        btn.textContent = "แลกเลย (" + item.price + " XP)";
      } else {
        btn.className += "btn-outline";
        btn.textContent = "ขาดอีก " + (item.price - state.xp) + " XP";
        btn.disabled = true;
      }

      btn.addEventListener("click", function () {
        handleWardrobeAction(item);
      });

      card.appendChild(thumb);
      card.appendChild(slotTag);
      card.appendChild(nameEl);
      card.appendChild(descEl);
      card.appendChild(priceEl);
      card.appendChild(btn);
      grid.appendChild(card);
    });

    renderBadgesGrid();
  }

  function renderBadgesGrid() {
    var grid = $("badgesGrid");
    if (!grid) return;
    grid.innerHTML = "";
    evaluateBadges();

    (ASSISTANT.badges || []).forEach(function (badge) {
      var unlocked = state.unlockedBadges.indexOf(badge.id) !== -1;
      var active = state.activeBadge === badge.id;

      var card = document.createElement("div");
      card.className =
        "badge-card" + (unlocked ? " is-unlocked" : "") + (active ? " is-active" : "");

      var title = document.createElement("strong");
      title.textContent = badge.name;

      var desc = document.createElement("p");
      desc.textContent = badge.desc;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-sm " + (active ? "btn-outline" : unlocked ? "btn-secondary" : "btn-outline");

      if (active) {
        btn.textContent = "กำลังติดฉายานี้";
        btn.disabled = true;
      } else if (unlocked) {
        btn.textContent = "เลือกใช้ฉายา";
        btn.addEventListener("click", function () {
          state.activeBadge = badge.id;
          saveState();
          AUDIO.playPop();
          updateHud();
          renderBadgesGrid();
        });
      } else {
        btn.textContent = "ยังไม่ปลดล็อก";
        btn.disabled = true;
      }

      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  function handleWardrobeAction(item) {
    if (item.slot === "consumable") {
      if ((state.streakShields || 0) >= 2 || state.xp < item.price) return;
      state.xp -= item.price;
      state.streakShields = (state.streakShields || 0) + 1;
      AUDIO.playComplete({ silentFx: true });
      var shieldMsg = "เก็บโล่กันไฟดับไว้เรียบร้อย! ตอนนี้พกอยู่ " + state.streakShields + "/2 ชิ้นครับ";
      saveState();
      updateHud();
      renderWardrobeShop();
      if ($("shopMessage")) $("shopMessage").textContent = shieldMsg;
      return;
    }
    var owned = state.ownedItems.indexOf(item.id) !== -1;
    var reaction = "";
    var justPurchased = false;

    if (!owned) {
      if (state.xp < item.price) return;
      state.xp -= item.price;
      state.ownedItems.push(item.id);
      state.equippedOutfit[item.slot] = item.id;
      justPurchased = true;
      AUDIO.playComplete({ silentFx: true });
      reaction = tDialect({
        th: "ใส่แล้วเข้ากันดีเลย ลุคนี้ผ่านไหม",
        isan: "ใส่แล้วเข้าท่าคัก ลุคนี้ผ่านบ่",
        north: "ใส่แล้วเข้ากั๋นดีแต๊ ลุคนี้ผ่านก่อ",
        south: "ใส่แล้วเข้ากันดีจัง ลุคนี้ผ่านหม้าย"
      });
    } else {
      state.equippedOutfit[item.slot] = item.id;
      AUDIO.playPop();
      reaction = tDialect({
        th: "เปลี่ยนมาใส่ " + item.name + " แล้วครับ",
        isan: "เปลี่ยนมาใส่ " + item.name + " แล้วเด้อ",
        north: "เปลี่ยนมาใส่ " + item.name + " แล้วเน้อ",
        south: "เปลี่ยนมาใส่ " + item.name + " แล้วนะ"
      });
    }

    saveState();
    updateHud();
    renderAvatars("cheer");
    renderWardrobeShop();
    if ($("shopMessage")) $("shopMessage").textContent = reaction;
    if (justPurchased && window.BAKLAE_FX && typeof window.BAKLAE_FX.redCarpetShowcase === "function") {
      window.BAKLAE_FX.redCarpetShowcase({
        itemName: item.name,
        slot: item.slot,
        quote: reaction,
        skipSpeak: true
      });
    }
    AUDIO.speakThai(reaction, 120);
  }

  // Study Flashcard Mode
  function getStudyContext() {
    var cat = (DATA.categories || [])[currentStudy.unitIndex];
    if (!cat) return null;
    var words = [];
    if (currentStudy.levelId === "all") {
      words = getCategoryAllWords(cat);
    } else if (currentStudy.chapterNum > 0) {
      var ch = getLevelChapters(cat, currentStudy.levelId)[currentStudy.chapterNum - 1];
      words = ch ? ch.words : [];
    } else {
      words = getCategoryLevelWords(cat, currentStudy.levelId);
    }
    return { cat: cat, words: words };
  }

  function openStudyMode(unitIndex, levelId, chapterNum) {
    currentStudy.unitIndex = unitIndex;
    currentStudy.levelId = levelId || "all";
    currentStudy.chapterNum = chapterNum || 0;
    currentStudy.wordIndex = 0;
    renderStudyCard();
    switchView("study");
  }

  function startLessonFromStudy() {
    var ctx = getStudyContext();
    if (!ctx || !ctx.words.length) return;
    var curWord = ctx.words[currentStudy.wordIndex] || ctx.words[0];
    var targetLevelId =
      currentStudy.levelId !== "all"
        ? currentStudy.levelId
        : curWord.levelId || "beginner";
    var chapters = getLevelChapters(ctx.cat, targetLevelId);
    var chIdx = 0;
    if (currentStudy.chapterNum > 0) {
      chIdx = Math.max(0, currentStudy.chapterNum - 1);
    } else {
      for (var i = 0; i < chapters.length; i++) {
        var found = chapters[i].words.some(function (w) {
          return w.id === curWord.id;
        });
        if (found) {
          chIdx = i;
          break;
        }
      }
    }
    var targetCh = chapters[chIdx] || chapters[0];
    if (targetCh && targetCh.lessons.length) {
      var chosen = targetCh.lessons[0];
      for (var j = 0; j < targetCh.lessons.length - 1; j++) {
        var l = targetCh.lessons[j];
        if (l.words && l.words.some(function (w) { return w.id === curWord.id; })) {
          if (isLessonUnlocked(l.id)) {
            chosen = l;
          }
          break;
        }
      }
      startLesson(ctx.cat, chosen);
    }
  }

  function formatPhonicsWordHtml(rawWord) {
    if (hasChineseChars(rawWord)) {
      return escapeHtml(rawWord);
    }
    var tokens = String(rawWord || "").split(/(\s+)/);
    return tokens.map(function (tok) {
      if (/^\s+$/.test(tok)) return tok;
      var lower = tok.toLowerCase();
      var chars = tok.split("");
      var silentIdx = {};

      if (/^wr[a-z]+/.test(lower)) silentIdx[0] = true;
      if (/^kn[a-z]+/.test(lower)) silentIdx[0] = true;
      if (/mb$/.test(lower) && tok.length >= 4) silentIdx[tok.length - 1] = true;
      var ghPos = lower.indexOf("igh");
      if (ghPos !== -1) {
        silentIdx[ghPos + 1] = true;
        silentIdx[ghPos + 2] = true;
      }
      var vowelCount = (lower.match(/[aeiou]/g) || []).length;
      if (vowelCount >= 2 && /[bcdfghjklmnpqrstvwxyz]e$/i.test(lower) && !/(ce|ge|ee|the|he|she|we|me)$/i.test(lower)) {
        silentIdx[tok.length - 1] = true;
      }
      if (vowelCount >= 2 && /(ice|ace|ake|ate|ime|ome|one|ube|use)$/i.test(lower)) {
        silentIdx[tok.length - 1] = true;
      }

      return chars.map(function (ch, idx) {
        var safeCh = escapeHtml(ch);
        if (silentIdx[idx]) return '<span class="ph-silent" title="ตัวใบ้ (ไม่ออกเสียงชัดเจน)">' + safeCh + "</span>";
        if (/[aeiouAEIOU]/.test(ch)) return '<span class="ph-vowel" title="เสียงสระ">' + safeCh + "</span>";
        return safeCh;
      }).join("");
    }).join("");
  }

  function getWordDialectTip(w, lang) {
    if (!w) return "";
    if (DATA && typeof DATA.getDialectTip === "function") {
      return DATA.getDialectTip(w, lang);
    }
    if (lang === "isan") return w.tipIsan || w.tipTh || "";
    if (lang === "north" && w.tipNorth) return w.tipNorth;
    if (lang === "south" && w.tipSouth) return w.tipSouth;
    return w.tipTh || "";
  }

  function buildClozeRegex(rawWord) {
    // Match exact word form only so base-form options never create ungrammatical sentences (e.g. "She Walk yesterday")
    var escaped = rawWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("\\b" + escaped + "\\b", "i");
  }

  function buildClozeExercise(w, pool, unitId) {
    if (!w || !w.word || !w.exampleEn || !w.exampleTh) return null;
    var rawWord = w.word.trim();
    var isZh = hasChineseChars(rawWord) || hasChineseChars(w.exampleEn);
    var blankSentence = "";
    var blankPinyin = w.examplePinyin || "";

    if (isZh) {
      if (rawWord.length < 1 || w.exampleEn.indexOf(rawWord) === -1) return null;
      var exLen = w.exampleEn.trim().length;
      if (exLen < 3 || exLen > 32) return null;
      blankSentence = w.exampleEn.replace(rawWord, " ____ ");
      if (blankPinyin && w.pinyin) {
        var normEx = stripPinyinTones(blankPinyin).toLowerCase();
        var normPy = stripPinyinTones(w.pinyin).toLowerCase();
        var pyIdx = normEx.indexOf(normPy);
        if (pyIdx !== -1) {
          blankPinyin = blankPinyin.slice(0, pyIdx) + "____" + blankPinyin.slice(pyIdx + w.pinyin.length);
        }
      }
    } else {
      if (!rawWord || rawWord.split(/\s+/).length > 2) return null;
      var re = buildClozeRegex(rawWord);
      if (!re.test(w.exampleEn)) return null;
      var tokCnt = w.exampleEn.trim().split(/\s+/).length;
      if (tokCnt < 3 || tokCnt > 14) return null;
      blankSentence = w.exampleEn.replace(re, "____");
    }

    var opts = shuffle([w].concat(pickUniqueDistractors(pool, w, 3, unitId)));
    return {
      type: "cloze",
      word: w,
      blankSentence: blankSentence,
      blankPinyin: blankPinyin,
      fullSentence: w.exampleEn,
      fullPinyin: w.examplePinyin || "",
      sentenceTh: w.exampleTh,
      options: opts
    };
  }

  function toggleWordBookmark(wordId) {
    if (!wordId) return false;
    if (!Array.isArray(state.bookmarkedIds)) state.bookmarkedIds = [];
    var idx = state.bookmarkedIds.indexOf(wordId);
    var saved = false;
    if (idx === -1) {
      state.bookmarkedIds.push(wordId);
      saved = true;
    } else {
      state.bookmarkedIds.splice(idx, 1);
    }
    saveState();
    AUDIO.playPop();
    return saved;
  }

  function renderStudyCard() {
    var ctx = getStudyContext();
    if (!ctx || !ctx.words.length) return;
    var cat = ctx.cat;
    var word = ctx.words[currentStudy.wordIndex];
    var total = ctx.words.length;
    var isIsan = state.assistantLang === "isan";
    var lvlLabel =
      currentStudy.levelId === "all"
        ? (word.levelBadge ? word.levelBadge + ": " + word.levelName : "ครบ 3 ระดับ")
        : getLevelMeta(currentStudy.levelId).badge + ": " + getLevelMeta(currentStudy.levelId).name;
    var chLabel = currentStudy.chapterNum > 0 ? " • บทที่ " + currentStudy.chapterNum : "";

    $("studyUnitTitle").textContent = cat.title + " (" + lvlLabel + chLabel + ")";
    $("studyStepLabel").textContent = (currentStudy.wordIndex + 1) + " / " + total;
    $("studyPos").textContent = word.pos;
    $("studyOrderTag").textContent = "คำที่ " + (currentStudy.wordIndex + 1);
    $("studyWord").innerHTML = formatPhonicsWordHtml(word.word) +
      (word.pinyin ? '<div class="word-showcase-pinyin" style="margin-top:6px;">' + formatPinyinHtml(word.pinyin) + "</div>" : "");
    $("studyPhonetic").textContent = state.hidePhonetics
      ? "คำอ่าน: (ซ่อนอยู่ — กดฟังเสียงแล้วลองอ่านเอง)"
      : "คำอ่าน: " + word.phoneticTh;
    $("studyMeaning").textContent = word.meaningTh;
    $("studyExampleEn").innerHTML = '"' + escapeHtml(word.exampleEn) + '"' +
      (word.examplePinyin ? '<div class="vocab-pinyin">' + escapeHtml(word.examplePinyin) + "</div>" : "");
    $("studyExampleTh").textContent = word.exampleTh;
    $("studyTipText").textContent = getWordDialectTip(word, state.assistantLang);

    var bmBtn = $("btnStudyBookmark");
    if (bmBtn) {
      var isBm = (state.bookmarkedIds || []).indexOf(word.id) !== -1;
      bmBtn.classList.toggle("is-saved", isBm);
      bmBtn.textContent = isBm ? "ปักหมุดแล้ว ✓" : "ปักหมุดคำยาก";
      bmBtn.onclick = function () {
        var saved = toggleWordBookmark(word.id);
        bmBtn.classList.toggle("is-saved", saved);
        bmBtn.textContent = saved ? "ปักหมุดแล้ว ✓" : "ปักหมุดคำยาก";
      };
    }

    $("btnStudyPrev").disabled = currentStudy.wordIndex === 0;
    $("btnStudyNext").textContent =
      currentStudy.wordIndex === total - 1 ? "เริ่มทำแบบฝึกหัด" : "คำถัดไป";
  }

  var MEANING_SYNONYM_GROUPS = [
    ["สวัสดี", "หวัดดี", "เฮ้"],
    ["ขอบคุณ", "ขอบใจ", "ขอบพระคุณ"],
    ["ขอโทษ", "ขออภัย", "เสียใจ"],
    ["ไม่เป็นไร", "ไม่มีปัญหา"],
    ["กิน", "ทาน", "รับประทาน"],
    ["นอน", "นอนหลับ", "หลับ"],
    ["เดิน", "ย่าง"],
    ["ดี", "ยอดเยี่ยม", "เยี่ยม", "เก่ง"],
    ["สวย", "งดงาม", "งาม"],
    ["เร็ว", "ไว", "รวดเร็ว"],
    ["ใหญ่", "โต"],
    ["เล็ก", "น้อย"],
    ["ร้อน", "อบอ้าว"],
    ["หนาว", "เย็น"]
  ];

  function extractMeaningTokens(meaningStr) {
    var raw = String(meaningStr || "").trim().toLowerCase();
    if (!raw) return [];
    var parts = raw.split(/[\/,;()]+/).map(function (s) {
      return s.trim();
    }).filter(Boolean);
    if (parts.indexOf(raw) === -1) parts.unshift(raw);
    for (var g = 0; g < MEANING_SYNONYM_GROUPS.length; g++) {
      var grp = MEANING_SYNONYM_GROUPS[g];
      var hit = false;
      for (var p = 0; p < parts.length && !hit; p++) {
        for (var k = 0; k < grp.length; k++) {
          if (parts[p].indexOf(grp[k]) !== -1) {
            hit = true;
            break;
          }
        }
      }
      if (hit) {
        parts.push("__syn_" + g);
      }
    }
    return parts;
  }

  function pickUniqueDistractors(pool, target, count, preferredUnitId) {
    var usedWords = {};
    var usedMeaningTokens = {};
    var usedMeaningList = [];
    var targetWord = (target && target.word ? target.word : "").toLowerCase().trim();
    var targetStem = targetWord.split(/\s+/)[0].replace(/[^a-z]/g, "");
    var targetPos = (target && target.pos ? target.pos : "").trim();
    var targetMainPos = targetPos.split("/")[0].trim();

    function registerMeaning(meaningStr) {
      extractMeaningTokens(meaningStr).forEach(function (tok) {
        if (!usedMeaningTokens[tok]) {
          usedMeaningTokens[tok] = true;
          usedMeaningList.push(tok);
        }
      });
    }

    function hasMeaningOverlap(meaningStr) {
      var tokens = extractMeaningTokens(meaningStr);
      for (var i = 0; i < tokens.length; i++) {
        var t = tokens[i];
        if (usedMeaningTokens[t]) return true;
        if (t.length >= 3) {
          for (var j = 0; j < usedMeaningList.length; j++) {
            var u = usedMeaningList[j];
            if (u.length >= 3 && (u.indexOf(t) !== -1 || t.indexOf(u) !== -1)) {
              return true;
            }
          }
        }
      }
      return false;
    }

    if (target) {
      usedWords[targetWord] = true;
      registerMeaning(target.meaningTh);
    }

    // Score candidates by Part-of-Speech, same category, & length similarity so distractors fit the learner's level
    var scored = shuffle(pool).map(function (p) {
      var score = Math.random();
      if (!p) return { item: null, score: -1 };
      var pPos = (p.pos || "").trim();
      var pMainPos = pPos.split("/")[0].trim();
      if (targetPos && pPos === targetPos) score += 10;
      else if (targetMainPos && pMainPos === targetMainPos) score += 5;
      if (preferredUnitId && p.unitId === preferredUnitId) score += 4;
      if (targetWord && p.word && Math.abs(p.word.length - targetWord.length) <= 3) score += 2;
      return { item: p, score: score };
    });
    scored.sort(function (a, b) { return b.score - a.score; });

    var picked = [];
    for (var i = 0; i < scored.length && picked.length < count; i++) {
      var p = scored[i].item;
      if (!p || (target && p.id === target.id)) continue;
      var wKey = (p.word || "").toLowerCase().trim();
      var pStem = wKey.split(/\s+/)[0].replace(/[^a-z]/g, "");
      if (usedWords[wKey]) continue;
      if (targetStem.length >= 4 && pStem.length >= 4 && (targetStem.indexOf(pStem) === 0 || pStem.indexOf(targetStem) === 0)) {
        continue;
      }
      if (hasMeaningOverlap(p.meaningTh)) continue;
      usedWords[wKey] = true;
      registerMeaning(p.meaningTh);
      picked.push(p);
    }
    return picked;
  }

  function getLevelDistractorPool(unit, levelId) {
    var all = getAllWords();
    if (!levelId) return all;
    var sameLvl = all.filter(function (w) { return w.levelId === levelId; });
    return sameLvl.length >= 8 ? sameLvl : all;
  }

  function pickLessonSentence(unit, targetWords, meta) {
    var unitSentences = (DATA.sentences || []).filter(function (s) {
      return (s.catId || s.unitId) === (unit && unit.id);
    });
    var wordSet = {};
    var knownTokenSet = {};
    var basicScaffoldTokens = {
      i: true, you: true, we: true, they: true, he: true, she: true, it: true,
      a: true, an: true, the: true, am: true, is: true, are: true, to: true,
      in: true, on: true, at: true, for: true, with: true, my: true, your: true,
      how: true, what: true, where: true, this: true, that: true, yes: true, no: true,
      very: true, much: true, let: true, "let's": true, please: true
    };
    Object.keys(basicScaffoldTokens).forEach(function (k) { knownTokenSet[k] = true; });
    var cleanSentenceTok = function (tok) {
      var s = String(tok || "").trim();
      if (hasChineseChars(s)) return s.replace(/[。！？，、.,!?]/g, "");
      return s.toLowerCase().replace(/[^a-z'-]/g, "");
    };
    getLearnedWords().forEach(function (lw) {
      if (lw && lw.word) {
        lw.word.split(/\s+/).forEach(function (part) {
          var clean = cleanSentenceTok(part);
          if (clean) knownTokenSet[clean] = true;
        });
      }
    });
    (targetWords || []).forEach(function (tw) {
      if (tw && tw.word) {
        tw.word.split(/\s+/).forEach(function (part) {
          var clean = cleanSentenceTok(part);
          if (clean.length >= 2 || hasChineseChars(clean)) wordSet[clean] = true;
          if (clean) knownTokenSet[clean] = true;
        });
      }
    });

    // 1. Prefer a curated sentence whose content words are ALL taught in targetWords or already learned (strict i+1)
    var matchingCurated = unitSentences.filter(function (s) {
      var words = s.words || [];
      if (!words.length) return false;
      var usesTarget = words.some(function (tok) {
        return wordSet[cleanSentenceTok(tok)];
      });
      if (!usesTarget) return false;
      var allAllowed = words.every(function (tok) {
        var clean = cleanSentenceTok(tok);
        return !clean || knownTokenSet[clean];
      });
      return allAllowed;
    });
    if (matchingCurated.length > 0) {
      var chOffset = ((meta && meta.chapterNum) || 1) - 1;
      var chosenCurated = matchingCurated[chOffset % matchingCurated.length];
      var safeDistractors = (chosenCurated.distractors || []).filter(function (d) {
        var clean = cleanSentenceTok(d);
        return knownTokenSet[clean];
      });
      if (safeDistractors.length < 2) {
        (targetWords || []).forEach(function (tw) {
          if (safeDistractors.length >= 2 || !tw || !tw.word) return;
          var tok = tw.word.split(/\s+/)[0];
          var clean = cleanSentenceTok(tok);
          var inWords = (chosenCurated.words || []).some(function (w) { return w.toLowerCase() === tok.toLowerCase(); });
          if (clean && !inWords && safeDistractors.indexOf(tok) === -1) {
            safeDistractors.push(tok);
          }
        });
      }
      return {
        catId: chosenCurated.catId || (unit ? unit.id : ""),
        th: chosenCurated.th,
        words: chosenCurated.words.slice(),
        pinyinTokens: chosenCurated.pinyinTokens ? chosenCurated.pinyinTokens.slice() : null,
        distractors: safeDistractors
      };
    }

    // 2. Otherwise build from the lesson word's own exampleEn (short & reinforcing current lesson words)
    var exCandidates = (targetWords || []).filter(function (tw) {
      if (!tw || !tw.exampleEn || !tw.exampleTh || hasChineseChars(tw.exampleEn)) return false;
      var tokens = tw.exampleEn.replace(/[.!?]+$/, "").trim().split(/\s+/).filter(Boolean);
      return tokens.length >= 2 && tokens.length <= 6;
    });
    if (exCandidates.length > 0) {
      var stageSeed = ((meta && meta.chapterNum) || 1) + (meta && meta.num === "2" ? 1 : 0);
      var chosen = exCandidates[stageSeed % exCandidates.length];
      var tokens = chosen.exampleEn.replace(/[.!?]+$/, "").trim().split(/\s+/).filter(Boolean);
      var lowerTokens = tokens.map(function (t) { return t.toLowerCase(); });
      var distractors = [];
      (targetWords || []).forEach(function (tw) {
        if (distractors.length >= 2 || !tw || !tw.word) return;
        var candidate = tw.word.split(/\s+/)[0].toLowerCase().replace(/[^a-z'-]/g, "");
        if (candidate && lowerTokens.indexOf(candidate) === -1 && distractors.indexOf(candidate) === -1) {
          distractors.push(candidate);
        }
      });
      return {
        catId: unit ? unit.id : "",
        th: chosen.exampleTh,
        words: tokens,
        distractors: distractors
      };
    }

    // 3. Fallback to rotated curated sentence
    if (unitSentences.length > 0) {
      var lvlOrder = meta && meta.levelId === "advanced" ? 2 : meta && meta.levelId === "intermediate" ? 1 : 0;
      var chNum = (meta && meta.chapterNum) || 1;
      var stageOffset = meta && meta.num === "2" ? 1 : meta && meta.num === "ทวน" ? 2 : 0;
      var sentIdx = ((chNum - 1) * 3 + lvlOrder * 7 + stageOffset) % unitSentences.length;
      return unitSentences[sentIdx];
    }
    return null;
  }

  // Exercise Generator (scaffolding: always introduce every new word BEFORE testing it)
  function buildExercises(unit, meta) {
    if (meta && (meta.isGrammarStage || meta.isPicMatchGame || meta.isDailyPlan || meta.isTinglishStage || meta.isBossStage || meta.isQuickWin) && Array.isArray(meta.customExercises)) {
      return meta.customExercises.slice();
    }
    var targetWords = meta.words || [];
    var exercises = [];
    var unitId = unit ? unit.id : "";

    if (meta.isMistakeReview || meta.isSrsReview) {
      targetWords.forEach(function (w, idx) {
        var lvlPool = getLevelDistractorPool(unit, w.levelId);
        if (meta.needsIntro) {
          exercises.push({ type: "intro", word: w });
        }
        var distractors = pickUniqueDistractors(lvlPool, w, 3, unitId);
        var opts = shuffle([w].concat(distractors));
        exercises.push({
          type: idx % 2 === 0 ? "mc-en-to-th" : "listen",
          word: w,
          options: opts
        });
      });
      return exercises;
    }

    var pool = getLevelDistractorPool(unit, meta.levelId);

    // Review stage ("ทวน", 8 words): words were already taught in L1 + L2 -> test all 8 words thoroughly
    if (meta.num === "ทวน") {
      if (targetWords.length >= 4) {
        exercises.push({ type: "match", pairs: shuffle(targetWords.slice(0, 4)) });
      }
      if (targetWords[0]) {
        exercises.push({
          type: "mc-en-to-th",
          word: targetWords[0],
          options: shuffle([targetWords[0]].concat(pickUniqueDistractors(pool, targetWords[0], 3, unitId)))
        });
      }
      if (targetWords[1]) {
        exercises.push({
          type: "listen",
          word: targetWords[1],
          options: shuffle([targetWords[1]].concat(pickUniqueDistractors(pool, targetWords[1], 3, unitId)))
        });
      }
      if (targetWords[2]) {
        exercises.push({
          type: "mc-th-to-en",
          word: targetWords[2],
          options: shuffle([targetWords[2]].concat(pickUniqueDistractors(pool, targetWords[2], 3, unitId)))
        });
      }
      if (targetWords[3]) {
        exercises.push({
          type: "mc-en-to-th",
          word: targetWords[3],
          options: shuffle([targetWords[3]].concat(pickUniqueDistractors(pool, targetWords[3], 3, unitId)))
        });
      }
      if (targetWords.length >= 8) {
        var revPairs = shuffle(targetWords.slice(4, 8));
        var useRevPic = Boolean(PICCARDS && typeof PICCARDS.canUsePicMatch === "function" && PICCARDS.canUsePicMatch(revPairs));
        exercises.push({
          type: useRevPic ? "pic-match" : "match",
          pairs: revPairs,
          catId: unitId
        });
      }
      if (targetWords[4]) {
        exercises.push({
          type: "mc-th-to-en",
          word: targetWords[4],
          options: shuffle([targetWords[4]].concat(pickUniqueDistractors(pool, targetWords[4], 3, unitId)))
        });
      }
      if (targetWords[5]) {
        exercises.push({
          type: "listen",
          word: targetWords[5],
          options: shuffle([targetWords[5]].concat(pickUniqueDistractors(pool, targetWords[5], 3, unitId)))
        });
      }
      var revSent = pickLessonSentence(unit, targetWords, meta);
      if (revSent) {
        exercises.push({ type: "sentence", sentence: revSent });
      }
      var clozeRev = (targetWords[6] && buildClozeExercise(targetWords[6], pool, unitId)) ||
        (targetWords[2] && buildClozeExercise(targetWords[2], pool, unitId));
      if (clozeRev) exercises.push(clozeRev);
      if (!isChineseCourse()) {
        if (targetWords[6]) {
          exercises.push({
            type: "mc-en-to-th",
            word: targetWords[6],
            options: shuffle([targetWords[6]].concat(pickUniqueDistractors(pool, targetWords[6], 3, unitId)))
          });
        }
        if (targetWords[7]) {
          exercises.push({
            type: "listen",
            word: targetWords[7],
            options: shuffle([targetWords[7]].concat(pickUniqueDistractors(pool, targetWords[7], 3, unitId)))
          });
        }
        var revCloze2 = targetWords[3] && buildClozeExercise(targetWords[3], pool, unitId);
        if (revCloze2) exercises.push(revCloze2);
        if (revSent && Array.isArray(revSent.words) && revSent.words.length >= 2) {
          exercises.push({ type: "free-write", sentence: revSent });
        }
      }
      var revSpeak = targetWords[7] || targetWords[6] || targetWords[0];
      if (revSpeak) {
        exercises.push({ type: "speak", word: revSpeak });
      }
      return exercises;
    }

    // Standard new-word stages (L1 / L2, 4 words): teach 2 + test 2, teach 2 + test 2, then combine all 4
    // Chunk 1: Teach w0 & w1, then test w0 & w1 across reading, recall & listening
    if (targetWords[0]) exercises.push({ type: "intro", word: targetWords[0] });
    if (targetWords[1]) exercises.push({ type: "intro", word: targetWords[1] });
    if (targetWords[0]) {
      exercises.push({
        type: "mc-en-to-th",
        word: targetWords[0],
        options: shuffle([targetWords[0]].concat(pickUniqueDistractors(pool, targetWords[0], 3, unitId)))
      });
    }
    if (targetWords[1]) {
      exercises.push({
        type: "mc-th-to-en",
        word: targetWords[1],
        options: shuffle([targetWords[1]].concat(pickUniqueDistractors(pool, targetWords[1], 3, unitId)))
      });
    }
    if (!isChineseCourse()) {
      if (targetWords[1]) {
        exercises.push({
          type: "mc-en-to-th",
          word: targetWords[1],
          options: shuffle([targetWords[1]].concat(pickUniqueDistractors(pool, targetWords[1], 3, unitId)))
        });
      }
      if (targetWords[0]) {
        exercises.push({
          type: "mc-th-to-en",
          word: targetWords[0],
          options: shuffle([targetWords[0]].concat(pickUniqueDistractors(pool, targetWords[0], 3, unitId)))
        });
      }
    }

    // Chunk 2: Teach w2 & w3, then test w2 & w3 + listen recall
    if (targetWords[2]) exercises.push({ type: "intro", word: targetWords[2] });
    if (targetWords[3]) exercises.push({ type: "intro", word: targetWords[3] });
    if (targetWords[2]) {
      exercises.push({
        type: "mc-en-to-th",
        word: targetWords[2],
        options: shuffle([targetWords[2]].concat(pickUniqueDistractors(pool, targetWords[2], 3, unitId)))
      });
    }
    if (targetWords[0] && (meta.num !== "2" || !isChineseCourse())) {
      exercises.push({
        type: "listen",
        word: targetWords[0],
        options: shuffle([targetWords[0]].concat(pickUniqueDistractors(pool, targetWords[0], 3, unitId)))
      });
    }
    if (!isChineseCourse() && targetWords[2]) {
      exercises.push({
        type: "listen",
        word: targetWords[2],
        options: shuffle([targetWords[2]].concat(pickUniqueDistractors(pool, targetWords[2], 3, unitId)))
      });
    }

    var fourthWord = targetWords[3];
    var isCleanSpell = function (w) {
      if (!w) return false;
      if (/^[A-Za-z]{2,6}$/.test(w.word)) return true;
      if (hasChineseChars(w.word) && w.pinyin) {
        var pyClean = stripPinyinTones(w.pinyin).replace(/[^A-Za-z]/g, "");
        return pyClean.length >= 2 && pyClean.length <= 8;
      }
      return false;
    };
    var spellCandidate =
      (isCleanSpell(fourthWord) ? fourthWord : null) ||
      targetWords.find(isCleanSpell) ||
      null;

    if (meta.num === "2") {
      var clozeL2 = (targetWords[2] && buildClozeExercise(targetWords[2], pool, unitId)) ||
        (targetWords[1] && buildClozeExercise(targetWords[1], pool, unitId));
      if (clozeL2) exercises.push(clozeL2);
      if (!isChineseCourse() && fourthWord) {
        exercises.push({
          type: "mc-en-to-th",
          word: fourthWord,
          options: shuffle([fourthWord].concat(pickUniqueDistractors(pool, fourthWord, 3, unitId)))
        });
      }
      var speakWord = fourthWord || targetWords[targetWords.length - 1] || targetWords[0];
      if (speakWord) exercises.push({ type: "speak", word: speakWord });
    } else if (meta.num !== "1" && spellCandidate) {
      if (fourthWord && spellCandidate.id !== fourthWord.id) {
        exercises.push({
          type: "mc-en-to-th",
          word: fourthWord,
          options: shuffle([fourthWord].concat(pickUniqueDistractors(pool, fourthWord, 3, unitId)))
        });
      }
      exercises.push({ type: "spell", word: spellCandidate });
    } else if (fourthWord) {
      exercises.push({
        type: "mc-th-to-en",
        word: fourthWord,
        options: shuffle([fourthWord].concat(pickUniqueDistractors(pool, fourthWord, 3, unitId)))
      });
    }

    if (!isChineseCourse() && meta.num !== "2") {
      var clozeL1 = (targetWords[1] && buildClozeExercise(targetWords[1], pool, unitId)) ||
        (targetWords[0] && buildClozeExercise(targetWords[0], pool, unitId));
      if (clozeL1) exercises.push(clozeL1);
      if (spellCandidate) exercises.push({ type: "spell", word: spellCandidate });
      if (fourthWord) {
        exercises.push({
          type: "listen",
          word: fourthWord,
          options: shuffle([fourthWord].concat(pickUniqueDistractors(pool, fourthWord, 3, unitId)))
        });
      }
    }

    // Combine all 4 taught words: Picture-Word Match ONLY if all words have exact illustrations; else clean word-meaning match
    if (targetWords.length >= 2) {
      var stagePairs = shuffle(targetWords.slice(0, Math.min(4, targetWords.length)));
      var canPic = Boolean(meta.num === "2" && PICCARDS && typeof PICCARDS.canUsePicMatch === "function" && PICCARDS.canUsePicMatch(stagePairs));
      exercises.push({
        type: canPic ? "pic-match" : "match",
        pairs: stagePairs,
        catId: unitId
      });
    }
    var stageSent = pickLessonSentence(unit, targetWords, meta);
    if (stageSent) {
      exercises.push({ type: "sentence", sentence: stageSent });
    }

    return exercises;
  }

  function startLesson(unit, meta, options) {
    syncHeartRegen(true);
    var isPractice = Boolean(meta && (meta.isMistakeReview || meta.isSrsReview || meta.isPicMatchGame || meta.isDailyPlan || meta.isStreakRepair || meta.isQuickWin));
    if (state.hearts <= 0 && !isPractice) {
      var dlg = ASSISTANT.dialogue[state.assistantLang];
      var waitText = formatHeartCountdown();
      if ($("heroSpeechText")) $("heroSpeechText").textContent = withCharName(dlg.noHearts);
      setHeroMood("oops");
      if ($("btnRefillHearts")) $("btnRefillHearts").hidden = false;
      showAppConfirm(
        "หัวใจหมดแล้ว (0/" + MAX_HEARTS + ")",
        "รอเติมหัวใจอัตโนมัติ +1 ดวงใน " + (waitText || "3 นาที") + " หรือกดตกลงเพื่อทวนคำศัพท์สั้นๆ 6 คำแล้วเติมหัวใจเต็มฟรีทันทีครับ",
        function () { startWeakSpotDrill(); }
      );
      return;
    }

    var uIdx = (DATA.categories || []).indexOf(unit);
    if (uIdx !== -1) currentUnitIndex = uIdx;
    if (meta && meta.levelId) currentLevelId = meta.levelId;
    if (meta && meta.chapterNum) currentChapterNum = meta.chapterNum;

    var forceFresh = Boolean(options && options.forceFresh);
    var savedCp = (!forceFresh && meta && meta.id) ? getLessonCheckpoint(meta.id) : null;
    if (forceFresh && meta && meta.id) {
      clearLessonCheckpoint(meta.id);
    }

    var exercises = savedCp ? savedCp.exercises : buildExercises(unit, meta);
    currentLesson = {
      unit: unit,
      meta: meta,
      exercises: exercises,
      index: savedCp ? savedCp.index : 0,
      checked: false,
      correctCount: savedCp ? (savedCp.correctCount || 0) : 0,
      gradableCount: savedCp ? (savedCp.gradableCount || 0) : 0,
      combo: savedCp ? (savedCp.combo || 0) : 0,
      maxCombo: savedCp ? (savedCp.maxCombo || 0) : 0,
      wrongStreak: savedCp ? (savedCp.wrongStreak || 0) : 0,
      idleTicks: 0,
      selection: null,
      spellPlaced: [],
      spellBank: [],
      sentencePlaced: [],
      sentenceBank: [],
      matchState: null,
      isResumed: Boolean(savedCp)
    };

    switchView("lesson");
    renderCurrentExercise();
    if (savedCp) {
      showToast(
        "เล่นต่อจากที่ค้างไว้!",
        "กลับมาที่ข้อ " + (savedCp.index + 1) + " จาก " + exercises.length + " ข้อแล้ว (กด 'เริ่มใหม่' ด้านบนได้ถ้าอยากเริ่มข้อ 1)",
        "trophy"
      );
    }
  }

  function startMistakeReview() {
    var all = getAllWords();
    var mistakeWords = all.filter(function (w) {
      return state.mistakeIds.indexOf(w.id) !== -1;
    }).slice(0, 6);

    if (!mistakeWords.length) return;
    startLesson(
      { id: "mistake-review", title: "ทบทวนคำที่เคยตอบผิด" },
      { id: "mistake-review", num: "ทวนคำผิด", label: "ทบทวนคำที่เคยตอบผิด", words: mistakeWords, isMistakeReview: true }
    );
  }

  function startSrsReview() {
    var dueWords = getDueSrsWords().slice(0, 6);
    if (!dueWords.length) return;
    startLesson(
      { id: "srs-review", title: "ทบทวนศัพท์ตามเวลา (SRS)" },
      { id: "srs-review", num: "ทวน SRS", label: "ทบทวนศัพท์ตามเวลา", words: dueWords, isSrsReview: true }
    );
  }

  function getLearnedWords() {
    var all = getAllWords();
    var learnedIds = {};
    state.masteredIds.forEach(function (id) { learnedIds[id] = true; });
    (DATA.categories || []).forEach(function (cat) {
      getLevels().forEach(function (lvl) {
        getUnitLessonsMeta(cat, lvl.id).forEach(function (m) {
          if (state.completedLessons.indexOf(m.id) !== -1) {
            (m.words || []).forEach(function (w) {
              if (w && w.id) learnedIds[w.id] = true;
            });
          }
        });
      });
    });
    return all.filter(function (w) { return learnedIds[w.id]; });
  }

  function resolveGrammarMistakeExercise(mgId) {
    if (!mgId || typeof mgId !== "string") return null;
    if (mgId.indexOf("tinglish::") === 0) {
      var tid = mgId.slice("tinglish::".length);
      var sets = (DATA && DATA.TINGLISH_SETS) || [];
      for (var i = 0; i < sets.length; i++) {
        var found = (sets[i].items || []).find(function (it) { return it.id === tid; });
        if (found) return Object.assign({ type: "tinglish-fix", _grammarMistakeId: mgId }, found);
      }
      return null;
    }
    var parts = mgId.split("::");
    var stId = parts[0];
    var qIdx = parseInt(parts[1], 10);
    var st = GRAMMAR_STAGES.find(function (g) { return g.id === stId; });
    if (st && st.exercises && st.exercises[qIdx] && st.exercises[qIdx].type === "grammar-mc") {
      return Object.assign({ _grammarMistakeId: mgId }, st.exercises[qIdx]);
    }
    return null;
  }

  function startWeakSpotDrill() {
    var all = getAllWords();
    var seen = {};
    var picked = [];

    // 1. Words answered wrong previously
    all.forEach(function (w) {
      if (state.mistakeIds.indexOf(w.id) !== -1 && !seen[w.id] && picked.length < 6) {
        seen[w.id] = true;
        picked.push(w);
      }
    });

    // 2. Due SRS words
    getDueSrsWords().forEach(function (w) {
      if (!seen[w.id] && picked.length < 6) {
        seen[w.id] = true;
        picked.push(w);
      }
    });

    // 3. Previously learned/mastered words (so we test what they actually studied)
    getLearnedWords().forEach(function (w) {
      if (!seen[w.id] && picked.length < 6) {
        seen[w.id] = true;
        picked.push(w);
      }
    });

    // 4. Brand-new user with < 4 learned words: pull basic beginner words AND introduce them first
    var needsIntro = false;
    if (picked.length < 4) {
      needsIntro = true;
      var starterCat = (DATA.categories || [])[0];
      var starterWords = starterCat ? getCategoryLevelWords(starterCat, "beginner") : all;
      starterWords.forEach(function (w) {
        if (!seen[w.id] && picked.length < 6) {
          seen[w.id] = true;
          picked.push(w);
        }
      });
    }

    if (!picked.length) picked = all.slice(0, 6);

    var drillExercises = [];
    picked.forEach(function (w, idx) {
      var lvlPool = getLevelDistractorPool(null, w.levelId);
      if (needsIntro) drillExercises.push({ type: "intro", word: w });
      var opts = shuffle([w].concat(pickUniqueDistractors(lvlPool, w, 3, w.unitId)));
      drillExercises.push({
        type: idx % 2 === 0 ? "mc-en-to-th" : "listen",
        word: w,
        options: opts
      });
    });

    // 5. Append up to 2 missed Grammar / Tinglish traps so mistakes across skills are also drilled!
    var gmIds = getCourseGrammarMistakeIds().slice(0, 2);
    gmIds.forEach(function (mgId) {
      var resolved = resolveGrammarMistakeExercise(mgId);
      if (resolved) drillExercises.push(resolved);
    });

    startLesson(
      { id: "weak-spot-drill", title: "เจาะจุดอ่อน 3 นาที" },
      { id: "weak-spot-drill", num: "เจาะจุดอ่อน", label: "ฝึกคำ & ไวยากรณ์ที่พลาดบ่อย", words: picked, isSrsReview: true, isMistakeReview: true, needsIntro: needsIntro, customExercises: drillExercises }
    );
  }

  function updateComboUi() {
    var badge = $("comboBadge");
    if (!badge || !currentLesson) return;
    if (currentLesson.combo >= 2) {
      badge.hidden = false;
      badge.textContent = "คอมโบ x" + currentLesson.combo;
    } else {
      badge.hidden = true;
    }
  }

  function renderCurrentExercise() {
    var ex = currentLesson.exercises[currentLesson.index];
    var total = currentLesson.exercises.length;
    var pct = Math.round((currentLesson.index / total) * 100);
    var dlg = ASSISTANT.dialogue[state.assistantLang];

    $("lessonProgressFill").style.width = pct + "%";
    $("lessonStepLabel").textContent = (currentLesson.index + 1) + " / " + total;
    $("lessonHearts").textContent = state.hearts;
    if ($("btnRestartLesson")) $("btnRestartLesson").hidden = !(currentLesson.index > 0);
    updateComboUi();

    currentLesson.checked = false;
    if (currentLesson.index > 0) saveLessonCheckpoint();
    currentLesson.selection = null;
    currentLesson.idleTicks = 0;
    AUDIO.stopSpeaking();
    $("feedbackBanner").hidden = true;
    $("lessonFooter").className = "lesson-footer";
    $("lessonFooter").hidden = ex.type !== "intro" && ex.type !== "grammar-teach";
    setLessonMood("happy");
    $("lessonAssistantMsg").textContent = ex.type === "grammar-teach"
      ? "อ่านหลักการใช้และกดฟังเสียงตัวอย่างก่อนนะ แล้วค่อยไปลองเล่นเกมกัน!"
      : ASSISTANT.pickRandom(dlg.lessonStart);

    $("exerciseStage").innerHTML = "";
    var promptLabel = ex._isRetry
      ? '<div class="retry-pill">แก้ตัวรอบเก็บตก • ตอบถูกดึงคะแนนกลับคืน 100% (ไม่เสียหัวใจเพิ่ม)</div>'
      : "";
    var stage = $("exerciseStage");
    stage.innerHTML = "";
    var actionBtn = $("btnLessonAction");

    if (ex.type === "grammar-teach") {
      renderGrammarTeachExercise(stage, ex);
      actionBtn.textContent = "เข้าใจแล้ว เริ่มเล่นเลย!";
      actionBtn.disabled = false;
      actionBtn.hidden = false;
      currentLesson.checked = true;
    } else if (ex.type === "grammar-mc") {
      renderGrammarMcExercise(stage, ex);
      actionBtn.hidden = true;
    } else if (ex.type === "tinglish-fix") {
      renderTinglishExercise(stage, ex);
      actionBtn.hidden = true;
    } else if (ex.type === "intro") {
      renderIntroExercise(stage, ex);
      actionBtn.textContent = "เข้าใจแล้ว ไปต่อ";
      actionBtn.disabled = false;
      actionBtn.hidden = false;
      currentLesson.checked = true;
      AUDIO.speakEnglish(ex.word.word, false);
    } else if (ex.type === "mc-en-to-th") {
      renderMcEnToTh(stage, ex);
      actionBtn.hidden = true;
      AUDIO.speakEnglish(ex.word.word, false);
    } else if (ex.type === "listen") {
      renderListenExercise(stage, ex);
      actionBtn.hidden = true;
      AUDIO.speakEnglish(ex.word.word, false);
    } else if (ex.type === "mc-th-to-en") {
      renderMcThToEn(stage, ex);
      actionBtn.hidden = true;
    } else if (ex.type === "match") {
      renderMatchExercise(stage, ex);
      actionBtn.hidden = true;
    } else if (ex.type === "pic-match") {
      renderPicMatchExercise(stage, ex);
      actionBtn.hidden = true;
    } else if (ex.type === "sentence") {
      renderSentenceExercise(stage, ex);
      $("lessonFooter").hidden = false;
      actionBtn.textContent = "ตรวจคำตอบ";
      actionBtn.disabled = true;
      actionBtn.hidden = false;
    } else if (ex.type === "free-write") {
      renderFreeWriteExercise(stage, ex);
      $("lessonFooter").hidden = false;
      actionBtn.textContent = "ตรวจคำตอบ";
      actionBtn.disabled = true;
      actionBtn.hidden = false;
    } else if (ex.type === "spell") {
      renderSpellExercise(stage, ex);
      $("lessonFooter").hidden = false;
      actionBtn.textContent = "ตรวจคำตอบ";
      actionBtn.disabled = true;
      actionBtn.hidden = false;
      AUDIO.speakEnglish(ex.word.word, false);
    } else if (ex.type === "speak") {
      renderSpeakExercise(stage, ex);
      actionBtn.hidden = true;
      AUDIO.speakEnglish(ex.word.word, false);
    } else if (ex.type === "cloze") {
      renderClozeExercise(stage, ex);
      actionBtn.hidden = true;
    }
    if (promptLabel && stage) {
      stage.insertAdjacentHTML("afterbegin", promptLabel);
    }
  }

  function renderClozeExercise(stage, ex) {
    var w = ex.word;
    stage.innerHTML =
      '<div class="exercise-prompt-label">เติมคำศัพท์ลงในประโยคจริง (Context Cloze)</div>' +
      '<h2 class="exercise-title">เลือกคำศัพท์ที่เหมาะกับประโยคนี้ที่สุด:</h2>' +
      '<div class="word-showcase">' +
      '<div class="cloze-sentence-en">' + escapeHtml(ex.blankSentence) + "</div>" +
      (ex.blankPinyin ? '<div class="word-showcase-pinyin">' + formatPinyinHtml(ex.blankPinyin) + "</div>" : "") +
      '<p class="grammar-q-th" style="margin:6px 0 10px;">แปลว่า: "' + escapeHtml(ex.sentenceTh) + '"</p>' +
      '<div class="word-showcase-audio"><button type="button" class="btn btn-outline btn-xs" id="btnClozeSpeak" hidden>🔊 ฟังเสียงประโยคเต็ม</button></div>' +
      "</div>" +
      '<div class="options-grid" id="mcOptionsGrid"></div>';

    if ($("btnClozeSpeak")) {
      $("btnClozeSpeak").addEventListener("click", function () {
        AUDIO.speakEnglish(ex.fullSentence, false);
      });
    }

    var grid = $("mcOptionsGrid");
    (ex.options || []).forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card option-card-en";
      btn.setAttribute("data-opt-id", opt.id);
      btn.innerHTML =
        '<span class="option-key">' + (idx + 1) + "</span>" +
        '<span class="option-text-stack">' +
        '<span class="option-word-en">' + escapeHtml(opt.word) + "</span>" +
        (opt.pinyin ? '<span class="option-pinyin-sub">' + formatPinyinHtml(opt.pinyin) + "</span>" : "") +
        (!state.hidePhonetics && opt.phoneticTh ? '<span class="option-phonetic-sub">' + escapeHtml(opt.phoneticTh) + "</span>" : "") +
        "</span>";
      btn.addEventListener("click", function () {
        if (currentLesson.checked) return;
        currentLesson.selection = opt.id;
        grid.querySelectorAll(".option-card").forEach(function (c) {
          c.classList.toggle("is-selected", c === btn);
        });
        checkExerciseAnswer(ex);
      });
      grid.appendChild(btn);
    });
  }

  function renderIntroExercise(stage, ex) {
    var w = ex.word;
    var alreadyMastered = state.masteredIds.indexOf(w.id) !== -1;
    var isBookmarked = (state.bookmarkedIds || []).indexOf(w.id) !== -1;

    var introImgHtml = "";
    if (PICCARDS && typeof PICCARDS.getExactCardSvg === "function") {
      var exactSvg = PICCARDS.getExactCardSvg(w);
      if (exactSvg) {
        introImgHtml = '<div class="intro-pic-wrap">' + exactSvg + "</div>";
      }
    }

    stage.innerHTML =
      '<div class="exercise-prompt-label">' +
      (alreadyMastered ? "คำศัพท์ที่เคยจำได้แล้ว • ทบทวนบริบทใหม่" : "คำศัพท์ใหม่ในบทนี้") +
      "</div>" +
      '<h2 class="exercise-title">' +
      (alreadyMastered
        ? "คำนี้คุณเคยจำได้แล้ว ลองดูตัวอย่างการใช้ในหมวดนี้"
        : (introImgHtml ? "ลองดูภาพ ฟังเสียง และจำความหมายของคำนี้" : "ลองฟังเสียงและจำความหมายของคำนี้")) +
      "</h2>" +
      '<div class="word-showcase' + (introImgHtml ? " intro-has-pic" : "") + '">' +
      introImgHtml +
      '<div class="word-showcase-en">' + formatPhonicsWordHtml(w.word) + "</div>" +
      (w.pinyin ? '<div class="word-showcase-pinyin">' + formatPinyinHtml(w.pinyin) + "</div>" : "") +
      '<div class="phonics-legend">' +
      (w.pinyin
        ? "สีพินอิน: เสียง 1 (สามัญเข้ม) • 2 (จัตวา) • 3 (เอกต่ำ) • 4 (โทตก)"
        : "สีเขียว = สระ (A E I O U) • สีจาง = ตัวใบ้ไม่ออกเสียง") +
      "</div>" +
      '<div class="word-showcase-phonetic">' +
      (state.hidePhonetics ? "ซ่อนคำอ่านไทยอยู่" : "คำอ่าน: " + w.phoneticTh) +
      " • ความหมาย: " + w.meaningTh + "</div>" +
      '<div class="word-showcase-audio" id="introAudioBtns"></div>' +
      "</div>" +
      '<div class="vocab-example">' +
      (currentLesson && currentLesson.unit && currentLesson.unit.title
        ? '<div class="intro-situation-pill">กรณีที่ใช้: ' + currentLesson.unit.title + " (" + w.pos + ")</div>"
        : "") +
      "<strong>ตัวอย่าง:</strong> " +
      w.exampleEn +
      (w.examplePinyin ? ' <span class="vocab-pinyin" style="display:inline-block;">[' + escapeHtml(w.examplePinyin) + "]</span>" : "") +
      " (" +
      w.exampleTh +
      ")" +
      (function () {
        var tipTxt = String(getWordDialectTip(w, state.assistantLang) || w.tip || "").trim();
        return tipTxt ? ("<br><strong>" + escapeHtml(getCharName()) + "แนะนำ:</strong> " + escapeHtml(tipTxt)) : "";
      })() +
      "</div>";

    var audioRow = $("introAudioBtns");
    var b1 = document.createElement("button");
    b1.type = "button";
    b1.className = "btn btn-secondary btn-sm";
    b1.textContent = "ฟังเสียงปกติ";
    b1.addEventListener("click", function () {
      AUDIO.speakEnglish(w.word, false);
    });

    var b2 = document.createElement("button");
    b2.type = "button";
    b2.className = "btn btn-outline btn-sm";
    b2.textContent = "ฟังแบบช้าๆ";
    b2.addEventListener("click", function () {
      AUDIO.speakEnglish(w.word, true);
    });

    var bBookmark = document.createElement("button");
    bBookmark.type = "button";
    bBookmark.className = "btn btn-outline btn-sm bookmark-toggle-btn" + (isBookmarked ? " is-saved" : "");
    bBookmark.textContent = isBookmarked ? "★ ปักหมุดแล้ว" : "☆ ปักหมุดคำยาก";
    bBookmark.addEventListener("click", function () {
      var saved = toggleWordBookmark(w.id);
      bBookmark.classList.toggle("is-saved", saved);
      bBookmark.textContent = saved ? "★ ปักหมุดแล้ว" : "☆ ปักหมุดคำยาก";
    });

    audioRow.appendChild(b1);
    audioRow.appendChild(b2);
    audioRow.appendChild(bBookmark);
  }

  function renderMcEnToTh(stage, ex) {
    var w = ex.word;
    stage.innerHTML =
      '<div class="exercise-prompt-label">เลือกคำแปลภาษาไทยที่ถูกต้อง</div>' +
      '<h2 class="exercise-title">คำนี้แปลว่าอะไร?</h2>' +
      '<div class="word-showcase">' +
      '<div class="word-showcase-en">' + w.word + "</div>" +
      (w.pinyin ? '<div class="word-showcase-pinyin">' + formatPinyinHtml(w.pinyin) + "</div>" : "") +
      '<div class="word-showcase-phonetic">' + (state.hidePhonetics ? "ฝึกอ่านคำนี้ด้วยตัวเอง" : "คำอ่าน: " + w.phoneticTh) + "</div>" +
      '<div class="word-showcase-audio" id="mcAudioRow"></div>' +
      "</div>" +
      '<div class="options-grid" id="mcOptionsGrid"></div>';

    var b1 = document.createElement("button");
    b1.type = "button";
    b1.className = "btn btn-secondary btn-sm";
    b1.textContent = "ฟังเสียงคำนี้";
    b1.addEventListener("click", function () {
      AUDIO.speakEnglish(w.word, false);
    });
    $("mcAudioRow").appendChild(b1);

    var grid = $("mcOptionsGrid");
    var choiceLabels = buildChoiceLabelMap(ex.options);
    ex.options.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      btn.setAttribute("data-opt-id", opt.id);
      btn.innerHTML =
        '<span class="option-key">' + (idx + 1) + "</span>" +
        "<span>" + escapeHtml(choiceLabels[idx]) + "</span>";
      btn.addEventListener("click", function () {
        if (currentLesson.checked) return;
        currentLesson.selection = opt.id;
        grid.querySelectorAll(".option-card").forEach(function (c) {
          c.classList.toggle("is-selected", c === btn);
        });
        checkExerciseAnswer(ex);
      });
      grid.appendChild(btn);
    });
  }

  function renderMcThToEn(stage, ex) {
    var w = ex.word;
    var targetLangLabel = isChineseCourse() ? "ภาษาจีน" : "ภาษาอังกฤษ";
    stage.innerHTML =
      '<div class="exercise-prompt-label">เลือกคำศัพท์' + targetLangLabel + 'ที่ตรงกับความหมาย (กดรูปลำโพงเพื่อฟังเสียงก่อนได้)</div>' +
      '<h2 class="exercise-title">"' + escapeHtml(w.meaningTh) + '" ' + targetLangLabel + 'คือคำไหน?</h2>' +
      '<div class="options-grid" id="mcOptionsGrid"></div>';

    var grid = $("mcOptionsGrid");
    ex.options.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card option-card-en";
      btn.setAttribute("data-opt-id", opt.id);
      btn.innerHTML =
        '<span class="option-key">' + (idx + 1) + "</span>" +
        '<span class="option-text-stack">' +
        '<span class="option-word-en">' + escapeHtml(opt.word) + "</span>" +
        (opt.pinyin ? '<span class="option-pinyin-sub">' + formatPinyinHtml(opt.pinyin) + "</span>" : "") +
        (!state.hidePhonetics && opt.phoneticTh
          ? '<span class="option-phonetic-sub">' + escapeHtml(opt.phoneticTh) + "</span>"
          : "") +
        "</span>" +
        '<span class="option-speak-mini" role="button" tabindex="0" aria-label="ฟังเสียง ' + escapeHtml(opt.word) + '" title="ฟังเสียง">' +
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>' +
        "</span>";
      var miniSpk = btn.querySelector(".option-speak-mini");
      if (miniSpk) {
        miniSpk.addEventListener("click", function (ev) {
          ev.stopPropagation();
          AUDIO.speakEnglish(opt.word, false);
        });
      }
      btn.addEventListener("click", function () {
        if (currentLesson.checked) return;
        currentLesson.selection = opt.id;
        grid.querySelectorAll(".option-card").forEach(function (c) {
          c.classList.toggle("is-selected", c === btn);
        });
        checkExerciseAnswer(ex);
      });
      grid.appendChild(btn);
    });
  }

  function renderMatchExercise(stage, ex) {
    var leftItems = shuffle(ex.pairs);
    var rightItems = shuffle(ex.pairs);

    currentLesson.matchState = {
      selectedLeft: null,
      selectedRight: null,
      matchedIds: [],
      mistakes: 0
    };

    stage.innerHTML =
      '<div class="exercise-prompt-label">แตะจับคู่คำศัพท์' + (isChineseCourse() ? "ภาษาจีน" : "ภาษาอังกฤษ") + 'กับคำแปลไทย</div>' +
      '<h2 class="exercise-title">จับคู่คำศัพท์ให้ครบทั้ง ' + ex.pairs.length + ' คู่</h2>' +
      '<div class="match-columns">' +
      '<div class="match-col" id="matchLeftCol"></div>' +
      '<div class="match-col" id="matchRightCol"></div>' +
      "</div>";

    var leftCol = $("matchLeftCol");
    var rightCol = $("matchRightCol");

    leftItems.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-tile";
      btn.innerHTML = item.pinyin
        ? '<span style="display:block;font-weight:800;">' + escapeHtml(item.word) + '</span><span class="option-pinyin-sub">' + formatPinyinHtml(item.pinyin) + "</span>"
        : escapeHtml(item.word);
      btn.setAttribute("data-id", item.id);
      btn.addEventListener("click", function () {
        if (currentLesson.matchState.matchedIds.indexOf(item.id) !== -1) return;
        AUDIO.speakEnglish(item.word, false);
        currentLesson.matchState.selectedLeft = item.id;
        leftCol.querySelectorAll(".match-tile").forEach(function (t) {
          t.classList.toggle("is-selected", t === btn);
        });
        checkMatchPair(ex);
      });
      leftCol.appendChild(btn);
    });

    rightItems.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-tile";
      btn.textContent = item.meaningTh;
      btn.setAttribute("data-id", item.id);
      btn.addEventListener("click", function () {
        if (currentLesson.matchState.matchedIds.indexOf(item.id) !== -1) return;
        AUDIO.playPop();
        currentLesson.matchState.selectedRight = item.id;
        rightCol.querySelectorAll(".match-tile").forEach(function (t) {
          t.classList.toggle("is-selected", t === btn);
        });
        checkMatchPair(ex);
      });
      rightCol.appendChild(btn);
    });
  }

  function getCategoryMiniGamePool(cat, activeLvl) {
    var levelWords = getCategoryLevelWords(cat, activeLvl.id);
    var allCatWords = getCategoryAllWords(cat);
    var basePool = levelWords.length >= 6 ? levelWords : allCatWords;
    if (unitGameWordScope === "all") {
      return { pool: basePool, allCatWords: allCatWords };
    }
    var learnedIds = {};
    (state.masteredIds || []).forEach(function (id) { learnedIds[id] = true; });
    var chapters = getLevelChapters(cat, activeLvl.id);
    chapters.forEach(function (ch) {
      var chStarted = ch.lessons.some(function (m) {
        return state.completedLessons.indexOf(m.id) !== -1;
      });
      if (chStarted) {
        (ch.words || []).forEach(function (w) { learnedIds[w.id] = true; });
      }
    });
    var scoped = basePool.filter(function (w) { return Boolean(learnedIds[w.id]); });
    if (scoped.length < 8) {
      var ch1 = (chapters[0] && chapters[0].words) || basePool.slice(0, 8);
      ch1.forEach(function (w) {
        if (!learnedIds[w.id]) {
          learnedIds[w.id] = true;
          scoped.push(w);
        }
      });
    }
    if (scoped.length < 6) {
      scoped = basePool.slice(0, Math.min(8, basePool.length));
    }
    return { pool: scoped, allCatWords: allCatWords };
  }

  function renderUnitGamesArcade(cat, activeLvl) {
    var grid = $("unitGamesGrid");
    if (!grid || !MINIGAMES || !Array.isArray(MINIGAMES.GAMES)) return;
    var toggle = $("unitGamesScopeToggle");
    if (toggle) {
      toggle.querySelectorAll(".scope-pill").forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-scope") === unitGameWordScope);
      });
    }
    if ($("unitGamesSub")) {
      var scopeNote = unitGameWordScope === "learned"
        ? "ดึงจากคำที่เรียนแล้วและบทที่ 1"
        : "สุ่มจากทุกคำในระดับนี้";
      $("unitGamesSub").textContent =
        "ระดับ" + activeLvl.name + " · " + scopeNote + " (ไม่เสียหัวใจ)";
    }
    grid.innerHTML = "";
    MINIGAMES.GAMES.forEach(function (g) {
      var best = MINIGAMES.getBest(g.id, cat.id);
      var bestLabel = "";
      if (typeof best === "number") {
        bestLabel = g.id === "memory"
          ? "สถิติ: " + best + " ครั้ง"
          : (g.id === "hangman" ? "สถิติ: " + best + " คำ" : "สูงสุด: " + best);
      }

      var card = document.createElement("button");
      card.type = "button";
      card.className = "unit-game-card";
      card.setAttribute("data-game-id", g.id);
      card.innerHTML =
        '<div class="unit-game-card-top">' +
        '<span class="unit-game-icon" style="color:' + g.accent + ";background:" + g.accentBg + ';" aria-hidden="true">' + g.icon + "</span>" +
        '<span class="unit-game-xp">' + escapeHtml(g.xpLabel) + "</span>" +
        "</div>" +
        '<strong class="unit-game-name">' + escapeHtml(g.title) + "</strong>" +
        '<span class="unit-game-desc">' + escapeHtml(g.shortDesc) + "</span>" +
        (bestLabel ? '<span class="unit-game-best">' + escapeHtml(bestLabel) + "</span>" : "");

      card.addEventListener("click", function () {
        if (g.id === "picmatch") {
          startCategoryPicMatch(currentUnitIndex, currentLevelId);
        } else {
          startCategoryMiniGame(g.id, currentUnitIndex, currentLevelId);
        }
      });
      grid.appendChild(card);
    });
  }

  function startCategoryMiniGame(gameId, unitIdx, levelId) {
    if (!MINIGAMES) return;
    var cat = (DATA.categories || [])[unitIdx];
    if (!cat) return;
    var activeLvl = getLevelMeta(levelId || currentLevelId);
    var resPool = getCategoryMiniGamePool(cat, activeLvl);
    var pool = resPool.pool;
    var allCatWords = resPool.allCatWords;
    if (pool.length < 4) return;

    switchView("minigame");
    MINIGAMES.start(gameId, {
      cat: cat,
      level: activeLvl,
      words: pool,
      allCatWords: allCatWords,
      hidePhonetics: Boolean(state.hidePhonetics),
      onReact: function (mood, eventKey) {
        var line = ASSISTANT.getReaction ? ASSISTANT.getReaction(eventKey, state.assistantLang) : "";
        setMiniGameCompanion(mood, line);
      },
      onComplete: function (res) {
        var earned = res && res.xp ? res.xp : 0;
        if (earned > 0) {
          addEarnedXp(earned);
          saveState(true);
          updateHud();
        } else {
          saveState(true);
        }
        if (window.BAKLAE_ADMIN) {
          window.BAKLAE_ADMIN.recordStagePlay({
            stageId: cat.id + "-" + activeLvl.id + "-" + gameId,
            stageTitle: cat.title + " • " + (res.gameTitle || gameId) + " (" + activeLvl.name + ")",
            stageType: "minigame",
            passed: Boolean(res.passed),
            accuracy: typeof res.accuracy === "number" ? res.accuracy : 100,
            xp: earned
          }, state);
        }
      },
      onExit: function () {
        openUnitDetail(currentUnitIndex);
      }
    });
  }

  function startCategoryPicMatch(unitIdx, levelId) {
    var cat = (DATA.categories || [])[unitIdx];
    if (!cat) return;
    var activeLvl = getLevelMeta(levelId || currentLevelId);
    var pool = getCategoryMiniGamePool(cat, activeLvl).pool;
    if (pool.length < 2) return;

    var picked = PICCARDS && typeof PICCARDS.pickVisualPairs === "function"
      ? PICCARDS.pickVisualPairs(pool, Math.min(8, pool.length), cat.id)
      : shuffle(pool).slice(0, Math.min(8, pool.length));

    var rounds = [];
    if (picked.length >= 8) {
      rounds.push({ type: "pic-match", pairs: shuffle(picked.slice(0, 4)), catId: cat.id, roundNum: 1, totalRounds: 2 });
      rounds.push({ type: "pic-match", pairs: shuffle(picked.slice(4, 8)), catId: cat.id, roundNum: 2, totalRounds: 2 });
    } else {
      rounds.push({ type: "pic-match", pairs: shuffle(picked.slice(0, Math.min(4, picked.length))), catId: cat.id, roundNum: 1, totalRounds: 1 });
    }

    startLesson(cat, {
      id: cat.id + "-" + activeLvl.id + "-picmatch",
      num: "จับคู่รูป",
      label: "เกมการ์ดจับคู่รูปกับคำศัพท์ (" + activeLvl.name + ")",
      levelId: activeLvl.id,
      isPicMatchGame: true,
      customExercises: rounds
    });
  }

  function renderPicMatchExercise(stage, ex) {
    var leftItems = shuffle(ex.pairs);
    var rightItems = shuffle(ex.pairs);
    var catId = ex.catId || (currentLesson && currentLesson.unit ? currentLesson.unit.id : "");
    var roundBadge = ex.totalRounds && ex.totalRounds > 1
      ? " (รอบที่ " + ex.roundNum + "/" + ex.totalRounds + ")"
      : "";

    currentLesson.matchState = {
      selectedLeft: null,
      selectedRight: null,
      matchedIds: [],
      mistakes: 0
    };

    stage.innerHTML =
      '<div class="pic-match-head">' +
      '<div>' +
      '<div class="exercise-prompt-label">เกมการ์ดจับคู่รูปภาพกับคำศัพท์' + (isChineseCourse() ? "ภาษาจีน" : "ภาษาอังกฤษ") + roundBadge + "</div>" +
      '<h2 class="exercise-title">แตะการ์ดรูปภาพแล้วจับคู่กับคำศัพท์ให้ครบ ' + ex.pairs.length + " คู่</h2>" +
      "</div>" +
      '<span class="pic-match-counter" id="picMatchCounter">จับคู่แล้ว 0 / ' + ex.pairs.length + " คู่</span>" +
      "</div>" +
      '<div class="pic-match-columns">' +
      '<div class="pic-match-col" id="matchLeftCol"></div>' +
      '<div class="pic-match-col" id="matchRightCol"></div>' +
      "</div>";

    var leftCol = $("matchLeftCol");
    var rightCol = $("matchRightCol");
    var roundSvgs = PICCARDS && typeof PICCARDS.buildRoundSvgs === "function"
      ? PICCARDS.buildRoundSvgs(ex.pairs, catId)
      : {};

    leftItems.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-tile pic-card-btn";
      btn.setAttribute("data-id", item.id);
      btn.setAttribute("aria-label", item.meaningTh || item.word);
      var svgHtml = roundSvgs[item.id] || (PICCARDS && typeof PICCARDS.getCardSvg === "function"
        ? PICCARDS.getCardSvg(item, catId)
        : "");
      btn.innerHTML =
        '<div class="pic-card-svg">' + svgHtml + "</div>" +
        '<div class="pic-card-caption">' + escapeHtml(item.meaningTh || "") + "</div>";
      btn.addEventListener("click", function () {
        if (currentLesson.matchState.matchedIds.indexOf(item.id) !== -1) return;
        AUDIO.playPop();
        if (currentLesson.matchState.selectedLeft === item.id) {
          btn.classList.remove("is-selected");
          currentLesson.matchState.selectedLeft = null;
          return;
        }
        leftCol.querySelectorAll(".match-tile").forEach(function (b) {
          b.classList.remove("is-selected");
        });
        btn.classList.add("is-selected");
        currentLesson.matchState.selectedLeft = item.id;
        checkMatchPair(ex);
      });
      leftCol.appendChild(btn);
    });

    rightItems.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-tile pic-word-btn";
      btn.setAttribute("data-id", item.id);
      btn.innerHTML =
        '<span class="pic-word-audio-badge" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
        '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
        '<path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>' +
        "</svg></span>" +
        '<span class="pic-word-main">' + escapeHtml(item.word) + "</span>" +
        (item.pinyin ? '<span class="option-pinyin-sub">' + formatPinyinHtml(item.pinyin) + "</span>" : "") +
        (!state.hidePhonetics && item.phoneticTh ? '<span class="pic-word-phonetic">' + escapeHtml(item.phoneticTh) + "</span>" : "");
      btn.addEventListener("click", function () {
        if (currentLesson.matchState.matchedIds.indexOf(item.id) !== -1) return;
        AUDIO.speakEnglish(item.word, false);
        if (currentLesson.matchState.selectedRight === item.id) {
          btn.classList.remove("is-selected");
          currentLesson.matchState.selectedRight = null;
          return;
        }
        rightCol.querySelectorAll(".match-tile").forEach(function (b) {
          b.classList.remove("is-selected");
        });
        btn.classList.add("is-selected");
        currentLesson.matchState.selectedRight = item.id;
        checkMatchPair(ex);
      });
      rightCol.appendChild(btn);
    });
  }

  function checkMatchPair(ex) {
    var ms = currentLesson.matchState;
    if (!ms.selectedLeft || !ms.selectedRight) return;

    var leftBtn = document.querySelector('#matchLeftCol [data-id="' + ms.selectedLeft + '"]');
    var rightBtn = document.querySelector('#matchRightCol [data-id="' + ms.selectedRight + '"]');

    if (ms.selectedLeft === ms.selectedRight) {
      AUDIO.playCorrect();
      ms.matchedIds.push(ms.selectedLeft);
      leftBtn.classList.remove("is-selected");
      rightBtn.classList.remove("is-selected");
      leftBtn.classList.add("is-matched");
      rightBtn.classList.add("is-matched");
      ms.selectedLeft = null;
      ms.selectedRight = null;
      if ($("picMatchCounter")) {
        $("picMatchCounter").textContent = "จับคู่แล้ว " + ms.matchedIds.length + " / " + ex.pairs.length + " คู่";
      }
      if (ms.matchedIds.length < ex.pairs.length) {
        setLessonMood(ms.matchedIds.length >= 3 ? "fire" : "smug");
        var hitQ = ASSISTANT.getReaction ? ASSISTANT.getReaction("minigameHit", state.assistantLang) : "";
        if (hitQ) $("lessonAssistantMsg").textContent = withCharName(hitQ);
      }

      if (ms.matchedIds.length === ex.pairs.length) {
        currentLesson.checked = true;
        currentLesson.gradableCount += 1;
        if (ms.mistakes === 0) {
          currentLesson.correctCount += 1;
          currentLesson.combo += 1;
          if (currentLesson.combo > currentLesson.maxCombo) {
            currentLesson.maxCombo = currentLesson.combo;
          }
          if (currentLesson.combo > state.dailyMetrics.maxComboToday) {
            state.dailyMetrics.maxComboToday = currentLesson.combo;
          }
        } else {
          currentLesson.combo = 0;
        }
        updateComboUi();
        ex.pairs.forEach(function (p) {
          markWordMastered(p);
          recordSrsReview(p.id, ms.mistakes === 0);
        });
        saveState();
        var dlg = ASSISTANT.dialogue[state.assistantLang];
        var praise = ms.mistakes === 0
          ? ASSISTANT.pickRandom(dlg.correct)
          : tDialect({
            th: "จับคู่ครบแล้วครับ พลาดไป " + ms.mistakes + " ครั้ง สู้ต่อไปนะ!",
            isan: "จับคู่ครบแล้วเด้อ พลาดไป " + ms.mistakes + " เทื่อ บ่เป็นหยัง สู้ต่อ!",
            north: "จับคู่ครบแล้วเน้อ พลาดไป " + ms.mistakes + " กำ บ่เป๋นหยัง สู้ต่อ!",
            south: "จับคู่ครบแล้วนะ พลาดไป " + ms.mistakes + " ที ไม่พรือ สู้ต่อ!"
          });
        setLessonMood(ms.mistakes === 0 ? "fire" : "cheer");
        $("lessonAssistantMsg").textContent = praise;
        $("lessonFooter").hidden = false;
        $("lessonFooter").className = "lesson-footer " + (ms.mistakes === 0 ? "is-correct" : "is-wrong");
        $("feedbackBanner").hidden = false;
        $("feedbackIcon").textContent = ms.mistakes === 0 ? "✓" : "!";
        $("feedbackTitle").textContent = ms.mistakes === 0
          ? tDialect({
            th: "จับคู่ครบถูกต้องทั้งหมด!",
            isan: "จับคู่ครบถืกเบิดเลย!",
            north: "จับคู่ครบถูกหมดเลยเน้อ!",
            south: "จับคู่ครบถูกหมดเลยนะ!"
          })
          : "จับคู่ครบแล้ว (พลาด " + ms.mistakes + " ครั้ง)";
        $("feedbackDetail").textContent = "";
        $("btnLessonAction").hidden = false;
        $("btnLessonAction").textContent =
          currentLesson.index === currentLesson.exercises.length - 1
            ? "ดูสรุปผล"
            : "ไปข้อถัดไป";
        $("btnLessonAction").disabled = false;
        AUDIO.speakThai(praise, 300);
      }
    } else {
      AUDIO.playWrong();
      ms.mistakes += 1;
      currentLesson.combo = 0;
      updateComboUi();
      if (state.mistakeIds.indexOf(ms.selectedLeft) === -1) {
        state.mistakeIds.push(ms.selectedLeft);
      }
      var isPracticeMatch = Boolean(currentLesson.meta.isMistakeReview || currentLesson.meta.isSrsReview || currentLesson.meta.isPicMatchGame || currentLesson.meta.isDailyPlan);
      if (!isPracticeMatch) {
        consumeHeart();
      }
      setLessonMood(ms.mistakes >= 2 ? "facepalm" : "shock");
      var matchMissQ = ASSISTANT.getReaction
        ? ASSISTANT.getReaction(ms.mistakes >= 2 ? "wrongStreak" : "wrongFirst", state.assistantLang)
        : "";
      if (matchMissQ) $("lessonAssistantMsg").textContent = withCharName(matchMissQ);
      saveState();
      updateHud();

      leftBtn.classList.add("is-error");
      rightBtn.classList.add("is-error");
      ms.selectedLeft = null;
      ms.selectedRight = null;
      if ($("picMatchCounter")) {
        $("picMatchCounter").textContent = "จับคู่แล้ว " + ms.matchedIds.length + " / " + ex.pairs.length + " คู่";
      }
      setTimeout(function () {
        leftBtn.classList.remove("is-error", "is-selected");
        rightBtn.classList.remove("is-error", "is-selected");
      }, 420);

      if (!isPracticeMatch && state.hearts <= 0) {
        currentLesson.checked = true;
        currentLesson.outOfHearts = true;
        var outMsg = state.assistantLang === "isan"
          ? "หัวใจเบิดแล้วเด้อ! ออกไปเติมหัวใจก่อนแล้วค่อยมาลุยใหม่"
          : "หัวใจหมดแล้วครับ! ออกไปเติมหัวใจก่อนแล้วค่อยมาลุยใหม่นะ";
        setLessonMood("cry");
        $("lessonAssistantMsg").textContent = outMsg;
        $("lessonFooter").hidden = false;
        $("lessonFooter").className = "lesson-footer is-wrong";
        $("feedbackBanner").hidden = false;
        $("feedbackIcon").textContent = "!";
        $("feedbackTitle").textContent = "หัวใจหมดแล้ว!";
        $("feedbackDetail").textContent = outMsg;
        $("btnLessonAction").hidden = false;
        $("btnLessonAction").disabled = false;
        $("btnLessonAction").textContent = "ออกจากด่าน (ไปเติมหัวใจ)";
        AUDIO.speakThai(outMsg, 120);
      }
    }
  }

  function renderSpellExercise(stage, ex) {
    var w = ex.word;
    var isZhSpell = Boolean(hasChineseChars(w.word) && w.pinyin);
    var spellSource = isZhSpell
      ? stripPinyinTones(w.pinyin).replace(/[^a-zA-Z]/g, "").toUpperCase()
      : w.word.toUpperCase();
    var letters = spellSource.split("").map(function (ch, idx) {
      return { id: idx, ch: ch, used: false };
    });

    currentLesson.spellBank = shuffle(letters);
    currentLesson.spellPlaced = [];
    currentLesson.spellTarget = spellSource;

    stage.innerHTML =
      '<div class="exercise-prompt-label">' +
      (isZhSpell ? "เรียงตัวอักษรพินอิน (Pinyin) ให้ถูกต้อง" : "เรียงตัวอักษรให้เป็นคำศัพท์ที่ถูกต้อง") +
      "</div>" +
      '<h2 class="exercise-title">' +
      (isZhSpell
        ? 'คำว่า "' + escapeHtml(w.word) + '" (' + escapeHtml(w.meaningTh) + ") เขียนพินอินอย่างไร?"
        : 'คำว่า "' + escapeHtml(w.meaningTh) + '" สะกดอย่างไร?') +
      "</h2>" +
      '<div class="word-showcase-audio" id="spellAudioRow" style="margin-bottom:14px;"></div>' +
      '<div class="spell-answer-slots" id="spellSlots"></div>' +
      '<div class="spell-bank" id="spellBank"></div>';

    var listenBtn = document.createElement("button");
    listenBtn.type = "button";
    listenBtn.className = "btn btn-secondary btn-sm";
    listenBtn.textContent = (!state.hidePhonetics && w.phoneticTh)
      ? "ฟังเสียงคำใบ้ (" + w.phoneticTh + ")"
      : "ฟังเสียงคำใบ้";
    listenBtn.addEventListener("click", function () {
      AUDIO.speakEnglish(w.word, true);
    });
    $("spellAudioRow").appendChild(listenBtn);

    renderSpellTiles();
  }

  function renderSpellTiles() {
    var slots = $("spellSlots");
    var bank = $("spellBank");
    slots.innerHTML = "";
    bank.innerHTML = "";

    if (currentLesson.spellPlaced.length === 0) {
      slots.innerHTML = '<span class="muted">แตะตัวอักษรด้านล่างเพื่อเรียงคำ</span>';
    } else {
      currentLesson.spellPlaced.forEach(function (tileObj, slotIdx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "letter-tile is-placed";
        btn.textContent = tileObj.ch;
        btn.addEventListener("click", function () {
          if (currentLesson.checked) return;
          AUDIO.playPop();
          tileObj.used = false;
          currentLesson.spellPlaced.splice(slotIdx, 1);
          renderSpellTiles();
        });
        slots.appendChild(btn);
      });
    }

    currentLesson.spellBank.forEach(function (tileObj) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "letter-tile";
      if (tileObj.used) btn.classList.add("is-used");
      btn.disabled = tileObj.used;
      btn.textContent = tileObj.ch;
      btn.addEventListener("click", function () {
        if (currentLesson.checked || tileObj.used) return;
        AUDIO.playPop();
        tileObj.used = true;
        currentLesson.spellPlaced.push(tileObj);
        renderSpellTiles();
      });
      bank.appendChild(btn);
    });

    var actionBtn = $("btnLessonAction");
    if (actionBtn && !currentLesson.checked) {
      actionBtn.disabled = currentLesson.spellPlaced.length !== currentLesson.spellBank.length;
    }
  }

  function renderListenExercise(stage, ex) {
    var w = ex.word;
    stage.innerHTML =
      '<div class="exercise-prompt-label">ฝึกฟังเสียง' + (isChineseCourse() ? "ภาษาจีนกลาง" : "ภาษาอังกฤษ") + 'แล้วเลือกคำแปล</div>' +
      '<h2 class="exercise-title">คุณได้ยินคำว่าอะไร?</h2>' +
      '<div class="word-showcase">' +
      '<div class="word-showcase-phonetic" id="listenRevealText">กดฟังเสียงด้านล่าง (ซ่อนตัวหนังสือไว้ก่อน)</div>' +
      '<div class="word-showcase-audio" id="listenAudioRow"></div>' +
      "</div>" +
      '<div class="options-grid" id="mcOptionsGrid"></div>';

    var b1 = document.createElement("button");
    b1.type = "button";
    b1.className = "btn btn-secondary";
    b1.textContent = "ฟังเสียงปกติ";
    b1.addEventListener("click", function () {
      AUDIO.speakEnglish(w.word, false);
    });

    var b2 = document.createElement("button");
    b2.type = "button";
    b2.className = "btn btn-outline";
    b2.textContent = "ฟังแบบช้าๆ";
    b2.addEventListener("click", function () {
      AUDIO.speakEnglish(w.word, true);
    });

    $("listenAudioRow").appendChild(b1);
    $("listenAudioRow").appendChild(b2);

    var grid = $("mcOptionsGrid");
    var listenLabels = buildChoiceLabelMap(ex.options);
    ex.options.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      btn.setAttribute("data-opt-id", opt.id);
      btn.innerHTML =
        '<span class="option-key">' + (idx + 1) + "</span>" +
        "<span>" + escapeHtml(listenLabels[idx]) + "</span>";
      btn.addEventListener("click", function () {
        if (currentLesson.checked) return;
        currentLesson.selection = opt.id;
        grid.querySelectorAll(".option-card").forEach(function (c) {
          c.classList.toggle("is-selected", c === btn);
        });
        $("listenRevealText").textContent = w.word + " (อ่านว่า " + w.phoneticTh + ")";
        checkExerciseAnswer(ex);
      });
      grid.appendChild(btn);
    });
  }

  var COMMON_WORD_GLOSS = {
    i: "ฉัน", you: "คุณ", we: "พวกเรา", they: "พวกเขา", he: "เขา", she: "เธอ", it: "มัน",
    am: "เป็น/อยู่", is: "เป็น/อยู่", are: "เป็น/อยู่", was: "เคยเป็น", were: "เคยเป็น",
    do: "(ช่วยถาม/ทำ)", does: "(ช่วยถาม/ทำ)", did: "(อดีต/ช่วยถาม)", can: "สามารถ", will: "จะ",
    a: "หนึ่ง", an: "หนึ่ง", the: "(คำชี้เฉพาะ)", this: "นี้", that: "นั้น",
    my: "ของฉัน", your: "ของคุณ", our: "ของเรา", his: "ของเขา", her: "ของเธอ",
    to: "ถึง/เพื่อ", at: "ที่", in: "ใน", on: "บน", for: "สำหรับ", with: "กับ", from: "จาก",
    and: "และ", or: "หรือ", but: "แต่", not: "ไม่", no: "ไม่", yes: "ใช่", please: "กรุณา",
    want: "ต้องการ", need: "ต้อง", have: "มี", has: "มี", like: "ชอบ", go: "ไป", come: "มา",
    where: "ที่ไหน", what: "อะไร", when: "เมื่อไหร่", who: "ใคร", how: "อย่างไร", why: "ทำไม"
  };

  function lookupWordGloss(rawWord) {
    var clean = String(rawWord || "").toLowerCase().replace(/[^a-z']/g, "");
    if (!clean) return "";
    if (COMMON_WORD_GLOSS[clean]) return COMMON_WORD_GLOSS[clean];
    ensureWordCaches();
    var hit = _wordsByLowerCache && _wordsByLowerCache[clean];
    var wordObj = Array.isArray(hit) ? hit[0] : hit;
    if (wordObj && wordObj.meaningTh) {
      return wordObj.meaningTh.split("/")[0].trim();
    }
    return "";
  }

  function normalizeFreeWriteEn(str) {
    var s = String(str || "").toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[.,!?;:"()]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    var expansions = [
      [/\bi'm\b/g, "i am"], [/\byou're\b/g, "you are"], [/\bwe're\b/g, "we are"], [/\bthey're\b/g, "they are"],
      [/\bhe's\b/g, "he is"], [/\bshe's\b/g, "she is"], [/\bit's\b/g, "it is"], [/\bthat's\b/g, "that is"],
      [/\bwhat's\b/g, "what is"], [/\bwhere's\b/g, "where is"], [/\bthere's\b/g, "there is"],
      [/\bdon't\b/g, "do not"], [/\bdoesn't\b/g, "does not"], [/\bdidn't\b/g, "did not"],
      [/\bcan't\b/g, "cannot"], [/\bcan not\b/g, "cannot"], [/\bwon't\b/g, "will not"],
      [/\bisn't\b/g, "is not"], [/\baren't\b/g, "are not"], [/\bwasn't\b/g, "was not"], [/\bweren't\b/g, "were not"],
      [/\bhaven't\b/g, "have not"], [/\bhasn't\b/g, "has not"], [/\bi'll\b/g, "i will"], [/\bi'd\b/g, "i would"], [/\blet's\b/g, "let us"]
    ];
    expansions.forEach(function (pair) { s = s.replace(pair[0], pair[1]); });
    return s.replace(/\s+/g, " ").trim();
  }

  function editDistanceLevenshtein(a, b) {
    var m = a.length, n = b.length;
    if (Math.abs(m - n) > 4) return 99;
    var dp = [];
    for (var i = 0; i <= m; i++) dp[i] = [i];
    for (var j = 0; j <= n; j++) dp[0][j] = j;
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        dp[r][c] = a[r - 1] === b[c - 1]
          ? dp[r - 1][c - 1]
          : 1 + Math.min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1]);
      }
    }
    return dp[m][n];
  }

  function renderFreeWriteExercise(stage, ex) {
    var s = ex.sentence || {};
    var targetWords = Array.isArray(s.words) ? s.words : [];
    var targetText = targetWords.join(" ");
    var hintInitials = targetWords.map(function (w) {
      if (w.length <= 1) return w;
      return w.charAt(0) + "_".repeat(Math.min(4, w.length - 1));
    }).join(" ");
    currentLesson.freeWriteText = "";

    stage.innerHTML =
      '<div class="exercise-prompt-label">คิดและพิมพ์เองจากศูนย์ (ไม่พึ่งตัวเลือก!)</div>' +
      '<h2 class="exercise-title">ลองพิมพ์ประโยคนี้เป็นภาษาอังกฤษ:</h2>' +
      '<div class="free-write-card">' +
      '<p class="free-write-th">"' + escapeHtml(s.th || "") + '"</p>' +
      '<div class="free-write-input-wrap">' +
      '<input type="text" class="free-write-input" id="freeWriteInput" placeholder="พิมพ์ประโยคภาษาอังกฤษที่นี่ (เช่น I am...)" autocomplete="off" autocorrect="off" spellcheck="false" />' +
      '<button type="button" class="btn btn-outline btn-xs" id="btnFreeWriteHint">ดูคำใบ้ตัวอักษรแรก</button>' +
      "</div>" +
      '<p class="free-write-hint-line" id="freeWriteHintLine" hidden>ตัวช่วยเริ่มต้น: <code>' + escapeHtml(hintInitials) + "</code></p>" +
      "</div>";

    var inp = $("freeWriteInput");
    var hintBtn = $("btnFreeWriteHint");
    var hintLine = $("freeWriteHintLine");
    if (hintBtn && hintLine) {
      hintBtn.addEventListener("click", function () {
        hintLine.hidden = !hintLine.hidden;
        hintBtn.textContent = hintLine.hidden ? "ดูคำใบ้ตัวอักษรแรก" : "ซ่อนคำใบ้";
      });
    }
    if (inp) {
      inp.addEventListener("input", function () {
        currentLesson.freeWriteText = inp.value;
        $("btnLessonAction").disabled = inp.value.trim().length === 0;
      });
      inp.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" && !currentLesson.checked && inp.value.trim().length > 0) {
          ev.preventDefault();
          handleLessonAction();
        }
      });
      setTimeout(function () { try { inp.focus(); } catch (e) { } }, 60);
    }
    currentLesson._freeWriteTarget = targetText;
  }

  function renderSentenceExercise(stage, ex) {
    var s = ex.sentence;
    var pTokens = Array.isArray(s.pinyinTokens) ? s.pinyinTokens : [];
    var bankWords = s.words.concat(s.distractors || []).map(function (word, idx) {
      var py = idx < pTokens.length ? pTokens[idx] : lookupWordPinyin(word);
      return { id: idx, word: word, pinyin: py || "", used: false };
    });

    currentLesson.sentenceBank = shuffle(bankWords);
    currentLesson.sentencePlaced = [];

    var seenTokens = {};
    var glossItems = [];
    currentLesson.sentenceBank.forEach(function (t) {
      var key = String(t.word || "").toLowerCase();
      if (seenTokens[key]) return;
      var g = lookupWordGloss(t.word);
      if (g) {
        seenTokens[key] = true;
        glossItems.push({ word: t.word, pinyin: t.pinyin, gloss: g });
      }
    });

    var isZhSent = hasChineseChars((s.words || []).join(""));
    stage.innerHTML =
      '<div class="exercise-prompt-label">เรียงคำเป็นประโยคสั้นๆ ที่ใช้พูดจริง</div>' +
      '<h2 class="exercise-title">"' + escapeHtml(s.th) + '" พูดเป็น' + (isZhSent ? "ภาษาจีน" : "ภาษาอังกฤษ") + 'ว่าอย่างไร?</h2>' +
      (s.pattern
        ? '<div class="sentence-pattern-pill">โครงสร้าง: ' + escapeHtml(s.pattern) + "</div>"
        : "") +
      (glossItems.length
        ? '<div class="sentence-help-bar"><button type="button" class="btn btn-outline btn-xs" id="btnSentenceWordHelp">ตัวช่วย: แปลรายคำ</button></div>' +
        '<div class="sentence-gloss-row" id="sentenceGlossRow" hidden></div>'
        : "") +
      '<div class="spell-answer-slots" id="sentenceSlots"></div>' +
      '<div class="spell-bank" id="sentenceBank"></div>';

    if (glossItems.length && $("sentenceGlossRow") && $("btnSentenceWordHelp")) {
      $("sentenceGlossRow").innerHTML = glossItems.map(function (item) {
        return '<span class="sentence-word-gloss"><strong>' + escapeHtml(item.word) + "</strong>" +
          (item.pinyin ? " (" + escapeHtml(item.pinyin) + ")" : "") + " = " + escapeHtml(item.gloss) + "</span>";
      }).join("");
      $("btnSentenceWordHelp").addEventListener("click", function () {
        var row = $("sentenceGlossRow");
        row.hidden = !row.hidden;
        $("btnSentenceWordHelp").textContent = row.hidden ? "ตัวช่วย: แปลรายคำ" : "ซ่อนคำแปลรายคำ";
      });
    }

    renderSentenceTiles(ex);
  }

  function renderSentenceTiles(ex) {
    var slots = $("sentenceSlots");
    var bank = $("sentenceBank");
    if (!slots || !bank) return;
    slots.innerHTML = "";
    bank.innerHTML = "";

    if (currentLesson.sentencePlaced.length === 0) {
      slots.innerHTML = '<span class="muted">แตะการ์ดคำด้านล่างเพื่อเรียงประโยค</span>';
    } else {
      currentLesson.sentencePlaced.forEach(function (tileObj, slotIdx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sentence-tile is-placed";
        btn.innerHTML = tileObj.pinyin
          ? '<span>' + escapeHtml(tileObj.word) + '</span><span class="sentence-tile-pinyin">' + escapeHtml(tileObj.pinyin) + "</span>"
          : escapeHtml(tileObj.word);
        btn.addEventListener("click", function () {
          if (currentLesson.checked) return;
          AUDIO.playPop();
          tileObj.used = false;
          currentLesson.sentencePlaced.splice(slotIdx, 1);
          renderSentenceTiles(ex);
        });
        slots.appendChild(btn);
      });
    }

    currentLesson.sentenceBank.forEach(function (tileObj) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sentence-tile";
      if (tileObj.used) btn.classList.add("is-used");
      btn.disabled = tileObj.used;
      btn.innerHTML = tileObj.pinyin
        ? '<span>' + escapeHtml(tileObj.word) + '</span><span class="sentence-tile-pinyin">' + escapeHtml(tileObj.pinyin) + "</span>"
        : escapeHtml(tileObj.word);
      btn.addEventListener("click", function () {
        if (currentLesson.checked || tileObj.used) return;
        AUDIO.speakEnglish(tileObj.word, false);
        tileObj.used = true;
        currentLesson.sentencePlaced.push(tileObj);
        renderSentenceTiles(ex);
      });
      bank.appendChild(btn);
    });

    var actionBtn = $("btnLessonAction");
    if (actionBtn && !currentLesson.checked) {
      actionBtn.disabled = currentLesson.sentencePlaced.length === 0;
    }
  }

  function renderSpeakExercise(stage, ex) {
    var w = ex.word;
    var supported = AUDIO.isSpeechRecognitionSupported();
    var isZhWord = hasChineseChars(w.word);
    var targetClean = isZhWord
      ? w.word.replace(/[\s。！？，、.,!?]/g, "").trim()
      : w.word.toLowerCase().replace(/[^a-z\s]/g, "").trim();

    stage.innerHTML =
      '<div class="exercise-prompt-label">' + (isZhWord ? "ฝึกออกเสียงภาษาจีนใส่ไมค์" : "ฝึกออกเสียงภาษาอังกฤษใส่ไมค์") + "</div>" +
      '<h2 class="exercise-title">ลองออกเสียงคำนี้ให้บักแหล่ฟังหน่อย</h2>' +
      '<div class="word-showcase">' +
      '<div class="word-showcase-en">' + w.word + "</div>" +
      (w.pinyin ? '<div class="word-showcase-pinyin">' + formatPinyinHtml(w.pinyin) + "</div>" : "") +
      '<div class="word-showcase-phonetic">' +
      (state.hidePhonetics ? "ซ่อนคำอ่านไทยอยู่" : "คำอ่าน: " + escapeHtml(w.phoneticTh)) +
      " • แปลว่า: " + escapeHtml(w.meaningTh) + "</div>" +
      '<div class="word-showcase-audio" id="speakListenRow"></div>' +
      "</div>" +
      '<div class="mic-area">' +
      '<button type="button" class="mic-btn" id="btnMicSpeak">' +
      (supported ? "กดค้างหรือแตะแล้วพูดคำนี้" : "เบราว์เซอร์นี้ยังไม่รองรับไมโครโฟน") +
      "</button>" +
      '<div class="mic-status" id="micStatus">' +
      (supported ? "กดปุ่มด้านบนแล้วพูดคำว่า " + w.word : "กดปุ่มข้ามด้านล่างเพื่อไปข้อถัดไปได้เลย") +
      "</div>" +
      '<button type="button" class="btn btn-outline btn-sm" id="btnSkipSpeak">ข้ามข้อฝึกพูด (กรณีไม่มีไมค์)</button>' +
      "</div>";

    var listenBtn = document.createElement("button");
    listenBtn.type = "button";
    listenBtn.className = "btn btn-secondary btn-sm";
    listenBtn.textContent = "ฟังตัวอย่างก่อนพูด";
    listenBtn.addEventListener("click", function () {
      AUDIO.speakEnglish(w.word, true);
    });
    $("speakListenRow").appendChild(listenBtn);

    var micBtn = $("btnMicSpeak");
    var speakAttempts = 0;
    if (!supported) {
      micBtn.disabled = true;
    } else {
      micBtn.addEventListener("click", function () {
        if (currentLesson.checked) return;
        micBtn.classList.add("is-listening");
        micBtn.textContent = "กำลังฟังเสียงคุณ...";
        $("micStatus").textContent = "พูดคำว่า " + w.word + " ชัดๆ ได้เลยครับ";

        AUDIO.listenEnglishSpeech(
          function (alts) {
            micBtn.classList.remove("is-listening");
            var spoken = alts[0] || "";
            var matched = alts.some(function (a) {
              if (isZhWord) {
                var cleanZh = String(a || "").replace(/[\s。！？，、.,!?]/g, "").trim();
                if (!cleanZh) return false;
                if (cleanZh === targetClean) return true;
                if (cleanZh.indexOf(targetClean) !== -1 && cleanZh.length <= targetClean.length + 3) return true;
                return scoreSpokenWords(targetClean, cleanZh).pct >= 65;
              }
              var clean = a.toLowerCase().replace(/[^a-z\s]/g, "").trim();
              if (!clean) return false;
              if (clean === targetClean) return true;
              if (clean.split(/\s+/).indexOf(targetClean) !== -1) return true;
              return clean.length >= Math.ceil(targetClean.length * 0.7) && scoreSpokenWords(targetClean, clean).pct >= 75;
            });
            speakAttempts += 1;
            if (!matched && speakAttempts < 2) {
              micBtn.textContent = "กดลองพูดอีกครั้ง (ครั้งที่ 2)";
              $("micStatus").textContent = 'ได้ยินว่า: "' + spoken + '" ยังไม่ตรง ลองพูดใหม่อีกครั้งนะครับ';
              AUDIO.playWrong();
              return;
            }
            micBtn.textContent = "กดแล้วพูดคำนี้";
            $("micStatus").textContent = 'คุณพูดว่า: "' + spoken + '"';
            currentLesson.speakPassed = matched;
            currentLesson.speakHeard = spoken;
            checkExerciseAnswer(ex);
          },
          function (err) {
            micBtn.classList.remove("is-listening");
            micBtn.textContent = "กดลองพูดอีกครั้ง";
            $("micStatus").textContent =
              err === "not-allowed"
                ? "ยังไม่ได้อนุญาตไมโครโฟน กดปุ่มข้ามด้านล่างได้เลยครับ"
                : "ไม่ได้ยินเสียงชัดเจน ลองกดพูดใหม่หรือกดข้ามได้เลยครับ";
          }
        );
      });
    }

    $("btnSkipSpeak").addEventListener("click", function () {
      if (currentLesson.checked) return;
      currentLesson.checked = true;
      $("lessonAssistantMsg").textContent = tDialect({
        th: "ไม่เป็นไรครับ ข้ามข้อฝึกพูดไปต่อได้เลย!",
        isan: "บ่เป็นหยังเด้อ ข้ามไปข้อต่อไปได้เลย!",
        north: "บ่เป๋นหยังเน้อ ข้ามไปข้อต่อไปได้เลย!",
        south: "ไม่พรือนะ ข้ามไปข้อต่อไปได้เลย!"
      });
      $("lessonFooter").hidden = false;
      $("feedbackBanner").hidden = true;
      $("btnLessonAction").hidden = false;
      $("btnLessonAction").disabled = false;
      $("btnLessonAction").textContent =
        currentLesson.index === currentLesson.exercises.length - 1 ? "ดูสรุปผล" : "ไปข้อถัดไป";
    });
  }

  function handleLessonAction() {
    if (currentLesson && currentLesson.outOfHearts) {
      switchView("learn");
      var dlg = ASSISTANT.dialogue[state.assistantLang];
      $("heroSpeechText").textContent = dlg.noHearts;
      setHeroMood("oops");
      $("btnRefillHearts").hidden = false;
      return;
    }

    var ex = currentLesson.exercises[currentLesson.index];

    if (!currentLesson.checked) {
      checkExerciseAnswer(ex);
    } else {
      currentLesson.index += 1;
      if (currentLesson.index >= currentLesson.exercises.length) {
        finishLesson();
      } else {
        renderCurrentExercise();
      }
    }
  }

  function checkExerciseAnswer(ex) {
    var isCorrect = false;
    var correctLabel = "";
    var answerSpeechText = "";

    if (ex.type === "grammar-mc") {
      isCorrect = currentLesson.selection === ex.answer;
      var qStr = String(ex.q || "");
      var ansStr = String(ex.options[ex.answer] || "");
      var completedSent = qStr.indexOf("__") !== -1 ? qStr.replace(/_{2,}/, ansStr) : ansStr;
      var speechClean = completedSent.replace(/\([^)]*\)/g, "").trim();
      correctLabel = ex.options[ex.answer] + " — " + ex.explain;
      document.querySelectorAll("#mcOptionsGrid .option-card").forEach(function (card) {
        var idx = parseInt(card.getAttribute("data-opt-idx"), 10);
        if (idx === ex.answer) card.classList.add("is-correct");
        else if (idx === currentLesson.selection && !isCorrect) card.classList.add("is-wrong");
      });
      if (speechClean && /[A-Za-z\u4e00-\u9fff]/.test(speechClean)) {
        answerSpeechText = speechClean;
      }
    } else if (ex.type === "tinglish-fix") {
      isCorrect = currentLesson.selection === ex.answerIdx;
      correctLabel = ex.naturalEn + " — " + ex.whyTh;
      document.querySelectorAll("#mcOptionsGrid .option-card").forEach(function (card) {
        var idx = parseInt(card.getAttribute("data-opt-idx"), 10);
        if (idx === ex.answerIdx) card.classList.add("is-correct");
        else if (idx === currentLesson.selection && !isCorrect) card.classList.add("is-wrong");
      });
      if (ex.naturalEn) answerSpeechText = ex.naturalEn;
    } else if (ex.type === "mc-en-to-th" || ex.type === "listen") {
      isCorrect = currentLesson.selection === ex.word.id;
      var pickedEnToTh = (ex.options || []).find(function (o) { return o.id === currentLesson.selection; });
      correctLabel = ex.word.word + " = " + ex.word.meaningTh +
        (!state.hidePhonetics && ex.word.phoneticTh ? " (อ่านว่า " + ex.word.phoneticTh + ")" : "");
      if (!isCorrect && pickedEnToTh) {
        correctLabel += ' • ที่คุณเลือกหมายถึง "' + pickedEnToTh.meaningTh + '" (' + pickedEnToTh.word + ")";
      }
      document.querySelectorAll("#mcOptionsGrid .option-card").forEach(function (card) {
        var id = card.getAttribute("data-opt-id");
        if (id === ex.word.id) card.classList.add("is-correct");
        else if (id === currentLesson.selection && !isCorrect) card.classList.add("is-wrong");
      });
    } else if (ex.type === "cloze") {
      isCorrect = currentLesson.selection === ex.word.id;
      correctLabel = ex.fullSentence + " (" + ex.word.word + " = " + ex.word.meaningTh + ")";
      document.querySelectorAll("#mcOptionsGrid .option-card").forEach(function (card) {
        var id = card.getAttribute("data-opt-id");
        if (id === ex.word.id) card.classList.add("is-correct");
        else if (id === currentLesson.selection && !isCorrect) card.classList.add("is-wrong");
      });
      if (ex.fullSentence) answerSpeechText = ex.fullSentence;
    } else if (ex.type === "mc-th-to-en") {
      isCorrect = currentLesson.selection === ex.word.id;
      var pickedThToEn = (ex.options || []).find(function (o) { return o.id === currentLesson.selection; });
      correctLabel = ex.word.word +
        (!state.hidePhonetics && ex.word.phoneticTh ? " (อ่านว่า " + ex.word.phoneticTh + ")" : "");
      if (!isCorrect && pickedThToEn) {
        correctLabel += ' • คำที่คุณเลือก "' + pickedThToEn.word + '" แปลว่า "' + pickedThToEn.meaningTh + '"';
      }
      document.querySelectorAll("#mcOptionsGrid .option-card").forEach(function (card) {
        var id = card.getAttribute("data-opt-id");
        if (id === ex.word.id) card.classList.add("is-correct");
        else if (id === currentLesson.selection && !isCorrect) card.classList.add("is-wrong");
      });
    } else if (ex.type === "sentence") {
      var isZhSentence = hasChineseChars((ex.sentence.words || []).join(""));
      var sep = isZhSentence ? "" : " ";
      var userSentence = currentLesson.sentencePlaced.map(function (t) { return t.word; }).join(sep);
      var targetSentence = ex.sentence.words.join(sep);
      isCorrect = userSentence.toLowerCase() === targetSentence.toLowerCase();
      var pinyinNote = (ex.sentence.pinyinTokens && ex.sentence.pinyinTokens.length)
        ? " [" + ex.sentence.pinyinTokens.join(" ") + "]"
        : "";
      correctLabel = isCorrect
        ? targetSentence + pinyinNote + " (" + ex.sentence.th + ")"
        : 'ที่ถูกคือ: "' + targetSentence + '"' + pinyinNote + ' (' + ex.sentence.th + ') • ที่คุณเรียง: "' + userSentence + '"';
      if (ex.sentence.explain) {
        correctLabel += " • " + ex.sentence.explain;
      }
      if (!answerSpeechText && targetSentence) {
        answerSpeechText = targetSentence;
      }
    } else if (ex.type === "free-write") {
      var sFw = ex.sentence || {};
      var targetFw = (sFw.words || []).join(" ");
      var userRawFw = String(currentLesson.freeWriteText || "").trim();
      var normTargetFw = normalizeFreeWriteEn(targetFw);
      var normUserFw = normalizeFreeWriteEn(userRawFw);
      var distFw = normUserFw ? editDistanceLevenshtein(normUserFw, normTargetFw) : 99;
      isCorrect = Boolean(normUserFw && (normUserFw === normTargetFw || distFw <= 1));
      var fwInputEl = $("freeWriteInput");
      if (fwInputEl) {
        fwInputEl.disabled = true;
        fwInputEl.classList.add(isCorrect ? "is-correct" : "is-wrong");
      }
      correctLabel = isCorrect
        ? (distFw === 1 ? targetFw + " (เกือบเป๊ะ! สะกดตรงจุดนิดเดียว: \"" + targetFw + "\")" : targetFw + " (" + (sFw.th || "") + ")")
        : 'ที่ถูกต้องคือ: "' + targetFw + '" (' + (sFw.th || "") + ') • ที่คุณพิมพ์: "' + (userRawFw || "-") + '"';
      if (sFw.explain && !isCorrect) correctLabel += " • " + sFw.explain;
      if (!answerSpeechText && targetFw) answerSpeechText = targetFw;
    } else if (ex.type === "speak") {
      isCorrect = Boolean(currentLesson.speakPassed);
      correctLabel = ex.word.word + (ex.word.pinyin ? " (" + ex.word.pinyin + ")" : "") + " (อ่านว่า " + ex.word.phoneticTh + ")";
    } else if (ex.type === "spell") {
      var userWord = currentLesson.spellPlaced
        .map(function (t) {
          return t.ch;
        })
        .join("");
      var expectedSpell = currentLesson.spellTarget || ex.word.word.toUpperCase();
      isCorrect = userWord === expectedSpell;
      correctLabel = ex.word.word + (ex.word.pinyin ? " (" + ex.word.pinyin + ")" : "") + " (" + ex.word.meaningTh + ")";
    }

    currentLesson.checked = true;
    if (ex.type === "cloze" && $("btnClozeSpeak")) {
      $("btnClozeSpeak").hidden = false;
    }
    if (!ex._isRetry) {
      currentLesson.gradableCount += 1;
    }

    var dlg = ASSISTANT.dialogue[state.assistantLang];
    var isIsan = state.assistantLang === "isan";

    if (isCorrect) {
      if (!ex._isRetry || currentLesson.correctCount < currentLesson.gradableCount) {
        currentLesson.correctCount += 1;
      }
      currentLesson.combo += 1;
      if (currentLesson.combo > currentLesson.maxCombo) {
        currentLesson.maxCombo = currentLesson.combo;
      }
      if (currentLesson.combo > state.dailyMetrics.maxComboToday) {
        state.dailyMetrics.maxComboToday = currentLesson.combo;
      }
      var isReviewMode = currentLesson.meta && (currentLesson.meta.isMistakeReview || currentLesson.meta.isSrsReview || currentLesson.meta.isDailyPlan);
      if (ex.word) {
        recordSrsReview(ex.word.id, true);
        markWordMastered(ex.word);
        var mIdx = state.mistakeIds.indexOf(ex.word.id);
        if ((isReviewMode || !ex._isRetry) && mIdx !== -1) {
          state.mistakeIds.splice(mIdx, 1);
        }
      }
      if (ex._grammarMistakeId && isReviewMode && Array.isArray(state.mistakeGrammarIds)) {
        var gmIdx = state.mistakeGrammarIds.indexOf(ex._grammarMistakeId);
        if (gmIdx !== -1) state.mistakeGrammarIds.splice(gmIdx, 1);
      }
      currentLesson.wrongStreak = 0;
      saveState();
      updateComboUi();
      AUDIO.playCorrect();
      var correctMood = currentLesson.combo >= 3 ? "fire" : (currentLesson.combo === 2 ? "smug" : "cheer");
      setLessonMood(correctMood);
      var correctLine = (currentLesson.combo >= 3 && ASSISTANT.getReaction)
        ? ASSISTANT.getReaction("combo", state.assistantLang)
        : ASSISTANT.pickRandom(dlg.correct);
      $("lessonAssistantMsg").textContent = withCharName(correctLine);
      $("lessonFooter").className = "lesson-footer is-correct";
      $("feedbackIcon").textContent = "✓";
      $("feedbackTitle").textContent = tDialect({
        th: "ถูกต้องครับ!",
        isan: "แม่นแล้วเด้อ!",
        north: "ถูกแล้วเน้อ!",
        south: "ถูกแล้วนะ!"
      });
      $("feedbackDetail").textContent = correctLabel;
      if (answerSpeechText) {
        AUDIO.speakEnglishThenThai(answerSpeechText, correctLine, false);
      } else if (ex.type === "sentence" && ex.sentence && Array.isArray(ex.sentence.words)) {
        AUDIO.speakEnglishThenThai(ex.sentence.words.join(" "), correctLine, false);
      } else {
        AUDIO.speakThai(correctLine, 0);
      }
    } else {
      currentLesson.combo = 0;
      currentLesson.wrongStreak = (currentLesson.wrongStreak || 0) + 1;
      updateComboUi();
      if (ex.word && state.mistakeIds.indexOf(ex.word.id) === -1) {
        state.mistakeIds.push(ex.word.id);
      }
      if (ex._grammarMistakeId) {
        if (!Array.isArray(state.mistakeGrammarIds)) state.mistakeGrammarIds = [];
        if (state.mistakeGrammarIds.indexOf(ex._grammarMistakeId) === -1) {
          state.mistakeGrammarIds.push(ex._grammarMistakeId);
        }
      }
      if (ex.word) {
        recordSrsReview(ex.word.id, false);
      }
      var isPracticeEx = Boolean(currentLesson.meta.isMistakeReview || currentLesson.meta.isSrsReview || currentLesson.meta.isDailyPlan);
      if (!isPracticeEx && !ex._isRetry && ex.type !== "speak") {
        consumeHeart();
      }
      var willRequeue = !ex._isRetry && currentLesson.exercises.length < 28 && state.hearts > 0 &&
        (ex.type === "mc-en-to-th" || ex.type === "mc-th-to-en" || ex.type === "listen" || ex.type === "cloze" || ex.type === "sentence" || ex.type === "free-write" || ex.type === "spell" || ex.type === "grammar-mc" || ex.type === "tinglish-fix");
      if (willRequeue) {
        var retryClone = Object.assign({}, ex, { _isRetry: true });
        if (Array.isArray(ex.options)) {
          if (ex.type === "grammar-mc" && typeof ex.answer === "number") {
            var taggedG = shuffle(ex.options.map(function (opt, idx) {
              return { opt: opt, isAns: idx === ex.answer };
            }));
            retryClone.options = taggedG.map(function (t) { return t.opt; });
            retryClone.answer = taggedG.findIndex(function (t) { return t.isAns; });
          } else if (ex.type === "tinglish-fix" && typeof ex.answerIdx === "number") {
            var taggedT = shuffle(ex.options.map(function (opt, idx) {
              return { opt: opt, isAns: idx === ex.answerIdx };
            }));
            retryClone.options = taggedT.map(function (t) { return t.opt; });
            retryClone.answerIdx = taggedT.findIndex(function (t) { return t.isAns; });
          } else {
            retryClone.options = shuffle(ex.options.slice());
          }
        }
        currentLesson.exercises.push(retryClone);
      }
      saveState();
      updateHud();
      AUDIO.playWrong();
      var wrongMood = "shock";
      var wrongLine = ASSISTANT.getReaction ? ASSISTANT.getReaction("wrongFirst", state.assistantLang) : ASSISTANT.pickRandom(dlg.wrong);
      if (!isPracticeEx && state.hearts <= 0) {
        currentLesson.outOfHearts = true;
        wrongMood = "cry";
        wrongLine = tDialect({
          th: "แง้! หัวใจหมดแล้วครับ ออกไปเติมหัวใจฟรีแล้วกลับมาล้างแค้นกันนะ!",
          isan: "แง้! หัวใจเบิดแล้วเด้อ ออกไปเติมหัวใจฟรีแล้วกลับมาล้างแค้นกัน!",
          north: "แง้! หัวใจ๋หมดแล้วเน้อ ออกไปเติมหัวใจ๋ฟรีแล้วกลับมาลุยใหม่!",
          south: "แง้! หัวใจหมดแล้วนะ ออกไปเติมหัวใจฟรีแล้วกลับมาล้างแค้นกัน!"
        });
      } else if (!isPracticeEx && state.hearts === 1 && ASSISTANT.getReaction) {
        wrongMood = "shock";
        wrongLine = ASSISTANT.getReaction("lowHearts", state.assistantLang);
      } else if (currentLesson.wrongStreak >= 2 && ASSISTANT.getReaction) {
        wrongMood = "think";
        var autoHint = ASSISTANT.buildExerciseHint ? ASSISTANT.buildExerciseHint(ex, state.assistantLang) : "";
        wrongLine = ASSISTANT.getReaction("wrongStreak", state.assistantLang) + (autoHint ? " (" + autoHint + ")" : "");
      }
      setLessonMood(wrongMood);
      $("lessonAssistantMsg").textContent = withCharName(wrongLine);
      $("lessonFooter").className = "lesson-footer is-wrong";
      $("feedbackIcon").textContent = "!";
      $("feedbackTitle").textContent = currentLesson.outOfHearts
        ? "หัวใจหมดแล้ว!"
        : tDialect({
          th: "คำตอบที่ถูกต้องคือ:",
          isan: "คำตอบที่ถืกคือ:",
          north: "คำตอบตี้ถูกคือ:",
          south: "คำตอบที่ถูกคือ:"
        });
      $("feedbackDetail").textContent = correctLabel + (willRequeue ? " • เดี๋ยวท้ายด่านบักแหล่พากลับมาแก้ตัวอีกทีนะ!" : "");
      if (answerSpeechText) {
        AUDIO.speakEnglishThenThai(answerSpeechText, wrongLine, false);
      } else if (ex.type === "sentence" && ex.sentence && Array.isArray(ex.sentence.words)) {
        AUDIO.speakEnglishThenThai(ex.sentence.words.join(" "), wrongLine, false);
      } else {
        AUDIO.speakThai(wrongLine, 0);
      }
    }

    $("lessonFooter").hidden = false;
    $("feedbackBanner").hidden = false;
    $("btnLessonAction").hidden = false;
    $("btnLessonAction").disabled = false;
    $("btnLessonAction").textContent = currentLesson.outOfHearts
      ? "ออกจากด่าน (ไปเติมหัวใจ)"
      : currentLesson.index === currentLesson.exercises.length - 1
        ? "ดูสรุปผล"
        : "ไปข้อถัดไป";
    saveLessonCheckpoint();
  }

  function calculateEarnedXp(accuracy, isReplay, isReview) {
    if (isReplay) {
      return accuracy === 100 ? 1 : 0;
    }
    if (accuracy === 100) return isReview ? 15 : 10;
    if (accuracy >= 80) return isReview ? 8 : 5;
    if (accuracy >= 60) return 2;
    return 0;
  }

  function finishLesson() {
    if (currentLesson && currentLesson.meta && currentLesson.meta.id) {
      clearLessonCheckpoint(currentLesson.meta.id);
    }
    var accuracy =
      currentLesson.gradableCount > 0
        ? Math.round((currentLesson.correctCount / currentLesson.gradableCount) * 100)
        : 100;
    var isMistakeReview = Boolean(currentLesson.meta.isMistakeReview);
    var isSrsReview = Boolean(currentLesson.meta.isSrsReview);
    var isPicMatchGame = Boolean(currentLesson.meta.isPicMatchGame);
    var isDailyPlan = Boolean(currentLesson.meta.isDailyPlan);
    var isBossStage = Boolean(currentLesson.meta.isBossStage);
    var isTinglishStage = Boolean(currentLesson.meta.isTinglishStage);
    var isStreakRepair = Boolean(currentLesson.meta.isStreakRepair);
    var isQuickWin = Boolean(currentLesson.meta.isQuickWin);
    var isPractice = isMistakeReview || isSrsReview || isPicMatchGame || isDailyPlan || isStreakRepair || isQuickWin;
    var isReplay = !isPractice && state.completedLessons.indexOf(currentLesson.meta.id) !== -1;
    var isReview = currentLesson.meta.num === "ทวน";
    var passed = isBossStage ? accuracy >= 80 : accuracy >= 60;
    var dailyPlanFirstToday = isDailyPlan && ((state.dailyMetrics.dailyPlanRunsToday || 0) === 0);
    var earnedXp = isQuickWin
      ? 10
      : isStreakRepair
        ? (passed ? 8 : 0)
        : isBossStage
          ? (passed ? (isReplay ? 5 : 20) : 0)
          : isTinglishStage
            ? (passed ? (isReplay ? 2 : 8) : 0)
            : isDailyPlan
              ? (passed ? (dailyPlanFirstToday ? 15 : 5) : 0)
              : isPicMatchGame
                ? (passed ? 5 : 0)
                : isPractice
                  ? (passed ? 3 : 0)
                  : calculateEarnedXp(accuracy, isReplay, isReview);

    if (passed && currentLesson.maxCombo >= 3 && earnedXp > 0) {
      earnedXp += 1; // โบนัสคอมโบ
    }
    if (passed && typeof window.baklaeTrack === "function") {
      window.baklaeTrack("lesson_complete", {
        lesson_id: String((currentLesson && currentLesson.meta && currentLesson.meta.id) || "lesson"),
        accuracy: accuracy,
        target_lang: state.targetLang || "en"
      });
    }
    if (passed && window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
      if (isMistakeReview || isSrsReview || isDailyPlan || isQuickWin) {
        window.BAKLAE_DAILY_PLAN.markStepDone("review");
      } else {
        window.BAKLAE_DAILY_PLAN.markStepDone("core");
      }
    }

    var wasFirstLessonToday = (state.dailyMetrics.lessonsToday || 0) === 0;
    var boostWasActive = isXpBoostActive();
    var creditedXp = addEarnedXp(earnedXp);
    if (passed && isStreakRepair) {
      var prevS = Number(currentLesson.meta.repairPrevStreak || 1);
      state.streak = Math.max(Number(state.streak || 1), prevS + 1);
      state.lastStreakDate = todayKey();
      var engRep = loadEngagementStore();
      delete engRep.brokenStreakOffer;
      saveEngagementStore(engRep);
      showToast("กู้ไฟต่อเนื่องสำเร็จ!", "สถิติไฟ " + state.streak + " วันของคุณกลับมาแล้ว!", "trophy");
    }
    if (passed && (isDailyPlan || wasFirstLessonToday)) {
      var engB = loadEngagementStore();
      if (engB.lastBoostDate !== todayKey()) {
        activateXpBoost(10);
        showToast("ปลดล็อกโบนัส XP x2 (10 นาที)!", "เล่นต่อตอนนี้ได้รับ XP คูณสองทันที!", "trophy");
      }
    }
    if (passed && isDailyPlan) {
      state.dailyMetrics.dailyPlanRunsToday = (state.dailyMetrics.dailyPlanRunsToday || 0) + 1;
      state.dailyMetrics.lessonsToday += 1;
    }
    if (passed && (isMistakeReview || isSrsReview)) {
      refillHeartsFull();
    }
    if (passed && !isPractice) {
      state.dailyMetrics.lessonsToday += 1;
      if (!isReplay) {
        state.completedLessons.push(currentLesson.meta.id);
      }
      if (accuracy === 100 && state.unlockedBadges.indexOf("perfectionist") === -1) {
        state.unlockedBadges.push("perfectionist");
        showToast("ปลดล็อกฉายาใหม่!", "แม่นเป๊ะ 100% — ผ่านด่านด้วยความแม่นยำ 100%", "trophy");
      }
    }
    saveState(true);
    updateHud();
    renderLearningPath();
    if (window.BAKLAE_ADMIN) {
      var stageTitle =
        (currentLesson.unit && currentLesson.unit.title ? currentLesson.unit.title + " • " : "") +
        (currentLesson.meta.label || currentLesson.meta.title || currentLesson.meta.id);
      window.BAKLAE_ADMIN.recordStagePlay({
        stageId: currentLesson.meta.id,
        stageTitle: stageTitle,
        stageType: currentLesson.meta.isGrammarStage ? "grammar" : (isDailyPlan ? "daily-plan" : (isPicMatchGame ? "pic-match" : "lesson")),
        passed: passed,
        accuracy: accuracy,
        xp: earnedXp
      }, state);
    }

    var dlg = ASSISTANT.dialogue[state.assistantLang];
    var nextTarget = passed && !isPractice ? getNextLessonTarget(currentLesson.meta.id) : null;
    currentLesson.nextTarget = nextTarget;

    var speechText = "";
    if (!passed) {
      speechText = dlg.completeZeroXp;
    } else if (isDailyPlan) {
      speechText = tDialect({
        th: "สุดยอดมากครับ! ทำแผนฝึกประจำวัน 5 นาทีครบเรียบร้อย ได้โบนัส +" + earnedXp + " XP แบบนี้เก่งขึ้นทุกวันแน่นอน!",
        isan: "สุดยอดคัก! เฮ็ดแผนฝึก 5 นาทีวันนี้ครบแล้ว รับโบนัส +" + earnedXp + " XP ไปโลด!",
        north: "สุดยอดแต๊ๆ! ยะแผนฝึก 5 นาทีวันนี้ครบแล้ว รับโบนัส +" + earnedXp + " XP เลยเน้อ!",
        south: "สุดยอดจังหู! ทำแผนฝึก 5 นาทีวันนี้ครบแล้ว รับโบนัส +" + earnedXp + " XP ไปเลยนะ!"
      });
    } else if (isPicMatchGame) {
      speechText = tDialect({
        th: "เก่งมากครับ! จับคู่การ์ดรูปภาพกับคำศัพท์หมวดนี้ได้แม่นยำเลย รับโบนัส +" + earnedXp + " XP!",
        isan: "เก่งคัก! จับคู่การ์ดรูปกับคำศัพท์หมวดนี้แม่นหลาย รับโบนัส +" + earnedXp + " XP เด้อ!",
        north: "เก่งขนาด! จับคู่การ์ดฮูปกับคำศัพท์หมวดนี้แม่นแต๊ รับโบนัส +" + earnedXp + " XP เน้อ!",
        south: "เก่งจังหู! จับคู่การ์ดรูปกับคำศัพท์หมวดนี้แม่นมาก รับโบนัส +" + earnedXp + " XP นะ!"
      });
    } else if (isSrsReview) {
      speechText = tDialect({
        th: "เยี่ยมมากครับ ทบทวนคำศัพท์ตามเวลา (SRS) เรียบร้อยและเติมหัวใจให้แล้ว!",
        isan: "เยี่ยมคัก! ทวนศัพท์ตามเวลาเรียบร้อยแล้วเด้อ เติมหัวใจให้เต็มแล้ว!",
        north: "เยี่ยมขนาด! ทวนศัพท์ตามเวลาเรียบร้อยแล้วเน้อ เติมหัวใจ๋หื้อเต็มแล้ว!",
        south: "เยี่ยมจังหู! ทวนศัพท์ตามเวลาเรียบร้อยแล้วนะ เติมหัวใจให้เต็มแล้ว!"
      });
    } else if (isMistakeReview) {
      speechText = tDialect({
        th: "เยี่ยมมากครับ แก้มือคำที่เคยผิดได้แล้ว จำแม่นขึ้นอีกเยอะเลย!",
        isan: "เยี่ยมคัก! แก้มือคำที่เคยผิดได้แล้วเด้อ เก่งขึ้นหลายเลย!",
        north: "เยี่ยมขนาด! แก้มือคำตี้เกยผิดได้แล้วเน้อ เก่งขึ้นนักเลย!",
        south: "เยี่ยมจังหู! แก้มือคำที่เคยผิดได้แล้วนะ เก่งขึ้นเยอะเลย!"
      });
    } else if (isReplay) {
      speechText = accuracy === 100 ? dlg.completeReplayFull : dlg.completeReplayLow;
    } else {
      speechText = nextTarget ? ASSISTANT.pickRandom(dlg.complete) : dlg.completeFinal;
    }

    if (!passed) {
      $("completeTitle").textContent = tDialect({
        th: "ยังไม่ผ่านเกณฑ์ (60%) ครับ",
        isan: "ยังไม่ผ่านเกณฑ์ (60%) เด้อ!",
        north: "ยังบ่ผ่านเกณฑ์ (60%) เน้อ!",
        south: "ยังไม่ผ่านเกณฑ์ (60%) นะ!"
      });
    } else {
      $("completeTitle").textContent = tDialect({
        th: "ผ่านด่านเรียบร้อยแล้ว!",
        isan: "ผ่านด่านเรียบร้อยแล้วเด้อ!",
        north: "ผ่านด่านเรียบร้อยแล้วเน้อ!",
        south: "ผ่านด่านเรียบร้อยแล้วนะ!"
      });
    }
    $("completeSpeakerTag").textContent = getCharName() + tDialect({
      th: " พูดว่า",
      isan: " แซวว่า",
      north: " อู้ว่า",
      south: " แหลงว่า"
    });
    $("completeSpeech").textContent = withCharName(speechText);

    var nextBtn = $("btnCompleteNext");
    if (nextTarget) {
      nextBtn.hidden = false;
      nextBtn.textContent = tDialect({
        th: "ไปด่านถัดไปเลย (" + nextTarget.meta.label + ")",
        isan: "ไปด่านถัดไปโลด (" + nextTarget.meta.label + ")",
        north: "ไปด่านต่อไปเลยเน้อ (" + nextTarget.meta.label + ")",
        south: "ไปด่านถัดไปเลยเหอ (" + nextTarget.meta.label + ")"
      });
    } else {
      nextBtn.hidden = true;
    }

    var mgBtn = $("btnCompleteMinigame");
    if (mgBtn) {
      var canOfferMinigame = passed && !isPractice && !currentLesson.meta.isGrammarStage && !isTinglishStage && currentLesson.unit && MINIGAMES;
      mgBtn.hidden = !canOfferMinigame;
    }

    var recapWrap = $("completeRecapWrap");
    var recapList = $("completeRecapList");
    if (recapWrap && recapList) {
      var recapWords = [];
      var recapSeen = {};
      (currentLesson.exercises || []).forEach(function (item) {
        if (item && item.word && item.word.id && !recapSeen[item.word.id]) {
          recapSeen[item.word.id] = true;
          recapWords.push(item.word);
        }
      });
      recapList.innerHTML = "";
      if (recapWords.length > 0 && !currentLesson.meta.isGrammarStage && !isTinglishStage) {
        recapWrap.hidden = false;
        recapWords.slice(0, 8).forEach(function (rw) {
          var row = document.createElement("div");
          row.className = "recap-item";
          var txt = document.createElement("div");
          txt.className = "recap-item-text";
          txt.innerHTML = "<strong>" + escapeHtml(rw.word) + "</strong> — " + escapeHtml(rw.meaningTh);

          var act = document.createElement("div");
          act.className = "recap-item-actions";

          var spBtn = document.createElement("button");
          spBtn.type = "button";
          spBtn.className = "btn btn-outline btn-xs";
          spBtn.textContent = "🔊";
          spBtn.addEventListener("click", function () { AUDIO.speakEnglish(rw.word, false); });

          var bm = document.createElement("button");
          bm.type = "button";
          var saved = (state.bookmarkedIds || []).indexOf(rw.id) !== -1;
          bm.className = "btn btn-outline btn-xs bookmark-toggle-btn" + (saved ? " is-saved" : "");
          bm.textContent = saved ? "★" : "☆";
          bm.addEventListener("click", function () {
            var ns = toggleWordBookmark(rw.id);
            bm.classList.toggle("is-saved", ns);
            bm.textContent = ns ? "★" : "☆";
          });

          act.appendChild(spBtn);
          act.appendChild(bm);
          row.appendChild(txt);
          row.appendChild(act);
          recapList.appendChild(row);
        });

        var playAllBtn = $("btnRecapPlayAll");
        if (playAllBtn) {
          playAllBtn.onclick = function () {
            if (AUDIO && typeof AUDIO.speakSequence === "function") {
              AUDIO.speakSequence(recapWords.map(function (w) {
                return { text: w.word, slow: false, pauseMs: 420 };
              }));
              return;
            }
            var idx = 0;
            function nextRecapAudio() {
              if (idx >= recapWords.length || $("completeModal").hidden) return;
              AUDIO.speakEnglish(recapWords[idx].word, false);
              idx += 1;
              setTimeout(nextRecapAudio, 1300);
            }
            nextRecapAudio();
          };
        }
      } else {
        recapWrap.hidden = true;
      }
    }

    if ($("completeAvatar")) {
      var completeMood = !passed ? "cry" : (accuracy === 100 ? "fire" : "cheer");
      $("completeAvatar").innerHTML = ASSISTANT.getAvatarSvg(completeMood, state.equippedOutfit);
    }
    $("rewardXp").textContent = "+" + creditedXp + " XP" + (boostWasActive && creditedXp > earnedXp ? " (x2!)" : "");
    $("rewardAccuracy").textContent = accuracy + "%";
    $("completeModal").hidden = false;
    if (passed) {
      AUDIO.playComplete();
      spawnConfetti();
    } else {
      AUDIO.playWrong();
    }
    AUDIO.speakThai(speechText, 0);
  }

  // 60-Second Speed Challenge
  function stopSpeedTimer() {
    if (speedState.timerId) {
      clearInterval(speedState.timerId);
      speedState.timerId = null;
    }
    speedState.active = false;
  }

  function startSpeedChallenge() {
    stopSpeedTimer();
    speedState.active = true;
    speedState.timeLeft = 60;
    speedState.score = 0;
    speedState.queue = shuffle(getSpeedWordPool());
    speedState.lastWordId = "";
    $("speedTimer").textContent = "60";
    $("speedScore").textContent = "0";
    switchView("speed");
    renderSpeedQuestion();

    speedState.timerId = setInterval(function () {
      speedState.timeLeft -= 1;
      $("speedTimer").textContent = String(Math.max(0, speedState.timeLeft));
      if (speedState.timeLeft <= 0) {
        finishSpeedChallenge();
      }
    }, 1000);
  }

  function getSpeedWordPool() {
    var learned = getLearnedWords();
    if (learned.length >= 12) {
      return learned;
    }
    // Starter pool: Ch1 beginner words across categories so new learners aren't hit by obscure C1/C2 words
    var starter = [];
    (DATA.categories || []).forEach(function (cat) {
      starter = starter.concat(getCategoryLevelWords(cat, "beginner").slice(0, 8));
    });
    return starter.length >= 10 ? starter : getAllWords();
  }

  function renderSpeedQuestion() {
    var pool = getSpeedWordPool();
    if (!speedState.queue || speedState.queue.length === 0) {
      speedState.queue = shuffle(pool);
    }
    var target = speedState.queue.pop();
    if (target && target.id === speedState.lastWordId && speedState.queue.length > 0) {
      speedState.queue.unshift(target);
      target = speedState.queue.pop();
    }
    speedState.lastWordId = target ? target.id : "";
    var lvlPool = getLevelDistractorPool(null, target.levelId);
    var distractors = pickUniqueDistractors(lvlPool, target, 3, target.unitId);
    var opts = shuffle([target].concat(distractors));
    speedState.question = target;
    var answered = false;

    var stage = $("speedStage");
    stage.innerHTML =
      '<div class="exercise-prompt-label">โหมดจับเวลา 60 วินาที • ตอบให้ไวที่สุด!</div>' +
      '<h2 class="exercise-title">"' + escapeHtml(target.word) + '" แปลว่าอะไร?</h2>' +
      (target.pinyin ? '<div class="word-showcase-pinyin" style="margin-bottom:6px;">' + formatPinyinHtml(target.pinyin) + "</div>" : "") +
      '<div class="word-showcase-phonetic" style="margin-bottom:10px;">' +
      (state.hidePhonetics ? "คำอ่าน: (ซ่อนเพื่อฝึกอ่านจริง)" : "คำอ่าน: " + escapeHtml(target.phoneticTh)) +
      "</div>" +
      '<div class="word-showcase-audio" style="margin-bottom:12px;"><button type="button" class="btn btn-outline btn-xs" id="btnSpeedListen">ฟังเสียงคำนี้</button></div>' +
      '<div class="options-grid" id="speedOptionsGrid"></div>';

    if ($("btnSpeedListen")) {
      $("btnSpeedListen").addEventListener("click", function () {
        AUDIO.speakEnglish(target.word, false);
      });
    }
    if (state.soundEnabled) {
      AUDIO.speakEnglish(target.word, false);
    }

    var grid = $("speedOptionsGrid");
    var speedLabels = buildChoiceLabelMap(opts);
    opts.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      btn.setAttribute("data-opt-id", opt.id);
      btn.innerHTML = '<span class="option-key">' + (idx + 1) + "</span><span>" + escapeHtml(speedLabels[idx]) + "</span>";
      btn.addEventListener("click", function () {
        if (!speedState.active || answered) return;
        answered = true;
        var isRight = opt.id === target.id;
        grid.querySelectorAll(".option-card").forEach(function (card) {
          var id = card.getAttribute("data-opt-id");
          if (id === target.id) card.classList.add("is-correct");
          else if (id === opt.id && !isRight) card.classList.add("is-wrong");
        });
        if (isRight) {
          AUDIO.playCorrect();
          speedState.score += 1;
          markWordMastered(target);
          recordSrsReview(target.id, true);
        } else {
          AUDIO.playWrong();
          recordSrsReview(target.id, false);
        }
        $("speedScore").textContent = String(speedState.score);
        setTimeout(function () {
          if (speedState.active) renderSpeedQuestion();
        }, 420);
      });
      grid.appendChild(btn);
    });
  }

  function finishSpeedChallenge() {
    stopSpeedTimer();
    var score = speedState.score;
    state.dailyMetrics.speedRunsToday = (state.dailyMetrics.speedRunsToday || 0) + 1;
    var bonusXp = state.dailyMetrics.speedRunsToday <= 2
      ? Math.min(8, Math.floor(score / 3))
      : Math.min(2, Math.floor(score / 8));
    var prevBest = getCourseSpeedBest();
    var isRecord = score > prevBest;
    if (isRecord) setCourseSpeedBest(score);
    addEarnedXp(bonusXp);
    saveState();
    updateHud();
    AUDIO.playComplete();
    if (window.BAKLAE_ADMIN) {
      window.BAKLAE_ADMIN.recordStagePlay({
        stageId: "speed-60s",
        stageTitle: "โหมดจับเวลา 60 วินาที (" + score + " ข้อ)",
        stageType: "speed",
        passed: score > 0,
        accuracy: Math.min(100, score * 10),
        xp: bonusXp
      }, state);
    }

    if (typeof window.baklaeTrack === "function") {
      window.baklaeTrack("speed_complete", { score: score, is_record: isRecord, target_lang: state.targetLang || "en" });
    }

    var challengeResultHtml = "";
    if (activeSpeedChallenge && activeSpeedChallenge.score > 0) {
      var beat = score > activeSpeedChallenge.score;
      var tied = score === activeSpeedChallenge.score;
      challengeResultHtml =
        '<div class="challenge-result-pill ' + (beat ? "is-win" : "is-try") + '">' +
        (beat
          ? "คุณชนะ " + escapeHtml(activeSpeedChallenge.by) + " แล้ว! (" + score + " vs " + activeSpeedChallenge.score + " ข้อ)"
          : (tied
            ? "เสมอกับ " + escapeHtml(activeSpeedChallenge.by) + " พอดีเป๊ะ! (" + score + " ข้อ)"
            : "ตาม " + escapeHtml(activeSpeedChallenge.by) + " อยู่ " + (activeSpeedChallenge.score - score) + " ข้อ ลองแก้มือเลย!")) +
        "</div>";
    }

    var isIsan = state.assistantLang === "isan";
    var stage = $("speedStage");
    stage.innerHTML =
      '<div class="word-showcase">' +
      '<div class="word-showcase-en">หมดเวลา!</div>' +
      challengeResultHtml +
      '<div class="word-showcase-phonetic">ทำได้ ' + score + " ข้อ • ได้โบนัส +" + bonusXp + " XP" + (isRecord ? " (สถิติใหม่!)" : "") + "</div>" +
      "<p>" + tDialect({
        th: "ไวมากเลยครับ อยากลองทำลายสถิติอีกรอบไหม?",
        isan: "มือไวคักเด้อพี่น้อง ลองกดเล่นอีกรอบเอาสถิติใหม่โลด!",
        north: "มือไวแต๊ๆ เน้อ ลองกดเล่นแหมกำเอาสถิติใหม่เต๊อะ!",
        south: "มือไวจังหู! ลองกดเล่นอีกรอบเอาสถิติใหม่เหอ!"
      }) + "</p>" +
      '<div class="word-showcase-audio" id="speedEndActions"></div>' +
      "</div>";

    var retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "btn btn-primary";
    retryBtn.textContent = "เล่นอีกรอบ (60 วิ)";
    retryBtn.addEventListener("click", startSpeedChallenge);

    var shareChalBtn = document.createElement("button");
    shareChalBtn.type = "button";
    shareChalBtn.className = "btn btn-secondary";
    shareChalBtn.textContent = "ส่งคำท้าให้เพื่อน";
    shareChalBtn.addEventListener("click", function () {
      shareSpeedChallengeLink(score);
    });

    var backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "btn btn-outline";
    backBtn.textContent = "กลับหน้าด่าน";
    backBtn.addEventListener("click", function () {
      activeSpeedChallenge = null;
      switchView("learn");
    });

    $("speedEndActions").appendChild(retryBtn);
    $("speedEndActions").appendChild(shareChalBtn);
    $("speedEndActions").appendChild(backBtn);
  }

  var activeSpeedChallenge = null;

  function shareSpeedChallengeLink(score) {
    var byName = ($("guestProfileLabel") && $("guestProfileLabel").textContent) || state.characterName || "เพื่อนของคุณ";
    byName = String(byName).trim().slice(0, 20);
    var lang = isChineseCourse() ? "zh" : "en";
    var baseUrl = window.location.origin + window.location.pathname;
    var url = baseUrl + "?challenge=speed&score=" + encodeURIComponent(String(score)) + "&by=" + encodeURIComponent(byName) + "&lang=" + lang;
    var inviteText = byName + " ทำได้ " + score + " ข้อในโหมดท้าทายคำศัพท์ 60 วิ! กล้ารับคำท้ามาทำลายสถิติไหม?\n" + url;
    if (typeof window.baklaeTrack === "function") {
      window.baklaeTrack("challenge_share", { score: score, target_lang: lang });
    }
    if (navigator.share) {
      navigator.share({ title: "ท้าดวลคำศัพท์ 60 วิ กับบักแหล่", text: inviteText, url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(inviteText).then(function () {
        showToast("คัดลอกลิงก์คำท้าแล้ว!", "ส่งลง LINE หรือแชทให้เพื่อนกดเข้ามาดวลได้เลย", "trophy");
      }).catch(function () {
        showToast("ลิงก์คำท้าพร้อมแล้ว", url, "info");
      });
    } else {
      showToast("ลิงก์คำท้าพร้อมแล้ว", url, "info");
    }
  }

  function parseIncomingChallengeUrl() {
    try {
      var params = new URLSearchParams(window.location.search || "");
      if (params.get("challenge") !== "speed") return null;
      var sc = parseInt(params.get("score") || "0", 10);
      if (isNaN(sc) || sc < 1 || sc > 200) return null;
      var by = String(params.get("by") || "เพื่อนของคุณ").trim().slice(0, 24) || "เพื่อนของคุณ";
      var lang = params.get("lang") === "zh" ? "zh" : "en";
      return { score: sc, by: by, lang: lang };
    } catch (e) {
      return null;
    }
  }

  function showIncomingChallengeModal(ch) {
    if (!ch) return;
    activeSpeedChallenge = ch;
    var existing = $("challengeInviteModal");
    if (existing) existing.remove();
    var m = document.createElement("div");
    m.id = "challengeInviteModal";
    m.className = "modal-backdrop";
    m.innerHTML =
      '<div class="modal-card challenge-modal-card" role="dialog" aria-modal="true" aria-labelledby="chalModalTitle">' +
        '<span class="badge-pill">คำท้าดวลคำศัพท์ 60 วิ</span>' +
        '<h2 id="chalModalTitle">' + escapeHtml(ch.by) + ' ท้าคุณมาดวล!</h2>' +
        '<p class="muted">สถิติที่ต้องทำลายให้ได้ใน 60 วินาที (' + (ch.lang === "zh" ? "ภาษาจีนกลาง" : "ภาษาอังกฤษ") + '):</p>' +
        '<div class="challenge-target-score"><strong>' + ch.score + '</strong><span>ข้อ</span></div>' +
        '<div class="modal-actions" style="margin-top:14px;">' +
          '<button type="button" class="btn btn-primary btn-block" id="btnAcceptSpeedChallenge">รับคำท้าเลย! (เริ่มจับเวลา 60 วิ)</button>' +
          '<button type="button" class="btn btn-outline btn-sm btn-block" id="btnDeclineSpeedChallenge">ไว้ทีหลัง</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);
    var closeM = function () { m.remove(); };
    m.addEventListener("click", function (ev) { if (ev.target === m) closeM(); });
    m.querySelector("#btnDeclineSpeedChallenge").addEventListener("click", closeM);
    m.querySelector("#btnAcceptSpeedChallenge").addEventListener("click", function () {
      closeM();
      if (typeof window.baklaeTrack === "function") {
        window.baklaeTrack("challenge_accept", { target_score: ch.score, target_lang: ch.lang });
      }
      if ((ch.lang === "zh") !== isChineseCourse()) {
        setTargetLanguage(ch.lang);
      }
      startSpeedChallenge();
    });
  }

  // Chat Drawer + Gemini AI Tutor (delegated to js/chat-ui.js)
  function initChatUi() {
    if (chatUi || !window.BAKLAE_CHAT_UI || typeof window.BAKLAE_CHAT_UI.init !== "function") return;
    chatUi = window.BAKLAE_CHAT_UI.init({
      getState: function () { return state; },
      saveState: saveState,
      updateHud: updateHud,
      addEarnedXp: addEarnedXp,
      spawnConfetti: spawnConfetti,
      getCharName: getCharName,
      isChineseCourse: isChineseCourse,
      getAllWords: getAllWords,
      getCourseMistakeIds: getCourseMistakeIds,
      getUniqueMasteredCount: getUniqueMasteredCount,
      getGrammarStages: function () { return GRAMMAR_STAGES || []; },
      getCategories: function () { return DATA.categories || []; },
      startGrammarStage: startGrammarStage,
      openUnitDetail: openUnitDetail,
      switchView: switchView,
      openMode: function (modeName) {
        var map = {
          clips: "btnOpenListeningClips",
          roleplay: "btnOpenRoleplayHome",
          shadowing: "btnOpenShadowingHome",
          fables: "btnOpenFablesHome",
          nativeswipe: "btnOpenNativeSwipeHome",
          toeic: "btnOpenToeicExam",
          toeicbootcamp: "btnOpenToeicBootcamp",
          hsk: "btnOpenHskExam",
          hskbootcamp: "btnOpenHskBootcamp",
          hanzilab: "btnOpenHanziLabHome",
          writing: "btnOpenWritingLabHome",
          writingLab: "btnOpenWritingLabHome",
          reading: "btnOpenReadingLabHome",
          readingLab: "btnOpenReadingLabHome",
          dictation: "btnOpenDictationHome",
          connectedSpeech: "btnOpenConnectedSpeechHome",
          recallSprint: "btnOpenRecallSprintHome",
          speakingTimer: "btnOpenSpeakingTimerHome",
          myscripts: "btnOpenMyScriptsHome",
          pronunciation: "btnHomeToPronunciation"
        };
        if (modeName === "grammarHub") {
          switchView("grammar");
          if (window.BAKLAE_LAZY && typeof window.BAKLAE_LAZY.ensure === "function") {
            window.BAKLAE_LAZY.ensure("grammarHub").then(function () {
              if (window.BAKLAE_GRAMMAR_HUB && typeof window.BAKLAE_GRAMMAR_HUB.openTab === "function") {
                window.BAKLAE_GRAMMAR_HUB.openTab("cheatsheet");
              }
            });
          }
          return;
        }
        var btnId = map[modeName];
        if (btnId && $(btnId)) {
          $(btnId).click();
          return;
        }
        switchView(modeName);
      },
      startDailyPlan: startDailyPlan,
      startWeakSpotDrill: startWeakSpotDrill,
      openPlacementModal: openPlacementModal,
      getCurrentView: function () { return currentView; },
      hasChineseChars: hasChineseChars,
      AUDIO: AUDIO,
      ASSISTANT: ASSISTANT,
      AI_TUTOR: AI_TUTOR,
      CLOUD: CLOUD
    });
  }

  function closeChatDrawer() {
    if (chatUi && typeof chatUi.close === "function") {
      chatUi.close();
      return;
    }
    if ($("chatBackdrop")) $("chatBackdrop").hidden = true;
    if ($("assistantDrawer")) $("assistantDrawer").hidden = true;
  }

  // Bind all events
  // ============================================
  // STORY MODE FUNCTIONS
  // ============================================

  function getCurrentStory() {
    var stories = (window.LINGO_DATA && window.LINGO_DATA.stories) || [];
    for (var i = 0; i < stories.length; i++) {
      if (stories[i].id === currentStoryId) return stories[i];
    }
    return null;
  }

  var activeSurvivalCatId = "";

  function openSurvivalBigModal(p) {
    if (!p) return;
    if ($("survivalBigTh")) $("survivalBigTh").textContent = p.th;
    if ($("survivalBigEn")) $("survivalBigEn").textContent = p.en;
    if ($("survivalBigPh")) {
      $("survivalBigPh").innerHTML = (p.pinyin ? '<span class="survival-big-pinyin">' + formatPinyinHtml(p.pinyin) + "</span>" : "") + escapeHtml(p.ph || "");
    }
    if ($("survivalBigModal")) $("survivalBigModal").hidden = false;
    AUDIO.speakEnglish(p.en, false);
  }

  function renderSurvivalView() {
    var cats = (window.LINGO_DATA && window.LINGO_DATA.SURVIVAL_CATEGORIES) || [];
    var tabsEl = $("survivalTabs");
    var gridEl = $("survivalGrid");
    if (!tabsEl || !gridEl) return;

    if (ENGAGEMENT && typeof ENGAGEMENT.renderSpeakTemplates === "function" && $("speakTemplatesGrid")) {
      ENGAGEMENT.renderSpeakTemplates($("speakTemplatesGrid"), {
        isZh: isChineseCourse(),
        hidePhonetics: Boolean(state.hidePhonetics),
        onSpeak: function (txt, slow) { AUDIO.speakEnglish(txt, slow); }
      });
    }

    if (!activeSurvivalCatId && cats.length) {
      activeSurvivalCatId = cats[0].id;
    }

    tabsEl.innerHTML = "";
    cats.forEach(function (c) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "admin-filter-btn" + (activeSurvivalCatId === c.id ? " is-active" : "");
      btn.textContent = c.title;
      btn.addEventListener("click", function () {
        activeSurvivalCatId = c.id;
        renderSurvivalView();
      });
      tabsEl.appendChild(btn);
    });

    var allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "admin-filter-btn" + (activeSurvivalCatId === "all" ? " is-active" : "");
    allBtn.textContent = "ทั้งหมด";
    allBtn.addEventListener("click", function () {
      activeSurvivalCatId = "all";
      renderSurvivalView();
    });
    tabsEl.appendChild(allBtn);

    var activeTabEl = tabsEl.querySelector(".admin-filter-btn.is-active");
    if (activeTabEl && typeof activeTabEl.scrollIntoView === "function") {
      try {
        activeTabEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      } catch (e) {}
    }

    gridEl.innerHTML = "";
    cats.forEach(function (c) {
      if (activeSurvivalCatId !== "all" && activeSurvivalCatId !== c.id) return;
      c.phrases.forEach(function (p) {
        var card = document.createElement("div");
        card.className = "survival-card";
        card.innerHTML =
          '<span class="survival-cat-tag">' + c.title + '</span>' +
          '<strong class="survival-en">' + p.en + '</strong>' +
          (p.pinyin ? '<span class="survival-pinyin">' + formatPinyinHtml(p.pinyin) + '</span>' : '') +
          (state.hidePhonetics ? '' : '<span class="survival-ph">' + p.ph + '</span>') +
          '<p class="survival-th">' + p.th + '</p>';

        var actions = document.createElement("div");
        actions.className = "survival-actions";

        var speakBtn = document.createElement("button");
        speakBtn.type = "button";
        speakBtn.className = "btn btn-secondary btn-sm";
        speakBtn.textContent = "ฟังเสียง";
        speakBtn.addEventListener("click", function () {
          AUDIO.speakEnglish(p.en, false);
        });

        var bigBtn = document.createElement("button");
        bigBtn.type = "button";
        bigBtn.className = "btn btn-outline btn-sm";
        bigBtn.textContent = isChineseCourse() ? "จอใหญ่ให้คนจีนอ่าน" : "จอใหญ่ให้ฝรั่งอ่าน";
        bigBtn.addEventListener("click", function () {
          openSurvivalBigModal(p);
        });

        actions.appendChild(speakBtn);
        actions.appendChild(bigBtn);
        card.appendChild(actions);
        gridEl.appendChild(card);
      });
    });
  }

  function renderStoryCampaign() {
    var strip = $("storyCampaignStrip");
    if (!strip) return;
    var chapters = (window.LINGO_DATA && window.LINGO_DATA.CAMPAIGN_CHAPTERS) || [];
    if (!chapters.length) {
      strip.hidden = true;
      return;
    }
    strip.hidden = false;
    var unlockedChanged = false;
    var html = '<div class="campaign-head"><strong>ภารกิจผจญภัยของบักแหล่ (Story Campaign)</strong><span class="muted">เล่นสถานการณ์ให้ครบแต่ละบทเพื่อรับโบนัส XP</span></div><div class="campaign-grid">';
    chapters.forEach(function (ch) {
      var doneCount = 0;
      ch.storyIds.forEach(function (sid) {
        if (state.completedLessons.indexOf("story-" + sid) !== -1) doneCount += 1;
      });
      var total = ch.storyIds.length;
      var cleared = doneCount >= total;
      if (cleared && state.completedLessons.indexOf(ch.id) === -1) {
        state.completedLessons.push(ch.id);
        state.xp += ch.rewardXp;
        state.totalXp += ch.rewardXp;
        state.dailyXp += ch.rewardXp;
        unlockedChanged = true;
        showToast("สำเร็จภารกิจผจญภัย!", ch.title + " รับโบนัส +" + ch.rewardXp + " XP", "trophy");
      }
      var pct = Math.round((doneCount / total) * 100);
      html +=
        '<div class="campaign-card' + (cleared ? " is-cleared" : "") + '">' +
        '<div class="campaign-card-top"><strong>' + ch.title + '</strong><span class="campaign-xp">+' + ch.rewardXp + ' XP</span></div>' +
        '<p class="muted">' + ch.desc + '</p>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<small class="muted">' + (cleared ? "เคลียร์บทนี้แล้ว!" : "คืบหน้า " + doneCount + " / " + total + " ตอน") + '</small>' +
        '</div>';
    });
    html += "</div>";
    strip.innerHTML = html;
    if (unlockedChanged) {
      saveState();
      updateHud();
    }
  }

  function renderStoryHub() {
    renderStoryCampaign();
    var grid = $("storyCardsGrid");
    if (!grid) return;
    grid.innerHTML = "";
    var stories = (window.LINGO_DATA && window.LINGO_DATA.stories) || [];
    if (!stories.length) {
      grid.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:32px 0;">ไม่พบข้อมูลเรื่อง กรุณารีโหลดหน้าใหม่</p>';
      return;
    }
    stories.forEach(function (story) {
      var isDone = state.completedLessons.indexOf("story-" + story.id) !== -1;
      var diffLabel = { beginner: "มือใหม่", intermediate: "กลาง", advanced: "ก้าวหน้า" }[story.difficulty] || story.difficulty;
      var sceneMeta = (DATA.STORY_SCENES_META && DATA.STORY_SCENES_META[story.id]) || null;
      var bannerStyle = sceneMeta
        ? "background: linear-gradient(180deg, rgba(15,23,42,0.22) 0%, rgba(15,23,42,0.82) 100%), url('" + sceneMeta.img + "') center/cover no-repeat"
        : "background:" + story.bgColor;
      var card = document.createElement("div");
      card.className = "story-card" + (isDone ? " is-done" : "");
      card.innerHTML =
        '<div class="story-card-banner is-illustrated" style="' + bannerStyle + '">' +
        '<div class="story-card-order">ตอนที่ ' + story.order + '</div>' +
        '<div class="story-card-title">' + story.titleTh + '</div>' +
        '<div class="story-card-subtitle">' + story.subtitle + '</div>' +
        '</div>' +
        '<div class="story-card-body">' +
        '<span class="story-card-setting">' + story.setting + '</span>' +
        '<div class="story-card-meta">' +
        '<span class="story-difficulty-pill ' + story.difficulty + '">' + diffLabel + '</span>' +
        '<span class="story-xp-pill">+' + story.xpReward + ' XP</span>' +
        '</div>' +
        '</div>';
      var storyCp = getStoryCheckpoint(story.id);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn " + (storyCp ? "btn-primary" : "btn-soft") + " btn-sm story-card-btn";
      btn.textContent = storyCp
        ? (storyCp.phase === "quiz"
          ? ("เล่นต่อ (ทดสอบ " + ((storyCp.quizIdx || 0) + 1) + "/" + (storyCp.totalQuiz || 1) + ")")
          : ("เล่นต่อ (ฉาก " + ((storyCp.sceneIdx || 0) + 1) + "/" + (storyCp.totalScenes || 1) + ")"))
        : (isDone ? "เล่นอีกครั้ง" : "เริ่มเลย");
      btn.addEventListener("click", function (ev) { ev.stopPropagation(); openStory(story.id); });
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.addEventListener("click", function () { openStory(story.id); });
      card.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openStory(story.id); }
      });
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  function openStory(storyId, options) {
    var forceFresh = Boolean(options && options.forceFresh);
    var savedCp = !forceFresh ? getStoryCheckpoint(storyId) : null;
    if (forceFresh) clearStoryCheckpoint(storyId);

    currentStoryId = storyId;
    currentSceneIdx = savedCp ? (savedCp.sceneIdx || 0) : 0;
    currentQuizIdx = savedCp ? (savedCp.quizIdx || 0) : 0;
    storySceneScore = savedCp ? (savedCp.storySceneScore || 0) : 0;
    storyQuizScore = savedCp ? (savedCp.storyQuizScore || 0) : 0;
    storyAnswered = false;
    storyQuizAnswered = false;

    if (savedCp && savedCp.phase === "quiz") {
      var story = getCurrentStory();
      if (story && story.quiz && story.quiz.length) {
        var titleEl = $("storyQuizTitle");
        var subEl = $("storyQuizSubtitle");
        if (titleEl) titleEl.textContent = story.titleTh + " — ทดสอบ";
        if (subEl) subEl.textContent = "ตอบให้ถูกต้อง " + story.quiz.length + " ข้อ เพื่อรับ XP เต็ม";
        renderStoryQuizQuestion();
        switchView("storyquiz");
        showToast("เล่นต่อจากที่ค้างไว้!", "กลับมาที่ช่วงทดสอบข้อ " + (currentQuizIdx + 1) + " แล้ว", "trophy");
        return;
      }
    }

    renderStoryScene();
    switchView("storyscene");
    if (savedCp && currentSceneIdx > 0) {
      showToast("เล่นต่อจากที่ค้างไว้!", "กลับมาที่ฉาก " + (currentSceneIdx + 1) + " แล้ว", "trophy");
    }
  }

  function renderStoryVisualStage(story, sceneIdx, mood) {
    var stage = $("storyVisualStage");
    if (!stage || !story) return;
    var metaMap = DATA.STORY_SCENES_META || {};
    var meta = metaMap[story.id] || { img: "assets/stories/airport.jpg", tint: "none" };
    var scene = story.scenes[sceneIdx];
    var npcLabel = scene ? scene.npcName.split("(")[0].trim() : "NPC";
    var playerSvg = typeof ASSISTANT.getFullBodySvg === "function"
      ? ASSISTANT.getFullBodySvg(mood || "happy", state.equippedOutfit)
      : ASSISTANT.getAvatarSvg(mood || "happy", state.equippedOutfit);
    var npcSvg = typeof DATA.getStoryNpcFullBodySvg === "function"
      ? DATA.getStoryNpcFullBodySvg(story.id)
      : "";
    var isEntrance = !mood || mood === "happy";

    stage.innerHTML =
      '<img class="story-bg-photo" src="' + meta.img + '" alt="" />' +
      '<div class="story-light-overlay" style="background:' + meta.tint + '"></div>' +
      '<div class="story-floor-vignette"></div>' +
      '<span class="story-scene-badge">' + escapeHtml(npcLabel) + " • ฉาก " + (sceneIdx + 1) + "/" + story.scenes.length + "</span>" +
      '<div class="story-particles">' +
      '<span class="story-mote m1"></span><span class="story-mote m2"></span>' +
      '<span class="story-mote m3"></span><span class="story-mote m4"></span>' +
      '<span class="story-mote m5"></span>' +
      "</div>" +
      '<div class="story-stage-actors">' +
      '<div class="story-actor story-actor-player' + (isEntrance ? " is-walking" : "") + '">' +
      '<div class="story-actor-full">' + playerSvg + "</div>" +
      '<span class="story-actor-tag">' + escapeHtml(getCharName()) + "</span>" +
      "</div>" +
      '<div class="story-actor story-actor-npc' + (isEntrance ? " is-walking-npc" : "") + '">' +
      '<div class="story-actor-full">' + npcSvg + "</div>" +
      '<span class="story-actor-tag is-npc">' + escapeHtml(npcLabel) + "</span>" +
      "</div>" +
      "</div>";

    if (isEntrance) {
      setTimeout(function () {
        var actors = stage.querySelectorAll(".story-actor");
        actors.forEach(function (a) {
          a.classList.remove("is-walking", "is-walking-npc");
        });
      }, 1550);
    }
  }

  function renderStoryScene() {
    var story = getCurrentStory();
    if (!story) return;
    var scene = story.scenes[currentSceneIdx];
    if (!scene) { startStoryQuiz(); return; }
    storyAnswered = false;
    if (currentSceneIdx > 0) saveStoryCheckpoint("scene");
    renderStoryVisualStage(story, currentSceneIdx, "happy");

    var total = story.scenes.length;
    var pct = Math.round((currentSceneIdx / total) * 100);
    $("storyProgressFill").style.width = pct + "%";
    $("storyStepLabel").textContent = "ฉาก " + (currentSceneIdx + 1) + " / " + total;
    $("storyContextSetting").textContent = story.setting;
    $("storyContextText").textContent = scene.storyText;
    $("storyContextTh").textContent = scene.storyTh;
    $("storyNpcName").textContent = scene.npcName;
    var npcAvatarEl = $("storyNpcAvatar");
    if (npcAvatarEl) {
      var initials = String(scene.npcName || "NP").trim().slice(0, 2).toUpperCase();
      npcAvatarEl.innerHTML = '<div class="story-npc-portrait">' + escapeHtml(initials) + "</div>";
    }
    $("storyNpcLine").textContent = scene.npcLine;
    $("storyNpcLineTh").innerHTML = (scene.npcPinyin ? '<span class="survival-pinyin" style="display:block;margin-bottom:2px;">' + escapeHtml(scene.npcPinyin) + "</span>" : "") + escapeHtml(scene.npcLineTh || "");
    $("storyTaskLabel").textContent = scene.task;
    $("storyFeedbackPanel").hidden = true;
    var speakNpcBtn = $("btnSpeakNpcLine");
    if (speakNpcBtn) {
      var isStageNote = /^\(.*\)$/.test((scene.npcLine || "").trim());
      speakNpcBtn.hidden = isStageNote;
    }

    // Vocab chips
    var vocabRow = $("storyVocabRow");
    vocabRow.innerHTML = "";
    (scene.vocab || []).forEach(function (v) {
      var chip = document.createElement("div");
      chip.className = "story-vocab-chip";
      chip.innerHTML =
        '<span class="story-vocab-word">' + v.word + '</span>' +
        (v.pinyin ? '<span class="option-pinyin-sub">' + escapeHtml(v.pinyin) + '</span>' : '') +
        (state.hidePhonetics ? '' : '<span class="story-vocab-phonetic">' + (v.phoneticTh || "") + '</span>') +
        '<span class="story-vocab-meaning">' + (v.meaningTh || "") + '</span>';
      chip.addEventListener("click", function () { AUDIO.speakEnglish(v.word, false); });
      vocabRow.appendChild(chip);
    });

    // Choices (shuffled so correct answer position varies)
    storyHintVisible = false;
    var hintBtn = $("btnStoryHintToggle");
    if (hintBtn) {
      hintBtn.textContent = "ดูคำแปลตัวเลือก";
    }
    currentSceneChoices = shuffle(scene.choices || []);
    var choicesEl = $("storyChoices");
    choicesEl.innerHTML = "";
    currentSceneChoices.forEach(function (ch, idx) {
      var row = document.createElement("div");
      row.className = "story-choice-row";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "story-choice-btn";
      var enSpan = document.createElement("span");
      enSpan.className = "story-choice-en";
      enSpan.textContent = ch.text;
      btn.appendChild(enSpan);
      if (ch.pinyin) {
        var pySpan = document.createElement("span");
        pySpan.className = "option-pinyin-sub";
        pySpan.textContent = ch.pinyin;
        btn.appendChild(pySpan);
      }
      if (ch.textTh) {
        var hintSpan = document.createElement("span");
        hintSpan.className = "story-choice-hint-th";
        hintSpan.textContent = ch.textTh;
        hintSpan.hidden = !storyHintVisible;
        btn.appendChild(hintSpan);
      }
      btn.addEventListener("click", function () { handleStoryChoice(idx); });

      var speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "story-choice-speak";
      speakBtn.setAttribute("aria-label", "ฟังเสียงประโยคนี้");
      speakBtn.title = "ฟังเสียงประโยคนี้";
      speakBtn.innerHTML = '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
      speakBtn.addEventListener("click", function () {
        AUDIO.speakEnglish(ch.text, false);
      });

      row.appendChild(btn);
      row.appendChild(speakBtn);
      choicesEl.appendChild(row);
    });

    var isLast = currentSceneIdx >= story.scenes.length - 1;
    $("btnNextScene").textContent = isLast ? "ไปทดสอบสรุป" : "ฉากถัดไป";
    $("btnNextScene").disabled = true;
  }

  var currentMicTargetText = "";
  var storyMicBonusAwarded = false;

  function scoreSpokenWords(target, spoken) {
    if (hasChineseChars(target)) {
      var cleanZh = function (s) {
        return String(s || "").replace(/[\s。！？，、.,!?a-zA-Z0-9]/g, "").split("").filter(Boolean);
      };
      var tChars = cleanZh(target);
      var sChars = cleanZh(spoken);
      if (!tChars.length) return { pct: 0, matched: 0, total: 0 };
      var dpZh = [];
      for (var zi = 0; zi <= tChars.length; zi++) dpZh[zi] = new Array(sChars.length + 1).fill(0);
      for (var zr = 1; zr <= tChars.length; zr++) {
        for (var zc = 1; zc <= sChars.length; zc++) {
          dpZh[zr][zc] = tChars[zr - 1] === sChars[zc - 1]
            ? dpZh[zr - 1][zc - 1] + 1
            : Math.max(dpZh[zr - 1][zc], dpZh[zr][zc - 1]);
        }
      }
      var lcsZh = dpZh[tChars.length][sChars.length];
      var rZh = lcsZh / tChars.length;
      var pZh = sChars.length ? (lcsZh / sChars.length) : 0;
      var fZh = (lcsZh && sChars.length) ? Math.min(100, Math.round((((1 + 1.96) * pZh * rZh) / (1.96 * pZh + rZh)) * 100)) : 0;
      return { pct: fZh, matched: lcsZh, total: tChars.length };
    }
    var clean = function (s) {
      return String(s || "").toLowerCase().replace(/[^a-z0-9'\s]/g, " ").trim().split(/\s+/).filter(Boolean);
    };
    var tWords = clean(target);
    var sWords = clean(spoken);
    var m = tWords.length;
    var n = sWords.length;
    if (!m) return { pct: 0, matched: 0, total: 0 };

    // Longest Common Subsequence (LCS) to enforce proper word order, not bag-of-words
    var dp = [];
    for (var i = 0; i <= m; i++) {
      dp[i] = new Array(n + 1).fill(0);
    }
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        if (tWords[r - 1] === sWords[c - 1]) {
          dp[r][c] = dp[r - 1][c - 1] + 1;
        } else {
          dp[r][c] = Math.max(dp[r - 1][c], dp[r][c - 1]);
        }
      }
    }
    var lcsLen = dp[m][n];
    var rEn = lcsLen / m;
    var pEn = n ? (lcsLen / n) : 0;
    var fEn = (lcsLen && n) ? Math.min(100, Math.round((((1 + 1.96) * pEn * rEn) / (1.96 * pEn + rEn)) * 100)) : 0;
    return {
      pct: fEn,
      matched: lcsLen,
      total: m
    };
  }

  function handleStoryChoice(idx) {
    if (storyAnswered) return;
    storyAnswered = true;
    storyMicBonusAwarded = false;
    var story = getCurrentStory();
    var scene = story.scenes[currentSceneIdx];
    var ch = currentSceneChoices[idx] || scene.choices[idx];
    var btns = $("storyChoices").querySelectorAll(".story-choice-btn");
    var correctChoice = ch;
    btns.forEach(function (b, i) {
      b.disabled = true;
      var item = currentSceneChoices[i] || scene.choices[i];
      if (item && item.isCorrect) {
        b.classList.add("is-correct");
        correctChoice = item;
      } else if (i === idx && !ch.isCorrect) {
        b.classList.add("is-wrong");
      }
      if (item && item.textTh && !b.querySelector(".story-choice-th")) {
        var thSpan = document.createElement("span");
        thSpan.className = "story-choice-th";
        thSpan.textContent = "แปลว่า: " + item.textTh;
        b.appendChild(thSpan);
      }
    });
    if (ch.isCorrect) storySceneScore += 1;
    renderStoryVisualStage(story, currentSceneIdx, ch.isCorrect ? "cheer" : "oops");

    var fb = $("storyFeedbackInner");
    fb.className = "story-feedback-inner " + (ch.isCorrect ? "is-correct" : "is-wrong");
    var rawFb = (ch.feedbackTh || "").trim();
    var fbPrefix = ch.isCorrect
      ? (/^ถูกต้อง/.test(rawFb) ? "" : "ถูกต้อง! ")
      : (/^ไม่ถูก/.test(rawFb) ? "" : "ยังไม่ถูกนะ — ");
    fb.textContent = fbPrefix + rawFb;

    // Setup Speaking Coach for the correct reply
    var coachEl = $("storyMicCoach");
    var targetEl = $("storyMicTargetText");
    var resEl = $("storyMicResult");
    if (coachEl && targetEl && correctChoice && correctChoice.text) {
      currentMicTargetText = correctChoice.text;
      targetEl.innerHTML =
        'ลองพูดประโยคนี้: <strong>"' + escapeHtml(currentMicTargetText) + '"</strong>' +
        (correctChoice.textTh
          ? '<span class="story-mic-th">แปลว่า: ' + escapeHtml(correctChoice.textTh) + "</span>"
          : "");
      if (resEl) {
        resEl.hidden = true;
        resEl.textContent = "";
      }
      coachEl.hidden = false;
    }

    $("storyFeedbackPanel").hidden = false;
    $("btnNextScene").disabled = false;
    saveStoryCheckpoint("scene");
    AUDIO[ch.isCorrect ? "playCorrect" : "playWrong"]();
  }

  function startStoryQuiz() {
    var story = getCurrentStory();
    if (!story || !story.quiz || !story.quiz.length) { showStoryComplete(); return; }
    currentQuizIdx = 0;
    storyQuizScore = 0;
    storyQuizAnswered = false;
    var titleEl = $("storyQuizTitle");
    var subEl = $("storyQuizSubtitle");
    if (titleEl) titleEl.textContent = story.titleTh + " — ทดสอบ";
    if (subEl) subEl.textContent = "ตอบให้ถูกต้อง " + story.quiz.length + " ข้อ เพื่อรับ XP เต็ม";
    renderStoryQuizQuestion();
    switchView("storyquiz");
  }

  function renderStoryQuizQuestion() {
    var story = getCurrentStory();
    if (!story) return;
    var q = story.quiz[currentQuizIdx];
    if (!q) { showStoryComplete(); return; }
    storyQuizAnswered = false;
    saveStoryCheckpoint("quiz");
    var pct = Math.round((currentQuizIdx / story.quiz.length) * 100);
    $("storyQuizFill").style.width = pct + "%";
    $("storyQuizCounter").textContent = "ข้อ " + (currentQuizIdx + 1) + " / " + story.quiz.length;
    $("storyQuizQ").textContent = q.q;
    var fbEl = $("storyQuizFeedback");
    if (fbEl) fbEl.hidden = true;
    var nextBtn = $("btnNextQuiz");
    if (nextBtn) nextBtn.hidden = true;

    var opts = $("storyQuizOptions");
    opts.innerHTML = "";
    var order = shuffle((q.options || []).map(function (_, i) { return i; }));
    order.forEach(function (origIdx) {
      var opt = q.options[origIdx];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "story-quiz-opt";
      btn.setAttribute("data-orig-idx", String(origIdx));
      btn.textContent = opt;
      btn.addEventListener("click", function () { handleStoryQuizAnswer(origIdx); });
      opts.appendChild(btn);
    });
  }

  function handleStoryQuizAnswer(idx) {
    if (storyQuizAnswered) return;
    storyQuizAnswered = true;
    var story = getCurrentStory();
    var q = story.quiz[currentQuizIdx];
    var correct = idx === q.answer;
    if (correct) storyQuizScore += 1;
    var btns = $("storyQuizOptions").querySelectorAll(".story-quiz-opt");
    btns.forEach(function (b, fallbackIdx) {
      var iAttr = b.getAttribute("data-orig-idx");
      var i = iAttr !== null ? parseInt(iAttr, 10) : fallbackIdx;
      b.disabled = true;
      if (i === q.answer) b.classList.add("is-correct");
      else if (i === idx && !correct) b.classList.add("is-wrong");
      if (q.optionsTh && q.optionsTh[i] && !b.querySelector(".story-quiz-opt-th")) {
        var thEl = document.createElement("span");
        thEl.className = "story-quiz-opt-th";
        thEl.textContent = "แปลว่า: " + q.optionsTh[i];
        b.appendChild(thEl);
      }
    });
    var fb = $("storyQuizFeedback");
    if (fb) {
      var ansTh = q.optionsTh && q.optionsTh[q.answer] ? " (" + q.optionsTh[q.answer] + ")" : "";
      fb.className = "story-quiz-feedback " + (correct ? "is-correct" : "is-wrong");
      fb.textContent = correct
        ? "ถูกต้อง!" + (ansTh ? " " + q.options[q.answer] + ansTh : "")
        : "ไม่ถูก คำตอบที่ถูกคือ: " + q.options[q.answer] + ansTh;
      fb.hidden = false;
    }
    var nextBtn = $("btnNextQuiz");
    if (nextBtn) {
      nextBtn.hidden = false;
      var isLast = currentQuizIdx >= story.quiz.length - 1;
      nextBtn.textContent = isLast ? "ดูผลลัพธ์" : "ข้อถัดไป";
    }
    AUDIO[correct ? "playCorrect" : "playWrong"]();
    saveStoryCheckpoint("quiz");
  }

  function makeStoryStar(filled) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "story-star");
    svg.setAttribute("viewBox", "0 0 24 24");
    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z");
    path.setAttribute("fill", filled ? "#FFB300" : "none");
    path.setAttribute("stroke", filled ? "#FFB300" : "#CBD5E1");
    path.setAttribute("stroke-width", "1.5");
    svg.appendChild(path);
    return svg;
  }

  function showStoryComplete() {
    var story = getCurrentStory();
    if (!story) return;
    clearStoryCheckpoint(story.id);
    var totalScenes = story.scenes.length;
    var totalQuiz = story.quiz ? story.quiz.length : 0;
    var pctScene = totalScenes > 0 ? Math.round((storySceneScore / totalScenes) * 100) : 100;
    var pctQuiz = totalQuiz > 0 ? Math.round((storyQuizScore / totalQuiz) * 100) : 100;
    var overallPct = Math.round((pctScene + pctQuiz) / 2);
    var stars = overallPct >= 90 ? 3 : overallPct >= 70 ? 2 : overallPct >= 50 ? 1 : 0;
    var isStoryReplay = state.completedLessons.indexOf("story-" + story.id) !== -1;
    var storyPassed = overallPct >= 50;
    var xpEarned = isStoryReplay
      ? (overallPct >= 80 ? 2 : 0)
      : (storyPassed ? Math.round(story.xpReward * (overallPct / 100)) : 0);

    var avatarEl = $("storyCompleteAvatar");
    if (avatarEl && ASSISTANT) {
      avatarEl.innerHTML = ASSISTANT.getAvatarSvg(storyPassed ? "cheer" : "oops", state.equippedOutfit);
    }

    var titleEl = $("storyCompleteTitle");
    if (titleEl) titleEl.textContent = "จบ: " + story.titleTh;

    $("storyCompleteScores").innerHTML =
      '<div class="story-score-box"><span>ฉาก</span><strong>' + storySceneScore + '/' + totalScenes + '</strong></div>' +
      '<div class="story-score-box"><span>ทดสอบ</span><strong>' + storyQuizScore + '/' + totalQuiz + '</strong></div>' +
      '<div class="story-score-box"><span>XP ได้รับ</span><strong>+' + xpEarned + '</strong></div>';

    var starsEl = $("storyCompleteStars");
    starsEl.innerHTML = "";
    for (var s = 0; s < 3; s++) {
      starsEl.appendChild(makeStoryStar(s < stars));
    }

    $("storyCompleteMsg").textContent = isStoryReplay
      ? (overallPct >= 80
        ? "เล่นซ้ำได้ยอดเยี่ยม! รับโบนัส +2 XP ค่าทบทวนครับ"
        : "เล่นซ้ำจบแล้ว (ต้องได้คะแนน 80% ขึ้นไปจึงจะได้ +2 XP)")
      : (overallPct >= 80
        ? "เก่งมากเลย! คุณสื่อสาร" + (isChineseCourse() ? "ภาษาจีน" : "ภาษาอังกฤษ") + "ได้ยอดเยี่ยม!"
        : storyPassed
          ? "ดีแล้ว! ลองฝึกอีกครั้งเพื่อให้คะแนนดีขึ้น"
          : "คะแนนยังไม่ถึง 50% เลยยังไม่ได้ XP นะครับ ลองใหม่อีกครั้งได้เลย!");

    if (storyPassed) {
      addEarnedXp(xpEarned);
      state.dailyMetrics.lessonsToday += 1;
      if (!isStoryReplay) {
        state.completedLessons.push("story-" + story.id);
      }
      saveState();
      updateHud();
    }
    if (window.BAKLAE_ADMIN) {
      window.BAKLAE_ADMIN.recordStagePlay({
        stageId: "story-" + story.id,
        stageTitle: story.titleTh || story.id,
        stageType: "story",
        passed: storyPassed,
        accuracy: overallPct,
        xp: storyPassed ? xpEarned : 0
      }, state);
    }
    switchView("storycomplete");
  }

  // ============================================
  // END STORY MODE FUNCTIONS
  // ============================================

  function bindEvents() {
    $("btnHomeLogo").addEventListener("click", function () {
      switchView("learn");
    });

    $("tabLearn").addEventListener("click", function () {
      switchView("learn");
    });

    $("tabVocab").addEventListener("click", function () {
      renderVocabBook();
      switchView("vocab");
    });

    if ($("tabGrammar")) {
      $("tabGrammar").addEventListener("click", function () {
        renderGrammarView();
        switchView("grammar");
      });
    }

    if ($("unitSearchInput")) {
      $("unitSearchInput").addEventListener("input", function () {
        if (unitSearchTimer) clearTimeout(unitSearchTimer);
        unitSearchTimer = setTimeout(renderLearningPath, 120);
      });
    }

    document.querySelectorAll("[data-unit-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentUnitFilter = btn.getAttribute("data-unit-filter") || "all";
        document.querySelectorAll("[data-unit-filter]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderLearningPath();
      });
    });

    if ($("tabShop")) {
      $("tabShop").addEventListener("click", function () {
        renderWardrobeShop();
        switchView("shop");
      });
    }

    if ($("tabPractice")) {
      $("tabPractice").addEventListener("click", function () {
        switchView("practice");
      });
    }
    if ($("btnJumpPracticeHub")) {
      $("btnJumpPracticeHub").addEventListener("click", function () {
        switchView("practice");
      });
    }
    if ($("btnPracticeToStory")) {
      $("btnPracticeToStory").addEventListener("click", function () {
        renderStoryHub();
        switchView("story");
      });
    }
    if ($("btnPracticeToSurvival")) {
      $("btnPracticeToSurvival").addEventListener("click", function () {
        renderSurvivalView();
        switchView("survival");
      });
    }
    if ($("btnStoryBackPractice")) {
      $("btnStoryBackPractice").addEventListener("click", function () {
        switchView("practice");
      });
    }
    if ($("btnSurvivalBackPractice")) {
      $("btnSurvivalBackPractice").addEventListener("click", function () {
        switchView("practice");
      });
    }
    if ($("btnTopbarChat")) {
      $("btnTopbarChat").addEventListener("click", function () {
        if ($("btnOpenChatFab")) $("btnOpenChatFab").click();
      });
    }
    if ($("btnAuthOpenReminder")) {
      $("btnAuthOpenReminder").addEventListener("click", function () {
        if ($("authModal")) $("authModal").hidden = true;
        if ($("btnOpenStudyReminder")) $("btnOpenStudyReminder").click();
      });
    }
    if ($("btnAuthToggleSound")) {
      $("btnAuthToggleSound").addEventListener("click", function () {
        state.soundEnabled = !state.soundEnabled;
        saveState();
        updateHud();
      });
    }

    // Profile Switcher (Stats <-> Wardrobe Shop)
    document.querySelectorAll("[data-profile-switch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-profile-switch");
        if (target === "shop") {
          renderWardrobeShop();
          switchView("shop");
        } else {
          openStatsView();
        }
      });
    });

    // Unit Detail Sub-Tabs (Lessons | Mini-Games)
    document.querySelectorAll("#unitSubTabs [data-unit-subtab]").forEach(function (b) {
      b.addEventListener("click", function () {
        setUnitSubTab(b.getAttribute("data-unit-subtab") || "lessons");
      });
    });

    // Survival Mode Sub-Tabs (Phrases | Templates)
    document.querySelectorAll("#survivalModeTabs [data-survival-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.getAttribute("data-survival-mode") || "phrases";
        var isTpl = m === "templates";
        document.querySelectorAll("#survivalModeTabs [data-survival-mode]").forEach(function (x) {
          var act = x === b;
          x.classList.toggle("is-active", act);
          x.setAttribute("aria-selected", String(act));
        });
        if ($("speakTemplatesSection")) $("speakTemplatesSection").hidden = !isTpl;
        if ($("survivalPhrasesPanel")) $("survivalPhrasesPanel").hidden = isTpl;
      });
    });

    // Shop Sub-Tabs (Wardrobe | Customize | Badges)
    document.querySelectorAll("#shopSubTabs [data-shop-subtab]").forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.getAttribute("data-shop-subtab") || "wardrobe";
        document.querySelectorAll("#shopSubTabs [data-shop-subtab]").forEach(function (x) {
          var act = x === b;
          x.classList.toggle("is-active", act);
          x.setAttribute("aria-selected", String(act));
        });
        if ($("shopWardrobePanel")) $("shopWardrobePanel").hidden = m !== "wardrobe";
        if ($("shopCustomCard")) $("shopCustomCard").hidden = m !== "customize";
        if ($("shopBadgesSection")) $("shopBadgesSection").hidden = m !== "badges";
      });
    });

    // Stats Sub-Tabs (Overview | Progress | Leaderboard)
    document.querySelectorAll("#statsSubTabs [data-stats-subtab]").forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.getAttribute("data-stats-subtab") || "overview";
        document.querySelectorAll("#statsSubTabs [data-stats-subtab]").forEach(function (x) {
          var act = x === b;
          x.classList.toggle("is-active", act);
          x.setAttribute("aria-selected", String(act));
        });
        if ($("statsOverviewPanel")) $("statsOverviewPanel").hidden = m !== "overview";
        if ($("statsProgressPanel")) $("statsProgressPanel").hidden = m !== "progress";
        if ($("statsLeaderboardPanel")) $("statsLeaderboardPanel").hidden = m !== "leaderboard";
      });
    });

    function openStatsView() {
      switchView("stats");
      try {
        renderStatsView();
      } catch (err) {
        if (window.console && console.error) console.error("[Stats] render error:", err);
      }
    }

    if ($("tabStats")) {
      $("tabStats").addEventListener("click", openStatsView);
    }

    if ($("btnHudOpenStats")) {
      $("btnHudOpenStats").addEventListener("click", openStatsView);
    }

    if ($("btnStatsBackHome")) {
      $("btnStatsBackHome").addEventListener("click", function () {
        switchView("learn");
      });
    }

    if ($("btnThemeToggle")) {
      $("btnThemeToggle").addEventListener("click", function () {
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveState();
        applyTheme(state.theme);
        AUDIO.playPop();
      });
    }

    // Story Mode Tab (guarded)
    if ($("tabStory")) {
      $("tabStory").addEventListener("click", function () {
        renderStoryHub();
        switchView("story");
      });
    }

    if ($("tabSurvival")) {
      $("tabSurvival").addEventListener("click", function () {
        renderSurvivalView();
        switchView("survival");
      });
    }

    // Story Scene Events
    $("btnBackToStories").addEventListener("click", function () {
      renderStoryHub();
      switchView("story");
    });

    $("btnSpeakNpcLine").addEventListener("click", function () {
      var story = getCurrentStory();
      if (!story) return;
      var scene = story.scenes[currentSceneIdx];
      if (!scene || !scene.npcLine) return;
      if (/[\u0E00-\u0E7F]/.test(scene.npcLine)) {
        AUDIO.speakThai(scene.npcLine, 0, true);
      } else {
        AUDIO.speakEnglish(scene.npcLine, false);
      }
    });

    $("btnNextScene").addEventListener("click", function () {
      var story = getCurrentStory();
      if (!story) return;
      currentSceneIdx += 1;
      if (currentSceneIdx >= story.scenes.length) {
        startStoryQuiz();
      } else {
        renderStoryScene();
      }
    });

    // Story Quiz Events
    $("btnNextQuiz").addEventListener("click", function () {
      var story = getCurrentStory();
      if (!story) return;
      currentQuizIdx += 1;
      if (currentQuizIdx >= story.quiz.length) {
        showStoryComplete();
      } else {
        renderStoryQuizQuestion();
      }
    });

    if ($("btnStoryHintToggle")) {
      $("btnStoryHintToggle").addEventListener("click", function () {
        storyHintVisible = !storyHintVisible;
        $("btnStoryHintToggle").textContent = storyHintVisible ? "ซ่อนคำแปล" : "ดูคำแปลตัวเลือก";
        document.querySelectorAll("#storyChoices .story-choice-hint-th").forEach(function (el) {
          el.hidden = !storyHintVisible;
        });
      });
    }

    if ($("btnMobileHomeToSurvival")) {
      $("btnMobileHomeToSurvival").addEventListener("click", function () {
        renderSurvivalView();
        switchView("survival");
      });
    }

    if ($("btnMobileHomeToStats")) {
      $("btnMobileHomeToStats").addEventListener("click", openStatsView);
    }

    function openPronunciationLab() {
      switchView("pronunciation");
      if (PRON && typeof PRON.open === "function") {
        PRON.open({
          hidePhonetics: Boolean(state.hidePhonetics),
          onRewardXp: function (amt) {
            var earnedToday = Number(state.dailyMetrics.pronXpToday || 0);
            var allowed = Math.max(0, Math.min(Number(amt || 0), 30 - earnedToday));
            if (allowed > 0) {
              state.dailyMetrics.pronXpToday = earnedToday + allowed;
              addEarnedXp(allowed);
              saveState(true);
              updateHud();
            }
          }
        });
      }
    }

    if ($("btnOpenDailyExpr")) {
      $("btnOpenDailyExpr").addEventListener("click", openDailyExprModal);
    }
    if ($("btnCloseDailyExpr") && $("dailyExprModal")) {
      $("btnCloseDailyExpr").addEventListener("click", function () {
        clearDailyExprTimers();
        $("dailyExprModal").hidden = true;
      });
    }
    if ($("dailyExprModal")) {
      $("dailyExprModal").addEventListener("click", function (e) {
        if (e.target === $("dailyExprModal")) {
          clearDailyExprTimers();
          $("dailyExprModal").hidden = true;
        }
      });
    }
    if ($("btnDailyExprNext")) {
      $("btnDailyExprNext").addEventListener("click", function () {
        clearDailyExprTimers();
        dailyExprOffset += 1;
        renderDailyExprModal("happy");
        var expr = ENGAGEMENT && ENGAGEMENT.getDailyExpression(isChineseCourse() ? "zh" : "en", dailyExprOffset);
        if (expr) AUDIO.speakEnglish(expr.phrase, false);
      });
    }
    if ($("btnExprSlow")) {
      $("btnExprSlow").addEventListener("click", function () {
        var expr = ENGAGEMENT && ENGAGEMENT.getDailyExpression(isChineseCourse() ? "zh" : "en", dailyExprOffset);
        if (expr) AUDIO.speakEnglish(expr.phrase, true);
      });
    }
    if ($("btnExprRepeat3")) {
      $("btnExprRepeat3").addEventListener("click", function () {
        clearDailyExprTimers();
        var expr = ENGAGEMENT && ENGAGEMENT.getDailyExpression(isChineseCourse() ? "zh" : "en", dailyExprOffset);
        if (!expr) return;
        if (AUDIO && typeof AUDIO.speakSequence === "function") {
          AUDIO.speakSequence(
            [
              { text: expr.phrase, slow: true, pauseMs: 450 },
              { text: expr.phrase, slow: false, pauseMs: 500 }
            ],
            {
              onDone: function () {
                if ($("dailyExprModal") && !$("dailyExprModal").hidden) {
                  runDailyExprMic();
                }
              }
            }
          );
          return;
        }
        AUDIO.speakEnglish(expr.phrase, false);
        dailyExprRepeatTimers.push(setTimeout(function () {
          AUDIO.speakEnglish(expr.phrase, true);
        }, 2100));
        dailyExprRepeatTimers.push(setTimeout(function () {
          if ($("dailyExprModal") && !$("dailyExprModal").hidden) {
            runDailyExprMic();
          }
        }, 4600));
      });
    }
    if ($("btnExprSpeakMic")) {
      $("btnExprSpeakMic").addEventListener("click", runDailyExprMic);
    }
    if ($("btnStartStreakRepair")) {
      $("btnStartStreakRepair").addEventListener("click", startStreakRepairLesson);
    }
    function handleShareScoreCard(format, customTitle) {
      if (!ENGAGEMENT || typeof ENGAGEMENT.exportScoreCardPng !== "function") return;
      var unifiedCefrShare = (!isChineseCourse() && window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.computeCefrStatus === "function")
        ? window.BAKLAE_DAILY_PLAN.computeCefrStatus()
        : null;
      var scoreInfo = ENGAGEMENT.computeBaklaeScore({
        masteredCount: getUniqueMasteredCount(),
        totalWords: getUniqueWordCount(),
        completedCourseLessons: getCourseCompletedLessonCount(),
        totalCourseLessons: Math.max(1, (DATA.categories || []).length * 3),
        storiesDone: (DATA.stories || []).filter(function (s) {
          return state.completedLessons.indexOf("story-" + s.id) !== -1;
        }).length,
        totalStories: (DATA.stories || []).length || 1,
        placementLevel: state.placementLevel,
        isZh: isChineseCourse(),
        unifiedCefr: unifiedCefrShare
      });
      var profileName = ($("guestProfileLabel") && $("guestProfileLabel").textContent) || "ผู้เรียนบักแหล่";
      ENGAGEMENT.exportScoreCardPng({
        format: format || "landscape",
        lessonTitle: customTitle || "",
        isZh: isChineseCourse(),
        playerName: profileName,
        charName: getCharName(),
        scoreInfo: scoreInfo,
        streak: state.streak,
        xp: state.totalXp || state.xp || 0,
        avatarSvg: ASSISTANT.getAvatarSvg("cheer", state.equippedOutfit)
      }).then(function (result) {
        if (result && result.method === "cancel") return;
        showToast(
          format === "story" ? "การ์ด IG Story พร้อมแล้ว!" : "บันทึกการ์ดคะแนนแล้ว!",
          "ส่งรูปอวดเพื่อนใน LINE หรือ IG Story ได้เลยครับ",
          "trophy"
        );
      }).catch(function () {
        showToast("ไม่สามารถบันทึกภาพได้", "ลองแคปหน้าจอการ์ดนี้แทนได้ครับ", "info");
      });
    }

    if ($("btnShareScoreCard")) {
      $("btnShareScoreCard").addEventListener("click", function () {
        handleShareScoreCard("landscape");
      });
    }
    if ($("btnShareStoryCard")) {
      $("btnShareStoryCard").addEventListener("click", function () {
        handleShareScoreCard("story");
      });
    }
    if ($("btnCompleteShareCard")) {
      $("btnCompleteShareCard").addEventListener("click", function () {
        var title = ($("completeTitle") && $("completeTitle").textContent) || "ผ่านด่านสำเร็จ!";
        handleShareScoreCard("story", title);
      });
    }

    function withLazy(bundleName, fn) {
      if (window.BAKLAE_LAZY && typeof window.BAKLAE_LAZY.ensure === "function") {
        window.BAKLAE_LAZY.ensure(bundleName).then(fn).catch(function () {
          showToast("โหลดโหมดไม่สำเร็จ", "กรุณาเช็กอินเทอร์เน็ตแล้วลองแตะอีกครั้งครับ", "info");
        });
      } else {
        fn();
      }
    }

    function openHskExamHub() {
      withLazy("hsk", function () {
        var engine = window.LINGO_HSK_EXAM;
        if (!engine || !$("hskExamStage")) return;
        if (AUDIO && typeof AUDIO.setTargetLang === "function") {
          AUDIO.setTargetLang("zh");
        }
        switchView("hsk");
        engine.open($("hskExamStage"), {
        getAccountKey: getActiveAccountKey,
        speakChinese: function (txt, slow) {
          if (AUDIO && typeof AUDIO.setTargetLang === "function") AUDIO.setTargetLang("zh");
          AUDIO.speakEnglish(txt, Boolean(slow));
        },
        stopAudio: function () { AUDIO.stopSpeaking(); },
        playCorrect: function () { AUDIO.playCorrect(); },
        playWrong: function () { AUDIO.playWrong(); },
        playPop: function () { AUDIO.playPop(); },
        playComplete: function () { AUDIO.playComplete(); },
        onRewardXp: function (xpAmt, exam, results) {
          var credited = addEarnedXp(xpAmt);
          state.dailyMetrics.lessonsToday = Number(state.dailyMetrics.lessonsToday || 0) + 1;
          saveState(true);
          updateHud();
          if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
            window.BAKLAE_DAILY_PLAN.markStepDone("core");
          }
          if (results && results.passed && credited > 0) {
            showToast("สอบผ่าน " + exam.badge + "!", "ได้ " + results.totalScore + "/" + results.maxScore + " คะแนน (+" + credited + " XP)", "trophy");
          }
        },
        confirmSubmit: function (unansweredCount, onConfirm) {
          showAppConfirm(
            "ยืนยันการส่งข้อสอบ HSK",
            "ยังมีข้อที่ไม่ได้ตอบอีก " + unansweredCount + " ข้อ ต้องการส่งข้อสอบตอนนี้เลยใช่ไหมครับ?",
            onConfirm
          );
        },
        onOpenBootcamp: function () {
          openHskBootcampHub();
        },
        onExit: function () {
          if (AUDIO && typeof AUDIO.setTargetLang === "function") AUDIO.setTargetLang(state.targetLang || "en");
          switchView("learn");
        }
      });
      });
    }

    function openHskBootcampHub() {
      withLazy("hsk", function () {
        var engine = window.LINGO_HSK_BOOTCAMP;
        if (!engine || !$("hskBootcampStage")) return;
        if (AUDIO && typeof AUDIO.setTargetLang === "function") AUDIO.setTargetLang("zh");
        switchView("hskbootcamp");
        engine.open($("hskBootcampStage"), {
        speakChinese: function (text, slow) { AUDIO.speakChinese(text, slow); },
        playCorrect: function () { AUDIO.playCorrect(); },
        playWrong: function () { AUDIO.playWrong(); },
        playPop: function () { AUDIO.playPop(); },
        playComplete: function () { AUDIO.playComplete(); },
        onRewardXp: function (xpAmt, label) {
          var credited = addEarnedXp(xpAmt);
          state.dailyMetrics.lessonsToday = Number(state.dailyMetrics.lessonsToday || 0) + 1;
          saveState(true);
          updateHud();
          if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
            window.BAKLAE_DAILY_PLAN.markStepDone("core");
          }
          if (credited > 0) {
            showToast("ผ่านด่านปูพื้นฐาน HSK!", (label || "HSK Bootcamp") + " (+" + credited + " XP)", "trophy");
          }
        },
        onOpenHskExam: function () {
          openHskExamHub();
        },
        onExit: function () {
          if (AUDIO && typeof AUDIO.setTargetLang === "function") AUDIO.setTargetLang(state.targetLang || "en");
          switchView("learn");
        }
      });
      });
    }

    function openToeicExamHub() {
      withLazy("toeic", function () {
        var engine = window.LINGO_TOEIC_EXAM;
        if (!engine || !$("toeicExamStage")) return;
        if (AUDIO && typeof AUDIO.setTargetLang === "function") AUDIO.setTargetLang("en");
        switchView("toeic");
        engine.open($("toeicExamStage"), {
        speakEnglish: function (text, slow) { AUDIO.speakEnglish(text, slow); },
        playCorrect: function () { AUDIO.playCorrect(); },
        playWrong: function () { AUDIO.playWrong(); },
        playComplete: function () { AUDIO.playComplete(); },
        onRewardXp: function (xpAmt, label) {
          var credited = addEarnedXp(xpAmt);
          state.dailyMetrics.lessonsToday = Number(state.dailyMetrics.lessonsToday || 0) + 1;
          saveState(true);
          updateHud();
          if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
            window.BAKLAE_DAILY_PLAN.markStepDone("core");
          }
          if (credited > 0) {
            showToast("ส่งข้อสอบ TOEIC แล้ว!", (label || "TOEIC") + " (+" + credited + " XP)", "trophy");
          }
        },
        onOpenBootcamp: function () {
          openToeicBootcampHub();
        },
        onExit: function () {
          if (AUDIO && typeof AUDIO.setTargetLang === "function") AUDIO.setTargetLang(state.targetLang || "en");
          switchView("learn");
        }
      });
      });
    }

    function openToeicBootcampHub() {
      withLazy("toeic", function () {
        var engine = window.LINGO_TOEIC_BOOTCAMP;
        if (!engine || !$("toeicBootcampStage")) return;
        if (AUDIO && typeof AUDIO.setTargetLang === "function") AUDIO.setTargetLang("en");
        switchView("toeicbootcamp");
        engine.open($("toeicBootcampStage"), {
        speakEnglish: function (text, slow) { AUDIO.speakEnglish(text, slow); },
        playCorrect: function () { AUDIO.playCorrect(); },
        playWrong: function () { AUDIO.playWrong(); },
        playPop: function () { AUDIO.playPop(); },
        playComplete: function () { AUDIO.playComplete(); },
        onRewardXp: function (xpAmt, label) {
          var credited = addEarnedXp(xpAmt);
          state.dailyMetrics.lessonsToday = Number(state.dailyMetrics.lessonsToday || 0) + 1;
          saveState(true);
          updateHud();
          if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
            window.BAKLAE_DAILY_PLAN.markStepDone("core");
          }
          if (credited > 0) {
            showToast("ผ่านด่านปูพื้นฐาน TOEIC!", (label || "TOEIC Bootcamp") + " (+" + credited + " XP)", "trophy");
          }
        },
        onOpenToeicExam: function () {
          openToeicExamHub();
        },
        onExit: function () {
          if (AUDIO && typeof AUDIO.setTargetLang === "function") AUDIO.setTargetLang(state.targetLang || "en");
          switchView("learn");
        }
      });
      });
    }

    function openListeningClipsHub() {
      withLazy("clips", function () {
        var engine = window.LINGO_LISTENING_CLIPS;
        if (!engine || !$("listeningClipsStage")) return;
        switchView("clips");
        engine.open($("listeningClipsStage"), {
        getLang: function () { return isChineseCourse() ? "zh" : "en"; },
        speakText: function (text, slow) { AUDIO.speakEnglish(text, slow); },
        playCorrect: function () { AUDIO.playCorrect(); },
        playWrong: function () { AUDIO.playWrong(); },
        playComplete: function () { AUDIO.playComplete(); },
        onRewardXp: function (xpAmt, label) {
          var credited = addEarnedXp(xpAmt);
          state.dailyMetrics.lessonsToday = Number(state.dailyMetrics.lessonsToday || 0) + 1;
          saveState(true);
          updateHud();
          if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
            window.BAKLAE_DAILY_PLAN.markStepDone("active");
          }
          if (credited > 0) {
            showToast("ผ่านด่านฟังคลิปเสียง!", (label || "คลิปเสียง") + " (+" + credited + " XP)", "trophy");
          }
        },
        onExit: function () {
          switchView("learn");
        }
      });
      });
    }

    var ttsWarnedOnce = false;
    window.onLingoAudioUnavailable = function () {
      if (ttsWarnedOnce) return;
      ttsWarnedOnce = true;
      showToast("เบราว์เซอร์นี้ยังไม่รองรับเสียงพูด", "แนะนำเปิดผ่าน Chrome หรือ Safari เพื่อให้ฟังเสียงได้ชัดทุกข้อครับ", "info");
    };

    window.BAKLAE_GET_FX_CONTEXT = function () {
      return {
        lang: (state && state.assistantLang) || "th",
        outfit: (state && state.equippedOutfit) || null,
        charName: (state && state.charName) || "บักแหล่"
      };
    };

    if ($("btnOpenHskExam")) {
      $("btnOpenHskExam").addEventListener("click", openHskExamHub);
    }
    if ($("btnOpenHskBootcamp")) {
      $("btnOpenHskBootcamp").addEventListener("click", openHskBootcampHub);
    }
    if ($("btnOpenHskFromHub")) {
      $("btnOpenHskFromHub").addEventListener("click", openHskExamHub);
    }
    if ($("btnOpenToeicExam")) {
      $("btnOpenToeicExam").addEventListener("click", openToeicExamHub);
    }
    if ($("btnOpenToeicBootcamp")) {
      $("btnOpenToeicBootcamp").addEventListener("click", openToeicBootcampHub);
    }
    function openFablesHub() {
      withLazy("fables", function () {
        var engine = window.LINGO_FABLES;
        if (!engine || !$("fablesRoot")) return;
        engine.init({
          showView: function (v) { switchView(v); },
          goHome: function () { switchView(lastHubView || "practice"); },
          getTargetLang: function () { return isChineseCourse() ? "zh" : "en"; },
          awardXp: function (xpAmt, label) {
            var credited = addEarnedXp(xpAmt);
            state.dailyMetrics.lessonsToday = Number(state.dailyMetrics.lessonsToday || 0) + 1;
            saveState(true);
            updateHud();
            if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
              window.BAKLAE_DAILY_PLAN.markStepDone("active");
            }
            if (credited > 0) {
              showToast("อ่านนิทานจบแล้ว!", (label || "นิทานภาพ") + " (+" + credited + " XP)", "trophy");
            }
          }
        });
        engine.openHub();
      });
    }

    if ($("btnOpenWritingLabHome")) {
      $("btnOpenWritingLabHome").addEventListener("click", function () {
        withLazy("writing", function () {
          if (!window.BAKLAE_WRITING_LAB) return;
          switchView("writingLab");
          window.BAKLAE_WRITING_LAB.open();
        });
      });
    }
    if ($("btnOpenReadingLabHome")) {
      $("btnOpenReadingLabHome").addEventListener("click", function () {
        withLazy("reading", function () {
          if (!window.BAKLAE_READING_LAB) return;
          switchView("readingLab");
          window.BAKLAE_READING_LAB.open();
        });
      });
    }
    if ($("btnOpenDictationHome")) {
      $("btnOpenDictationHome").addEventListener("click", function () {
        withLazy("dictation", function () {
          if (!window.BAKLAE_DICTATION) return;
          window.BAKLAE_DICTATION.init(makeStudioHooks("จบชุด Dictation!"));
          window.BAKLAE_DICTATION.openHub();
        });
      });
    }
    if ($("btnOpenConnectedSpeechHome")) {
      $("btnOpenConnectedSpeechHome").addEventListener("click", function () {
        withLazy("connectedSpeech", function () {
          if (!window.BAKLAE_CONNECTED) return;
          window.BAKLAE_CONNECTED.init(makeStudioHooks("จบควิซ Connected Speech!"));
          window.BAKLAE_CONNECTED.openHub();
        });
      });
    }
    if ($("btnOpenRecallSprintHome")) {
      $("btnOpenRecallSprintHome").addEventListener("click", function () {
        withLazy("recallSprint", function () {
          if (!window.BAKLAE_RECALL_SPRINT_LAB) return;
          window.BAKLAE_RECALL_SPRINT_LAB.init(makeStudioHooks("จบ Active Recall!"));
          window.BAKLAE_RECALL_SPRINT_LAB.openHub();
        });
      });
    }
    if ($("btnOpenSpeakingTimerHome")) {
      $("btnOpenSpeakingTimerHome").addEventListener("click", function () {
        withLazy("speakingTimer", function () {
          if (!window.BAKLAE_SPEAKING_TIMER) return;
          window.BAKLAE_SPEAKING_TIMER.init(makeStudioHooks("ซ้อมพูด 1 นาทีสำเร็จ!"));
          window.BAKLAE_SPEAKING_TIMER.openHub();
        });
      });
    }
    if ($("grammarHubTabs")) {
      $("grammarHubTabs").addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest("[data-gh-tab]") : null;
        if (!btn) return;
        var tab = btn.getAttribute("data-gh-tab");
        if (window.BAKLAE_GRAMMAR_HUB && typeof window.BAKLAE_GRAMMAR_HUB.openTab === "function") return;
        withLazy("grammarHub", function () {
          if (window.BAKLAE_GRAMMAR_HUB && typeof window.BAKLAE_GRAMMAR_HUB.openTab === "function") {
            window.BAKLAE_GRAMMAR_HUB.openTab(tab);
          }
        });
      });
    }
    if ($("btnBuyStreakShield")) {
      $("btnBuyStreakShield").addEventListener("click", function () {
        var cur = Number(state.streakShields || 0);
        if (cur >= 2) return;
        if (Number(state.xp || 0) < 50) {
          showToast("XP ยังไม่พอ", "ต้องใช้ 50 XP เพื่อแลกโล่กันไฟดับ 1 ชิ้นครับ", "info");
          return;
        }
        state.xp -= 50;
        state.streakShields = cur + 1;
        saveState(true);
        updateHud();
        AUDIO.playComplete({ silentFx: true });
        showToast("แลกโล่กันไฟดับแล้ว!", "ตอนนี้มีโล่กันไฟดับ " + state.streakShields + "/2 ชิ้น", "trophy");
      });
    }
    if ($("btnOpenStudyReminder")) {
      $("btnOpenStudyReminder").addEventListener("click", function () {
        if (window.BAKLAE_REMINDER && typeof window.BAKLAE_REMINDER.open === "function") {
          window.BAKLAE_REMINDER.open();
        }
      });
    }
    ["btnOpenFeedbackFromAuth", "btnOpenFeedbackFromSettings", "btnOpenFeedbackFromStats", "btnFooterFeedback"].forEach(function (fbId) {
      if ($(fbId)) {
        $(fbId).addEventListener("click", function () {
          if ($("authModal")) $("authModal").hidden = true;
          if ($("voiceSettingsModal")) $("voiceSettingsModal").hidden = true;
          withLazy("feedback", function () {
            if (window.BAKLAE_FEEDBACK && typeof window.BAKLAE_FEEDBACK.open === "function") {
              window.BAKLAE_FEEDBACK.open();
            }
          });
        });
      }
    });
    if ($("btnFooterPrivacy")) {
      $("btnFooterPrivacy").addEventListener("click", function () {
        showAppConfirm(
          "ความเป็นส่วนตัวและการใช้ข้อมูล",
          "1) เว็บไซต์ใช้บัญชี Google เพื่อซิงก์ความคืบหน้าและประวัติแชทข้ามเครื่องของคุณเท่านั้น\n2) ไม่เก็บไฟล์เสียงจากไมโครโฟนไว้บนเซิร์ฟเวอร์\n3) การแจ้งเตือน Push จะส่งเฉพาะเวลาเรียนที่คุณตั้งไว้ และปิดได้ตลอด\n4) หากล็อกอินแล้ว สามารถลบข้อมูลคลาวด์ทั้งหมดได้ทันทีจากหน้าต่างบัญชีผู้เล่น",
          null,
          true
        );
      });
    }
    if ($("mobileSkillsStrip")) {
      $("mobileSkillsStrip").querySelectorAll("[data-mss-target]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var targetId = btn.getAttribute("data-mss-target");
          var targetEl = targetId ? $(targetId) : null;
          if (targetEl) targetEl.click();
        });
      });
    }
    if ($("btnMssMore")) {
      $("btnMssMore").addEventListener("click", function () {
        var hub = document.querySelector("#viewLearn .quick-hub-card");
        if (hub && typeof hub.scrollIntoView === "function") {
          hub.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
    if ($("btnOpenFablesHome")) {
      $("btnOpenFablesHome").addEventListener("click", openFablesHub);
    }
    if ($("btnOpenFablesFromStory")) {
      $("btnOpenFablesFromStory").addEventListener("click", openFablesHub);
    }

    function makeStudioHooks(toastTitle) {
      return {
        showView: function (v) { switchView(v); },
        goHome: function () { switchView(lastHubView || "practice"); },
        getTargetLang: function () { return isChineseCourse() ? "zh" : "en"; },
        awardXp: function (xpAmt, label) {
          var credited = addEarnedXp(xpAmt);
          state.dailyMetrics.lessonsToday = Number(state.dailyMetrics.lessonsToday || 0) + 1;
          saveState(true);
          updateHud();
          if (window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.markStepDone === "function") {
            window.BAKLAE_DAILY_PLAN.markStepDone("active");
          }
          if (credited > 0) {
            showToast(toastTitle, (label || toastTitle) + " (+" + credited + " XP)", "trophy");
          }
        }
      };
    }

    if ($("btnOpenRoleplayHome")) {
      $("btnOpenRoleplayHome").addEventListener("click", function () {
        withLazy("roleplay", function () {
          if (!window.LINGO_ROLEPLAY || !$("roleplayRoot")) return;
          window.LINGO_ROLEPLAY.init(makeStudioHooks("ซ้อมสนทนาสำเร็จ!"));
          window.LINGO_ROLEPLAY.openHub();
        });
      });
    }
    if ($("btnOpenShadowingHome")) {
      $("btnOpenShadowingHome").addEventListener("click", function () {
        withLazy("shadowing", function () {
          if (!window.LINGO_SHADOWING || !$("shadowingRoot")) return;
          window.LINGO_SHADOWING.init(makeStudioHooks("ฝึกพูดตามสำเร็จ!"));
          window.LINGO_SHADOWING.openHub();
        });
      });
    }
    if ($("btnOpenNativeSwipeHome")) {
      $("btnOpenNativeSwipeHome").addEventListener("click", function () {
        withLazy("nativeswipe", function () {
          if (!window.LINGO_NATIVE_SWIPE || !$("nativeSwipeRoot")) return;
          window.LINGO_NATIVE_SWIPE.init(makeStudioHooks("จบรอบปัดการ์ด!"));
          window.LINGO_NATIVE_SWIPE.openHub();
        });
      });
    }
    if ($("btnOpenHanziLabHome")) {
      $("btnOpenHanziLabHome").addEventListener("click", function () {
        withLazy("hsk", function () {
          if (!window.LINGO_HANZI_LAB || !$("hanziLabRoot")) return;
          window.LINGO_HANZI_LAB.init(makeStudioHooks("คัดอักษรจีนสำเร็จ!"));
          window.LINGO_HANZI_LAB.openHub();
        });
      });
    }
    if ($("btnOpenMyScriptsHome")) {
      $("btnOpenMyScriptsHome").addEventListener("click", function () {
        if (!window.LINGO_MY_SCRIPTS || !$("myScriptsRoot")) return;
        var msHooks = Object.assign(makeStudioHooks("ซ้อมบทพูดส่วนตัวสำเร็จ!"), {
          getAccountKey: getActiveAccountKey,
          getAccountLabel: function () {
            var u = CLOUD && typeof CLOUD.getCurrentUser === "function" ? CLOUD.getCurrentUser() : null;
            if (u && (u.name || u.email)) return u.name || u.email;
            return ($("guestProfileLabel") && $("guestProfileLabel").textContent) || "ผู้เรียน (Guest)";
          },
          showToast: showToast
        });
        window.LINGO_MY_SCRIPTS.init(msHooks);
        window.LINGO_MY_SCRIPTS.openHub();
      });
    }

    if ($("btnOpenListeningClips")) {
      $("btnOpenListeningClips").addEventListener("click", openListeningClipsHub);
    }
    if ($("btnOpenListeningClipsHome")) {
      $("btnOpenListeningClipsHome").addEventListener("click", openListeningClipsHub);
    }
    if ($("btnOpenListeningClipsZh")) {
      $("btnOpenListeningClipsZh").addEventListener("click", openListeningClipsHub);
    }
    if ($("btnMobileHomeToClips")) {
      $("btnMobileHomeToClips").addEventListener("click", openListeningClipsHub);
    }

    if ($("btnHomeToPronunciation")) {
      $("btnHomeToPronunciation").addEventListener("click", openPronunciationLab);
    }
    if ($("btnOpenPronFromSurvival")) {
      $("btnOpenPronFromSurvival").addEventListener("click", openPronunciationLab);
    }
    if ($("btnBackFromPron")) {
      $("btnBackFromPron").addEventListener("click", function () {
        switchView("learn");
      });
    }
    if ($("btnRefreshLeaderboard")) {
      $("btnRefreshLeaderboard").addEventListener("click", function () {
        renderLeaderboardBox();
      });
    }

    if ($("unitGamesScopeToggle")) {
      $("unitGamesScopeToggle").querySelectorAll(".scope-pill").forEach(function (btn) {
        btn.addEventListener("click", function () {
          unitGameWordScope = btn.getAttribute("data-scope") || "learned";
          var cat = (DATA.categories || [])[currentUnitIndex];
          var lvl = getLevelMeta(currentLevelId);
          if (cat) renderUnitGamesArcade(cat, lvl);
        });
      });
    }

    // Story Complete Events
    $("btnStoryPlayAgain").addEventListener("click", function () {
      if (currentStoryId) openStory(currentStoryId);
    });

    $("btnStoryBackToHub").addEventListener("click", function () {
      renderStoryHub();
      switchView("story");
    });

    if ($("btnSaveCharName") && $("charNameInput")) {
      var saveCharName = function () {
        var val = ($("charNameInput").value || "").trim().slice(0, 20) || "บักแหล่";
        state.characterName = val;
        saveState();
        AUDIO.playPop();
        syncCharacterNameUI();
        syncLanguageUI(false);
        if ($("shopMessage")) {
          $("shopMessage").textContent = "เปลี่ยนชื่อตัวละครเป็น \"" + val + "\" เรียบร้อยแล้ว!";
        }
      };
      $("btnSaveCharName").addEventListener("click", saveCharName);
      $("charNameInput").addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          saveCharName();
        }
      });
    }

    document.querySelectorAll(".shop-filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentShopSlot = btn.getAttribute("data-slot");
        document.querySelectorAll(".shop-filter-btn").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderWardrobeShop();
      });
    });

    // Dropdown menu for assistant language
    $("langMenuBtn").addEventListener("click", function (e) {
      e.stopPropagation();
      var dropdown = $("langDropdown");
      var isOpen = dropdown.classList.contains("is-open");
      dropdown.classList.toggle("is-open", !isOpen);
      dropdown.hidden = isOpen;
      $("langMenuBtn").setAttribute("aria-expanded", String(!isOpen));
    });

    $("langDropdown").hidden = true;

    document.addEventListener("click", function (e) {
      if (!$("langMenuWrap").contains(e.target)) {
        $("langDropdown").classList.remove("is-open");
        $("langDropdown").hidden = true;
        $("langMenuBtn").setAttribute("aria-expanded", "false");
      }
    });

    document.querySelectorAll(".lang-option").forEach(function (opt) {
      opt.addEventListener("click", function () {
        setAssistantLanguage(opt.getAttribute("data-lang"));
        $("langDropdown").classList.remove("is-open");
        $("langDropdown").hidden = true;
        $("langMenuBtn").setAttribute("aria-expanded", "false");
      });
    });

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setAssistantLanguage(btn.getAttribute("data-set-lang"));
      });
    });

    document.querySelectorAll("[data-target-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setTargetLanguage(btn.getAttribute("data-target-lang"));
      });
    });

    $("btnSoundToggle").addEventListener("click", function () {
      state.soundEnabled = !state.soundEnabled;
      saveState();
      updateHud();
    });

    // V126: Display Preferences (5 Minimal Fonts + 4 Size Scales, Default: Anuphan loopless + Medium)
    var DISPLAY_PREFS_KEY = "baklae_display_prefs_v1";
    var FONT_LABELS = {
      anuphan: "Anuphan (ไม่มีหัว เรียบหรู)",
      ibm: "IBM Plex Thai (ไม่มีหัว มินิมอล)",
      prompt: "Prompt (ไม่มีหัว เรขาคณิต)",
      noto: "Noto Sans Thai (มีหัวคลีน)",
      sarabun: "Sarabun (มีหัวเบา สบายตา)"
    };
    var SIZE_ORDER = ["sm", "md", "lg", "xl"];
    var SIZE_LABELS = {
      sm: "เล็ก (90%)",
      md: "กลาง (100%)",
      lg: "ใหญ่ (110%)",
      xl: "ใหญ่มาก (120%)"
    };

    function loadDisplayPrefs() {
      try {
        var raw = localStorage.getItem(DISPLAY_PREFS_KEY);
        var p = raw ? JSON.parse(raw) : {};
        return {
          font: FONT_LABELS[p.font] ? p.font : "anuphan",
          size: SIZE_LABELS[p.size] ? p.size : "md"
        };
      } catch (e) {
        return { font: "anuphan", size: "md" };
      }
    }

    function syncDisplayPrefsUI(prefs) {
      document.querySelectorAll("#fontPickerGrid [data-app-font]").forEach(function (btn) {
        var active = btn.getAttribute("data-app-font") === prefs.font;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-checked", active ? "true" : "false");
      });
      document.querySelectorAll("#fontSizeControl [data-font-size]").forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-font-size") === prefs.size);
      });
      if ($("fontSizeValueLabel")) {
        $("fontSizeValueLabel").textContent = SIZE_LABELS[prefs.size] || SIZE_LABELS.md;
      }
      var idx = SIZE_ORDER.indexOf(prefs.size);
      if ($("btnFontSizeDown")) $("btnFontSizeDown").disabled = idx <= 0;
      if ($("btnFontSizeUp")) $("btnFontSizeUp").disabled = idx >= SIZE_ORDER.length - 1;
    }

    function applyDisplayPrefs(nextPrefs, shouldSave, toastText) {
      var prefs = {
        font: FONT_LABELS[nextPrefs && nextPrefs.font] ? nextPrefs.font : "anuphan",
        size: SIZE_LABELS[nextPrefs && nextPrefs.size] ? nextPrefs.size : "md"
      };
      document.documentElement.setAttribute("data-font", prefs.font);
      document.documentElement.setAttribute("data-font-size", prefs.size);
      if (window.BAKLAE_LAZY && typeof window.BAKLAE_LAZY.loadFont === "function") {
        window.BAKLAE_LAZY.loadFont(prefs.font);
      }
      if (shouldSave) {
        try { localStorage.setItem(DISPLAY_PREFS_KEY, JSON.stringify(prefs)); } catch (e) { }
      }
      syncDisplayPrefsUI(prefs);
      if (toastText) {
        showToast("ปรับการแสดงผลแล้ว", toastText, "info");
      }
    }

    applyDisplayPrefs(loadDisplayPrefs(), false, "");

    document.querySelectorAll("#fontPickerGrid [data-app-font]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cur = loadDisplayPrefs();
        var nextFont = btn.getAttribute("data-app-font");
        if (!FONT_LABELS[nextFont]) return;
        AUDIO.playPop();
        applyDisplayPrefs({ font: nextFont, size: cur.size }, true, "ฟอนต์ " + FONT_LABELS[nextFont]);
      });
    });

    document.querySelectorAll("#fontSizeControl [data-font-size]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cur = loadDisplayPrefs();
        var nextSize = btn.getAttribute("data-font-size");
        if (!SIZE_LABELS[nextSize]) return;
        AUDIO.playPop();
        applyDisplayPrefs({ font: cur.font, size: nextSize }, true, "ขนาดตัวอักษร: " + SIZE_LABELS[nextSize]);
      });
    });

    if ($("btnFontSizeDown")) {
      $("btnFontSizeDown").addEventListener("click", function () {
        var cur = loadDisplayPrefs();
        var idx = SIZE_ORDER.indexOf(cur.size);
        if (idx > 0) {
          var nextSize = SIZE_ORDER[idx - 1];
          AUDIO.playPop();
          applyDisplayPrefs({ font: cur.font, size: nextSize }, true, "ขนาดตัวอักษร: " + SIZE_LABELS[nextSize]);
        }
      });
    }

    if ($("btnFontSizeUp")) {
      $("btnFontSizeUp").addEventListener("click", function () {
        var cur = loadDisplayPrefs();
        var idx = SIZE_ORDER.indexOf(cur.size);
        if (idx < SIZE_ORDER.length - 1) {
          var nextSize = SIZE_ORDER[idx + 1];
          AUDIO.playPop();
          applyDisplayPrefs({ font: cur.font, size: nextSize }, true, "ขนาดตัวอักษร: " + SIZE_LABELS[nextSize]);
        }
      });
    }

    if ($("btnResetDisplayPrefs")) {
      $("btnResetDisplayPrefs").addEventListener("click", function () {
        AUDIO.playPop();
        applyDisplayPrefs({ font: "anuphan", size: "md" }, true, "คืนค่าเริ่มต้น (Anuphan ไม่มีหัว • ขนาดกลาง)");
      });
    }

    function openDisplayAndVoiceSettings() {
      syncDisplayPrefsUI(loadDisplayPrefs());
      renderThaiVoiceSelector();
      if (window.BAKLAE_LAZY && typeof window.BAKLAE_LAZY.loadFont === "function") {
        ["ibm", "prompt", "noto", "sarabun"].forEach(function (f) {
          window.BAKLAE_LAZY.loadFont(f);
        });
      }
      if ($("voiceSettingsModal")) $("voiceSettingsModal").hidden = false;
    }

    if ($("btnOpenVoiceSettings") && $("voiceSettingsModal")) {
      $("btnOpenVoiceSettings").addEventListener("click", openDisplayAndVoiceSettings);
    }
    if ($("btnOpenDisplayFromAuth") && $("voiceSettingsModal")) {
      $("btnOpenDisplayFromAuth").addEventListener("click", function () {
        if ($("authModal")) $("authModal").hidden = true;
        openDisplayAndVoiceSettings();
      });
    }
    if ($("btnCloseVoiceSettings") && $("voiceSettingsModal")) {
      $("btnCloseVoiceSettings").addEventListener("click", function () {
        $("voiceSettingsModal").hidden = true;
      });
    }
    if ($("voiceSettingsModal")) {
      $("voiceSettingsModal").addEventListener("click", function (e) {
        if (e.target === $("voiceSettingsModal")) $("voiceSettingsModal").hidden = true;
      });
    }

    $("btnHeroListen").addEventListener("click", function () {
      AUDIO.speakThai($("heroSpeechText").textContent, 30, true);
    });

    $("btnToggleBaklaeVoice").addEventListener("click", function () {
      state.baklaeVoiceEnabled = !state.baklaeVoiceEnabled;
      saveState();
      updateHud();
      if (state.baklaeVoiceEnabled) {
        AUDIO.speakThai(
          withCharName(tDialect({
            th: "เปิดเสียงพูดของบักแหล่แล้วครับ",
            isan: "เปิดเสียงบักแหล่แล้วเด้อ",
            north: "เปิดเสียงอู้ของบักแหล่แล้วเน้อ",
            south: "เปิดเสียงแหลงของบักแหล่แล้วนะ"
          })),
          30,
          true
        );
      }
    });

    $("thaiVoiceSelect").addEventListener("change", function () {
      state.preferredThaiVoiceURI = this.value;
      var selectedLabel = (this.options[this.selectedIndex] && this.options[this.selectedIndex].textContent || "").toLowerCase();
      if (state.preferredThaiVoiceURI) {
        if (/premwadee|achara|kanya|female|google ไทย/.test(selectedLabel)) {
          state.voiceGender = "female";
        } else if (/niwat|pattara|male/.test(selectedLabel)) {
          state.voiceGender = "male";
        }
        AUDIO.setVoiceGender(state.voiceGender);
        document.querySelectorAll("[data-voice-gender]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-voice-gender") === state.voiceGender);
        });
      }
      saveState();
      AUDIO.setPreferredThaiVoice(state.preferredThaiVoiceURI);
      renderThaiVoiceSelector();
      var isFem = (state.voiceGender || "female") === "female";
      AUDIO.speakThai(
        state.assistantLang === "isan"
          ? (isFem ? "ทดสอบเสียงบักแหล่ ม่วนบ่จ้า" : "ทดสอบเสียงบักแหล่ ม่วนบ่ครับ")
          : (isFem ? "ทดสอบเสียงพูดค่ะ ฟังเป็นธรรมชาติขึ้นไหมคะ" : "ทดสอบเสียงพูดของบักแหล่ครับ ฟังเป็นธรรมชาติขึ้นไหมครับ"),
        30,
        true
      );
    });

    document.querySelectorAll("[data-voice-gender]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var g = btn.getAttribute("data-voice-gender") === "female" ? "female" : "male";
        state.voiceGender = g;
        // Clear any locked manual voice URI so switching female/male always takes effect immediately
        state.preferredThaiVoiceURI = "";
        saveState();
        AUDIO.setPreferredThaiVoice("");
        AUDIO.setVoiceGender(g);
        renderThaiVoiceSelector();
        document.querySelectorAll("[data-voice-gender]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-voice-gender") === g);
        });
        AUDIO.speakThai(
          g === "female" ? "เปลี่ยนเป็นเสียงผู้หญิงแล้วค่ะ" : "เปลี่ยนเป็นเสียงผู้ชายแล้วครับ",
          30,
          true
        );
      });
    });

    document.querySelectorAll("[data-speech-speed]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var spd = btn.getAttribute("data-speech-speed") || "normal";
        state.speechSpeed = spd;
        saveState();
        AUDIO.setSpeechSpeed(spd);
        document.querySelectorAll("[data-speech-speed]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        var isFem = (state.voiceGender || "female") === "female";
        AUDIO.speakThai(
          spd === "fast"
            ? (isFem ? "ปรับเป็นเสียงเร็วแล้วค่ะ" : "ปรับเป็นเสียงเร็วแล้วครับ")
            : spd === "slow"
              ? (isFem ? "ปรับเป็นเสียงช้าแล้วค่ะ" : "ปรับเป็นเสียงช้าแล้วครับ")
              : (isFem ? "ปรับเป็นเสียงความเร็วกลางแล้วค่ะ" : "ปรับเป็นเสียงความเร็วกลางแล้วครับ"),
          30,
          true
        );
      });
    });

    $("btnRefillHearts").addEventListener("click", function () {
      if (state.hearts >= MAX_HEARTS) return;
      startWeakSpotDrill();
    });

    if ($("btnTogglePhonetics")) {
      $("btnTogglePhonetics").addEventListener("click", function () {
        state.hidePhonetics = !state.hidePhonetics;
        saveState();
        updateHud();
        renderVocabBook(false);
        AUDIO.playPop();
      });
    }

    if ($("btnMobileToSurvival")) {
      $("btnMobileToSurvival").addEventListener("click", function () {
        renderSurvivalView();
        switchView("survival");
      });
    }

    if ($("btnMobileToStats")) {
      $("btnMobileToStats").addEventListener("click", openStatsView);
    }

    if ($("btnOpenPlacement")) {
      $("btnOpenPlacement").addEventListener("click", startPlacementTest);
    }

    if ($("btnClosePlacement")) {
      $("btnClosePlacement").addEventListener("click", function () {
        $("placementModal").hidden = true;
      });
    }

    if ($("placementModal")) {
      $("placementModal").addEventListener("click", function (e) {
        if (e.target === $("placementModal")) $("placementModal").hidden = true;
      });
    }

    // Vocab filters
    $("vocabSearchInput").addEventListener("input", function () {
      if (vocabSearchTimer) clearTimeout(vocabSearchTimer);
      vocabSearchTimer = setTimeout(function () {
        renderVocabBook(true);
      }, 150);
    });
    $("vocabUnitFilter").addEventListener("change", function () { renderVocabBook(true); });
    if ($("vocabLevelFilter")) {
      $("vocabLevelFilter").addEventListener("change", function () { renderVocabBook(true); });
    }
    if ($("btnVocabFilterBookmarked")) {
      $("btnVocabFilterBookmarked").addEventListener("click", function () {
        vocabBookmarkedOnly = !vocabBookmarkedOnly;
        renderVocabBook(true);
      });
    }
    if ($("btnVocabAudioLoop")) {
      $("btnVocabAudioLoop").addEventListener("click", function () {
        if (vocabLoopState.active) {
          stopVocabAudioLoop();
          return;
        }
        var query = ($("vocabSearchInput").value || "").trim().toLowerCase();
        var unitFilter = $("vocabUnitFilter").value;
        var levelFilter = $("vocabLevelFilter") ? $("vocabLevelFilter").value : "all";
        var bmIds = Array.isArray(state.bookmarkedIds) ? state.bookmarkedIds : [];
        var list = getAllWords().filter(function (w) {
          if (vocabBookmarkedOnly && bmIds.indexOf(w.id) === -1) return false;
          if (unitFilter !== "all" && w.unitId !== unitFilter) return false;
          if (levelFilter !== "all" && w.levelId !== levelFilter) return false;
          if (!query) return true;
          return w.word.toLowerCase().indexOf(query) !== -1 || w.meaningTh.toLowerCase().indexOf(query) !== -1;
        });
        startVocabAudioLoop(list);
      });
    }
    if ($("btnStopVocabLoop")) {
      $("btnStopVocabLoop").addEventListener("click", stopVocabAudioLoop);
    }

    // Study mode
    $("btnExitStudy").addEventListener("click", function () {
      if (currentStudy.levelId !== "all") {
        openUnitDetail(currentUnitIndex, currentStudy.levelId);
      } else {
        switchView("learn");
      }
    });

    $("btnStudySpeakNormal").addEventListener("click", function () {
      var ctx = getStudyContext();
      if (ctx && ctx.words[currentStudy.wordIndex]) {
        AUDIO.speakEnglish(ctx.words[currentStudy.wordIndex].word, false);
      }
    });

    $("btnStudySpeakSlow").addEventListener("click", function () {
      var ctx = getStudyContext();
      if (ctx && ctx.words[currentStudy.wordIndex]) {
        AUDIO.speakEnglish(ctx.words[currentStudy.wordIndex].word, true);
      }
    });

    $("btnStudyPrev").addEventListener("click", function () {
      if (currentStudy.wordIndex > 0) {
        currentStudy.wordIndex -= 1;
        renderStudyCard();
      }
    });

    $("btnStudyNext").addEventListener("click", function () {
      var ctx = getStudyContext();
      if (!ctx || !ctx.words.length) return;
      if (currentStudy.wordIndex < ctx.words.length - 1) {
        currentStudy.wordIndex += 1;
        renderStudyCard();
      } else {
        startLessonFromStudy();
      }
    });

    $("btnStartLessonFromStudy").addEventListener("click", startLessonFromStudy);

    // Unit detail view
    $("btnBackToUnits").addEventListener("click", function () {
      switchView("learn");
    });

    $("btnUnitDetailStudy").addEventListener("click", function () {
      openStudyMode(currentUnitIndex, currentLevelId);
    });

    window.addEventListener("baklae:auth-changed", function () {
      syncAccountState(false);
    });
    window.addEventListener("baklae:sync-now", function () {
      syncAccountState(true);
    });

    if ($("btnCycleGuidedNext")) {
      $("btnCycleGuidedNext").addEventListener("click", function () {
        guidedRecIndex += 1;
        renderGuidedNextCard();
        AUDIO.playPop();
      });
    }

    if ($("btnStartDailyPlan")) {
      $("btnStartDailyPlan").addEventListener("click", startDailyPlan);
    }
    if ($("btnToggleUnitFilters") && $("unitsFilterBar")) {
      $("btnToggleUnitFilters").addEventListener("click", function () {
        var bar = $("unitsFilterBar");
        var opening = bar.hidden;
        bar.hidden = !opening;
        $("btnToggleUnitFilters").classList.toggle("is-open", opening);
        $("btnToggleUnitFilters").setAttribute("aria-expanded", opening ? "true" : "false");
        if (opening && $("unitSearchInput")) {
          setTimeout(function () { $("unitSearchInput").focus(); }, 40);
        }
      });
    }
    if ($("heroAvatarBox")) {
      $("heroAvatarBox").addEventListener("click", function () { pokeBaklae("hero"); });
    }
    if ($("lessonAvatarBox")) {
      $("lessonAvatarBox").addEventListener("click", function () { pokeBaklae("lesson"); });
    }
    if ($("mgCompanionAvatar")) {
      $("mgCompanionAvatar").addEventListener("click", function () { pokeBaklae("minigame"); });
    }

    // Lesson arena
    $("btnExitLesson").addEventListener("click", function () {
      var didSave = saveLessonCheckpoint();
      if (currentLesson && currentLesson.meta && (currentLesson.meta.isGrammarStage || currentLesson.meta.isTinglishStage)) {
        renderGrammarView();
        switchView("grammar");
      } else if (currentLesson && !currentLesson.meta.isMistakeReview && !currentLesson.meta.isSrsReview && !currentLesson.meta.isDailyPlan && !currentLesson.meta.isStreakRepair && !currentLesson.meta.isQuickWin) {
        openUnitDetail(currentUnitIndex);
      } else {
        switchView("learn");
      }
      if (didSave) {
        showToast("บันทึกจุดที่เล่นค้างไว้แล้ว", "กลับมาเล่นต่อจากข้อเดิมได้ทุกเมื่อ ไม่ต้องเริ่มใหม่!", "info");
      }
    });

    if ($("btnRestartLesson")) {
      $("btnRestartLesson").addEventListener("click", function () {
        if (!currentLesson || !currentLesson.meta) return;
        startLesson(currentLesson.unit, currentLesson.meta, { forceFresh: true });
        showToast("เริ่มด่านใหม่ตั้งแต่ข้อ 1 แล้ว", "ลุยใหม่ให้เต็มร้อยเลย!", "info");
      });
    }

    if ($("btnResumeSession")) {
      $("btnResumeSession").addEventListener("click", function () {
        resumeLatestMidSession();
      });
    }

    if ($("btnDiscardSession")) {
      $("btnDiscardSession").addEventListener("click", function () {
        var cp = getLatestMidSessionForCurrentLang();
        if (!cp) return;
        if (cp.kind === "story") {
          clearStoryCheckpoint(cp.storyId, cp.targetLang);
          var st = (DATA.stories || []).find(function (s) { return s.id === cp.storyId; });
          if (st) {
            startStory(st.id, { forceFresh: true });
            showToast("เริ่มสถานการณ์ใหม่ตั้งแต่ฉาก 1 แล้ว", "ลุยใหม่ให้เต็มร้อยเลย!", "info");
            return;
          }
        } else {
          clearLessonCheckpoint(cp.lessonId, cp.targetLang);
          var unit = (DATA.categories || []).find(function (c) { return c.id === cp.unitId; });
          if (unit) {
            var meta = getUnitLessonsMeta(unit, cp.levelId || "beginner").find(function (m) { return m.id === cp.lessonId; });
            if (meta) {
              startLesson(unit, meta, { forceFresh: true });
              showToast("เริ่มด่านใหม่ตั้งแต่ข้อ 1 แล้ว", "ลุยใหม่ให้เต็มร้อยเลย!", "info");
              return;
            }
          }
        }
        if (currentView === "unit") renderUnitDetail(currentUnitIndex, currentLevelId);
        showToast("ล้างจุดที่เล่นค้างไว้แล้ว", "สามารถเริ่มเล่นด่านใหม่ตั้งแต่ข้อแรกได้เลย", "info");
      });
    }

    var flushMidSessionOnUnload = function () {
      if (currentView === "lesson") saveLessonCheckpoint();
      else if (currentView === "storyscene") saveStoryCheckpoint("scene");
      else if (currentView === "storyquiz") saveStoryCheckpoint("quiz");
    };
    window.addEventListener("pagehide", flushMidSessionOnUnload);
    window.addEventListener("beforeunload", flushMidSessionOnUnload);

    $("btnLessonAction").addEventListener("click", handleLessonAction);

    $("btnAskHint").addEventListener("click", function () {
      if (!currentLesson) return;
      var ex = currentLesson.exercises[currentLesson.index];
      setLessonMood("think");
      var hint = ASSISTANT.buildExerciseHint(ex, state.assistantLang);
      $("lessonAssistantMsg").textContent = hint;
      AUDIO.playPop();
      AUDIO.speakThai(hint, 120);
    });

    // Complete modal
    $("btnCompleteNext").addEventListener("click", function () {
      var target = currentLesson && currentLesson.nextTarget;
      $("completeModal").hidden = true;
      if (target) {
        startLesson(target.unit, target.meta);
      } else {
        switchView("learn");
      }
    });

    if ($("btnCompleteMinigame")) {
      $("btnCompleteMinigame").addEventListener("click", function () {
        $("completeModal").hidden = true;
        var cat = (DATA.categories || [])[currentUnitIndex];
        var lvl = getLevelMeta(currentLevelId);
        if (cat && MINIGAMES && typeof MINIGAMES.launch === "function") {
          var poolObj = getCategoryMiniGamePool(cat, lvl);
          switchView("minigame");
          MINIGAMES.launch("rain", {
            cat: cat,
            levelName: lvl.name,
            pool: poolObj.pool,
            allCatWords: poolObj.allCatWords,
            audio: AUDIO,
            picCards: PICCARDS,
            onCompanionReact: setMiniGameCompanion,
            onRewardXp: function (amt) {
              addEarnedXp(amt);
              saveState(true);
              updateHud();
            },
            onExit: function () { openUnitDetail(currentUnitIndex); }
          });
        } else {
          openUnitDetail(currentUnitIndex);
        }
      });
    }

    $("btnCompleteDone").addEventListener("click", function () {
      $("completeModal").hidden = true;
      var meta = currentLesson && currentLesson.meta;
      if (meta && meta.isGrammarStage) {
        renderGrammarView();
        switchView("grammar");
      } else if (meta && meta.isTinglishStage) {
        if (typeof renderTinglishSets === "function") renderTinglishSets();
        switchView("grammar");
      } else if (meta && !meta.isMistakeReview && !meta.isSrsReview && !meta.isDailyPlan && !meta.isStreakRepair && !meta.isQuickWin) {
        openUnitDetail(currentUnitIndex);
      } else {
        switchView("learn");
      }
    });

    $("btnCompleteListen").addEventListener("click", function () {
      AUDIO.speakThai($("completeSpeech").textContent, 0, true);
    });

    $("btnStartSpeedMode").addEventListener("click", startSpeedChallenge);

    if ($("btnStartWeakDrill")) {
      $("btnStartWeakDrill").addEventListener("click", startWeakSpotDrill);
    }

    if ($("btnStoryMicSpeak")) {
      $("btnStoryMicSpeak").addEventListener("click", function () {
        var resEl = $("storyMicResult");
        var btn = $("btnStoryMicSpeak");
        if (!AUDIO.isSpeechRecognitionSupported()) {
          if (resEl) {
            resEl.hidden = false;
            resEl.className = "story-mic-result is-warn";
            resEl.textContent = "เบราว์เซอร์นี้ยังไม่รองรับไมโครโฟน (แนะนำใช้ Chrome / Edge)";
          }
          return;
        }
        btn.disabled = true;
        btn.textContent = "กำลังฟัง...";
        if (resEl) {
          resEl.hidden = false;
          resEl.className = "story-mic-result";
          resEl.textContent = "พูดประโยค" + (isChineseCourse() ? "ภาษาจีน" : "ภาษาอังกฤษ") + "ใส่ไมค์ได้เลย...";
        }
        AUDIO.listenEnglishSpeech(
          function (alts) {
            btn.disabled = false;
            btn.textContent = "ฝึกพูดใส่ไมค์";
            var best = { pct: 0, text: alts[0] || "" };
            alts.forEach(function (a) {
              var s = scoreSpokenWords(currentMicTargetText, a);
              if (s.pct > best.pct) best = { pct: s.pct, text: a };
            });
            var ok = best.pct >= 60;
            if (resEl) {
              resEl.hidden = false;
              resEl.className = "story-mic-result " + (ok ? "is-good" : "is-warn");
              resEl.textContent =
                'ได้ยินว่า: "' + best.text + '" • ความแม่นยำ ' + best.pct + "% " +
                (ok ? (storyMicBonusAwarded ? "(ยอดเยี่ยม!)" : "(ยอดเยี่ยม! +2 XP)") : "(ลองพูดช้าๆ ชัดๆ อีกรอบนะ)");
            }
            if (ok && !storyMicBonusAwarded) {
              storyMicBonusAwarded = true;
              addEarnedXp(2);
              saveState();
              updateHud();
              AUDIO.playCorrect();
            }
          },
          function () {
            btn.disabled = false;
            btn.textContent = "ฝึกพูดใส่ไมค์";
            if (resEl) {
              resEl.hidden = false;
              resEl.className = "story-mic-result is-warn";
              resEl.textContent = "ไม่ได้ยินเสียงพูด ลองกดแล้วพูดใกล้ไมค์อีกทีครับ";
            }
          }
        );
      });
    }

    if ($("btnCloseSurvivalBig")) {
      $("btnCloseSurvivalBig").addEventListener("click", function () {
        $("survivalBigModal").hidden = true;
      });
    }
    if ($("survivalBigModal")) {
      $("survivalBigModal").addEventListener("click", function (e) {
        if (e.target === $("survivalBigModal")) $("survivalBigModal").hidden = true;
      });
    }
    if ($("btnSurvivalBigSpeak")) {
      $("btnSurvivalBigSpeak").addEventListener("click", function () {
        var txt = $("survivalBigEn") ? $("survivalBigEn").textContent : "";
        if (txt) AUDIO.speakEnglish(txt, false);
      });
    }
    $("btnExitSpeed").addEventListener("click", function () {
      stopSpeedTimer();
      switchView("learn");
    });
    if ($("btnViewMasteryVocab")) {
      $("btnViewMasteryVocab").addEventListener("click", function () {
        renderVocabBook();
        switchView("vocab");
      });
    }
    if ($("btnStartMistakeReview")) {
      $("btnStartMistakeReview").addEventListener("click", startMistakeReview);
    }
    if ($("btnStartSrsReview")) {
      $("btnStartSrsReview").addEventListener("click", startSrsReview);
    }

    $("btnExportProgress").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "baklae-progress.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    if ($("importProgressFile")) {
      $("importProgressFile").addEventListener("change", function () {
        var file = this.files && this.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var incoming = JSON.parse(String(reader.result || "{}"));
            if (!incoming || typeof incoming !== "object" || typeof incoming.xp !== "number" || !Array.isArray(incoming.completedLessons)) {
              showAppConfirm("ไฟล์ไม่ถูกต้อง", "ไฟล์สำรองไม่ถูกต้อง หรือไม่ใช่ไฟล์ความคืบหน้าของบักแหล่", null, true);
              return;
            }
            showAppConfirm("นำเข้าข้อมูลสำรอง", "ต้องการนำเข้าข้อมูลจากไฟล์นี้แทนที่ความคืบหน้าปัจจุบันในเครื่องใช่ไหมครับ?", function () {
              var importedJson = JSON.stringify(incoming);
              localStorage.setItem(getScopedStorageKey(), importedJson);
              if (getActiveAccountKey() === "guest") {
                localStorage.setItem(STORAGE_KEY, importedJson);
              }
              state = loadState();
              saveState();
              applyTheme(state.theme || "light");
              renderAvatars("happy");
              updateHud();
              renderLearningPath();
              renderWardrobeShop();
              syncCharacterNameUI();
              syncLanguageUI(false);
              showToast("นำเข้าข้อมูลสำเร็จ!", "กู้คืนความคืบหน้าเรียบร้อยแล้ว", "trophy");
            });
          } catch (err) {
            showAppConfirm("อ่านไฟล์ไม่สำเร็จ", "ไม่สามารถอ่านไฟล์ JSON นี้ได้", null, true);
          }
        };
        reader.readAsText(file);
        this.value = "";
      });
    }

    $("btnResetProgress").addEventListener("click", function () {
      showAppConfirm("เริ่มฝึกใหม่ทั้งหมด", "ต้องการล้างคะแนนและเริ่มฝึกใหม่ทั้งหมดใช่ไหมครับ?", function () {
        localStorage.removeItem(getScopedStorageKey());
        if (getActiveAccountKey() === "guest") {
          localStorage.removeItem(STORAGE_KEY);
        }
        state = loadState();
        renderAvatars("happy");
        updateHud();
        renderLearningPath();
        renderWardrobeShop();
        syncCharacterNameUI();
        syncLanguageUI(false);
      });
    });

    // Chat drawer (delegated to js/chat-ui.js)
    initChatUi();

    // Global keyboard shortcuts (1-4, Enter, ArrowLeft/ArrowRight)
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var escTargets = ["survivalBigModal", "placementModal", "completeModal", "voiceSettingsModal", "aiSettingsModal", "authModal", "dailyExprModal", "assistantDrawer"];
        for (var ei = 0; ei < escTargets.length; ei++) {
          var elEsc = $(escTargets[ei]);
          if (elEsc && !elEsc.hidden) {
            elEsc.hidden = true;
            return;
          }
        }
      }
      var tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if ($("assistantDrawer") && !$("assistantDrawer").hidden) return;
      var hasBlockingModal = Boolean(
        ($("authModal") && !$("authModal").hidden) ||
        ($("welcomeModal") && !$("welcomeModal").hidden) ||
        ($("aiSettingsModal") && !$("aiSettingsModal").hidden) ||
        ($("placementModal") && !$("placementModal").hidden) ||
        ($("survivalBigModal") && !$("survivalBigModal").hidden)
      );
      if (hasBlockingModal) return;

      if (currentView === "lesson" && currentLesson) {
        if (e.key >= "1" && e.key <= "4" && !currentLesson.checked) {
          var opts = document.querySelectorAll("#mcOptionsGrid .option-card");
          var idx = parseInt(e.key, 10) - 1;
          if (opts[idx]) {
            e.preventDefault();
            opts[idx].click();
          }
        } else if (e.key === "Enter") {
          if ($("completeModal") && !$("completeModal").hidden) {
            e.preventDefault();
            if ($("btnCompleteNext") && !$("btnCompleteNext").hidden) $("btnCompleteNext").click();
            else if ($("btnCompleteDone")) $("btnCompleteDone").click();
          } else if ($("btnLessonAction") && !$("btnLessonAction").hidden && !$("btnLessonAction").disabled) {
            e.preventDefault();
            $("btnLessonAction").click();
          }
        }
      } else if (currentView === "speed" && speedState.active) {
        if (e.key >= "1" && e.key <= "4") {
          var sOpts = document.querySelectorAll("#speedOptionsGrid .option-card");
          var sIdx = parseInt(e.key, 10) - 1;
          if (sOpts[sIdx]) {
            e.preventDefault();
            sOpts[sIdx].click();
          }
        }
      } else if (currentView === "study") {
        if (e.key === "ArrowLeft" && $("btnStudyPrev") && !$("btnStudyPrev").disabled) {
          e.preventDefault();
          $("btnStudyPrev").click();
        } else if (e.key === "ArrowRight" && $("btnStudyNext")) {
          e.preventDefault();
          $("btnStudyNext").click();
        } else if (e.key === " " && $("btnStudySpeakNormal")) {
          e.preventDefault();
          $("btnStudySpeakNormal").click();
        }
      } else if (currentView === "storyscene") {
        if (e.key >= "1" && e.key <= "3" && !storyAnswered) {
          var cBtns = document.querySelectorAll("#storyChoices .story-choice-btn");
          var cIdx = parseInt(e.key, 10) - 1;
          if (cBtns[cIdx]) {
            e.preventDefault();
            cBtns[cIdx].click();
          }
        } else if (e.key === "Enter" && $("btnNextScene") && !$("btnNextScene").disabled) {
          e.preventDefault();
          $("btnNextScene").click();
        }
      } else if (currentView === "storyquiz") {
        if (e.key >= "1" && e.key <= "4" && !storyQuizAnswered) {
          var qBtns = document.querySelectorAll("#storyQuizOptions .story-quiz-opt");
          var qIdx = parseInt(e.key, 10) - 1;
          if (qBtns[qIdx]) {
            e.preventDefault();
            qBtns[qIdx].click();
          }
        } else if (e.key === "Enter" && $("btnNextQuiz") && !$("btnNextQuiz").hidden) {
          e.preventDefault();
          $("btnNextQuiz").click();
        }
      }
    });
  }

  var isBaklaeSpeaking = false;
  var companionActionTimer = null;

  function startBaklaeCompanionLoop() {
    var homeActions = ["wave", "drink", "snack", "think", "happy"];
    setInterval(function () {
      if (isBaklaeSpeaking) return;
      if (currentView === "learn") {
        var action = homeActions[Math.floor(Math.random() * homeActions.length)];
        setHeroMood(action);
        if (companionActionTimer) clearTimeout(companionActionTimer);
        if (action !== "happy") {
          companionActionTimer = setTimeout(function () {
            if (!isBaklaeSpeaking && currentView === "learn") {
              setHeroMood("happy");
            }
          }, 3600);
        }
      } else if (currentView === "lesson" && currentLesson && !currentLesson.checked) {
        currentLesson.idleTicks = (currentLesson.idleTicks || 0) + 1;
        if (currentLesson.idleTicks >= 2) {
          setLessonMood("sleep");
          if (ASSISTANT.getReaction && $("lessonAssistantMsg")) {
            $("lessonAssistantMsg").textContent = withCharName(ASSISTANT.getReaction("idleSleep", state.assistantLang));
          }
          return;
        }
        var lessonAction = Math.random() < 0.5 ? "drink" : "think";
        setLessonMood(lessonAction);
        if (companionActionTimer) clearTimeout(companionActionTimer);
        companionActionTimer = setTimeout(function () {
          if (!isBaklaeSpeaking && currentView === "lesson" && currentLesson && !currentLesson.checked) {
            setLessonMood("happy");
          }
        }, 3000);
      }
    }, 6800);
  }

  var GRAMMAR_STAGES = DATA.GRAMMAR_STAGES || [];

  function buildGrammarStageTarget(st) {
    var baseExercises = (st.exercises || []).map(function (ex, idx) {
      if (ex && ex.type === "grammar-mc") {
        var cloned = Object.assign({ _grammarMistakeId: st.id + "::" + idx }, ex);
        if (Array.isArray(ex.options) && typeof ex.answer === "number") {
          var tagged = shuffle(ex.options.map(function (opt, oi) {
            return { opt: opt, isAns: oi === ex.answer };
          }));
          cloned.options = tagged.map(function (t) { return t.opt; });
          cloned.answer = tagged.findIndex(function (t) { return t.isAns; });
        }
        return cloned;
      }
      return ex;
    });
    if (!isChineseCourse() && st.order >= 1) {
      var lastSentEx = baseExercises.find(function (e) { return e && e.type === "sentence" && e.sentence && Array.isArray(e.sentence.words); });
      if (lastSentEx) {
        baseExercises.push({ type: "free-write", sentence: lastSentEx.sentence });
      }
    }
    return {
      unit: { id: "grammar", title: "พื้นฐานแต่งประโยค" },
      meta: {
        id: st.id,
        num: String(st.order),
        label: st.title,
        isGrammarStage: true,
        customExercises: [{ type: "grammar-teach", teach: st.teach, stageTitle: st.title }].concat(baseExercises)
      }
    };
  }

  function startGrammarStage(st) {
    var target = buildGrammarStageTarget(st);
    startLesson(target.unit, target.meta);
  }

  function renderGrammarTeachExercise(stage, ex) {
    var t = ex.teach || {};
    var formulaHtml = "";
    if (Array.isArray(t.formulaBlocks) && t.formulaBlocks.length) {
      formulaHtml =
        '<div class="grammar-formula-section">' +
        '<div class="grammar-section-mini-label">สูตรการเรียงคำในประโยค (จำลำดับจากซ้ายไปขวา)</div>' +
        '<div class="grammar-formula-strip">' +
        t.formulaBlocks.map(function (b, bi) {
          var plus = bi > 0 ? '<span class="gf-plus" aria-hidden="true">+</span>' : "";
          return plus +
            '<div class="gf-chip is-role-' + escapeHtml(b.role || "s") + '">' +
            '<span class="gf-role-label">' + escapeHtml(b.label) + "</span>" +
            (b.example ? '<strong class="gf-role-ex">' + escapeHtml(b.example) + "</strong>" : "") +
            "</div>";
        }).join("") +
        "</div>" +
        "</div>";
    }

    var compareHtml = "";
    if (Array.isArray(t.thVsEn) && t.thVsEn.length) {
      compareHtml =
        '<div class="grammar-compare-section">' +
        '<div class="grammar-section-mini-label">เทียบการเรียงคำ: ภาษาไทย vs ภาษาอังกฤษ</div>' +
        t.thVsEn.map(function (c) {
          return '<div class="grammar-compare-card">' +
            '<div class="gc-row is-th"><span class="gc-tag">คิดแบบไทย</span><span>' + escapeHtml(c.thaiLiteral) + "</span></div>" +
            '<div class="gc-row is-bad"><span class="gc-tag">ห้ามแปลตรง</span><s>' + escapeHtml(c.wrongEn) + "</s></div>" +
            '<div class="gc-row is-ok"><span class="gc-tag">เรียงถูก</span><strong>' + escapeHtml(c.rightEn) + "</strong></div>" +
            (c.why ? '<div class="gc-why">' + escapeHtml(c.why) + "</div>" : "") +
            "</div>";
        }).join("") +
        "</div>";
    }

    var trapsHtml = "";
    if (Array.isArray(t.traps) && t.traps.length) {
      trapsHtml =
        '<div class="grammar-traps-box">' +
        '<div class="grammar-traps-title">ข้อควรระวัง (จุดที่พลาดบ่อย)</div>' +
        "<ul>" + t.traps.map(function (tr) { return "<li>" + escapeHtml(tr) + "</li>"; }).join("") + "</ul>" +
        "</div>";
    }

    var tableHtml = "";
    if (t.table) {
      tableHtml += '<div class="grammar-table-wrap"><table class="grammar-table"><thead><tr>';
      t.table[0].forEach(function (h) { tableHtml += "<th>" + h + "</th>"; });
      tableHtml += "</tr></thead><tbody>";
      for (var r = 1; r < t.table.length; r++) {
        tableHtml += "<tr>";
        t.table[r].forEach(function (cell) { tableHtml += "<td>" + cell + "</td>"; });
        tableHtml += "</tr>";
      }
      tableHtml += "</tbody></table></div>";
    }

    var vocabSectionHtml = (t.vocabList && t.vocabList.length)
      ? '<div class="grammar-vocab-section"><div class="grammar-vocab-label">คำศัพท์ที่ใช้ในด่านนี้ (แตะเพื่อฟังเสียง):</div><div class="grammar-vocab-grid" id="grammarTeachVocab"></div></div>'
      : "";

    stage.innerHTML =
      '<div class="exercise-prompt-label">บทเรียนปูพื้นฐาน • ' + ex.stageTitle + "</div>" +
      '<h2 class="exercise-title">' + t.title + "</h2>" +
      '<div class="grammar-teach-box">' +
      formulaHtml +
      '<p class="grammar-lesson-rule">' + t.rule + "</p>" +
      compareHtml +
      tableHtml +
      trapsHtml +
      vocabSectionHtml +
      '<div class="grammar-examples-grid" id="grammarTeachExamples"></div>' +
      "</div>";

    if ($("grammarTeachVocab") && t.vocabList) {
      var vGrid = $("grammarTeachVocab");
      t.vocabList.forEach(function (v) {
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "grammar-vocab-chip";
        chip.innerHTML =
          '<span class="gv-word"><svg class="ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg> ' + v.word + "</span>" +
          '<span class="gv-phon">' + v.phonetic + "</span>" +
          '<span class="gv-mean">' + v.meaning + "</span>";
        chip.addEventListener("click", function () {
          AUDIO.speakEnglish(v.word, false);
        });
        vGrid.appendChild(chip);
      });
    }

    var exGrid = $("grammarTeachExamples");
    (t.examples || []).forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grammar-example-btn";
      btn.innerHTML =
        (item.sit ? '<span class="grammar-sit-tag">กรณีใช้: ' + item.sit + "</span>" : "") +
        '<strong><svg class="ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg> ' + item.en + "</strong><small>" + item.th + "</small>";
      btn.addEventListener("click", function () {
        AUDIO.speakEnglish(item.en, false);
      });
      exGrid.appendChild(btn);
    });
  }

  function resolveGrammarSpeakTarget(rawPrompt) {
    var raw = String(rawPrompt || "").trim();
    if (!raw) return null;
    var hasThai = /[\u0E00-\u0E7F]/.test(raw);
    if (!hasThai) {
      // Pure English or Chinese sentence: replace blanks with a natural pause (not "dot dot dot")
      var cleanForeign = raw.replace(/_{2,}/g, ", ").replace(/\s{2,}/g, " ").trim();
      return { lang: "target", text: cleanForeign, label: "ฟังเสียงประโยค" };
    }
    // Thai prompt with Chinese target word/phrase (e.g. "ทำไมคำว่า 你好 (nǐ + hǎo)...")
    var zhMatch = raw.match(/[\u4E00-\u9FFF][\u4E00-\u9FFF，。？！\s]{0,24}/);
    if (zhMatch && zhMatch[0].trim()) {
      var zhText = zhMatch[0].trim();
      return { lang: "target", text: zhText, label: 'ฟังเสียงคำว่า "' + zhText + '"' };
    }
    // Thai prompt with quoted English target word (e.g. "คำว่า 'Sun' (พระอาทิตย์)...")
    var enQuoteMatch = raw.match(/['"“]([A-Za-z][A-Za-z\s'-]{0,28})['"”]/);
    if (enQuoteMatch && enQuoteMatch[1].trim()) {
      var enWord = enQuoteMatch[1].trim();
      return { lang: "target", text: enWord, label: 'ฟังเสียงคำว่า "' + enWord + '"' };
    }
    // Pure Thai question (e.g. "10,000 ภาษาอังกฤษอ่านว่าอะไร?", "ข้อใดพูดถูกไวยากรณ์จีน?")
    var cleanThai = raw.replace(/_{2,}/g, " ช่องว่าง ").replace(/\s{2,}/g, " ").trim();
    return { lang: "th", text: cleanThai, label: "ฟังเสียงโจทย์ (ภาษาไทย)" };
  }

  function renderGrammarMcExercise(stage, ex) {
    var speakTarget = resolveGrammarSpeakTarget(ex.q);
    stage.innerHTML =
      '<div class="exercise-prompt-label">เลือกคำที่ถูกต้องเพื่อแต่งประโยค</div>' +
      (ex.sit ? '<div class="intro-situation-pill">กรณีใช้: ' + ex.sit + "</div>" : "") +
      '<h2 class="exercise-title">' + ex.q + "</h2>" +
      (ex.qTh ? '<p class="grammar-q-th">' + ex.qTh + "</p>" : "") +
      (speakTarget
        ? '<div class="grammar-mc-audio-row"><button type="button" class="btn btn-outline btn-xs" id="btnGrammarMcSpeak">' + escapeHtml(speakTarget.label) + "</button></div>"
        : "") +
      '<div class="options-grid" id="mcOptionsGrid"></div>';

    if ($("btnGrammarMcSpeak") && speakTarget) {
      $("btnGrammarMcSpeak").addEventListener("click", function () {
        if (speakTarget.lang === "th") {
          AUDIO.speakThai(speakTarget.text, 0);
        } else {
          AUDIO.speakEnglish(speakTarget.text, false);
        }
      });
    }

    var grid = $("mcOptionsGrid");
    ex.options.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      btn.setAttribute("data-opt-idx", String(idx));
      btn.innerHTML = '<span class="option-key">' + (idx + 1) + "</span><span>" + opt + "</span>";
      btn.addEventListener("click", function () {
        if (currentLesson.checked) return;
        currentLesson.selection = idx;
        grid.querySelectorAll(".option-card").forEach(function (c) {
          c.classList.toggle("is-selected", c === btn);
        });
        checkExerciseAnswer(ex);
      });
      grid.appendChild(btn);
    });
  }

  function renderTinglishExercise(stage, ex) {
    var isZh = isChineseCourse();
    stage.innerHTML =
      '<div class="exercise-prompt-label">' + (isZh ? "แก้กับดักไทยปนจีน" : "แก้กับดักภาษาอังกฤษคนไทย (Tinglish Fixer)") + "</div>" +
      '<div class="tinglish-wrong-box">' +
      '<span class="tinglish-tag-bad">แบบแปลตรงตัว (ไม่แนะนำ)</span>' +
      '<strong class="tinglish-wrong-en">' + escapeHtml(ex.wrongEn) + "</strong>" +
      '<span class="tinglish-intent">ความหมายที่อยากสื่อ: "' + escapeHtml(ex.intentTh) + '"</span>' +
      "</div>" +
      '<h2 class="exercise-title">' + (isZh ? "เลือกประโยคธรรมชาติที่คนจีนใช้จริง:" : "เลือกประโยคธรรมชาติที่ฝรั่งใช้จริง:") + "</h2>" +
      '<div class="options-grid" id="mcOptionsGrid"></div>';

    var grid = $("mcOptionsGrid");
    (ex.options || []).forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card option-card-en";
      btn.setAttribute("data-opt-idx", String(idx));
      btn.innerHTML =
        '<span class="option-key">' + (idx + 1) + "</span>" +
        '<span class="option-text-stack"><span class="option-word-en">' + escapeHtml(opt) + "</span></span>" +
        '<span class="option-speak-mini" role="button" tabindex="0" aria-label="ฟังเสียง">' +
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>' +
        "</span>";
      var miniSpk = btn.querySelector(".option-speak-mini");
      if (miniSpk) {
        miniSpk.addEventListener("click", function (ev) {
          ev.stopPropagation();
          AUDIO.speakEnglish(opt, false);
        });
      }
      btn.addEventListener("click", function () {
        if (currentLesson.checked) return;
        currentLesson.selection = idx;
        grid.querySelectorAll(".option-card").forEach(function (c) {
          c.classList.toggle("is-selected", c === btn);
        });
        checkExerciseAnswer(ex);
      });
      grid.appendChild(btn);
    });
  }

  function renderTinglishSets() {
    var grid = $("tinglishSetsGrid");
    if (!grid) return;
    var sets = (DATA && DATA.TINGLISH_SETS) || [];
    grid.innerHTML = "";
    var doneCount = 0;

    var firstPendingId = "";
    sets.forEach(function (s) {
      if (!firstPendingId && state.completedLessons.indexOf(s.id) === -1) firstPendingId = s.id;
    });

    sets.forEach(function (setObj) {
      var isDone = state.completedLessons.indexOf(setObj.id) !== -1;
      var isNextUp = !isDone && setObj.id === firstPendingId;
      if (isDone) doneCount += 1;

      var card = document.createElement("article");
      card.className = "unit-summary-card tinglish-set-card is-compact-row" + (isDone ? " is-done" : (isNextUp ? " is-next-up" : ""));
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      var badgeHtml = isDone
        ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>'
        : ("0" + setObj.order);
      var rightHtml = isNextUp
        ? '<div class="grammar-card-action is-next"><span class="btn btn-primary btn-xs">เริ่มเลย →</span></div>'
        : '<div class="grammar-card-action" aria-hidden="true"><span class="grammar-card-chev' + (isDone ? " is-done" : "") + '"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg></span></div>';
      card.innerHTML =
        '<div class="grammar-card-main">' +
        '<div class="tinglish-num-tile' + (isDone ? " is-done" : (isNextUp ? " is-next-up" : "")) + '" aria-hidden="true">' + badgeHtml + '</div>' +
        '<div class="grammar-card-body">' +
        '<div class="grammar-card-meta-row">' +
        '<span class="unit-num-pill">ชุด ' + setObj.order + '</span>' +
        (isNextUp ? '<span class="unit-next-label">แนะนำถัดไป</span>' : "") +
        '<span class="unit-meta-text">' + (isDone ? "ผ่านแล้ว" : setObj.items.length + " ข้อ · +8 XP") + '</span>' +
        '</div>' +
        '<h3 class="unit-summary-title">' + escapeHtml(setObj.title) + '</h3>' +
        '<p class="unit-summary-sub">' + escapeHtml(setObj.subtitle) + '</p>' +
        '</div>' +
        rightHtml +
        '</div>';

      card.addEventListener("click", function () { startTinglishSet(setObj); });
      card.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); startTinglishSet(setObj); }
      });
      grid.appendChild(card);
    });

    if ($("tinglishProgressPill")) {
      $("tinglishProgressPill").textContent = "ผ่านแล้ว " + doneCount + " / " + sets.length + " ชุด";
    }
  }

  var GRAMMAR_TRACK_META = {
    1: { title: "หมวด 1: ปูพื้นเสียง & โครงสร้างหลัก S\u00A0+\u00A0V\u00A0+\u00A0O", sub: "เริ่มจากศูนย์ — ขึ้นต้น/จบประโยค ประธาน กริยา กรรม และคำขยายนาม" },
    2: { title: "หมวด 2: ขยายคำ & เรียงคำไม่เหมือนไทย", sub: "คำนำหน้านาม, ความเป็นเจ้าของ, วิเศษณ์ 3 แบบ, สูตร M-P-T และ There is/are" },
    3: { title: "หมวด 3: กริยา เทนส์ ปฏิเสธ และคำถาม", sub: "ปัจจุบัน กำลังทำ อดีต และสลับหน้าตั้งคำถามแบบเจ้าของภาษา" },
    4: { title: "หมวด 4: อนาคต เชื่อมประโยคยาว & ใช้งานจริง", sub: "กริยาช่วย, want to/V-ing, คำเชื่อมเหตุผล, who/which/that และเปรียบเทียบ" },
    5: { title: "หมวด 5: พูดใช้งานจริงทุกวัน (ขอร้อง, ประสบการณ์, ปริมาณ & กริยาวลี)", sub: "ขอร้องสุภาพ, เคย/ยังไม่เคย, นับได้-ไม่ได้ และกริยาวลี + ตอบสั้นธรรมชาติ" }
  };

  var GRAMMAR_STAGE_THUMB_BY_ID = {
    "zh-grammar-S0": "assets/grammar/zh-tones.svg",
    "zh-grammar-S0b": "assets/grammar/stage-0.jpg",
    "zh-grammar-S1": "assets/grammar/stage-4.jpg",
    "zh-grammar-S2": "assets/grammar/stage-13.jpg",
    "zh-grammar-S3": "assets/grammar/stage-17.svg",
    "zh-grammar-S4": "assets/grammar/stage-6.jpg",
    "zh-grammar-S5": "assets/grammar/stage-10.svg",
    "zh-grammar-S6": "assets/grammar/stage-22.svg",
    "zh-grammar-S7": "assets/grammar/stage-23.svg"
  };

  var GRAMMAR_STAGE_THUMB_MAP = {
    0: "assets/grammar/stage-0.jpg",
    1: "assets/grammar/stage-1.jpg",
    2: "assets/grammar/stage-2.jpg",
    3: "assets/grammar/stage-3.jpg",
    4: "assets/grammar/stage-4.jpg",
    5: "assets/grammar/stage-5.jpg",
    6: "assets/grammar/stage-6.jpg",
    7: "assets/grammar/stage-7.jpg",
    8: "assets/grammar/stage-8.jpg",
    9: "assets/grammar/stage-9.jpg",
    10: "assets/grammar/stage-10.svg",
    11: "assets/grammar/stage-11.jpg",
    12: "assets/grammar/stage-12.jpg",
    13: "assets/grammar/stage-13.jpg",
    14: "assets/grammar/stage-14.svg",
    15: "assets/grammar/stage-15.svg",
    16: "assets/grammar/stage-16.svg",
    17: "assets/grammar/stage-17.svg",
    18: "assets/grammar/stage-18.svg",
    19: "assets/grammar/stage-19.svg",
    20: "assets/grammar/stage-20.svg",
    21: "assets/grammar/stage-21.svg",
    22: "assets/grammar/stage-22.svg",
    23: "assets/grammar/stage-23.svg",
    24: "assets/grammar/stage-24.svg",
    25: "assets/grammar/stage-25.svg"
  };

  function makeGrammarStageCard(st, opts) {
    var isDone = state.completedLessons.indexOf(st.id) !== -1;
    var isNextUp = Boolean(opts && opts.nextUpId && st.id === opts.nextUpId && !isDone);
    var card = document.createElement("article");
    card.className = "unit-summary-card has-stage-thumb" + (isDone ? " is-done" : (isNextUp ? " is-next-up" : ""));
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    var exCount = Array.isArray(st.exercises) && st.exercises.length ? st.exercises.length : 5;
    var xpLabel = exCount >= 10 ? "+15 XP" : "+10 XP";
    var pillHtml = isDone
      ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg> ด่าน ' + st.order
      : "ด่าน " + st.order;
    var footerHtml = isNextUp
      ? '<span class="unit-next-label">แนะนำถัดไป</span><span class="btn btn-primary btn-xs">เริ่มด่านนี้ →</span>'
      : '<span class="unit-card-cta' + (isDone ? " is-done" : "") + '">' + (isDone ? "เล่นทวน ›" : "เข้าเรียน ›") + '</span>';
    var thumbSrc = GRAMMAR_STAGE_THUMB_BY_ID[st.id] || GRAMMAR_STAGE_THUMB_MAP[st.order] || "";
    var thumbHtml = thumbSrc
      ? '<div class="grammar-card-thumb" aria-hidden="true"><img src="' + thumbSrc + '?v=146" alt="" loading="lazy" decoding="async" /></div>'
      : "";
    var rightActionHtml = isNextUp
      ? '<div class="grammar-card-action is-next"><span class="btn btn-primary btn-xs">เริ่มเลย →</span></div>'
      : '<div class="grammar-card-action" aria-hidden="true"><span class="grammar-card-chev' + (isDone ? " is-done" : "") + '"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg></span></div>';
    card.innerHTML =
      '<div class="grammar-card-main">' +
      thumbHtml +
      '<div class="grammar-card-body">' +
      '<div class="grammar-card-meta-row">' +
      '<span class="unit-num-pill">' + pillHtml + "</span>" +
      (isNextUp ? '<span class="unit-next-label">แนะนำถัดไป</span>' : "") +
      '<span class="unit-meta-text">' + (isDone ? "ผ่านแล้ว" : exCount + " ข้อ · " + xpLabel) + "</span>" +
      "</div>" +
      '<h3 class="unit-summary-title">' + escapeHtml(st.title.replace(/^ด่านที่ \d+(?:\.\d+)?:\s*/, "")) + "</h3>" +
      '<p class="unit-summary-sub">' + escapeHtml(st.subtitle) + "</p>" +
      "</div>" +
      rightActionHtml +
      "</div>";

    card.addEventListener("click", function () { startGrammarStage(st); });
    card.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); startGrammarStage(st); }
    });
    return { card: card, isDone: isDone };
  }

  function renderGrammarView() {
    var grid = $("grammarStagesGrid");
    if (!grid) return;
    grid.innerHTML = "";
    var doneCount = 0;
    var nextUpStage = GRAMMAR_STAGES.find(function (s) {
      return state.completedLessons.indexOf(s.id) === -1;
    });
    var nextUpId = nextUpStage ? nextUpStage.id : "";
    var hasTracks = GRAMMAR_STAGES.some(function (s) { return Boolean(s && s.track); });

    if (hasTracks) {
      grid.classList.add("is-grouped");
      [1, 2, 3, 4, 5].forEach(function (trackNum) {
        var list = GRAMMAR_STAGES.filter(function (s) { return s.track === trackNum; });
        if (!list.length) return;
        var meta = GRAMMAR_TRACK_META[trackNum] || { title: "หมวด " + trackNum, sub: "" };
        var cleanTitle = String(meta.title || "").replace(/^หมวด\s*\d+\s*:\s*/, "");
        var trackDone = 0;
        var block = document.createElement("section");
        block.className = "grammar-track-block";
        var innerGrid = document.createElement("div");
        innerGrid.className = "grammar-stages-grid";
        list.forEach(function (st) {
          var built = makeGrammarStageCard(st, { nextUpId: nextUpId });
          if (built.isDone) { doneCount += 1; trackDone += 1; }
          innerGrid.appendChild(built.card);
        });
        block.innerHTML =
          '<div class="grammar-track-header">' +
          '<div class="grammar-track-head-left">' +
          '<span class="grammar-track-num">0' + trackNum + '</span>' +
          '<div class="grammar-track-copy">' +
          "<h2>" + escapeHtml(cleanTitle) + "</h2>" +
          (meta.sub ? "<p>" + escapeHtml(meta.sub) + "</p>" : "") +
          "</div>" +
          "</div>" +
          '<span class="grammar-track-progress">' + trackDone + " / " + list.length + " ด่าน</span>" +
          "</div>";
        block.appendChild(innerGrid);
        grid.appendChild(block);
      });
    } else {
      grid.classList.remove("is-grouped");
      GRAMMAR_STAGES.forEach(function (st) {
        var built = makeGrammarStageCard(st, { nextUpId: nextUpId });
        if (built.isDone) doneCount += 1;
        grid.appendChild(built.card);
      });
    }

    if ($("grammarPageTitle")) {
      $("grammarPageTitle").textContent = isChineseCourse()
        ? "ปูพื้นฐานจีน & พินอิน"
        : "แต่งประโยค";
    }
    if ($("grammarProgressPill")) {
      $("grammarProgressPill").textContent = doneCount + " / " + GRAMMAR_STAGES.length + " ด่าน";
    }
    renderTinglishSets();
  }

  function computeTestOutLessonIds(levelId) {
    if (PLACEMENT_ENGINE && typeof PLACEMENT_ENGINE.computeTestOutIds === "function") {
      return PLACEMENT_ENGINE.computeTestOutIds(levelId, isChineseCourse(), GRAMMAR_STAGES, DATA.categories, getUnitLessonsMeta);
    }
    return [];
  }

  function applyPlacementOutcome(levelId, cefrLabel, skillSummary, skipEasyStages) {
    state.placementLevel = levelId;
    state.cefrEstimate = cefrLabel;
    state.placementSkillScores = skillSummary;
    currentLevelId = levelId;

    var testOutIds = skipEasyStages ? computeTestOutLessonIds(levelId) : [];
    state.testedOutLessons = testOutIds.slice();
    testOutIds.forEach(function (id) {
      if (state.completedLessons.indexOf(id) === -1) {
        state.completedLessons.push(id);
      }
    });

    if (!state.placementRewarded) {
      state.placementRewarded = true;
      addEarnedXp(10);
    }
    if (!state.courseMeta || typeof state.courseMeta !== "object") {
      state.courseMeta = { en: {}, zh: {} };
    }
    state.courseMeta[isChineseCourse() ? "zh" : "en"] = {
      placementLevel: state.placementLevel,
      cefrEstimate: state.cefrEstimate,
      placementRewarded: Boolean(state.placementRewarded),
      testedOutLessons: state.testedOutLessons.slice(),
      placementSkillScores: state.placementSkillScores
    };
    saveState(true);
    updateHud();
    renderLearningPath();
    if ($("grammarProgressPill") || currentView === "grammar") renderGrammarView();
    if (testOutIds.length > 0) {
      showToast("ปลดล็อกข้ามระดับแล้ว!", "ข้ามบทพื้นฐาน " + testOutIds.length + " ด่านให้เรียบร้อย คุณเริ่มที่ " + cefrLabel + " ได้เลย", "trophy");
    }
  }

  function startPlacementTest() {
    if (PLACEMENT_ENGINE && typeof PLACEMENT_ENGINE.start === "function") {
      PLACEMENT_ENGINE.start({
        getData: function () { return DATA; },
        getAudio: function () { return AUDIO; },
        isChinese: isChineseCourse,
        getGrammarStages: function () { return GRAMMAR_STAGES; },
        getUnitLessonsMeta: getUnitLessonsMeta,
        onApplyOutcome: applyPlacementOutcome
      });
    }
  }

  var openPlacementModal = startPlacementTest;

  function renderLeaderboardBox() {
    var box = $("statsLeaderboardBox");
    var lbl = $("leaderboardWeekLabel");
    if (!box) return;
    var wk = (CLOUD && typeof CLOUD.getIsoWeekKey === "function") ? CLOUD.getIsoWeekKey() : "";
    if (lbl && wk) {
      lbl.textContent = "สัปดาห์ " + wk + " • XP สัปดาห์นี้ของคุณ: " + Number(state.weeklyXp || 0) + " XP";
    }
    if (!CLOUD || !CLOUD.isConfigured() || !CLOUD.getCurrentUser()) {
      box.innerHTML = '<div class="leaderboard-empty">เข้าสู่ระบบด้วย Google ในปุ่มบัญชีด้านบน เพื่อร่วมจัดอันดับประจำสัปดาห์กับผู้เรียนทุกคน</div>';
      return;
    }
    box.innerHTML = '<div class="leaderboard-empty">กำลังโหลดตารางอันดับ...</div>';
    CLOUD.updateWeeklyLeaderboard(state).then(function () {
      return CLOUD.fetchWeeklyLeaderboard(20);
    }).then(function (res) {
      if (!res || !res.entries || !res.entries.length) {
        box.innerHTML = '<div class="leaderboard-empty">ยังไม่มีผู้ทำคะแนนในสัปดาห์นี้ — ผ่านด่านแรกเพื่อขึ้นอันดับ 1 เลย!</div>';
        return;
      }
      box.innerHTML = res.entries.map(function (row, idx) {
        var rank = idx + 1;
        var rankCls = rank === 1 ? " is-gold" : rank === 2 ? " is-silver" : rank === 3 ? " is-bronze" : "";
        return (
          '<div class="leaderboard-row' + (row.isMe ? " is-me" : "") + '">' +
          '<span class="lb-rank' + rankCls + '">' + rank + "</span>" +
          '<div class="lb-info">' +
          '<strong>' + escapeHtml(row.displayName) + (row.isMe ? " (คุณ)" : "") + "</strong>" +
          '<small>' + escapeHtml(row.charName) + " • ต่อเนื่อง " + row.streak + " วัน</small>" +
          "</div>" +
          '<span class="lb-xp">' + row.weeklyXp + " XP</span>" +
          "</div>"
        );
      }).join("");
    }).catch(function () {
      box.innerHTML = '<div class="leaderboard-empty">โหลดตารางอันดับไม่สำเร็จชั่วคราว กดรีเฟรชอันดับอีกครั้งได้ครับ</div>';
    });
  }

  function renderStatsView() {
    try { renderLeaderboardBox(); } catch (e) { }
    var summaryGrid = $("statsSummaryGrid");
    var levelBox = $("statsLevelBreakdown");
    var catBox = $("statsCategoryList");
    if (!summaryGrid || !levelBox || !catBox) return;
    var allWords = getAllWords();
    var completedArr = Array.isArray(state.completedLessons) ? state.completedLessons : [];
    var masteredArr = Array.isArray(state.masteredIds) ? state.masteredIds : [];

    var uniqueTotal = getUniqueWordCount();
    var masteredCount = getUniqueMasteredCount();
    var masteredPct = uniqueTotal ? Math.round((masteredCount / uniqueTotal) * 100) : 0;
    var storyDone = (DATA.stories || []).filter(function (s) {
      return completedArr.indexOf("story-" + s.id) !== -1;
    }).length;
    var lessonDone = getCourseCompletedLessonCount();

    var unifiedCefr = (!isChineseCourse() && window.BAKLAE_DAILY_PLAN && typeof window.BAKLAE_DAILY_PLAN.computeCefrStatus === "function")
      ? window.BAKLAE_DAILY_PLAN.computeCefrStatus()
      : null;

    if (ENGAGEMENT && typeof ENGAGEMENT.computeBaklaeScore === "function" && $("baklaeScoreCard")) {
      var sc = ENGAGEMENT.computeBaklaeScore({
        masteredCount: masteredCount,
        totalWords: uniqueTotal,
        completedCourseLessons: lessonDone,
        totalCourseLessons: Math.max(1, (DATA.categories || []).length * 3),
        storiesDone: storyDone,
        totalStories: (DATA.stories || []).length || 1,
        placementLevel: state.placementLevel,
        isZh: isChineseCourse(),
        unifiedCefr: unifiedCefr
      });
      if ($("baklaeScoreNum")) $("baklaeScoreNum").textContent = String(sc.score);
      if ($("baklaeScoreCefr")) $("baklaeScoreCefr").textContent = sc.cefr;
      if ($("baklaeScoreLabel")) $("baklaeScoreLabel").textContent = sc.label;
      if ($("baklaeScoreCanDo")) $("baklaeScoreCanDo").textContent = sc.canDo;
    }

    var testedOutCnt = Array.isArray(state.testedOutLessons) ? state.testedOutLessons.length : 0;
    var levelBadgeVal = state.cefrEstimate
      ? state.cefrEstimate.replace(/\s*\(.*$/, "").trim()
      : (state.placementLevel
        ? state.placementLevel.toUpperCase()
        : (unifiedCefr ? ("ประเมินเบื้องต้น " + unifiedCefr.cefr) : "ยังไม่วัด"));
    var cards = [
      { label: isChineseCourse() ? "ระดับความสามารถ (HSK)" : "ระดับความสามารถ (CEFR)", val: levelBadgeVal, sub: state.cefrEstimate || "กด 'วัดระดับ 1 นาที' เพื่อสอบข้ามบทง่าย" },
      { label: "XP สะสมทั้งหมด", val: state.totalXp + " XP", sub: "วันนี้ +" + state.dailyXp + " XP · แต้มแลกชุด " + state.xp + " XP" },
      { label: "เรียนต่อเนื่อง", val: state.streak + " วัน", sub: "โล่กันไฟดับ: " + Number(state.streakShields || 0) + "/2 ชิ้น" },
      { label: "คำศัพท์ที่จำได้", val: masteredCount + " / " + uniqueTotal, sub: "คำไม่ซ้ำ • คิดเป็น " + masteredPct + "% ของคลัง" },
      { label: "ด่านที่ผ่านแล้ว", val: lessonDone + " ด่าน", sub: (testedOutCnt ? "สอบข้ามบทง่าย " + testedOutCnt + " ด่าน • " : "") + "สถานการณ์ " + storyDone + " ตอน" },
      { label: "สถิติโหมด 60 วิ", val: getCourseSpeedBest() + " คะแนน", sub: "คำที่ถึงเวลาทบทวน: " + getDueSrsWords().length + " คำ" }
    ];

    summaryGrid.innerHTML = cards.map(function (c) {
      return (
        '<div class="stats-summary-card">' +
        '<span class="stats-card-label">' + c.label + "</span>" +
        '<strong class="stats-card-val">' + c.val + "</strong>" +
        '<small class="muted">' + c.sub + "</small>" +
        "</div>"
      );
    }).join("");

    // V123: Render Special Modes & Exam Mastery Grid (live counts + one-tap jump!)
    var modesGrid = $("statsModesGrid");
    if (modesGrid) {
      var isZhNow = isChineseCourse();
      var langKey = isZhNow ? "zh" : "en";
      var rpProg = readJsonStorageSafe("baklae_roleplay_progress_v1");
      var rpAll = (DATA.ROLEPLAY_SCENARIOS || []).filter(function (s) { return s.lang === langKey; });
      var rpTotal = rpAll.length || (isZhNow ? 12 : 16);
      var rpDone = rpAll.length
        ? rpAll.filter(function (s) { return rpProg[s.id] && rpProg[s.id].done; }).length
        : Object.keys(rpProg).filter(function (k) { return k.indexOf("rp-" + langKey + "-") === 0 && rpProg[k] && rpProg[k].done; }).length;

      var shProg = readJsonStorageSafe("baklae_shadowing_progress_v1");
      var shAll = (DATA.SHADOWING_PACKS || []).filter(function (p) { return p.lang === langKey; });
      var shTotal = shAll.length || (isZhNow ? 12 : 16);
      var shDone = shAll.length
        ? shAll.filter(function (p) { return shProg[p.id] && shProg[p.id].done; }).length
        : Object.keys(shProg).filter(function (k) { return k.indexOf("sh-" + langKey + "-") === 0 && shProg[k] && shProg[k].done; }).length;

      var fbProg = readJsonStorageSafe("baklae_fables_progress_v1");
      var fbAll = (DATA.FABLES || []).filter(function (f) { return f.lang === langKey; });
      var fbTotal = fbAll.length || 6;
      var fbDone = fbAll.length
        ? fbAll.filter(function (f) { return fbProg[f.id] && fbProg[f.id].completed; }).length
        : Object.keys(fbProg).filter(function (k) { return (isZhNow ? k.indexOf("zh") !== -1 : k.indexOf("zh") === -1) && fbProg[k] && fbProg[k].completed; }).length;

      var clipsProg = readJsonStorageSafe("baklae_clips_best_v1");
      var clipsAll = (DATA.LISTENING_CLIPS && DATA.LISTENING_CLIPS[langKey]) || [];
      var clipsTotal = clipsAll.length || (isZhNow ? 14 : 26);
      var clipsDone = clipsAll.length
        ? clipsAll.filter(function (c) { return Boolean(clipsProg[c.id]); }).length
        : Object.keys(clipsProg).filter(function (k) { return k.indexOf("clip-" + langKey + "-") === 0 && Boolean(clipsProg[k]); }).length;

      var nsBest = 0;
      try { nsBest = Number(localStorage.getItem("baklae_native_swipe_best_v1") || 0) || 0; } catch (e) { }

      var tiles = [];
      if (isZhNow) {
        var hskBests = readJsonStorageSafe("baklae_hsk_exams_v1::" + getActiveAccountKey());
        var hskPassed = Object.keys(hskBests).filter(function (k) { return hskBests[k] && hskBests[k].passed; }).length;
        var hskTop = Object.keys(hskBests).reduce(function (m, k) { return Math.max(m, Number((hskBests[k] && hskBests[k].score) || 0)); }, 0);
        var hskBootProg = readJsonStorageSafe("baklae_hsk_bootcamp_v1");
        var hskBootDone = Object.keys(hskBootProg).filter(function (k) { return hskBootProg[k] && hskBootProg[k].completed; }).length;
        var hskBootTot = (DATA.HSK_BOOTCAMP && DATA.HSK_BOOTCAMP.stages ? DATA.HSK_BOOTCAMP.stages.length : 8);
        var hzAll = DATA.HANZI_STROKES || [];
        var hzProg = readJsonStorageSafe("baklae_hanzi_mastery_v1");
        var hzTotal = hzAll.length || 80;
        var hzDone = hzAll.length
          ? hzAll.filter(function (h) { return Boolean(hzProg[h.char]); }).length
          : Object.keys(hzProg).filter(function (k) { return Boolean(hzProg[k]); }).length;

        tiles.push({ name: "สอบ HSK 1–3", badge: "สอบผ่าน " + hskPassed + "/3", val: hskTop ? hskTop + " คะแนน" : "ยังไม่สอบ", sub: "จำลองสอบจริงสากล", pct: Math.round((hskPassed / 3) * 100), action: "hsk" });
        tiles.push({ name: "ปูพื้น HSK", badge: hskBootDone + "/" + hskBootTot + " ด่าน", val: Math.round((hskBootDone / Math.max(1, hskBootTot)) * 100) + "%", sub: "เทคนิค + แบบฝึก 8 ด่าน", pct: Math.round((hskBootDone / Math.max(1, hskBootTot)) * 100), action: "hskboot" });
        tiles.push({ name: "คัดอักษรจีน", badge: hzDone + "/" + hzTotal + " ตัว", val: Math.round((hzDone / Math.max(1, hzTotal)) * 100) + "%", sub: "ลำดับขีด HSK 1–3", pct: Math.round((hzDone / Math.max(1, hzTotal)) * 100), action: "hanzi" });
      } else {
        var toeicBests = readJsonStorageSafe("baklae_toeic_best_v1");
        var toeicTop = Object.keys(toeicBests).reduce(function (m, k) { return Math.max(m, Number((toeicBests[k] && toeicBests[k].scaledTotal) || 0)); }, 0);
        var toeicCount = Object.keys(toeicBests).length;
        var toeicBootProg = readJsonStorageSafe("baklae_toeic_bootcamp_v1");
        var toeicBootDone = Object.keys(toeicBootProg).filter(function (k) { return toeicBootProg[k] && toeicBootProg[k].completed; }).length;
        var toeicBootTot = (DATA.TOEIC_BOOTCAMP && DATA.TOEIC_BOOTCAMP.stages ? DATA.TOEIC_BOOTCAMP.stages.length : 8);

        tiles.push({ name: "ห้องสอบ TOEIC", badge: toeicCount + "/3 ชุด", val: toeicTop ? toeicTop + " / 990" : "ยังไม่สอบ", sub: "จำลอง Part 1–7", pct: Math.min(100, Math.round((toeicTop / 990) * 100)), action: "toeic" });
        tiles.push({ name: "ปูพื้น TOEIC", badge: toeicBootDone + "/" + toeicBootTot + " ด่าน", val: Math.round((toeicBootDone / Math.max(1, toeicBootTot)) * 100) + "%", sub: "กลยุทธ์ทำข้อสอบไว", pct: Math.round((toeicBootDone / Math.max(1, toeicBootTot)) * 100), action: "toeicboot" });

        var wlProg = readJsonStorageSafe("baklae_writing_progress_v1");
        var wlTot = (window.BAKLAE_WRITING_PROMPTS || []).length || 18;
        var wlDone = Object.keys(wlProg).filter(function (k) { return wlProg[k] && wlProg[k].passed; }).length;
        var rlProg = readJsonStorageSafe("baklae_reading_progress_v1");
        var rlTot = (window.BAKLAE_READING_ARTICLES || []).length || 32;
        var rlDone = Object.keys(rlProg).filter(function (k) { return rlProg[k] && rlProg[k].done; }).length;
        var ghProg = readJsonStorageSafe("baklae_grammar_hub_v1");
        var ghData = window.BAKLAE_GRAMMAR_CHEATSHEET || {};
        var ghTot = ((ghData.tenses || []).length + (ghData.traps || []).length) || 18;
        var ghDone = Object.keys(ghProg).filter(function (k) { return ghProg[k] && ghProg[k].done; }).length;

        tiles.push({ name: "ฝึกเขียน & ตรวจ AI", badge: wlDone + "/" + wlTot + " โจทย์", val: Math.round((wlDone / Math.max(1, wlTot)) * 100) + "%", sub: "แชท-อีเมล • เทียบเจ้าของภาษา", pct: Math.round((wlDone / Math.max(1, wlTot)) * 100), action: "writing" });
        tiles.push({ name: "อ่านบทความ (A1–B2)", badge: rlDone + "/" + rlTot + " เรื่อง", val: Math.round((rlDone / Math.max(1, rlTot)) * 100) + "%", sub: "แตะแปลคำศัพท์ + ควิซ", pct: Math.round((rlDone / Math.max(1, rlTot)) * 100), action: "reading" });
        tiles.push({ name: "แผนที่ 12 Tenses", badge: ghDone + "/" + ghTot + " เรื่อง", val: Math.round((ghDone / Math.max(1, ghTot)) * 100) + "%", sub: "สรุปย่อ + จุดตายคนไทย", pct: Math.round((ghDone / Math.max(1, ghTot)) * 100), action: "grammarHub" });

        var dtProg = readJsonStorageSafe("baklae_dictation_progress_v1");
        var dtDone = Object.keys(dtProg).filter(function (k) { return dtProg[k] && dtProg[k].done; }).length;
        var csProg = readJsonStorageSafe("baklae_connected_progress_v1");
        var csDone = Object.keys(csProg).filter(function (k) { return csProg[k] && csProg[k].done; }).length;
        var rsProg = readJsonStorageSafe("baklae_recall_sprint_v1");
        var rsDone = Object.keys(rsProg).filter(function (k) { return rsProg[k] && rsProg[k].done; }).length;
        var spProg = readJsonStorageSafe("baklae_speaking_timer_v1");
        var spDone = Object.keys(spProg).filter(function (k) { return spProg[k] && spProg[k].done; }).length;

        tiles.push({ name: "ฟังแล้วพิมพ์ตาม", badge: dtDone + "/6 ชุด", val: Math.round((dtDone / 6) * 100) + "%", sub: "จับเสียงท้าย -s / -ed", pct: Math.round((dtDone / 6) * 100), action: "dictation" });
        tiles.push({ name: "ถอดรหัสฝรั่งพูดรัว", badge: csDone + "/4 หมวด", val: Math.round((csDone / 4) * 100) + "%", sub: "32 รูปแบบรวบคำจริง", pct: Math.round((csDone / 4) * 100), action: "connectedSpeech" });
        tiles.push({ name: "คิดไทย-ตอบอังกฤษไว", badge: rsDone + "/5 ชุด", val: Math.round((rsDone / 5) * 100) + "%", sub: "50 ประโยคชีวิตจริง", pct: Math.round((rsDone / 5) * 100), action: "recallSprint" });
        tiles.push({ name: "ซ้อมพูด 1 นาที", badge: spDone + "/20 โจทย์", val: Math.round((spDone / 20) * 100) + "%", sub: "สัมภาษณ์งาน & WPM", pct: Math.round((spDone / 20) * 100), action: "speakingTimer" });
      }

      tiles.push({ name: "คุยโต้ตอบจริง", badge: rpDone + "/" + rpTotal + " ฉาก", val: Math.round((rpDone / Math.max(1, rpTotal)) * 100) + "%", sub: "จำลองคุยสถานการณ์จริง", pct: Math.round((rpDone / Math.max(1, rpTotal)) * 100), action: "roleplay" });
      tiles.push({ name: "ฝึกพูดตาม A-B", badge: shDone + "/" + shTotal + " ชุด", val: Math.round((shDone / Math.max(1, shTotal)) * 100) + "%", sub: "เสียง Neural + อัดเทียบ", pct: Math.round((shDone / Math.max(1, shTotal)) * 100), action: "shadowing" });
      tiles.push({ name: "นิทานภาพ", badge: fbDone + "/" + fbTotal + " เรื่อง", val: Math.round((fbDone / Math.max(1, fbTotal)) * 100) + "%", sub: "ซับสดตามเสียงจริง", pct: Math.round((fbDone / Math.max(1, fbTotal)) * 100), action: "fables" });
      tiles.push({ name: "ฟังคลิปเสียง", badge: clipsDone + "/" + clipsTotal + " คลิป", val: Math.round((clipsDone / Math.max(1, clipsTotal)) * 100) + "%", sub: "ฝึกจับใจความบทสนทนา", pct: Math.round((clipsDone / Math.max(1, clipsTotal)) * 100), action: "clips" });
      tiles.push({ name: "ตำรา vs พูดจริง", badge: "100 ใบ/คอร์ส", val: nsBest ? "สถิติ " + nsBest + " แต้ม" : "ยังไม่เริ่ม", sub: "ปัดการ์ดทายประโยคจริง", pct: Math.min(100, Math.round((nsBest / 200) * 100)), action: "nativeswipe" });

      modesGrid.innerHTML = tiles.map(function (t) {
        return (
          '<button type="button" class="stats-mode-tile" data-stats-jump="' + t.action + '">' +
          '<div class="stats-mode-top"><span class="stats-mode-name">' + t.name + '</span><span class="stats-mode-badge">' + t.badge + '</span></div>' +
          '<strong class="stats-mode-val">' + t.val + '</strong>' +
          '<span class="stats-mode-sub">' + t.sub + '</span>' +
          '<div class="stats-mode-bar"><div class="stats-mode-bar-fill" style="width:' + t.pct + '%"></div></div>' +
          '</button>'
        );
      }).join("");

      modesGrid.querySelectorAll("[data-stats-jump]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var act = btn.getAttribute("data-stats-jump");
          if (act === "hsk") openHskExamHub();
          else if (act === "hskboot") openHskBootcampHub();
          else if (act === "toeic") openToeicExamHub();
          else if (act === "toeicboot") openToeicBootcampHub();
          else if (act === "fables") openFablesHub();
          else if (act === "clips") openListeningClipsHub();
          else if (act === "roleplay" && $("btnOpenRoleplayHome")) $("btnOpenRoleplayHome").click();
          else if (act === "shadowing" && $("btnOpenShadowingHome")) $("btnOpenShadowingHome").click();
          else if (act === "nativeswipe" && $("btnOpenNativeSwipeHome")) $("btnOpenNativeSwipeHome").click();
          else if (act === "hanzi" && $("btnOpenHanziLabHome")) $("btnOpenHanziLabHome").click();
          else if (act === "writing" && $("btnOpenWritingLabHome")) $("btnOpenWritingLabHome").click();
          else if (act === "reading" && $("btnOpenReadingLabHome")) $("btnOpenReadingLabHome").click();
          else if (act === "dictation" && $("btnOpenDictationHome")) $("btnOpenDictationHome").click();
          else if (act === "connectedSpeech" && $("btnOpenConnectedSpeechHome")) $("btnOpenConnectedSpeechHome").click();
          else if (act === "recallSprint" && $("btnOpenRecallSprintHome")) $("btnOpenRecallSprintHome").click();
          else if (act === "speakingTimer" && $("btnOpenSpeakingTimerHome")) $("btnOpenSpeakingTimerHome").click();
          else if (act === "grammarHub") {
            switchView("grammar");
            withLazy("grammarHub", function () {
              if (window.BAKLAE_GRAMMAR_HUB && typeof window.BAKLAE_GRAMMAR_HUB.openTab === "function") {
                window.BAKLAE_GRAMMAR_HUB.openTab("cheatsheet");
              }
            });
          }
        });
      });
    }

    levelBox.innerHTML = "";
    getLevels().forEach(function (lvl) {
      var lvlWords = allWords.filter(function (w) { return w.levelId === lvl.id; });
      var lvlMastered = lvlWords.filter(function (w) { return state.masteredIds.indexOf(w.id) !== -1; }).length;
      var pct = lvlWords.length ? Math.round((lvlMastered / lvlWords.length) * 100) : 0;
      var row = document.createElement("div");
      row.className = "stats-bar-row";
      row.innerHTML =
        '<div class="stats-bar-head"><strong>' + lvl.badge + ": " + lvl.name + '</strong><span>' + lvlMastered + " / " + lvlWords.length + " คำ (" + pct + "%)</span></div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>';
      levelBox.appendChild(row);
    });

    var catRows = (DATA.categories || []).map(function (cat) {
      var catWords = getCategoryAllWords(cat);
      var catMastered = catWords.filter(function (w) { return state.masteredIds.indexOf(w.id) !== -1; }).length;
      var pct = catWords.length ? Math.round((catMastered / catWords.length) * 100) : 0;
      return { cat: cat, mastered: catMastered, total: catWords.length, pct: pct };
    });
    catRows.sort(function (a, b) { return b.pct - a.pct || a.cat.order - b.cat.order; });

    catBox.innerHTML = "";
    catRows.forEach(function (item, idx) {
      var row = document.createElement("div");
      row.className = "stats-bar-row";
      var bestTag = idx === 0 && item.mastered > 0 ? ' <span class="mastered-tag">ถนัดที่สุด</span>' : "";
      row.innerHTML =
        '<div class="stats-bar-head"><strong>' + item.cat.title.replace(/^หมวดที่ \d+:\s*/, "") + bestTag + '</strong><span>' + item.mastered + " / " + item.total + " คำ (" + item.pct + "%)</span></div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + item.pct + '%; background:' + item.cat.color + '"></div></div>';
      catBox.appendChild(row);
    });
  }

  function showAppConfirm(title, message, onConfirm, isAlertOnly) {
    var modal = $("confirmModal");
    if (!modal) {
      if (isAlertOnly) { window.alert(message); return; }
      if (window.confirm(message) && onConfirm) onConfirm();
      return;
    }
    $("confirmModalTitle").textContent = title || "ยืนยัน";
    $("confirmModalMessage").textContent = message || "";
    var okBtn = $("btnConfirmOk");
    var cancelBtn = $("btnConfirmCancel");
    cancelBtn.hidden = Boolean(isAlertOnly);
    modal.hidden = false;

    function cleanup() {
      modal.hidden = true;
      okBtn.onclick = null;
      cancelBtn.onclick = null;
    }
    okBtn.onclick = function () {
      cleanup();
      if (onConfirm) onConfirm();
    };
    cancelBtn.onclick = cleanup;
  }
  window.__baklaeConfirm = showAppConfirm;

  function initWebviewAndOnboarding() {
    var ua = navigator.userAgent || "";
    var isInApp = /Line\/|FBAN|FBAV|Instagram/i.test(ua);
    var banner = $("webviewBanner");
    if (isInApp && banner) {
      banner.hidden = false;
      if ($("btnOpenExternalBrowser")) {
        $("btnOpenExternalBrowser").addEventListener("click", function () {
          var sep = window.location.search ? "&" : "?";
          window.location.href = window.location.pathname + window.location.search + sep + "openExternalBrowser=1";
        });
      }
      if ($("btnDismissWebview")) {
        $("btnDismissWebview").addEventListener("click", function () { banner.hidden = true; });
      }
    }

    var incomingChallenge = parseIncomingChallengeUrl();
    if (incomingChallenge) {
      setTimeout(function () { showIncomingChallengeModal(incomingChallenge); }, 250);
    }

    var onb = $("onboardingModal");
    var hasOnboarded = false;
    try { hasOnboarded = localStorage.getItem("baklae_onboarded_v1") === "1"; } catch (e) { }
    if (!incomingChallenge && onb && !hasOnboarded && state.xp === 0 && state.completedLessons.length === 0) {
      onb.hidden = false;
      var markDone = function () {
        onb.hidden = true;
        try { localStorage.setItem("baklae_onboarded_v1", "1"); } catch (e) { }
      };
      if ($("btnOnboardQuickWin")) {
        $("btnOnboardQuickWin").addEventListener("click", function () {
          markDone();
          startQuickWinLesson();
        });
      }
      if ($("btnOnboardPhonics")) {
        $("btnOnboardPhonics").addEventListener("click", function () {
          markDone();
          var s0 = GRAMMAR_STAGES.find(function (s) { return s.id === "grammar-S0"; }) || GRAMMAR_STAGES[0];
          if (s0) startGrammarStage(s0);
        });
      }
      if ($("btnOnboardStart")) {
        $("btnOnboardStart").addEventListener("click", function () {
          markDone();
          openUnitDetail(0, "beginner");
        });
      }
      if ($("btnOnboardPlacement")) {
        $("btnOnboardPlacement").addEventListener("click", function () {
          markDone();
          openPlacementModal();
        });
      }
      if ($("btnOnboardClose")) {
        $("btnOnboardClose").addEventListener("click", markDone);
      }
    }
  }

  function initPwaInstallPrompt() {
    var banner = $("pwaInstallBanner");
    var btnInstall = $("btnInstallPwa");
    var btnDismiss = $("btnDismissPwa");
    var descEl = $("pwaInstallDesc");
    if (!banner || !btnInstall || !btnDismiss) return;

    var isStandalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
    if (isStandalone) return;
    try {
      if (localStorage.getItem("baklae_pwa_dismissed") === "1") return;
    } catch (e) { }

    var deferredPrompt = null;
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      deferredPrompt = e;
      banner.hidden = false;
    });

    btnInstall.addEventListener("click", function () {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function () {
          deferredPrompt = null;
          banner.hidden = true;
        });
      }
    });

    btnDismiss.addEventListener("click", function () {
      banner.hidden = true;
      try { localStorage.setItem("baklae_pwa_dismissed", "1"); } catch (e) { }
    });

    var ua = window.navigator.userAgent || "";
    var isIos = /iPhone|iPad|iPod/i.test(ua) && !/CriOS|FxiOS/i.test(ua);
    if (isIos && descEl) {
      descEl.textContent = "บน iPhone: แตะปุ่มแชร์ด้านล่าง แล้วเลือก 'เพิ่มไปยังหน้าจอโฮม'";
      btnInstall.hidden = true;
      banner.hidden = false;
    }
  }

  function init() {
    saveState();
    applyTargetLanguageDatasets(state.targetLang || "en");
    applyTheme(state.theme || "light");
    renderAvatars("happy");
    initVocabFilter();
    updateHud();
    renderThaiVoiceSelector();
    window.onLingoVoicesUpdated = renderThaiVoiceSelector;
    var audioSpokenSet = {};
    window.onLingoEnglishSpoken = function (spokenText) {
      var key = String(spokenText || "").toLowerCase().trim();
      if (key && audioSpokenSet[key]) return;
      if (key) audioSpokenSet[key] = true;
      state.dailyMetrics.audioToday += 1;
      saveState();
      renderQuests();
    };
    window.onLingoBaklaeSpeaking = function (isSpeaking) {
      isBaklaeSpeaking = Boolean(isSpeaking);
      if (isBaklaeSpeaking && currentView === "learn") {
        setHeroMood("happy");
      }
      var ids = [
        "heroAvatarBox",
        "lessonAvatarBox",
        "completeAvatar",
        "drawerAvatar",
        "fabAvatar",
        "shopPreviewAvatar"
      ];
      ids.forEach(function (id) {
        var el = $(id);
        if (el) el.classList.toggle("is-speaking", isBaklaeSpeaking);
      });
    };
    syncCharacterNameUI();
    syncLanguageUI(false);
    renderLearningPath();
    renderVocabBook();
    bindEvents();
    if (CLOUD && CLOUD.isConfigured() && CLOUD.getCurrentUser()) {
      syncAccountState(false);
    }
    startHeartRegenLoop();
    startBaklaeCompanionLoop();
    document.body.classList.add("is-learn-view");
    if ($("btnOpenChatFab")) $("btnOpenChatFab").hidden = true;
    if (window.BAKLAE_ADMIN) {
      window.BAKLAE_ADMIN.recordVisit(state);
    }
    hasInitialized = true;
    if (state._shieldSavedNotice) {
      showToast("ยันต์กันไฟทำงาน!", "รอดตายหวุดหวิด! รักษาสถิติต่อเนื่อง " + state._shieldSavedNotice + " วันไว้ได้สำเร็จ", "trophy");
      delete state._shieldSavedNotice;
      saveState();
    }
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(function () { });
    }
    if (window.history && typeof window.history.replaceState === "function") {
      try {
        window.history.replaceState({ view: currentView || "learn" }, "");
      } catch (e) { }
    }
    window.addEventListener("popstate", function (ev) {
      var drawer = $("assistantDrawer");
      if (drawer && !drawer.hidden) {
        closeChatDrawer();
        return;
      }
      var target = (ev.state && ev.state.view) || "learn";
      if (!VIEW_IDS[target]) target = "learn";
      if (target !== currentView) {
        switchView(target, { fromPopState: true });
      }
    });
    initPwaInstallPrompt();
    initWebviewAndOnboarding();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
