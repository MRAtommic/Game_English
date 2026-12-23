(function () {
  "use strict";

  var PLACEMENT_TOTAL_STEPS = 7;

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pickAdaptiveQuestion(bank, st) {
    if (!Array.isArray(bank) || !bank.length) return null;
    var unused = bank.filter(function (q) { return st.usedIds.indexOf(q.id) === -1; });
    if (!unused.length) return null;

    var desiredTier = Math.max(1, Math.min(4, Math.round(st.currentTier)));
    var skillPriority = ["vocab", "grammar", "tinglish", "listening"].sort(function (a, b) {
      return (st.skillStats[a].tot || 0) - (st.skillStats[b].tot || 0);
    });

    for (var s = 0; s < skillPriority.length; s++) {
      var match = unused.find(function (q) { return q.tier === desiredTier && q.skill === skillPriority[s]; });
      if (match) return match;
    }
    unused.sort(function (a, b) {
      return Math.abs(a.tier - desiredTier) - Math.abs(b.tier - desiredTier);
    });
    return unused[0];
  }

  function computeTestOutIds(levelId, isZh, grammarStages, categories, getUnitLessonsMeta) {
    var ids = [];
    if (levelId === "beginner") return ids;
    var grammarMaxOrder = isZh
      ? (levelId === "advanced" ? 6 : 3)
      : (levelId === "advanced" ? 11 : 5);
    (grammarStages || []).forEach(function (st) {
      if (st.order <= grammarMaxOrder) ids.push(st.id);
    });
    var track1Ids = isZh
      ? ["zh-daily", "zh-travel", "zh-food", "zh-numbers"]
      : ["cat-daily", "cat-food", "cat-restaurant", "cat-family", "cat-shopping", "cat-travel"];
    var chaptersToSkip = levelId === "advanced" ? 2 : 1;
    (categories || []).forEach(function (cat) {
      if (track1Ids.indexOf(cat.id) === -1) return;
      getUnitLessonsMeta(cat, "beginner").forEach(function (m) {
        if (m.chapterNum <= chaptersToSkip) ids.push(m.id);
      });
    });
    return ids;
  }

  function start(opts) {
    var data = opts.getData();
    var bank = (data && data.PLACEMENT_BANK) || [];
    var audio = opts.getAudio();
    var isZh = Boolean(opts.isChinese());

    var catState = {
      step: 0,
      theta: 2.0,
      currentTier: 2,
      correctCount: 0,
      usedIds: [],
      skillStats: {
        vocab: { hit: 0, tot: 0 },
        grammar: { hit: 0, tot: 0 },
        tinglish: { hit: 0, tot: 0 },
        listening: { hit: 0, tot: 0 }
      },
      currentItem: null
    };

    function renderStep() {
      var body = $("placementBody");
      if (!body) return;

      if (catState.step >= PLACEMENT_TOTAL_STEPS) {
        var th = catState.theta;
        var levelId = th >= 2.95 ? "advanced" : th >= 1.85 ? "intermediate" : "beginner";
        var cefrLabel = isZh
          ? (th >= 3.25
              ? "HSK 3+ (สื่อสารคล่อง & ใช้ประโยคซับซ้อน)"
              : th >= 2.6
                ? "HSK 3 (สื่อสารอิสระ & แก้ไทยปนจีนได้)"
                : th >= 1.85
                  ? "HSK 2 (พอมีพื้นฐานสนทนาประจำวัน)"
                  : "HSK 1 (เริ่มต้นปูพื้นฐานจากศูนย์)")
          : (th >= 3.25
              ? "B2 (สื่อสารงานและแสดงความเห็นคล่อง)"
              : th >= 2.6
                ? "B1 (สื่อสารอิสระ & แก้กับดักได้)"
                : th >= 1.85
                  ? "A2 (พอมีพื้นฐานสื่อสารประจำวัน)"
                  : "A1 (เริ่มต้นปูพื้นฐานจากศูนย์)");
        var levelTh = levelId === "advanced" ? "ก้าวหน้า (ระดับ 3)" : levelId === "intermediate" ? "พอมีพื้นฐาน (ระดับ 2)" : "มือใหม่ (ระดับ 1)";

        var skillNames = { vocab: "คำศัพท์", grammar: "ไวยากรณ์", tinglish: isZh ? "จับผิดไทยปนจีน" : "จับผิด Tinglish", listening: "การฟังจริง" };
        var skillSummary = {};
        var skillsHtml = Object.keys(skillNames).map(function (sk) {
          var stat = catState.skillStats[sk] || { hit: 0, tot: 0 };
          var pct = stat.tot > 0 ? Math.round((stat.hit / stat.tot) * 100) : 0;
          skillSummary[sk] = pct;
          return '<div class="placement-skill-item"><strong>' + skillNames[sk] + '</strong><span>' + stat.hit + "/" + stat.tot + " (" + pct + "%)</span></div>";
        }).join("");

        var skipList = computeTestOutIds(levelId, isZh, opts.getGrammarStages(), data.categories, opts.getUnitLessonsMeta);
        var skipToggleHtml = skipList.length > 0
          ? '<label class="placement-skip-toggle">' +
              '<input type="checkbox" id="chkPlacementSkipBasic" checked />' +
              '<span><strong>ข้ามบทพื้นฐานที่ง่ายเกินไปอัตโนมัติ (' + skipList.length + ' ด่าน)</strong><br><small>ปลดล็อกข้ามด่านระดับเริ่มต้นและไวยากรณ์พื้นฐาน เพื่อเริ่มที่ระดับ ' + levelTh + ' ทันที (เอาติ๊กออกได้ถ้าอยากทวนตั้งแต่ศูนย์)</small></span>' +
            '</label>'
          : "";

        if (audio && audio.playComplete) audio.playComplete();
        body.innerHTML =
          '<div class="placement-result">' +
            '<span class="placement-cefr-badge">ระดับที่ประเมินได้: ' + escapeHtml(cefrLabel) + "</span>" +
            "<h3>คะแนนวัดระดับ: " + catState.correctCount + " / " + PLACEMENT_TOTAL_STEPS + " ข้อ</h3>" +
            '<p class="muted">จุดเริ่มที่เหมาะกับคุณ: <strong>' + levelTh + "</strong></p>" +
            '<div class="placement-skills-grid">' + skillsHtml + "</div>" +
            skipToggleHtml +
            '<button class="btn btn-primary btn-block" id="btnPlacementApply" type="button">บันทึกผล &amp; เริ่มเรียนระดับนี้เลย</button>' +
          "</div>";

        var applyBtn = $("btnPlacementApply");
        if (applyBtn) {
          applyBtn.addEventListener("click", function () {
            var skipChk = $("chkPlacementSkipBasic");
            var doSkip = Boolean(skipChk && skipChk.checked);
            opts.onApplyOutcome(levelId, cefrLabel, skillSummary, doSkip, skipList);
            if ($("placementModal")) $("placementModal").hidden = true;
          });
        }
        return;
      }

      var item = pickAdaptiveQuestion(bank, catState);
      if (!item) {
        catState.step = PLACEMENT_TOTAL_STEPS;
        renderStep();
        return;
      }
      catState.currentItem = item;
      catState.usedIds.push(item.id);

      var tierTags = isZh
        ? { 1: "HSK 1 (พื้นฐาน)", 2: "HSK 2 (ใช้จริง)", 3: "HSK 3 (กลาง)", 4: "HSK 3+ (ก้าวหน้า)" }
        : { 1: "ระดับ A1 (พื้นฐาน)", 2: "ระดับ A2 (ใช้จริง)", 3: "ระดับ B1 (กลาง)", 4: "ระดับ B2 (ก้าวหน้า)" };
      var skillTags = { vocab: "คำศัพท์", grammar: "ไวยากรณ์", tinglish: isZh ? "แก้กับดักไทยปนจีน" : "แก้กับดัก Tinglish", listening: "ฝึกฟัง" };
      var listenHtml = item.speakEn
        ? '<div class="placement-listen-bar">' +
            '<button type="button" class="btn btn-secondary btn-sm" id="btnPlacementListen">ฟังเสียงโจทย์</button>' +
            '<button type="button" class="btn btn-outline btn-xs" id="btnPlacementRevealTxt">อ่านข้อความแทน (ไม่มีหูฟัง)</button>' +
            '<p class="muted" id="placementListenFallback" hidden style="margin:4px 0 0; width:100%;">' + escapeHtml(item.qFallback || item.speakEn) + "</p>" +
          "</div>"
        : "";

      body.innerHTML =
        '<div class="placement-adaptive-head">' +
          '<span class="placement-step">ข้อ ' + (catState.step + 1) + " / " + PLACEMENT_TOTAL_STEPS + "</span>" +
          '<span class="placement-tier-pill">' + (tierTags[item.tier] || "") + " • " + (skillTags[item.skill] || "") + "</span>" +
        "</div>" +
        '<h3 class="placement-q">' + escapeHtml(item.q) + "</h3>" +
        listenHtml +
        '<div class="placement-opts" id="placementOpts"></div>';

      if (item.speakEn && audio && audio.speakEnglish) {
        audio.speakEnglish(item.speakEn, false);
        if ($("btnPlacementListen")) {
          $("btnPlacementListen").addEventListener("click", function () {
            audio.speakEnglish(item.speakEn, false);
          });
        }
        if ($("btnPlacementRevealTxt") && $("placementListenFallback")) {
          $("btnPlacementRevealTxt").addEventListener("click", function () {
            $("placementListenFallback").hidden = false;
          });
        }
      }

      var optsEl = $("placementOpts");
      var stepLocked = false;
      item.opts.forEach(function (optText, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-card";
        btn.textContent = optText;
        btn.addEventListener("click", function () {
          if (stepLocked) return;
          stepLocked = true;
          var ok = idx === item.ans;
          optsEl.querySelectorAll(".option-card").forEach(function (card, cIdx) {
            card.disabled = true;
            if (cIdx === item.ans) card.classList.add("is-correct");
            else if (cIdx === idx && !ok) card.classList.add("is-wrong");
          });
          catState.skillStats[item.skill].tot += 1;
          if (ok) {
            catState.correctCount += 1;
            catState.skillStats[item.skill].hit += 1;
            catState.theta = Math.min(4.0, catState.theta + 0.45 * (item.tier / 2));
            catState.currentTier = Math.min(4, item.tier + 1);
            if (audio && audio.playCorrect) audio.playCorrect();
          } else {
            catState.theta = Math.max(1.0, catState.theta - 0.45 * ((5 - item.tier) / 2));
            catState.currentTier = Math.max(1, item.tier - 1);
            if (audio && audio.playWrong) audio.playWrong();
          }
          catState.step += 1;
          setTimeout(renderStep, ok ? 460 : 760);
        });
        optsEl.appendChild(btn);
      });
    }

    if ($("placementModal")) {
      $("placementModal").hidden = false;
      renderStep();
    }
  }

  window.LINGO_PLACEMENT = {
    start: start,
    computeTestOutIds: computeTestOutIds
  };
})();
