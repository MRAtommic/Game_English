(function () {
  "use strict";

  var PREFS_KEY = "baklae_reminder_prefs_v1";
  var modalEl = null;

  function loadPrefs() {
    try {
      var p = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}") || {};
      return {
        time: p.time || "20:00",
        webNotify: Boolean(p.webNotify),
        lastNotifiedDate: p.lastNotifiedDate || ""
      };
    } catch (e) {
      return { time: "20:00", webNotify: false, lastNotifiedDate: "" };
    }
  }

  function savePrefs(p) {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(p)); } catch (e) {}
  }

  function buildIcsContent(timeStr) {
    var parts = String(timeStr || "20:00").split(":");
    var ph = parseInt(parts[0], 10);
    var pm = parseInt(parts[1], 10);
    var hNum = isNaN(ph) ? 20 : Math.max(0, Math.min(23, ph));
    var mNum = isNaN(pm) ? 0 : Math.max(0, Math.min(59, pm));

    var now = new Date();
    var startDt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hNum, mNum, 0);
    var endDt = new Date(startDt.getTime() + 10 * 60000);
    function fmt(dt) {
      return dt.getFullYear() +
        String(dt.getMonth() + 1).padStart(2, "0") +
        String(dt.getDate()).padStart(2, "0") + "T" +
        String(dt.getHours()).padStart(2, "0") +
        String(dt.getMinutes()).padStart(2, "0") + "00";
    }
    var hh = String(hNum).padStart(2, "0");
    var mm = String(mNum).padStart(2, "0");
    var stamp = fmt(startDt);
    var endStamp = fmt(endDt);

    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Baklae English//Daily Study Reminder//TH",
      "BEGIN:VEVENT",
      "UID:baklae-daily-study-" + hh + mm + "@mratommic.github.io",
      "DTSTAMP:" + stamp,
      "DTSTART:" + stamp,
      "DTEND:" + endStamp,
      "RRULE:FREQ=DAILY",
      "SUMMARY:ฝึกภาษาอังกฤษ 10 นาทีกับบักแหล่",
      "DESCRIPTION:เปิดแอปบักแหล่เพื่อเก็บแผนเรียนวันนี้ 10 นาทีและรักษาไฟต่อเนื่อง: https://mratommic.github.io/Game_English/",
      "URL:https://mratommic.github.io/Game_English/",
      "BEGIN:VALARM",
      "TRIGGER:-PT0M",
      "ACTION:DISPLAY",
      "DESCRIPTION:ได้เวลาฝึกภาษาอังกฤษ 10 นาทีกับบักแหล่แล้ว!",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
  }

  function downloadIcs(timeStr) {
    var ics = buildIcsContent(timeStr);
    var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "baklae-daily-study.ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      try { document.body.removeChild(a); } catch (e) {}
      try { URL.revokeObjectURL(url); } catch (e) {}
    }, 300);
  }

  function checkAndFireWebNotification() {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    var p = loadPrefs();
    if (!p.webNotify) return;
    var now = new Date();
    var today = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    if (p.lastNotifiedDate === today) return;
    var parts = String(p.time || "20:00").split(":");
    var th = parseInt(parts[0], 10) || 20;
    var tm = parseInt(parts[1], 10) || 0;
    if (now.getHours() > th || (now.getHours() === th && now.getMinutes() >= tm)) {
      p.lastNotifiedDate = today;
      savePrefs(p);
      try {
        new Notification("ได้เวลาฝึกอังกฤษ 10 นาทีกับบักแหล่แล้ว!", {
          body: "เข้ามาเก็บแผนเรียนวันนี้และรักษาไฟต่อเนื่องกันครับ",
          icon: "./assets/icons/icon-192.png"
        });
      } catch (e) {}
    }
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.className = "modal-backdrop";
    modalEl.id = "studyReminderModal";
    modalEl.hidden = true;
    modalEl.innerHTML =
      '<div class="modal-card sr-modal-card" role="dialog" aria-modal="true" aria-labelledby="srModalTitle">' +
        '<div class="sr-modal-head">' +
          '<h3 id="srModalTitle">ตั้งเตือนเวลาเรียนประจำวัน</h3>' +
          '<button type="button" class="icon-btn" id="btnCloseSrModal" aria-label="ปิด">&times;</button>' +
        '</div>' +
        '<p class="muted sr-modal-sub">เลือกเวลาที่สะดวกวันละ 10 นาที เพื่อไม่ให้ไฟต่อเนื่องดับ</p>' +
        '<div class="sr-preset-row">' +
          '<button type="button" class="sr-preset-btn" data-sr-time="08:00">08:00 เช้า</button>' +
          '<button type="button" class="sr-preset-btn" data-sr-time="12:30">12:30 พักเที่ยง</button>' +
          '<button type="button" class="sr-preset-btn" data-sr-time="20:00">20:00 ก่อนนอน</button>' +
        '</div>' +
        '<label class="sr-time-label">เวลาที่ต้องการ: <input type="time" id="srTimeInput" value="20:00" /></label>' +
        '<label class="sr-notify-toggle"><input type="checkbox" id="srWebNotifyChk" /> <span>แจ้งเตือนผ่านเบราว์เซอร์เมื่อถึงเวลา</span></label>' +
        '<div class="sr-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" id="btnSrDownloadIcs">เพิ่มลงปฏิทินมือถือ (.ics)</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btnSrSaveOnly">บันทึกเวลา</button>' +
        '</div>' +
        '<p class="sr-status-note muted" id="srStatusNote"></p>' +
      '</div>';
    document.body.appendChild(modalEl);

    modalEl.addEventListener("click", function (ev) {
      if (ev.target === modalEl) close();
    });
    modalEl.querySelector("#btnCloseSrModal").addEventListener("click", close);

    modalEl.querySelectorAll("[data-sr-time]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var t = btn.getAttribute("data-sr-time");
        var inp = modalEl.querySelector("#srTimeInput");
        if (inp) inp.value = t;
        syncPresetActive(t);
      });
    });

    modalEl.querySelector("#srTimeInput").addEventListener("input", function (ev) {
      syncPresetActive(ev.target.value);
    });

    modalEl.querySelector("#btnSrDownloadIcs").addEventListener("click", function () {
      var t = modalEl.querySelector("#srTimeInput").value || "20:00";
      var p = loadPrefs();
      p.time = t;
      savePrefs(p);
      downloadIcs(t);
      var note = modalEl.querySelector("#srStatusNote");
      if (note) note.textContent = "ดาวน์โหลดไฟล์ปฏิทินเวลา " + t + " น. แล้ว แตะเปิดไฟล์เพื่อเพิ่มลงปฏิทินได้เลย";
    });

    modalEl.querySelector("#btnSrSaveOnly").addEventListener("click", function () {
      var t = modalEl.querySelector("#srTimeInput").value || "20:00";
      var wantNotify = Boolean(modalEl.querySelector("#srWebNotifyChk").checked);
      var p = loadPrefs();
      p.time = t;
      p.webNotify = wantNotify;
      var note = modalEl.querySelector("#srStatusNote");
      function syncRemotePush(isEnabled) {
        if (window.LINGO_CLOUD && typeof window.LINGO_CLOUD.registerPushReminder === "function") {
          return window.LINGO_CLOUD.registerPushReminder(t, isEnabled).then(function (res) {
            if (res && res.pushActive && note) {
              note.textContent = "เปิดแจ้งเตือน Push เวลา " + t + " น. แล้ว (เด้งเตือนได้แม้ปิดเว็บ)";
            }
          });
        }
        return Promise.resolve();
      }
      if (wantNotify) {
        if (!("Notification" in window)) {
          p.webNotify = false;
          savePrefs(p);
          if (note) note.textContent = "อุปกรณ์นี้ไม่รองรับการแจ้งเตือนผ่านเว็บ แนะนำกดปุ่มเพิ่มลงปฏิทิน (.ics) แทนครับ";
        } else if (Notification.permission === "denied") {
          p.webNotify = false;
          savePrefs(p);
          if (note) note.textContent = "เบราว์เซอร์ปิดกั้นการแจ้งเตือนอยู่ แนะนำกดปุ่มเพิ่มลงปฏิทิน (.ics) แทนครับ";
        } else if (Notification.permission === "default") {
          Notification.requestPermission().then(function (perm) {
            p.webNotify = perm === "granted";
            savePrefs(p);
            if (note) note.textContent = perm === "granted" ? ("บันทึกแจ้งเตือนเวลา " + t + " น. แล้ว") : "เบราว์เซอร์ไม่ได้อนุญาตแจ้งเตือน แนะนำใช้ปุ่มเพิ่มลงปฏิทิน (.ics) แทนครับ";
            if (perm === "granted") syncRemotePush(true);
          });
        } else {
          savePrefs(p);
          if (note) note.textContent = "บันทึกแจ้งเตือนเวลา " + t + " น. เรียบร้อยแล้ว";
          syncRemotePush(true);
        }
      } else {
        savePrefs(p);
        syncRemotePush(false);
        if (note) note.textContent = "บันทึกเวลาเรียน " + t + " น. เรียบร้อยแล้ว";
      }
    });

    return modalEl;
  }

  function syncPresetActive(timeStr) {
    if (!modalEl) return;
    modalEl.querySelectorAll("[data-sr-time]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-sr-time") === timeStr);
    });
  }

  function open() {
    var m = ensureModal();
    var p = loadPrefs();
    m.querySelector("#srTimeInput").value = p.time;
    m.querySelector("#srWebNotifyChk").checked = p.webNotify;
    m.querySelector("#srStatusNote").textContent = "";
    syncPresetActive(p.time);
    m.hidden = false;
  }

  function close() {
    if (modalEl) modalEl.hidden = true;
  }

  setTimeout(checkAndFireWebNotification, 4000);

  window.BAKLAE_REMINDER = {
    open: open,
    close: close,
    buildIcsContent: buildIcsContent
  };
})();
