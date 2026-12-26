(function (global) {
  let ctx = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function isEnabled() {
    return !global.AppStorage || global.AppStorage.getState().soundEnabled !== false;
  }

  function playNote(freq, startOffset, duration, type = 'triangle', gainPeak = 0.16) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + startOffset;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function tap() {
    if (!isEnabled()) return;
    playNote(520, 0, 0.06, 'sine', 0.07);
  }

  function correct() {
    if (!isEnabled()) return;
    playNote(523.25, 0, 0.14, 'triangle', 0.16);    // C5
    playNote(659.25, 0.09, 0.22, 'triangle', 0.18); // E5
  }

  function combo(count) {
    if (!isEnabled()) return;
    const notes = count >= 5
      ? [523.25, 659.25, 783.99, 1046.5]
      : [523.25, 659.25, 783.99];
    notes.forEach((n, idx) => {
      playNote(n, idx * 0.075, 0.2, 'triangle', 0.16);
    });
  }

  function wrong() {
    if (!isEnabled()) return;
    // 부드럽고 따뜻하게 알려주는 낮은 두 음 (놀라지 않게)
    playNote(311.13, 0, 0.16, 'sine', 0.12);
    playNote(261.63, 0.11, 0.22, 'sine', 0.11);
  }

  function heart() {
    if (!isEnabled()) return;
    playNote(587.33, 0, 0.13, 'sine', 0.14);
    playNote(880.0, 0.1, 0.24, 'triangle', 0.15);
  }

  function complete() {
    if (!isEnabled()) return;
    const fanfare = [523.25, 659.25, 783.99, 1046.5];
    fanfare.forEach((n, idx) => {
      playNote(n, idx * 0.09, 0.28, 'triangle', 0.17);
    });
  }

  global.AppSound = {
    tap,
    correct,
    combo,
    wrong,
    heart,
    complete
  };
})(window);
