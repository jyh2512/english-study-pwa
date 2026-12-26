(function (global) {
  const avatars = [
    { id: 'av_tulip', emoji: '🌷', label: '튤립', price: 0 },
    { id: 'av_sprout', emoji: '🌿', label: '새싹', price: 0 },
    { id: 'av_rocket', emoji: '🚀', label: '로켓', price: 0 },
    { id: 'av_cat', emoji: '🐱', label: '고양이', price: 0 },
    { id: 'av_dog', emoji: '🐶', label: '강아지', price: 0 },
    { id: 'av_rabbit', emoji: '🐰', label: '토끼', price: 30 },
    { id: 'av_fox', emoji: '🦊', label: '여우', price: 50 },
    { id: 'av_butterfly', emoji: '🦋', label: '나비', price: 60 },
    { id: 'av_unicorn', emoji: '🦄', label: '유니콘', price: 90 },
    { id: 'av_panda', emoji: '🐼', label: '판다', price: 110 },
    { id: 'av_lion', emoji: '🦁', label: '사자', price: 140 },
    { id: 'av_dragon', emoji: '🐉', label: '드래곤', price: 180 },
    { id: 'av_owl', emoji: '🦉', label: '박사 부엉이', price: 220 }
  ];

  const frames = [
    { id: 'frame_basic', label: '기본 링', preview: '⭕', price: 0 },
    { id: 'frame_petal', label: '꽃잎 링', preview: '🌸', price: 40 },
    { id: 'frame_star', label: '별빛 링', preview: '✨', price: 60 },
    { id: 'frame_rainbow', label: '무지개 링', preview: '🌈', price: 100 },
    { id: 'frame_ocean', label: '오션 링', preview: '🌊', price: 120 },
    { id: 'frame_flame', label: '불꽃 링', preview: '🔥', price: 150 },
    { id: 'frame_royal', label: '로열 골드', preview: '👑', price: 200 }
  ];

  const banners = [
    { id: 'banner_basic', label: '기본 파스텔', preview: '🤍', price: 0 },
    { id: 'banner_peach', label: '복숭아 노을', preview: '🍑', price: 50 },
    { id: 'banner_forest', label: '숲속 아침', preview: '🌲', price: 70 },
    { id: 'banner_night', label: '별밤 우주', preview: '🌌', price: 110 },
    { id: 'banner_cloud', label: '솜사탕 구름', preview: '☁️', price: 140 },
    { id: 'banner_gold', label: '황금빛 영광', preview: '🏆', price: 200 }
  ];

  const titles = [
    { id: 'title_sprout', label: '새싹 도전자', preview: '🌱', price: 0 },
    { id: 'title_explorer', label: '영어 탐험가', preview: '🧭', price: 0 },
    { id: 'title_sparkle', label: '반짝 학습러', preview: '✨', price: 40 },
    { id: 'title_goal', label: '오늘 목표왕', preview: '🔥', price: 60 },
    { id: 'title_steady', label: '꾸준한 노력가', preview: '📘', price: 90 },
    { id: 'title_combo', label: '콤보 마스터', preview: '⚡', price: 120 },
    { id: 'title_genius', label: '영어 척척박사', preview: '🎓', price: 160 },
    { id: 'title_champ', label: '우리집 챔피언', preview: '👑', price: 220 }
  ];

  const charms = [
    { id: 'charm_none', emoji: '', label: '없음', price: 0 },
    { id: 'charm_star', emoji: '⭐', label: '반짝 별', price: 30 },
    { id: 'charm_ribbon', emoji: '🎀', label: '핑크 리본', price: 45 },
    { id: 'charm_bolt', emoji: '⚡', label: '번개 핀', price: 60 },
    { id: 'charm_clover', emoji: '🍀', label: '네잎클로버', price: 80 },
    { id: 'charm_music', emoji: '🎧', label: '헤드폰', price: 110 },
    { id: 'charm_crown', emoji: '👑', label: '미니 왕관', price: 150 }
  ];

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
