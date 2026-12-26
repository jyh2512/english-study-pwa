(function (global) {
  const avatars = [
    { id: 'av_tulip', emoji: '🌷', label: '튤립', unlock: { type: 'free' }, unlockText: '기본 제공' },
    { id: 'av_sprout', emoji: '🌿', label: '새싹', unlock: { type: 'free' }, unlockText: '기본 제공' },
    { id: 'av_rocket', emoji: '🚀', label: '로켓', unlock: { type: 'free' }, unlockText: '기본 제공' },
    { id: 'av_cat', emoji: '🐱', label: '고양이', unlock: { type: 'free' }, unlockText: '기본 제공' },
    { id: 'av_dog', emoji: '🐶', label: '강아지', unlock: { type: 'free' }, unlockText: '기본 제공' },
    { id: 'av_rabbit', emoji: '🐰', label: '토끼', unlock: { type: 'xp', value: 20 }, unlockText: '20 XP 달성' },
    { id: 'av_fox', emoji: '🦊', label: '여우', unlock: { type: 'xp', value: 30 }, unlockText: '30 XP 달성' },
    { id: 'av_butterfly', emoji: '🦋', label: '나비', unlock: { type: 'stages', value: 1 }, unlockText: '1단계 완료' },
    { id: 'av_unicorn', emoji: '🦄', label: '유니콘', unlock: { type: 'xp', value: 60 }, unlockText: '60 XP 달성' },
    { id: 'av_panda', emoji: '🐼', label: '판다', unlock: { type: 'xp', value: 100 }, unlockText: '100 XP 달성' },
    { id: 'av_lion', emoji: '🦁', label: '사자', unlock: { type: 'stages', value: 3 }, unlockText: '3단계 완료' },
    { id: 'av_dragon', emoji: '🐉', label: '드래곤', unlock: { type: 'xp', value: 160 }, unlockText: '160 XP 달성' },
    { id: 'av_owl', emoji: '🦉', label: '박사 부엉이', unlock: { type: 'stages', value: 6 }, unlockText: '전체 6단계 완주' }
  ];

  const frames = [
    { id: 'frame_basic', label: '기본 링', preview: '⭕', unlock: { type: 'free' }, unlockText: '기본 제공' },
    { id: 'frame_petal', label: '꽃잎 링', preview: '🌸', unlock: { type: 'xp', value: 20 }, unlockText: '20 XP 달성' },
    { id: 'frame_star', label: '별빛 링', preview: '✨', unlock: { type: 'xp', value: 30 }, unlockText: '30 XP 달성' },
    { id: 'frame_rainbow', label: '무지개 링', preview: '🌈', unlock: { type: 'xp', value: 60 }, unlockText: '60 XP 달성' },
    { id: 'frame_ocean', label: '오션 링', preview: '🌊', unlock: { type: 'xp', value: 90 }, unlockText: '90 XP 달성' },
    { id: 'frame_flame', label: '불꽃 링', preview: '🔥', unlock: { type: 'streak_or_xp', streak: 3, xp: 120 }, unlockText: '3일 연속 또는 120 XP' },
    { id: 'frame_royal', label: '로열 골드', preview: '👑', unlock: { type: 'stages', value: 3 }, unlockText: '3단계 완료' }
  ];

  const banners = [
    { id: 'banner_basic', label: '기본 파스텔', preview: '🤍', unlock: { type: 'free' }, unlockText: '기본 제공' },
    { id: 'banner_peach', label: '복숭아 노을', preview: '🍑', unlock: { type: 'xp', value: 25 }, unlockText: '25 XP 달성' },
    { id: 'banner_forest', label: '숲속 아침', preview: '🌲', unlock: { type: 'xp', value: 45 }, unlockText: '45 XP 달성' },
    { id: 'banner_night', label: '별밤 우주', preview: '🌌', unlock: { type: 'xp', value: 75 }, unlockText: '75 XP 달성' },
    { id: 'banner_cloud', label: '솜사탕 구름', preview: '☁️', unlock: { type: 'xp', value: 110 }, unlockText: '110 XP 달성' },
    { id: 'banner_gold', label: '황금빛 영광', preview: '🏆', unlock: { type: 'stages', value: 4 }, unlockText: '4단계 완료' }
  ];

  const titles = [
    { id: 'title_sprout', label: '새싹 도전자', preview: '🌱', unlock: { type: 'free' }, unlockText: '기본 제공' },
    { id: 'title_explorer', label: '영어 탐험가', preview: '🧭', unlock: { type: 'free' }, unlockText: '기본 제공' },
    { id: 'title_sparkle', label: '반짝 학습러', preview: '✨', unlock: { type: 'xp', value: 20 }, unlockText: '20 XP 달성' },
    { id: 'title_goal', label: '오늘 목표왕', preview: '🔥', unlock: { type: 'xp', value: 30 }, unlockText: '30 XP 달성' },
    { id: 'title_steady', label: '꾸준한 노력가', preview: '📘', unlock: { type: 'xp', value: 60 }, unlockText: '60 XP 달성' },
    { id: 'title_combo', label: '콤보 마스터', preview: '⚡', unlock: { type: 'combo_or_xp', combo: 3, xp: 80 }, unlockText: '3콤보 또는 80 XP' },
    { id: 'title_genius', label: '영어 척척박사', preview: '🎓', unlock: { type: 'stages', value: 3 }, unlockText: '3단계 완료' },
    { id: 'title_champ', label: '우리집 챔피언', preview: '👑', unlock: { type: 'stages', value: 6 }, unlockText: '전체 6단계 완주' }
  ];

  const charms = [
    { id: 'charm_none', emoji: '', label: '없음', unlock: { type: 'free' }, unlockText: '기본 제공' },
    { id: 'charm_star', emoji: '⭐', label: '반짝 별', unlock: { type: 'stages', value: 1 }, unlockText: '1단계 완료' },
    { id: 'charm_ribbon', emoji: '🎀', label: '핑크 리본', unlock: { type: 'xp', value: 30 }, unlockText: '30 XP 달성' },
    { id: 'charm_bolt', emoji: '⚡', label: '번개 핀', unlock: { type: 'xp', value: 50 }, unlockText: '50 XP 달성' },
    { id: 'charm_clover', emoji: '🍀', label: '네잎클로버', unlock: { type: 'xp', value: 80 }, unlockText: '80 XP 달성' },
    { id: 'charm_music', emoji: '🎧', label: '헤드폰', unlock: { type: 'xp', value: 120 }, unlockText: '120 XP 달성' },
    { id: 'charm_crown', emoji: '👑', label: '미니 왕관', unlock: { type: 'stages', value: 5 }, unlockText: '5단계 완료' }
  ];

  function isUnlocked(profile, item) {
    if (!item || !item.unlock) return true;
    const u = item.unlock;
    if (u.type === 'free') return true;
    if (u.type === 'xp') return (profile.totalXp || 0) >= u.value;
    if (u.type === 'stages') return (profile.completedStages || []).length >= u.value;
    if (u.type === 'streak_or_xp') {
      return (profile.bestStreak || 0) >= u.streak || (profile.totalXp || 0) >= u.xp;
    }
    if (u.type === 'combo_or_xp') {
      return (profile.bestCombo || 0) >= u.combo || (profile.totalXp || 0) >= u.xp;
    }
    return false;
  }

  function getProgressHint(profile, item) {
    const u = item.unlock;
    if (!u || u.type === 'free') return '사용 가능';
    if (u.type === 'xp') return `${Math.min(profile.totalXp || 0, u.value)}/${u.value} XP`;
    if (u.type === 'stages') return `${Math.min((profile.completedStages || []).length, u.value)}/${u.value}단계`;
    if (u.type === 'streak_or_xp') return `${profile.totalXp || 0}/${u.xp} XP`;
    if (u.type === 'combo_or_xp') return `${profile.totalXp || 0}/${u.xp} XP`;
    return item.unlockText;
  }

  function getAllItems() {
    return [
      ...avatars.map((x) => ({ ...x, category: '캐릭터' })),
      ...frames.map((x) => ({ ...x, category: '테두리' })),
      ...banners.map((x) => ({ ...x, category: '배경' })),
      ...titles.map((x) => ({ ...x, category: '칭호' })),
      ...charms.map((x) => ({ ...x, category: '장식' }))
    ];
  }

  function getUnlockedCount(profile) {
    const all = getAllItems();
    const unlocked = all.filter((it) => isUnlocked(profile, it)).length;
    return { unlocked, total: all.length };
  }

  function getStyle(profile) {
    const s = (profile && profile.profileStyle) || {};
    return {
      frame: s.frame || 'frame_basic',
      banner: s.banner || 'banner_basic',
      title: s.title || 'title_sprout',
      charm: s.charm || 'charm_none'
    };
  }

  function getTitleObj(profile) {
    const st = getStyle(profile);
    return titles.find((t) => t.id === st.title) || titles[0];
  }

  function getCharmObj(profile) {
    const st = getStyle(profile);
    return charms.find((c) => c.id === st.charm) || charms[0];
  }

  function getBannerClass(profile) {
    const st = getStyle(profile);
    return st.banner || 'banner_basic';
  }

  function renderAvatarBadge(profile, size = 'md') {
    const st = getStyle(profile);
    const charm = getCharmObj(profile);
    const sizeCls = size === 'lg' ? 'avatar-lg' : size === 'sm' ? 'avatar-sm' : 'avatar-md';
    return `
      <div class="styled-avatar ${sizeCls} ${st.frame}">
        <span class="styled-avatar-emoji">${profile.avatar || '🌷'}</span>
        ${charm && charm.emoji ? `<span class="styled-avatar-charm">${charm.emoji}</span>` : ''}
      </div>
    `;
  }

  global.AppCosmetics = {
    avatars,
    frames,
    banners,
    titles,
    charms,
    isUnlocked,
    getProgressHint,
    getAllItems,
    getUnlockedCount,
    getStyle,
    getTitleObj,
    getCharmObj,
    getBannerClass,
    renderAvatarBadge
  };
})(window);
