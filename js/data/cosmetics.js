(function (global) {
  // 포인트 경제 기준: 하루 목표(30XP) 완료 ≈ 약 150P
  // 일반(1~2일): 150~350P · 레어(3~5일): 400~750P · 일주일 도전(7일+): 900~1,400P · 전설(2주 도전): 1,600~2,500P
  const avatars = [
    { id: 'av_chick', emoji: '🐣', label: '병아리', price: 0 },
    { id: 'av_cat', emoji: '🐱', label: '고양이', price: 0 },
    { id: 'av_dog', emoji: '🐶', label: '강아지', price: 0 },
    { id: 'av_bear', emoji: '🐻', label: '곰돌이', price: 0 },
    { id: 'av_penguin', emoji: '🐧', label: '펭귄', price: 0 },
    { id: 'av_tulip', emoji: '🌷', label: '튤립', price: 0 },
    { id: 'av_sprout', emoji: '🌿', label: '새싹', price: 0 },
    { id: 'av_rocket', emoji: '🚀', label: '로켓', price: 0 },
    { id: 'av_rabbit', emoji: '🐰', label: '토끼', price: 150 },
    { id: 'av_fox', emoji: '🦊', label: '여우', price: 220 },
    { id: 'av_butterfly', emoji: '🦋', label: '나비', price: 300 },
    { id: 'av_panda', emoji: '🐼', label: '판다', price: 450, tier: 'rare' },
    { id: 'av_lion', emoji: '🦁', label: '사자', price: 600, tier: 'rare' },
    { id: 'av_unicorn', emoji: '🦄', label: '유니콘', price: 950, tier: 'week' },
    { id: 'av_owl', emoji: '🦉', label: '박사 부엉이', price: 1200, tier: 'week' },
    { id: 'av_dragon', emoji: '🐉', label: '황금 드래곤', price: 1800, tier: 'legend' },
    { id: 'av_fairy', emoji: '🧚', label: '별빛 요정', price: 2200, tier: 'legend' },
    { id: 'av_robot', emoji: '🤖', label: '미래 로봇', price: 2500, tier: 'legend' }
  ];

  const frames = [
    { id: 'frame_basic', label: '기본 링', preview: '⭕', price: 0 },
    { id: 'frame_petal', label: '꽃잎 링', preview: '🌸', price: 200 },
    { id: 'frame_star', label: '별빛 링', preview: '✨', price: 350 },
    { id: 'frame_ocean', label: '오션 링', preview: '🌊', price: 550, tier: 'rare' },
    { id: 'frame_flame', label: '불꽃 링', preview: '🔥', price: 750, tier: 'rare' },
    { id: 'frame_rainbow', label: '무지개 링', preview: '🌈', price: 1100, tier: 'week' },
    { id: 'frame_royal', label: '로열 골드', preview: '👑', price: 1400, tier: 'week' },
    { id: 'frame_diamond', label: '다이아 오로라', preview: '💎', price: 2000, tier: 'legend' }
  ];

  const banners = [
    { id: 'banner_basic', label: '기본 파스텔', preview: '🤍', price: 0 },
    { id: 'banner_peach', label: '복숭아 노을', preview: '🍑', price: 250 },
    { id: 'banner_forest', label: '숲속 아침', preview: '🌲', price: 400 },
    { id: 'banner_cloud', label: '솜사탕 구름', preview: '☁️', price: 650, tier: 'rare' },
    { id: 'banner_night', label: '별밤 우주', preview: '🌌', price: 1000, tier: 'week' },
    { id: 'banner_sakura', label: '벚꽃 정원', preview: '🌸', price: 1200, tier: 'week' },
    { id: 'banner_gold', label: '황금빛 영광', preview: '🏆', price: 1800, tier: 'legend' },
    { id: 'banner_aurora', label: '오로라 은하수', preview: '🌠', price: 2400, tier: 'legend' }
  ];

  const titles = [
    { id: 'title_sprout', label: '새싹 도전자', preview: '🌱', price: 0 },
    { id: 'title_explorer', label: '영어 탐험가', preview: '🧭', price: 0 },
    { id: 'title_sparkle', label: '반짝 학습러', preview: '✨', price: 180 },
    { id: 'title_goal', label: '오늘 목표왕', preview: '🔥', price: 300 },
    { id: 'title_steady', label: '꾸준한 노력가', preview: '📘', price: 500, tier: 'rare' },
    { id: 'title_combo', label: '콤보 마스터', preview: '⚡', price: 700, tier: 'rare' },
    { id: 'title_genius', label: '영어 척척박사', preview: '🎓', price: 1100, tier: 'week' },
    { id: 'title_weekly', label: '일주일 완주자', preview: '🌟', price: 1350, tier: 'week' },
    { id: 'title_champ', label: '전설의 영어왕', preview: '👑', price: 2000, tier: 'legend' }
  ];

  const charms = [
    { id: 'charm_none', emoji: '', label: '없음', price: 0 },
    { id: 'charm_star', emoji: '⭐', label: '반짝 별', price: 150 },
    { id: 'charm_ribbon', emoji: '🎀', label: '핑크 리본', price: 250 },
    { id: 'charm_bolt', emoji: '⚡', label: '번개 핀', price: 400, tier: 'rare' },
    { id: 'charm_clover', emoji: '🍀', label: '네잎클로버', price: 550, tier: 'rare' },
    { id: 'charm_music', emoji: '🎧', label: '골드 헤드폰', price: 900, tier: 'week' },
    { id: 'charm_gem', emoji: '💎', label: '크리스탈 보석', price: 1200, tier: 'week' },
    { id: 'charm_crown', emoji: '👑', label: '전설의 왕관', price: 1600, tier: 'legend' }
  ];

  function getTierMeta(item) {
    if (!item || !item.tier) return null;
    if (item.tier === 'legend') return { cls: 'tier-legend', text: '👑 전설' };
    if (item.tier === 'week') return { cls: 'tier-week', text: '✨ 1주 도전' };
    if (item.tier === 'rare') return { cls: 'tier-rare', text: '💎 레어' };
    return null;
  }

  function isOwned(profile, item) {
    if (!item) return false;
    if (!item.price || item.price <= 0) return true;
    const owned = (profile && profile.ownedCosmetics) || [];
    return owned.includes(item.id);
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

  function getOwnedCount(profile) {
    const all = getAllItems();
    const owned = all.filter((it) => isOwned(profile, it)).length;
    return { owned, total: all.length };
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
    const innerHtml = profile && profile.avatarImage
      ? `<img src="${profile.avatarImage}" alt="${(profile.displayName || '프로필')}" class="styled-avatar-photo" />`
      : `<span class="styled-avatar-emoji">${(profile && profile.avatar) || '🌷'}</span>`;
    return `
      <div class="styled-avatar ${sizeCls} ${st.frame}">
        ${innerHtml}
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
    getTierMeta,
    isOwned,
    getAllItems,
    getOwnedCount,
    getStyle,
    getTitleObj,
    getCharmObj,
    getBannerClass,
    renderAvatarBadge
  };
})(window);
