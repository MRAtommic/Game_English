(function () {
  var audioCtx = null;
  var soundEnabled = true;
  var baklaeVoiceEnabled = true;
  var preferredThaiVoiceURI = "";
  var voiceGender = "female";
  var targetLang = "en";
  var speechSpeedMode = "normal";
  var SPEECH_SPEED_MAP = {
    slow: 0.80,
    normal: 0.98,
    fast: 1.22
  };

  function getSpeechRate() {
    return SPEECH_SPEED_MAP[speechSpeedMode] || 0.98;
  }

  function getThaiSpeechRate() {
    if (speechSpeedMode === "slow") return 0.88;
    if (speechSpeedMode === "fast") return 1.16;
    return 1.00;
  }

  function getThaiMp3Rate() {
    if (speechSpeedMode === "slow") return 0.90;
    if (speechSpeedMode === "fast") return 1.12;
    return 1.00;
  }
  var cachedVoices = [];
  var speakTimer = null;
  var activeUtterance = null;
  var activeAudioEl = null;
  var activeAudioCancel = null;
  var speechGen = 0;
  var speakingResetTimer = null;
  var voicePackMap = {};
  var enAudioUrlCache = {};
  var audioElCache = {};
  var voicePackLoaded = false;

  function cancelSynthIfBusy() {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function getCachedAudio(src) {
    var audio = audioElCache[src];
    if (!audio) {
      audio = new Audio(src);
      audio.preload = "auto";
      var keys = Object.keys(audioElCache);
      if (keys.length > 80) {
        delete audioElCache[keys[0]];
      }
      audioElCache[src] = audio;
    }
    return audio;
  }

  function loadVoicePackManifest() {
    if (voicePackLoaded || typeof fetch !== "function") return;
    voicePackLoaded = true;
    fetch("./assets/audio/pack.json?v=212")
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        if (data && typeof data === "object") {
          voicePackMap = data;
        }
      })
      .catch(function () {
        // Optional voice pack not installed yet; fallback works normally
      });
  }

  loadVoicePackManifest();

  function stopAudioElement() {
    if (activeAudioCancel) {
      var cancelFn = activeAudioCancel;
      activeAudioCancel = null;
      try { cancelFn(); } catch (e) {}
    }
    if (activeAudioEl) {
      try {
        activeAudioEl.onplaying = null;
        activeAudioEl.onended = null;
        activeAudioEl.onerror = null;
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch (e) {}
      activeAudioEl = null;
    }
  }

  function playAudioFile(src, rate, onEnd, onFail, gen) {
    try {
      stopAudioElement();
      var myGen = typeof gen === "number" ? gen : speechGen;
      var audio = getCachedAudio(src);
      var settled = false;
      var started = false;
      var startTimer = null;

      function clearStartTimer() {
        if (startTimer) {
          clearTimeout(startTimer);
          startTimer = null;
        }
      }

      function detachHandlers() {
        audio.onplaying = null;
        audio.onended = null;
        audio.onerror = null;
      }

      activeAudioCancel = function () {
        settled = true;
        clearStartTimer();
        detachHandlers();
        try {
          audio.pause();
          audio.currentTime = 0;
        } catch (e) {}
      };

      function failOnce() {
        if (settled) return;
        settled = true;
        clearStartTimer();
        detachHandlers();
        if (activeAudioEl === audio) {
          try { audio.pause(); } catch (e) {}
          activeAudioEl = null;
        }
        activeAudioCancel = null;
        if (myGen !== speechGen) return;
        if (onFail) onFail();
      }

      try {
        audio.currentTime = 0;
      } catch (e) {}
      audio.playbackRate = rate || 1.0;
      activeAudioEl = audio;

      audio.onplaying = function () {
        if (settled || myGen !== speechGen) {
          try { audio.pause(); } catch (e) {}
          return;
        }
        started = true;
        clearStartTimer();
      };
      audio.onended = function () {
        clearStartTimer();
        detachHandlers();
        if (settled) return;
        settled = true;
        if (activeAudioEl === audio) activeAudioEl = null;
        activeAudioCancel = null;
        if (myGen !== speechGen) return;
        if (onEnd) onEnd();
      };
      audio.onerror = failOnce;

      // Give local/network audio enough startup headroom before falling back
      startTimer = setTimeout(function () {
        if (!started && !settled && myGen === speechGen) failOnce();
      }, 1200);

      var playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(function () {
          if (settled || myGen !== speechGen) {
            try {
              audio.pause();
              audio.currentTime = 0;
            } catch (e) {}
          }
        }).catch(failOnce);
      } else if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(failOnce);
      }
      return true;
    } catch (e) {
      if (onFail && (typeof gen !== "number" || gen === speechGen)) onFail();
      return false;
    }
  }

  function notifySpeaking(isSpeaking) {
    if (speakingResetTimer) {
      clearTimeout(speakingResetTimer);
      speakingResetTimer = null;
    }
    if (typeof window.onLingoBaklaeSpeaking === "function") {
      window.onLingoBaklaeSpeaking(Boolean(isSpeaking));
    }
  }

  function loadVoices() {
    if (!("speechSynthesis" in window)) return [];
    var list = window.speechSynthesis.getVoices() || [];
    if (list.length > 0) {
      cachedVoices = list;
    }
    return cachedVoices;
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = function () {
        loadVoices();
        if (typeof window.onLingoVoicesUpdated === "function") {
          window.onLingoVoicesUpdated();
        }
      };
    }
  }

  function getAudioCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, delay, volume) {
    if (!soundEnabled) return;
    var ctx = getAudioCtx();
    if (!ctx) return;

    var start = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(volume || 0.12, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function playFireworkBurst() {
    if (!soundEnabled) return;
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var start = ctx.currentTime;
      // 1) Warm deep bass thump (sky shell detonation)
      var boom = ctx.createOscillator();
      var boomGain = ctx.createGain();
      boom.type = "sine";
      boom.frequency.setValueAtTime(92, start);
      boom.frequency.exponentialRampToValueAtTime(34, start + 0.22);
      boomGain.gain.setValueAtTime(0.001, start);
      boomGain.gain.linearRampToValueAtTime(0.14, start + 0.015);
      boomGain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
      boom.connect(boomGain);
      boomGain.connect(ctx.destination);
      boom.start(start);
      boom.stop(start + 0.26);

      // 2) Crisp sparkling crackle shimmer
      var bufSize = Math.floor(ctx.sampleRate * 0.22);
      var buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < bufSize; i++) {
        var env = Math.pow(1 - i / bufSize, 1.9);
        var sparkle = Math.random() < 0.14 ? 1.8 : 0.65;
        data[i] = (Math.random() * 2 - 1) * env * sparkle;
      }
      var noise = ctx.createBufferSource();
      noise.buffer = buffer;
      var filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(2100, start);
      filter.Q.setValueAtTime(0.9, start);
      var gain = ctx.createGain();
      gain.gain.setValueAtTime(0.075, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(start);
    } catch (e) {}
  }

  function playPartyPop() {
    if (!soundEnabled) return;
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var start = ctx.currentTime;
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(240, start);
      osc.frequency.exponentialRampToValueAtTime(880, start + 0.08);
      g.gain.setValueAtTime(0.16, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.14);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(start); osc.stop(start + 0.15);
      playFireworkBurst();
    } catch (e) {}
  }

  function playSplat() {
    if (!soundEnabled) return;
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var start = ctx.currentTime;
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(190, start);
      osc.frequency.exponentialRampToValueAtTime(52, start + 0.16);
      var lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(520, start);
      g.gain.setValueAtTime(0.14, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
      osc.connect(lp); lp.connect(g); g.connect(ctx.destination);
      osc.start(start); osc.stop(start + 0.2);
    } catch (e) {}
  }

  function playBoing() {
    if (!soundEnabled) return;
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var start = ctx.currentTime;
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(140, start);
      osc.frequency.exponentialRampToValueAtTime(340, start + 0.11);
      osc.frequency.exponentialRampToValueAtTime(180, start + 0.24);
      g.gain.setValueAtTime(0.13, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.26);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(start); osc.stop(start + 0.28);
    } catch (e) {}
  }

  function playCorrect() {
    playTone(523.25, 0.13, "triangle", 0, 0.14);
    playTone(659.25, 0.18, "triangle", 0.08, 0.15);
    playTone(783.99, 0.22, "triangle", 0.16, 0.12);
    if (window.BAKLAE_FX && typeof window.BAKLAE_FX.celebrate === "function") {
      window.BAKLAE_FX.celebrate({ grand: false });
    }
  }

  function playWrong() {
    playTone(293.66, 0.15, "sine", 0, 0.11);
    playTone(246.94, 0.16, "sine", 0.12, 0.11);
    playTone(196.0, 0.26, "sine", 0.25, 0.1);
    if (window.BAKLAE_FX && typeof window.BAKLAE_FX.walkOff === "function") {
      window.BAKLAE_FX.walkOff();
    }
  }

  function playComplete(options) {
    playTone(523.25, 0.14, "triangle", 0, 0.14);
    playTone(659.25, 0.14, "triangle", 0.1, 0.14);
    playTone(783.99, 0.16, "triangle", 0.2, 0.14);
    playTone(1046.5, 0.36, "triangle", 0.32, 0.15);
    if (!(options && options.silentFx) && window.BAKLAE_FX && typeof window.BAKLAE_FX.celebrate === "function") {
      window.BAKLAE_FX.celebrate({ grand: true });
    }
  }

  function playPop() {
    playTone(440, 0.06, "sine", 0, 0.07);
  }

  function isMaleVoiceName(name) {
    var n = (name || "").toLowerCase();
    return (
      n.indexOf("niwat") !== -1 ||
      n.indexOf("pattara") !== -1 ||
      n.indexOf("guy") !== -1 ||
      n.indexOf("david") !== -1 ||
      n.indexOf("mark") !== -1 ||
      n.indexOf("andrew") !== -1 ||
      n.indexOf("brian") !== -1 ||
      n.indexOf("christopher") !== -1 ||
      n.indexOf("eric") !== -1 ||
      n.indexOf("daniel") !== -1 ||
      n.indexOf("george") !== -1 ||
      n.indexOf("ryan") !== -1 ||
      n.indexOf("aaron") !== -1 ||
      n.indexOf("arthur") !== -1 ||
      n.indexOf("oliver") !== -1 ||
      n.indexOf("thomas") !== -1 ||
      n.indexOf("davis") !== -1 ||
      n.indexOf("tony") !== -1 ||
      n.indexOf("jason") !== -1 ||
      n.indexOf("steffan") !== -1 ||
      n.indexOf("roger") !== -1 ||
      n.indexOf("alex") !== -1 ||
      n.indexOf("fred") !== -1 ||
      n.indexOf("yunxi") !== -1 ||
      n.indexOf("yunyang") !== -1 ||
      n.indexOf("yunjian") !== -1 ||
      n.indexOf("yunze") !== -1 ||
      n.indexOf("kangkang") !== -1 ||
      (n.indexOf("male") !== -1 && n.indexOf("female") === -1)
    );
  }

  function isFemaleVoiceName(name) {
    var n = (name || "").toLowerCase();
    return (
      n.indexOf("premwadee") !== -1 ||
      n.indexOf("achara") !== -1 ||
      n.indexOf("kanya") !== -1 ||
      n.indexOf("narisa") !== -1 ||
      n.indexOf("aria") !== -1 ||
      n.indexOf("jenny") !== -1 ||
      n.indexOf("ava") !== -1 ||
      n.indexOf("emma") !== -1 ||
      n.indexOf("michelle") !== -1 ||
      n.indexOf("zira") !== -1 ||
      n.indexOf("samantha") !== -1 ||
      n.indexOf("victoria") !== -1 ||
      n.indexOf("karen") !== -1 ||
      n.indexOf("moira") !== -1 ||
      n.indexOf("tessa") !== -1 ||
      n.indexOf("serena") !== -1 ||
      n.indexOf("nicky") !== -1 ||
      n.indexOf("allison") !== -1 ||
      n.indexOf("hazel") !== -1 ||
      n.indexOf("susan") !== -1 ||
      n.indexOf("libby") !== -1 ||
      n.indexOf("sonia") !== -1 ||
      n.indexOf("xiaoxiao") !== -1 ||
      n.indexOf("xiaoyi") !== -1 ||
      n.indexOf("ting-ting") !== -1 ||
      n.indexOf("tingting") !== -1 ||
      n.indexOf("meijia") !== -1 ||
      n.indexOf("female") !== -1 ||
      n.indexOf("google ไทย") !== -1 ||
      n.indexOf("google us english") !== -1 ||
      n.indexOf("google 普通话") !== -1
    );
  }

  function resolveGender(overrideGender) {
    if (overrideGender === "male" || overrideGender === "female") return overrideGender;
    return voiceGender === "male" ? "male" : "female";
  }

  function isLegacyDesktopVoice(name) {
    var n = (name || "").toLowerCase();
    return (
      (n.indexOf("david") !== -1 ||
        n.indexOf("mark") !== -1 ||
        n.indexOf("zira") !== -1 ||
        n.indexOf("pattara") !== -1 ||
        n.indexOf("george") !== -1 ||
        n.indexOf("kangkang") !== -1) &&
      n.indexOf("natural") === -1 &&
      n.indexOf("neural") === -1 &&
      n.indexOf("online") === -1
    );
  }

  function scoreThaiVoice(voice, genderOverride) {
    var g = resolveGender(genderOverride);
    var name = (voice.name || "").toLowerCase();
    var score = 0;
    if (name.indexOf("natural") !== -1 || name.indexOf("neural") !== -1) score += 240;
    if (name.indexOf("google") !== -1) score += 180;
    if (name.indexOf("online") !== -1) score += 100;
    if (!voice.localService) score += 40;
    if (isLegacyDesktopVoice(name)) score -= 120;
    // Strong gender weight so selecting Male/Female ALWAYS respects a matching voice if installed
    if (g === "male") {
      if (isMaleVoiceName(name)) score += 420;
      if (isFemaleVoiceName(name)) score -= 420;
    } else {
      if (isFemaleVoiceName(name)) score += 420;
      if (isMaleVoiceName(name)) score -= 420;
    }
    return score;
  }

  function scoreEnglishVoice(voice, genderOverride) {
    var g = resolveGender(genderOverride);
    var lang = (voice.lang || "").toLowerCase();
    var name = (voice.name || "").toLowerCase();
    var score = 0;
    if (name.indexOf("natural") !== -1 || name.indexOf("neural") !== -1) score += 240;
    if (name.indexOf("google") !== -1) score += 180;
    if (name.indexOf("online") !== -1) score += 100;
    if (
      name.indexOf("andrew") !== -1 ||
      name.indexOf("brian") !== -1 ||
      name.indexOf("guy") !== -1 ||
      name.indexOf("ava") !== -1 ||
      name.indexOf("emma") !== -1 ||
      name.indexOf("samantha") !== -1 ||
      name.indexOf("daniel") !== -1
    ) {
      score += 50;
    }
    if (isLegacyDesktopVoice(name)) score -= 120;
    if (voice.localService && !isLegacyDesktopVoice(name)) score += 30;
    if (lang === "en-us") score += 40;
    else if (lang === "en-gb") score += 20;
    if (g === "male") {
      if (isMaleVoiceName(name)) score += 420;
      if (isFemaleVoiceName(name)) score -= 420;
    } else {
      if (isFemaleVoiceName(name)) score += 420;
      if (isMaleVoiceName(name)) score -= 420;
    }
    return score;
  }

  function getThaiVoices(genderOverride) {
    var voices = loadVoices().filter(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf("th") === 0;
    });
    voices.sort(function (a, b) {
      return scoreThaiVoice(b, genderOverride) - scoreThaiVoice(a, genderOverride);
    });
    return voices;
  }

  function pickBestThaiVoice(genderOverride) {
    var thaiVoices = getThaiVoices(genderOverride);
    if (!thaiVoices.length) return null;
    if (preferredThaiVoiceURI && !genderOverride) {
      var custom = thaiVoices.find(function (v) {
        return v.voiceURI === preferredThaiVoiceURI;
      });
      if (custom) return custom;
    }
    return thaiVoices[0];
  }

  function pickBestEnglishVoice(genderOverride) {
    var enVoices = loadVoices().filter(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf("en") === 0;
    });
    if (!enVoices.length) return null;
    enVoices.sort(function (a, b) {
      return scoreEnglishVoice(b, genderOverride) - scoreEnglishVoice(a, genderOverride);
    });
    return enVoices[0];
  }

  function isVoiceNatural(voice) {
    if (!voice) return false;
    var n = (voice.name || "").toLowerCase();
    return (
      n.indexOf("natural") !== -1 ||
      n.indexOf("neural") !== -1 ||
      n.indexOf("online") !== -1 ||
      n.indexOf("google") !== -1 ||
      !voice.localService
    );
  }

  function cleanThaiSpeechText(raw) {
    return (raw || "")
      .replace(/[*_`~#✓✗✔✘•·]+/g, " ")
      .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, " ")
      .replace(/["'“”‘’()\[\]{}]/g, " ")
      .replace(/\s*(?:->|=>|→)\s*/g, " ")
      .replace(/\s*\/\s*/g, " ")
      .replace(/\n+/g, ". ")
      .replace(/[—–]/g, ", ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function splitThaiChunks(text, maxLen) {
    var limit = typeof maxLen === "number" ? maxLen : 110;
    var cleaned = cleanThaiSpeechText(text);
    if (!cleaned) return [];
    var rawSegments = cleaned
      .replace(/([!?\n]+|[.,]\s+)/g, "$1|")
      .split("|")
      .map(function (p) { return p.replace(/^[,.\s]+|[,.\s]+$/g, "").trim(); })
      .filter(Boolean);

    var chunks = [];
    rawSegments.forEach(function (seg) {
      if (seg.length <= limit) {
        chunks.push(seg);
        return;
      }
      var words = seg.split(/\s+/);
      var current = "";
      words.forEach(function (w) {
        if (!w) return;
        if (current && current.length + 1 + w.length > limit) {
          chunks.push(current);
          current = w;
        } else {
          current = current ? current + " " + w : w;
        }
      });
      if (current) chunks.push(current);
    });
    return chunks;
  }

  function speakEnglishWithSynth(text, slow, skipCancel, onEnd, gen, genderOverride, rateScale) {
    var myGen = typeof gen === "number" ? gen : speechGen;
    var effGender = resolveGender(genderOverride);
    if (!("speechSynthesis" in window) || !text) {
      if (onEnd && myGen === speechGen) onEnd();
      return;
    }
    try {
      if (!skipCancel) cancelSynthIfBusy();
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      var baseRate = getSpeechRate();
      var effScale = typeof rateScale === "number" ? rateScale : 1.0;
      utter.rate = slow ? Math.max(0.5, baseRate * 0.65) : Math.max(0.55, Math.min(1.45, baseRate * effScale));
      var voice = pickBestEnglishVoice(effGender);
      if (voice) utter.voice = voice;
      var naturalEn = isVoiceNatural(voice);
      utter.rate = (!naturalEn && effGender === "male")
        ? Math.max(0.5, utter.rate * 0.95)
        : utter.rate;
      // Keep real matching voices at pure 1.0 pitch; gently deepen only if browser lacks a male voice
      utter.pitch = effGender === "male" && (!voice || !isMaleVoiceName(voice.name))
        ? 0.85
        : (effGender === "female" && voice && isMaleVoiceName(voice.name) ? 1.12 : 1.0);
      utter.volume = 1;
      if (onEnd) {
        var ended = false;
        var doneOnce = function () {
          if (ended) return;
          ended = true;
          if (myGen === speechGen) onEnd();
        };
        utter.onend = doneOnce;
        utter.onerror = doneOnce;
      }
      activeUtterance = utter;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      if (onEnd && myGen === speechGen) onEnd();
    }
  }

  function prefetchDictionaryAudio(lowerKey) {
    if (!lowerKey || enAudioUrlCache[lowerKey] || typeof fetch !== "function") return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    if (typeof location !== "undefined" && location.protocol === "file:") return;
    var cacheKeys = Object.keys(enAudioUrlCache);
    if (cacheKeys.length > 200) {
      delete enAudioUrlCache[cacheKeys[0]];
    }
    enAudioUrlCache[lowerKey] = "pending";
    fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(lowerKey))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (entries) {
        var audioUrl = "";
        if (Array.isArray(entries)) {
          for (var i = 0; i < entries.length && !audioUrl; i++) {
            var phs = entries[i] && entries[i].phonetics;
            if (Array.isArray(phs)) {
              for (var j = 0; j < phs.length; j++) {
                var u = phs[j] && phs[j].audio;
                if (u && u.indexOf("-us") !== -1) { audioUrl = u; break; }
                if (u && !audioUrl) audioUrl = u;
              }
            }
          }
        }
        enAudioUrlCache[lowerKey] = audioUrl || "none";
        if (audioUrl) getCachedAudio(audioUrl);
      })
      .catch(function () {
        enAudioUrlCache[lowerKey] = "none";
      });
  }

  function isChineseText(str) {
    return /[\u4e00-\u9fff]/.test(String(str || ""));
  }

  function stripChinesePinyinNote(raw) {
    return String(raw || "")
      .replace(/\s*\([A-Za-z\u00C0-\u024F\s'.,!?0-9\-•\u0E00-\u0E7F]+\)\s*/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function scoreChineseVoice(voice, genderOverride) {
    var g = resolveGender(genderOverride);
    var lang = (voice.lang || "").toLowerCase();
    var name = (voice.name || "").toLowerCase();
    var score = 0;
    if (name.indexOf("natural") !== -1 || name.indexOf("neural") !== -1) score += 240;
    if (name.indexOf("google") !== -1) score += 180;
    if (name.indexOf("online") !== -1) score += 100;
    if (lang === "zh-cn" || lang === "cmn-hans-cn") score += 60;
    else if (lang.indexOf("zh") === 0) score += 20;
    var isFemZh = /xiaoxiao|xiaoyi|ting-ting|tingting|meijia|female|google 普通话/.test(name);
    var isMaleZh = /yunxi|yunyang|yunjian|yunze|kangkang/.test(name) || (name.indexOf("male") !== -1 && name.indexOf("female") === -1);
    if (g === "male") {
      if (isMaleZh) score += 420;
      if (isFemZh) score -= 420;
    } else {
      if (isFemZh) score += 420;
      if (isMaleZh) score -= 420;
    }
    return score;
  }

  function pickBestChineseVoice(genderOverride) {
    var zhVoices = loadVoices().filter(function (v) {
      var l = (v.lang || "").toLowerCase();
      return l.indexOf("zh") === 0 || l.indexOf("cmn") === 0;
    });
    if (!zhVoices.length) return null;
    zhVoices.sort(function (a, b) {
      return scoreChineseVoice(b, genderOverride) - scoreChineseVoice(a, genderOverride);
    });
    return zhVoices[0];
  }

  function speakChineseWithSynth(cleanText, slow, skipCancel, onEnd, gen, genderOverride, rateScale) {
    var myGen = typeof gen === "number" ? gen : speechGen;
    var effGender = resolveGender(genderOverride);
    if (!("speechSynthesis" in window) || !cleanText) {
      if (onEnd && myGen === speechGen) onEnd();
      return;
    }
    try {
      if (!skipCancel) cancelSynthIfBusy();
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      var utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = "zh-CN";
      var baseRate = getSpeechRate();
      var effScale = typeof rateScale === "number" ? rateScale : 1.0;
      utter.rate = slow ? Math.max(0.55, baseRate * 0.7) : Math.max(0.58, Math.min(1.45, baseRate * effScale));
      var voice = pickBestChineseVoice(effGender);
      if (voice) utter.voice = voice;
      var isMaleZh = voice && (/yunxi|yunyang|yunjian|yunze|kangkang/i.test(voice.name) || (/\bmale\b/i.test(voice.name) && !/female/i.test(voice.name)));
      utter.pitch = effGender === "male" && !isMaleZh
        ? 0.85
        : (effGender === "female" && isMaleZh ? 1.12 : 1.0);
      utter.volume = 1;
      if (onEnd) {
        var ended = false;
        var doneOnce = function () {
          if (ended) return;
          ended = true;
          if (myGen === speechGen) onEnd();
        };
        utter.onend = doneOnce;
        utter.onerror = doneOnce;
      }
      activeUtterance = utter;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      if (onEnd && myGen === speechGen) onEnd();
    }
  }

  function normalizeSlowArg(slowOrOpts) {
    if (typeof slowOrOpts === "boolean") return slowOrOpts;
    if (slowOrOpts && typeof slowOrOpts === "object") {
      if (typeof slowOrOpts.slow === "boolean") return slowOrOpts.slow;
      if (typeof slowOrOpts.rate === "number") return slowOrOpts.rate < 0.86;
    }
    return false;
  }

  function normalizeRateScaleArg(slowOrOpts) {
    if (slowOrOpts && typeof slowOrOpts === "object" && typeof slowOrOpts.rateScale === "number") {
      return Math.max(0.65, Math.min(1.45, slowOrOpts.rateScale));
    }
    return 1.0;
  }

  function speakChinese(text, slowArg, onEnd, genderOverride) {
    var slow = normalizeSlowArg(slowArg);
    var rateScale = normalizeRateScaleArg(slowArg);
    if (typeof window.onLingoEnglishSpoken === "function") {
      window.onLingoEnglishSpoken(text);
    }
    if (!text) return;
    speechGen += 1;
    var myGen = speechGen;
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }
    notifySpeaking(false);
    stopAudioElement();
    cancelSynthIfBusy();

    var cleanText = stripChinesePinyinNote(text);
    if (!cleanText) return;
    var effGender = resolveGender(genderOverride);
    var baseRate = getSpeechRate();
    var rate = slow ? Math.max(0.58, baseRate * 0.72) : Math.max(0.58, Math.min(1.45, baseRate * rateScale));

    // STRICT gender matching: NEVER play female zh: MP3 when Male is selected!
    // Also prefer consistent natural browser voice if it already matches the chosen gender (avoids tone switching!)
    var zhVoice = pickBestChineseVoice(effGender);
    var zhVoiceMatchesGender = Boolean(
      zhVoice && (effGender === "male" ? isMaleVoiceName(zhVoice.name) : isFemaleVoiceName(zhVoice.name))
    );
    var packSrc = effGender === "male"
      ? (voicePackMap["zh-male:" + cleanText] || "")
      : (voicePackMap["zh-female:" + cleanText] || voicePackMap["zh:" + cleanText] || "");
    var preferConsistentSynth = zhVoiceMatchesGender && isVoiceNatural(zhVoice);
    if (packSrc && !preferConsistentSynth) {
      playAudioFile(packSrc, rate, onEnd || null, function () {
        if (myGen !== speechGen) return;
        speakChineseWithSynth(cleanText, slow, false, onEnd, myGen, effGender, rateScale);
      }, myGen);
      return;
    }
    speakChineseWithSynth(cleanText, slow, true, onEnd, myGen, effGender, rateScale);
  }

  function speakEnglish(text, slowArg, onEnd, genderOverride) {
    var slow = normalizeSlowArg(slowArg);
    var rateScale = normalizeRateScaleArg(slowArg);
    if (isChineseText(text)) {
      speakChinese(text, slowArg, onEnd, genderOverride);
      return;
    }
    if (typeof window.onLingoEnglishSpoken === "function") {
      window.onLingoEnglishSpoken(text);
    }
    if (!text) return;
    speechGen += 1;
    var myGen = speechGen;
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }
    notifySpeaking(false);
    stopAudioElement();
    cancelSynthIfBusy();

    var cleanText = String(text).trim();
    var lowerKey = cleanText.toLowerCase();
    var effGender = resolveGender(genderOverride);
    var baseRate = getSpeechRate();
    var rate = slow ? Math.max(0.55, baseRate * 0.68) : Math.max(0.55, Math.min(1.45, baseRate * rateScale));

    // STRICT gender matching: NEVER play female en: MP3 when Male is selected!
    // If browser has a natural voice matching the chosen gender, use it consistently across all words so tone never flips!
    var enVoice = pickBestEnglishVoice(effGender);
    var enVoiceMatchesGender = Boolean(
      enVoice && (effGender === "male" ? isMaleVoiceName(enVoice.name) : isFemaleVoiceName(enVoice.name))
    );
    var packSrc = effGender === "male"
      ? (voicePackMap["en-male:" + lowerKey] || "")
      : (voicePackMap["en-female:" + lowerKey] || voicePackMap["en:" + lowerKey] || voicePackMap[lowerKey] || "");
    var preferConsistentSynth = enVoiceMatchesGender && isVoiceNatural(enVoice);
    if (packSrc && !preferConsistentSynth) {
      playAudioFile(packSrc, rate, onEnd || null, function () {
        if (myGen !== speechGen) return;
        speakEnglishWithSynth(cleanText, slow, false, onEnd, myGen, effGender, rateScale);
      }, myGen);
      return;
    }

    // Instant Web Speech Synthesis (consistent gender & tone across every word!)
    speakEnglishWithSynth(cleanText, slow, true, onEnd, myGen, effGender, rateScale);
  }

  function speakEnglishThenThai(enText, thText, slow) {
    if (!enText) {
      if (thText) speakThai(thText, 0);
      return;
    }
    speakEnglish(enText, Boolean(slow), function () {
      if (thText) speakThai(thText, 220);
    });
  }

  var activeSequenceId = 0;

  function isTtsAvailable() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
    try {
      var list = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      return list.length > 0 || cachedVoices.length > 0 || ("SpeechSynthesisUtterance" in window);
    } catch (e) {
      return false;
    }
  }

  function speakSequence(items, opts) {
    var list = Array.isArray(items) ? items : [];
    var o = opts || {};
    stopSpeaking();
    activeSequenceId += 1;
    var mySeq = activeSequenceId;
    var pauseDefault = typeof o.pauseMs === "number" ? o.pauseMs : 580;
    var idx = 0;
    var safetyTimer = null;

    function clearSafety() {
      if (safetyTimer) {
        clearTimeout(safetyTimer);
        safetyTimer = null;
      }
    }

    function finishAll(wasCancelled) {
      clearSafety();
      if (!wasCancelled && typeof o.onDone === "function") {
        o.onDone();
      }
    }

    function step() {
      if (mySeq !== activeSequenceId) {
        finishAll(true);
        return;
      }
      if (idx >= list.length) {
        finishAll(false);
        return;
      }
      var cur = list[idx];
      var text = typeof cur === "string" ? cur : String((cur && cur.text) || "");
      var slow = typeof cur === "object" && typeof cur.slow === "boolean" ? cur.slow : Boolean(o.slow);
      var seqRateScale = (typeof cur === "object" && typeof cur.rateScale === "number")
        ? cur.rateScale
        : (typeof o.rateScale === "number" ? o.rateScale : 1.0);
      var pauseMs = typeof cur === "object" && typeof cur.pauseMs === "number" ? cur.pauseMs : pauseDefault;
      // Pass per-line speaker gender as a local override ONLY — NEVER mutate global voiceGender!
      var lineGender = (typeof cur === "object" && (cur.gender === "male" || cur.gender === "female"))
        ? cur.gender
        : null;
      if (typeof o.onLineStart === "function") {
        try { o.onLineStart(idx, cur); } catch (e) {}
      }
      if (!text.trim()) {
        idx += 1;
        setTimeout(step, 50);
        return;
      }
      var advanced = false;
      var advance = function () {
        if (advanced) return;
        advanced = true;
        clearSafety();
        if (mySeq !== activeSequenceId) {
          finishAll(true);
          return;
        }
        idx += 1;
        if (idx >= list.length) {
          finishAll(false);
        } else {
          setTimeout(step, pauseMs);
        }
      };
      var isZhLine = isChineseText(text);
      var rateScale = 1 / Math.max(0.55, getSpeechRate());
      var msPerChar = isZhLine ? (slow ? 620 : 420) : (slow ? 170 : 115);
      var estMs = Math.min(30000, Math.max(4500, Math.round(text.length * msPerChar * rateScale) + 3200));
      var extraChecks = 0;

      function onSafetyCheck() {
        if (advanced || mySeq !== activeSequenceId) return;
        var stillSpeaking = false;
        try {
          if (activeAudioEl && !activeAudioEl.paused && !activeAudioEl.ended) stillSpeaking = true;
          else if ("speechSynthesis" in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) stillSpeaking = true;
        } catch (e) {}
        if (stillSpeaking && extraChecks < 6) {
          extraChecks += 1;
          safetyTimer = setTimeout(onSafetyCheck, 1800);
          return;
        }
        advance();
      }

      safetyTimer = setTimeout(onSafetyCheck, estMs);
      speakEnglish(text, { slow: slow, rateScale: seqRateScale }, advance, lineGender);
    }

    if (!isTtsAvailable() && typeof window.onLingoAudioUnavailable === "function") {
      try { window.onLingoAudioUnavailable(); } catch (e) {}
    }
    step();
    return {
      cancel: function () {
        if (mySeq === activeSequenceId) {
          activeSequenceId += 1;
          clearSafety();
          stopSpeaking();
        }
      }
    };
  }

  function speakThaiWithSynth(cleaned, gen) {
    var myGen = typeof gen === "number" ? gen : speechGen;
    if (!("speechSynthesis" in window) || !cleaned) {
      notifySpeaking(false);
      return;
    }
    var chunks = splitThaiChunks(cleaned, 110);
    if (!chunks.length) {
      notifySpeaking(false);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    } catch (e) {}

    var voice = pickBestThaiVoice();
    var rate = getThaiSpeechRate();
    var idx = 0;

    function clearSafety() {
      if (speakingResetTimer) {
        clearTimeout(speakingResetTimer);
        speakingResetTimer = null;
      }
    }

    function speakNextChunk() {
      if (myGen !== speechGen) {
        clearSafety();
        return;
      }
      if (idx >= chunks.length) {
        clearSafety();
        notifySpeaking(false);
        return;
      }

      var chunk = chunks[idx];
      idx += 1;
      try {
        var utter = new SpeechSynthesisUtterance(chunk);
        utter.lang = "th-TH";
        utter.volume = 1;
        if (voice) utter.voice = voice;
        utter.rate = rate;
        // Never warp pitch down to 0.85 on Thai voices (causes unnatural slow/slurred speech)
        utter.pitch = 1.0;

        var settled = false;
        function finishChunk() {
          if (settled) return;
          settled = true;
          clearSafety();
          if (myGen !== speechGen) return;
          if (idx < chunks.length) {
            speakTimer = setTimeout(speakNextChunk, 45);
          } else {
            notifySpeaking(false);
          }
        }

        utter.onstart = function () {
          if (myGen === speechGen) notifySpeaking(true);
        };
        utter.onend = finishChunk;
        utter.onerror = finishChunk;

        activeUtterance = utter;
        notifySpeaking(true);
        clearSafety();
        speakingResetTimer = setTimeout(finishChunk, Math.min(18000, Math.max(4000, chunk.length * 140)));
        window.speechSynthesis.speak(utter);
      } catch (e) {
        clearSafety();
        notifySpeaking(false);
      }
    }

    speakNextChunk();
  }

  var characterName = "บักแหล่";

  function setCharacterName(name) {
    characterName = String(name || "").trim() || "บักแหล่";
  }

  function speakThai(text, delayMs, force) {
    if (!text) return;
    if (!force && (!soundEnabled || !baklaeVoiceEnabled)) return;
    speechGen += 1;
    var myGen = speechGen;
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }

    var cleaned = cleanThaiSpeechText(text);
    if (!cleaned) return;

    function normalizeThaiPackKey(raw) {
      return String(raw || "")
        .replace(/[!?.…]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    function lookupThaiPack(textKey) {
      var variants = [textKey];
      var norm = normalizeThaiPackKey(textKey);
      if (norm && norm !== textKey) variants.push(norm);
      for (var v = 0; v < variants.length; v++) {
        var k = variants[v];
        if (voiceGender === "male") {
          // STRICT: NEVER play female th: MP3 when Male is selected!
          if (voicePackMap["th-male:" + k]) {
            return { src: voicePackMap["th-male:" + k], genderMatched: true };
          }
          continue;
        }
        if (voicePackMap["th-female:" + k]) {
          return { src: voicePackMap["th-female:" + k], genderMatched: true };
        }
        if (voicePackMap["th:" + k]) {
          return { src: voicePackMap["th:" + k], genderMatched: true };
        }
      }
      return null;
    }

    function doSpeak() {
      if (myGen !== speechGen) return;
      var wasSynthActive = ("speechSynthesis" in window) && (window.speechSynthesis.speaking || window.speechSynthesis.pending);
      stopAudioElement();
      cancelSynthIfBusy();
      var packHit = lookupThaiPack(cleaned);
      if (!packHit && characterName !== "บักแหล่") {
        var normalizedForPack = cleaned.split(characterName).join("บักแหล่");
        packHit = lookupThaiPack(normalizedForPack);
      }
      // v180: ALWAYS prefer natural Neural MP3 voice pack over browser speechSynthesis!
      if (packHit && packHit.src) {
        notifySpeaking(true);
        playAudioFile(
          packHit.src,
          getThaiMp3Rate(),
          function () { if (myGen === speechGen) notifySpeaking(false); },
          function () { if (myGen === speechGen) speakThaiWithSynth(text, myGen); },
          myGen
        );
        return;
      }
      if (wasSynthActive) {
        speakTimer = setTimeout(function () {
          if (myGen === speechGen) speakThaiWithSynth(text, myGen);
        }, 60);
      } else {
        speakThaiWithSynth(text, myGen);
      }
    }

    if (typeof delayMs === "number" && delayMs > 0) {
      speakTimer = setTimeout(doSpeak, delayMs);
    } else {
      doSpeak();
    }
  }

  function stopSpeaking() {
    activeSequenceId += 1;
    speechGen += 1;
    notifySpeaking(false);
    stopAudioElement();
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function setSoundEnabled(val) {
    soundEnabled = Boolean(val);
    if (!soundEnabled) stopSpeaking();
  }

  function isSoundEnabled() {
    return soundEnabled;
  }

  function setBaklaeVoiceEnabled(val) {
    baklaeVoiceEnabled = Boolean(val);
    if (!baklaeVoiceEnabled) stopSpeaking();
  }

  function isBaklaeVoiceEnabled() {
    return baklaeVoiceEnabled;
  }

  function setPreferredThaiVoice(uri) {
    preferredThaiVoiceURI = uri || "";
  }

  function setSpeechSpeed(mode) {
    speechSpeedMode = SPEECH_SPEED_MAP[mode] ? mode : "normal";
  }

  function getSpeechSpeed() {
    return speechSpeedMode;
  }

  function setVoiceGender(gender) {
    voiceGender = gender === "female" ? "female" : "male";
  }

  function getVoiceGender() {
    return voiceGender;
  }

  function setTargetLang(lang) {
    targetLang = lang === "zh" ? "zh" : "en";
  }

  function getTargetLang() {
    return targetLang;
  }

  function getActiveThaiVoiceInfo() {
    var voice = pickBestThaiVoice();
    return {
      name: voice ? voice.name : "ไม่พบเสียงภาษาไทยในเบราว์เซอร์",
      uri: voice ? voice.voiceURI : "",
      isNatural: isVoiceNatural(voice),
      allVoices: getThaiVoices()
    };
  }

  var activeRecognition = null;

  function stopListening() {
    if (activeRecognition) {
      var recRef = activeRecognition;
      activeRecognition = null;
      try { recRef.onresult = null; recRef.onerror = null; recRef.onend = null; } catch (e) {}
      try { recRef.abort(); } catch (e) { try { recRef.stop(); } catch (e2) {} }
    }
  }

  function isSpeechRecognitionSupported() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function listenEnglishSpeech(onResult, onError) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (onError) onError("unsupported");
      return null;
    }
    try {
      stopListening();
      stopSpeaking();
      var rec = new SR();
      activeRecognition = rec;
      rec.lang = targetLang === "zh" ? "zh-CN" : "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      var finished = false;

      rec.onresult = function (e) {
        if (activeRecognition === rec) activeRecognition = null;
        finished = true;
        var alts = [];
        if (e.results && e.results[0]) {
          for (var i = 0; i < e.results[0].length; i++) {
            alts.push((e.results[0][i].transcript || "").trim());
          }
        }
        if (onResult) onResult(alts);
      };
      rec.onerror = function (e) {
        if (activeRecognition === rec) activeRecognition = null;
        if (!finished && onError) {
          finished = true;
          onError(e && e.error ? e.error : "error");
        }
      };
      rec.onend = function () {
        if (activeRecognition === rec) activeRecognition = null;
        if (!finished && onError) {
          finished = true;
          onError("no-speech");
        }
      };
      rec.start();
      return rec;
    } catch (e) {
      activeRecognition = null;
      if (onError) onError("error");
      return null;
    }
  }

  function listenSpeech(langCode, onFinal, onError, onInterim) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (onError) onError("unsupported");
      return null;
    }
    try {
      stopListening();
      stopSpeaking();
      var rec = new SR();
      activeRecognition = rec;
      rec.lang = langCode || (targetLang === "zh" ? "zh-CN" : "en-US");
      rec.interimResults = Boolean(typeof onInterim === "function");
      rec.maxAlternatives = 1;
      var finished = false;
      var latestText = "";

      rec.onresult = function (e) {
        var finalText = "";
        var interimText = "";
        if (e.results) {
          for (var i = 0; i < e.results.length; i++) {
            var res = e.results[i];
            if (!res || !res[0]) continue;
            var chunk = String(res[0].transcript || "").trim();
            if (res.isFinal) finalText += (finalText ? " " : "") + chunk;
            else interimText += (interimText ? " " : "") + chunk;
          }
        }
        latestText = (finalText || interimText).trim();
        if (interimText && typeof onInterim === "function") {
          onInterim(latestText);
        }
        if (finalText) {
          if (activeRecognition === rec) activeRecognition = null;
          finished = true;
          if (typeof onFinal === "function") onFinal(finalText);
        }
      };
      rec.onerror = function (e) {
        if (activeRecognition === rec) activeRecognition = null;
        if (!finished) {
          finished = true;
          if (typeof onError === "function") onError(e && e.error ? e.error : "error");
        }
      };
      rec.onend = function () {
        if (activeRecognition === rec) activeRecognition = null;
        if (!finished) {
          finished = true;
          if (latestText && typeof onFinal === "function") onFinal(latestText);
          else if (typeof onError === "function") onError("no-speech");
        }
      };
      rec.start();
      return rec;
    } catch (e) {
      activeRecognition = null;
      if (typeof onError === "function") onError("error");
      return null;
    }
  }

  window.LINGO_AUDIO = {
    playCorrect: playCorrect,
    playWrong: playWrong,
    playComplete: playComplete,
    playPop: playPop,
    playFireworkBurst: playFireworkBurst,
    playPartyPop: playPartyPop,
    playSplat: playSplat,
    playBoing: playBoing,
    speakEnglish: speakEnglish,
    speakChinese: speakChinese,
    speakThai: speakThai,
    speakEnglishThenThai: speakEnglishThenThai,
    speakSequence: speakSequence,
    isTtsAvailable: isTtsAvailable,
    isChineseText: isChineseText,
    stopSpeaking: stopSpeaking,
    setSoundEnabled: setSoundEnabled,
    isSoundEnabled: isSoundEnabled,
    setBaklaeVoiceEnabled: setBaklaeVoiceEnabled,
    isBaklaeVoiceEnabled: isBaklaeVoiceEnabled,
    setPreferredThaiVoice: setPreferredThaiVoice,
    setSpeechSpeed: setSpeechSpeed,
    getSpeechSpeed: getSpeechSpeed,
    setVoiceGender: setVoiceGender,
    getVoiceGender: getVoiceGender,
    setTargetLang: setTargetLang,
    getTargetLang: getTargetLang,
    setCharacterName: setCharacterName,
    getActiveThaiVoiceInfo: getActiveThaiVoiceInfo,
    isSpeechRecognitionSupported: isSpeechRecognitionSupported,
    listenEnglishSpeech: listenEnglishSpeech,
    listenSpeech: listenSpeech,
    stopListening: stopListening
  };
})();
