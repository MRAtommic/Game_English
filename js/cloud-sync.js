(function () {
  var SCHEMA_VERSION = 1;
  var COLLECTION = "users";
  var DEBOUNCE_MS = 1500;

  var fbApp = null;
  var fbAuth = null;
  var fbDb = null;
  var currentUser = null;
  var syncStatus = "guest"; // unconfigured | hydrating | guest | offline | syncing | synced | error
  var lastSyncedAt = 0;
  var debounceTimer = null;
  var pendingPayload = null;
  var statusListeners = [];
  var authListeners = [];
  var initialized = false;
  var authResolved = false;
  var persistencePromise = null;
  var sdkRetryCount = 0;
  var sdkRetryTimer = null;
  var globalLifecycleBound = false;

  function hasCachedGoogleUser() {
    try {
      var raw = localStorage.getItem("baklae_google_user_v1");
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      return Boolean(parsed && parsed.sub);
    } catch (e) {
      return false;
    }
  }

  function hasValidConfig() {
    var cfg = window.BAKLAE_FIREBASE_CONFIG;
    return Boolean(
      cfg &&
      typeof cfg.apiKey === "string" && cfg.apiKey.trim().length > 8 &&
      typeof cfg.projectId === "string" && cfg.projectId.trim().length > 2
    );
  }

  function isSdkLoaded() {
    return Boolean(window.firebase && typeof window.firebase.initializeApp === "function");
  }

  function setStatus(nextStatus, detail) {
    syncStatus = nextStatus;
    if (nextStatus === "synced") {
      lastSyncedAt = Date.now();
    }
    updateStatusBadges(detail);
    statusListeners.forEach(function (fn) {
      try { fn(syncStatus, lastSyncedAt, detail); } catch (e) {}
    });
  }

  function formatTimeShort(ts) {
    if (!ts) return "";
    var d = new Date(ts);
    var hh = String(d.getHours()).padStart(2, "0");
    var mm = String(d.getMinutes()).padStart(2, "0");
    return hh + ":" + mm;
  }

  function getStatusLabel(detail) {
    if (!hasValidConfig()) return "โหมดเก็บในเครื่อง (ยังไม่ได้ใส่ Firebase Config)";
    if (syncStatus === "hydrating") return "กำลังเชื่อมต่อบัญชี Google...";
    if (!currentUser) return "โหมด Guest (ล็อกอิน Google เพื่อซิงก์ข้ามเครื่อง)";
    if (syncStatus === "syncing") return "กำลังซิงก์ข้อมูลขึ้นคลาวด์...";
    if (syncStatus === "synced") {
      return "ซิงก์คลาวด์แล้ว" + (lastSyncedAt ? " (" + formatTimeShort(lastSyncedAt) + ")" : "");
    }
    if (syncStatus === "offline") return "ออฟไลน์ — บันทึกในเครื่องแล้ว (รอซิงก์เมื่อต่อเน็ต)";
    if (syncStatus === "error") return "ซิงก์ไม่สำเร็จ" + (detail ? " (" + detail + ")" : " — เก็บในเครื่องแล้ว");
    return "พร้อมซิงก์คลาวด์";
  }

  function updateStatusBadges(detail) {
    var badge = document.getElementById("cloudSyncStatusBadge");
    if (badge) {
      badge.textContent = getStatusLabel(detail);
      badge.className = "cloud-sync-badge is-" + syncStatus;
    }
    var btnNow = document.getElementById("btnSyncNow");
    if (btnNow) {
      btnNow.hidden = !hasValidConfig() || !currentUser;
      btnNow.disabled = syncStatus === "syncing";
    }
  }

  function notifyAuthChanged(user) {
    currentUser = user || null;
    if (!hasValidConfig()) {
      setStatus("unconfigured");
    } else if (!currentUser) {
      setStatus("guest");
    } else if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setStatus("offline");
    }
    authListeners.forEach(function (fn) {
      try { fn(currentUser); } catch (e) {}
    });
    try {
      window.dispatchEvent(new CustomEvent("baklae:cloud-auth", { detail: { user: currentUser } }));
    } catch (e) {}
  }

  function ensureLocalPersistence() {
    if (!fbAuth || !window.firebase || !window.firebase.auth || !window.firebase.auth.Auth) {
      return Promise.resolve();
    }
    if (!persistencePromise) {
      var localMode = window.firebase.auth.Auth.Persistence.LOCAL;
      persistencePromise = fbAuth.setPersistence(localMode).catch(function () {
        // Fallback if browser blocks IndexedDB/localStorage in private mode
        persistencePromise = null;
      });
    }
    return persistencePromise;
  }

  function scheduleSdkRetry() {
    if (initialized || sdkRetryTimer || sdkRetryCount >= 8) return;
    sdkRetryCount += 1;
    var delay = Math.min(4000, 350 * sdkRetryCount);
    sdkRetryTimer = setTimeout(function () {
      sdkRetryTimer = null;
      if (!initialized) initFirebase();
    }, delay);
  }

  function bindGlobalLifecycle() {
    if (globalLifecycleBound) return;
    globalLifecycleBound = true;

    window.addEventListener("load", function () {
      if (!initialized) initFirebase();
    });

    window.addEventListener("online", function () {
      if (!initialized) {
        sdkRetryCount = 0;
        initFirebase();
        return;
      }
      if (fbAuth && fbAuth.currentUser) {
        fbAuth.currentUser.getIdToken(false).catch(function () {});
      }
      if (currentUser && pendingPayload) {
        flushSave(pendingPayload.state, pendingPayload.minigameBests, pendingPayload.profile);
      } else if (currentUser && syncStatus === "offline") {
        setStatus("synced");
      }
    });

    window.addEventListener("offline", function () {
      if (currentUser) setStatus("offline");
    });

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState !== "visible") return;
      if (!initialized) {
        sdkRetryCount = 0;
        initFirebase();
        return;
      }
      if (fbAuth && fbAuth.currentUser && navigator.onLine !== false) {
        fbAuth.currentUser.getIdToken(false).catch(function () {});
      }
    });
  }

  function initFirebase() {
    bindGlobalLifecycle();
    if (initialized && fbAuth && fbDb) return true;
    if (!hasValidConfig()) {
      setStatus("unconfigured");
      return false;
    }
    if (!isSdkLoaded()) {
      setStatus(hasCachedGoogleUser() ? "hydrating" : "offline");
      scheduleSdkRetry();
      return false;
    }
    try {
      var cfg = window.BAKLAE_FIREBASE_CONFIG;
      fbApp = window.firebase.apps && window.firebase.apps.length
        ? window.firebase.app()
        : window.firebase.initializeApp(cfg);
      fbAuth = window.firebase.auth();
      fbDb = window.firebase.firestore();
      initialized = true;
      if (sdkRetryTimer) {
        clearTimeout(sdkRetryTimer);
        sdkRetryTimer = null;
      }

      if (hasCachedGoogleUser() && !currentUser) {
        setStatus("hydrating");
      }

      // Enforce persistent LOCAL auth storage so Google login survives reloads, browser restarts & PWA launches
      ensureLocalPersistence();

      try {
        fbDb.enablePersistence({ synchronizeTabs: true }).catch(function () {});
      } catch (e) {}

      // Complete any pending mobile/PWA redirect sign-in cleanly
      var redirectSettled = false;
      var redirectPromise = typeof fbAuth.getRedirectResult === "function"
        ? fbAuth.getRedirectResult().catch(function () { return null; }).then(function (res) {
            redirectSettled = true;
            return res;
          })
        : Promise.resolve(null).then(function () { redirectSettled = true; });

      fbAuth.onAuthStateChanged(function (user) {
        if (user) {
          authResolved = true;
          notifyAuthChanged({
            uid: user.uid,
            sub: user.uid,
            name: user.displayName || user.email || "Google User",
            email: user.email || "",
            picture: user.photoURL || "",
            provider: "firebase-google"
          });
        } else {
          // Wait for any pending redirect sign-in before declaring signed-out
          if (!redirectSettled) {
            redirectPromise.then(function () {
              if (!fbAuth.currentUser) {
                authResolved = true;
                notifyAuthChanged(null);
              }
            });
          } else {
            authResolved = true;
            notifyAuthChanged(null);
          }
        }
      });

      return true;
    } catch (e) {
      initialized = false;
      setStatus("error", "init");
      return false;
    }
  }

  // =========================================================================
  // CONFLICT-FREE SMART MERGE (Zero lost stages, words, or items!)
  // =========================================================================
  function unionStrings(a, b) {
    var seen = {};
    var out = [];
    var add = function (list) {
      if (!Array.isArray(list)) return;
      for (var i = 0; i < list.length; i++) {
        var v = list[i];
        if (typeof v === "string" && v && !seen[v]) {
          seen[v] = true;
          out.push(v);
        }
      }
    };
    add(a);
    add(b);
    return out;
  }

  function mergeSrsMaps(localMap, cloudMap) {
    var merged = {};
    var apply = function (src) {
      if (!src || typeof src !== "object") return;
      Object.keys(src).forEach(function (wordId) {
        var incoming = src[wordId];
        if (!incoming || typeof incoming !== "object") return;
        var existing = merged[wordId];
        if (!existing) {
          merged[wordId] = Object.assign({}, incoming);
        } else {
          var tIn = Number(incoming.lastReviewed || incoming.nextReview || 0);
          var tEx = Number(existing.lastReviewed || existing.nextReview || 0);
          if (tIn > tEx || (tIn === tEx && Number(incoming.reps || 0) > Number(existing.reps || 0))) {
            merged[wordId] = Object.assign({}, incoming);
          }
        }
      });
    };
    apply(localMap);
    apply(cloudMap);
    return merged;
  }

  function mergeDailyMetrics(localState, cloudState) {
    var lDate = String((localState && localState.lastDate) || "");
    var cDate = String((cloudState && cloudState.lastDate) || "");
    var lm = (localState && localState.dailyMetrics) || {};
    var cm = (cloudState && cloudState.dailyMetrics) || {};

    if (lDate && cDate && lDate !== cDate) {
      return lDate > cDate
        ? Object.assign({}, lm, { claimedQuests: unionStrings(lm.claimedQuests, []) })
        : Object.assign({}, cm, { claimedQuests: unionStrings(cm.claimedQuests, []) });
    }
    return {
      lessonsToday: Math.max(Number(lm.lessonsToday || 0), Number(cm.lessonsToday || 0)),
      maxComboToday: Math.max(Number(lm.maxComboToday || 0), Number(cm.maxComboToday || 0)),
      audioToday: Math.max(Number(lm.audioToday || 0), Number(cm.audioToday || 0)),
      speedRunsToday: Math.max(Number(lm.speedRunsToday || 0), Number(cm.speedRunsToday || 0)),
      dailyPlanRunsToday: Math.max(Number(lm.dailyPlanRunsToday || 0), Number(cm.dailyPlanRunsToday || 0)),
      freeHeartRefillsToday: Math.max(Number(lm.freeHeartRefillsToday || 0), Number(cm.freeHeartRefillsToday || 0)),
      pronXpToday: Math.max(Number(lm.pronXpToday || 0), Number(cm.pronXpToday || 0)),
      roleplayDoneToday: Math.max(Number(lm.roleplayDoneToday || 0), Number(cm.roleplayDoneToday || 0)),
      claimedQuests: unionStrings(lm.claimedQuests, cm.claimedQuests)
    };
  }

  var ALLOWED_STATE_KEYS = {
    xp: 1, totalXp: 1, dailyXp: 1, streak: 1, hearts: 1, lastHeartRegenAt: 1,
    completedLessons: 1, masteredIds: 1, mistakeIds: 1, ownedItems: 1,
    unlockedBadges: 1, activeBadge: 1, srsMap: 1, equippedOutfit: 1,
    dailyMetrics: 1, lastDate: 1, updatedAt: 1, speedBestScore: 1,
    characterName: 1, charName: 1, assistantLang: 1, theme: 1,
    soundEnabled: 1, baklaeVoiceEnabled: 1, preferredThaiVoiceURI: 1,
    voiceGender: 1, speechSpeed: 1, hidePhonetics: 1,
    placementLevel: 1, placementRewarded: 1, cefrEstimate: 1,
    testedOutLessons: 1, placementSkillScores: 1, streakShields: 1,
    lastStreakDate: 1, mistakeGrammarIds: 1, bookmarkedIds: 1,
    weeklyXp: 1, lastWeekKey: 1, targetLang: 1, courseMeta: 1
  };
  var ALLOWED_OUTFIT_KEYS = {
    gender: 1, shirt: 1, head: 1, accessory: 1, bg: 1, skin: 1, hairStyle: 1, hairColor: 1
  };
  var ALLOWED_METRIC_KEYS = {
    lessonsToday: 1, maxComboToday: 1, audioToday: 1, speedRunsToday: 1,
    dailyPlanRunsToday: 1, freeHeartRefillsToday: 1, pronXpToday: 1,
    roleplayDoneToday: 1, claimedQuests: 1
  };

  function sanitizeStateForCloud(stateObj) {
    var clean = {};
    if (!stateObj || typeof stateObj !== "object") return clean;
    Object.keys(stateObj).forEach(function (k) {
      if (!k || k.charAt(0) === "_" || !ALLOWED_STATE_KEYS[k]) return;
      var val = stateObj[k];
      if (val === undefined || val === null) return;
      if (k === "placementSkillScores") {
        if (typeof val === "object" && !Array.isArray(val)) clean[k] = val;
        return;
      }
      if (k === "equippedOutfit" && typeof val === "object") {
        var outfit = {};
        Object.keys(val).forEach(function (ok) {
          if (ALLOWED_OUTFIT_KEYS[ok] && typeof val[ok] === "string") {
            outfit[ok] = val[ok].slice(0, 60);
          }
        });
        clean[k] = outfit;
        return;
      }
      if (k === "dailyMetrics" && typeof val === "object") {
        var dm = {};
        Object.keys(val).forEach(function (mk) {
          if (!ALLOWED_METRIC_KEYS[mk]) return;
          if (mk === "claimedQuests") {
            dm[mk] = Array.isArray(val[mk]) ? val[mk].slice(0, 50) : [];
          } else if (typeof val[mk] === "number" && isFinite(val[mk])) {
            dm[mk] = Math.max(0, Math.min(100000, Math.round(val[mk])));
          }
        });
        clean[k] = dm;
        return;
      }
      if (k === "courseMeta" && typeof val === "object") {
        var cm = {};
        ["en", "zh"].forEach(function (langKey) {
          if (val[langKey] && typeof val[langKey] === "object") {
            var entry = Object.assign({}, val[langKey]);
            if (entry.placementSkillScores === null) delete entry.placementSkillScores;
            cm[langKey] = entry;
          }
        });
        clean[k] = cm;
        return;
      }
      clean[k] = val;
    });
    if (typeof clean.hearts === "number") {
      clean.hearts = Math.max(0, Math.min(10, Math.round(clean.hearts)));
    }
    if (typeof clean.updatedAt !== "number" || !isFinite(clean.updatedAt)) {
      clean.updatedAt = Date.now();
    }
    return clean;
  }

  function mergeStates(localState, cloudState) {
    if (!cloudState || typeof cloudState !== "object") return Object.assign({}, localState);
    if (!localState || typeof localState !== "object") return Object.assign({}, cloudState);

    var lUp = Number(localState.updatedAt || 0);
    var cUp = Number(cloudState.updatedAt || 0);
    var newer = cUp >= lUp ? cloudState : localState;
    var older = cUp >= lUp ? localState : cloudState;

    var mergedCompleted = unionStrings(localState.completedLessons, cloudState.completedLessons);
    var mergedTestedOut = unionStrings(localState.testedOutLessons, cloudState.testedOutLessons);
    var mergedBookmarks = unionStrings(localState.bookmarkedIds, cloudState.bookmarkedIds);
    var mergedMastered = unionStrings(localState.masteredIds, cloudState.masteredIds);
    var mergedOwned = unionStrings(localState.ownedItems, cloudState.ownedItems);
    var mergedBadges = unionStrings(localState.unlockedBadges, cloudState.unlockedBadges);
    var mergedMistakes = lUp !== cUp
      ? unionStrings(newer.mistakeIds, [])
      : unionStrings(localState.mistakeIds, cloudState.mistakeIds);
    var mergedGrammarMistakes = lUp !== cUp
      ? unionStrings(newer.mistakeGrammarIds, [])
      : unionStrings(localState.mistakeGrammarIds, cloudState.mistakeGrammarIds);

    var lDate = String(localState.lastDate || "");
    var cDate = String(cloudState.lastDate || "");
    var latestDate = lDate >= cDate ? lDate : cDate;
    var sameDay = lDate === cDate;

    var mergedTotalXp = Math.max(Number(localState.totalXp || 0), Number(cloudState.totalXp || 0));
    var mergedXp = Number(newer.xp || 0);
    // If local had progress as Guest before first cloud login, keep higher XP so player doesn't lose earned XP
    if (mergedXp < Number(older.xp || 0) && mergedCompleted.length > (newer.completedLessons || []).length) {
      mergedXp = Math.max(Number(localState.xp || 0), Number(cloudState.xp || 0));
    }

    var lWeek = String(localState.lastWeekKey || "");
    var cWeek = String(cloudState.lastWeekKey || "");
    var curWeek = getIsoWeekKey();
    var latestWeek = lWeek >= cWeek ? lWeek : cWeek;
    var mergedWeeklyXp = 0;
    if (lWeek === cWeek && lWeek) {
      mergedWeeklyXp = Math.max(Number(localState.weeklyXp || 0), Number(cloudState.weeklyXp || 0));
    } else if (latestWeek === curWeek) {
      mergedWeeklyXp = lWeek === curWeek ? Number(localState.weeklyXp || 0) : Number(cloudState.weeklyXp || 0);
    }

    return sanitizeStateForCloud(Object.assign({}, older, newer, {
      xp: mergedXp,
      totalXp: mergedTotalXp,
      weeklyXp: mergedWeeklyXp,
      lastWeekKey: latestWeek || curWeek,
      dailyXp: sameDay
        ? Math.max(Number(localState.dailyXp || 0), Number(cloudState.dailyXp || 0))
        : (lDate >= cDate ? Number(localState.dailyXp || 0) : Number(cloudState.dailyXp || 0)),
      streak: Math.max(Number(localState.streak || 1), Number(cloudState.streak || 1)),
      streakShields: sameDay
        ? Math.max(Number(localState.streakShields || 0), Number(cloudState.streakShields || 0))
        : Number(newer.streakShields !== undefined ? newer.streakShields : (older.streakShields || 0)),
      targetLang: (newer.targetLang === "zh" || newer.targetLang === "en")
        ? newer.targetLang
        : ((older.targetLang === "zh" || older.targetLang === "en") ? older.targetLang : "en"),
      courseMeta: {
        en: Object.assign({}, (older.courseMeta && older.courseMeta.en) || {}, (newer.courseMeta && newer.courseMeta.en) || {}),
        zh: Object.assign({}, (older.courseMeta && older.courseMeta.zh) || {}, (newer.courseMeta && newer.courseMeta.zh) || {})
      },
      placementLevel: newer.placementLevel || older.placementLevel || "",
      cefrEstimate: newer.cefrEstimate || older.cefrEstimate || "",
      placementSkillScores: newer.placementSkillScores || older.placementSkillScores || {},
      completedLessons: mergedCompleted,
      testedOutLessons: mergedTestedOut,
      bookmarkedIds: mergedBookmarks,
      masteredIds: mergedMastered,
      mistakeIds: mergedMistakes,
      mistakeGrammarIds: mergedGrammarMistakes,
      ownedItems: mergedOwned,
      unlockedBadges: mergedBadges,
      srsMap: mergeSrsMaps(localState.srsMap, cloudState.srsMap),
      dailyMetrics: mergeDailyMetrics(localState, cloudState),
      equippedOutfit: Object.assign({}, older.equippedOutfit || {}, newer.equippedOutfit || {}),
      lastDate: latestDate || newer.lastDate,
      updatedAt: Math.max(lUp, cUp, Date.now())
    }));
  }

  function mergeMinigameBests(localBests, cloudBests) {
    var out = {};
    var l = localBests && typeof localBests === "object" ? localBests : {};
    var c = cloudBests && typeof cloudBests === "object" ? cloudBests : {};
    var keys = {};
    Object.keys(l).forEach(function (k) { keys[k] = true; });
    Object.keys(c).forEach(function (k) { keys[k] = true; });
    Object.keys(keys).forEach(function (k) {
      var lv = l[k];
      var cv = c[k];
      if (typeof lv === "number" && typeof cv === "number") {
        // Memory game tracks fewest moves (lower is better); all other games track highest score
        out[k] = k.indexOf("memory::") === 0 ? Math.min(lv, cv) : Math.max(lv, cv);
      } else if (typeof lv === "number") {
        out[k] = lv;
      } else if (typeof cv === "number") {
        out[k] = cv;
      }
    });
    return out;
  }

  // =========================================================================
  // AUTH & FIRESTORE OPERATIONS
  // =========================================================================
  function isInAppWebView() {
    if (typeof navigator === "undefined" || !navigator.userAgent) return false;
    return /Line\/|FBAN|FBAV|Instagram|MicroMessenger|wv\)/i.test(navigator.userAgent);
  }

  function signInWithGooglePopup() {
    if (isInAppWebView()) {
      return Promise.reject(new Error("เบราว์เซอร์ในแอปแชท (LINE/Facebook) ไม่รองรับการล็อกอิน Google กรุณากดปุ่ม 'เปิดใน Chrome / Safari' ก่อนนะครับ"));
    }
    if (!initFirebase() || !fbAuth) {
      return Promise.reject(new Error("Firebase ยังไม่ได้ตั้งค่า"));
    }
    var provider = new window.firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    return ensureLocalPersistence().then(function () {
      return fbAuth.signInWithPopup(provider).catch(function (err) {
        if (err && (err.code === "auth/popup-blocked" || err.code === "auth/operation-not-supported-in-this-environment")) {
          return fbAuth.signInWithRedirect(provider);
        }
        throw err;
      });
    });
  }

  function signInWithGoogleIdToken(idToken) {
    if (!idToken || !initFirebase() || !fbAuth) {
      return Promise.resolve(null);
    }
    var cred = window.firebase.auth.GoogleAuthProvider.credential(idToken);
    return ensureLocalPersistence().then(function () {
      return fbAuth.signInWithCredential(cred);
    });
  }

  function signOut() {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    pendingPayload = null;
    if (fbAuth && fbAuth.currentUser) {
      return fbAuth.signOut();
    }
    notifyAuthChanged(null);
    return Promise.resolve();
  }

  function pullAndMerge(localState, localBests, profileMeta) {
    if (!initFirebase() || !fbDb || !currentUser || !currentUser.uid) {
      return Promise.resolve({
        state: localState,
        minigameBests: localBests,
        synced: false
      });
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setStatus("offline");
      return Promise.resolve({ state: localState, minigameBests: localBests, synced: false });
    }

    setStatus("syncing");
    var docRef = fbDb.collection(COLLECTION).doc(currentUser.uid);
    return docRef.get().then(function (snap) {
      var cloudDoc = snap.exists ? snap.data() : null;
      var cloudState = cloudDoc && cloudDoc.state ? cloudDoc.state : null;
      var cloudBests = cloudDoc && cloudDoc.minigameBests ? cloudDoc.minigameBests : null;

      var mergedState = mergeStates(localState, cloudState);
      var mergedBests = mergeMinigameBests(localBests, cloudBests);

      var payload = {
        schemaVersion: SCHEMA_VERSION,
        profile: Object.assign({
          displayName: currentUser.name || "",
          email: currentUser.email || "",
          charName: mergedState.characterName || mergedState.charName || "บักแหล่"
        }, profileMeta || {}),
        state: sanitizeStateForCloud(mergedState),
        minigameBests: mergedBests,
        updatedAt: Date.now()
      };

      return docRef.set(payload, { merge: true }).then(function () {
        pendingPayload = null;
        setStatus("synced");
        return {
          state: sanitizeStateForCloud(mergedState),
          minigameBests: mergedBests,
          synced: true,
          hadCloudData: Boolean(cloudState)
        };
      });
    }).catch(function (err) {
      setStatus("error", err && err.code ? err.code : "");
      return { state: localState, minigameBests: localBests, synced: false };
    });
  }

  function flushSave(stateObj, minigameBests, profileMeta) {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    if (!hasValidConfig() || !currentUser || !currentUser.uid) {
      return Promise.resolve(false);
    }
    pendingPayload = {
      state: stateObj,
      minigameBests: minigameBests || {},
      profile: profileMeta || {}
    };
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setStatus("offline");
      return Promise.resolve(false);
    }
    if (!initFirebase() || !fbDb) {
      return Promise.resolve(false);
    }

    setStatus("syncing");
    var docRef = fbDb.collection(COLLECTION).doc(currentUser.uid);
    var payload = {
      schemaVersion: SCHEMA_VERSION,
      profile: Object.assign({
        displayName: currentUser.name || "",
        email: currentUser.email || "",
        charName: (stateObj && (stateObj.characterName || stateObj.charName)) || "บักแหล่"
      }, profileMeta || {}),
      state: sanitizeStateForCloud(Object.assign({}, stateObj, { updatedAt: Date.now() })),
      minigameBests: minigameBests || {},
      updatedAt: Date.now()
    };

    return docRef.set(payload, { merge: true }).then(function () {
      pendingPayload = null;
      setStatus("synced");
      return true;
    }).catch(function (err) {
      setStatus("error", err && err.code ? err.code : "");
      return false;
    });
  }

  function getIsoWeekKey(dateObj) {
    var d = dateObj ? new Date(dateObj.getTime()) : new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
    var week1 = new Date(d.getFullYear(), 0, 4);
    var weekNum = 1 + Math.round(((d.getTime() - week1.getTime()) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7);
    return d.getFullYear() + "-W" + String(weekNum).padStart(2, "0");
  }

  function updateWeeklyLeaderboard(stateObj) {
    if (!hasValidConfig() || !currentUser || !currentUser.uid || !initFirebase() || !fbDb) {
      return Promise.resolve(false);
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return Promise.resolve(false);
    }
    var weekKey = getIsoWeekKey();
    var wkXp = (stateObj && stateObj.lastWeekKey === weekKey) ? Number(stateObj.weeklyXp || 0) : 0;
    var displayName = String((currentUser.name || (stateObj && stateObj.characterName) || "ผู้เรียนบักแหล่")).slice(0, 80);
    var entry = {
      displayName: displayName || "ผู้เรียนบักแหล่",
      charName: String((stateObj && stateObj.characterName) || "บักแหล่").slice(0, 60),
      weeklyXp: Math.max(0, Math.min(10000000, Math.round(wkXp))),
      streak: Math.max(0, Math.min(100000, Number((stateObj && stateObj.streak) || 1))),
      activeBadge: String((stateObj && stateObj.activeBadge) || "starter").slice(0, 60),
      updatedAt: Date.now()
    };
    return fbDb.collection("leaderboard").doc(weekKey).collection("entries").doc(currentUser.uid)
      .set(entry, { merge: true })
      .then(function () { return true; })
      .catch(function () { return false; });
  }

  function fetchWeeklyLeaderboard(maxRows) {
    if (!hasValidConfig() || !currentUser || !initFirebase() || !fbDb) {
      return Promise.resolve({ weekKey: getIsoWeekKey(), entries: [], reason: currentUser ? "offline" : "guest" });
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return Promise.resolve({ weekKey: getIsoWeekKey(), entries: [], reason: "offline" });
    }
    var weekKey = getIsoWeekKey();
    return fbDb.collection("leaderboard").doc(weekKey).collection("entries")
      .orderBy("weeklyXp", "desc")
      .limit(maxRows || 20)
      .get()
      .then(function (snap) {
        var list = [];
        snap.forEach(function (doc) {
          var d = doc.data() || {};
          list.push({
            uid: doc.id,
            displayName: d.displayName || "ผู้เรียน",
            charName: d.charName || "บักแหล่",
            weeklyXp: Number(d.weeklyXp || 0),
            streak: Number(d.streak || 1),
            activeBadge: d.activeBadge || "starter",
            isMe: Boolean(currentUser && doc.id === currentUser.uid)
          });
        });
        return { weekKey: weekKey, entries: list, reason: "ok" };
      })
      .catch(function () {
        return { weekKey: weekKey, entries: [], reason: "error" };
      });
  }

  function scheduleSave(stateObj, minigameBests, profileMeta) {
    if (!hasValidConfig() || !currentUser || !currentUser.uid) return;
    pendingPayload = {
      state: stateObj,
      minigameBests: minigameBests || {},
      profile: profileMeta || {}
    };
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () {
      debounceTimer = null;
      if (pendingPayload) {
        flushSave(pendingPayload.state, pendingPayload.minigameBests, pendingPayload.profile);
      }
    }, DEBOUNCE_MS);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initFirebase();
      updateStatusBadges();
    });
  } else {
    initFirebase();
    updateStatusBadges();
  }

  window.LINGO_CLOUD = {
    isConfigured: hasValidConfig,
    isReady: function () { return Boolean(fbAuth && fbDb); },
    isAuthResolved: function () { return authResolved; },
    getCurrentUser: function () { return currentUser; },
    getStatus: function () { return { status: syncStatus, lastSyncedAt: lastSyncedAt, label: getStatusLabel() }; },
    onStatusChange: function (fn) {
      if (typeof fn === "function") {
        statusListeners.push(fn);
        try { fn(syncStatus, lastSyncedAt); } catch (e) {}
      }
    },
    onAuthChange: function (fn) {
      if (typeof fn === "function") {
        authListeners.push(fn);
        if (authResolved) {
          try { fn(currentUser); } catch (e) {}
        }
      }
    },
    signInWithGooglePopup: signInWithGooglePopup,
    signInWithGoogleIdToken: signInWithGoogleIdToken,
    signOut: signOut,
    pullAndMerge: pullAndMerge,
    scheduleSave: scheduleSave,
    flushSave: flushSave,
    mergeStates: mergeStates,
    mergeMinigameBests: mergeMinigameBests,
    getIsoWeekKey: getIsoWeekKey,
    updateWeeklyLeaderboard: updateWeeklyLeaderboard,
    fetchWeeklyLeaderboard: fetchWeeklyLeaderboard
  };
})();
