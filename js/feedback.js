(function () {
  "use strict";

  var COOLDOWN_KEY = "baklae_feedback_last_ts_v1";
  var COOLDOWN_MS = 60000;
  var APP_VERSION = "v215";
  var modalEl = null;
  var selectedCategory = "content";

  function getActiveView() {
    var v = document.querySelector(".view.is-active");
    return v && v.id ? v.id : "unknown";
  }

  function getTargetLang() {
    var zhBtn = document.querySelector('[data-target-lang="zh"]');
    return zhBtn && zhBtn.classList.contains("is-active") ? "zh" : "en";
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.className = "modal-backdrop";
    modalEl.id = "feedbackModal";
    modalEl.hidden = true;
    modalEl.innerHTML =
      '<div class="modal-card fb-modal-card" role="dialog" aria-modal="true" aria-labelledby="fbModalTitle">' +
        '<div class="sr-modal-head">' +
          '<h3 id="fbModalTitle">แจ้งปัญหา / เสนอแนะ</h3>' +
          '<button type="button" class="icon-btn" id="btnCloseFbModal" aria-label="ปิด">&times;</button>' +
        '</div>' +
        '<p class="muted sr-modal-sub">ช่วยแจ้งคำตอบผิด จุดที่งง หรือข้อเสนอแนะ ระบบจะแนบชื่อหน้าปัจจุบันให้อัตโนมัติครับ</p>' +
        '<div class="fb-cat-row" role="group" aria-label="ประเภทข้อความ">' +
          '<button type="button" class="sr-preset-btn is-active" data-fb-cat="content">คำตอบ/เนื้อหาผิด</button>' +
          '<button type="button" class="sr-preset-btn" data-fb-cat="bug">บัค/ใช้งานไม่ได้</button>' +
          '<button type="button" class="sr-preset-btn" data-fb-cat="idea">เสนอฟีเจอร์</button>' +
        '</div>' +
        '<textarea id="fbMessageInput" class="fb-textarea" rows="4" maxlength="600" placeholder="อธิบายสั้นๆ เช่น คำถามข้อไหนหรือหน้าไหนมีปัญหา..."></textarea>' +
        '<div class="fb-foot-meta"><span id="fbCharCount" class="muted">0 / 600</span><span id="fbContextBadge" class="muted"></span></div>' +
        '<div class="sr-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" id="btnFbSubmit">ส่งข้อความ</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btnFbCancel">ยกเลิก</button>' +
        '</div>' +
        '<p class="sr-status-note muted" id="fbStatusNote"></p>' +
      '</div>';
    document.body.appendChild(modalEl);

    modalEl.addEventListener("click", function (ev) {
      if (ev.target === modalEl) close();
    });
    modalEl.querySelector("#btnCloseFbModal").addEventListener("click", close);
    modalEl.querySelector("#btnFbCancel").addEventListener("click", close);

    modalEl.querySelectorAll("[data-fb-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedCategory = btn.getAttribute("data-fb-cat") || "content";
        modalEl.querySelectorAll("[data-fb-cat]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });

    var ta = modalEl.querySelector("#fbMessageInput");
    var cc = modalEl.querySelector("#fbCharCount");
    ta.addEventListener("input", function () {
      cc.textContent = ta.value.length + " / 600";
    });

    modalEl.querySelector("#btnFbSubmit").addEventListener("click", function () {
      var msg = (ta.value || "").trim();
      var note = modalEl.querySelector("#fbStatusNote");
      var submitBtn = modalEl.querySelector("#btnFbSubmit");
      if (msg.length < 6) {
        if (note) note.textContent = "กรุณาพิมพ์รายละเอียดอย่างน้อย 6 ตัวอักษรครับ";
        return;
      }
      var lastTs = 0;
      try { lastTs = Number(localStorage.getItem(COOLDOWN_KEY) || 0); } catch (e) {}
      if (Date.now() - lastTs < COOLDOWN_MS) {
        var waitSec = Math.ceil((COOLDOWN_MS - (Date.now() - lastTs)) / 1000);
        if (note) note.textContent = "ส่งข้อความถี่เกินไป กรุณารออีก " + waitSec + " วินาทีครับ";
        return;
      }

      var payload = {
        category: selectedCategory,
        message: msg.slice(0, 600),
        view: getActiveView().slice(0, 40),
        targetLang: getTargetLang(),
        appVersion: APP_VERSION,
        screen: String(window.innerWidth) + "x" + String(window.innerHeight),
        createdAt: Date.now()
      };

      submitBtn.disabled = true;
      submitBtn.textContent = "กำลังส่ง...";
      if (note) note.textContent = "";

      var sendPromise = (window.LINGO_CLOUD && typeof window.LINGO_CLOUD.submitFeedback === "function")
        ? window.LINGO_CLOUD.submitFeedback(payload)
        : Promise.resolve({ ok: false, reason: "offline" });

      sendPromise.then(function (res) {
        submitBtn.disabled = false;
        submitBtn.textContent = "ส่งข้อความ";
        if (res && res.ok) {
          try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch (e) {}
          ta.value = "";
          cc.textContent = "0 / 600";
          if (note) note.textContent = "ขอบคุณครับ! ได้รับข้อความของคุณเรียบร้อยแล้ว";
          setTimeout(close, 1200);
        } else {
          if (note) note.textContent = (res && res.reason === "permission-denied")
            ? "ยังไม่สามารถส่งได้ (กรุณาตรวจสอบการ Deploy กฎ Firestore ล่าสุด)"
            : "ส่งไม่สำเร็จชั่วคราว กรุณาลองใหม่เมื่อต่ออินเทอร์เน็ตครับ";
        }
      });
    });

    return modalEl;
  }

  function open() {
    var m = ensureModal();
    var badge = m.querySelector("#fbContextBadge");
    if (badge) badge.textContent = "หน้า: " + getActiveView() + " (" + getTargetLang().toUpperCase() + ")";
    m.querySelector("#fbStatusNote").textContent = "";
    m.hidden = false;
    setTimeout(function () {
      var ta = m.querySelector("#fbMessageInput");
      if (ta) ta.focus();
    }, 60);
  }

  function close() {
    if (modalEl) modalEl.hidden = true;
  }

  window.BAKLAE_FEEDBACK = {
    open: open,
    close: close
  };
})();
