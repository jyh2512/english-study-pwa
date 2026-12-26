(function (global) {
  let cachedVoices = [];
  let activeUtterance = null;
  let playbackSessionId = 0;
  let speakingState = false;
  const mp3Cache = new Map();

  // 공용 Audio 객체 (referrer 없이 Google TTS / 원어민 사전 MP3 안정 재생)
  const sharedAudio = new Audio();
  sharedAudio.preload = 'auto';
  try {
    sharedAudio.setAttribute('referrerpolicy', 'no-referrer');
  } catch (e) {}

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

  function stop() {
    playbackSessionId += 1;
    speakingState = false;
    try {
      sharedAudio.onplaying = null;
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch (e) {}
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

  /**
   * 긴 지문을 자연스러운 문장 단위(최대 150자)로 분할하여 끊김 없이 끝까지 재생
   */
  function splitIntoChunks(text) {
    const normalized = String(text || '')
      .replace(/[—–]/g, ', ')
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
    if (!normalized) return [];

    const rawSentences = normalized.match(/[^.!?]+[.!?]*/g) || [normalized];
    const chunks = [];
    rawSentences.forEach((s) => {
      const trimmed = s.trim();
      if (!trimmed) return;
      if (trimmed.length <= 150) {
        chunks.push(trimmed);
      } else {
        const parts = trimmed.split(/(?<=,)\s+/);
        let buf = '';
        parts.forEach((p) => {
          if ((buf + ' ' + p).trim().length <= 150) {
            buf = (buf + ' ' + p).trim();
          } else {
            if (buf) chunks.push(buf);
            buf = p.trim();
          }
        });
        if (buf) chunks.push(buf);
      }
    });
    return chunks;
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

  function buildGoogleTtsUrl(chunk) {
    return `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=en&q=${encodeURIComponent(chunk)}`;
  }

  function applyAudioSpeed(audio, slow) {
    audio.playbackRate = slow ? 0.6 : 1.0;
    try {
      audio.preservesPitch = true;
      audio.mozPreservesPitch = true;
      audio.webkitPreservesPitch = true;
    } catch (e) {}
  }

  /**
   * 사용자 클릭과 동시에 동기적으로 play()를 시작하여 iOS Safari / 모바일 크롬 자동재생 차단 방지
   */
  function playUrlUntilEnded(url, slow, sessionId) {
    return new Promise((resolve) => {
      if (!url || sessionId !== playbackSessionId) {
        resolve(false);
        return;
      }
      let settled = false;
      let started = false;
      let startTimeout = null;

      const finish = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(startTimeout);
        sharedAudio.onplaying = null;
        sharedAudio.onended = null;
        sharedAudio.onerror = null;
        resolve(ok);
      };

      try {
        sharedAudio.pause();
        sharedAudio.src = url;
        applyAudioSpeed(sharedAudio, slow);

        sharedAudio.onplaying = () => {
          started = true;
          clearTimeout(startTimeout);
        };
        sharedAudio.onended = () => finish(true);
        sharedAudio.onerror = () => finish(false);

        const playPromise = sharedAudio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => finish(false));
        }
        startTimeout = setTimeout(() => {
          if (!started) finish(false);
        }, 5000);
      } catch (e) {
        finish(false);
      }
    });
  }

  function speakChunkWithSynth(chunk, slow, sessionId) {
    return new Promise((resolve) => {
      const hasSynth = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
      if (!hasSynth || sessionId !== playbackSessionId) {
        resolve(false);
        return;
      }

      const synth = window.speechSynthesis;
      let settled = false;
      let started = false;
      let startGuard = null;

      const finish = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(startGuard);
        resolve(ok);
      };

      try {
        if (synth.paused) synth.resume();
        const utter = new SpeechSynthesisUtterance(chunk);
        utter.lang = 'en-US';
        utter.rate = slow ? 0.48 : 0.95;
        utter.pitch = 1.0;
        utter.volume = 1.0;
        const voice = pickEnglishVoice();
        if (voice) utter.voice = voice;

        activeUtterance = utter;

        utter.onstart = () => {
          started = true;
          clearTimeout(startGuard);
        };
        utter.onend = () => {
          if (activeUtterance === utter) activeUtterance = null;
          finish(true);
        };
        utter.onerror = () => {
          if (activeUtterance === utter) activeUtterance = null;
          finish(false);
        };

        synth.speak(utter);

        startGuard = setTimeout(() => {
          if (!started && !synth.speaking) {
            finish(false);
          }
        }, 900);
      } catch (e) {
        finish(false);
      }
    });
  }

  function delay(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  /**
   * 온라인 우선 원어민/Google TTS MP3 동기 시작 -> 오프라인 시 브라우저 내장 speechSynthesis 폴백
   * (중2 긴 지문, 문장, 단어, 느리게 듣기 모두 iOS/Android/PC에서 확실히 재생)
   */
  async function speak(text, options = {}) {
    const phrase = String(text || '').trim();
    if (!phrase) return;

    const slow = Boolean(options.slow);
    const chunks = splitIntoChunks(phrase);
    if (!chunks.length) return;

    stop();
    const mySession = playbackSessionId;
    speakingState = true;

    if (chunks.length > 1 && global.AppFeedback) {
      global.AppFeedback.showToast(
        slow ? `🐢 지문을 천천히 읽어 드려요 (총 ${chunks.length}문장)` : `🔊 지문을 처음부터 끝까지 읽어 드려요 (총 ${chunks.length}문장)`,
        2000
      );
    }

    let anySuccess = false;

    for (let i = 0; i < chunks.length; i++) {
      if (mySession !== playbackSessionId) break;
      const chunk = chunks[i];
      const single = extractSingleWord(chunk);

      // 1) 이미 캐시된 원어민 사전 MP3가 있으면 동기 재생 (단일 단어 최고 음질)
      let ok = false;
      if (single && mp3Cache.get(single)) {
        ok = await playUrlUntilEnded(mp3Cache.get(single), slow, mySession);
      }

      // 2) Google US English TTS MP3 (동기 play 시작 -> 모바일 지문 듣기 100% 안정!)
      if (!ok && mySession === playbackSessionId && navigator.onLine !== false) {
        const gUrl = buildGoogleTtsUrl(chunk);
        ok = await playUrlUntilEnded(gUrl, slow, mySession);
      }

      // 3) 오프라인이거나 네트워크 차단 시 브라우저 내장 speechSynthesis 폴백
      if (!ok && mySession === playbackSessionId) {
        ok = await speakChunkWithSynth(chunk, slow, mySession);
      }

      if (ok) anySuccess = true;
      if (mySession !== playbackSessionId) break;

      if (i + 1 < chunks.length) {
        await delay(slow ? 460 : 220);
      }
    }

    if (mySession === playbackSessionId) {
      speakingState = false;
      if (!anySuccess && global.AppFeedback) {
        global.AppFeedback.showToast('기기 소리(무음 해제)와 인터넷 연결을 확인해 주세요 🔊', 2800);
      }
    }
  }

  function isSpeaking() {
    return speakingState;
  }

  global.AppSpeech = {
    speak,
    stop,
    prefetchWord,
    isSpeaking
  };
})(window);
