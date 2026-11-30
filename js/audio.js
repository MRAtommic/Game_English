(function () {
  var audioCtx = null;
  var soundEnabled = true;
  var baklaeVoiceEnabled = true;
  var preferredThaiVoiceURI = "";
  var cachedVoices = [];
  var speakTimer = null;
  var activeUtterance = null;
  var speakingResetTimer = null;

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

  function playCorrect() {
    playTone(523.25, 0.14, "triangle", 0, 0.14);
    playTone(659.25, 0.22, "triangle", 0.09, 0.15);
  }

  function playWrong() {
    playTone(260, 0.15, "sine", 0, 0.12);
    playTone(210, 0.22, "sine", 0.11, 0.12);
  }

  function playComplete() {
    playTone(523.25, 0.14, "triangle", 0, 0.14);
    playTone(659.25, 0.14, "triangle", 0.1, 0.14);
    playTone(783.99, 0.16, "triangle", 0.2, 0.14);
    playTone(1046.5, 0.34, "triangle", 0.32, 0.15);
  }

  function playPop() {
    playTone(440, 0.06, "sine", 0, 0.07);
  }

  function scoreThaiVoice(voice) {
    var name = (voice.name || "").toLowerCase();
    var score = 0;
    if (name.indexOf("natural") !== -1 || name.indexOf("neural") !== -1) score += 100;
    if (name.indexOf("online") !== -1) score += 40;
    if (name.indexOf("google") !== -1) score += 80;
    if (name.indexOf("niwat") !== -1) score += 35; // เสียงผู้ชายไทย (เหมาะกับบักแหล่)
    if (name.indexOf("premwadee") !== -1) score += 15;
    if (name.indexOf("achara") !== -1) score += 10;
    if (!voice.localService) score += 20;
    return score;
  }

  function scoreEnglishVoice(voice) {
    var lang = (voice.lang || "").toLowerCase();
    var name = (voice.name || "").toLowerCase();
    var score = 0;
    if (lang === "en-us") score += 30;
    if (name.indexOf("natural") !== -1 || name.indexOf("neural") !== -1) score += 100;
    if (name.indexOf("online") !== -1) score += 40;
    if (name.indexOf("google") !== -1) score += 70;
    if (!voice.localService) score += 20;
    return score;
  }

  function getThaiVoices() {
    var voices = loadVoices().filter(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf("th") === 0;
    });
    voices.sort(function (a, b) {
      return scoreThaiVoice(b) - scoreThaiVoice(a);
    });
    return voices;
  }

  function pickBestThaiVoice() {
    var thaiVoices = getThaiVoices();
    if (!thaiVoices.length) return null;
    if (preferredThaiVoiceURI) {
      var custom = thaiVoices.find(function (v) {
        return v.voiceURI === preferredThaiVoiceURI;
      });
      if (custom) return custom;
    }
    return thaiVoices[0];
  }

  function pickBestEnglishVoice() {
    var enVoices = loadVoices().filter(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf("en") === 0;
    });
    if (!enVoices.length) return null;
    enVoices.sort(function (a, b) {
      return scoreEnglishVoice(b) - scoreEnglishVoice(a);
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
      .replace(/["'“”‘’()]/g, " ")
      .replace(/\n+/g, " , ")
      .replace(/[•·]/g, " , ")
      .replace(/—/g, " , ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function splitThaiChunks(text) {
    var cleaned = cleanThaiSpeechText(text);
    if (!cleaned) return [];
    var parts = cleaned.replace(/([!?,.])\s+/g, "$1|").split("|");
    return parts
      .map(function (p) {
        return p.replace(/^[,.\s]+|[,.\s]+$/g, "").trim();
      })
      .filter(Boolean);
  }

  function speakEnglish(text, slow) {
    if (typeof window.onLingoEnglishSpoken === "function") {
      window.onLingoEnglishSpoken();
    }
    if (!("speechSynthesis" in window) || !text) return;
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }
    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = slow ? 0.62 : 0.94;
      utter.pitch = 1;
      utter.volume = 1;
      var voice = pickBestEnglishVoice();
      if (voice) utter.voice = voice;
      activeUtterance = utter;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // Ignore speech errors
    }
  }

  function speakThai(text, delayMs, force) {
    if (!("speechSynthesis" in window) || !text) return;
    if (!force && (!soundEnabled || !baklaeVoiceEnabled)) return;
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }

    var cleaned = cleanThaiSpeechText(text);
    if (!cleaned) return;

    function doSpeak() {
      try {
        window.speechSynthesis.cancel();
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        var voice = pickBestThaiVoice();
        var natural = isVoiceNatural(voice);
        var utter = new SpeechSynthesisUtterance(cleaned);
        utter.lang = "th-TH";
        utter.volume = 1;
        if (voice) utter.voice = voice;
        utter.rate = natural ? 1.0 : 1.04;
        utter.pitch = natural ? 1.0 : 0.98;
        utter.onstart = function () {
          notifySpeaking(true);
        };
        utter.onend = function () {
          notifySpeaking(false);
        };
        utter.onerror = function () {
          notifySpeaking(false);
        };
        activeUtterance = utter;
        notifySpeaking(true);
        speakingResetTimer = setTimeout(function () {
          notifySpeaking(false);
        }, Math.min(9000, Math.max(2200, cleaned.length * 85)));
        window.speechSynthesis.speak(utter);
      } catch (e) {
        notifySpeaking(false);
      }
    }

    if (typeof delayMs === "number" && delayMs > 0) {
      speakTimer = setTimeout(doSpeak, delayMs);
    } else {
      doSpeak();
    }
  }

  function stopSpeaking() {
    notifySpeaking(false);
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

  function getActiveThaiVoiceInfo() {
    var voice = pickBestThaiVoice();
    return {
      name: voice ? voice.name : "ไม่พบเสียงภาษาไทยในเบราว์เซอร์",
      uri: voice ? voice.voiceURI : "",
      isNatural: isVoiceNatural(voice),
      allVoices: getThaiVoices()
    };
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
      stopSpeaking();
      var rec = new SR();
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      var finished = false;

      rec.onresult = function (e) {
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
        if (!finished && onError) {
          finished = true;
          onError(e && e.error ? e.error : "error");
        }
      };
      rec.onend = function () {
        if (!finished && onError) {
          finished = true;
          onError("no-speech");
        }
      };
      rec.start();
      return rec;
    } catch (e) {
      if (onError) onError("error");
      return null;
    }
  }

  window.LINGO_AUDIO = {
    playCorrect: playCorrect,
    playWrong: playWrong,
    playComplete: playComplete,
    playPop: playPop,
    speakEnglish: speakEnglish,
    speakThai: speakThai,
    stopSpeaking: stopSpeaking,
    setSoundEnabled: setSoundEnabled,
    isSoundEnabled: isSoundEnabled,
    setBaklaeVoiceEnabled: setBaklaeVoiceEnabled,
    isBaklaeVoiceEnabled: isBaklaeVoiceEnabled,
    setPreferredThaiVoice: setPreferredThaiVoice,
    getActiveThaiVoiceInfo: getActiveThaiVoiceInfo,
    isSpeechRecognitionSupported: isSpeechRecognitionSupported,
    listenEnglishSpeech: listenEnglishSpeech
  };
})();
