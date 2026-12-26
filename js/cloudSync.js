(function (global) {
  const SUPABASE_URL = 'https://whoonwcqasjgwbsernwy.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_CznQGYuNxBk4KqSUP5j4Rw_2hPVnnAH';
  const CACHE_KEY = 'family_english_cloud_cache_v1';

  let sbClient = null;
  let realtimeChannel = null;
  let connected = false;
  let cloudLearners = loadCache();
  let listeners = [];
  const pushTimers = new Map();
  let pollTimer = null;

  function loadCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCache(list) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function notify() {
    listeners.forEach((fn) => {
      try { fn(cloudLearners); } catch (e) {}
    });
  }

  function onUpdate(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  function getCloudLearners() {
    return cloudLearners;
  }

  function isConnected() {
    return connected;
  }

  function buildRowFromProfile(p) {
    const today = global.AppStorage.getTodayStr();
    // 사진 데이터는 55KB 이하만 클라우드 동기화 (초과 시 이모지로 안전하게 대체)
    const safePhoto = p.avatarImage && p.avatarImage.length <= 55000 ? p.avatarImage : null;
    return {
      id: p.id,
      display_name: String(p.displayName || '학생').trim().slice(0, 20),
      grade: p.grade || 'g3',
      textbook: p.textbook || 'common',
      avatar: p.avatar || '🌷',
      avatar_image: safePhoto,
      profile_style: p.profileStyle || {},
      daily_goal_xp: Number(p.dailyGoalXp) || 30,
      today_date: today,
      today_xp: global.AppStorage.getTodayXp(p.id),
      today_points: global.AppStorage.getTodayPoints(p.id),
      total_xp: Number(p.totalXp) || 0,
      total_points: Number(p.points) || 0,
      streak: Number(p.streak) || 0,
      completed_stages_count: Array.isArray(p.completedStages) ? p.completedStages.length : 0,
      updated_at: new Date().toISOString()
    };
  }

  async function fetchAllLearners() {
    if (navigator.onLine === false) return cloudLearners;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/study_learners?select=*&order=updated_at.desc&limit=50`, {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      });
      if (!res.ok) return cloudLearners;
      const rows = await res.json();
      if (Array.isArray(rows)) {
        cloudLearners = rows;
        connected = true;
        saveCache(rows);
        notify();
      }
      return cloudLearners;
    } catch (e) {
      return cloudLearners;
    }
  }

  async function upsertProfileNow(profile) {
    if (!profile || !profile.id || navigator.onLine === false) return false;
    const row = buildRowFromProfile(profile);
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/study_learners?on_conflict=id`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=representation'
        },
        body: JSON.stringify(row)
      });
      if (!res.ok) return false;
      const savedRows = await res.json();
      if (Array.isArray(savedRows) && savedRows[0]) {
        mergeRowIntoLocalList(savedRows[0]);
        connected = true;
        notify();
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function pushProfile(profile) {
    if (!profile || !profile.id) return;
    clearTimeout(pushTimers.get(profile.id));
    pushTimers.set(
      profile.id,
      setTimeout(() => {
        pushTimers.delete(profile.id);
        upsertProfileNow(profile);
      }, 350)
    );
  }

  async function syncAllLocalProfiles() {
    if (!global.AppStorage) return;
    const locals = global.AppStorage.getAllProfiles();
    for (const p of locals) {
      await upsertProfileNow(p);
    }
    await fetchAllLearners();
  }

  async function sendCheer(targetId) {
    if (!targetId || navigator.onLine === false) return null;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/increment_learner_cheer`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ target_id: targetId })
      });
      if (!res.ok) return null;
      const newCount = await res.json();
      if (typeof newCount === 'number') {
        const found = cloudLearners.find((r) => r.id === targetId);
        if (found) {
          found.cheers_received = newCount;
          saveCache(cloudLearners);
        }
        notify();
        return newCount;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function mergeRowIntoLocalList(row) {
    if (!row || !row.id) return;
    const idx = cloudLearners.findIndex((x) => x.id === row.id);
    if (idx >= 0) cloudLearners[idx] = row;
    else cloudLearners.push(row);
    saveCache(cloudLearners);
  }

  function removeRowFromLocalList(id) {
    cloudLearners = cloudLearners.filter((x) => x.id !== id);
    saveCache(cloudLearners);
  }

  function startRealtime() {
    if (realtimeChannel) return;
    if (!global.supabase || typeof global.supabase.createClient !== 'function') return;

    try {
      sbClient = global.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: false, autoRefreshToken: false }
      });

      realtimeChannel = sbClient
        .channel('study-learners-live')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'study_learners' },
          (payload) => {
            if (payload.eventType === 'DELETE' && payload.old) {
              removeRowFromLocalList(payload.old.id);
            } else if (payload.new) {
              mergeRowIntoLocalList(payload.new);
            }
            connected = true;
            notify();
          }
        )
        .subscribe((status) => {
          if (status === 'SUBSCRIBED') {
            connected = true;
            notify();
          }
        });
    } catch (e) {
      console.warn('Realtime init fallback to REST polling:', e);
    }
  }

  function init() {
    syncAllLocalProfiles();
    startRealtime();

    // 모바일 백그라운드 복귀 및 네트워크 복구 시 즉시 최신화
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        fetchAllLearners();
      }
    });
    window.addEventListener('online', () => {
      syncAllLocalProfiles();
    });

    clearInterval(pollTimer);
    pollTimer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchAllLearners();
      }
    }, 25000);
  }

  global.AppCloudSync = {
    init,
    onUpdate,
    getCloudLearners,
    isConnected,
    fetchAllLearners,
    pushProfile,
    upsertProfileNow,
    syncAllLocalProfiles,
    sendCheer
  };
})(window);
