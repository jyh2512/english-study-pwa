(function (global) {
  function render(container, app, profileId) {
    const esc = global.AppFeedback.escapeHtml;
    let activeCategory = 'avatars';

    const tabs = [
      { id: 'avatars', label: '🐾 캐릭터' },
      { id: 'frames', label: '✨ 테두리' },
      { id: 'banners', label: '🎨 카드 배경' },
      { id: 'titles', label: '🏷️ 칭호' },
      { id: 'charms', label: '🎀 장식 핀' }
    ];

    function draw() {
      const p = global.AppStorage.getProfile(profileId);
      const cos = global.AppCosmetics;
      const st = cos.getStyle(p);
      const titleObj = cos.getTitleObj(p);
      const count = cos.getUnlockedCount(p);

      // 미리보기 카드 (실제 로그인/응원 보드에 반영되는 모습 그대로!)
      const previewHtml = `
        <section class="profile-banner-card ${st.banner}">
          <div style="display:flex; align-items:center; gap:16px;">
            ${cos.renderAvatarBadge(p, 'lg')}
            <div style="flex:1; min-width:0;">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:5px;">
                <span class="title-pill">${titleObj.preview} ${esc(titleObj.label)}</span>
              </div>
              <div class="profile-name" style="font-size:21px;">${esc(p.displayName)}</div>
              <div class="profile-focus" style="margin-top:4px;">
                ⚡ 누적 ${p.totalXp} XP · 🔥 ${p.streak}일 연속 · 🗺️ ${p.completedStages.length}/6단계
              </div>
            </div>
          </div>
          <div style="margin-top:14px; display:flex; align-items:center; justify-content:space-between; font-size:12px; font-weight:800; opacity:0.9;">
            <span>🎨 꾸미기 아이템 수집</span>
            <span>${count.unlocked} / ${count.total}개 열림</span>
          </div>
          <div class="progress-track" style="margin-top:6px;">
            <div class="progress-fill" style="width:${Math.round((count.unlocked / count.total) * 100)}%"></div>
          </div>
        </section>
      `;

      const tabsHtml = tabs.map((t) => `
        <button type="button" class="studio-tab ${activeCategory === t.id ? 'active' : ''}" data-cat="${t.id}">
          ${t.label}
        </button>
      `).join('');

      const list = cos[activeCategory] || [];
      const itemsHtml = list.map((item) => {
        const unlocked = cos.isUnlocked(p, item);
        let equipped = false;
        if (activeCategory === 'avatars') equipped = p.avatar === item.emoji;
        else if (activeCategory === 'frames') equipped = st.frame === item.id;
        else if (activeCategory === 'banners') equipped = st.banner === item.id;
        else if (activeCategory === 'titles') equipped = st.title === item.id;
        else if (activeCategory === 'charms') equipped = st.charm === item.id;

        let previewEl = '';
        if (activeCategory === 'avatars') {
          previewEl = `<span class="cosmetic-preview">${item.emoji}</span>`;
        } else if (activeCategory === 'frames') {
          previewEl = `<div class="styled-avatar avatar-sm ${item.id}" style="width:42px; height:42px; font-size:20px;"><span>${p.avatar}</span></div>`;
        } else if (activeCategory === 'banners') {
          previewEl = `<div class="cosmetic-swatch ${item.id}"></div>`;
        } else if (activeCategory === 'titles') {
          previewEl = `<span class="cosmetic-preview">${item.preview}</span>`;
        } else {
          previewEl = `<span class="cosmetic-preview">${item.emoji || '🚫'}</span>`;
        }

        const unlockLabel = unlocked
          ? (equipped ? '장착 중 ✨' : '터치해서 꾸미기')
          : `🔒 ${item.unlockText}<br/>(${cos.getProgressHint(p, item)})`;

        return `
          <button
            type="button"
            class="cosmetic-item ${equipped ? 'equipped' : ''} ${unlocked ? '' : 'locked'}"
            data-item-id="${item.id}"
            data-unlocked="${unlocked ? '1' : '0'}"
          >
            ${equipped ? `<span class="cosmetic-badge-eq">ON</span>` : ''}
            ${previewEl}
            <div class="cosmetic-name">${esc(item.label)}</div>
            <div class="cosmetic-unlock">${unlockLabel}</div>
          </button>
        `;
      }).join('');

      container.innerHTML = `
        ${previewHtml}

        <div class="card" style="margin-top:14px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <div>
              <h2 class="section-title" style="margin-bottom:2px;">🎨 내 프로필 꾸미기</h2>
              <p class="section-sub">열심히 공부해서 XP와 단계를 채우면 새 아이템이 열려요!</p>
            </div>
          </div>

          <div class="studio-tabs">${tabsHtml}</div>
          <div class="cosmetic-grid">${itemsHtml}</div>
        </div>
      `;

      container.querySelectorAll('.studio-tab').forEach((btn) => {
        btn.onclick = () => {
          if (global.AppSound) global.AppSound.tap();
          activeCategory = btn.dataset.cat;
          draw();
        };
      });

      container.querySelectorAll('.cosmetic-item').forEach((btn) => {
        btn.onclick = () => {
          const itemId = btn.dataset.itemId;
          const item = list.find((x) => x.id === itemId);
          if (!item) return;

          if (btn.dataset.unlocked !== '1') {
            if (global.AppSound) global.AppSound.tap();
            global.AppFeedback.showToast(`🔒 "${item.label}"은 ${item.unlockText} 시 열려요! (${cos.getProgressHint(p, item)})`, 2600);
            return;
          }

          if (activeCategory === 'avatars') {
            global.AppStorage.updateProfileStyle(profileId, { avatar: item.emoji });
          } else if (activeCategory === 'frames') {
            global.AppStorage.updateProfileStyle(profileId, { frame: item.id });
          } else if (activeCategory === 'banners') {
            global.AppStorage.updateProfileStyle(profileId, { banner: item.id });
          } else if (activeCategory === 'titles') {
            global.AppStorage.updateProfileStyle(profileId, { title: item.id });
          } else if (activeCategory === 'charms') {
            global.AppStorage.updateProfileStyle(profileId, { charm: item.id });
          }

          if (global.AppSound) global.AppSound.heart();
          app.refreshHeader();
          global.AppFeedback.showToast(`✨ "${item.label}" 스타일을 적용했어요!`, 1600);
          draw();
        };
      });
    }

    draw();
  }

  global.CustomizeView = { render };
})(window);
