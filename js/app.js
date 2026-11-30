(function () {
  var STORAGE_KEY = "baklae_english_v1";
  var DAILY_GOAL_XP = 20;
  var MAX_HEARTS = 5;

  var DATA = window.LINGO_DATA;
  var AUDIO = window.LINGO_AUDIO;
  var ASSISTANT = DATA.assistant;

  var state = loadState();
  var currentView = "learn";
  var currentUnitIndex = 0;
  var currentLevelId = "beginner";
  var currentChapterNum = 1;
  var currentStudy = { unitIndex: 0, levelId: "all", chapterNum: 0, wordIndex: 0 };
  var currentLesson = null;
  var currentShopSlot = "all";
  var speedState = { active: false, timerId: null, timeLeft: 60, score: 0, question: null };
  var chatHistory = [];

  // Story Mode State
  var currentStoryId = null;
  var currentSceneIdx = 0;
  var currentQuizIdx = 0;
  var storySceneScore = 0;
  var storyQuizScore = 0;
  var storyAnswered = false;
  var storyQuizAnswered = false;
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

  function loadState() {
    var fallback = {
      xp: 0,
      totalXp: 0,
      dailyXp: 0,
      streak: 1,
      hearts: MAX_HEARTS,
      completedLessons: [],
      mistakeIds: [],
      masteredIds: [],
      srsMap: {},
      speedBestScore: 0,
      unlockedBadges: ["starter"],
      activeBadge: "starter",
      dailyMetrics: {
        lessonsToday: 0,
        maxComboToday: 0,
        audioToday: 0,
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
      theme: "light",
      soundEnabled: true,
      baklaeVoiceEnabled: true,
      preferredThaiVoiceURI: "",
      lastDate: todayKey()
    };

    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      var merged = Object.assign({}, fallback, parsed);
      if (typeof merged.totalXp !== "number") merged.totalXp = merged.xp || 0;
      if (!Array.isArray(merged.ownedItems)) merged.ownedItems = fallback.ownedItems.slice();
      if (merged.ownedItems.indexOf("bg-default") === -1) merged.ownedItems.push("bg-default");
      if (!Array.isArray(merged.mistakeIds)) merged.mistakeIds = [];
      if (!Array.isArray(merged.masteredIds)) merged.masteredIds = [];
      if (!merged.srsMap || typeof merged.srsMap !== "object") merged.srsMap = {};
      if (!Array.isArray(merged.unlockedBadges)) merged.unlockedBadges = ["starter"];
      if (!Array.isArray(merged.completedLessons)) merged.completedLessons = [];
      merged.completedLessons = merged.completedLessons.map(function (id) {
        return id.replace(/^(cat-[a-z]+-(?:beginner|intermediate|advanced))-(L[123])$/, "$1-C1-$2");
      });
      merged.equippedOutfit = Object.assign({}, fallback.equippedOutfit, parsed.equippedOutfit || {});
      merged.dailyMetrics = Object.assign({}, fallback.dailyMetrics, parsed.dailyMetrics || {});
      if (!Array.isArray(merged.dailyMetrics.claimedQuests)) merged.dailyMetrics.claimedQuests = [];
      if (merged.lastDate !== todayKey()) {
        var prevDt = parseDateKey(merged.lastDate);
        var todayDt = parseDateKey(todayKey());
        if (prevDt && todayDt) {
          var dayDiff = Math.round((todayDt.getTime() - prevDt.getTime()) / 86400000);
          if (dayDiff === 1) {
            merged.streak = (typeof merged.streak === "number" ? merged.streak : 1) + 1;
          } else if (dayDiff > 1) {
            merged.streak = 1;
          }
        }
        merged.dailyXp = 0;
        merged.hearts = MAX_HEARTS;
        merged.dailyMetrics = { lessonsToday: 0, maxComboToday: 0, audioToday: 0, claimedQuests: [] };
        merged.lastDate = todayKey();
      }
      return merged;
    } catch (e) {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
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

  function getAllWords() {
    var list = [];
    (DATA.categories || []).forEach(function (cat) {
      list = list.concat(getCategoryAllWords(cat));
    });
    return list;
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
    $("heroAvatarBox").innerHTML = ASSISTANT.getAvatarSvg(mood || "happy", state.equippedOutfit);
  }

  function setLessonMood(mood) {
    $("lessonAvatarBox").innerHTML = ASSISTANT.getAvatarSvg(mood || "happy", state.equippedOutfit);
  }

  function updateHud() {
    $("statStreak").textContent = state.streak;
    $("statXp").textContent = state.xp;
    $("statHearts").textContent = state.hearts;
    $("lessonHearts").textContent = state.hearts;

    var pct = Math.min(100, Math.round((state.dailyXp / DAILY_GOAL_XP) * 100));
    $("dailyGoalCount").textContent = state.dailyXp + " / " + DAILY_GOAL_XP + " XP";
    $("dailyGoalFill").style.width = pct + "%";

    $("btnRefillHearts").hidden = state.hearts >= MAX_HEARTS;
    if (state.hearts < MAX_HEARTS) {
      $("btnRefillHearts").textContent = state.xp >= 5 ? "เติมหัวใจเต็ม (5 XP)" : "เติมหัวใจฟรี";
    }

    var btnSound = $("btnSoundToggle");
    btnSound.classList.toggle("is-muted", !state.soundEnabled);
    AUDIO.setSoundEnabled(state.soundEnabled);
    AUDIO.setBaklaeVoiceEnabled(state.baklaeVoiceEnabled);
    AUDIO.setPreferredThaiVoice(state.preferredThaiVoiceURI);

    var voiceBtn = $("btnToggleBaklaeVoice");
    if (voiceBtn) {
      voiceBtn.textContent =
        "เสียงพูดอัตโนมัติ: " + (state.baklaeVoiceEnabled ? "เปิด" : "ปิด");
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

  function showToast(title, subtitle, icon) {
    var box = $("toastContainer");
    if (!box) return;
    var el = document.createElement("div");
    el.className = "toast-item";
    el.innerHTML =
      '<span class="toast-icon">' + (icon || "🎉") + "</span>" +
      '<div class="toast-body">' +
        "<strong>" + title + "</strong>" +
        (subtitle ? "<small>" + subtitle + "</small>" : "") +
      "</div>";
    box.appendChild(el);
    requestAnimationFrame(function () {
      el.classList.add("is-visible");
    });
    setTimeout(function () {
      el.classList.remove("is-visible");
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 280);
    }, 3600);
  }

  function applyTheme(theme) {
    var t = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    if ($("themeIcon")) $("themeIcon").textContent = t === "dark" ? "☀️" : "🌙";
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
            AUDIO.playComplete();
            showToast("ปลดล็อกฉายาใหม่!", badgeObj.name + " — " + badgeObj.desc, "🏆");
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
      var nextInterval = cur && cur.interval > 0 ? Math.min(30, cur.interval * 2) : 1;
      state.srsMap[wordId] = {
        interval: nextInterval,
        nextReview: now + nextInterval * 86400000
      };
    } else {
      state.srsMap[wordId] = {
        interval: 0,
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

  function renderHomeWidgets() {
    evaluateBadges();
    var activeBadge = getActiveBadgeObj();
    if ($("heroTitleTag")) $("heroTitleTag").textContent = activeBadge.name;

    var totalWords = getAllWords().length;
    if ($("speedBestLabel")) {
      $("speedBestLabel").textContent = "สถิติสูงสุด: " + state.speedBestScore + " คะแนน";
    }
    if ($("masteryCountLabel")) {
      $("masteryCountLabel").textContent =
        "จำได้แล้ว " + state.masteredIds.length + " / " + totalWords + " คำ";
    }
    if ($("mistakeCard") && $("mistakeCountLabel")) {
      $("mistakeCard").hidden = state.mistakeIds.length === 0;
      $("mistakeCountLabel").textContent = "มี " + state.mistakeIds.length + " คำรอแก้มือ";
    }
    if ($("srsReviewCard") && $("srsDueCountLabel")) {
      var dueWords = getDueSrsWords();
      $("srsReviewCard").hidden = dueWords.length === 0;
      $("srsDueCountLabel").textContent = "มี " + dueWords.length + " คำถึงเวลาทวน";
    }

    renderQuests();
  }

  function renderQuests() {
    var container = $("questsList");
    if (!container) return;
    container.innerHTML = "";

    (ASSISTANT.quests || []).forEach(function (q) {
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
          state.xp += q.reward;
          state.totalXp += q.reward;
          state.dailyXp += q.reward;
          saveState();
          AUDIO.playComplete();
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

    if (!info.allVoices.length) {
      var emptyOpt = document.createElement("option");
      emptyOpt.value = "";
      emptyOpt.textContent = "ไม่พบเสียงไทยในเบราว์เซอร์";
      select.appendChild(emptyOpt);
      select.disabled = true;
      hint.textContent = "แนะนำเปิดผ่าน Microsoft Edge หรือ Chrome เพื่อใช้เสียงภาษาไทย";
      hint.classList.remove("is-natural");
      return;
    }

    select.disabled = false;
    info.allVoices.forEach(function (v) {
      var opt = document.createElement("option");
      opt.value = v.voiceURI;
      opt.textContent = v.name;
      if (v.voiceURI === info.uri) opt.selected = true;
      select.appendChild(opt);
    });

    if (info.isNatural) {
      hint.textContent = "กำลังใช้เสียงธรรมชาติ";
      hint.classList.add("is-natural");
    } else {
      hint.textContent =
        "เสียงพื้นฐานของเครื่อง (ถ้าเปิดใน Microsoft Edge จะมีเสียง Niwat Natural ที่เป็นธรรมชาติเหมือนคนพูดจริง)";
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
    var dlg = ASSISTANT.dialogue[state.assistantLang] || ASSISTANT.dialogue.th;
    if ($("brandCharName")) $("brandCharName").textContent = name;
    if ($("heroCharName")) $("heroCharName").textContent = name;
    if ($("lessonCharName")) $("lessonCharName").textContent = name;
    if ($("navShopLabel")) $("navShopLabel").textContent = "แต่งตัว" + name;
    if ($("shopHeroTitle")) $("shopHeroTitle").textContent = "ตู้เสื้อผ้าแต่งตัว" + name;
    if ($("btnHeroListen")) $("btnHeroListen").textContent = "ฟังเสียง" + name;
    if ($("btnOpenChatFromHero")) $("btnOpenChatFromHero").textContent = "ถาม" + name;
    if ($("currentLangLabel")) $("currentLangLabel").textContent = name + ": " + dlg.langName;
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
    $("heroSpeechText").textContent = withCharName(
      announceInChat ? dlg.switchedToast : ASSISTANT.pickRandom(dlg.heroGreetings)
    );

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
      appendChatMessage("bot", msg);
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

  var VIEW_IDS = {
    learn: "viewLearn",
    unit: "viewUnit",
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
    storycomplete: "viewStoryComplete"
  };

  function switchView(viewName) {
    if (currentView === "speed" && viewName !== "speed") {
      stopSpeedTimer();
    }
    currentView = viewName;
    Object.keys(VIEW_IDS).forEach(function (v) {
      var el = $(VIEW_IDS[v]);
      if (el) el.classList.toggle("is-active", v === viewName);
    });

    document.querySelectorAll(".nav-tab").forEach(function (tab) {
      var targetView = tab.getAttribute("data-view");
      var isStoryView = viewName === "story" || viewName === "storyscene" || viewName === "storyquiz" || viewName === "storycomplete";
      var isActive = targetView === viewName ||
        (targetView === "learn" && viewName === "unit") ||
        (targetView === "story" && isStoryView);
      tab.classList.toggle("is-active", isActive);
    });

    var showFab = viewName === "learn" || viewName === "unit" || viewName === "vocab" || viewName === "grammar" || viewName === "shop" || viewName === "story" || viewName === "stats";
    $("btnOpenChatFab").hidden = !showFab;
    document.body.classList.toggle("is-immersive", !showFab);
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
  function renderLearningPath() {
    var container = $("unitsContainer");
    container.innerHTML = "";
    var levels = getLevels();

    (DATA.categories || []).forEach(function (cat, catIdx) {
      var doneCount = 0;
      var totalStages = 0;
      var totalWords = 0;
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

      var statusText = "";
      var statusClass = "";
      if (catDone) {
        statusText = "ผ่านครบทุกบทแล้ว";
        statusClass = "is-done";
      } else if (doneCount > 0) {
        statusText = "ผ่านแล้ว " + doneCount + " / " + totalStages + " ด่าน";
        statusClass = "is-active";
      } else {
        statusText = "ระดับละ 7 บท • " + totalWords + " คำ";
        statusClass = "is-active";
      }

      var card = document.createElement("article");
      card.className = "unit-summary-card";
      card.style.setProperty("--unit-color", cat.color);

      var topRow = document.createElement("div");
      topRow.className = "unit-summary-top";

      var numPill = document.createElement("span");
      numPill.className = "unit-num-pill";
      numPill.style.backgroundColor = cat.color;
      numPill.textContent = "หมวดที่ " + cat.order;

      var statusBadge = document.createElement("span");
      statusBadge.className = "unit-status-badge " + statusClass;
      statusBadge.textContent = statusText;

      topRow.appendChild(numPill);
      topRow.appendChild(statusBadge);

      var title = document.createElement("h3");
      title.className = "unit-summary-title";
      title.textContent = cat.title.replace(/^หมวดที่ \d+:\s*/, "");

      var sub = document.createElement("p");
      sub.className = "unit-summary-sub";
      sub.textContent = cat.subtitle;

      var levelPills = document.createElement("div");
      levelPills.className = "unit-level-pills";
      levelStats.forEach(function (st) {
        var pillBtn = document.createElement("button");
        pillBtn.type = "button";
        pillBtn.className = "mini-level-pill";
        if (st.doneStages === st.totalStages && st.totalStages > 0) {
          pillBtn.classList.add("is-done");
        } else if (st.doneStages > 0) {
          pillBtn.classList.add("is-partial");
        }
        pillBtn.textContent = st.lvl.name + " " + st.doneChapters + "/" + st.totalChapters + " บท";
        pillBtn.addEventListener("click", function () {
          openUnitDetail(catIdx, st.lvl.id);
        });
        levelPills.appendChild(pillBtn);
      });

      var progRow = document.createElement("div");
      progRow.className = "unit-summary-progress";
      progRow.innerHTML =
        '<div class="progress-track"><div class="progress-fill" style="width:' +
        pct +
        '%; background:' +
        cat.color +
        '"></div></div>' +
        '<span class="unit-progress-label">' +
        doneCount +
        " / " +
        totalStages +
        " ด่าน</span>";

      var actions = document.createElement("div");
      actions.className = "unit-summary-actions";

      var enterBtn = document.createElement("button");
      enterBtn.type = "button";
      enterBtn.className = "btn btn-sm btn-primary";
      enterBtn.textContent = catDone ? "เข้าดู / ทบทวน" : "เข้าไปฝึกด่าน";
      enterBtn.addEventListener("click", function () {
        openUnitDetail(catIdx, firstIncompleteLevel);
      });

      var studyBtn = document.createElement("button");
      studyBtn.type = "button";
      studyBtn.className = "btn btn-outline btn-sm";
      studyBtn.textContent = "ท่องศัพท์ (" + totalWords + " คำ)";
      studyBtn.addEventListener("click", function () {
        openStudyMode(catIdx, "all", 0);
      });

      actions.appendChild(enterBtn);
      actions.appendChild(studyBtn);

      card.appendChild(topRow);
      card.appendChild(title);
      card.appendChild(sub);
      card.appendChild(levelPills);
      card.appendChild(progRow);
      card.appendChild(actions);
      container.appendChild(card);
    });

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
      "ผ่านรวม " + totalDone + " / " + totalStages + " ด่าน (ระดับนี้ " + levelDoneChapters + "/" + chapters.length + " บท)";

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
          lvl.badge +
          ": " +
          lvl.name +
          ' <span class="level-tab-count">' +
          lvlDoneCh +
          "/" +
          lvlChapters.length +
          " บท</span>";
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

        ch.lessons.forEach(function (meta) {
          var unlocked = isLessonUnlocked(meta.id);
          var done = state.completedLessons.indexOf(meta.id) !== -1;

          var stageItem = document.createElement("div");
          stageItem.className = "chapter-stage-item";

          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "lesson-node-btn";
          if (!unlocked) btn.classList.add("is-locked");
          if (done) btn.classList.add("is-done");
          btn.style.backgroundColor = cat.color;
          btn.style.borderColor = cat.colorDark;
          btn.disabled = !unlocked;
          btn.textContent = done ? "ผ่าน" : meta.num;
          btn.setAttribute("aria-label", ch.title + " - " + meta.label);
          btn.addEventListener("click", function () {
            startLesson(cat, meta);
          });

          var label = document.createElement("div");
          label.className = "lesson-node-label";
          var statusText = done
            ? "เรียนจบแล้ว (ฝึกซ้ำได้)"
            : unlocked
            ? "พร้อมฝึกแล้ว"
            : "ผ่านด่านก่อนหน้าเพื่อปลดล็อก";
          label.innerHTML =
            meta.label +
            '<span class="lesson-node-status ' +
            (done ? "is-done" : "") +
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
  }

  // Vocabulary Book View
  function initVocabFilter() {
    var sel = $("vocabUnitFilter");
    if (sel.options[0]) {
      sel.options[0].textContent = "ทุกหมวดหมู่ (" + getAllWords().length + " คำ)";
    }
    (DATA.categories || []).forEach(function (cat) {
      var opt = document.createElement("option");
      opt.value = cat.id;
      opt.textContent = cat.title;
      sel.appendChild(opt);
    });
  }

  var VOCAB_PAGE_SIZE = 48;
  var vocabShownCount = VOCAB_PAGE_SIZE;
  var vocabSearchTimer = null;

  function renderVocabBook(resetPage) {
    if (resetPage !== false) {
      vocabShownCount = VOCAB_PAGE_SIZE;
    }
    var query = ($("vocabSearchInput").value || "").trim().toLowerCase();
    var unitFilter = $("vocabUnitFilter").value;
    var levelFilter = $("vocabLevelFilter") ? $("vocabLevelFilter").value : "all";
    var grid = $("vocabGrid");
    grid.innerHTML = "";

    var oldMore = $("vocabLoadMoreWrap");
    if (oldMore) oldMore.remove();

    var words = getAllWords().filter(function (w) {
      if (unitFilter !== "all" && w.unitId !== unitFilter) return false;
      if (levelFilter !== "all" && w.levelId !== levelFilter) return false;
      if (!query) return true;
      return (
        w.word.toLowerCase().indexOf(query) !== -1 ||
        w.meaningTh.toLowerCase().indexOf(query) !== -1 ||
        w.phoneticTh.toLowerCase().indexOf(query) !== -1
      );
    });

    if (words.length === 0) {
      grid.innerHTML =
        '<p class="muted">ไม่พบคำศัพท์ที่ค้นหา ลองพิมพ์คำอื่นดูนะครับ</p>';
      return;
    }

    var visibleWords = words.slice(0, vocabShownCount);

    if ($("vocabMasterySummary")) {
      $("vocabMasterySummary").textContent =
        "จำแม่นแล้ว " +
        state.masteredIds.length +
        " จาก " +
        getAllWords().length +
        " คำ • กำลังแสดง " +
        visibleWords.length +
        " / " +
        words.length +
        " คำ";
    }

    visibleWords.forEach(function (w) {
      var isMastered = state.masteredIds.indexOf(w.id) !== -1;
      var card = document.createElement("div");
      card.className = "vocab-card";

      card.innerHTML =
        '<div class="vocab-card-top">' +
        '<span class="pos-badge">' + w.pos + "</span>" +
        (isMastered
          ? '<span class="mastered-tag">จำได้แล้ว</span>'
          : '<span class="pos-badge">' + w.unitTitle.split(":")[0] + " • " + w.levelName + "</span>") +
        "</div>" +
        '<div class="vocab-word-en">' + w.word + "</div>" +
        '<div class="vocab-phonetic">คำอ่าน: ' + w.phoneticTh + "</div>" +
        '<div class="vocab-meaning-th">' + w.meaningTh + "</div>" +
        '<div class="vocab-example"><strong>' + w.exampleEn + "</strong><br>" + w.exampleTh + "</div>";

      var actions = document.createElement("div");
      actions.className = "vocab-audio-actions";

      var btnNormal = document.createElement("button");
      btnNormal.type = "button";
      btnNormal.className = "btn btn-secondary btn-sm";
      btnNormal.textContent = "ฟังปกติ";
      btnNormal.addEventListener("click", function () {
        AUDIO.speakEnglish(w.word, false);
      });

      var btnSlow = document.createElement("button");
      btnSlow.type = "button";
      btnSlow.className = "btn btn-outline btn-sm";
      btnSlow.textContent = "ฟังช้าๆ";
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
    bg: "ฉากหลัง"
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
      var owned = state.ownedItems.indexOf(item.id) !== -1;
      var equipped = state.equippedOutfit[item.slot] === item.id;

      var previewOutfit = Object.assign({}, state.equippedOutfit);
      previewOutfit[item.slot] = item.id;

      var card = document.createElement("div");
      card.className = "wardrobe-card" + (equipped ? " is-equipped" : "");

      var thumb = document.createElement("div");
      thumb.className = "wardrobe-thumb";
      thumb.innerHTML = ASSISTANT.getAvatarSvg("happy", previewOutfit);

      var slotTag = document.createElement("span");
      slotTag.className = "wardrobe-slot-tag";
      slotTag.textContent = SLOT_LABELS[item.slot] || item.slot;

      var nameEl = document.createElement("div");
      nameEl.className = "wardrobe-name";
      nameEl.textContent = item.name;

      var descEl = document.createElement("p");
      descEl.className = "wardrobe-desc";
      descEl.textContent = item.desc;

      var priceEl = document.createElement("div");
      priceEl.className = "wardrobe-price";
      priceEl.textContent = item.price === 0 ? "ของเริ่มต้น" : "ราคา " + item.price + " XP";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-sm btn-block ";

      if (equipped) {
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
    var owned = state.ownedItems.indexOf(item.id) !== -1;
    var isIsan = state.assistantLang === "isan";
    var reaction = "";

    if (!owned) {
      if (state.xp < item.price) return;
      state.xp -= item.price;
      state.ownedItems.push(item.id);
      state.equippedOutfit[item.slot] = item.id;
      AUDIO.playComplete();
      reaction = tDialect({
        th: "หล่อเลยครับ ขอบคุณมากนะครับที่แลก " + item.name + " ให้บักแหล่!",
        isan: "โอ๊ย หล่อคัก! ขอบคุณหลายๆ เด้อที่แลก " + item.name + " ให้บักแหล่!",
        north: "หล่อแต๊ๆ เน้อ! ขอบคุณจ๊าดนักตี้แลก " + item.name + " หื้อบักแหล่!",
        south: "หล่อจังหู! ขอบคุณมากนะที่แลก " + item.name + " ให้บักแหล่!"
      });
    } else {
      state.equippedOutfit[item.slot] = item.id;
      AUDIO.playPop();
      reaction = tDialect({
        th: "เปลี่ยนมาใส่ " + item.name + " แล้วครับ ดูดีขึ้นเลยไหมครับ!",
        isan: "เปลี่ยนมาใส่ " + item.name + " แล้วเด้อ เท่ปานพระเอก!",
        north: "เปลี่ยนมาใส่ " + item.name + " แล้วเน้อ หล่อปานพระเอกเลย!",
        south: "เปลี่ยนมาใส่ " + item.name + " แล้วนะ หล่อแรงเลยหม้าย!"
      });
    }

    saveState();
    updateHud();
    renderAvatars("cheer");
    renderWardrobeShop();
    if ($("shopMessage")) $("shopMessage").textContent = reaction;
    AUDIO.speakThai(reaction, 60);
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
    $("studyWord").textContent = word.word;
    $("studyPhonetic").textContent = "คำอ่าน: " + word.phoneticTh;
    $("studyMeaning").textContent = word.meaningTh;
    $("studyExampleEn").textContent = '"' + word.exampleEn + '"';
    $("studyExampleTh").textContent = word.exampleTh;
    $("studyTipText").textContent = isIsan ? word.tipIsan : word.tipTh;

    $("btnStudyPrev").disabled = currentStudy.wordIndex === 0;
    $("btnStudyNext").textContent =
      currentStudy.wordIndex === total - 1 ? "เริ่มทำแบบฝึกหัด" : "คำถัดไป";
  }

  function pickUniqueDistractors(pool, target, count) {
    var usedWords = {};
    var usedMeanings = {};
    if (target) {
      usedWords[(target.word || "").toLowerCase().trim()] = true;
      usedMeanings[(target.meaningTh || "").trim()] = true;
    }
    var picked = [];
    var candidates = shuffle(pool);
    for (var i = 0; i < candidates.length && picked.length < count; i++) {
      var p = candidates[i];
      if (!p || (target && p.id === target.id)) continue;
      var wKey = (p.word || "").toLowerCase().trim();
      var mKey = (p.meaningTh || "").trim();
      if (usedWords[wKey] || usedMeanings[mKey]) continue;
      usedWords[wKey] = true;
      usedMeanings[mKey] = true;
      picked.push(p);
    }
    return picked;
  }

  // Exercise Generator (mixed modes: intro, MC, listening, match, sentence, spell, speaking)
  function buildExercises(unit, meta) {
    if (meta && meta.isGrammarStage && Array.isArray(meta.customExercises)) {
      return meta.customExercises.slice();
    }
    var pool = getAllWords();
    var targetWords = meta.words || [];
    var exercises = [];

    if (meta.isMistakeReview) {
      targetWords.forEach(function (w, idx) {
        var distractors = pickUniqueDistractors(pool, w, 3);
        var opts = shuffle([w].concat(distractors));
        exercises.push({
          type: idx % 2 === 0 ? "mc-en-to-th" : "listen",
          word: w,
          options: opts
        });
      });
      return exercises;
    }

    // 1. Intro flashcards
    var introCount = meta.num === "ทวน" ? 1 : 2;
    for (var i = 0; i < Math.min(introCount, targetWords.length); i++) {
      exercises.push({ type: "intro", word: targetWords[i] });
    }

    // 2. Multiple choice EN -> TH
    if (targetWords[0]) {
      exercises.push({
        type: "mc-en-to-th",
        word: targetWords[0],
        options: shuffle([targetWords[0]].concat(pickUniqueDistractors(pool, targetWords[0], 3)))
      });
    }

    // 3. Listening Quiz (audio-only challenge!)
    var listenWord = targetWords[1] || targetWords[0];
    if (listenWord) {
      exercises.push({
        type: "listen",
        word: listenWord,
        options: shuffle([listenWord].concat(pickUniqueDistractors(pool, listenWord, 3)))
      });
    }

    // 4. Match pairs
    var matchWords = shuffle(targetWords).slice(0, Math.min(4, targetWords.length));
    exercises.push({ type: "match", pairs: matchWords });

    // 5. Multiple choice TH -> EN
    var thToEnWord = targetWords[2] || targetWords[0];
    if (thToEnWord) {
      exercises.push({
        type: "mc-th-to-en",
        word: thToEnWord,
        options: shuffle([thToEnWord].concat(pickUniqueDistractors(pool, thToEnWord, 3)))
      });
    }

    // 6. Sentence Builder (rotate through all sentences for this category)
    var unitSentences = (DATA.sentences || []).filter(function (s) {
      return (s.catId || s.unitId) === unit.id;
    });
    if (unitSentences.length > 0) {
      var lvlOrder = meta.levelId === "advanced" ? 2 : meta.levelId === "intermediate" ? 1 : 0;
      var chNum = meta.chapterNum || 1;
      var stageOffset = meta.num === "2" ? 1 : meta.num === "ทวน" ? 2 : 0;
      var sentIdx = ((chNum - 1) * 3 + lvlOrder * 7 + stageOffset) % unitSentences.length;
      exercises.push({ type: "sentence", sentence: unitSentences[sentIdx] });
    }

    // 7. Extra coverage for review / 4th word + Spelling or Speaking Check
    if (meta.num === "ทวน" && targetWords[4]) {
      exercises.push({
        type: "mc-en-to-th",
        word: targetWords[4],
        options: shuffle([targetWords[4]].concat(pickUniqueDistractors(pool, targetWords[4], 3)))
      });
    }

    var fourthWord = targetWords[3];
    var spellCandidate =
      (fourthWord && fourthWord.word.indexOf(" ") === -1 && fourthWord.word.length <= 8 ? fourthWord : null) ||
      targetWords.find(function (w) {
        return w.word.indexOf(" ") === -1 && w.word.length <= 8;
      }) ||
      targetWords[0];

    if (meta.num === "2" || meta.num === "ทวน") {
      var speakWord = targetWords[targetWords.length - 1] || targetWords[0];
      exercises.push({ type: "speak", word: speakWord });
    } else if (spellCandidate && spellCandidate.word.indexOf(" ") === -1) {
      if (fourthWord && spellCandidate.id !== fourthWord.id) {
        exercises.push({
          type: "mc-en-to-th",
          word: fourthWord,
          options: shuffle([fourthWord].concat(pickUniqueDistractors(pool, fourthWord, 3)))
        });
      }
      exercises.push({ type: "spell", word: spellCandidate });
    } else if (fourthWord) {
      exercises.push({
        type: "mc-en-to-th",
        word: fourthWord,
        options: shuffle([fourthWord].concat(pickUniqueDistractors(pool, fourthWord, 3)))
      });
    }

    return exercises;
  }

  function startLesson(unit, meta) {
    if (state.hearts <= 0) {
      var dlg = ASSISTANT.dialogue[state.assistantLang];
      $("heroSpeechText").textContent = dlg.noHearts;
      setHeroMood("oops");
      $("btnRefillHearts").hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    var uIdx = (DATA.categories || []).indexOf(unit);
    if (uIdx !== -1) currentUnitIndex = uIdx;
    if (meta && meta.levelId) currentLevelId = meta.levelId;
    if (meta && meta.chapterNum) currentChapterNum = meta.chapterNum;

    var exercises = buildExercises(unit, meta);
    currentLesson = {
      unit: unit,
      meta: meta,
      exercises: exercises,
      index: 0,
      checked: false,
      correctCount: 0,
      gradableCount: 0,
      combo: 0,
      maxCombo: 0,
      selection: null,
      spellPlaced: [],
      spellBank: [],
      sentencePlaced: [],
      sentenceBank: [],
      matchState: null
    };

    switchView("lesson");
    renderCurrentExercise();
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
      { id: "srs-review", num: "ทวน SRS", label: "ทบทวนศัพท์ตามเวลา", words: dueWords, isMistakeReview: true }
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
    updateComboUi();

    currentLesson.checked = false;
    currentLesson.selection = null;
    $("feedbackBanner").hidden = true;
    $("lessonFooter").className = "lesson-footer";
    $("lessonFooter").hidden = ex.type !== "intro" && ex.type !== "grammar-teach";
    setLessonMood("happy");
    $("lessonAssistantMsg").textContent = ex.type === "grammar-teach"
      ? "อ่านหลักการใช้และกดฟังเสียงตัวอย่างก่อนนะ แล้วค่อยไปลองเล่นเกมกัน!"
      : ASSISTANT.pickRandom(dlg.lessonStart);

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
    } else if (ex.type === "sentence") {
      renderSentenceExercise(stage, ex);
      actionBtn.hidden = true;
    } else if (ex.type === "spell") {
      renderSpellExercise(stage, ex);
      actionBtn.hidden = true;
      AUDIO.speakEnglish(ex.word.word, false);
    } else if (ex.type === "speak") {
      renderSpeakExercise(stage, ex);
      actionBtn.hidden = true;
      AUDIO.speakEnglish(ex.word.word, false);
    }
  }

  function renderIntroExercise(stage, ex) {
    var w = ex.word;
    var isIsan = state.assistantLang === "isan";

    stage.innerHTML =
      '<div class="exercise-prompt-label">คำศัพท์ใหม่ในบทนี้</div>' +
      '<h2 class="exercise-title">ลองฟังเสียงและจำความหมายของคำนี้</h2>' +
      '<div class="word-showcase">' +
      '<div class="word-showcase-en">' + w.word + "</div>" +
      '<div class="word-showcase-phonetic">คำอ่าน: ' + w.phoneticTh + " • ความหมาย: " + w.meaningTh + "</div>" +
      '<div class="word-showcase-audio" id="introAudioBtns"></div>' +
      "</div>" +
      '<div class="vocab-example">' +
      (currentLesson && currentLesson.unit && currentLesson.unit.title
        ? '<div class="intro-situation-pill">กรณีที่ใช้: ' + currentLesson.unit.title + " (" + w.pos + ")</div>"
        : "") +
      "<strong>ตัวอย่าง:</strong> " +
      w.exampleEn +
      " (" +
      w.exampleTh +
      ")<br><strong>" + getCharName() + "แนะนำ:</strong> " +
      (isIsan ? w.tipIsan : w.tipTh) +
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

    audioRow.appendChild(b1);
    audioRow.appendChild(b2);
  }

  function renderMcEnToTh(stage, ex) {
    var w = ex.word;
    stage.innerHTML =
      '<div class="exercise-prompt-label">เลือกคำแปลภาษาไทยที่ถูกต้อง</div>' +
      '<h2 class="exercise-title">คำนี้แปลว่าอะไร?</h2>' +
      '<div class="word-showcase">' +
      '<div class="word-showcase-en">' + w.word + "</div>" +
      '<div class="word-showcase-phonetic">คำอ่าน: ' + w.phoneticTh + "</div>" +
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
    ex.options.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      btn.setAttribute("data-opt-id", opt.id);
      btn.innerHTML =
        '<span class="option-key">' + (idx + 1) + "</span>" +
        "<span>" + opt.meaningTh + "</span>";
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
    stage.innerHTML =
      '<div class="exercise-prompt-label">เลือกคำศัพท์ภาษาอังกฤษที่ตรงกับความหมาย</div>' +
      '<h2 class="exercise-title">"' + w.meaningTh + '" ภาษาอังกฤษคือคำไหน?</h2>' +
      '<div class="options-grid" id="mcOptionsGrid"></div>';

    var grid = $("mcOptionsGrid");
    ex.options.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      btn.setAttribute("data-opt-id", opt.id);
      btn.innerHTML =
        '<span class="option-key">' + (idx + 1) + "</span>" +
        "<span>" + opt.word + "</span>";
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
      '<div class="exercise-prompt-label">แตะจับคู่คำศัพท์ภาษาอังกฤษกับคำแปลไทย</div>' +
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
      btn.textContent = item.word;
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
          if (state.masteredIds.indexOf(p.id) === -1) state.masteredIds.push(p.id);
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
        setLessonMood(ms.mistakes === 0 ? "cheer" : "happy");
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
      if (!currentLesson.meta.isMistakeReview) {
        state.hearts = Math.max(0, state.hearts - 1);
      }
      saveState();
      updateHud();

      leftBtn.classList.add("is-error");
      rightBtn.classList.add("is-error");
      ms.selectedLeft = null;
      ms.selectedRight = null;
      setTimeout(function () {
        leftBtn.classList.remove("is-error", "is-selected");
        rightBtn.classList.remove("is-error", "is-selected");
      }, 420);

      if (!currentLesson.meta.isMistakeReview && state.hearts <= 0) {
        currentLesson.checked = true;
        currentLesson.outOfHearts = true;
        var outMsg = state.assistantLang === "isan"
          ? "หัวใจเบิดแล้วเด้อ! ออกไปเติมหัวใจก่อนแล้วค่อยมาลุยใหม่"
          : "หัวใจหมดแล้วครับ! ออกไปเติมหัวใจก่อนแล้วค่อยมาลุยใหม่นะ";
        setLessonMood("oops");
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
    var letters = w.word.toUpperCase().split("").map(function (ch, idx) {
      return { id: idx, ch: ch, used: false };
    });

    currentLesson.spellBank = shuffle(letters);
    currentLesson.spellPlaced = [];

    stage.innerHTML =
      '<div class="exercise-prompt-label">เรียงตัวอักษรให้เป็นคำศัพท์ที่ถูกต้อง</div>' +
      '<h2 class="exercise-title">คำว่า "' + w.meaningTh + '" สะกดอย่างไร?</h2>' +
      '<div class="word-showcase-audio" id="spellAudioRow" style="margin-bottom:14px;"></div>' +
      '<div class="spell-answer-slots" id="spellSlots"></div>' +
      '<div class="spell-bank" id="spellBank"></div>';

    var listenBtn = document.createElement("button");
    listenBtn.type = "button";
    listenBtn.className = "btn btn-secondary btn-sm";
    listenBtn.textContent = "ฟังเสียงคำใบ้ (" + w.phoneticTh + ")";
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
        if (currentLesson.spellPlaced.length === currentLesson.spellBank.length) {
          checkExerciseAnswer(currentLesson.exercises[currentLesson.index]);
        }
      });
      bank.appendChild(btn);
    });
  }

  function renderListenExercise(stage, ex) {
    var w = ex.word;
    stage.innerHTML =
      '<div class="exercise-prompt-label">ฝึกฟังเสียงภาษาอังกฤษแล้วเลือกคำแปล</div>' +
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
    ex.options.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      btn.setAttribute("data-opt-id", opt.id);
      btn.innerHTML =
        '<span class="option-key">' + (idx + 1) + "</span>" +
        "<span>" + opt.meaningTh + "</span>";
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

  function renderSentenceExercise(stage, ex) {
    var s = ex.sentence;
    var bankWords = s.words.concat(s.distractors || []).map(function (word, idx) {
      return { id: idx, word: word, used: false };
    });

    currentLesson.sentenceBank = shuffle(bankWords);
    currentLesson.sentencePlaced = [];

    stage.innerHTML =
      '<div class="exercise-prompt-label">เรียงคำเป็นประโยคสั้นๆ ที่ใช้พูดจริง</div>' +
      '<h2 class="exercise-title">"' + s.th + '" พูดเป็นภาษาอังกฤษว่าอย่างไร?</h2>' +
      '<div class="spell-answer-slots" id="sentenceSlots"></div>' +
      '<div class="spell-bank" id="sentenceBank"></div>';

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
        btn.textContent = tileObj.word;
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
      btn.textContent = tileObj.word;
      btn.addEventListener("click", function () {
        if (currentLesson.checked || tileObj.used) return;
        AUDIO.speakEnglish(tileObj.word, false);
        tileObj.used = true;
        currentLesson.sentencePlaced.push(tileObj);
        renderSentenceTiles(ex);
        if (currentLesson.sentencePlaced.length === ex.sentence.words.length) {
          checkExerciseAnswer(ex);
        }
      });
      bank.appendChild(btn);
    });
  }

  function renderSpeakExercise(stage, ex) {
    var w = ex.word;
    var supported = AUDIO.isSpeechRecognitionSupported();
    var targetClean = w.word.toLowerCase().replace(/[^a-z\s]/g, "").trim();

    stage.innerHTML =
      '<div class="exercise-prompt-label">ฝึกออกเสียงภาษาอังกฤษใส่ไมค์</div>' +
      '<h2 class="exercise-title">ลองออกเสียงคำนี้ให้บักแหล่ฟังหน่อย</h2>' +
      '<div class="word-showcase">' +
      '<div class="word-showcase-en">' + w.word + "</div>" +
      '<div class="word-showcase-phonetic">คำอ่าน: ' + w.phoneticTh + " • แปลว่า: " + w.meaningTh + "</div>" +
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
              var clean = a.toLowerCase().replace(/[^a-z\s]/g, "").trim();
              return clean === targetClean || clean.indexOf(targetClean) !== -1 || targetClean.indexOf(clean) !== -1;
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

    if (ex.type === "grammar-mc") {
      isCorrect = currentLesson.selection === ex.answer;
      correctLabel = ex.options[ex.answer] + " — " + ex.explain;
      document.querySelectorAll("#mcOptionsGrid .option-card").forEach(function (card) {
        var idx = parseInt(card.getAttribute("data-opt-idx"), 10);
        if (idx === ex.answer) card.classList.add("is-correct");
        else if (idx === currentLesson.selection && !isCorrect) card.classList.add("is-wrong");
      });
    } else if (ex.type === "mc-en-to-th" || ex.type === "listen") {
      isCorrect = currentLesson.selection === ex.word.id;
      correctLabel = ex.word.word + " = " + ex.word.meaningTh + " (อ่านว่า " + ex.word.phoneticTh + ")";
      document.querySelectorAll("#mcOptionsGrid .option-card").forEach(function (card) {
        var id = card.getAttribute("data-opt-id");
        if (id === ex.word.id) card.classList.add("is-correct");
        else if (id === currentLesson.selection && !isCorrect) card.classList.add("is-wrong");
      });
    } else if (ex.type === "mc-th-to-en") {
      isCorrect = currentLesson.selection === ex.word.id;
      correctLabel = ex.word.word + " (อ่านว่า " + ex.word.phoneticTh + ")";
      document.querySelectorAll("#mcOptionsGrid .option-card").forEach(function (card) {
        var id = card.getAttribute("data-opt-id");
        if (id === ex.word.id) card.classList.add("is-correct");
        else if (id === currentLesson.selection && !isCorrect) card.classList.add("is-wrong");
      });
    } else if (ex.type === "sentence") {
      var userSentence = currentLesson.sentencePlaced.map(function (t) { return t.word; }).join(" ");
      var targetSentence = ex.sentence.words.join(" ");
      isCorrect = userSentence.toLowerCase() === targetSentence.toLowerCase();
      correctLabel = targetSentence + " (" + ex.sentence.th + ")";
    } else if (ex.type === "speak") {
      isCorrect = Boolean(currentLesson.speakPassed);
      correctLabel = ex.word.word + " (อ่านว่า " + ex.word.phoneticTh + ")";
    } else if (ex.type === "spell") {
      var userWord = currentLesson.spellPlaced
        .map(function (t) {
          return t.ch;
        })
        .join("");
      isCorrect = userWord === ex.word.word.toUpperCase();
      correctLabel = ex.word.word + " (" + ex.word.meaningTh + ")";
    }

    currentLesson.checked = true;
    currentLesson.gradableCount += 1;

    var dlg = ASSISTANT.dialogue[state.assistantLang];
    var isIsan = state.assistantLang === "isan";

    if (isCorrect) {
      currentLesson.correctCount += 1;
      currentLesson.combo += 1;
      if (currentLesson.combo > currentLesson.maxCombo) {
        currentLesson.maxCombo = currentLesson.combo;
      }
      if (currentLesson.combo > state.dailyMetrics.maxComboToday) {
        state.dailyMetrics.maxComboToday = currentLesson.combo;
      }
      if (ex.word) {
        if (state.masteredIds.indexOf(ex.word.id) === -1) {
          state.masteredIds.push(ex.word.id);
        }
        recordSrsReview(ex.word.id, true);
        var mIdx = state.mistakeIds.indexOf(ex.word.id);
        if (currentLesson.meta.isMistakeReview && mIdx !== -1) {
          state.mistakeIds.splice(mIdx, 1);
        }
      }
      saveState();
      updateComboUi();
      AUDIO.playCorrect();
      setLessonMood("cheer");
      var correctLine = ASSISTANT.pickRandom(dlg.correct);
      $("lessonAssistantMsg").textContent = correctLine;
      $("lessonFooter").className = "lesson-footer is-correct";
      $("feedbackIcon").textContent = "✓";
      $("feedbackTitle").textContent = tDialect({
        th: "ถูกต้องครับ!",
        isan: "แม่นแล้วเด้อ!",
        north: "ถูกแล้วเน้อ!",
        south: "ถูกแล้วนะ!"
      });
      $("feedbackDetail").textContent = correctLabel;
      if (ex.type === "sentence") {
        AUDIO.speakEnglish(ex.sentence.words.join(" "), false);
        AUDIO.speakThai(correctLine, 1800);
      } else {
        AUDIO.speakThai(correctLine, 0);
      }
    } else {
      currentLesson.combo = 0;
      updateComboUi();
      if (ex.word && state.mistakeIds.indexOf(ex.word.id) === -1) {
        state.mistakeIds.push(ex.word.id);
      }
      if (ex.word) {
        recordSrsReview(ex.word.id, false);
      }
      if (!currentLesson.meta.isMistakeReview) {
        state.hearts = Math.max(0, state.hearts - 1);
      }
      saveState();
      updateHud();
      AUDIO.playWrong();
      setLessonMood("oops");
      var wrongLine = ASSISTANT.pickRandom(dlg.wrong);
      if (!currentLesson.meta.isMistakeReview && state.hearts <= 0) {
        currentLesson.outOfHearts = true;
        wrongLine = tDialect({
          th: "หัวใจหมดแล้วครับ! ออกไปเติมหัวใจก่อนแล้วค่อยมาลุยใหม่นะ",
          isan: "หัวใจเบิดแล้วเด้อ! ออกไปเติมหัวใจก่อนแล้วค่อยมาลุยใหม่",
          north: "หัวใจ๋หมดแล้วเน้อ! ออกไปเติมหัวใจ๋ก่อนแล้วก่อยมาลุยใหม่",
          south: "หัวใจหมดแล้วนะ! ออกไปเติมหัวใจก่อนแล้วค่อยมาลุยใหม่"
        });
      }
      $("lessonAssistantMsg").textContent = wrongLine;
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
      $("feedbackDetail").textContent = correctLabel;
      if (ex.type === "sentence") {
        AUDIO.speakEnglish(ex.sentence.words.join(" "), false);
        AUDIO.speakThai(wrongLine, 1800);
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
    var accuracy =
      currentLesson.gradableCount > 0
        ? Math.round((currentLesson.correctCount / currentLesson.gradableCount) * 100)
        : 100;
    var isMistakeReview = Boolean(currentLesson.meta.isMistakeReview);
    var isReplay = !isMistakeReview && state.completedLessons.indexOf(currentLesson.meta.id) !== -1;
    var isReview = currentLesson.meta.num === "ทวน";
    var passed = accuracy >= 60;
    var earnedXp = isMistakeReview
      ? (passed ? 3 : 0)
      : calculateEarnedXp(accuracy, isReplay, isReview);

    if (passed && currentLesson.maxCombo >= 3 && earnedXp > 0) {
      earnedXp += 1; // โบนัสคอมโบ
    }

    state.xp += earnedXp;
    state.totalXp += earnedXp;
    state.dailyXp += earnedXp;
    if (passed && isMistakeReview) {
      state.hearts = MAX_HEARTS;
    }
    if (passed && !isMistakeReview) {
      state.dailyMetrics.lessonsToday += 1;
      if (!isReplay) {
        state.completedLessons.push(currentLesson.meta.id);
      }
      if (accuracy === 100 && state.unlockedBadges.indexOf("perfectionist") === -1) {
        state.unlockedBadges.push("perfectionist");
        showToast("ปลดล็อกฉายาใหม่!", "แม่นเป๊ะ 100% — ผ่านด่านด้วยความแม่นยำ 100%", "🏆");
      }
    }
    saveState();
    updateHud();
    renderLearningPath();

    var dlg = ASSISTANT.dialogue[state.assistantLang];
    var isIsan = state.assistantLang === "isan";
    var nextTarget = passed && !isMistakeReview ? getNextLessonTarget(currentLesson.meta.id) : null;
    currentLesson.nextTarget = nextTarget;

    var speechText = "";
    if (!passed) {
      speechText = dlg.completeZeroXp;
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

    $("rewardXp").textContent = "+" + earnedXp + " XP";
    $("rewardAccuracy").textContent = accuracy + "%";
    $("completeModal").hidden = false;
    if (passed) {
      AUDIO.playComplete();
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
    var all = getAllWords();
    if (state.completedLessons.length >= 30) return all;
    var allowedLevels = state.completedLessons.length >= 10 || state.masteredIds.length >= 30
      ? ["beginner", "intermediate"]
      : ["beginner"];
    var filtered = all.filter(function (w) {
      return allowedLevels.indexOf(w.levelId) !== -1;
    });
    return filtered.length >= 10 ? filtered : all;
  }

  function renderSpeedQuestion() {
    var pool = getSpeedWordPool();
    var target = pool[Math.floor(Math.random() * pool.length)];
    var distractors = pickUniqueDistractors(pool, target, 3);
    var opts = shuffle([target].concat(distractors));
    speedState.question = target;
    var answered = false;

    var stage = $("speedStage");
    stage.innerHTML =
      '<div class="exercise-prompt-label">โหมดจับเวลา 60 วินาที • ตอบให้ไวที่สุด!</div>' +
      '<h2 class="exercise-title">"' + target.word + '" แปลว่าอะไร?</h2>' +
      '<div class="word-showcase-phonetic" style="margin-bottom:14px;">คำอ่าน: ' + target.phoneticTh + "</div>" +
      '<div class="options-grid" id="speedOptionsGrid"></div>';

    var grid = $("speedOptionsGrid");
    opts.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      btn.setAttribute("data-opt-id", opt.id);
      btn.innerHTML = '<span class="option-key">' + (idx + 1) + "</span><span>" + opt.meaningTh + "</span>";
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
          if (state.masteredIds.indexOf(target.id) === -1) state.masteredIds.push(target.id);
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
    var bonusXp = Math.min(15, Math.floor(score / 2));
    var isRecord = score > state.speedBestScore;
    if (isRecord) state.speedBestScore = score;
    state.xp += bonusXp;
    state.totalXp += bonusXp;
    state.dailyXp += bonusXp;
    saveState();
    updateHud();
    AUDIO.playComplete();

    var isIsan = state.assistantLang === "isan";
    var stage = $("speedStage");
    stage.innerHTML =
      '<div class="word-showcase">' +
      '<div class="word-showcase-en">หมดเวลา!</div>' +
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

    var backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "btn btn-outline";
    backBtn.textContent = "กลับหน้าด่าน";
    backBtn.addEventListener("click", function () {
      switchView("learn");
    });

    $("speedEndActions").appendChild(retryBtn);
    $("speedEndActions").appendChild(backBtn);
  }

  // Chat Drawer
  function openChatDrawer() {
    $("chatBackdrop").hidden = false;
    $("assistantDrawer").hidden = false;
    if (chatHistory.length === 0) {
      var dlg = ASSISTANT.dialogue[state.assistantLang];
      appendChatMessage("bot", ASSISTANT.pickRandom(dlg.heroGreetings));
    }
    $("chatInput").focus();
  }

  function closeChatDrawer() {
    $("chatBackdrop").hidden = true;
    $("assistantDrawer").hidden = true;
  }

  function appendChatMessage(sender, text) {
    chatHistory.push({ sender: sender, text: text });
    var box = $("chatMessages");
    var bubble = document.createElement("div");
    bubble.className = "chat-msg " + (sender === "user" ? "from-user" : "from-bot");
    bubble.textContent = text;
    box.appendChild(bubble);
    box.scrollTop = box.scrollHeight;
  }

  function sendChatQuery(text) {
    var trimmed = (text || "").trim();
    if (!trimmed) return;
    appendChatMessage("user", trimmed);
    var reply = ASSISTANT.replyToUser(trimmed, state.assistantLang);
    setTimeout(function () {
      appendChatMessage("bot", reply);
      AUDIO.speakThai(reply, 40);
    }, 150);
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

  function renderStoryHub() {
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
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-primary btn-sm story-card-btn";
      btn.textContent = isDone ? "เล่นอีกครั้ง" : "เริ่มเลย";
      btn.addEventListener("click", function () { openStory(story.id); });
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  function openStory(storyId) {
    currentStoryId = storyId;
    currentSceneIdx = 0;
    currentQuizIdx = 0;
    storySceneScore = 0;
    storyQuizScore = 0;
    storyAnswered = false;
    storyQuizAnswered = false;
    renderStoryScene();
    switchView("storyscene");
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
      '<div class="story-particles">' +
        '<span class="story-mote m1"></span><span class="story-mote m2"></span>' +
        '<span class="story-mote m3"></span><span class="story-mote m4"></span>' +
        '<span class="story-mote m5"></span>' +
      "</div>" +
      '<div class="story-stage-actors">' +
        '<div class="story-actor story-actor-player' + (isEntrance ? " is-walking" : "") + '">' +
          '<div class="story-actor-full">' + playerSvg + "</div>" +
          '<span class="story-actor-tag">' + getCharName() + "</span>" +
        "</div>" +
        '<div class="story-actor story-actor-npc' + (isEntrance ? " is-walking-npc" : "") + '">' +
          '<div class="story-actor-full">' + npcSvg + "</div>" +
          '<span class="story-actor-tag is-npc">' + npcLabel + "</span>" +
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
    renderStoryVisualStage(story, currentSceneIdx, "happy");

    var total = story.scenes.length;
    var pct = Math.round((currentSceneIdx / total) * 100);
    $("storyProgressFill").style.width = pct + "%";
    $("storyStepLabel").textContent = "ฉาก " + (currentSceneIdx + 1) + " / " + total;
    $("storyContextSetting").textContent = story.setting;
    $("storyContextText").textContent = scene.storyText;
    $("storyContextTh").textContent = scene.storyTh;
    $("storyNpcName").textContent = scene.npcName;
    $("storyNpcLine").textContent = scene.npcLine;
    $("storyNpcLineTh").textContent = scene.npcLineTh;
    $("storyTaskLabel").textContent = scene.task;
    $("storyFeedbackPanel").hidden = true;

    // Vocab chips
    var vocabRow = $("storyVocabRow");
    vocabRow.innerHTML = "";
    (scene.vocab || []).forEach(function (v) {
      var chip = document.createElement("div");
      chip.className = "story-vocab-chip";
      chip.innerHTML =
        '<span class="story-vocab-word">' + v.word + '</span>' +
        '<span class="story-vocab-phonetic">' + (v.phoneticTh || "") + '</span>' +
        '<span class="story-vocab-meaning">' + (v.meaningTh || "") + '</span>';
      chip.addEventListener("click", function () { AUDIO.speakEnglish(v.word, false); });
      vocabRow.appendChild(chip);
    });

    // Choices (shuffled so correct answer position varies)
    currentSceneChoices = shuffle(scene.choices || []);
    var choicesEl = $("storyChoices");
    choicesEl.innerHTML = "";
    currentSceneChoices.forEach(function (ch, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "story-choice-btn";

      var textSpan = document.createElement("span");
      textSpan.className = "story-choice-text";
      textSpan.textContent = ch.text;

      var speakBtn = document.createElement("span");
      speakBtn.className = "story-choice-speak";
      speakBtn.setAttribute("role", "button");
      speakBtn.setAttribute("tabindex", "0");
      speakBtn.setAttribute("aria-label", "ฟังเสียงประโยคนี้");
      speakBtn.title = "ฟังเสียงประโยคนี้";
      speakBtn.textContent = "🔊";
      speakBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        AUDIO.speakEnglish(ch.text, false);
      });
      speakBtn.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          AUDIO.speakEnglish(ch.text, false);
        }
      });

      btn.appendChild(textSpan);
      btn.appendChild(speakBtn);
      btn.addEventListener("click", function () { handleStoryChoice(idx); });
      choicesEl.appendChild(btn);
    });

    var isLast = currentSceneIdx >= story.scenes.length - 1;
    $("btnNextScene").textContent = isLast ? "ไปทดสอบสรุป" : "ฉากถัดไป";
    $("btnNextScene").disabled = true;
  }

  function handleStoryChoice(idx) {
    if (storyAnswered) return;
    storyAnswered = true;
    var story = getCurrentStory();
    var scene = story.scenes[currentSceneIdx];
    var ch = currentSceneChoices[idx] || scene.choices[idx];
    var btns = $("storyChoices").querySelectorAll(".story-choice-btn");
    btns.forEach(function (b, i) {
      b.disabled = true;
      var item = currentSceneChoices[i] || scene.choices[i];
      if (item && item.isCorrect) b.classList.add("is-correct");
      else if (i === idx && !ch.isCorrect) b.classList.add("is-wrong");
    });
    if (ch.isCorrect) storySceneScore += 1;
    renderStoryVisualStage(story, currentSceneIdx, ch.isCorrect ? "cheer" : "oops");

    var fb = $("storyFeedbackInner");
    fb.className = "story-feedback-inner " + (ch.isCorrect ? "is-correct" : "is-wrong");
    fb.textContent = (ch.isCorrect ? "ถูกต้อง! " : "ไม่ถูก... ") + (ch.feedbackTh || "");
    $("storyFeedbackPanel").hidden = false;
    $("btnNextScene").disabled = false;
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
    q.options.forEach(function (opt, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "story-quiz-opt";
      btn.textContent = opt;
      btn.addEventListener("click", function () { handleStoryQuizAnswer(i); });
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
    btns.forEach(function (b, i) {
      b.disabled = true;
      if (i === q.answer) b.classList.add("is-correct");
      else if (i === idx && !correct) b.classList.add("is-wrong");
    });
    var fb = $("storyQuizFeedback");
    if (fb) {
      fb.className = "story-quiz-feedback " + (correct ? "is-correct" : "is-wrong");
      fb.textContent = correct ? "ถูกต้อง!" : "ไม่ถูก คำตอบที่ถูกคือ: " + q.options[q.answer];
      fb.hidden = false;
    }
    var nextBtn = $("btnNextQuiz");
    if (nextBtn) {
      nextBtn.hidden = false;
      var isLast = currentQuizIdx >= story.quiz.length - 1;
      nextBtn.textContent = isLast ? "ดูผลลัพธ์" : "ข้อถัดไป";
    }
    AUDIO[correct ? "playCorrect" : "playWrong"]();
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
    var totalScenes = story.scenes.length;
    var totalQuiz = story.quiz ? story.quiz.length : 0;
    var pctScene = totalScenes > 0 ? Math.round((storySceneScore / totalScenes) * 100) : 100;
    var pctQuiz = totalQuiz > 0 ? Math.round((storyQuizScore / totalQuiz) * 100) : 100;
    var overallPct = Math.round((pctScene + pctQuiz) / 2);
    var stars = overallPct >= 90 ? 3 : overallPct >= 60 ? 2 : 1;
    var xpEarned = Math.round(story.xpReward * (overallPct / 100));

    var avatarEl = $("storyCompleteAvatar");
    if (avatarEl && window.ASSISTANT) {
      avatarEl.innerHTML = ASSISTANT.getAvatarSvg("cheer", state.equippedOutfit);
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

    $("storyCompleteMsg").textContent = overallPct >= 80
      ? "เก่งมากเลย! คุณสื่อสารภาษาอังกฤษได้ยอดเยี่ยม!"
      : overallPct >= 50
      ? "ดีแล้ว! ลองฝึกอีกครั้งเพื่อให้คะแนนดีขึ้น"
      : "ไม่เป็นไร ลองใหม่ได้เลย การฝึกบ่อยๆ ทำให้เก่งขึ้นแน่นอน";

    if (xpEarned > 0) {
      state.xp += xpEarned;
      state.totalXp += xpEarned;
      state.dailyXp += xpEarned;
      state.dailyMetrics.lessonsToday += 1;
      if (state.completedLessons.indexOf("story-" + story.id) === -1) {
        state.completedLessons.push("story-" + story.id);
      }
      saveState();
      updateHud();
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

    if ($("btnGrammarNext")) {
      $("btnGrammarNext").addEventListener("click", function () {
        grammarQuizIdx += 1;
        renderGrammarQuiz();
      });
    }

    if ($("btnGrammarReset")) {
      $("btnGrammarReset").addEventListener("click", function () {
        grammarQuizIdx = 0;
        grammarQuizScore = 0;
        renderGrammarQuiz();
      });
    }

    $("tabShop").addEventListener("click", function () {
      renderWardrobeShop();
      switchView("shop");
    });

    if ($("tabStats")) {
      $("tabStats").addEventListener("click", function () {
        renderStatsView();
        switchView("stats");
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

    // Story Mode Tab
    $("tabStory").addEventListener("click", function () {
      renderStoryHub();
      switchView("story");
    });

    // Story Scene Events
    $("btnBackToStories").addEventListener("click", function () {
      renderStoryHub();
      switchView("story");
    });

    $("btnSpeakNpcLine").addEventListener("click", function () {
      var story = getCurrentStory();
      if (!story) return;
      var scene = story.scenes[currentSceneIdx];
      if (scene) AUDIO.speakEnglish(scene.npcLine, false);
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

    $("btnSoundToggle").addEventListener("click", function () {
      state.soundEnabled = !state.soundEnabled;
      saveState();
      updateHud();
    });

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
      saveState();
      AUDIO.setPreferredThaiVoice(state.preferredThaiVoiceURI);
      renderThaiVoiceSelector();
      AUDIO.speakThai(
        state.assistantLang === "isan"
          ? "ทดสอบเสียงบักแหล่ ม่วนบ่ครับ"
          : "ทดสอบเสียงพูดของบักแหล่ครับ ฟังเป็นธรรมชาติขึ้นไหมครับ",
        30,
        true
      );
    });

    $("btnRefillHearts").addEventListener("click", function () {
      if (state.hearts >= MAX_HEARTS) return;
      var usedXp = false;
      if (state.xp >= 5) {
        state.xp -= 5;
        usedXp = true;
      }
      state.hearts = MAX_HEARTS;
      saveState();
      updateHud();
      AUDIO.playCorrect();
      $("heroSpeechText").textContent = usedXp
        ? tDialect({
            th: "ใช้ 5 XP เติมหัวใจเต็ม 5 ดวงเรียบร้อยครับ ไปฝึกต่อกันเลย!",
            isan: "ใช้ 5 XP เติมหัวใจเต็ม 5 ดวงแล้วเด้อ ไปลุยต่อกันโลด!",
            north: "ใจ้ 5 XP เติมหัวใจ๋เต็ม 5 ดวงแล้วเน้อ ไปลุยต่อกั๋นเต๊อะ!",
            south: "ใช้ 5 XP เติมหัวใจเต็ม 5 ดวงแล้วนะ ไปลุยต่อกันเลยเหอ!"
          })
        : tDialect({
            th: "XP ยังไม่พอ บักแหล่เลยเติมหัวใจให้ฟรี 5 ดวงครับ ไปฝึกต่อกันเลย!",
            isan: "XP ยังบ่พอ บักแหล่เติมหัวใจให้ฟรี 5 ดวงเลยเด้อ ลุยต่อโลด!",
            north: "XP ยังบ่ปอ บักแหล่เลยเติมหัวใจ๋หื้อฟรี 5 ดวงเน้อ ลุยต่อเต๊อะ!",
            south: "XP ยังไม่พอ บักแหล่เลยเติมหัวใจให้ฟรี 5 ดวงนะ ไปลุยต่อเลย!"
          });
      setHeroMood("cheer");
    });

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

    // Lesson arena
    $("btnExitLesson").addEventListener("click", function () {
      if (currentLesson && currentLesson.meta && currentLesson.meta.isGrammarStage) {
        renderGrammarView();
        switchView("grammar");
      } else if (currentLesson && !currentLesson.meta.isMistakeReview) {
        openUnitDetail(currentUnitIndex);
      } else {
        switchView("learn");
      }
    });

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

    $("btnCompleteDone").addEventListener("click", function () {
      $("completeModal").hidden = true;
      if (currentLesson && currentLesson.meta && currentLesson.meta.isGrammarStage) {
        renderGrammarView();
        switchView("grammar");
      } else if (currentLesson && !currentLesson.meta.isMistakeReview) {
        openUnitDetail(currentUnitIndex);
      } else {
        switchView("learn");
      }
    });

    $("btnCompleteListen").addEventListener("click", function () {
      AUDIO.speakThai($("completeSpeech").textContent, 0, true);
    });

    $("btnStartSpeedMode").addEventListener("click", startSpeedChallenge);
    $("btnExitSpeed").addEventListener("click", function () {
      stopSpeedTimer();
      switchView("learn");
    });
    $("btnViewMasteryVocab").addEventListener("click", function () {
      renderVocabBook();
      switchView("vocab");
    });
    $("btnStartMistakeReview").addEventListener("click", startMistakeReview);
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

    $("btnResetProgress").addEventListener("click", function () {
      if (!window.confirm("ต้องการล้างคะแนนและเริ่มฝึกใหม่ทั้งหมดใช่ไหมครับ?")) return;
      localStorage.removeItem(STORAGE_KEY);
      state = loadState();
      renderAvatars("happy");
      updateHud();
      renderLearningPath();
      renderWardrobeShop();
      syncCharacterNameUI();
    syncLanguageUI(false);
    });

    // Chat drawer
    $("btnOpenChatFab").addEventListener("click", openChatDrawer);
    $("btnOpenChatFromHero").addEventListener("click", openChatDrawer);
    $("btnCloseChat").addEventListener("click", closeChatDrawer);
    $("chatBackdrop").addEventListener("click", closeChatDrawer);

    document.querySelectorAll(".prompt-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        sendChatQuery(chip.getAttribute("data-prompt"));
      });
    });

    $("chatForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("chatInput");
      var val = input.value;
      input.value = "";
      sendChatQuery(val);
    });

    // Global keyboard shortcuts (1-4, Enter, ArrowLeft/ArrowRight)
    document.addEventListener("keydown", function (e) {
      var tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if ($("assistantDrawer") && !$("assistantDrawer").hidden) return;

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

  var GRAMMAR_STAGES = [
    {
      id: "grammar-S1",
      order: 1,
      title: "ด่านที่ 1: ประธาน vs กรรม (I / Me / He / Him)",
      subtitle: "รู้ว่าเมื่อไหร่ใช้ I / He / She และเมื่อไหร่ใช้ Me / Him / Her",
      color: "#6366F1",
      teach: {
        title: "วางตำแหน่ง I / Me / He / Him ให้ถูกที่",
        rule: "ประโยคภาษาอังกฤษเรียง: <strong>[คนทำ (ประธาน)] + [กริยา] + [คนถูกทำ (กรรม)]</strong><br>• อยู่ <strong>หน้ากริยา</strong> (คนทำ): ใช้ <code>I, You, We, They, He, She, It</code><br>• อยู่ <strong>หลังกริยา หรือหลัง to / with / for / at</strong>: ใช้ <code>Me, You, Us, Them, Him, Her, It</code>",
        table: [
          ["คนทำ (หน้ากริยา)", "คนถูกทำ (หลังกริยา)", "ตัวอย่าง (กดฟังเสียง)"],
          ["I (ฉัน)", "Me (ฉัน)", "He helps me."],
          ["He (เขาชาย)", "Him (เขาชาย)", "I see him."],
          ["She (เธอหญิง)", "Her (เธอหญิง)", "Look at her."],
          ["We (พวกเรา)", "Us (พวกเรา)", "Come with us."],
          ["They (พวกเขา)", "Them (พวกเขา)", "I know them."]
        ],
        examples: [
          { en: "I love you.", th: "ฉันรักคุณ", sit: "บอกความรู้สึกกับคนรัก/ครอบครัว" },
          { en: "He called me yesterday.", th: "เขาโทรหาฉันเมื่อวาน", sit: "เล่าเรื่องคนอื่นติดต่อมาหาเรา" },
          { en: "Did you see him?", th: "คุณเห็นเขาไหม?", sit: "ถามเพื่อนว่าเห็นผู้ชายคนนั้นไหม" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "เล่าเหตุการณ์ที่สถานีรถไฟ",
          q: "____ saw ____ at the station yesterday.",
          options: ["I / him", "Me / he", "Me / him", "I / he"],
          answer: 0,
          explain: "'I' อยู่หน้ากริยา (คนทำ) ส่วน 'him' อยู่หลังกริยา saw (คนถูกเห็น)"
        },
        {
          type: "grammar-mc",
          sit: "ชวนเพื่อนไปคาเฟ่ด้วยกัน",
          q: "Please come with ____ to the cafe.",
          options: ["I", "we", "me", "he"],
          answer: 2,
          explain: "หลังคำบุพบท (with, to, for, at) ต้องใช้รูปกรรมคือ 'me'"
        },
        {
          type: "grammar-mc",
          sit: "บอกเพื่อนว่ามีคนช่วยเราอยู่",
          q: "____ always helps ____ with English.",
          options: ["Him / I", "He / me", "He / I", "Him / me"],
          answer: 1,
          explain: "He เป็นคนช่วย (อยู่หน้ากริยา) และ me เป็นคนถูกช่วย (อยู่หลังกริยา)"
        },
        {
          type: "sentence",
          sentence: { words: ["He", "called", "me", "yesterday"], distractors: ["I", "him"], th: "เขาโทรหาฉันเมื่อวาน" }
        }
      ]
    },
    {
      id: "grammar-S2",
      order: 2,
      title: "ด่านที่ 2: การใช้ is / am / are และ was / were",
      subtitle: "เมื่อประโยคไม่มีการกระทำ (หิว, เหนื่อย, อยู่บ้าน) ต้องเชื่อมด้วยคำไหน?",
      color: "#0EA5E9",
      teach: {
        title: "กฎเหล็ก: ไม่มีกริยา ต้องใส่ is / am / are!",
        rule: "ภาษาไทยพูด <em>\"ฉันหิว\"</em> ได้เลย แต่ภาษาอังกฤษ <strong>ถ้าไม่มีการกระทำ ต้องใส่ <code>is / am / are</code> เสมอ</strong>:<br>• ปัจจุบัน: <code>I → am</code> | <code>You / We / They → are</code> | <code>He / She / It → is</code><br>• อดีต (เมื่อวาน): <code>I / He / She / It → was</code> | <code>You / We / They → were</code>",
        examples: [
          { en: "I am hungry.", th: "ฉันหิว (ห้ามพูด I hungry)", sit: "บอกอาการ/ความรู้สึกตอนนี้" },
          { en: "You are very kind.", th: "คุณใจดีมาก", sit: "พูดชมคนอื่นเวลาเขาช่วยเรา" },
          { en: "She was at home yesterday.", th: "เมื่อวานเธออยู่ที่บ้าน", sit: "เล่าว่าเมื่อวานใครอยู่ที่ไหน" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "บอกเพื่อนว่าวันนี้เหนื่อยมาก",
          q: "She ____ very tired today.",
          options: ["are", "am", "is", "did"],
          answer: 2,
          explain: "She (เธอ 1 คน) ใช้คู่กับ 'is' เสมอในปัจจุบัน"
        },
        {
          type: "grammar-mc",
          sit: "บอกพนักงานร้านอาหารว่าหิว",
          q: "____ hungry! Let's order food.",
          options: ["I", "I am", "I are", "Me is"],
          answer: 1,
          explain: "I ต้องคู่กับ am (I am hungry) ห้ามละทิ้ง am"
        },
        {
          type: "grammar-mc",
          sit: "เล่าเรื่องเมื่อวานตอนเย็น",
          q: "We ____ at the night market yesterday.",
          options: ["are", "was", "were", "is"],
          answer: 2,
          explain: "yesterday เป็นอดีต และ We (หลายคน) ใช้คู่กับ 'were'"
        },
        {
          type: "sentence",
          sentence: { words: ["You", "are", "very", "kind"], distractors: ["is", "am"], th: "คุณใจดีมาก" }
        }
      ]
    },
    {
      id: "grammar-S3",
      order: 3,
      title: "ด่านที่ 3: ปฏิเสธและตั้งคำถาม (Do / Does / Did / Not)",
      subtitle: "วิธีพูดว่า 'ไม่' และตั้งคำถามเรื่องปัจจุบัน/อดีตอย่างถูกต้อง",
      color: "#EC4899",
      teach: {
        title: "ห้ามพูด I not know! ต้องใช้ do / does / did ช่วย",
        rule: "• ถ้ามี <code>is/am/are</code> เติม <code>not</code> หลังได้เลย (<code>I am not tired.</code>)<br>• ถ้าเป็นกริยาทั่วไป (<code>like, eat, see, know</code>) ใช้ <code>do/does/did</code> มาช่วย:<br>  - ปัจจุบัน: <code>I/You/We/They → don't / Do...?</code> | <code>He/She/It → doesn't / Does...?</code><br>  - <strong>อดีต: ใช้ <code>didn't / Did...?</code> ได้กับทุกประธาน!</strong> (กริยาหลัง did เป็นช่อง 1)",
        examples: [
          { en: "I don't know.", th: "ฉันไม่รู้", sit: "ตอบเวลาคนถามแล้วเราไม่ทราบ" },
          { en: "He doesn't like coffee.", th: "เขาไม่ชอบกาแฟ", sit: "บอกรสนิยมของคนอื่น" },
          { en: "Did you see him?", th: "คุณเห็นเขาไหม?", sit: "ถามถึงเหตุการณ์ที่เพิ่งผ่านมา" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "ถามเพื่อนถึงเหตุการณ์เมื่อเช้า",
          q: "____ you see my friend this morning?",
          options: ["Are", "Did", "Does", "Was"],
          answer: 1,
          explain: "ถามอดีตที่มีคำกริยาทั่วไป (see) ต้องใช้ 'Did' นำหน้า"
        },
        {
          type: "grammar-mc",
          sit: "บอกเพื่อนว่าไม่กินเผ็ด",
          q: "I ____ like spicy food.",
          options: ["not", "am not", "don't", "doesn't"],
          answer: 2,
          explain: "ปฏิเสธปัจจุบันของกริยาทั่วไป (like) กับประธาน I ใช้ 'don't'"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่าเมื่อวานไม่ได้ไปทำงาน",
          q: "She ____ go to the office yesterday.",
          options: ["doesn't", "didn't", "isn't", "not"],
          answer: 1,
          explain: "yesterday เป็นอดีต จึงใช้ 'didn't' (+ กริยาช่อง 1 go)"
        },
        {
          type: "sentence",
          sentence: { words: ["Did", "you", "see", "him?"], distractors: ["Are", "he"], th: "คุณเห็นเขาไหม?" }
        }
      ]
    },
    {
      id: "grammar-S4",
      order: 4,
      title: "ด่านที่ 4: คำเชื่อมประโยค (and, or, but, because, if, so)",
      subtitle: "ต่อประโยคสั้นๆ ให้ยาวขึ้นและมีเหตุผลเหมือนเจ้าของภาษา",
      color: "#10B981",
      teach: {
        title: "สูตรต่อประโยค: [ประโยค 1] + [คำเชื่อม] + [ประโยค 2]",
        rule: "• <code>and</code> = และ (ไปทางเดียวกัน) • <code>or</code> = หรือ (เลือกอย่างใดอย่างหนึ่ง)<br>• <code>but</code> = แต่ (ขัดแย้งกัน) • <code>because</code> = เพราะว่า (บอกเหตุผล)<br>• <code>so</code> = ดังนั้น (บอกผลลัพธ์) • <code>if</code> = ถ้า (บอกเงื่อนไข)",
        examples: [
          { en: "I like tea and coffee.", th: "ฉันชอบชาและกาแฟ", sit: "บอกสิ่งที่ชอบ 2 อย่าง" },
          { en: "It is cheap, but good.", th: "มันถูก แต่มันดีนะ", sit: "รีวิวของที่คุ้มราคา" },
          { en: "Call me if you are free.", th: "โทรหาฉันนะ ถ้าคุณว่าง", sit: "นัดเพื่อนแบบมีเงื่อนไข" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "อธิบายเหตุผลที่อยู่บ้าน",
          q: "I stayed home ____ it rained heavily.",
          options: ["but", "or", "because", "if"],
          answer: 2,
          explain: "'because' แปลว่า 'เพราะว่า' ใช้บอกเหตุผล"
        },
        {
          type: "grammar-mc",
          sit: "ถามลูกค้าให้เลือกเครื่องดื่ม",
          q: "Would you like hot coffee ____ iced tea?",
          options: ["or", "because", "so", "if"],
          answer: 0,
          explain: "'or' แปลว่า 'หรือ' ใช้เชื่อมตัวเลือก 2 อย่าง"
        },
        {
          type: "grammar-mc",
          sit: "บอกเงื่อนไขให้เพื่อนติดต่อมา",
          q: "Send me a message ____ you arrive at the airport.",
          options: ["but", "or", "if", "so"],
          answer: 2,
          explain: "'if' แปลว่า 'ถ้า' ใช้บอกเงื่อนไข"
        },
        {
          type: "sentence",
          sentence: { words: ["It", "is", "cheap", "but", "good"], distractors: ["or", "if"], th: "มันถูกแต่มันดี" }
        }
      ]
    },
    {
      id: "grammar-S5",
      order: 5,
      title: "ด่านที่ 5: คำนำหน้านาม (a/an/the) และคำบุพบท (in/on/at/to)",
      subtitle: "ใช้ a/an/the และบอกตำแหน่ง/ทิศทาง in/on/at/to ไม่ให้สับสน",
      color: "#F59E0B",
      teach: {
        title: "จำง่าย: a/an (ทั่วไป), the (เจาะจง) และ in/on/at/to",
        rule: "• <code>a / an</code> = 1 อันแบบไหนก็ได้ (<code>an</code> ใช้หน้าเสียงสระ เช่น <code>an apple</code>)<br>• <code>the</code> = อันนั้นที่รู้กันทั้งคนพูดและคนฟัง (<code>Close the door</code>)<br>• <code>in</code> = ข้างใน • <code>on</code> = ข้างบน/วัน • <code>at</code> = จุดเฉพาะ/เวลาเป๊ะๆ • <code>to</code> = ไปยัง/ถึง",
        examples: [
          { en: "I have a pen and an egg.", th: "ฉันมีปากกา 1 ด้ามและไข่ 1 ฟอง", sit: "พูดถึงของทั่วไปอย่างละ 1 ชิ้น" },
          { en: "Look at me.", th: "มองมาที่ฉันสิ", sit: "เรียกให้คนหันมามอง (look คู่ at)" },
          { en: "Let's go to the market.", th: "ไปตลาดกันเถอะ", sit: "ชวนเดินทางไปสถานที่ (go คู่ to)" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "เรียกเพื่อนให้ดูรูปในมือถือ",
          q: "Look ____ this picture! Isn't it beautiful?",
          options: ["to", "at", "in", "on"],
          answer: 1,
          explain: "กริยา Look (มองดู) ใช้คู่กับ 'at' เสมอ (Look at)"
        },
        {
          type: "grammar-mc",
          sit: "สั่งอาหารเช้าเป็นไข่ 1 ฟอง",
          q: "I would like ____ egg and a coffee, please.",
          options: ["a", "an", "the", "to"],
          answer: 1,
          explain: "egg ขึ้นต้นด้วยเสียงสระ (เอ็ก) จึงใช้ 'an' นำหน้า"
        },
        {
          type: "grammar-mc",
          sit: "นัดเจอเพื่อนที่สถานี BTS",
          q: "Let's meet ____ Siam Station at 5 p.m.",
          options: ["on", "at", "to", "a"],
          answer: 1,
          explain: "ระบุจุดนัดพบเฉพาะ (Siam Station) ใช้ 'at' ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["Let's", "go", "to", "the", "market"], distractors: ["at", "an"], th: "ไปตลาดกันเถอะ" }
        }
      ]
    },
    {
      id: "grammar-S6",
      order: 6,
      title: "ด่านที่ 6: สูตรใช้จริง (How much / How to / I didn't / No)",
      subtitle: "รวมประโยคฮิตที่ถามหากันบ่อยที่สุดในชีวิตประจำวัน",
      color: "#8B5CF6",
      teach: {
        title: "4 สูตรใช้จริงที่ฝรั่งใช้คุยทุกวัน",
        rule: "• <code>How much...?</code> = <strong>ราคาเท่าไร</strong> (ใช้ตอนซื้อของ)<br>• <code>How to ...</code> = <strong>วิธีทำ...ยังไง</strong> (ตามด้วยกริยาช่อง 1 เช่น <code>How to get to...?</code>)<br>• <code>I didn't ...</code> = <strong>ฉันไม่ได้ทำ... (ในอดีต)</strong> เช่น <code>I didn't know</code><br>• <code>No</code> = ตอบสั้นๆ / ไม่มี (<code>No cash</code>) ส่วน <code>Not</code> = ใช้คู่กริยาช่วย (<code>I am not</code>)",
        examples: [
          { en: "How much is this?", th: "อันนี้ราคาเท่าไร?", sit: "ซื้อของที่ร้านค้า / ตลาดนัด" },
          { en: "How to get to Asok?", th: "ไปอโศกยังไง?", sit: "ถามทางไปสถานีหรือสถานที่" },
          { en: "I didn't see you yesterday.", th: "เมื่อวานฉันไม่เห็นคุณ", sit: "ทักเพื่อนที่ไม่ได้เจอกันเมื่อวาน" },
          { en: "No problem! I have no cash.", th: "ไม่มีปัญหา! ฉันไม่มีเงินสดเลย", sit: "ตอบรับสบายๆ / บอกว่าไม่มีเงินสด" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "หยิบเสื้อที่ตลาดนัดขึ้นมาถามราคาแม่ค้า",
          q: "Excuse me, ____ is this shirt?",
          options: ["how to", "how much", "I didn't", "no"],
          answer: 1,
          explain: "ถามราคาสิ่งของใช้ 'How much' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกเพื่อนว่าเมื่อวานไม่ได้ยินเสียงโทรศัพท์",
          q: "Sorry, ____ hear my phone yesterday.",
          options: ["I didn't", "I am not", "no", "how to"],
          answer: 0,
          explain: "ปฏิเสธการกระทำในอดีต (yesterday) ใช้ 'I didn't' + กริยาช่อง 1 (hear)"
        },
        {
          type: "grammar-mc",
          sit: "บอกพนักงานว่าไม่มีเงินสดติดตัวเลย",
          q: "Can I pay by card? I have ____ cash.",
          options: ["not", "no", "didn't", "don't"],
          answer: 1,
          explain: "วางหน้าคำนาม (cash) เพื่อบอกว่า 'ไม่มี' ใช้ 'no' (I have no cash)"
        },
        {
          type: "sentence",
          sentence: { words: ["How", "much", "is", "this?"], distractors: ["to", "didn't"], th: "อันนี้ราคาเท่าไร?" }
        }
      ]
    }
  ];

  function buildGrammarStageTarget(st) {
    return {
      unit: { id: "grammar", title: "พื้นฐานแต่งประโยค" },
      meta: {
        id: st.id,
        num: String(st.order),
        label: st.title,
        isGrammarStage: true,
        customExercises: [{ type: "grammar-teach", teach: st.teach, stageTitle: st.title }].concat(st.exercises)
      }
    };
  }

  function startGrammarStage(st) {
    var target = buildGrammarStageTarget(st);
    startLesson(target.unit, target.meta);
  }

  function renderGrammarTeachExercise(stage, ex) {
    var t = ex.teach;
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

    stage.innerHTML =
      '<div class="exercise-prompt-label">บทเรียนปูพื้นฐาน • ' + ex.stageTitle + "</div>" +
      '<h2 class="exercise-title">' + t.title + "</h2>" +
      '<div class="grammar-teach-box">' +
        '<p class="grammar-lesson-rule">' + t.rule + "</p>" +
        tableHtml +
        '<div class="grammar-examples-grid" id="grammarTeachExamples"></div>' +
      "</div>";

    var exGrid = $("grammarTeachExamples");
    (t.examples || []).forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grammar-example-btn";
      btn.innerHTML =
        (item.sit ? '<span class="grammar-sit-tag">กรณีใช้: ' + item.sit + "</span>" : "") +
        "<strong>🔊 " + item.en + "</strong><small>" + item.th + "</small>";
      btn.addEventListener("click", function () {
        AUDIO.speakEnglish(item.en, false);
      });
      exGrid.appendChild(btn);
    });
  }

  function renderGrammarMcExercise(stage, ex) {
    stage.innerHTML =
      '<div class="exercise-prompt-label">เลือกคำที่ถูกต้องเพื่อแต่งประโยค</div>' +
      (ex.sit ? '<div class="intro-situation-pill">กรณีใช้: ' + ex.sit + "</div>" : "") +
      '<h2 class="exercise-title">' + ex.q + "</h2>" +
      '<div class="options-grid" id="mcOptionsGrid"></div>';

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

  function renderGrammarView() {
    var grid = $("grammarStagesGrid");
    if (!grid) return;
    grid.innerHTML = "";
    var doneCount = 0;

    GRAMMAR_STAGES.forEach(function (st) {
      var isDone = state.completedLessons.indexOf(st.id) !== -1;
      if (isDone) doneCount += 1;

      var card = document.createElement("article");
      card.className = "unit-summary-card" + (isDone ? " is-done" : "");
      card.style.setProperty("--unit-color", st.color);
      card.innerHTML =
        '<div class="unit-summary-top">' +
          '<span class="unit-num-pill" style="background:' + st.color + '">ด่านที่ ' + st.order + "</span>" +
          '<span class="unit-status-badge ' + (isDone ? "is-done" : "is-active") + '">' + (isDone ? "ผ่านแล้ว ✓" : "5 ขั้นตอน • +10 XP") + "</span>" +
        "</div>" +
        '<h3 class="unit-summary-title">' + st.title.replace(/^ด่านที่ \d+:\s*/, "") + "</h3>" +
        '<p class="unit-summary-sub">' + st.subtitle + "</p>";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn " + (isDone ? "btn-secondary" : "btn-primary") + " btn-sm btn-block";
      btn.textContent = isDone ? "เล่นทวนด่านนี้" : "เข้าเล่นด่าน";
      btn.addEventListener("click", function () {
        startGrammarStage(st);
      });
      card.appendChild(btn);
      grid.appendChild(card);
    });

    if ($("grammarProgressPill")) {
      $("grammarProgressPill").textContent = "ผ่านแล้ว " + doneCount + " / " + GRAMMAR_STAGES.length + " ด่าน";
    }
  }

  function renderStatsView() {
    var summaryGrid = $("statsSummaryGrid");
    var levelBox = $("statsLevelBreakdown");
    var catBox = $("statsCategoryList");
    if (!summaryGrid || !levelBox || !catBox) return;

    var allWords = getAllWords();
    var masteredCount = state.masteredIds.length;
    var masteredPct = allWords.length ? Math.round((masteredCount / allWords.length) * 100) : 0;
    var storyDone = (DATA.stories || []).filter(function (s) {
      return state.completedLessons.indexOf("story-" + s.id) !== -1;
    }).length;
    var lessonDone = state.completedLessons.filter(function (id) {
      return id.indexOf("story-") !== 0;
    }).length;

    var cards = [
      { label: "XP สะสมทั้งหมด", val: state.totalXp + " XP", sub: "วันนี้ +" + state.dailyXp + " XP" },
      { label: "เรียนต่อเนื่อง", val: state.streak + " วัน", sub: "ทำต่อไปทุกวัน!" },
      { label: "คำศัพท์ที่จำได้", val: masteredCount + " / " + allWords.length, sub: "คิดเป็น " + masteredPct + "% ของคลัง" },
      { label: "ด่านที่ผ่านแล้ว", val: lessonDone + " ด่าน", sub: "จำลองสถานการณ์ " + storyDone + " / " + (DATA.stories || []).length + " ตอน" },
      { label: "สถิติโหมด 60 วิ", val: state.speedBestScore + " คะแนน", sub: "คำรอทวน SRS: " + getDueSrsWords().length + " คำ" },
      { label: "ฉายาที่ปลดล็อก", val: state.unlockedBadges.length + " / " + (ASSISTANT.badges || []).length, sub: "ชุดที่สะสม: " + state.ownedItems.length + " ชิ้น" }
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
        '<div class="stats-bar-head"><strong>หมวดที่ ' + item.cat.order + ": " + item.cat.title + bestTag + '</strong><span>' + item.mastered + " / " + item.total + " คำ (" + item.pct + "%)</span></div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + item.pct + '%; background:' + item.cat.color + '"></div></div>';
      catBox.appendChild(row);
    });
  }

  function init() {
    saveState();
    applyTheme(state.theme || "light");
    renderAvatars("happy");
    initVocabFilter();
    updateHud();
    renderThaiVoiceSelector();
    window.onLingoVoicesUpdated = renderThaiVoiceSelector;
    window.onLingoEnglishSpoken = function () {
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
    startBaklaeCompanionLoop();
    hasInitialized = true;
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
