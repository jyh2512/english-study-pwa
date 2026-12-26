(function (global) {
  let cachedVoices = [];
  let activeUtterance = null;
  let fallbackTimer = null;
  const mp3Cache = new Map();

  // iOS Safari 등 모바일 브라우저에서 사용자 제스처 유지용 공용 Audio 객체
  const sharedAudio = new Audio();
  sharedAudio.preload = 'auto';

  function loadVoices() {
    if (!('speechSynthesis' in window)) return [];
    try {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    } catch (e) {
      cachedVoices = [];
    }
    return cachedVoices;
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  function pickEnglishVoice() {
    const voices = cachedVoices.length ? cachedVoices : loadVoices();
    if (!voices.length) return null;
    const checks = [
      (v) => v.lang === 'en-US' && v.localService && /Samantha|Alex|Google US English|Aria|Jenny|Daniel/i.test(v.name),
      (v) => v.lang === 'en-US' && v.localService,
      (v) => v.lang === 'en-US',
      (v) => /^en[-_]/i.test(v.lang) && v.localService,
      (v) => /^en[-_]/i.test(v.lang)
    ];
    for (const fn of checks) {
      const found = voices.find(fn);
      if (found) return found;
    }
    return null;
  }

  function stopAudio() {
    clearTimeout(fallbackTimer);
    try {
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch (e) {}
  }

  function stop() {
    stopAudio();
    if ('speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch (e) {}
    }
    activeUtterance = null;
  }

  function extractSingleWord(text) {
    const cleaned = String(text || '').trim().replace(/[.!?,;:'"]/g, '');
    return /^[a-zA-Z]+$/.test(cleaned) ? cleaned.toLowerCase() : null;
  }

  async function resolveDictionaryMp3(word) {
    if (!word) return null;
    if (mp3Cache.has(word)) return mp3Cache.get(word);
    try {
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
      if (!res.ok) {
        mp3Cache.set(word, null);
        return null;
      }
      const data = await res.json();
      let found = null;
      if (Array.isArray(data)) {
        for (const entry of data) {
          if (!Array.isArray(entry.phonetics)) continue;
          const us = entry.phonetics.find((p) => p.audio && /us\.mp3/i.test(p.audio));
          const any = entry.phonetics.find((p) => p.audio && p.audio.length > 0);
          found = (us && us.audio) || (any && any.audio) || null;
          if (found) break;
        }
      }
      if (found && found.startsWith('//')) found = 'https:' + found;
      mp3Cache.set(word, found);
      return found;
    } catch (e) {
      return null;
    }
  }

  function prefetchWord(word) {
    const single = extractSingleWord(word);
    if (single && !mp3Cache.has(single)) {
      resolveDictionaryMp3(single);
    }
  }

  function playUrl(url, slow) {
    return new Promise((resolve) => {
      if (!url) {
        resolve(false);
        return;
      }
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        sharedAudio.onplaying = null;
        sharedAudio.onerror = null;
        resolve(ok);
      };

      try {
        sharedAudio.pause();
        sharedAudio.src = url;
        sharedAudio.playbackRate = slow ? 0.78 : 1.0;
        sharedAudio.onplaying = () => done(true);
        sharedAudio.onerror = () => done(false);
        const p = sharedAudio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => done(true)).catch(() => done(false));
        }
        setTimeout(() => done(false), 3500);
      } catch (e) {
        done(false);
      }
    });
  }

  async function playWebAudioFallback(phrase, slow) {
    const single = extractSingleWord(phrase);

    // 1순위: 단일 단어는 원어민 사전 MP3 재생
    if (single) {
      const dictUrl = await resolveDictionaryMp3(single);
      if (dictUrl) {
        const ok = await playUrl(dictUrl, slow);
        if (ok) return true;
      }
    }

    // 2순위: 문장/표현용 미국식 영어 스트림 MP3
    const youdaoUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(phrase)}&type=2`;
    if (await playUrl(youdaoUrl, slow)) return true;

    // 3순위: 보조 TTS 스트림
    const googleUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=en&q=${encodeURIComponent(phrase)}`;
    if (await playUrl(googleUrl, slow)) return true;

    return false;
  }

  function speak(text, options = {}) {
    const phrase = String(text || '').trim();
    if (!phrase) return;

    const slow = Boolean(options.slow);
    stopAudio();

    const hasSynth = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
    const voices = hasSynth ? (cachedVoices.length ? cachedVoices : loadVoices()) : [];
    const synthUsable = hasSynth && voices.length > 0;

    // 브라우저 내장 음성이 없거나 지원되지 않는 환경(웹뷰/일부 모바일)은 즉시 온라인 MP3 발음 재생
    if (!synthUsable) {
      playWebAudioFallback(phrase, slow).then((ok) => {
        if (!ok && global.AppFeedback) {
          global.AppFeedback.showToast('기기 소리(무음 해제)와 인터넷 연결을 확인해 주세요 🔊', 2800);
        }
      });
      return;
    }

    const synth = window.speechSynthesis;
    let started = false;
    let fallbackTriggered = false;

    const triggerFallback = () => {
      if (fallbackTriggered || started) return;
      fallbackTriggered = true;
      playWebAudioFallback(phrase, slow).then((ok) => {
        if (!ok && global.AppFeedback) {
          global.AppFeedback.showToast('기기 소리(무음 해제)를 확인해 주세요 🔊', 2600);
        }
      });
    };

    const runSpeak = () => {
      try {
        if (synth.paused) synth.resume();
        const utter = new SpeechSynthesisUtterance(phrase);
        utter.lang = options.lang || 'en-US';
        utter.rate = slow ? 0.68 : (options.rate || 0.92);
        utter.pitch = options.pitch || 1.0;
        utter.volume = 1.0;

        const voice = pickEnglishVoice();
        if (voice) utter.voice = voice;

        activeUtterance = utter;

        utter.onstart = () => {
          started = true;
          clearTimeout(fallbackTimer);
        };
        utter.onend = () => {
          clearTimeout(fallbackTimer);
          if (activeUtterance === utter) activeUtterance = null;
        };
        utter.onerror = () => {
          clearTimeout(fallbackTimer);
          if (activeUtterance === utter) activeUtterance = null;
          triggerFallback();
        };

        synth.speak(utter);

        clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(() => {
          if (!started && !synth.speaking) {
            triggerFallback();
          }
        }, 600);
      } catch (err) {
        triggerFallback();
      }
    };

    if (synth.speaking || synth.pending) {
      try {
        synth.cancel();
      } catch (e) {}
      setTimeout(runSpeak, 60);
    } else {
      runSpeak();
    }
  }

  global.AppSpeech = {
    speak,
    stop,
    prefetchWord
  };
})(window);
