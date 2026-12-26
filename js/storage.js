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

  function gradeMetaOf(gradeCode) {
    if (global.AppCurriculum) {
      return global.AppCurriculum.getGradeMeta(gradeCode);
    }
    const fallback = {
      g3: { code: 'g3', label: '초등 3학년', defaultAvatar: '🌷', focus: '그림·이모지 듣기 · 파닉스 · 생활 표현 · 스티커' },
      g5: { code: 'g5', label: '초등 5학년', defaultAvatar: '🌿', focus: '교과 영단어 플래시카드 · 문장 배열 · 짧은 리딩' },
      m2: { code: 'm2', label: '중학 2학년', defaultAvatar: '🚀', focus: '문법·숙어 1분 퀴즈 · 자동 오답노트 · 실전 독해' }
    };
    return fallback[gradeCode === 'g8' ? 'm2' : gradeCode] || fallback.g3;
  }

  function createDefaultProfile(id, config) {
    const gradeCode = config.grade || (id === 'g8' ? 'm2' : id);
    const gm = gradeMetaOf(gradeCode);
    return {
      id,
      grade: gm.code,
      gradeLabel: config.gradeLabel || gm.label,
      displayName: config.displayName || gm.label,
      avatar: config.avatar || gm.defaultAvatar,
      avatarImage: config.avatarImage || null, // 내 사진 캐릭터화 DataURL
      focusText: config.focusText || gm.focus,
      textbook: config.textbook || 'common',   // 학교 교과서 출판사
      dailyGoalXp: Number(config.dailyGoalXp) || 30,
      dailyGoalChosen: Boolean(config.dailyGoalChosen),
      points: Number(config.points) || 0,      // 누적 학습 포인트 (캐릭터 꾸미기 상점용)
      dailyPoints: {},                         // { 'YYYY-MM-DD': number } 당일 획득 포인트
      totalXp: 0,
      dailyXp: {},
      streak: 0,
      bestStreak: 0,
      lastStudiedDate: null,
      studiedDates: [],
      frozenDates: [],
      freezes: 2,
      maxFreezes: 2,
      hearts: 5,
      maxHearts: 5,
      completedStages: [],
      stageStars: {},
      stickers: [],
      badges: [],
      bestCombo: 0,
      totalCorrect: 0,
      extraSessions: 0,
      masteredWords: [],
      wrongNotes: [],
      cheersReceived: 0,
      lastVisitDate: null,
      pin: config.pin || null,
      profileStyle: {
        frame: 'frame_basic',
        banner: 'banner_basic',
        title: 'title_sprout',
        charm: 'charm_none'
      },
      ownedCosmetics: [
        'av_tulip', 'av_sprout', 'av_rocket', 'av_cat', 'av_dog',
        'frame_basic', 'banner_basic', 'title_sprout', 'title_explorer', 'charm_none'
      ],
      seenCosmetics: []
    };
  }

  function createDefaultState() {
    return {
      version: 3,
      soundEnabled: true,
      activeProfileId: null,
      autoLoginProfileId: null,
      profileOrder: ['g3', 'g5', 'g8'],
      profiles: {
        g3: createDefaultProfile('g3', { grade: 'g3', displayName: '피치', avatar: '🌷' }),
        g5: createDefaultProfile('g5', { grade: 'g5', displayName: '민트', avatar: '🌿' }),
        g8: createDefaultProfile('g8', { grade: 'm2', displayName: '로키', avatar: '🚀' })
      }
    };
  }

  function normalizeProfile(id, raw) {
    const gradeCode = (raw && raw.grade) || (id === 'g8' ? 'm2' : (id === 'g3' || id === 'g5' ? id : 'g3'));
    const base = createDefaultProfile(id, { grade: gradeCode, displayName: (raw && raw.displayName) || id });
    const merged = {
      ...base,
      ...(raw || {}),
      id,
      grade: gradeCode,
      profileStyle: {
        ...base.profileStyle,
        ...((raw && raw.profileStyle) || {})
      },
      ownedCosmetics: Array.isArray(raw && raw.ownedCosmetics)
        ? Array.from(new Set([...base.ownedCosmetics, ...raw.ownedCosmetics]))
        : base.ownedCosmetics
    };
    // 기존에 쌓은 XP가 있지만 points가 아직 0인 기존 사용자 보정
    if (typeof (raw && raw.points) !== 'number' && merged.totalXp > 0) {
      merged.points = merged.totalXp * 2;
    }
    if (!merged.dailyPoints || typeof merged.dailyPoints !== 'object') {
      merged.dailyPoints = {};
    }
    // 기본 학년명('초3','초5','중2')만 남아있던 기존 프로필을 귀여운 캐릭터 이름으로 자동 전환
    const legacyNames = { '초3': '피치', '초5': '민트', '중2': '로키' };
    if (legacyNames[merged.displayName]) {
      merged.displayName = legacyNames[merged.displayName];
    }
    const gm = gradeMetaOf(merged.grade);
    merged.gradeLabel = gm.label;
    merged.focusText = gm.focus;
    return merged;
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
      const rawProfiles = (parsed && parsed.profiles) || {};
      const profiles = {};

      Object.keys(rawProfiles).forEach((pid) => {
        profiles[pid] = normalizeProfile(pid, rawProfiles[pid]);
      });
      if (Object.keys(profiles).length === 0) {
        return defaults;
      }

      const order = Array.isArray(parsed.profileOrder)
        ? parsed.profileOrder.filter((id) => Boolean(profiles[id]))
        : Object.keys(profiles);
      Object.keys(profiles).forEach((id) => {
        if (!order.includes(id)) order.push(id);
      });

      return {
        ...defaults,
        ...parsed,
        version: 3,
        profileOrder: order,
        profiles
      };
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

  function getAllProfiles() {
    return state.profileOrder
      .map((id) => state.profiles[id])
      .filter(Boolean);
  }

  function getProfile(profileId) {
    return state.profiles[profileId];
  }

  function createProfile(options) {
    const id = 'u_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5);
    const p = createDefaultProfile(id, {
      grade: options.grade || 'g3',
      displayName: String(options.displayName || '새 친구').trim().slice(0, 12),
      avatar: options.avatar,
      avatarImage: options.avatarImage || null,
      textbook: options.textbook || 'common',
      dailyGoalXp: Number(options.dailyGoalXp) || 30,
      dailyGoalChosen: true,
      pin: options.pin || null,
      points: 30 // 첫 가입 환영 보너스 포인트!
    });
    state.profiles[id] = p;
    state.profileOrder.push(id);
    saveState(state);
    return p;
  }

  function deleteProfile(profileId) {
    if (!state.profiles[profileId] || state.profileOrder.length <= 1) return false;
    delete state.profiles[profileId];
    state.profileOrder = state.profileOrder.filter((id) => id !== profileId);
    if (state.autoLoginProfileId === profileId) state.autoLoginProfileId = null;
    if (state.activeProfileId === profileId) state.activeProfileId = null;
    saveState(state);
    return true;
  }

  function updateProfileSettings(profileId, patch) {
    const p = getProfile(profileId);
    if (!p || !patch) return;
    if (patch.displayName) {
      const trimmed = String(patch.displayName).trim().slice(0, 12);
      if (trimmed) p.displayName = trimmed;
    }
    if (patch.grade) {
      const gm = gradeMetaOf(patch.grade);
      p.grade = gm.code;
      p.gradeLabel = gm.label;
      p.focusText = gm.focus;
    }
    if (patch.textbook) {
      p.textbook = patch.textbook;
    }
    if (patch.dailyGoalXp) {
      p.dailyGoalXp = Number(patch.dailyGoalXp);
      p.dailyGoalChosen = true;
    }
    if (patch.avatarImage !== undefined) {
      p.avatarImage = patch.avatarImage;
    }
    saveState(state);
  }

  function getTodayXp(profileId) {
    const p = getProfile(profileId);
    if (!p) return 0;
    const today = getTodayStr();
    return (p.dailyXp && p.dailyXp[today]) || 0;
  }

  function getTodayPoints(profileId) {
    const p = getProfile(profileId);
    if (!p) return 0;
    const today = getTodayStr();
    return (p.dailyPoints && p.dailyPoints[today]) || 0;
  }

  function addDailyPoints(p, pts) {
    const today = getTodayStr();
    if (!p.dailyPoints) p.dailyPoints = {};
    p.dailyPoints[today] = (p.dailyPoints[today] || 0) + Math.max(0, Number(pts) || 0);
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
    if (state.autoLoginProfileId === profileId) state.autoLoginProfileId = null;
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
    updateProfileSettings(profileId, { displayName: newName });
  }

  function updateProfileStyle(profileId, patch) {
    const p = getProfile(profileId);
    if (!p || !patch) return;
    if (patch.avatar) {
      p.avatar = patch.avatar;
      if (patch.clearPhoto) p.avatarImage = null;
    }
    if (patch.avatarImage !== undefined) {
      p.avatarImage = patch.avatarImage;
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

  function purchaseCosmetic(profileId, itemId, price) {
    const p = getProfile(profileId);
    if (!p) return { ok: false, reason: 'no_profile' };
    if (!Array.isArray(p.ownedCosmetics)) p.ownedCosmetics = [];
    if (p.ownedCosmetics.includes(itemId)) {
      return { ok: true, alreadyOwned: true, pointsLeft: p.points };
    }
    const cost = Math.max(0, Number(price) || 0);
    if ((p.points || 0) < cost) {
      return { ok: false, reason: 'not_enough_points', need: cost - (p.points || 0) };
    }
    p.points -= cost;
    p.ownedCosmetics.push(itemId);
    saveState(state);
    return { ok: true, pointsLeft: p.points };
  }

  function checkStreakOnVisit(profileId) {
    const p = getProfile(profileId);
    if (!p) return { usedFreezes: 0, streakProtected: false, streakReset: false };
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
      missedDays.forEach((dStr) => p.frozenDates.push(dStr));
      p.freezes -= missedDays.length;
      p.lastVisitDate = today;
      result.usedFreezes = missedDays.length;
      result.streakProtected = true;
      saveState(state);
      return result;
    }

    p.streak = 0;
    p.lastVisitDate = today;
    result.streakReset = true;
    saveState(state);
    return result;
  }

  /**
   * XP 적립과 동시에 학습 포인트(🪙 P) 자동 적립! (1 XP = 2 포인트 + 목표 달성 보너스 50P)
   */
  function addXp(profileId, amount, options = {}) {
    const p = getProfile(profileId);
    if (!p) return { todayXp: 0, totalXp: 0, pointsGained: 0, streak: 0, goalJustReached: false, newBadges: [] };
    const today = getTodayStr();
    const prevTodayXp = (p.dailyXp && p.dailyXp[today]) || 0;
    const addVal = Math.max(0, Number(amount) || 0);

    p.totalXp += addVal;
    p.dailyXp[today] = prevTodayXp + addVal;

    let pointsGained = options.points !== undefined ? Number(options.points) : addVal * 2;
    if (options.correctCount) p.totalCorrect += options.correctCount;
    if (options.combo && options.combo > p.bestCombo) p.bestCombo = options.combo;
    if (options.combo && options.combo >= 3) pointsGained += 5;

    if (!p.studiedDates.includes(today)) {
      p.studiedDates.push(today);
      if (p.lastStudiedDate) {
        const gap = diffDays(p.lastStudiedDate, today);
        if (gap === 1) {
          p.streak += 1;
        } else if (gap > 1) {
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
      if (p.streak > p.bestStreak) p.bestStreak = p.streak;
    }

    const goalJustReached = prevTodayXp < p.dailyGoalXp && p.dailyXp[today] >= p.dailyGoalXp;
    if (goalJustReached) {
      pointsGained += 50; // 오늘의 목표 달성 보너스 +50 P!
    }
    p.points = (p.points || 0) + pointsGained;
    addDailyPoints(p, pointsGained);

    const newBadges = evaluateBadges(p);
    saveState(state);

    return {
      todayXp: p.dailyXp[today],
      totalXp: p.totalXp,
      points: p.points,
      pointsGained,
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

    // 단계 클리어 성과 보너스 포인트
    const stageBonusPoints = stars === 3 ? 30 : 20;
    p.points = (p.points || 0) + stageBonusPoints;
    addDailyPoints(p, stageBonusPoints);

    let earnedSticker = null;
    const gm = gradeMetaOf(p.grade);
    if (gm.band === 'junior' && global.AppBadges && global.AppBadges.stickers) {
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
    return { stars, earnedSticker, stageBonusPoints, newBadges };
  }

  function recordExtraSession(profileId) {
    const p = getProfile(profileId);
    if (!p) return;
    p.extraSessions = (p.extraSessions || 0) + 1;
    p.points = (p.points || 0) + 25;
    addDailyPoints(p, 25);
    evaluateBadges(p);
    saveState(state);
    return 25;
  }

  function loseHeart(profileId) {
    const p = getProfile(profileId);
    if (p && p.hearts > 0) {
      p.hearts -= 1;
      saveState(state);
    }
    return p ? p.hearts : 0;
  }

  function recoverHeart(profileId, count = 1) {
    const p = getProfile(profileId);
    if (!p) return { hearts: 5, gained: 0 };
    const before = p.hearts;
    p.hearts = Math.min(p.maxHearts, p.hearts + count);
    saveState(state);
    return { hearts: p.hearts, gained: p.hearts - before };
  }

  function markMasteredWord(profileId, word) {
    const p = getProfile(profileId);
    if (p && !p.masteredWords.includes(word)) {
      p.masteredWords.push(word);
      evaluateBadges(p);
      saveState(state);
    }
  }

  function recordWrongNote(profileId, item) {
    const p = getProfile(profileId);
    if (!p) return;
    const existing = p.wrongNotes.find((n) => n.id === item.id);
    const now = getTodayStr();
    if (existing) {
      existing.wrongCount += 1;
      existing.resolved = false;
      existing.lastWrongAt = now;
      if (item.translation) existing.translation = item.translation;
      if (item.tip) existing.tip = item.tip;
      if (item.wrongTrap) existing.wrongTrap = item.wrongTrap;
    } else {
      p.wrongNotes.unshift({
        id: item.id,
        category: item.category || '핵심 복습',
        question: item.question || item.situation || '',
        passage: item.passage || '',
        choices: item.choices,
        answerIndex: item.answerIndex,
        translation: item.translation || '',
        explanation: item.explanation || '',
        tip: item.tip || '',
        wrongTrap: item.wrongTrap || '',
        wrongCount: 1,
        resolved: false,
        lastWrongAt: now
      });
    }
    saveState(state);
  }

  function resolveWrongNote(profileId, itemId) {
    const p = getProfile(profileId);
    if (!p) return;
    const note = p.wrongNotes.find((n) => n.id === itemId);
    if (note) {
      note.resolved = true;
      p.points = (p.points || 0) + 15;
      addDailyPoints(p, 15);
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
      reviewer: resolvedNotes >= 1 || p.masteredWords.length >= 5 || p.stickers.length >= 3 || (p.extraSessions || 0) >= 1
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
    if (!parsed || !parsed.profiles) {
      throw new Error('올바른 백업 파일이 아닙니다.');
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    state = loadState();
    return state;
  }

  global.AppStorage = {
    getTodayStr,
    getState,
    getAllProfiles,
    getProfile,
    createProfile,
    deleteProfile,
    updateProfileSettings,
    getTodayXp,
    getTodayPoints,
    setSoundEnabled,
    setProfilePin,
    verifyProfilePin,
    resetProfilePin,
    setAutoLogin,
    clearAutoLogin,
    getAutoLoginProfileId,
    renameProfile,
    updateProfileStyle,
    purchaseCosmetic,
    checkStreakOnVisit,
    addXp,
    completeStage,
    recordExtraSession,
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
