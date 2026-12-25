(function () {
  "use strict";

    var CHAT_STORAGE_PREFIX = "baklae_chat_history_v1_";
    var CHAT_TS_PREFIX = "baklae_chat_updated_v1_";
    var MAX_SAVED_CHAT_MESSAGES = 80;

  function $(id) {
    return document.getElementById(id);
  }

  function init(deps) {
    var d = deps || {};
    var chatHistory = [];
    var activeRoleplay = null;
    var isChatRequestPending = false;
    var isMicListening = false;
    var bound = false;

    function getState() { return typeof d.getState === "function" ? d.getState() : {}; }
    function getAudio() { return d.AUDIO || window.LINGO_AUDIO; }
    function getAssistant() { return d.ASSISTANT || (window.LINGO_DATA && window.LINGO_DATA.assistant); }
    function getAiTutor() { return d.AI_TUTOR || window.BAKLAE_AI_TUTOR; }
    function getCloud() { return d.CLOUD || window.LINGO_CLOUD; }
    function isChineseCourse() { return typeof d.isChineseCourse === "function" && d.isChineseCourse(); }
    function getCharName() { return typeof d.getCharName === "function" ? d.getCharName() : "บักแหล่"; }
    function hasChineseChars(s) {
      return typeof d.hasChineseChars === "function" ? d.hasChineseChars(s) : /[\u4e00-\u9fff]/.test(String(s || ""));
    }

    function syncAiUiState() {
      var badge = $("aiModeBadge");
      var sub = $("drawerSubtitle");
      var AI_TUTOR = getAiTutor();
      var isLive = Boolean(AI_TUTOR && AI_TUTOR.isLiveAiReady());
      if (badge) {
        badge.classList.toggle("is-live", isLive);
        badge.textContent = isLive ? "AI ออนไลน์" : "โหมดออฟไลน์";
      }
      if (sub) {
        sub.textContent = isLive
          ? "ถาม-ตรวจประโยคได้อิสระ 4 ภาค"
          : (isChineseCourse()
            ? "ถามคำศัพท์ พินอิน หรือตรวจประโยคจีน"
            : "ถามคำศัพท์ หรือส่งประโยคอังกฤษให้ตรวจ");
      }
    }

    function buildLearnerAiProfile() {
      var state = getState();
      var all = typeof d.getAllWords === "function" ? d.getAllWords() : [];
      var mistakeIds = typeof d.getCourseMistakeIds === "function" ? d.getCourseMistakeIds() : [];
      var mistakeWords = mistakeIds.slice(0, 6).map(function (id) {
        var found = all.find(function (w) { return w.id === id; });
        return found ? found.word + " (" + found.meaningTh + ")" : id;
      });
      var grammarStages = typeof d.getGrammarStages === "function" ? d.getGrammarStages() : [];
      var completed = Array.isArray(state.completedLessons) ? state.completedLessons : [];
      var nextGrammar = grammarStages.find(function (s) {
        return completed.indexOf(s.id) === -1;
      });
      return {
        charName: getCharName(),
        targetLang: isChineseCourse() ? "zh" : "en",
        cefrEstimate: state.cefrEstimate || "",
        placementLevel: state.placementLevel || "beginner",
        masteredCount: typeof d.getUniqueMasteredCount === "function" ? d.getUniqueMasteredCount() : 0,
        mistakeWords: mistakeWords,
        nextGrammarId: nextGrammar ? nextGrammar.id : "",
        nextGrammarTitle: nextGrammar ? (nextGrammar.titleTh || nextGrammar.title || "") : ""
      };
    }

    function executeAiRecommendedAction(actionObj) {
      var code = actionObj && actionObj.code ? String(actionObj.code).trim() : "";
      if (!code) return;
      var parts = code.split(":");
      var kind = parts[0];
      var target = parts.slice(1).join(":");
      if (!target) return;

      if (kind === "rp") {
        startInteractiveRoleplay(target);
        return;
      }

      var AUDIO = getAudio();
      if (AUDIO && typeof AUDIO.stopSpeaking === "function") AUDIO.stopSpeaking();
      closeChatDrawer();

      if (kind === "grammar") {
        var grammarStages = typeof d.getGrammarStages === "function" ? d.getGrammarStages() : [];
        var st = grammarStages.find(function (g) { return g.id === target; });
        if (st && typeof d.startGrammarStage === "function") {
          d.startGrammarStage(st);
        } else if (typeof d.switchView === "function") {
          d.switchView("grammar");
        }
        return;
      }

      if (kind === "unit") {
        var cats = typeof d.getCategories === "function" ? d.getCategories() : [];
        var catIdx = cats.findIndex(function (c) { return c.id === target; });
        if (catIdx >= 0 && typeof d.openUnitDetail === "function") {
          d.openUnitDetail(catIdx, "beginner");
        } else if (typeof d.switchView === "function") {
          d.switchView("learn");
        }
        return;
      }

      if (kind === "mode") {
        if (typeof d.openMode === "function") {
          d.openMode(target);
        } else if (typeof d.switchView === "function") {
          d.switchView(target);
        }
        return;
      }

      if (kind === "action") {
        if (target === "daily" && typeof d.startDailyPlan === "function") { d.startDailyPlan(); return; }
        if (target === "weak" && typeof d.startWeakSpotDrill === "function") { d.startWeakSpotDrill(); return; }
        if (target === "placement" && typeof d.openPlacementModal === "function") { d.openPlacementModal(); return; }
        if (target === "roadmap" && typeof d.switchView === "function") {
          d.switchView("learn");
          if ($("btnOpenRoadmapHome")) $("btnOpenRoadmapHome").click();
        }
      }
    }

    function getChatStorageKey(lang) {
      return CHAT_STORAGE_PREFIX + (lang === "zh" ? "zh" : "en");
    }

    function getChatTsKey(lang) {
      return CHAT_TS_PREFIX + (lang === "zh" ? "zh" : "en");
    }

    function getLocalChatUpdatedAt(lang) {
      try {
        return Number(localStorage.getItem(getChatTsKey(lang || getState().targetLang || "en")) || 0);
      } catch (e) {
        return 0;
      }
    }

    function saveChatHistory(lang, syncCloud, immediateCloud) {
      var target = lang || getState().targetLang || "en";
      var ts = Date.now();
      var trimmed = chatHistory.slice(-MAX_SAVED_CHAT_MESSAGES);
      try {
        localStorage.setItem(getChatStorageKey(target), JSON.stringify(trimmed));
        localStorage.setItem(getChatTsKey(target), String(ts));
      } catch (e) {}
      if (syncCloud !== false && isGoogleSignedIn()) {
        var CLOUD = getCloud();
        if (CLOUD && typeof CLOUD.saveChatHistoryCloud === "function") {
          CLOUD.saveChatHistoryCloud(target, trimmed, ts, Boolean(immediateCloud));
        }
      }
    }

    function clearChatHistoryStorage(lang) {
      var target = lang || getState().targetLang || "en";
      var ts = Date.now();
      try {
        localStorage.removeItem(getChatStorageKey(target));
        localStorage.setItem(getChatTsKey(target), String(ts));
      } catch (e) {}
      if (isGoogleSignedIn()) {
        var CLOUD = getCloud();
        if (CLOUD && typeof CLOUD.saveChatHistoryCloud === "function") {
          CLOUD.saveChatHistoryCloud(target, [], ts, true);
        }
      }
    }

    var cloudPulledLang = {};

    function pullChatHistoryFromCloud(lang) {
      var target = lang === "zh" ? "zh" : "en";
      if (cloudPulledLang[target] || !isGoogleSignedIn()) return;
      var CLOUD = getCloud();
      if (!CLOUD || typeof CLOUD.loadChatHistoryCloud !== "function") return;
      cloudPulledLang[target] = true;
      CLOUD.loadChatHistoryCloud(target).then(function (remote) {
        if (!remote || !Array.isArray(remote.messages)) return;
        var localTs = getLocalChatUpdatedAt(target);
        var localList = loadSavedChatHistory(target);
        if (remote.updatedAt > localTs || (!localList.length && remote.messages.length)) {
          try {
            localStorage.setItem(getChatStorageKey(target), JSON.stringify(remote.messages));
            localStorage.setItem(getChatTsKey(target), String(remote.updatedAt || Date.now()));
          } catch (e) {}
          if ((getState().targetLang || "en") === target && $("assistantDrawer") && !$("assistantDrawer").hidden) {
            restoreChatHistoryToDom(target, true);
          }
        }
      });
    }

    function loadSavedChatHistory(lang) {
      try {
        var state = getState();
        var raw = localStorage.getItem(getChatStorageKey(lang || state.targetLang || "en"));
        if (!raw) return [];
        var parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(function (m) {
          return m && (m.sender === "user" || m.sender === "bot") && typeof m.text === "string" && m.text.trim();
        }).slice(-MAX_SAVED_CHAT_MESSAGES);
      } catch (e) {
        return [];
      }
    }

    function restoreChatHistoryToDom(lang, skipCloudPull) {
      var box = $("chatMessages");
      if (!box) return;
      box.innerHTML = "";
      chatHistory = [];
      var saved = loadSavedChatHistory(lang);
      saved.forEach(function (m) {
        appendChatMessage(m.sender, m.text, {
          englishHighlight: m.englishHighlight || "",
          recommendedActions: Array.isArray(m.recommendedActions) ? m.recommendedActions : undefined,
          skipSave: true
        });
      });
      if (chatHistory.length === 0) {
        var ASSISTANT = getAssistant();
        var state = getState();
        if (ASSISTANT && ASSISTANT.dialogue && ASSISTANT.dialogue[state.assistantLang]) {
          appendChatMessage("bot", ASSISTANT.pickRandom(ASSISTANT.dialogue[state.assistantLang].heroGreetings), { skipSave: true });
        }
      }
      if (!skipCloudPull) {
        pullChatHistoryFromCloud(lang || getState().targetLang);
      }
    }

    function isGoogleSignedIn() {
      try {
        var CLOUD = getCloud();
        return Boolean(CLOUD && typeof CLOUD.getCurrentUser === "function" && CLOUD.getCurrentUser());
      } catch (e) {
        return false;
      }
    }

    function syncChatAuthGate() {
      var signedIn = isGoogleSignedIn();
      if ($("chatAuthGate")) $("chatAuthGate").hidden = signedIn;
      if ($("chatMessages")) $("chatMessages").hidden = !signedIn;
      if ($("chatForm")) $("chatForm").hidden = !signedIn;
      if ($("btnClearChat")) $("btnClearChat").hidden = !signedIn;
      if ($("quickPrompts")) {
        $("quickPrompts").hidden = !signedIn || Boolean(activeRoleplay && activeRoleplay.active);
      }
      if (!signedIn) {
        if ($("roleplayBar")) $("roleplayBar").hidden = true;
        if ($("roleplayHintsRow")) $("roleplayHintsRow").hidden = true;
      }
      var badge = $("aiModeBadge");
      if (badge && !signedIn) {
        badge.classList.remove("is-live");
        badge.textContent = "ต้องล็อกอิน";
      }
      return signedIn;
    }

    function openChatDrawer() {
      var wasHidden = $("assistantDrawer") && $("assistantDrawer").hidden;
      if ($("chatBackdrop")) $("chatBackdrop").hidden = false;
      if ($("assistantDrawer")) $("assistantDrawer").hidden = false;
      if (wasHidden && window.history && typeof window.history.pushState === "function") {
        try {
          var curView = typeof d.getCurrentView === "function" ? d.getCurrentView() : "learn";
          window.history.pushState({ view: curView || "learn", drawer: true }, "");
        } catch (e) {}
      }
      syncAiUiState();
      var signedIn = syncChatAuthGate();
      if (signedIn) {
        if (chatHistory.length === 0) {
          restoreChatHistoryToDom(getState().targetLang);
        }
        if ($("chatInput")) $("chatInput").focus();
      }
    }

    function setMicListeningState(listening) {
      isMicListening = Boolean(listening);
      var micBtn = $("btnChatMic");
      var chatInput = $("chatInput");
      if (micBtn) {
        micBtn.classList.toggle("is-listening", isMicListening);
        micBtn.setAttribute("aria-pressed", isMicListening ? "true" : "false");
      }
      if (chatInput) {
        if (isMicListening) {
          chatInput.placeholder = (activeRoleplay && activeRoleplay.active)
            ? (isChineseCourse() ? "กำลังฟังเสียงจีน..." : "กำลังฟังเสียงอังกฤษ...")
            : "กำลังฟังเสียงพูด...";
        } else {
          chatInput.placeholder = (activeRoleplay && activeRoleplay.active)
            ? (isChineseCourse() ? "พิมพ์โต้ตอบเป็นภาษาจีนหรือพินอิน..." : "พิมพ์โต้ตอบเป็นภาษาอังกฤษ...")
            : "ถามหรือส่งประโยคให้ช่วยตรวจได้เลย...";
        }
      }
    }

    function stopChatMic() {
      if (!isMicListening) return;
      var AUDIO = getAudio();
      if (AUDIO && typeof AUDIO.stopListening === "function") AUDIO.stopListening();
      setMicListeningState(false);
    }

    function toggleChatMic() {
      if (!isGoogleSignedIn()) { syncChatAuthGate(); return; }
      var AUDIO = getAudio();
      if (!AUDIO || typeof AUDIO.isSpeechRecognitionSupported !== "function" || !AUDIO.isSpeechRecognitionSupported()) return;
      if (isMicListening) {
        stopChatMic();
        return;
      }
      var langCode = (activeRoleplay && activeRoleplay.active)
        ? (isChineseCourse() ? "zh-CN" : "en-US")
        : "th-TH";
      setMicListeningState(true);
      AUDIO.listenSpeech(
        langCode,
        function (finalText) {
          setMicListeningState(false);
          var input = $("chatInput");
          if (input && finalText) {
            input.value = finalText;
            input.focus();
          }
        },
        function (errCode) {
          setMicListeningState(false);
          var input = $("chatInput");
          if (!input) return;
          if (errCode === "not-allowed" || errCode === "service-not-allowed") {
            input.placeholder = "กรุณาอนุญาตการใช้ไมค์ในเบราว์เซอร์";
          } else if (errCode === "no-speech") {
            input.placeholder = "ไม่ได้ยินเสียง ลองแตะไมค์แล้วพูดอีกครั้ง";
          }
        },
        function (interimText) {
          var input = $("chatInput");
          if (input && interimText) input.value = interimText;
        }
      );
    }

    function closeChatDrawer() {
      stopChatMic();
      var AUDIO = getAudio();
      if (AUDIO && typeof AUDIO.stopListening === "function") AUDIO.stopListening();
      if ($("chatBackdrop")) $("chatBackdrop").hidden = true;
      if ($("assistantDrawer")) $("assistantDrawer").hidden = true;
    }

    function appendChatMessage(sender, text, options) {
      var opts = options || {};
      var state = getState();
      if (!opts.isTyping) {
        var entry = { sender: sender, text: text, ts: Date.now() };
        if (opts.englishHighlight) entry.englishHighlight = opts.englishHighlight;
        if (Array.isArray(opts.recommendedActions) && opts.recommendedActions.length) {
          entry.recommendedActions = opts.recommendedActions;
        }
        chatHistory.push(entry);
        if (chatHistory.length > MAX_SAVED_CHAT_MESSAGES) {
          chatHistory = chatHistory.slice(-MAX_SAVED_CHAT_MESSAGES);
        }
        if (!opts.skipSave) {
          saveChatHistory(state.targetLang);
        }
      }
      var box = $("chatMessages");
      if (!box) return null;
      var bubble = document.createElement("div");
      bubble.className = "chat-msg " + (sender === "user" ? "from-user" : "from-bot") + (opts.isTyping ? " is-typing" : "");

      if (opts.isTyping) {
        bubble.setAttribute("aria-label", text || "AI กำลังคิดคำตอบ");
        bubble.innerHTML =
          '<div class="chat-typing-row">' +
          '<span class="chat-typing-dots" aria-hidden="true"><span></span><span></span><span></span></span>' +
          '<span class="chat-typing-text">กำลังคิดคำตอบ</span>' +
          "</div>";
      } else {
        var textSpan = document.createElement("div");
        textSpan.className = "chat-msg-text";
        textSpan.textContent = text;
        bubble.appendChild(textSpan);
      }

      if (sender === "bot" && !opts.isTyping) {
        if (Array.isArray(opts.recommendedActions) && opts.recommendedActions.length) {
          var recWrap = document.createElement("div");
          recWrap.className = "chat-rec-actions";
          opts.recommendedActions.forEach(function (act) {
            if (!act || !act.code || !act.label) return;
            var recBtn = document.createElement("button");
            recBtn.type = "button";
            recBtn.className = "chat-rec-btn";
            recBtn.setAttribute("data-ai-action", act.code);
            recBtn.innerHTML =
              '<span class="chat-rec-label"></span>' +
              '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
            recBtn.querySelector(".chat-rec-label").textContent = act.label;
            recBtn.addEventListener("click", function () {
              executeAiRecommendedAction(act);
            });
            recWrap.appendChild(recBtn);
          });
          bubble.appendChild(recWrap);
        }

        if (opts.englishHighlight) {
          var actions = document.createElement("div");
          actions.className = "chat-msg-actions";
          var btnEn = document.createElement("button");
          btnEn.type = "button";
          btnEn.className = "chat-audio-btn";
          btnEn.innerHTML =
            '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>' +
            "<span>" + (hasChineseChars(opts.englishHighlight) ? "ฟังประโยคจีน" : "ฟังประโยค") + "</span>";
          btnEn.addEventListener("click", function () {
            var AUDIO = getAudio();
            if (AUDIO && typeof AUDIO.speakEnglish === "function") {
              AUDIO.speakEnglish(opts.englishHighlight, false);
            }
          });
          actions.appendChild(btnEn);
          bubble.appendChild(actions);
        }
      }

      box.appendChild(bubble);
      box.scrollTop = box.scrollHeight;
      return bubble;
    }

    function renderRoleplayHints(hints) {
      var row = $("roleplayHintsRow");
      var exitBtn = $("btnExitRoleplay");
      var rpBar = $("roleplayBar");
      var rpToggle = $("btnToggleRoleplayMenu");
      var chatInput = $("chatInput");
      var quickPrompts = $("quickPrompts");
      var isActiveRp = Boolean(activeRoleplay && activeRoleplay.active);
      if (exitBtn) exitBtn.hidden = !isActiveRp;
      if (rpToggle) rpToggle.classList.toggle("is-active", isActiveRp || Boolean(rpBar && !rpBar.hidden));
      if (quickPrompts) quickPrompts.hidden = isActiveRp || !isGoogleSignedIn();
      if (chatInput) {
        chatInput.placeholder = isActiveRp
          ? (isChineseCourse() ? "พิมพ์โต้ตอบเป็นภาษาจีนหรือพินอิน..." : "พิมพ์โต้ตอบเป็นภาษาอังกฤษ...")
          : "ถามหรือส่งประโยคให้ช่วยตรวจได้เลย...";
      }
      if (!row) return;
      row.innerHTML = "";
      if (!isActiveRp || !Array.isArray(hints) || !hints.length) {
        row.hidden = true;
        return;
      }
      row.hidden = false;
      hints.forEach(function (hText) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "roleplay-hint-btn";
        b.textContent = hText;
        b.addEventListener("click", function () {
          if ($("chatInput")) {
            $("chatInput").value = hText;
            $("chatInput").focus();
          }
        });
        row.appendChild(b);
      });
    }

    function startInteractiveRoleplay(scenarioId) {
      if (!isGoogleSignedIn()) { syncChatAuthGate(); return; }
      var AI_TUTOR = getAiTutor();
      if (!AI_TUTOR || typeof AI_TUTOR.startRoleplay !== "function") return;
      var state = getState();
      var res = AI_TUTOR.startRoleplay(scenarioId, state.assistantLang, buildLearnerAiProfile());
      activeRoleplay = res.roleplayState;
      if ($("roleplayBar")) $("roleplayBar").hidden = true;
      if ($("btnToggleRoleplayMenu")) {
        $("btnToggleRoleplayMenu").setAttribute("aria-expanded", "false");
        $("btnToggleRoleplayMenu").classList.add("is-active");
      }
      renderRoleplayHints(res.hints);
      appendChatMessage("bot", res.reply, { englishHighlight: res.englishHighlight });
      var AUDIO = getAudio();
      if (res.englishHighlight && AUDIO && typeof AUDIO.speakEnglish === "function") {
        AUDIO.speakEnglish(res.englishHighlight, false);
      }
    }

    function exitInteractiveRoleplay() {
      var prevRp = activeRoleplay;
      activeRoleplay = null;
      if ($("roleplayBar")) $("roleplayBar").hidden = true;
      if ($("btnToggleRoleplayMenu")) {
        $("btnToggleRoleplayMenu").setAttribute("aria-expanded", "false");
        $("btnToggleRoleplayMenu").classList.remove("is-active");
      }
      renderRoleplayHints([]);
      var state = getState();
      var turnsDone = prevRp && typeof prevRp.turnIndex === "number" ? prevRp.turnIndex : 0;
      if (turnsDone >= 3) {
        var rpCount = Number((state.dailyMetrics && state.dailyMetrics.roleplayDoneToday) || 0);
        if (rpCount < 3) {
          state.dailyMetrics.roleplayDoneToday = rpCount + 1;
          if (typeof d.addEarnedXp === "function") d.addEarnedXp(5);
          if (typeof d.saveState === "function") d.saveState(true);
          if (typeof d.updateHud === "function") d.updateHud();
          var AUDIO = getAudio();
          if (AUDIO && typeof AUDIO.playComplete === "function") AUDIO.playComplete();
          if (typeof d.spawnConfetti === "function") d.spawnConfetti();
          appendChatMessage("bot", "ซ้อมบทบาท \"" + (prevRp.title || "") + "\" ไป " + turnsDone + " รอบ! (+5 XP) อยากซ้อมหัวข้ออื่นหรือคุยต่อได้เลยครับ");
          return;
        }
      }
      appendChatMessage("bot", "ออกจากโหมดซ้อมบทบาทแล้วครับ อยากคุยต่อหรือเลือกสถานการณ์ใหม่กดปุ่มข้างช่องพิมพ์ได้เลย");
    }

    function setChatSendingState(busy) {
      isChatRequestPending = Boolean(busy);
      var form = $("chatForm");
      if (form) {
        var sendBtn = form.querySelector(".chat-send-btn");
        if (sendBtn) sendBtn.disabled = isChatRequestPending;
      }
    }

    function sendChatQuery(text) {
      if (!isGoogleSignedIn()) { syncChatAuthGate(); return; }
      if (isChatRequestPending) return;
      var trimmed = (text || "").trim();
      if (!trimmed) return;
      var state = getState();
      var AI_TUTOR = getAiTutor();
      var AUDIO = getAudio();
      setChatSendingState(true);
      appendChatMessage("user", trimmed);
      var typingBubble = appendChatMessage("bot", getCharName() + "กำลังคิดคำตอบให้...", { isTyping: true });

      function finishRequest() {
        if (typingBubble && typingBubble.parentNode) {
          typingBubble.parentNode.removeChild(typingBubble);
        }
        setChatSendingState(false);
      }

      if (activeRoleplay && activeRoleplay.active && AI_TUTOR && typeof AI_TUTOR.advanceRoleplay === "function") {
        AI_TUTOR.advanceRoleplay({
          roleplayState: activeRoleplay,
          userText: trimmed,
          lang: state.assistantLang,
          profile: buildLearnerAiProfile(),
          history: chatHistory
        }).then(function (res) {
          finishRequest();
          activeRoleplay = res.roleplayState;
          appendChatMessage("bot", res.reply, { englishHighlight: res.englishHighlight });
          renderRoleplayHints(res.hints);
          if (res.englishHighlight && AUDIO && typeof AUDIO.speakEnglish === "function") {
            AUDIO.speakEnglish(res.englishHighlight, false);
          }
          if (res.finished) {
            var rpCount = Number((state.dailyMetrics && state.dailyMetrics.roleplayDoneToday) || 0);
            if (rpCount < 3) {
              state.dailyMetrics.roleplayDoneToday = rpCount + 1;
              if (typeof d.addEarnedXp === "function") d.addEarnedXp(5);
              if (typeof d.saveState === "function") d.saveState(true);
              if (typeof d.updateHud === "function") d.updateHud();
              if (AUDIO && typeof AUDIO.playComplete === "function") AUDIO.playComplete();
              if (typeof d.spawnConfetti === "function") d.spawnConfetti();
            }
          }
        }).catch(function () {
          finishRequest();
          appendChatMessage("bot", "ขออภัยครับ การเชื่อมต่อสะดุดชั่วคราว ลองส่งอีกครั้งได้เลยนะครับ");
        });
        return;
      }

      if (AI_TUTOR && typeof AI_TUTOR.askTutor === "function") {
        AI_TUTOR.askTutor({
          query: trimmed,
          lang: state.assistantLang,
          profile: buildLearnerAiProfile(),
          history: chatHistory
        }).then(function (res) {
          finishRequest();
          var replyText = (res && res.reply) || "";
          appendChatMessage("bot", replyText, {
            englishHighlight: res && res.englishHighlight,
            recommendedActions: res && res.recommendedActions
          });
          if (res && res.mode === "gemini") {
            syncAiUiState();
          }
        }).catch(function () {
          finishRequest();
          appendChatMessage("bot", "ขออภัยครับ การเชื่อมต่อสะดุดชั่วคราว ลองส่งอีกครั้งได้เลยนะครับ");
        });
        return;
      }

      var ASSISTANT = getAssistant();
      var reply = ASSISTANT ? ASSISTANT.replyToUser(trimmed, state.assistantLang) : "";
      setTimeout(function () {
        finishRequest();
        appendChatMessage("bot", reply);
      }, 150);
    }

    function onCourseChanged(nextLang) {
      activeRoleplay = null;
      renderRoleplayHints([]);
      chatHistory = [];
      if ($("chatMessages")) $("chatMessages").innerHTML = "";
      if ($("assistantDrawer") && !$("assistantDrawer").hidden && isGoogleSignedIn()) {
        restoreChatHistoryToDom(nextLang);
      }
    }

    function bindEvents() {
      if (bound) return;
      bound = true;

      if ($("btnOpenChatFab")) $("btnOpenChatFab").addEventListener("click", openChatDrawer);
      if ($("btnOpenChatFromHero")) $("btnOpenChatFromHero").addEventListener("click", openChatDrawer);
      if ($("btnCloseChat")) $("btnCloseChat").addEventListener("click", closeChatDrawer);
      if ($("chatBackdrop")) $("chatBackdrop").addEventListener("click", closeChatDrawer);

      if ($("assistantDrawer")) {
        $("assistantDrawer").addEventListener("click", function (e) {
          var chip = e.target && e.target.closest ? e.target.closest(".prompt-chip") : null;
          if (!chip) return;
          var rpId = chip.getAttribute("data-roleplay");
          if (rpId) {
            startInteractiveRoleplay(rpId);
            return;
          }
          var pText = chip.getAttribute("data-prompt");
          if (pText) sendChatQuery(pText);
        });
      }

      if ($("btnToggleRoleplayMenu")) {
        $("btnToggleRoleplayMenu").addEventListener("click", function () {
          var bar = $("roleplayBar");
          if (!bar) return;
          var nextHidden = !bar.hidden;
          bar.hidden = nextHidden;
          $("btnToggleRoleplayMenu").setAttribute("aria-expanded", nextHidden ? "false" : "true");
          $("btnToggleRoleplayMenu").classList.toggle("is-active", !nextHidden || Boolean(activeRoleplay && activeRoleplay.active));
        });
      }

      if ($("btnExitRoleplay")) {
        $("btnExitRoleplay").addEventListener("click", exitInteractiveRoleplay);
      }

      var micBtn = $("btnChatMic");
      if (micBtn) {
        var AUDIO_INIT = getAudio();
        var micOk = Boolean(AUDIO_INIT && typeof AUDIO_INIT.isSpeechRecognitionSupported === "function" && AUDIO_INIT.isSpeechRecognitionSupported());
        micBtn.hidden = !micOk;
        micBtn.addEventListener("click", toggleChatMic);
      }

      if ($("chatForm")) {
        $("chatForm").addEventListener("submit", function (e) {
          e.preventDefault();
          stopChatMic();
          var input = $("chatInput");
          if (!input) return;
          var val = input.value;
          input.value = "";
          sendChatQuery(val);
        });
      }

      if ($("btnChatGoogleSignIn")) {
        $("btnChatGoogleSignIn").addEventListener("click", function () {
          var st = $("chatAuthStatus");
          var CLOUD = getCloud();
          if (!CLOUD || typeof CLOUD.signInWithGooglePopup !== "function") {
            if (st) { st.hidden = false; st.textContent = "ระบบเข้าสู่ระบบยังไม่พร้อม กรุณารีเฟรชหน้าเว็บ"; }
            return;
          }
          if (st) { st.hidden = false; st.textContent = "กำลังเปิดหน้าต่างเข้าสู่ระบบ Google..."; }
          CLOUD.signInWithGooglePopup().then(function () {
            if (st) st.hidden = true;
            syncAiUiState();
            if (syncChatAuthGate() && chatHistory.length === 0) {
              restoreChatHistoryToDom(getState().targetLang);
            }
            if ($("chatInput")) $("chatInput").focus();
          }).catch(function () {
            if (st) { st.hidden = false; st.textContent = "เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง"; }
          });
        });
      }

      window.addEventListener("baklae:cloud-auth", function (ev) {
        var signedInUser = ev && ev.detail && ev.detail.user;
        if (!signedInUser) cloudPulledLang = {};
        if ($("assistantDrawer") && !$("assistantDrawer").hidden) {
          syncAiUiState();
          if (syncChatAuthGate()) {
            if (chatHistory.length === 0) restoreChatHistoryToDom(getState().targetLang);
            else pullChatHistoryFromCloud(getState().targetLang);
          }
        }
      });

      if ($("btnClearChat")) {
        $("btnClearChat").addEventListener("click", function () {
          var state = getState();
          activeRoleplay = null;
          renderRoleplayHints([]);
          chatHistory = [];
          clearChatHistoryStorage(state.targetLang);
          if ($("chatMessages")) $("chatMessages").innerHTML = "";
          var ASSISTANT = getAssistant();
          if (ASSISTANT && ASSISTANT.dialogue && ASSISTANT.dialogue[state.assistantLang]) {
            appendChatMessage("bot", ASSISTANT.pickRandom(ASSISTANT.dialogue[state.assistantLang].heroGreetings));
          }
        });
      }
    }

    bindEvents();

    return {
      open: openChatDrawer,
      close: closeChatDrawer,
      syncUi: syncAiUiState,
      onCourseChanged: onCourseChanged,
      appendMessage: appendChatMessage,
      isRoleplayActive: function () { return Boolean(activeRoleplay && activeRoleplay.active); }
    };
  }

  window.BAKLAE_CHAT_UI = {
    init: init
  };
})();
