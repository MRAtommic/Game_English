(function () {
  "use strict";

  var TELEMETRY_KEY = "baklae_admin_telemetry_v1";
  var GUEST_KEY = "baklae_guest_profile_v1";
  var GOOGLE_USER_KEY = "baklae_google_user_v1";
  var ADMIN_SESSION_KEY = "baklae_admin_authed_v1";
  var GOOGLE_CLIENT_ID = "38422568920-1ahu4gj5v17jehljgjdcted7ajerhsnr.apps.googleusercontent.com";
  var ADMIN_SALT = "baklae-admin-salt:";
  var ADMIN_SHA256 = "fa879d7036aa6bd78cdf8ce86460b1a1ac306dc51583128114dfb2aa840270b7";
  var pinFailCount = 0;
  var pinLockedUntil = 0;

  function verifyAdminPin(pin) {
    var now = Date.now();
    if (now < pinLockedUntil) {
      return Promise.resolve(false);
    }
    if (googleUser && Array.isArray(window.BAKLAE_ADMIN_UIDS) && window.BAKLAE_ADMIN_UIDS.indexOf(googleUser.sub) !== -1) {
      return Promise.resolve(true);
    }
    var salted = ADMIN_SALT + String(pin || "").trim();
    if (window.crypto && window.crypto.subtle && typeof TextEncoder !== "undefined") {
      var bytes = new TextEncoder().encode(salted);
      return window.crypto.subtle.digest("SHA-256", bytes).then(function (buf) {
        var arr = Array.prototype.slice.call(new Uint8Array(buf));
        var hex = arr.map(function (b) { return ("00" + b.toString(16)).slice(-2); }).join("");
        return hex === ADMIN_SHA256;
      }).catch(function () {
        return false;
      });
    }
    return Promise.resolve(false);
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function todayKey() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function formatDateTime(iso) {
    if (!iso) return "-";
    try {
      var d = new Date(iso);
      return d.toLocaleString("th-TH", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return iso;
    }
  }

  function detectDeviceType() {
    var ua = navigator.userAgent || "";
    if (/Mobi|Android|iPhone|iPad|iPod/i.test(ua)) {
      return /iPad|Tablet/i.test(ua) ? "Tablet" : "Mobile";
    }
    return "Desktop";
  }

  function generateGuestId() {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var code = "";
    for (var i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return "G-" + code;
  }

  function loadGuestProfile() {
    try {
      var raw = localStorage.getItem(GUEST_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.guestId) return parsed;
      }
    } catch (e) {}
    var id = generateGuestId();
    var profile = {
      guestId: id,
      displayName: "ผู้เรียน #" + id.slice(2, 6),
      createdAt: nowIso()
    };
    saveGuestProfile(profile);
    return profile;
  }

  function saveGuestProfile(profile) {
    try {
      localStorage.setItem(GUEST_KEY, JSON.stringify(profile));
    } catch (e) {}
  }

  function loadTelemetry() {
    var fallback = {
      users: {},
      events: [],
      dailyVisits: {},
      syncUrl: ""
    };
    try {
      var raw = localStorage.getItem(TELEMETRY_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return {
        users: parsed && typeof parsed.users === "object" && parsed.users ? parsed.users : {},
        events: parsed && Array.isArray(parsed.events) ? parsed.events : [],
        dailyVisits: parsed && typeof parsed.dailyVisits === "object" && parsed.dailyVisits ? parsed.dailyVisits : {},
        syncUrl: parsed && typeof parsed.syncUrl === "string" ? parsed.syncUrl : ""
      };
    } catch (e) {
      return fallback;
    }
  }

  function saveTelemetry(data) {
    try {
      if (data.events.length > 500) {
        data.events = data.events.slice(0, 500);
      }
      localStorage.setItem(TELEMETRY_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function loadGoogleUser() {
    try {
      var raw = localStorage.getItem(GOOGLE_USER_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.sub) return parsed;
      }
    } catch (e) {}
    return null;
  }

  function saveGoogleUser(user) {
    try {
      if (user) localStorage.setItem(GOOGLE_USER_KEY, JSON.stringify(user));
      else localStorage.removeItem(GOOGLE_USER_KEY);
    } catch (e) {}
  }

  function parseJwtPayload(token) {
    try {
      var parts = String(token || "").split(".");
      if (parts.length < 2) return null;
      var base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      while (base64.length % 4) base64 += "=";
      var bin = atob(base64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var json = new TextDecoder("utf-8").decode(bytes);
      return JSON.parse(json);
    } catch (e) {
      return null;
    }
  }

  var guestProfile = loadGuestProfile();
  var googleUser = loadGoogleUser();
  var sessionRecorded = false;
  var activeStageFilter = "all";
  var selectedUserId = "";
  var userSearchQuery = "";

  function getActiveUserId() {
    return googleUser && googleUser.sub ? "google-" + googleUser.sub : guestProfile.guestId;
  }

  function getActiveDisplayName() {
    return googleUser && googleUser.name ? googleUser.name : guestProfile.displayName;
  }

  function ensureUserRecord(tel, extraState) {
    var gid = getActiveUserId();
    var u = tel.users[gid];
    if (!u) {
      u = {
        guestId: gid,
        displayName: getActiveDisplayName(),
        email: googleUser && googleUser.email ? googleUser.email : "",
        picture: googleUser && googleUser.picture ? googleUser.picture : "",
        authProvider: googleUser ? "google" : "guest",
        firstSeen: nowIso(),
        lastSeen: nowIso(),
        sessionsCount: 0,
        totalXp: 0,
        streak: 1,
        deviceType: detectDeviceType(),
        completedStages: {},
        recentStages: []
      };
      tel.users[gid] = u;
    }
    u.displayName = getActiveDisplayName();
    if (googleUser) {
      u.email = googleUser.email || u.email || "";
      u.picture = googleUser.picture || u.picture || "";
      u.authProvider = "google";
    }
    u.lastSeen = nowIso();
    u.deviceType = detectDeviceType();
    if (extraState) {
      if (typeof extraState.totalXp === "number") u.totalXp = extraState.totalXp;
      if (typeof extraState.streak === "number") u.streak = extraState.streak;
    }
    return u;
  }

  function pushToCloudIfConfigured(tel, eventObj, userObj) {
    if (!tel.syncUrl) return;
    var base = tel.syncUrl.trim().replace(/\/+$/, "");
    if (!base) return;
    try {
      var userEndpoint = base.endsWith(".json")
        ? base.replace(/\.json$/, "/users/" + encodeURIComponent(userObj.guestId) + ".json")
        : base + "/users/" + encodeURIComponent(userObj.guestId) + ".json";
      fetch(userEndpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userObj)
      }).catch(function () {});

      if (eventObj) {
        var evtEndpoint = base.endsWith(".json")
          ? base.replace(/\.json$/, "/events.json")
          : base + "/events.json";
        fetch(evtEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(eventObj)
        }).catch(function () {});
      }
    } catch (e) {}
  }

  function recordVisit(appState) {
    var tel = loadTelemetry();
    var u = ensureUserRecord(tel, appState);
    if (!sessionRecorded) {
      sessionRecorded = true;
      u.sessionsCount = (u.sessionsCount || 0) + 1;

      var dk = todayKey();
      if (!tel.dailyVisits[dk]) {
        tel.dailyVisits[dk] = { visits: 0, uniqueGuests: [], completions: 0 };
      }
      tel.dailyVisits[dk].visits += 1;
      if (tel.dailyVisits[dk].uniqueGuests.indexOf(u.guestId) === -1) {
        tel.dailyVisits[dk].uniqueGuests.push(u.guestId);
      }

      var evt = {
        id: "ev-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        guestId: u.guestId,
        displayName: u.displayName,
        eventType: "visit",
        stageId: "",
        stageTitle: "เข้าใช้งานเว็บ",
        passed: true,
        accuracy: null,
        xp: 0,
        timestamp: nowIso()
      };
      tel.events.unshift(evt);
      saveTelemetry(tel);
      pushToCloudIfConfigured(tel, evt, u);
    } else {
      saveTelemetry(tel);
    }
  }

  function recordStagePlay(payload, appState) {
    var tel = loadTelemetry();
    var u = ensureUserRecord(tel, appState);
    var stageId = payload.stageId || "unknown";
    var stageTitle = payload.stageTitle || stageId;
    var stageType = payload.stageType || "lesson";
    var passed = Boolean(payload.passed);
    var accuracy = typeof payload.accuracy === "number" ? payload.accuracy : 100;
    var xp = typeof payload.xp === "number" ? payload.xp : 0;

    var prev = u.completedStages[stageId] || {
      id: stageId,
      title: stageTitle,
      type: stageType,
      attempts: 0,
      passes: 0,
      bestAccuracy: 0,
      lastPlayedAt: null
    };
    prev.title = stageTitle;
    prev.type = stageType;
    prev.attempts += 1;
    if (passed) prev.passes += 1;
    if (accuracy > prev.bestAccuracy) prev.bestAccuracy = accuracy;
    prev.lastPlayedAt = nowIso();
    u.completedStages[stageId] = prev;

    u.recentStages.unshift({
      id: stageId,
      title: stageTitle,
      type: stageType,
      passed: passed,
      accuracy: accuracy,
      xp: xp,
      timestamp: nowIso()
    });
    if (u.recentStages.length > 50) {
      u.recentStages = u.recentStages.slice(0, 50);
    }

    var dk = todayKey();
    if (!tel.dailyVisits[dk]) {
      tel.dailyVisits[dk] = { visits: 1, uniqueGuests: [u.guestId], completions: 0 };
    }
    tel.dailyVisits[dk].completions = (tel.dailyVisits[dk].completions || 0) + 1;

    var evt = {
      id: "ev-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      guestId: u.guestId,
      displayName: u.displayName,
      eventType: stageType,
      stageId: stageId,
      stageTitle: stageTitle,
      passed: passed,
      accuracy: accuracy,
      xp: xp,
      timestamp: nowIso()
    };
    tel.events.unshift(evt);
    saveTelemetry(tel);
    pushToCloudIfConfigured(tel, evt, u);
  }

  function setGuestName(newName) {
    var trimmed = (newName || "").trim().slice(0, 24);
    if (!trimmed) return guestProfile;
    guestProfile.displayName = trimmed;
    saveGuestProfile(guestProfile);
    var tel = loadTelemetry();
    if (tel.users[guestProfile.guestId]) {
      tel.users[guestProfile.guestId].displayName = trimmed;
      saveTelemetry(tel);
    }
    renderGuestBadge();
    return guestProfile;
  }

  function renderGuestBadge() {
    var labelEl = document.getElementById("guestProfileLabel");
    if (labelEl) {
      labelEl.textContent = getActiveDisplayName();
    }
    var idEl = document.getElementById("guestProfileId");
    if (idEl) {
      idEl.textContent = googleUser ? googleUser.email : guestProfile.guestId;
    }
    var imgEl = document.getElementById("guestAvatarImg");
    var svgEl = document.getElementById("guestAvatarSvg");
    if (imgEl && svgEl) {
      if (googleUser && googleUser.picture) {
        imgEl.src = googleUser.picture;
        imgEl.hidden = false;
        svgEl.style.display = "none";
      } else {
        imgEl.hidden = true;
        svgEl.style.display = "";
      }
    }
  }

  function renderAuthModalState() {
    var inBox = document.getElementById("authSignedInBox");
    var outBox = document.getElementById("authSignedOutBox");
    var pic = document.getElementById("authGooglePic");
    var nameEl = document.getElementById("authGoogleName");
    var emailEl = document.getElementById("authGoogleEmail");
    var nickInput = document.getElementById("guestNickInput");
    var closeBtn = document.getElementById("btnCloseAuthModal");
    if (inBox && outBox) {
      if (googleUser) {
        inBox.hidden = false;
        outBox.hidden = true;
        if (pic) pic.src = googleUser.picture || "";
        if (nameEl) nameEl.textContent = googleUser.name || "";
        if (emailEl) emailEl.textContent = googleUser.email || "";
        if (closeBtn) closeBtn.textContent = "ปิด";
      } else {
        inBox.hidden = true;
        outBox.hidden = false;
        if (nickInput) nickInput.value = guestProfile.displayName || "";
        if (closeBtn) closeBtn.textContent = "ข้าม / เล่นต่อโดยไม่ต้องล็อกอิน";
        renderGoogleSignInButton();
      }
    }
  }

  function dispatchAuthChanged() {
    try {
      window.dispatchEvent(new CustomEvent("baklae:auth-changed", {
        detail: { user: googleUser ? Object.assign({}, googleUser) : null }
      }));
    } catch (e) {}
  }

  function applySignedInGoogleUser(userObj, idToken) {
    if (!userObj || !userObj.sub) return;
    var oldGuestId = guestProfile.guestId;
    var prevSub = googleUser ? googleUser.sub : "";
    googleUser = {
      sub: userObj.sub,
      name: userObj.name || userObj.email || "Google User",
      email: userObj.email || "",
      picture: userObj.picture || "",
      signedInAt: userObj.signedInAt || nowIso()
    };
    saveGoogleUser(googleUser);

    var tel = loadTelemetry();
    var newId = getActiveUserId();
    var oldRec = tel.users[oldGuestId];
    if (oldRec && !tel.users[newId]) {
      oldRec.guestId = newId;
      oldRec.displayName = googleUser.name;
      oldRec.email = googleUser.email;
      oldRec.picture = googleUser.picture;
      oldRec.authProvider = "google";
      tel.users[newId] = oldRec;
      delete tel.users[oldGuestId];
    }
    var u = ensureUserRecord(tel);
    if (prevSub !== googleUser.sub) {
      var evt = {
        id: "ev-" + Date.now(),
        guestId: u.guestId,
        displayName: u.displayName,
        eventType: "visit",
        stageId: "",
        stageTitle: "เข้าสู่ระบบด้วย Google (" + (googleUser.email || "") + ")",
        passed: true,
        accuracy: null,
        xp: 0,
        timestamp: nowIso()
      };
      tel.events.unshift(evt);
      saveTelemetry(tel);
      pushToCloudIfConfigured(tel, evt, u);
    }

    if (idToken && window.LINGO_CLOUD && window.LINGO_CLOUD.isConfigured()) {
      window.LINGO_CLOUD.signInWithGoogleIdToken(idToken).catch(function () {});
    }

    renderGuestBadge();
    renderAuthModalState();
    var modal = document.getElementById("authModal");
    if (modal) modal.hidden = true;
    dispatchAuthChanged();
  }

  function handleGoogleCredentialResponse(response) {
    var payload = parseJwtPayload(response && response.credential);
    if (!payload || !payload.sub) return;
    applySignedInGoogleUser({
      sub: payload.sub,
      name: payload.name || payload.email || "Google User",
      email: payload.email || "",
      picture: payload.picture || ""
    }, response.credential);
  }

  var gisInitialized = false;
  function renderGoogleSignInButton() {
    var wrap = document.getElementById("gSignInBtnWrap");
    var hint = document.getElementById("gSignInFallbackHint");
    if (!wrap) return;
    if (window.LINGO_CLOUD && window.LINGO_CLOUD.isConfigured()) {
      wrap.innerHTML = "";
      var fbBtn = document.createElement("button");
      fbBtn.type = "button";
      fbBtn.className = "btn btn-primary google-cloud-btn";
      fbBtn.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' +
        '<path fill="#ffffff" d="M21.35 11.1H12v2.9h5.35c-.23 1.48-1.69 4.35-5.35 4.35-3.22 0-5.85-2.67-5.85-5.95s2.63-5.95 5.85-5.95c1.83 0 3.06.78 3.76 1.45l2.56-2.48C16.69 3.88 14.55 3 12 3 7.03 3 3 7.03 3 12s4.03 9 9 9c5.2 0 8.65-3.65 8.65-8.8 0-.59-.06-1.04-.15-1.1z"/>' +
        "</svg>" +
        "<span>เข้าสู่ระบบด้วย Google (ซิงก์คลาวด์)</span>";
      fbBtn.addEventListener("click", function () {
        fbBtn.disabled = true;
        window.LINGO_CLOUD.signInWithGooglePopup().catch(function (err) {
          fbBtn.disabled = false;
          if (hint) {
            hint.hidden = false;
            hint.textContent = "ไม่สามารถเข้าสู่ระบบ Google ได้: " + ((err && err.message) || "กรุณาตรวจสอบการตั้งค่า Firebase");
          }
        });
      });
      wrap.appendChild(fbBtn);
      if (hint) hint.hidden = true;
      return;
    }
    if (window.google && window.google.accounts && window.google.accounts.id) {
      if (!gisInitialized) {
        gisInitialized = true;
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleCredentialResponse
        });
      }
      wrap.innerHTML = "";
      window.google.accounts.id.renderButton(wrap, {
        theme: "outline",
        size: "large",
        text: "signin_with",
        shape: "pill",
        width: 280
      });
      if (hint) hint.hidden = true;
    } else if (hint) {
      hint.hidden = false;
    }
  }

  function isAdminAuthed() {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function setAdminAuthed(val) {
    try {
      if (val) sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      else sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch (e) {}
  }

  function openAdminModal() {
    if (isAdminAuthed()) {
      var adminView = document.getElementById("viewAdmin");
      if (adminView && adminView.classList.contains("is-active")) {
        if (typeof window.__baklaeSwitchView === "function") {
          window.__baklaeSwitchView("learn");
        }
        return;
      }
      if (typeof window.__baklaeSwitchView === "function") {
        window.__baklaeSwitchView("admin");
      }
      renderAdminDashboard();
      return;
    }
    var modal = document.getElementById("adminLoginModal");
    var input = document.getElementById("adminPinInput");
    var err = document.getElementById("adminPinError");
    if (!modal) return;
    if (err) err.hidden = true;
    if (input) input.value = "";
    modal.hidden = false;
    setTimeout(function () {
      if (input) input.focus();
    }, 60);
  }

  function closeAdminModal() {
    var modal = document.getElementById("adminLoginModal");
    if (modal) modal.hidden = true;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function typeLabel(type) {
    switch (type) {
      case "lesson": return "คำศัพท์";
      case "grammar": return "แต่งประโยค";
      case "story": return "สถานการณ์";
      case "speed": return "จับเวลา";
      case "visit": return "เข้าเว็บ";
      default: return type || "-";
    }
  }

  function computeDashboardMetrics(tel) {
    var usersArr = Object.keys(tel.users).map(function (k) {
      return tel.users[k];
    });
    usersArr.sort(function (a, b) {
      return (b.lastSeen || "").localeCompare(a.lastSeen || "");
    });

    var dk = todayKey();
    var todayInfo = tel.dailyVisits[dk] || { visits: 0, uniqueGuests: [], completions: 0 };

    var totalSessions = 0;
    var totalXpAll = 0;
    var stageAgg = {};
    var totalStagePlays = 0;
    var totalStagePasses = 0;
    var accSum = 0;
    var accCount = 0;

    usersArr.forEach(function (u) {
      totalSessions += u.sessionsCount || 0;
      totalXpAll += u.totalXp || 0;
      var stages = u.completedStages || {};
      Object.keys(stages).forEach(function (sid) {
        var st = stages[sid];
        if (!stageAgg[sid]) {
          stageAgg[sid] = {
            id: sid,
            title: st.title || sid,
            type: st.type || "lesson",
            attempts: 0,
            passes: 0,
            uniqueUsers: 0,
            bestAccSum: 0
          };
        }
        stageAgg[sid].attempts += st.attempts || 0;
        stageAgg[sid].passes += st.passes || 0;
        stageAgg[sid].uniqueUsers += 1;
        stageAgg[sid].bestAccSum += st.bestAccuracy || 0;

        totalStagePlays += st.attempts || 0;
        totalStagePasses += st.passes || 0;
        if (typeof st.bestAccuracy === "number") {
          accSum += st.bestAccuracy;
          accCount += 1;
        }
      });
    });

    var stagesArr = Object.keys(stageAgg).map(function (k) {
      var s = stageAgg[k];
      return {
        id: s.id,
        title: s.title,
        type: s.type,
        attempts: s.attempts,
        passes: s.passes,
        uniqueUsers: s.uniqueUsers,
        avgAccuracy: s.uniqueUsers > 0 ? Math.round(s.bestAccSum / s.uniqueUsers) : 0,
        passRate: s.attempts > 0 ? Math.round((s.passes / s.attempts) * 100) : 0
      };
    });
    stagesArr.sort(function (a, b) {
      return b.attempts - a.attempts;
    });

    return {
      users: usersArr,
      totalUsers: usersArr.length,
      activeToday: (todayInfo.uniqueGuests || []).length,
      visitsToday: todayInfo.visits || 0,
      totalSessions: totalSessions,
      totalStagePlays: totalStagePlays,
      totalStagePasses: totalStagePasses,
      overallPassRate: totalStagePlays > 0 ? Math.round((totalStagePasses / totalStagePlays) * 100) : 0,
      avgAccuracy: accCount > 0 ? Math.round(accSum / accCount) : 0,
      totalXpAll: totalXpAll,
      stages: stagesArr,
      events: tel.events || [],
      syncUrl: tel.syncUrl || ""
    };
  }

  function renderAdminDashboard() {
    var container = document.getElementById("adminDashboardBody");
    if (!container) return;

    var tel = loadTelemetry();
    var m = computeDashboardMetrics(tel);

    var kpiGrid = document.getElementById("adminKpiGrid");
    if (kpiGrid) {
      kpiGrid.innerHTML =
        '<div class="admin-kpi-card">' +
          '<span class="admin-kpi-label">ผู้ใช้งานทั้งหมด (Guest ID)</span>' +
          '<strong class="admin-kpi-value">' + m.totalUsers + ' คน</strong>' +
          '<small class="admin-kpi-sub">วันนี้เข้ามา ' + m.activeToday + ' คน</small>' +
        '</div>' +
        '<div class="admin-kpi-card">' +
          '<span class="admin-kpi-label">จำนวนครั้งที่เข้าเล่น</span>' +
          '<strong class="admin-kpi-value">' + m.totalSessions + ' ครั้ง</strong>' +
          '<small class="admin-kpi-sub">วันนี้ ' + m.visitsToday + ' ครั้ง</small>' +
        '</div>' +
        '<div class="admin-kpi-card">' +
          '<span class="admin-kpi-label">เล่นจบด่านสะสม</span>' +
          '<strong class="admin-kpi-value">' + m.totalStagePlays + ' รอบ</strong>' +
          '<small class="admin-kpi-sub">อัตราผ่าน ' + m.overallPassRate + '% • แม่นยำเฉลี่ย ' + m.avgAccuracy + '%</small>' +
        '</div>' +
        '<div class="admin-kpi-card">' +
          '<span class="admin-kpi-label">XP รวมทุกผู้ใช้</span>' +
          '<strong class="admin-kpi-value">' + m.totalXpAll.toLocaleString("th-TH") + ' XP</strong>' +
          '<small class="admin-kpi-sub">ด่านที่มีผู้เล่นแล้ว ' + m.stages.length + ' ด่าน</small>' +
        '</div>';
    }

    // Stage breakdown
    var stageListEl = document.getElementById("adminStageList");
    if (stageListEl) {
      var filteredStages = m.stages.filter(function (s) {
        return activeStageFilter === "all" || s.type === activeStageFilter;
      });
      if (filteredStages.length === 0) {
        stageListEl.innerHTML = '<p class="muted">ยังไม่มีประวัติการเล่นในหมวดนี้</p>';
      } else {
        var maxAttempts = filteredStages[0].attempts || 1;
        stageListEl.innerHTML = filteredStages.slice(0, 25).map(function (s) {
          var pct = Math.max(6, Math.round((s.attempts / maxAttempts) * 100));
          return (
            '<div class="admin-stage-row">' +
              '<div class="admin-stage-head">' +
                '<div class="admin-stage-title">' +
                  '<span class="admin-type-badge type-' + escapeHtml(s.type) + '">' + typeLabel(s.type) + '</span>' +
                  '<strong>' + escapeHtml(s.title) + '</strong>' +
                '</div>' +
                '<span class="admin-stage-meta">' + s.uniqueUsers + ' คน • เล่น ' + s.attempts + ' รอบ • ผ่าน ' + s.passRate + '%</span>' +
              '</div>' +
              '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
            '</div>'
          );
        }).join("");
      }
    }

    // Users table
    var userTableBody = document.getElementById("adminUserTableBody");
    if (userTableBody) {
      var q = userSearchQuery.trim().toLowerCase();
      var filteredUsers = m.users.filter(function (u) {
        if (!q) return true;
        return (
          (u.displayName || "").toLowerCase().indexOf(q) !== -1 ||
          (u.email || "").toLowerCase().indexOf(q) !== -1 ||
          (u.guestId || "").toLowerCase().indexOf(q) !== -1
        );
      });
      if (filteredUsers.length === 0) {
        userTableBody.innerHTML = '<tr><td colspan="6" class="muted" style="text-align:center;">ไม่พบผู้ใช้ที่ค้นหา</td></tr>';
      } else {
        userTableBody.innerHTML = filteredUsers.map(function (u) {
          var stageCount = Object.keys(u.completedStages || {}).length;
          var isSelected = selectedUserId === u.guestId;
          var providerBadge = u.authProvider === "google"
            ? '<span class="admin-google-badge">Google</span> '
            : "";
          var subId = u.email ? u.email : u.guestId;
          return (
            '<tr class="admin-user-row' + (isSelected ? " is-selected" : "") + '" data-uid="' + escapeHtml(u.guestId) + '">' +
              '<td>' + providerBadge + '<strong>' + escapeHtml(u.displayName) + '</strong><br><small class="muted">' + escapeHtml(subId) + '</small></td>' +
              '<td>' + escapeHtml(u.deviceType || "-") + '</td>' +
              '<td>' + (u.sessionsCount || 0) + ' ครั้ง</td>' +
              '<td>' + stageCount + ' ด่าน</td>' +
              '<td>' + (u.totalXp || 0) + ' XP</td>' +
              '<td>' + formatDateTime(u.lastSeen) + '</td>' +
            '</tr>'
          );
        }).join("");

        userTableBody.querySelectorAll(".admin-user-row").forEach(function (row) {
          row.addEventListener("click", function () {
            var uid = row.getAttribute("data-uid");
            selectedUserId = selectedUserId === uid ? "" : uid;
            renderAdminDashboard();
          });
        });
      }
    }

    // Selected user detail
    var userDetailEl = document.getElementById("adminUserDetail");
    if (userDetailEl) {
      var selUser = selectedUserId ? tel.users[selectedUserId] : (m.users[0] || null);
      if (!selUser) {
        userDetailEl.hidden = true;
      } else {
        userDetailEl.hidden = false;
        var stKeys = Object.keys(selUser.completedStages || {});
        var stHtml = stKeys.length === 0
          ? '<p class="muted">ผู้ใช้นี้ยังไม่ได้เล่นจบด่านใดๆ</p>'
          : '<div class="admin-user-stages-grid">' + stKeys.map(function (k) {
              var st = selUser.completedStages[k];
              return (
                '<div class="admin-user-stage-chip">' +
                  '<span class="admin-type-badge type-' + escapeHtml(st.type) + '">' + typeLabel(st.type) + '</span>' +
                  '<strong>' + escapeHtml(st.title) + '</strong>' +
                  '<small>เล่น ' + st.attempts + ' รอบ • สูงสุด ' + st.bestAccuracy + '% • ' + formatDateTime(st.lastPlayedAt) + '</small>' +
                '</div>'
              );
            }).join("") + '</div>';

        userDetailEl.innerHTML =
          '<div class="admin-user-detail-head">' +
            '<div>' +
              '<h3>รายละเอียดผู้ใช้: ' + escapeHtml(selUser.displayName) + ' <span class="muted">(' + escapeHtml(selUser.guestId) + ')</span></h3>' +
              '<p class="muted">เข้าเล่นครั้งแรก: ' + formatDateTime(selUser.firstSeen) + ' • ล่าสุด: ' + formatDateTime(selUser.lastSeen) + ' • Streak ' + (selUser.streak || 1) + ' วัน</p>' +
            '</div>' +
          '</div>' +
          stHtml;
      }
    }

    // Recent events log
    var eventsEl = document.getElementById("adminEventsList");
    if (eventsEl) {
      if (m.events.length === 0) {
        eventsEl.innerHTML = '<p class="muted">ยังไม่มีบันทึกกิจกรรม</p>';
      } else {
        eventsEl.innerHTML = m.events.slice(0, 30).map(function (ev) {
          var accText = typeof ev.accuracy === "number" ? " (" + ev.accuracy + "%)" : "";
          var xpText = ev.xp > 0 ? " +" + ev.xp + " XP" : "";
          return (
            '<div class="admin-event-item">' +
              '<span class="admin-type-badge type-' + escapeHtml(ev.eventType) + '">' + typeLabel(ev.eventType) + '</span>' +
              '<div class="admin-event-copy">' +
                '<strong>' + escapeHtml(ev.displayName) + '</strong> ' +
                '<span>' + escapeHtml(ev.stageTitle) + accText + xpText + '</span>' +
              '</div>' +
              '<small class="muted">' + formatDateTime(ev.timestamp) + '</small>' +
            '</div>'
          );
        }).join("");
      }
    }

    var syncInput = document.getElementById("adminSyncUrlInput");
    if (syncInput && !syncInput.value && m.syncUrl) {
      syncInput.value = m.syncUrl;
    }
  }

  function bindAdminEvents() {
    renderGuestBadge();

    var btnOpenAdmin = document.getElementById("btnOpenAdmin");
    if (btnOpenAdmin) {
      btnOpenAdmin.addEventListener("click", openAdminModal);
    }

    var btnCloseAdminModal = document.getElementById("btnCloseAdminModal");
    if (btnCloseAdminModal) {
      btnCloseAdminModal.addEventListener("click", closeAdminModal);
    }

    var adminLoginModal = document.getElementById("adminLoginModal");
    if (adminLoginModal) {
      adminLoginModal.addEventListener("click", function (e) {
        if (e.target === adminLoginModal) closeAdminModal();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (adminLoginModal && !adminLoginModal.hidden) closeAdminModal();
        if (authModal && !authModal.hidden) authModal.hidden = true;
      }
    });

    var adminLoginForm = document.getElementById("adminLoginForm");
    if (adminLoginForm) {
      adminLoginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = document.getElementById("adminPinInput");
        var err = document.getElementById("adminPinError");
        var pin = input ? input.value.trim() : "";
        verifyAdminPin(pin).then(function (ok) {
          if (ok) {
            pinFailCount = 0;
            pinLockedUntil = 0;
            setAdminAuthed(true);
            closeAdminModal();
            if (typeof window.__baklaeSwitchView === "function") {
              window.__baklaeSwitchView("admin");
            }
            renderAdminDashboard();
          } else {
            pinFailCount += 1;
            if (pinFailCount >= 5) {
              pinLockedUntil = Date.now() + 60000;
              pinFailCount = 0;
            }
            if (err) {
              err.textContent = Date.now() < pinLockedUntil
                ? "ใส่รหัสผิดเกิน 5 ครั้ง กรุณารอ 1 นาทีก่อนลองใหม่"
                : "รหัสผ่านไม่ถูกต้อง";
              err.hidden = false;
            }
            if (input) {
              input.value = "";
              input.focus();
            }
          }
        });
      });
    }

    var btnAdminLogout = document.getElementById("btnAdminLogout");
    if (btnAdminLogout) {
      btnAdminLogout.addEventListener("click", function () {
        setAdminAuthed(false);
        if (window.location.hash === "#admin") {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        if (typeof window.__baklaeSwitchView === "function") {
          window.__baklaeSwitchView("learn");
        }
      });
    }

    var btnAdminRefresh = document.getElementById("btnAdminRefresh");
    if (btnAdminRefresh) {
      btnAdminRefresh.addEventListener("click", renderAdminDashboard);
    }

    document.querySelectorAll("[data-admin-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeStageFilter = btn.getAttribute("data-admin-filter") || "all";
        document.querySelectorAll("[data-admin-filter]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderAdminDashboard();
      });
    });

    var userSearchInput = document.getElementById("adminUserSearch");
    if (userSearchInput) {
      userSearchInput.addEventListener("input", function () {
        userSearchQuery = userSearchInput.value || "";
        renderAdminDashboard();
      });
    }

    var btnExportJson = document.getElementById("btnAdminExport");
    if (btnExportJson) {
      btnExportJson.addEventListener("click", function () {
        var tel = loadTelemetry();
        var blob = new Blob([JSON.stringify(tel, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "baklae-kpi-" + todayKey() + ".json";
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    var importInput = document.getElementById("adminImportFile");
    if (importInput) {
      importInput.addEventListener("change", function () {
        var file = importInput.files && importInput.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var incoming = JSON.parse(String(reader.result || "{}"));
            var current = loadTelemetry();
            if (incoming.users && typeof incoming.users === "object") {
              Object.keys(incoming.users).forEach(function (uid) {
                current.users[uid] = incoming.users[uid];
              });
            }
            if (Array.isArray(incoming.events)) {
              current.events = incoming.events.concat(current.events).slice(0, 500);
            }
            saveTelemetry(current);
            renderAdminDashboard();
            alert("นำเข้าข้อมูล KPI สำเร็จแล้ว!");
          } catch (err) {
            alert("ไฟล์ JSON ไม่ถูกต้อง");
          }
        };
        reader.readAsText(file);
        importInput.value = "";
      });
    }

    var btnSaveSync = document.getElementById("btnAdminSaveSync");
    if (btnSaveSync) {
      btnSaveSync.addEventListener("click", function () {
        var syncInput = document.getElementById("adminSyncUrlInput");
        var tel = loadTelemetry();
        tel.syncUrl = syncInput ? syncInput.value.trim() : "";
        saveTelemetry(tel);
        alert(tel.syncUrl ? "บันทึก Cloud Sync URL เรียบร้อย!" : "ล้าง Cloud Sync URL แล้ว (ใช้งานแบบ Local)");
      });
    }

    var btnPullSync = document.getElementById("btnAdminPullSync");
    if (btnPullSync) {
      btnPullSync.addEventListener("click", function () {
        var tel = loadTelemetry();
        if (!tel.syncUrl) {
          alert("กรุณาใส่ Cloud Sync URL (เช่น Firebase Realtime DB .json) ก่อนดึงข้อมูล");
          return;
        }
        var url = tel.syncUrl.trim();
        if (!url.endsWith(".json")) url = url.replace(/\/+$/, "") + ".json";
        fetch(url)
          .then(function (r) { return r.json(); })
          .then(function (remote) {
            if (remote && remote.users) {
              Object.keys(remote.users).forEach(function (uid) {
                tel.users[uid] = remote.users[uid];
              });
            }
            if (remote && remote.events) {
              var remoteEvents = Array.isArray(remote.events)
                ? remote.events
                : Object.keys(remote.events).map(function (k) { return remote.events[k]; });
              remoteEvents.sort(function (a, b) {
                return (b.timestamp || "").localeCompare(a.timestamp || "");
              });
              tel.events = remoteEvents.slice(0, 500);
            }
            saveTelemetry(tel);
            renderAdminDashboard();
            alert("ซิงค์ข้อมูลจาก Cloud สำเร็จ!");
          })
          .catch(function () {
            alert("ไม่สามารถเชื่อมต่อ Cloud Sync URL ได้");
          });
      });
    }

    var btnClearTel = document.getElementById("btnAdminClearData");
    if (btnClearTel) {
      btnClearTel.addEventListener("click", function () {
        if (!confirm("ต้องการล้างข้อมูลสถิติ KPI ทั้งหมดในเครื่องนี้ใช่หรือไม่?")) return;
        localStorage.removeItem(TELEMETRY_KEY);
        sessionRecorded = false;
        selectedUserId = "";
        recordVisit();
        renderAdminDashboard();
      });
    }

    // Account / Google Sign-In modal
    var authModal = document.getElementById("authModal");
    var btnGuestRename = document.getElementById("btnGuestRename");
    if (btnGuestRename) {
      btnGuestRename.addEventListener("click", function () {
        if (authModal) {
          renderAuthModalState();
          authModal.hidden = false;
        }
      });
    }
    var btnCloseAuthModal = document.getElementById("btnCloseAuthModal");
    if (btnCloseAuthModal && authModal) {
      btnCloseAuthModal.addEventListener("click", function () {
        authModal.hidden = true;
      });
    }
    if (authModal) {
      authModal.addEventListener("click", function (e) {
        if (e.target === authModal) authModal.hidden = true;
      });
    }
    var nickForm = document.getElementById("guestNicknameForm");
    if (nickForm) {
      nickForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var nickInput = document.getElementById("guestNickInput");
        if (nickInput && nickInput.value.trim()) {
          setGuestName(nickInput.value);
          if (authModal) authModal.hidden = true;
        }
      });
    }
    var btnGoogleSignOut = document.getElementById("btnGoogleSignOut");
    if (btnGoogleSignOut) {
      btnGoogleSignOut.addEventListener("click", function () {
        googleUser = null;
        saveGoogleUser(null);
        if (window.LINGO_CLOUD && typeof window.LINGO_CLOUD.signOut === "function") {
          window.LINGO_CLOUD.signOut().catch(function () {});
        }
        if (window.google && window.google.accounts && window.google.accounts.id) {
          try { window.google.accounts.id.disableAutoSelect(); } catch (e) {}
        }
        renderGuestBadge();
        renderAuthModalState();
        dispatchAuthChanged();
      });
    }

    var btnSyncNow = document.getElementById("btnSyncNow");
    if (btnSyncNow) {
      btnSyncNow.addEventListener("click", function () {
        try {
          window.dispatchEvent(new CustomEvent("baklae:sync-now"));
        } catch (e) {}
      });
    }

    if (window.LINGO_CLOUD && typeof window.LINGO_CLOUD.onAuthChange === "function") {
      window.LINGO_CLOUD.onAuthChange(function (fbUser) {
        if (fbUser && fbUser.uid) {
          applySignedInGoogleUser({
            sub: fbUser.uid,
            name: fbUser.name,
            email: fbUser.email,
            picture: fbUser.picture
          });
        }
      });
    }

    // Support direct #admin URL hash
    if (window.location.hash === "#admin") {
      setTimeout(openAdminModal, 120);
    }
    window.addEventListener("hashchange", function () {
      if (window.location.hash === "#admin") {
        openAdminModal();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAdminEvents);
  } else {
    bindAdminEvents();
  }

  window.BAKLAE_ADMIN = {
    getGuestProfile: function () { return guestProfile; },
    getGoogleUser: function () { return googleUser; },
    setGuestName: setGuestName,
    recordVisit: recordVisit,
    recordStagePlay: recordStagePlay,
    renderDashboard: renderAdminDashboard,
    openAdmin: openAdminModal
  };
})();
