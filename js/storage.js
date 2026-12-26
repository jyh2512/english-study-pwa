(function (global) {
  const STORAGE_KEY = 'family_english_pwa_v2';

  function getTodayStr(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseDateStr(str) {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function diffDays(fromStr, toStr) {
    const a = parseDateStr(fromStr);
    const b = parseDateStr(toStr);
    return Math.round((b - a) / (1000 * 60 * 60 * 24));
  }

  function addDaysStr(baseStr, delta) {
    const d = parseDateStr(baseStr);
    d.setDate(d.getDate() + delta);
    return getTodayStr(d);
  }

  function createDefaultProfile(id, config) {
    return {
      id,
      gradeLabel: config.gradeLabel,
      displayName: config.displayName,
      avatar: config.avatar,
      focusText: config.focusText,
      dailyGoalXp: 30,
      totalXp: 0,
      dailyXp: {},          // { 'YYYY-MM-DD': number }
      streak: 0,
      bestStreak: 0,
      lastStudiedDate: null,
      studiedDates: [],     // ['YYYY-MM-DD']
      frozenDates: [],      // ['YYYY-MM-DD']
      freezes: 2,           // 무료 휴식권 2개 기본 지급
      maxFreezes: 2,
      hearts: 5,
      maxHearts: 5,
      completedStages: [],  // [stageId, ...]
      stageStars: {},       // { stageId: 1..3 }
      stickers: [],         // 초3 스티커 ID 목록
      badges: [],           // 획득 배지 ID 목록
      bestCombo: 0,
      totalCorrect: 0,
      masteredWords: [],    // 초5 '알아요' 단어
      wrongNotes: [],       // 중2 오답노트 [{ id, category, question, choices, answerIndex, explanation, wrongCount, resolved, lastWrongAt }]
      cheersReceived: 0,
      lastVisitDate: null,
      pin: null,             // 개인 4자리 로그인 비밀번호
      profileStyle: {
        frame: 'frame_basic',
        banner: 'banner_basic',
        title: 'title_sprout',
        charm: 'charm_none'
      },
      seenCosmetics: []      // 이미 알림 확인한 해금 꾸미기 아이템 ID
    };
  }

  function createDefaultState() {
    return {
      version: 2,
      soundEnabled: true,
      activeProfileId: null,
      autoLoginProfileId: null,
      profiles: {
        g3: createDefaultProfile('g3', {
          gradeLabel: '초등 3학년',
          displayName: '초3',
          avatar: '🌷',
          focusText: '그림·음성 단어 · 파닉스 짝맞추기 · 생활 표현 · 스티커'
        }),
        g5: createDefaultProfile('g5', {
          gradeLabel: '초등 5학년',
          displayName: '초5',
          avatar: '🌿',
          focusText: '교과 영단어 플래시카드 · 문장 배열 · 짧은 리딩'
        }),
        g8: createDefaultProfile('g8', {
          gradeLabel: '중학 2학년',
          displayName: '중2',
          avatar: '🚀',
          focusText: '문법·숙어 1분 퀴즈 · 자동 오답노트 · 실전 독해'
        })
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = createDefaultState();
        saveState(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      const defaults = createDefaultState();
      const merged = {
        ...defaults,
        ...parsed,
        profiles: {
          g3: {
            ...defaults.profiles.g3,
            ...(parsed.profiles && parsed.profiles.g3),
            profileStyle: {
              ...defaults.profiles.g3.profileStyle,
              ...(parsed.profiles && parsed.profiles.g3 && parsed.profiles.g3.profileStyle)
            }
          },
          g5: {
            ...defaults.profiles.g5,
            ...(parsed.profiles && parsed.profiles.g5),
            profileStyle: {
              ...defaults.profiles.g5.profileStyle,
              ...(parsed.profiles && parsed.profiles.g5 && parsed.profiles.g5.profileStyle)
            }
          },
          g8: {
            ...defaults.profiles.g8,
            ...(parsed.profiles && parsed.profiles.g8),
            profileStyle: {
              ...defaults.profiles.g8.profileStyle,
              ...(parsed.profiles && parsed.profiles.g8 && parsed.profiles.g8.profileStyle)
            }
          }
        }
      };
      return merged;
    } catch (err) {
      console.warn('Storage load error, resetting:', err);
      return createDefaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('Storage save error:', err);
    }
  }

  let state = loadState();

  function getState() {
    return state;
  }

  function getProfile(profileId) {
    return state.profiles[profileId];
  }

  function getTodayXp(profileId) {
    const p = getProfile(profileId);
    const today = getTodayStr();
    return (p.dailyXp && p.dailyXp[today]) || 0;
  }

  function setSoundEnabled(enabled) {
    state.soundEnabled = Boolean(enabled);
    saveState(state);
  }

  function setProfilePin(profileId, pin) {
    const p = getProfile(profileId);
    if (!p) return;
    p.pin = String(pin || '').trim();
    saveState(state);
  }

  function verifyProfilePin(profileId, pin) {
    const p = getProfile(profileId);
    if (!p || !p.pin) return false;
    return p.pin === String(pin || '').trim();
  }

  function resetProfilePin(profileId) {
    const p = getProfile(profileId);
    if (!p) return;
    p.pin = null;
    if (state.autoLoginProfileId === profileId) {
      state.autoLoginProfileId = null;
    }
    saveState(state);
  }

  function setAutoLogin(profileId) {
    state.autoLoginProfileId = profileId || null;
    saveState(state);
  }

  function clearAutoLogin() {
    state.autoLoginProfileId = null;
    saveState(state);
  }

  function getAutoLoginProfileId() {
    const id = state.autoLoginProfileId;
    return id && state.profiles[id] ? id : null;
  }

  function renameProfile(profileId, newName) {
    const p = getProfile(profileId);
    if (!p) return;
    const trimmed = String(newName || '').trim().slice(0, 12);
    if (trimmed) {
      p.displayName = trimmed;
      saveState(state);
    }
  }

  function updateProfileStyle(profileId, patch) {
    const p = getProfile(profileId);
    if (!p || !patch) return;
    if (patch.avatar) {
      p.avatar = patch.avatar;
    }
    p.profileStyle = {
      ...(p.profileStyle || {}),
      ...(patch.frame ? { frame: patch.frame } : {}),
      ...(patch.banner ? { banner: patch.banner } : {}),
      ...(patch.title ? { title: patch.title } : {}),
      ...(patch.charm ? { charm: patch.charm } : {})
    };
    saveState(state);
  }

  function collectNewCosmetics(profileId) {
    const p = getProfile(profileId);
    if (!p || !global.AppCosmetics) return [];
    const seen = new Set(p.seenCosmetics || []);
    const all = global.AppCosmetics.getAllItems();
    const newlyUnlocked = [];
    all.forEach((item) => {
      if (item.unlock && item.unlock.type !== 'free' && global.AppCosmetics.isUnlocked(p, item)) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          newlyUnlocked.push(item);
        }
      }
    });
    if (newlyUnlocked.length > 0) {
      p.seenCosmetics = Array.from(seen);
      saveState(state);
    }
    return newlyUnlocked;
  }

  /**
   * 프로필 접속 시 연속 학습일(Streak) 및 휴식권(Freeze) 자동 점검
   */
  function checkStreakOnVisit(profileId) {
    const p = getProfile(profileId);
    const today = getTodayStr();
    const result = { usedFreezes: 0, streakProtected: false, streakReset: false };

    if (!p.lastStudiedDate || p.streak <= 0) {
      p.lastVisitDate = today;
      saveState(state);
      return result;
    }

    const gap = diffDays(p.lastStudiedDate, today);
    if (gap <= 1) {
      p.lastVisitDate = today;
      saveState(state);
      return result;
    }

    // 하루 이상 건너뛴 경우 (gap - 1 일이 비어 있음)
    const missedDays = [];
    for (let i = 1; i < gap; i++) {
      const dStr = addDaysStr(p.lastStudiedDate, i);
      if (!p.frozenDates.includes(dStr) && !p.studiedDates.includes(dStr)) {
        missedDays.push(dStr);
      }
    }

    if (missedDays.length === 0) {
      p.lastVisitDate = today;
      saveState(state);
      return result;
    }

    if (p.freezes >= missedDays.length) {
      missedDays.forEach((dStr) => {
        p.frozenDates.push(dStr);
      });
      p.freezes -= missedDays.length;
      p.lastVisitDate = today;
      result.usedFreezes = missedDays.length;
      result.streakProtected = true;
      saveState(state);
      return result;
    }

    // 휴식권이 부족한 경우 부드럽게 리셋
    p.streak = 0;
    p.lastVisitDate = today;
    result.streakReset = true;
    saveState(state);
    return result;
  }

  function addXp(profileId, amount, options = {}) {
    const p = getProfile(profileId);
    const today = getTodayStr();
    const prevTodayXp = p.dailyXp[today] || 0;
    const addVal = Math.max(0, Number(amount) || 0);

    p.totalXp += addVal;
    p.dailyXp[today] = prevTodayXp + addVal;

    if (options.correctCount) {
      p.totalCorrect += options.correctCount;
    }
    if (options.combo && options.combo > p.bestCombo) {
      p.bestCombo = options.combo;
    }

    // 오늘 첫 학습 기록이면 연속 학습일 갱신
    if (!p.studiedDates.includes(today)) {
      p.studiedDates.push(today);
      if (p.lastStudiedDate) {
        const gap = diffDays(p.lastStudiedDate, today);
        if (gap === 1) {
          p.streak += 1;
        } else if (gap > 1) {
          // 사이 날짜가 모두 frozenDates로 보호되었는지 확인
          let allCovered = true;
          for (let i = 1; i < gap; i++) {
            const dStr = addDaysStr(p.lastStudiedDate, i);
            if (!p.frozenDates.includes(dStr)) {
              allCovered = false;
              break;
            }
          }
          p.streak = allCovered ? p.streak + 1 : 1;
        } else if (p.streak === 0) {
          p.streak = 1;
        }
      } else {
        p.streak = 1;
      }
      p.lastStudiedDate = today;
      if (p.streak > p.bestStreak) {
        p.bestStreak = p.streak;
      }
    }

    const goalJustReached = prevTodayXp < p.dailyGoalXp && p.dailyXp[today] >= p.dailyGoalXp;
    const newBadges = evaluateBadges(p);
    saveState(state);

    return {
      todayXp: p.dailyXp[today],
      totalXp: p.totalXp,
      streak: p.streak,
      goalJustReached,
      newBadges
    };
  }

  function completeStage(profileId, stageId, accuracy) {
    const p = getProfile(profileId);
    if (!p.completedStages.includes(stageId)) {
      p.completedStages.push(stageId);
    }
    const stars = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : 1;
    p.stageStars[stageId] = Math.max(p.stageStars[stageId] || 0, stars);

    let earnedSticker = null;
    if (profileId === 'g3' && global.AppBadges && global.AppBadges.stickers) {
      const unowned = global.AppBadges.stickers.filter((s) => !p.stickers.includes(s.id));
      if (unowned.length > 0) {
        earnedSticker = unowned[0];
        p.stickers.push(earnedSticker.id);
      } else {
        const pool = global.AppBadges.stickers;
        earnedSticker = pool[p.completedStages.length % pool.length];
      }
    }

    const newBadges = evaluateBadges(p);
    saveState(state);
    return { stars, earnedSticker, newBadges };
  }

  function loseHeart(profileId) {
    const p = getProfile(profileId);
    if (p.hearts > 0) {
      p.hearts -= 1;
      saveState(state);
    }
    return p.hearts;
  }

  function recoverHeart(profileId, count = 1) {
    const p = getProfile(profileId);
    const before = p.hearts;
    p.hearts = Math.min(p.maxHearts, p.hearts + count);
    saveState(state);
    return { hearts: p.hearts, gained: p.hearts - before };
  }

  function markMasteredWord(profileId, word) {
    const p = getProfile(profileId);
    if (!p.masteredWords.includes(word)) {
      p.masteredWords.push(word);
      evaluateBadges(p);
      saveState(state);
    }
  }

  function recordWrongNote(profileId, item) {
    const p = getProfile(profileId);
    const existing = p.wrongNotes.find((n) => n.id === item.id);
    const now = getTodayStr();
    if (existing) {
      existing.wrongCount += 1;
      existing.resolved = false;
      existing.lastWrongAt = now;
    } else {
      p.wrongNotes.unshift({
        id: item.id,
        category: item.category || '문법·숙어',
        question: item.question,
        passage: item.passage || '',
        choices: item.choices,
        answerIndex: item.answerIndex,
        explanation: item.explanation || '',
        wrongCount: 1,
        resolved: false,
        lastWrongAt: now
      });
    }
    saveState(state);
  }

  function resolveWrongNote(profileId, itemId) {
    const p = getProfile(profileId);
    const note = p.wrongNotes.find((n) => n.id === itemId);
    if (note) {
      note.resolved = true;
      evaluateBadges(p);
      saveState(state);
    }
  }

  function sendCheer(targetProfileId) {
    const p = getProfile(targetProfileId);
    if (!p) return 0;
    p.cheersReceived = (p.cheersReceived || 0) + 1;
    saveState(state);
    return p.cheersReceived;
  }

  function getRecent7Days(profileId) {
    const p = getProfile(profileId);
    const today = new Date();
    const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = getTodayStr(d);
      days.push({
        dateStr,
        label: dayNames[d.getDay()],
        isToday: i === 0,
        xp: (p.dailyXp && p.dailyXp[dateStr]) || 0,
        studied: p.studiedDates.includes(dateStr),
        frozen: p.frozenDates.includes(dateStr)
      });
    }
    return days;
  }

  function evaluateBadges(p) {
    if (!global.AppBadges || !global.AppBadges.badges) return [];
    const newlyUnlocked = [];
    const today = getTodayStr();
    const todayXp = (p.dailyXp && p.dailyXp[today]) || 0;
    const resolvedNotes = (p.wrongNotes || []).filter((n) => n.resolved).length;

    const checks = {
      first_step: p.completedStages.length >= 1,
      daily_goal: todayXp >= p.dailyGoalXp,
      combo_3: p.bestCombo >= 3,
      streak_3: p.bestStreak >= 3,
      xp_100: p.totalXp >= 100,
      stage_3: p.completedStages.length >= 3,
      all_clear: p.completedStages.length >= 6,
      reviewer: resolvedNotes >= 1 || p.masteredWords.length >= 5 || p.stickers.length >= 3
    };

    global.AppBadges.badges.forEach((b) => {
      if (checks[b.id] && !p.badges.includes(b.id)) {
        p.badges.push(b.id);
        newlyUnlocked.push(b);
      }
    });

    return newlyUnlocked;
  }

  function exportJson() {
    return JSON.stringify(state, null, 2);
  }

  function importJson(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || !parsed.profiles || !parsed.profiles.g3) {
      throw new Error('올바른 백업 파일이 아닙니다.');
    }
    state = parsed;
    saveState(state);
    return state;
  }

  global.AppStorage = {
    getTodayStr,
    getState,
    getProfile,
    getTodayXp,
    setSoundEnabled,
    setProfilePin,
    verifyProfilePin,
    resetProfilePin,
    setAutoLogin,
    clearAutoLogin,
    getAutoLoginProfileId,
    renameProfile,
    updateProfileStyle,
    collectNewCosmetics,
    checkStreakOnVisit,
    addXp,
    completeStage,
    loseHeart,
    recoverHeart,
    markMasteredWord,
    recordWrongNote,
    resolveWrongNote,
    sendCheer,
    getRecent7Days,
    exportJson,
    importJson
  };
})(window);
