(function (global) {
  let cachedVoices = [];

  function loadVoices() {
    if (!('speechSynthesis' in window)) return [];
    cachedVoices = window.speechSynthesis.getVoices() || [];
    return cachedVoices;
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickEnglishVoice() {
    const voices = cachedVoices.length ? cachedVoices : loadVoices();
    if (!voices.length) return null;
    const preferred = [
      (v) => v.lang === 'en-US' && /Google|Samantha|Aria|Jenny|Natural/i.test(v.name),
      (v) => v.lang === 'en-US',
      (v) => /^en[-_]/i.test(v.lang)
    ];
    for (const test of preferred) {
      const found = voices.find(test);
      if (found) return found;
    }
    return null;
  }

  function speak(text, options = {}) {
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      if (global.AppFeedback) {
        global.AppFeedback.showToast('이 기기에서는 음성 듣기 기능을 지원하지 않아요.');
      }
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = options.lang || 'en-US';
      utter.rate = options.slow ? 0.68 : (options.rate || 0.94);
      utter.pitch = options.pitch || 1.02;
      const voice = pickEnglishVoice();
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
    } catch (err) {
      console.warn('TTS error:', err);
    }
  }

  function stop() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  global.AppSpeech = {
    speak,
    stop
  };
})(window);
