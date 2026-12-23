(function () {
  "use strict";

  var GUEST_KEY = "baklae_guest_profile_v1";
  var GOOGLE_USER_KEY = "baklae_google_user_v1";

  function nowIso() {
    return new Date().toISOString();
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
      displayName: "ผู้เรียนทั่วไป",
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

  var guestProfile = loadGuestProfile();
  var googleUser = loadGoogleUser();

  function getActiveDisplayName() {
    return googleUser && googleUser.name ? googleUser.name : guestProfile.displayName;
  }

  function setGuestName(newName) {
    var trimmed = (newName || "").trim().slice(0, 24);
    if (!trimmed) return guestProfile;
    guestProfile.displayName = trimmed;
    saveGuestProfile(guestProfile);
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
    } else if (hint) {
      hint.hidden = false;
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

  function applySignedInGoogleUser(userObj) {
    if (!userObj || !userObj.sub) return;
    googleUser = {
      sub: userObj.sub,
      name: userObj.name || userObj.email || "Google User",
      email: userObj.email || "",
      picture: userObj.picture || "",
      signedInAt: userObj.signedInAt || nowIso()
    };
    saveGoogleUser(googleUser);
    renderGuestBadge();
    renderAuthModalState();
    var modal = document.getElementById("authModal");
    if (modal) modal.hidden = true;
    dispatchAuthChanged();
  }

  function bindAccountEvents() {
    renderGuestBadge();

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
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && authModal && !authModal.hidden) {
        authModal.hidden = true;
      }
    });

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
        renderGuestBadge();
        renderAuthModalState();
        dispatchAuthChanged();
      });
    }

    var btnDeleteCloudAccount = document.getElementById("btnDeleteCloudAccount");
    if (btnDeleteCloudAccount) {
      btnDeleteCloudAccount.addEventListener("click", function () {
        if (!window.LINGO_CLOUD || typeof window.LINGO_CLOUD.deleteAccountData !== "function") return;
        var doDelete = function () {
          btnDeleteCloudAccount.disabled = true;
          btnDeleteCloudAccount.textContent = "กำลังลบข้อมูล...";
          window.LINGO_CLOUD.deleteAccountData().then(function (ok) {
            btnDeleteCloudAccount.disabled = false;
            btnDeleteCloudAccount.textContent = "ลบข้อมูลคลาวด์ทั้งหมด";
            if (ok) {
              googleUser = null;
              saveGoogleUser(null);
              renderGuestBadge();
              renderAuthModalState();
              dispatchAuthChanged();
              if (typeof window.showToast === "function") {
                window.showToast("ลบข้อมูลคลาวด์เรียบร้อย", "ข้อมูลความคืบหน้าและโทเค็นแจ้งเตือนถูกลบออกจากระบบแล้วครับ", "info");
              } else if (typeof window.alert === "function") {
                window.alert("ลบข้อมูลคลาวด์เรียบร้อยแล้วครับ");
              }
            }
          });
        };
        if (typeof window.__baklaeConfirm === "function") {
          window.__baklaeConfirm(
            "ยืนยันลบข้อมูลคลาวด์?",
            "ความคืบหน้า XP ประวัติแชท อันดับสัปดาห์นี้ และการแจ้งเตือนบนคลาวด์จะถูกลบถาวร (ไม่สามารถกู้คืนได้)",
            doDelete
          );
        } else if (window.confirm("ต้องการลบข้อมูลคลาวด์ทั้งหมดถาวรใช่ไหมครับ?")) {
          doDelete();
        }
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
        } else if (
          googleUser &&
          typeof navigator !== "undefined" &&
          navigator.onLine !== false &&
          window.LINGO_CLOUD.isReady &&
          window.LINGO_CLOUD.isReady() &&
          window.LINGO_CLOUD.isAuthResolved &&
          window.LINGO_CLOUD.isAuthResolved()
        ) {
          // Firebase confirmed there is no active session while online (e.g. signed out in another tab or revoked)
          googleUser = null;
          saveGoogleUser(null);
          renderGuestBadge();
          renderAuthModalState();
          dispatchAuthChanged();
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAccountEvents);
  } else {
    bindAccountEvents();
  }

  window.BAKLAE_ACCOUNT = {
    getGuestProfile: function () { return guestProfile; },
    getGoogleUser: function () { return googleUser; },
    isSignedIn: function () {
      if (googleUser && googleUser.sub) return true;
      return Boolean(window.LINGO_CLOUD && typeof window.LINGO_CLOUD.getCurrentUser === "function" && window.LINGO_CLOUD.getCurrentUser());
    },
    setGuestName: setGuestName
  };
})();
