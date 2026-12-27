(function (global) {
  const STORAGE_KEY = 'family_english_pwa_v2';

  const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

  function getKstNowParts(dateObj) {
    const ms = (dateObj ? dateObj.getTime() : Date.now()) + KST_OFFSET_MS;
    const d = new Date(ms);
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      day: d.getUTCDate(),
      dayOfWeek: d.getUTCDay(),
      hours: d.getUTCHours(),
      minutes: d.getUTCMinutes(),
      seconds: d.getUTCSeconds()
    };
  }

  function getTodayStr(dateObj) {
    const p = getKstNowParts(dateObj);
    const m = String(p.month).padStart(2, '0');
    const day = String(p.day).padStart(2, '0');
    return `${p.year}-${m}-${day}`;
  }

  function parseDateStrUtc(str) {
    const [y, m, d] = String(str || '').split('-').map(Number);
    return Date.UTC(y || 1970, (m || 1) - 1, d || 1);
  }

  function diffDays(fromStr, toStr) {
    return Math.round((parseDateStrUtc(toStr) - parseDateStrUtc(fromStr)) / (1000 * 60 * 60 * 24));
  }

  function addDaysStr(baseStr, delta) {
    const ms = parseDateStrUtc(baseStr) + delta * 24 * 60 * 60 * 1000;
    const d = new Date(ms);
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getMsUntilKstMidnight(dateObj) {
    const nowMs = dateObj ? dateObj.getTime() : Date.now();
    const kstMs = nowMs + KST_OFFSET_MS;
    const dayMs = 24 * 60 * 60 * 1000;
    const msIntoDay = ((kstMs % dayMs) + dayMs) % dayMs;
    return dayMs - msIntoDay;
  }

  function formatKstDateLabel(dateStr) {
    const str = dateStr || getTodayStr();
    const ms = parseDateStrUtc(str);
    const d = new Date(ms);
    const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
    return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 (${dayNames[d.getUTCDay()]})`;
  }

  function formatTimeUntilKstMidnight(dateObj) {
    const ms = Math.max(0, getMsUntilKstMidnight(dateObj));
    const totalMin = Math.ceil(ms / 60000);
    const hrs = Math.floor(totalMin / 60);
    const mins = totalMin % 60;
    if (hrs <= 0) return `${mins}분`;
    if (mins === 0) return `${hrs}시간`;
    return `${hrs}시간 ${mins}분`;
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
    const today = getTodayStr();
    return {
      id,
      grade: gm.code,
      gradeLabel: config.gradeLabel || gm.label,
      displayName: config.displayName || '내 캐릭터',
      avatar: config.avatar || '🐣',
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
      courseStartDate: config.courseStartDate || today,
      dailyProgress: null,
      dailyHistory: {},
      completedDailyDates: [],
      dailyProgressByGrade: {},
      dailyHistoryByGrade: {},
      completedDailyDatesByGrade: {},
      textbookByGrade: { [gm.code]: config.textbook || 'common' },
      pin: config.pin || null,
      profileStyle: {
        frame: 'frame_basic',
        banner: 'banner_basic',
        title: 'title_sprout',
        charm: 'charm_none'
      },
      ownedCosmetics: [
        'av_chick', 'av_cat', 'av_dog', 'av_bear', 'av_penguin', 'av_tulip', 'av_sprout', 'av_rocket',
        'frame_basic', 'banner_basic', 'title_sprout', 'title_explorer', 'charm_none'
      ],
      seenCosmetics: []
    };
  }

  function createDefaultState() {
    return {
      version: 5,
      soundEnabled: true,
      activeProfileId: null,
      autoLoginProfileId: null,
      lastProfileId: null,
      profileOrder: [],
      profiles: {},
      mergedProfileIds: [],
      syncedPeers: [] // 다른 기기에서 진도 공유 링크로 추가된 실제 친구/가족 당일 진도
    };
  }

  function normalizeDisplayNameKey(name) {
    return String(name || '').trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function inferEarliestStudyDate(raw) {
    const candidates = [];
    if (raw && typeof raw.courseStartDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.courseStartDate)) {
      candidates.push(raw.courseStartDate);
    }
    if (raw && Array.isArray(raw.studiedDates)) {
      raw.studiedDates.forEach((d) => {
        if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) candidates.push(d);
      });
    }
    if (raw && typeof raw.lastStudiedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastStudiedDate)) {
      candidates.push(raw.lastStudiedDate);
    }
    if (raw && typeof raw.lastVisitDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastVisitDate)) {
      candidates.push(raw.lastVisitDate);
    }
    if (raw && raw.dailyXp && typeof raw.dailyXp === 'object') {
      Object.keys(raw.dailyXp).forEach((d) => {
        if (/^\d{4}-\d{2}-\d{2}$/.test(d) && Number(raw.dailyXp[d]) > 0) candidates.push(d);
      });
    }
    if (candidates.length === 0) return getTodayStr();
    candidates.sort();
    return candidates[0];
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
    merged.courseStartDate = inferEarliestStudyDate(raw);
    if (!merged.dailyHistory || typeof merged.dailyHistory !== 'object') {
      merged.dailyHistory = {};
    }
    if (!Array.isArray(merged.completedDailyDates)) {
      merged.completedDailyDates = [];
    }
    if (!merged.dailyProgressByGrade || typeof merged.dailyProgressByGrade !== 'object') {
      merged.dailyProgressByGrade = {};
    }
    if (merged.dailyProgress && merged.dailyProgress.grade && !merged.dailyProgressByGrade[merged.dailyProgress.grade]) {
      merged.dailyProgressByGrade[merged.dailyProgress.grade] = merged.dailyProgress;
    }
    if (!merged.dailyHistoryByGrade || typeof merged.dailyHistoryByGrade !== 'object') {
      merged.dailyHistoryByGrade = {};
    }
    if (!merged.dailyHistoryByGrade[merged.grade] && Object.keys(merged.dailyHistory).length > 0) {
      merged.dailyHistoryByGrade[merged.grade] = { ...merged.dailyHistory };
    }
    if (!merged.completedDailyDatesByGrade || typeof merged.completedDailyDatesByGrade !== 'object') {
      merged.completedDailyDatesByGrade = {};
    }
    if (!Array.isArray(merged.completedDailyDatesByGrade[merged.grade]) && merged.completedDailyDates.length > 0) {
      merged.completedDailyDatesByGrade[merged.grade] = merged.completedDailyDates.slice();
    }
    if (!merged.textbookByGrade || typeof merged.textbookByGrade !== 'object') {
      merged.textbookByGrade = {};
    }
    if (!merged.textbookByGrade[merged.grade]) {
      merged.textbookByGrade[merged.grade] = merged.textbook || 'common';
    }
    const gm = gradeMetaOf(merged.grade);
    merged.gradeLabel = gm.label;
    merged.focusText = gm.focus;
    return merged;
  }

  function mergeProfileDataInto(primary, secondary) {
    if (!primary || !secondary || primary.id === secondary.id) return primary;

    primary.totalXp = (Number(primary.totalXp) || 0) + (Number(secondary.totalXp) || 0);
    primary.points = (Number(primary.points) || 0) + (Number(secondary.points) || 0);
    primary.totalCorrect = (Number(primary.totalCorrect) || 0) + (Number(secondary.totalCorrect) || 0);
    primary.extraSessions = (Number(primary.extraSessions) || 0) + (Number(secondary.extraSessions) || 0);
    primary.bestCombo = Math.max(Number(primary.bestCombo) || 0, Number(secondary.bestCombo) || 0);
    primary.streak = Math.max(Number(primary.streak) || 0, Number(secondary.streak) || 0);
    primary.bestStreak = Math.max(Number(primary.bestStreak) || 0, Number(secondary.bestStreak) || 0, primary.streak);
    primary.cheersReceived = Math.max(Number(primary.cheersReceived) || 0, Number(secondary.cheersReceived) || 0);
    primary.freezes = Math.min(primary.maxFreezes || 2, Math.max(Number(primary.freezes) || 0, Number(secondary.freezes) || 0));
    primary.hearts = Math.min(primary.maxHearts || 5, Math.max(Number(primary.hearts) || 0, Number(secondary.hearts) || 0));

    // 날짜별 XP / 포인트 합산
    if (!primary.dailyXp) primary.dailyXp = {};
    Object.keys(secondary.dailyXp || {}).forEach((d) => {
      primary.dailyXp[d] = (Number(primary.dailyXp[d]) || 0) + (Number(secondary.dailyXp[d]) || 0);
    });
    if (!primary.dailyPoints) primary.dailyPoints = {};
    Object.keys(secondary.dailyPoints || {}).forEach((d) => {
      primary.dailyPoints[d] = (Number(primary.dailyPoints[d]) || 0) + (Number(secondary.dailyPoints[d]) || 0);
    });

    // 배열 합집합 (모든 학년 완료 단계·스티커·배지·꾸미기 아이템 보존)
    primary.completedStages = Array.from(new Set([...(primary.completedStages || []), ...(secondary.completedStages || [])]));
    primary.studiedDates = Array.from(new Set([...(primary.studiedDates || []), ...(secondary.studiedDates || [])])).sort();
    primary.frozenDates = Array.from(new Set([...(primary.frozenDates || []), ...(secondary.frozenDates || [])])).sort();
    primary.stickers = Array.from(new Set([...(primary.stickers || []), ...(secondary.stickers || [])]));
    primary.badges = Array.from(new Set([...(primary.badges || []), ...(secondary.badges || [])]));
    primary.masteredWords = Array.from(new Set([...(primary.masteredWords || []), ...(secondary.masteredWords || [])]));
    primary.ownedCosmetics = Array.from(new Set([...(primary.ownedCosmetics || []), ...(secondary.ownedCosmetics || [])]));
    primary.seenCosmetics = Array.from(new Set([...(primary.seenCosmetics || []), ...(secondary.seenCosmetics || [])]));
    primary.completedDailyDates = Array.from(new Set([...(primary.completedDailyDates || []), ...(secondary.completedDailyDates || [])]));

    // 단계별 별점 최대값
    if (!primary.stageStars) primary.stageStars = {};
    Object.keys(secondary.stageStars || {}).forEach((sid) => {
      primary.stageStars[sid] = Math.max(Number(primary.stageStars[sid]) || 0, Number(secondary.stageStars[sid]) || 0);
    });

    // 학년별 데일리 진도·이력·교과서 병합
    if (!primary.dailyProgressByGrade) primary.dailyProgressByGrade = {};
    Object.keys(secondary.dailyProgressByGrade || {}).forEach((g) => {
      if (!primary.dailyProgressByGrade[g]) {
        primary.dailyProgressByGrade[g] = secondary.dailyProgressByGrade[g];
      }
    });
    if (!primary.dailyHistoryByGrade) primary.dailyHistoryByGrade = {};
    Object.keys(secondary.dailyHistoryByGrade || {}).forEach((g) => {
      primary.dailyHistoryByGrade[g] = {
        ...(secondary.dailyHistoryByGrade[g] || {}),
        ...(primary.dailyHistoryByGrade[g] || {})
      };
    });
    if (!primary.completedDailyDatesByGrade) primary.completedDailyDatesByGrade = {};
    Object.keys(secondary.completedDailyDatesByGrade || {}).forEach((g) => {
      primary.completedDailyDatesByGrade[g] = Array.from(new Set([
        ...(primary.completedDailyDatesByGrade[g] || []),
        ...(secondary.completedDailyDatesByGrade[g] || [])
      ]));
    });
    if (!primary.textbookByGrade) primary.textbookByGrade = {};
    Object.keys(secondary.textbookByGrade || {}).forEach((g) => {
      if (!primary.textbookByGrade[g]) {
        primary.textbookByGrade[g] = secondary.textbookByGrade[g];
      }
    });
    if (secondary.grade && !primary.textbookByGrade[secondary.grade]) {
      primary.textbookByGrade[secondary.grade] = secondary.textbook || 'common';
    }

    // 오답노트 병합 (중복 ID 제거)
    const noteMap = new Map();
    (primary.wrongNotes || []).forEach((n) => { if (n && n.id) noteMap.set(n.id, { ...n }); });
    (secondary.wrongNotes || []).forEach((n) => {
      if (!n || !n.id) return;
      const ex = noteMap.get(n.id);
      if (ex) {
        ex.wrongCount = (Number(ex.wrongCount) || 0) + (Number(n.wrongCount) || 0);
        ex.resolved = Boolean(ex.resolved && n.resolved);
        if (n.lastWrongAt && (!ex.lastWrongAt || n.lastWrongAt > ex.lastWrongAt)) {
          ex.lastWrongAt = n.lastWrongAt;
        }
      } else {
        noteMap.set(n.id, { ...n });
      }
    });
    primary.wrongNotes = Array.from(noteMap.values());

    // 날짜 메타 보정
    if (secondary.courseStartDate && (!primary.courseStartDate || secondary.courseStartDate < primary.courseStartDate)) {
      primary.courseStartDate = secondary.courseStartDate;
    }
    if (secondary.lastStudiedDate && (!primary.lastStudiedDate || secondary.lastStudiedDate > primary.lastStudiedDate)) {
      primary.lastStudiedDate = secondary.lastStudiedDate;
    }
    if (secondary.lastVisitDate && (!primary.lastVisitDate || secondary.lastVisitDate > primary.lastVisitDate)) {
      primary.lastVisitDate = secondary.lastVisitDate;
    }

    if (!primary.pin && secondary.pin) primary.pin = secondary.pin;
    if (!primary.avatarImage && secondary.avatarImage) primary.avatarImage = secondary.avatarImage;
    return primary;
  }

  let autoMergedCountOnLoad = 0;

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
      const presetDummyIds = new Set(['g3', 'g5', 'g8']);
      const dummyNames = new Set(['피치', '민트', '로키', '초3', '초5', '중2']);

      Object.keys(rawProfiles).forEach((pid) => {
        const rawP = rawProfiles[pid];
        if (!rawP) return;
        // 한 번도 로그인(비밀번호 설정)하거나 공부하지 않은 가상 기본 계정은 자동 제거
        const isUnusedPreset = presetDummyIds.has(pid) && !rawP.pin && (Number(rawP.totalXp) || 0) === 0;
        const isUnclaimedDummy = presetDummyIds.has(pid) && !rawP.pin && dummyNames.has(rawP.displayName);
        if (isUnusedPreset || isUnclaimedDummy) return;
        profiles[pid] = normalizeProfile(pid, rawP);
      });

      let order = Array.isArray(parsed.profileOrder)
        ? parsed.profileOrder.filter((id) => Boolean(profiles[id]))
        : Object.keys(profiles);
      Object.keys(profiles).forEach((id) => {
        if (!order.includes(id)) order.push(id);
      });

      const mergedIds = Array.isArray(parsed.mergedProfileIds) ? parsed.mergedProfileIds.slice() : [];
      const redirectMap = {};

      // 같은 이름의 중복 계정은 자동으로 하나의 통합 계정으로 합치기 (다른 학년 공부 기록 모두 보존!)
      const byName = new Map();
      order.forEach((pid) => {
        const p = profiles[pid];
        if (!p) return;
        const key = normalizeDisplayNameKey(p.displayName);
        if (!key) return;
        if (!byName.has(key)) byName.set(key, []);
        byName.get(key).push(pid);
      });

      let didAutoMerge = false;
      byName.forEach((ids) => {
        if (ids.length <= 1) return;
        // XP가 가장 많은(동점이면 포인트·기존 순서 우선) 계정을 대표 계정으로 유지
        const sorted = ids.slice().sort((a, b) => {
          const pa = profiles[a];
          const pb = profiles[b];
          if ((pb.totalXp || 0) !== (pa.totalXp || 0)) return (pb.totalXp || 0) - (pa.totalXp || 0);
          if ((pb.points || 0) !== (pa.points || 0)) return (pb.points || 0) - (pa.points || 0);
          return order.indexOf(a) - order.indexOf(b);
        });
        const primaryId = sorted[0];
        const primary = profiles[primaryId];
        for (let i = 1; i < sorted.length; i++) {
          const dupId = sorted[i];
          mergeProfileDataInto(primary, profiles[dupId]);
          delete profiles[dupId];
          redirectMap[dupId] = primaryId;
          if (!mergedIds.includes(dupId)) mergedIds.push(dupId);
          autoMergedCountOnLoad += 1;
          didAutoMerge = true;
        }
      });

      order = order.filter((id) => Boolean(profiles[id]));

      const rawAutoId = redirectMap[parsed.autoLoginProfileId] || parsed.autoLoginProfileId;
      const autoId = rawAutoId && profiles[rawAutoId] ? rawAutoId : null;
      const rawLastId = redirectMap[parsed.lastProfileId] || parsed.lastProfileId;
      const lastId = rawLastId && profiles[rawLastId]
        ? rawLastId
        : (autoId || order[0] || null);

      const loaded = {
        ...defaults,
        ...parsed,
        version: 5,
        autoLoginProfileId: autoId,
        lastProfileId: lastId,
        profileOrder: order,
        profiles,
        mergedProfileIds: mergedIds,
        syncedPeers: Array.isArray(parsed.syncedPeers) ? parsed.syncedPeers : []
      };

      if (didAutoMerge) {
        saveState(loaded);
      }
      return loaded;
    } catch (err) {
      console.warn('Storage load error, resetting:', err);
      return createDefaultState();
    }
  }

  function consumeAutoMergeNotice() {
    const cnt = autoMergedCountOnLoad;
    autoMergedCountOnLoad = 0;
    return cnt;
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

  function findProfileByName(displayName) {
    const targetKey = normalizeDisplayNameKey(displayName);
    if (!targetKey) return null;
    return getAllProfiles().find((p) => normalizeDisplayNameKey(p.displayName) === targetKey) || null;
  }

  function syncProfileToCloud(profile) {
    if (global.AppCloudSync && profile) {
      global.AppCloudSync.pushProfile(profile);
    }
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
    state.lastProfileId = id;
    saveState(state);
    syncProfileToCloud(p);
    return p;
  }

  function mergeProfiles(primaryId, secondaryId) {
    const primary = state.profiles[primaryId];
    const secondary = state.profiles[secondaryId];
    if (!primary || !secondary || primaryId === secondaryId) return null;

    mergeProfileDataInto(primary, secondary);
    evaluateBadges(primary);

    delete state.profiles[secondaryId];
    state.profileOrder = state.profileOrder.filter((id) => id !== secondaryId);
    if (!Array.isArray(state.mergedProfileIds)) state.mergedProfileIds = [];
    if (!state.mergedProfileIds.includes(secondaryId)) state.mergedProfileIds.push(secondaryId);

    if (state.autoLoginProfileId === secondaryId) state.autoLoginProfileId = primaryId;
    if (state.activeProfileId === secondaryId) state.activeProfileId = primaryId;
    if (state.lastProfileId === secondaryId) state.lastProfileId = primaryId;

    saveState(state);
    syncProfileToCloud(primary);
    return primary;
  }

  function deleteProfile(profileId) {
    if (!state.profiles[profileId]) return false;
    delete state.profiles[profileId];
    state.profileOrder = state.profileOrder.filter((id) => id !== profileId);
    if (!Array.isArray(state.mergedProfileIds)) state.mergedProfileIds = [];
    if (!state.mergedProfileIds.includes(profileId)) state.mergedProfileIds.push(profileId);
    if (state.autoLoginProfileId === profileId) state.autoLoginProfileId = null;
    if (state.activeProfileId === profileId) state.activeProfileId = null;
    if (state.lastProfileId === profileId) state.lastProfileId = state.profileOrder[0] || null;
    saveState(state);
    return true;
  }

  /**
   * 실제 등록된 계정 + Supabase 클라우드 실시간 가족/친구 + 공유 링크 친구 통합 목록
   * 같은 이름의 중복 계정은 하나로 통합 표시하여 한 계정이 두 번 보이지 않도록 처리
   */
  function getTodayParticipants() {
    const today = getTodayStr();
    const map = new Map();
    const hiddenIds = new Set(state.mergedProfileIds || []);

    // 1. 클라우드 실시간 참여자 (다른 휴대폰의 모든 가족·친구!)
    const cloudRows = global.AppCloudSync ? global.AppCloudSync.getCloudLearners() : [];
    cloudRows.forEach((row) => {
      if (!row || !row.id || hiddenIds.has(row.id)) return;
      const isSameDay = row.today_date === today;
      map.set(row.id, {
        id: row.id,
        isLocal: Boolean(state.profiles[row.id]),
        isCloud: true,
        displayName: row.display_name,
        grade: row.grade || 'g3',
        avatar: row.avatar || '🌷',
        avatarImage: row.avatar_image || null,
        profileStyle: row.profile_style || { frame: 'frame_basic', title: 'title_sprout', charm: 'charm_none' },
        dailyGoalXp: Number(row.daily_goal_xp) || 30,
        todayXp: isSameDay ? (Number(row.today_xp) || 0) : 0,
        todayPoints: isSameDay ? (Number(row.today_points) || 0) : 0,
        totalPoints: Number(row.total_points) || 0,
        streak: Number(row.streak) || 0,
        cheersReceived: Number(row.cheers_received) || 0
      });
    });

    // 2. 내 기기 로컬 계정 (최신 로컬 값 반영 + 클라우드 응원 수 병합)
    getAllProfiles().forEach((p) => {
      const existing = map.get(p.id);
      const mergedCheers = Math.max(p.cheersReceived || 0, existing ? existing.cheersReceived : 0);
      map.set(p.id, {
        id: p.id,
        isLocal: true,
        isCloud: Boolean(existing),
        displayName: p.displayName,
        grade: p.grade,
        avatar: p.avatar,
        avatarImage: p.avatarImage,
        profileStyle: p.profileStyle,
        dailyGoalXp: p.dailyGoalXp,
        todayXp: getTodayXp(p.id),
        todayPoints: getTodayPoints(p.id),
        totalPoints: p.points || 0,
        streak: p.streak || 0,
        cheersReceived: mergedCheers
      });
    });

    // 3. 구버전 수동 공유 친구 유지
    (state.syncedPeers || []).forEach((peer) => {
      if (map.has(peer.id) || hiddenIds.has(peer.id)) return;
      const isSameDay = peer.date === today;
      map.set(peer.id, {
        id: peer.id,
        isLocal: false,
        isCloud: false,
        displayName: peer.displayName,
        grade: peer.grade || 'g3',
        avatar: peer.avatar || '🌟',
        avatarImage: null,
        profileStyle: peer.profileStyle || { frame: 'frame_basic', title: 'title_sprout', charm: 'charm_none' },
        dailyGoalXp: peer.dailyGoalXp || 30,
        todayXp: isSameDay ? (peer.todayXp || 0) : 0,
        todayPoints: isSameDay ? (peer.todayPoints || 0) : 0,
        totalPoints: peer.totalPoints || 0,
        streak: peer.streak || 0,
        cheersReceived: peer.cheersReceived || 0
      });
    });

    // 4. 같은 이름 중복 행 정리 (로컬 계정 우선, 원격 중복은 대표 1건으로 통합)
    const dedupByName = new Map();
    Array.from(map.values()).forEach((item) => {
      const key = normalizeDisplayNameKey(item.displayName);
      if (!key) {
        dedupByName.set(item.id, item);
        return;
      }
      const prev = dedupByName.get(key);
      if (!prev) {
        dedupByName.set(key, item);
        return;
      }
      if (item.isLocal && !prev.isLocal) {
        item.cheersReceived = Math.max(item.cheersReceived || 0, prev.cheersReceived || 0);
        dedupByName.set(key, item);
      } else if (!item.isLocal && prev.isLocal) {
        prev.cheersReceived = Math.max(prev.cheersReceived || 0, item.cheersReceived || 0);
      } else {
        // 둘 다 원격 행인 경우 더 활동량이 큰 대표 행에 합쳐 1개로 표시
        const winner = (item.totalPoints || 0) > (prev.totalPoints || 0) ? item : prev;
        const loser = winner === item ? prev : item;
        winner.todayXp = Math.max(winner.todayXp || 0, loser.todayXp || 0);
        winner.todayPoints = Math.max(winner.todayPoints || 0, loser.todayPoints || 0);
        winner.cheersReceived = Math.max(winner.cheersReceived || 0, loser.cheersReceived || 0);
        winner.streak = Math.max(winner.streak || 0, loser.streak || 0);
        dedupByName.set(key, winner);
      }
    });

    return Array.from(dedupByName.values()).sort((a, b) => {
      if (b.todayPoints !== a.todayPoints) return b.todayPoints - a.todayPoints;
      if (b.todayXp !== a.todayXp) return b.todayXp - a.todayXp;
      return b.totalPoints - a.totalPoints;
    });
  }

  function encodeSharePayload(profileId) {
    const p = getProfile(profileId);
    if (!p) return '';
    const payload = {
      id: p.id,
      n: p.displayName,
      g: p.grade,
      a: p.avatar,
      dg: p.dailyGoalXp,
      tx: getTodayXp(profileId),
      tp: getTodayPoints(profileId),
      pts: p.points || 0,
      st: p.streak || 0,
      d: getTodayStr()
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function importSharePayload(code) {
    try {
      const pad = code.length % 4 === 0 ? '' : '='.repeat(4 - (code.length % 4));
      const b64 = code.replace(/-/g, '+').replace(/_/g, '/') + pad;
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const data = JSON.parse(new TextDecoder().decode(bytes));
      if (!data || !data.n) return null;

      // 자기 기기에 이미 있는 동일 계정이면 무시
      if (state.profiles[data.id]) return null;

      if (!Array.isArray(state.syncedPeers)) state.syncedPeers = [];
      const peerObj = {
        id: 'peer_' + (data.id || Date.now()),
        displayName: String(data.n).slice(0, 12),
        grade: data.g || 'g3',
        avatar: data.a || '🌟',
        dailyGoalXp: Number(data.dg) || 30,
        todayXp: Number(data.tx) || 0,
        todayPoints: Number(data.tp) || 0,
        totalPoints: Number(data.pts) || 0,
        streak: Number(data.st) || 0,
        date: data.d || getTodayStr(),
        cheersReceived: 0
      };

      const idx = state.syncedPeers.findIndex((x) => x.id === peerObj.id || x.displayName === peerObj.displayName);
      if (idx >= 0) {
        peerObj.cheersReceived = state.syncedPeers[idx].cheersReceived || 0;
        state.syncedPeers[idx] = peerObj;
      } else {
        state.syncedPeers.push(peerObj);
      }
      saveState(state);
      return peerObj;
    } catch (e) {
      return null;
    }
  }

  function updateProfileSettings(profileId, patch) {
    const p = getProfile(profileId);
    if (!p || !patch) return;
    if (patch.displayName) {
      const trimmed = String(patch.displayName).trim().slice(0, 12);
      if (trimmed) p.displayName = trimmed;
    }
    if (!p.textbookByGrade || typeof p.textbookByGrade !== 'object') {
      p.textbookByGrade = {};
    }
    if (!p.dailyProgressByGrade || typeof p.dailyProgressByGrade !== 'object') {
      p.dailyProgressByGrade = {};
    }
    if (patch.grade) {
      const gm = gradeMetaOf(patch.grade);
      if (p.grade !== gm.code) {
        if (p.dailyProgress && p.dailyProgress.grade) {
          p.dailyProgressByGrade[p.dailyProgress.grade] = p.dailyProgress;
        }
        p.textbookByGrade[p.grade] = p.textbook || 'common';
        p.grade = gm.code;
        p.gradeLabel = gm.label;
        p.focusText = gm.focus;
        p.dailyProgress = p.dailyProgressByGrade[gm.code] || null;
        if (!patch.textbook && p.textbookByGrade[gm.code]) {
          p.textbook = p.textbookByGrade[gm.code];
        }
      } else {
        p.gradeLabel = gm.label;
        p.focusText = gm.focus;
      }
    }
    if (patch.textbook) {
      p.textbook = patch.textbook;
      p.textbookByGrade[p.grade] = patch.textbook;
    }
    if (patch.dailyGoalXp) {
      p.dailyGoalXp = Number(patch.dailyGoalXp);
      p.dailyGoalChosen = true;
    }
    if (patch.avatarImage !== undefined) {
      p.avatarImage = patch.avatarImage;
    }
    saveState(state);
    syncProfileToCloud(p);
  }

  function switchActiveGrade(profileId, gradeCode) {
    updateProfileSettings(profileId, { grade: gradeCode });
    return getProfile(profileId);
  }

  function getCompletedCountForCourse(profileId, course) {
    const p = getProfile(profileId);
    if (!p || !course || !Array.isArray(course.stages)) return 0;
    const doneSet = new Set(p.completedStages || []);
    return course.stages.filter((s) => doneSet.has(s.id)).length;
  }

  function getCompletedCountForGrade(profileId, gradeCode) {
    const p = getProfile(profileId);
    if (!p || !global.AppCurriculum) return 0;
    const course = global.AppCurriculum.getCourseForProfile({
      ...p,
      grade: gradeCode,
      textbook: (p.textbookByGrade && p.textbookByGrade[gradeCode]) || p.textbook || 'common'
    });
    return getCompletedCountForCourse(profileId, course);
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
    if (profileId) state.lastProfileId = profileId;
    saveState(state);
  }

  function setLastProfileId(profileId) {
    if (profileId && state.profiles[profileId]) {
      state.lastProfileId = profileId;
      saveState(state);
    }
  }

  function getLastProfile() {
    if (state.lastProfileId && state.profiles[state.lastProfileId]) {
      return state.profiles[state.lastProfileId];
    }
    const all = getAllProfiles();
    return all.length > 0 ? all[0] : null;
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
    syncProfileToCloud(p);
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
    syncProfileToCloud(p);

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

  function syncDailyProgress(profileId, course) {
    const p = getProfile(profileId);
    if (!p || !course || !Array.isArray(course.stages) || course.stages.length === 0) return null;

    const today = getTodayStr();
    const gradeCode = course.gradeMeta ? course.gradeMeta.code : p.grade;

    if (!p.courseStartDate || !/^\d{4}-\d{2}-\d{2}$/.test(p.courseStartDate) || diffDays(p.courseStartDate, today) < 0) {
      p.courseStartDate = today;
    }
    if (!p.dailyHistory || typeof p.dailyHistory !== 'object') p.dailyHistory = {};
    if (!Array.isArray(p.completedDailyDates)) p.completedDailyDates = [];
    if (!p.dailyProgressByGrade || typeof p.dailyProgressByGrade !== 'object') p.dailyProgressByGrade = {};
    if (!p.dailyHistoryByGrade || typeof p.dailyHistoryByGrade !== 'object') p.dailyHistoryByGrade = {};
    if (!p.dailyHistoryByGrade[gradeCode]) p.dailyHistoryByGrade[gradeCode] = {};
    if (!p.completedDailyDatesByGrade || typeof p.completedDailyDatesByGrade !== 'object') p.completedDailyDatesByGrade = {};
    if (!Array.isArray(p.completedDailyDatesByGrade[gradeCode])) p.completedDailyDatesByGrade[gradeCode] = [];

    const gradeHistory = p.dailyHistoryByGrade[gradeCode];
    const gradeDailyDoneDates = p.completedDailyDatesByGrade[gradeCode];
    const existingDp = p.dailyProgressByGrade[gradeCode]
      || (p.dailyProgress && p.dailyProgress.grade === gradeCode ? p.dailyProgress : null);

    const dayNumber = Math.max(1, diffDays(p.courseStartDate, today) + 1);
    const completedSet = new Set(p.completedStages || []);
    const gradeCompletedCount = course.stages.filter((s) => completedSet.has(s.id)).length;

    // 이미 오늘(KST) 이 학년 진도가 배정되어 있으면 유지하되 완료 상태만 최신화
    if (existingDp && existingDp.date === today && existingDp.grade === gradeCode) {
      let dirty = false;
      if (existingDp.dayNumber !== dayNumber) {
        existingDp.dayNumber = dayNumber;
        dirty = true;
      }
      if (existingDp.isDailyMaster) {
        const doneToday = gradeDailyDoneDates.includes(today);
        if (existingDp.completed !== doneToday) {
          existingDp.completed = doneToday;
          dirty = true;
        }
        p.dailyProgress = existingDp;
        p.dailyProgressByGrade[gradeCode] = existingDp;
        if (dirty) saveState(state);
        return existingDp;
      }
      const stillExists = course.stages.some((s) => s.id === existingDp.stageId);
      if (stillExists) {
        const doneNow = completedSet.has(existingDp.stageId);
        if (existingDp.completed !== doneNow) {
          existingDp.completed = doneNow;
          dirty = true;
        }
        p.dailyProgress = existingDp;
        p.dailyProgressByGrade[gradeCode] = existingDp;
        if (dirty) saveState(state);
        return existingDp;
      }
    }

    // 새로운 한국시간(KST) 날짜가 되었거나 이 학년 첫 배정 시 다음 진도 자동 선택
    let prevStageId = null;
    if (existingDp && existingDp.grade === gradeCode && existingDp.date !== today) {
      prevStageId = existingDp.stageId;
    } else {
      const mergedHist = { ...p.dailyHistory, ...gradeHistory };
      const pastDates = Object.keys(mergedHist)
        .filter((d) => d < today)
        .sort();
      for (let i = pastDates.length - 1; i >= 0; i--) {
        const sid = mergedHist[pastDates[i]];
        if (course.stages.some((s) => s.id === sid)) {
          prevStageId = sid;
          break;
        }
      }
    }

    const prevIdx = prevStageId ? course.stages.findIndex((s) => s.id === prevStageId) : -1;
    let startSearchIdx = 0;
    if (prevIdx >= 0) {
      startSearchIdx = prevIdx + 1;
    } else if (dayNumber >= 2 && gradeCompletedCount === 0 && (p.completedStages || []).length === 0 && course.stages.length > 1) {
      // 어제 접속·학습했으나 1단계를 완주하지 못한 기존 사용자도 오늘은 2단계로 자동 진행
      startSearchIdx = 1;
    }

    let pickedStage = null;
    for (let i = startSearchIdx; i < course.stages.length; i++) {
      if (!completedSet.has(course.stages[i].id)) {
        pickedStage = course.stages[i];
        break;
      }
    }
    if (!pickedStage) {
      for (let i = 0; i < Math.min(startSearchIdx, course.stages.length); i++) {
        const st = course.stages[i];
        if (!completedSet.has(st.id) && st.id !== prevStageId) {
          pickedStage = st;
          break;
        }
      }
    }
    if (!pickedStage) {
      pickedStage = course.stages.find((s) => !completedSet.has(s.id)) || null;
    }

    const nextDp = pickedStage
      ? {
          date: today,
          dayNumber,
          grade: gradeCode,
          stageId: pickedStage.id,
          isDailyMaster: false,
          completed: completedSet.has(pickedStage.id)
        }
      : {
          date: today,
          dayNumber,
          grade: gradeCode,
          stageId: `__daily_${today}`,
          isDailyMaster: true,
          completed: gradeDailyDoneDates.includes(today)
        };

    p.dailyProgress = nextDp;
    p.dailyProgressByGrade[gradeCode] = nextDp;
    p.dailyHistory[today] = nextDp.stageId;
    gradeHistory[today] = nextDp.stageId;
    saveState(state);
    return nextDp;
  }

  function completeStage(profileId, stageId, accuracy) {
    const p = getProfile(profileId);
    if (!p.completedStages.includes(stageId)) {
      p.completedStages.push(stageId);
    }
    const stars = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : 1;
    p.stageStars[stageId] = Math.max(p.stageStars[stageId] || 0, stars);

    const today = getTodayStr();
    if (p.dailyProgress && p.dailyProgress.date === today && p.dailyProgress.stageId === stageId) {
      p.dailyProgress.completed = true;
    }
    if (p.dailyProgressByGrade && p.dailyProgressByGrade[p.grade]) {
      const gdp = p.dailyProgressByGrade[p.grade];
      if (gdp.date === today && gdp.stageId === stageId) {
        gdp.completed = true;
      }
    }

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
    syncProfileToCloud(p);
    return { stars, earnedSticker, stageBonusPoints, newBadges };
  }

  function completeDailyMaster(profileId, accuracy) {
    const p = getProfile(profileId);
    if (!p) return { stars: 3, earnedSticker: null, stageBonusPoints: 30, newBadges: [] };
    const today = getTodayStr();
    if (!Array.isArray(p.completedDailyDates)) p.completedDailyDates = [];
    if (!p.completedDailyDates.includes(today)) {
      p.completedDailyDates.push(today);
    }
    if (!p.completedDailyDatesByGrade || typeof p.completedDailyDatesByGrade !== 'object') {
      p.completedDailyDatesByGrade = {};
    }
    if (!Array.isArray(p.completedDailyDatesByGrade[p.grade])) {
      p.completedDailyDatesByGrade[p.grade] = [];
    }
    if (!p.completedDailyDatesByGrade[p.grade].includes(today)) {
      p.completedDailyDatesByGrade[p.grade].push(today);
    }
    if (p.dailyProgress && p.dailyProgress.date === today) {
      p.dailyProgress.completed = true;
    }
    if (p.dailyProgressByGrade && p.dailyProgressByGrade[p.grade] && p.dailyProgressByGrade[p.grade].date === today) {
      p.dailyProgressByGrade[p.grade].completed = true;
    }
    const stars = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : 1;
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
      }
    }

    const newBadges = evaluateBadges(p);
    saveState(state);
    syncProfileToCloud(p);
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
    syncProfileToCloud(p);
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
      syncProfileToCloud(p);
    }
  }

  function sendCheer(targetProfileId) {
    if (global.AppCloudSync) {
      global.AppCloudSync.sendCheer(targetProfileId);
    }
    const p = getProfile(targetProfileId);
    if (p) {
      p.cheersReceived = (p.cheersReceived || 0) + 1;
      saveState(state);
      return p.cheersReceived;
    }
    const cloudRows = global.AppCloudSync ? global.AppCloudSync.getCloudLearners() : [];
    const cloudRow = cloudRows.find((r) => r.id === targetProfileId);
    if (cloudRow) {
      cloudRow.cheers_received = (Number(cloudRow.cheers_received) || 0) + 1;
      return cloudRow.cheers_received;
    }
    const peer = (state.syncedPeers || []).find((x) => x.id === targetProfileId);
    if (peer) {
      peer.cheersReceived = (peer.cheersReceived || 0) + 1;
      saveState(state);
      return peer.cheersReceived;
    }
    return 1;
  }

  function getRecent7Days(profileId) {
    const p = getProfile(profileId);
    const todayStr = getTodayStr();
    const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const dateStr = addDaysStr(todayStr, -i);
      const d = new Date(parseDateStrUtc(dateStr));
      days.push({
        dateStr,
        label: dayNames[d.getUTCDay()],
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
    getKstNowParts,
    getMsUntilKstMidnight,
    formatKstDateLabel,
    formatTimeUntilKstMidnight,
    getState,
    getAllProfiles,
    getProfile,
    findProfileByName,
    consumeAutoMergeNotice,
    createProfile,
    mergeProfiles,
    deleteProfile,
    getTodayParticipants,
    encodeSharePayload,
    importSharePayload,
    updateProfileSettings,
    switchActiveGrade,
    getCompletedCountForCourse,
    getCompletedCountForGrade,
    getTodayXp,
    getTodayPoints,
    setSoundEnabled,
    setProfilePin,
    verifyProfilePin,
    resetProfilePin,
    setAutoLogin,
    setLastProfileId,
    getLastProfile,
    clearAutoLogin,
    getAutoLoginProfileId,
    renameProfile,
    updateProfileStyle,
    purchaseCosmetic,
    checkStreakOnVisit,
    syncDailyProgress,
    addXp,
    completeStage,
    completeDailyMaster,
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
