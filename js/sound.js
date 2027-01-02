// Web Audio API sound effects + Web Speech API Verbal Crisis Dispatch Narration

window.SoundFX = (() => {
  let ctx = null;
  let muted = false;
  let voiceEnabled = true;
  let preferredVoice = null;

  function getCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = 'triangle', volume = 0.08, delay = 0) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Pick a crisp English narrator voice if available
  function pickVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    preferredVoice =
      voices.find(v => /en[-_]US/i.test(v.lang) && /Samantha|Daniel|Alex|Google US English|Aaron|Karen/i.test(v.name)) ||
      voices.find(v => /en[-_](US|GB)/i.test(v.lang)) ||
      voices.find(v => /^en/i.test(v.lang)) ||
      voices[0];
    return preferredVoice;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = pickVoice;
    pickVoice();
  }

  function stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  function speakCrisis(mission, onStateChange) {
    if (!mission || muted || !voiceEnabled) return false;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;

    stopSpeech();

    // Subtle S.H.I.E.L.D. comm-link alert chime right before speech
    tone(660, 0.08, 'sine', 0.05, 0);
    tone(880, 0.11, 'sine', 0.05, 0.08);

    const prefix = mission.isBoss
      ? `Omega Boss Alert, Level ${mission.level}.`
      : `Crisis Alert, Level ${mission.level}.`;
    const text = `${prefix} ${mission.title}, at ${mission.location}. Threat: ${mission.villain}. ${mission.briefing}`;

    try {
      const utter = new SpeechSynthesisUtterance(text);
      const v = preferredVoice || pickVoice();
      if (v) utter.voice = v;
      utter.lang = 'en-US';
      utter.rate = 1.03;
      utter.pitch = 0.96;
      utter.volume = 0.95;
      utter.onstart = () => { if (onStateChange) onStateChange(true); };
      utter.onend = () => { if (onStateChange) onStateChange(false); };
      utter.onerror = () => { if (onStateChange) onStateChange(false); };
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      if (onStateChange) onStateChange(false);
      return false;
    }
  }

  function isSpeaking() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
    return window.speechSynthesis.speaking;
  }

  return {
    isMuted: () => muted,
    isVoiceEnabled: () => voiceEnabled && !muted,
    toggleMute: () => {
      muted = !muted;
      if (muted) stopSpeech();
      return muted;
    },
    toggleVoice: () => {
      voiceEnabled = !voiceEnabled;
      if (!voiceEnabled) stopSpeech();
      return voiceEnabled;
    },
    speakCrisis,
    stopSpeech,
    isSpeaking,
    select: () => tone(520, 0.08, 'triangle', 0.06),
    deselect: () => tone(340, 0.07, 'triangle', 0.05),
    deploy: () => {
      stopSpeech();
      tone(220, 0.12, 'sawtooth', 0.06, 0);
      tone(330, 0.14, 'sawtooth', 0.06, 0.07);
      tone(440, 0.18, 'triangle', 0.08, 0.14);
    },
    winDim: () => {
      tone(587, 0.1, 'triangle', 0.08, 0);
      tone(880, 0.16, 'triangle', 0.08, 0.08);
    },
    loseDim: () => {
      tone(220, 0.14, 'sawtooth', 0.07, 0);
      tone(155, 0.22, 'sawtooth', 0.07, 0.1);
    },
    victory: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.22, 'triangle', 0.09, i * 0.08));
    },
    pyrrhic: () => {
      [440, 523.25, 392].forEach((f, i) => tone(f, 0.22, 'triangle', 0.08, i * 0.1));
    },
    defeat: () => {
      [311, 277, 233, 185].forEach((f, i) => tone(f, 0.25, 'sawtooth', 0.08, i * 0.11));
    },
    recruit: () => {
      [440, 554.37, 659.25, 880].forEach((f, i) => tone(f, 0.18, 'sine', 0.08, i * 0.06));
    }
  };
})();
