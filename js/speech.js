(function (global) {
  let cachedVoices = [];
  let activeUtterance = null;
  let playbackSessionId = 0;
  let speakingState = false;
  const mp3Cache = new Map();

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
   * 긴 지문을 문장 단위(최대 ~135자)로 쪼개서 지문 듣기가 끊기지 않고 끝까지 재생되도록 분할
   */
  function splitIntoChunks(text) {
    const normalized = String(text || '').replace(/\s+/g, ' ').trim();
    if (!normalized) return [];
    const rawSentences = normalized.match(/[^.!?]+[.!?]*/g) || [normalized];
    const chunks = [];
    rawSentences.forEach((s) => {
      const trimmed = s.trim();
      if (!trimmed) return;
      if (trimmed.length <= 135) {
        chunks.push(trimmed);
      } else {
        // 쉼표나 공백 기준으로 한 번 더 자연스럽게 나누기
        const parts = trimmed.split(/(?<=,)\s+/);
        let buf = '';
        parts.forEach((p) => {
          if ((buf + ' ' + p).trim().length <= 135) {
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

  function applyAudioSpeed(audio, slow) {
    // 체감되도록 확실히 느리게(0.58배속) + 음정 유지
    audio.playbackRate = slow ? 0.58 : 1.0;
    try {
      audio.preservesPitch = true;
      audio.mozPreservesPitch = true;
      audio.webkitPreservesPitch = true;
    } catch (e) {}
  }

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

        const p = sharedAudio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => finish(false));
        }
        startTimeout = setTimeout(() => {
          if (!started) finish(false);
        }, 3800);
      } catch (e) {
        finish(false);
      }
    });
  }

  function speakChunkWithSynth(chunk, slow, sessionId) {
    return new Promise((resolve) => {
      const hasSynth = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
      const voices = hasSynth ? (cachedVoices.length ? cachedVoices : loadVoices()) : [];
      if (!hasSynth || voices.length === 0 || sessionId !== playbackSessionId) {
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
        // 느리게 듣기가 확연히 체감되도록 0.48배속 적용
        utter.rate = slow ? 0.48 : 0.96;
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
        }, 750);
      } catch (e) {
        finish(false);
      }
    });
  }

  async function speakChunkFallback(chunk, slow, sessionId) {
    if (sessionId !== playbackSessionId) return false;
    const single = extractSingleWord(chunk);

    if (single) {
      const dictUrl = await resolveDictionaryMp3(single);
      if (dictUrl && (await playUrlUntilEnded(dictUrl, slow, sessionId))) {
        return true;
      }
    }

    const youdaoUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(chunk)}&type=2`;
    if (await playUrlUntilEnded(youdaoUrl, slow, sessionId)) return true;

    const googleUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=en&q=${encodeURIComponent(chunk)}`;
    if (await playUrlUntilEnded(googleUrl, slow, sessionId)) return true;

    return false;
  }

  function delay(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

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
        slow ? '🐢 지문을 천천히 문장별로 읽어 드려요...' : '🔊 지문을 처음부터 끝까지 읽어 드려요...',
        1800
      );
    }

    let anySuccess = false;
    for (let i = 0; i < chunks.length; i++) {
      if (mySession !== playbackSessionId) break;
      const chunk = chunks[i];

      let ok = await speakChunkWithSynth(chunk, slow, mySession);
      if (!ok && mySession === playbackSessionId) {
        ok = await speakChunkFallback(chunk, slow, mySession);
      }
      if (ok) anySuccess = true;

      if (mySession !== playbackSessionId) break;
      if (i + 1 < chunks.length) {
        await delay(slow ? 480 : 240);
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
