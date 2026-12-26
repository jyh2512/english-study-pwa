(function (global) {
  function render(container, app, profileId) {
    const esc = global.AppFeedback.escapeHtml;
    let activeCategory = 'avatars';
    let photoDraft = { rawImg: null, style: 'pastel', dataUrl: null };

    const tabs = [
      { id: 'photo', label: '📸 내 사진' },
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
      const count = cos.getOwnedCount(p);

      const previewHtml = `
        <section class="profile-banner-card ${st.banner}">
          <div style="display:flex; align-items:center; gap:16px;">
            ${cos.renderAvatarBadge(p, 'lg')}
            <div style="flex:1; min-width:0;">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:5px;">
                <span class="title-pill">${titleObj.preview} ${esc(titleObj.label)}</span>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                <div class="profile-name" style="font-size:21px;">${esc(p.displayName)}</div>
                <button type="button" class="icon-btn" id="studio-rename-btn" title="캐릭터 이름 바꾸기" style="width:28px; height:28px; font-size:13px;">✏️</button>
              </div>
              <div class="profile-focus" style="margin-top:4px;">
                🪙 보유 포인트 <strong>${(p.points || 0).toLocaleString()} P</strong> · ⚡ ${p.totalXp} XP
              </div>
            </div>
          </div>
          <div style="margin-top:14px; display:flex; align-items:center; justify-content:space-between; font-size:12px; font-weight:800; opacity:0.9;">
            <span>🛍️ 내 꾸미기 컬렉션</span>
            <span>${count.owned} / ${count.total}개 보유</span>
          </div>
          <div class="progress-track" style="margin-top:6px;">
            <div class="progress-fill" style="width:${Math.round((count.owned / count.total) * 100)}%"></div>
          </div>
        </section>
      `;

      const tabsHtml = tabs.map((t) => `
        <button type="button" class="studio-tab ${activeCategory === t.id ? 'active' : ''}" data-cat="${t.id}">
          ${t.label}
        </button>
      `).join('');

      let bodyHtml = '';

      if (activeCategory === 'photo') {
        const previewSrc = photoDraft.dataUrl || p.avatarImage;
        bodyHtml = `
          <div class="photo-studio-box">
            <div class="photo-preview-circle">
              ${previewSrc ? `<img src="${previewSrc}" alt="내 캐릭터 사진" />` : `<span>${p.avatar}</span>`}
            </div>
            <p class="section-sub" style="margin-bottom:10px;">
              내 사진을 올리면 기기 안에서 바로 귀여운 캐릭터 일러스트로 변신해요! (외부 서버로 전송되지 않아 안전해요 🔒)
            </p>
            <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
              <label class="btn btn-primary btn-sm" style="cursor:pointer;">
                📸 사진 선택 / 촬영
                <input type="file" accept="image/*" id="studio-photo-input" style="display:none;" />
              </label>
              ${p.avatarImage ? `<button type="button" class="btn btn-outline btn-sm" id="studio-photo-clear">이모지로 돌아가기</button>` : ''}
            </div>

            ${photoDraft.rawImg ? `
              <div style="margin-top:14px;">
                <div style="font-size:12.5px; font-weight:800; color:var(--text-sub); margin-bottom:6px;">캐릭터 화풍을 골라 보세요!</div>
                <div class="chip-grid cols-2">
                  ${global.AppPhotoCartoon.STYLES.map((s) => `
                    <button type="button" class="select-chip studio-style-btn ${photoDraft.style === s.id ? 'active' : ''}" data-style="${s.id}">
                      ${s.label}
                    </button>
                  `).join('')}
                </div>
                <button type="button" class="btn btn-success btn-full" id="studio-photo-save" style="margin-top:12px;">
                  ✨ 이 캐릭터 사진으로 프로필 적용하기
                </button>
              </div>
            ` : ''}
          </div>
        `;
      } else {
        const list = cos[activeCategory] || [];
        bodyHtml = `
          <div class="cosmetic-grid">
            ${list.map((item) => {
              const owned = cos.isOwned(p, item);
              let equipped = false;
              if (activeCategory === 'avatars') equipped = !p.avatarImage && p.avatar === item.emoji;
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

              const tier = cos.getTierMeta(item);
              const myPts = p.points || 0;
              const savePct = item.price > 0 ? Math.min(100, Math.round((myPts / item.price) * 100)) : 100;
              const statusLabel = owned
                ? (equipped ? '장착 중 ✨' : '보유 중 · 터치 장착')
                : `
                  <span style="color:#A66A08; font-weight:900;">🪙 ${item.price.toLocaleString()} P</span>
                  <div class="mini-save-track"><div class="mini-save-fill" style="width:${savePct}%"></div></div>
                `;

              return `
                <button
                  type="button"
                  class="cosmetic-item ${equipped ? 'equipped' : ''} ${owned ? '' : 'locked'} ${tier ? tier.cls : ''}"
                  data-item-id="${item.id}"
                >
                  ${equipped ? `<span class="cosmetic-badge-eq">ON</span>` : (tier ? `<span class="cosmetic-tier-pill ${tier.cls}">${tier.text}</span>` : '')}
                  ${previewEl}
                  <div class="cosmetic-name">${esc(item.label)}</div>
                  <div class="cosmetic-unlock">${statusLabel}</div>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      container.innerHTML = `
        ${previewHtml}

        <div class="card" style="margin-top:14px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <div>
              <h2 class="section-title" style="margin-bottom:2px;">🛍️ 포인트 캐릭터 상점 & 꾸미기</h2>
              <p class="section-sub">공부해서 모은 포인트(🪙)로 아이템을 사고 나만의 캐릭터를 꾸며요!</p>
            </div>
          </div>

          <div class="studio-tabs">${tabsHtml}</div>
          ${bodyHtml}
        </div>
      `;

      container.querySelectorAll('.studio-tab').forEach((btn) => {
        btn.onclick = () => {
          if (global.AppSound) global.AppSound.tap();
          activeCategory = btn.dataset.cat;
          draw();
        };
      });

      const studioRenameBtn = container.querySelector('#studio-rename-btn');
      if (studioRenameBtn) {
        studioRenameBtn.onclick = () => {
          global.AppFeedback.showModal(`
            <div class="modal-emoji">✏️</div>
            <h2 class="modal-title">내 캐릭터 이름 바꾸기</h2>
            <p class="modal-desc">첫 화면과 응원 보드에 표시되는 나만의 캐릭터 이름이에요!</p>
            <input type="text" class="text-input" id="st-rename-input" maxlength="12" value="${esc(p.displayName)}" placeholder="예: 피치, 코코, 로키" />
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn btn-outline" style="flex:1;" id="st-ren-cancel">취소</button>
              <button type="button" class="btn btn-primary" style="flex:1;" id="st-ren-save">저장</button>
            </div>
          `, (root, close) => {
            const inp = root.querySelector('#st-rename-input');
            setTimeout(() => inp.focus(), 50);
            root.querySelector('#st-ren-cancel').onclick = () => close();
            root.querySelector('#st-ren-save').onclick = () => {
              global.AppStorage.renameProfile(profileId, inp.value);
              close();
              app.refreshHeader();
              global.AppFeedback.showToast('캐릭터 이름을 바꿨어요! ✨');
              draw();
            };
          });
        };
      }

      if (activeCategory === 'photo') {
        const photoInput = container.querySelector('#studio-photo-input');
        if (photoInput) {
          photoInput.onchange = async (ev) => {
            const file = ev.target.files && ev.target.files[0];
            if (!file) return;
            try {
              const img = await global.AppPhotoCartoon.loadImageFromFile(file);
              photoDraft.rawImg = img;
              photoDraft.dataUrl = global.AppPhotoCartoon.renderCartoonDataUrl(img, photoDraft.style);
              global.AppFeedback.showToast('🎨 캐릭터 변환 완료! 마음에 드는 화풍을 골라 보세요!');
              draw();
            } catch (err) {
              global.AppFeedback.showToast('사진을 읽지 못했어요.');
            }
          };
        }
        container.querySelectorAll('.studio-style-btn').forEach((btn) => {
          btn.onclick = () => {
            photoDraft.style = btn.dataset.style;
            if (photoDraft.rawImg) {
              photoDraft.dataUrl = global.AppPhotoCartoon.renderCartoonDataUrl(photoDraft.rawImg, photoDraft.style);
            }
            draw();
          };
        });
        const saveBtn = container.querySelector('#studio-photo-save');
        if (saveBtn) {
          saveBtn.onclick = () => {
            if (!photoDraft.dataUrl) return;
            global.AppStorage.updateProfileStyle(profileId, { avatarImage: photoDraft.dataUrl });
            photoDraft = { rawImg: null, style: 'pastel', dataUrl: null };
            if (global.AppSound) global.AppSound.complete();
            global.AppFeedback.burstConfetti(20);
            app.refreshHeader();
            global.AppFeedback.showToast('📸 나만의 캐릭터 프로필 사진이 등록됐어요!');
            draw();
          };
        }
        const clearBtn = container.querySelector('#studio-photo-clear');
        if (clearBtn) {
          clearBtn.onclick = () => {
            global.AppStorage.updateProfileStyle(profileId, { avatarImage: null });
            app.refreshHeader();
            global.AppFeedback.showToast('기본 이모지 캐릭터로 되돌렸어요.');
            draw();
          };
        }
        return;
      }

      const list = cos[activeCategory] || [];
      container.querySelectorAll('.cosmetic-item').forEach((btn) => {
        btn.onclick = () => {
          const item = list.find((x) => x.id === btn.dataset.itemId);
          if (!item) return;

          if (!cos.isOwned(p, item)) {
            const need = item.price - (p.points || 0);
            if (need > 0) {
              if (global.AppSound) global.AppSound.wrong();
              global.AppFeedback.showToast(`🪙 ${need.toLocaleString()} P가 더 필요해요! 매일 꾸준히 공부해서 모아 봐요 💪`, 2600);
              return;
            }
            global.AppFeedback.showModal(`
              <div class="modal-emoji">${item.emoji || item.preview || '✨'}</div>
              <h2 class="modal-title">"${esc(item.label)}" 구매할까요?</h2>
              <p class="modal-desc">열심히 모은 <strong>🪙 ${(p.points || 0).toLocaleString()} P</strong> 중 <strong>${item.price.toLocaleString()} P</strong>를 사용해 바로 장착할 수 있어요!</p>
              <div style="display:flex; gap:8px;">
                <button type="button" class="btn btn-outline" style="flex:1;" id="buy-cancel">더 모을래요</button>
                <button type="button" class="btn btn-primary" style="flex:1;" id="buy-confirm">🪙 ${item.price.toLocaleString()} P 구매</button>
              </div>
            `, (root, close) => {
              root.querySelector('#buy-cancel').onclick = () => close();
              root.querySelector('#buy-confirm').onclick = () => {
                const res = global.AppStorage.purchaseCosmetic(profileId, item.id, item.price);
                close();
                if (res.ok) {
                  equipItem(item);
                  global.AppFeedback.burstConfetti(28);
                  global.AppFeedback.showToast(`🎉 "${item.label}" 구매 & 장착 완료! (남은 포인트: ${res.pointsLeft.toLocaleString()} P)`);
                }
              };
            });
            return;
          }

          equipItem(item);
          global.AppFeedback.showToast(`✨ "${item.label}" 스타일을 적용했어요!`, 1500);
        };
      });

      function equipItem(item) {
        if (activeCategory === 'avatars') {
          global.AppStorage.updateProfileStyle(profileId, { avatar: item.emoji, clearPhoto: true });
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
        draw();
      }
    }

    draw();
  }

  global.CustomizeView = { render };
})(window);
