// Lightweight Web Audio API sound effects (zero external audio files required)

window.SoundFX = (() => {
  let ctx = null;
  let muted = false;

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

  return {
    isMuted: () => muted,
    toggleMute: () => { muted = !muted; return muted; },
    select: () => tone(520, 0.08, 'triangle', 0.06),
    deselect: () => tone(340, 0.07, 'triangle', 0.05),
    deploy: () => {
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
