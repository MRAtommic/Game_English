(function () {
  "use strict";

  // v144 Phase 5: Beginner 4-Step Guided Roadmap (0 -> Everyday English A2/B1)
  var STEPS = [
    {
      badge: "สัปดาห์ที่ 1",
      title: "ขั้นที่ 1: อ่านออก & พูดคำพื้นฐาน",
      tasks: [
        { id: "rm-phonics", label: "ปูพื้นอ่านออก A–Z & ผสมคำ 3 ตัว (Phonics)", action: "phonics" },
        { id: "rm-g0-5", label: "แต่งประโยคด่าน 0–5 (เสียง & S+V+O)", action: "grammar", doneCheck: "grammar-0-5" },
        { id: "rm-rp-intro", label: "ลองคุยโต้ตอบแรก: ทักทายและแนะนำตัว (A0–A1)", action: "roleplay" }
      ]
    },
    {
      badge: "สัปดาห์ที่ 2",
      title: "ขั้นที่ 2: แต่งประโยคชีวิตประจำวัน",
      tasks: [
        { id: "rm-g6-13", label: "แต่งประโยคด่าน 6–13 (ขยายคำ & ปัจจุบัน/ปฏิเสธ)", action: "grammar", doneCheck: "grammar-6-13" },
        { id: "rm-survival", label: "ท่องประโยคเอาตัวรอด & ขอให้พูดซ้ำ", action: "survival" },
        { id: "rm-clips-a1", label: "ฟังคลิปช้าๆ ระดับ A0–A1 อย่างน้อย 5 คลิป", action: "clips" }
      ]
    },
    {
      badge: "สัปดาห์ที่ 3",
      title: "ขั้นที่ 3: เล่าอดีต อนาคต & ถามตอบคล่อง",
      tasks: [
        { id: "rm-g14-25", label: "แต่งประโยคด่าน 14–25 (อดีต อนาคต ประสบการณ์ กริยาวลี)", action: "grammar", doneCheck: "grammar-14-25" },
        { id: "rm-tinglish", label: "แก้กับดักแปลไทยตรงตัว (Tinglish 4–8 ชุด)", action: "grammar", doneCheck: "tinglish-4" },
        { id: "rm-fables", label: "อ่านและฟังนิทานภาพ A1–A2 (2 เรื่อง)", action: "fables" }
      ]
    },
    {
      badge: "สัปดาห์ที่ 4",
      title: "ขั้นที่ 4: พูดโต้ตอบจริงไม่อายฝรั่ง",
      tasks: [
        { id: "rm-rp-4", label: "ฝึกคุยโต้ตอบจริง A1–A2 (คาเฟ่/ร้านสะดวกซื้อ/ถามทาง)", action: "roleplay" },
        { id: "rm-sh-4", label: "ฝึกพูดตามเจ้าของภาษา (Shadowing A1–A2)", action: "shadowing" },
        { id: "rm-myscripts", label: "อัดเสียงซ้อมแนะนำตัวใน 'บทพูดส่วนตัว'", action: "myscripts" }
      ]
    }
  ];

  function getActiveAccountKey() {
    try {
      var rawG = localStorage.getItem("baklae_google_user_v1");
      if (rawG) {
        var g = JSON.parse(rawG);
        var id = (g && (g.sub || g.email || g.id)) ? String(g.sub || g.email || g.id).trim().toLowerCase() : "";
        if (id) return "google:" + id;
      }
      var rawA = localStorage.getItem("baklae_account_v1");
      if (rawA) {
        var a = JSON.parse(rawA);
        if (a && a.id) return "local:" + String(a.id);
      }
    } catch (e) {}
    return "guest";
  }

  function getCompletedList() {
    try {
      var accKey = getActiveAccountKey();
      var candidates = ["baklae_english_v1::" + accKey, "baklae_english_v1"];
      for (var i = 0; i < candidates.length; i++) {
        var raw = localStorage.getItem(candidates[i]);
        if (raw) {
          var st = JSON.parse(raw);
          if (st && Array.isArray(st.completedLessons)) return st.completedLessons;
        }
      }
    } catch (e) {}
    return [];
  }

  function countJsonKeys(key, prefix) {
    try {
      var obj = JSON.parse(localStorage.getItem(key) || "{}") || {};
      var keys = Object.keys(obj);
      if (!prefix) return keys.length;
      return keys.filter(function (k) { return k.indexOf(prefix) === 0; }).length;
    } catch (e) {
      return 0;
    }
  }

  function getManualDoneMap() {
    try {
      return JSON.parse(localStorage.getItem("baklae_roadmap_done_v1") || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function toggleManualDone(id) {
    var m = getManualDoneMap();
    m[id] = !m[id];
    try { localStorage.setItem("baklae_roadmap_done_v1", JSON.stringify(m)); } catch (e) {}
  }

  function isTaskDone(task, completed, manual) {
    if (manual[task.id]) return true;
    var has = function (id) { return completed.indexOf(id) !== -1; };
    if (task.doneCheck === "grammar-0-5") {
      return ["grammar-S0", "grammar-WO1", "grammar-S1", "grammar-S2", "grammar-S3", "grammar-WO2"].every(has);
    }
    if (task.doneCheck === "grammar-6-13") {
      return ["grammar-S9", "grammar-WO3", "grammar-WO4", "grammar-S10", "grammar-WO5", "grammar-WO6", "grammar-WO7", "grammar-S5"].every(has);
    }
    if (task.doneCheck === "grammar-14-25") {
      return ["grammar-WO8", "grammar-S4", "grammar-S6", "grammar-S11", "grammar-WO9", "grammar-S7", "grammar-S8", "grammar-S12", "grammar-E1", "grammar-E2", "grammar-E3", "grammar-E4"].every(has);
    }
    if (task.doneCheck === "tinglish-4") {
      return ["tinglish-set-1", "tinglish-set-2", "tinglish-set-3", "tinglish-set-4"].every(has);
    }
    if (task.id === "rm-rp-intro") {
      return countJsonKeys("baklae_roleplay_done_v1", "rp-en-") >= 1;
    }
    if (task.id === "rm-rp-4") {
      return countJsonKeys("baklae_roleplay_done_v1", "rp-en-") >= 4;
    }
    if (task.id === "rm-sh-4") {
      return countJsonKeys("baklae_shadowing_done_v1", "sh-en-") >= 4;
    }
    if (task.id === "rm-fables") {
      return countJsonKeys("baklae_fables_done_v1", "fable-") >= 2;
    }
    if (task.id === "rm-clips-a1") {
      return countJsonKeys("baklae_listening_clips_v1", "clip-en-") >= 5;
    }
    return false;
  }

  function runAction(action) {
    closeModal();
    if (action === "phonics") {
      var pronTab = document.getElementById("btnHomeToPronunciation") || document.querySelector('.nav-tab[data-view="pronunciation"]');
      if (pronTab) pronTab.click();
      setTimeout(function () {
        var phBtn = document.getElementById("btnPronTabPhonics");
        if (phBtn) phBtn.click();
      }, 160);
      return;
    }
    if (action === "grammar") {
      var gTab = document.querySelector('.nav-tab[data-view="grammar"]');
      if (gTab) gTab.click();
      return;
    }
    if (action === "survival") {
      var sTab = document.querySelector('.nav-tab[data-view="survival"]');
      if (sTab) sTab.click();
      return;
    }
    if (action === "clips") {
      var cb = document.getElementById("btnOpenListeningClips");
      if (cb) cb.click();
      return;
    }
    if (action === "fables") {
      var fb = document.getElementById("btnOpenFablesHome");
      if (fb) fb.click();
      return;
    }
    if (action === "roleplay") {
      var rb = document.getElementById("btnOpenRoleplayHome");
      if (rb) rb.click();
      return;
    }
    if (action === "shadowing") {
      var sb = document.getElementById("btnOpenShadowingHome");
      if (sb) sb.click();
      return;
    }
    if (action === "myscripts") {
      var mb = document.getElementById("btnOpenMyScriptsHome");
      if (mb) mb.click();
    }
  }

  function ensureModal() {
    var m = document.getElementById("beginnerRoadmapModal");
    if (m) return m;
    m = document.createElement("div");
    m.id = "beginnerRoadmapModal";
    m.className = "modal-backdrop";
    m.hidden = true;
    m.innerHTML =
      '<div class="modal-card roadmap-modal" role="dialog" aria-modal="true" aria-labelledby="roadmapModalTitle">' +
        '<div class="roadmap-head">' +
          '<div>' +
            '<h2 id="roadmapModalTitle" style="margin:0 0 2px">แผนเรียนจาก 0 → ใช้ได้จริง (4 ขั้น)</h2>' +
            '<p class="muted" style="margin:0;font-size:0.84rem">ไล่ทำตามลำดับนี้ทีละขั้น ไม่ต้องเดาเองว่าควรเริ่มโหมดไหนก่อน</p>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-xs" id="btnCloseRoadmapModal">ปิด</button>' +
        '</div>' +
        '<div id="roadmapModalBody"></div>' +
      '</div>';
    document.body.appendChild(m);
    m.addEventListener("click", function (ev) {
      if (ev.target === m) closeModal();
    });
    m.querySelector("#btnCloseRoadmapModal").addEventListener("click", closeModal);
    return m;
  }

  function renderModal() {
    var body = document.getElementById("roadmapModalBody");
    if (!body) return;
    var completed = getCompletedList();
    var manual = getManualDoneMap();
    var total = 0;
    var done = 0;

    var html = '<div class="roadmap-steps-list">';
    STEPS.forEach(function (step) {
      html += '<div class="roadmap-step-card">' +
        '<div class="roadmap-step-title"><span class="roadmap-step-badge">' + step.badge + '</span><span>' + step.title + '</span></div>';
      step.tasks.forEach(function (tk) {
        total += 1;
        var ok = isTaskDone(tk, completed, manual);
        if (ok) done += 1;
        html += '<div class="roadmap-task-row">' +
          '<button type="button" class="roadmap-task-label" data-rm-toggle="' + tk.id + '" style="background:none;border:none;padding:0;text-align:left;cursor:pointer">' +
            '<span class="roadmap-check' + (ok ? " is-done" : "") + '">' + (ok ? "✓" : "") + '</span>' +
            '<span>' + tk.label + '</span>' +
          '</button>' +
          '<button type="button" class="btn btn-soft btn-xs" data-rm-go="' + tk.action + '">ไปเลย ›</button>' +
        '</div>';
      });
      html += '</div>';
    });
    html += '</div>';

    var pct = total ? Math.round((done / total) * 100) : 0;
    body.innerHTML =
      '<div class="roadmap-progress-wrap">' +
        '<div class="roadmap-progress-meta"><span>ความคืบหน้ารวม</span><span>สำเร็จแล้ว ' + done + ' / ' + total + ' ภารกิจ (' + pct + '%)</span></div>' +
        '<div class="lesson-progress-bar"><div class="lesson-progress-fill" style="width:' + pct + '%;height:100%;background:var(--green);border-radius:999px"></div></div>' +
      '</div>' + html;

    body.querySelectorAll("[data-rm-toggle]").forEach(function (btn) {
      btn.onclick = function () {
        toggleManualDone(btn.getAttribute("data-rm-toggle"));
        renderModal();
      };
    });
    body.querySelectorAll("[data-rm-go]").forEach(function (btn) {
      btn.onclick = function () {
        runAction(btn.getAttribute("data-rm-go"));
      };
    });
  }

  function openModal() {
    var m = ensureModal();
    renderModal();
    m.hidden = false;
  }

  function closeModal() {
    var m = document.getElementById("beginnerRoadmapModal");
    if (m) m.hidden = true;
  }

  function syncRoadmapBtnVisibility() {
    var btn = document.getElementById("btnOpenRoadmapHome");
    if (!btn) return;
    var isZh = Boolean(window.LINGO_AUDIO && typeof window.LINGO_AUDIO.getTargetLang === "function" && window.LINGO_AUDIO.getTargetLang() === "zh");
    btn.hidden = isZh;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("btnOpenRoadmapHome");
    if (btn) btn.addEventListener("click", openModal);
    syncRoadmapBtnVisibility();
    // Re-sync when user switches EN <-> ZH course pill (real selector: #targetLangControl [data-target-lang])
    document.querySelectorAll("#targetLangControl [data-target-lang], [data-target-lang]").forEach(function (el) {
      el.addEventListener("click", function () {
        setTimeout(syncRoadmapBtnVisibility, 60);
        setTimeout(syncRoadmapBtnVisibility, 240);
      });
    });
  });

  window.LINGO_ROADMAP = { open: openModal, close: closeModal, syncVisibility: syncRoadmapBtnVisibility };
})();
