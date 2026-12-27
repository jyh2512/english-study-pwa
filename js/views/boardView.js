(function (global) {
  function render(container, app, profileId) {
    const p = global.AppStorage.getProfile(profileId);
    const participants = global.AppStorage.getTodayParticipants();
    const esc = global.AppFeedback.escapeHtml;
    const weekDays = global.AppStorage.getRecent7Days(profileId);
    const todayXp = global.AppStorage.getTodayXp(profileId);
    const gm = global.AppCurriculum.getGradeMeta(p.grade);

    const weekHtml = weekDays.map((d) => {
      const cls = [
        'week-day',
        d.isToday ? 'today' : '',
        d.studied ? 'studied' : d.frozen ? 'frozen' : ''
      ].filter(Boolean).join(' ');
      const symbol = d.studied ? '✓' : d.frozen ? '❄️' : '·';
      return `
        <div class="${cls}">
          <span>${d.label}</span>
          <div class="week-dot">${symbol}</div>
          <span style="font-size:10px;">${d.xp ? `${d.xp}` : '-'}</span>
        </div>
      `;
    }).join('');

    const badgesHtml = global.AppBadges.badges.map((b) => {
      const unlocked = p.badges.includes(b.id);
      return `
        <div class="badge-tile ${unlocked ? 'unlocked' : 'locked'}">
          <span class="badge-emoji">${b.emoji}</span>
          <div class="badge-name">${esc(b.name)}</div>
          <div class="badge-desc">${esc(b.desc)}</div>
        </div>
      `;
    }).join('');

    const stickerSectionHtml = gm.band === 'junior'
      ? `
        <div class="card">
          <h3 class="section-title">🌟 내 스티커북 (${p.stickers.length}/${global.AppBadges.stickers.length})</h3>
          <p class="section-sub">학습 단계를 완료할 때마다 반짝 스티커가 채워져요!</p>
          <div class="badge-grid">
            ${global.AppBadges.stickers.map((s) => {
              const owned = p.stickers.includes(s.id);
              return `
                <div class="badge-tile ${owned ? 'unlocked' : 'locked'}">
                  <span class="badge-emoji">${s.emoji}</span>
                  <div class="badge-name">${esc(s.name)}</div>
                  <div class="badge-desc">${owned ? '획득 완료!' : '아직 잠겨있어요'}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `
      : '';

    const familyRowsHtml = participants.map((member, idx) => {
      const pct = Math.min(100, Math.round((member.todayXp / member.dailyGoalXp) * 100));
      const isMe = member.id === profileId;
      const cos = global.AppCosmetics;
      const titleObj = cos ? cos.getTitleObj(member) : null;
      const avatarHtml = cos ? cos.renderAvatarBadge(member, 'sm') : `<span style="font-size:26px;">${member.avatar}</span>`;
      const medal = member.todayPoints > 0 && idx === 0 ? '🥇' : member.todayPoints > 0 && idx === 1 ? '🥈' : member.todayPoints > 0 && idx === 2 ? '🥉' : '🌱';
      return `
        <div class="family-cheer-row" style="flex-direction:column; align-items:stretch; gap:8px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
            <div style="display:flex; align-items:center; gap:9px;">
              <span style="font-size:16px;">${medal}</span>
              ${avatarHtml}
              <div>
                <div style="font-size:14px; font-weight:800; display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                  <span>${esc(member.displayName)}</span>
                  ${titleObj ? `<span class="title-pill" style="font-size:10.5px; padding:2px 7px;">${titleObj.preview} ${esc(titleObj.label)}</span>` : ''}
                  ${isMe ? '<span style="font-size:11px; color:var(--accent-dark);">(나)</span>' : (member.isLocal ? '' : '<span style="font-size:11px; color:var(--text-sub);">(공유 친구)</span>')}
                </div>
                <div style="font-size:12px; color:var(--text-sub);">
                  오늘 <strong style="color:#A66A08;">🪙 +${member.todayPoints} P</strong> · ${member.todayXp}/${member.dailyGoalXp} XP · 🔥 ${member.streak}일
                </div>
              </div>
            </div>
            <button type="button" class="btn btn-soft btn-sm cheer-btn" data-target="${member.id}">
              👏 ${member.cheersReceived || 0}
            </button>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="progress-track" style="height:7px; flex:1;">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
            <span style="font-size:11px; font-weight:800; color:var(--text-sub);">${pct >= 100 ? '🏅 목표 달성!' : `${pct}%`}</span>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="summary-grid">
        <div class="summary-tile">
          <div class="summary-label">🪙 보유 포인트</div>
          <div class="summary-value" style="color:#A66A08;">${p.points || 0} P</div>
        </div>
        <div class="summary-tile">
          <div class="summary-label">🔥 연속 학습일</div>
          <div class="summary-value" style="color:#D67A1E;">${p.streak}일 <span style="font-size:12px; color:var(--text-sub);">(최고 ${p.bestStreak}일)</span></div>
        </div>
        <div class="summary-tile">
          <div class="summary-label">🎯 오늘 목표</div>
          <div class="summary-value">${todayXp} / ${p.dailyGoalXp}</div>
        </div>
        <div class="summary-tile">
          <div class="summary-label">❄️ 무료 휴식권</div>
          <div class="summary-value" style="color:var(--freeze);">${p.freezes}개 남음</div>
        </div>
      </div>

      <div class="card">
        <h3 class="section-title">📅 이번 주 학습 기록</h3>
        <p class="section-sub">매일 조금씩 쌓이는 노력이 가장 멋져요! (❄️은 휴식권으로 지킨 날)</p>
        <div class="week-strip">${weekHtml}</div>
      </div>

      ${stickerSectionHtml}

      <div class="card">
        <h3 class="section-title">🏅 주간 · 도전 배지 (${p.badges.length}/${global.AppBadges.badges.length})</h3>
        <p class="section-sub">즐겁게 공부하다 보면 배지가 하나씩 반짝 열려요.</p>
        <div class="badge-grid">${badgesHtml}</div>
      </div>

      <div class="card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:4px;">
          <h3 class="section-title" style="margin:0; display:flex; align-items:center; gap:6px;">
            <span>💛 우리 함께 응원 보드</span>
            ${global.AppCloudSync && global.AppCloudSync.isConnected()
              ? `<span style="font-size:10.5px; font-weight:800; color:var(--success-dark); background:var(--success-bg); padding:2px 7px; border-radius:999px;">🟢 실시간 v13</span>`
              : `<span style="font-size:10.5px; font-weight:800; color:var(--text-sub); background:var(--bg-soft); padding:2px 7px; border-radius:999px;">⏳ 연결 중 v13</span>`}
          </h3>
          <button type="button" class="btn btn-outline btn-sm" id="btn-board-share">🔄 새로고침</button>
        </div>
        <p class="section-sub">서로 다른 휴대폰에서 공부하는 가족·친구들의 오늘 포인트가 실시간으로 표시돼요!</p>
        <div class="family-cheer-list">${familyRowsHtml}</div>
      </div>

      <div class="card">
        <div style="font-size:14px; font-weight:800; margin-bottom:4px;">🐾 내 캐릭터 설정 (${esc(p.displayName)})</div>
        <div style="font-size:12px; color:var(--text-sub); margin-bottom:12px;">공부 코스·교과서·하루 목표·비밀번호를 언제든 바꿀 수 있어요.</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="btn-board-course">⚙️ 코스·교과서·목표</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-change-pin">🔒 비밀번호 변경</button>
          <button type="button" class="btn btn-soft btn-sm" id="btn-board-logout">캐릭터 전환</button>
        </div>
      </div>
    `;

    container.querySelectorAll('.cheer-btn').forEach((btn) => {
      btn.onclick = () => {
        const targetId = btn.dataset.target;
        const count = global.AppStorage.sendCheer(targetId);
        if (global.AppSound) global.AppSound.heart();
        btn.textContent = `👏 ${count}`;
        global.AppFeedback.showToast('따뜻한 응원을 보냈어요! 💛');
      };
    });

    const boardShareBtn = container.querySelector('#btn-board-share');
    if (boardShareBtn) {
      boardShareBtn.onclick = async () => {
        if (global.AppSound) global.AppSound.tap();
        if (global.AppCloudSync) {
          await global.AppCloudSync.syncAllLocalProfiles();
          global.AppFeedback.showToast('🟢 실시간 응원 보드를 최신화했어요!', 1800);
        }
      };
    }

    const courseBtn = container.querySelector('#btn-board-course');
    if (courseBtn) {
      courseBtn.onclick = () => global.PathMapView.openCourseSettingsModal(profileId, app);
    }

    const changePinBtn = container.querySelector('#btn-change-pin');
    if (changePinBtn) {
      changePinBtn.onclick = () => {
        global.AppFeedback.showModal(`
          <div class="modal-emoji">🔒</div>
          <h2 class="modal-title">${esc(p.displayName)} 비밀번호 변경</h2>
          <p class="modal-desc">새로 사용할 4자리 숫자 비밀번호를 입력해 주세요.</p>
          <input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" class="text-input" id="new-pin-input" placeholder="숫자 4자리 (예: 1234)" style="text-align:center; letter-spacing:6px; font-size:20px;" />
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-outline" style="flex:1;" id="pin-ch-cancel">취소</button>
            <button type="button" class="btn btn-primary" style="flex:1;" id="pin-ch-save">저장</button>
          </div>
        `, (root, close) => {
          const inp = root.querySelector('#new-pin-input');
          setTimeout(() => inp.focus(), 50);
          root.querySelector('#pin-ch-cancel').onclick = () => close();
          root.querySelector('#pin-ch-save').onclick = () => {
            const val = (inp.value || '').trim();
            if (!/^\d{4}$/.test(val)) {
              global.AppFeedback.showToast('숫자 4자리를 정확히 입력해 주세요!');
              return;
            }
            global.AppStorage.setProfilePin(profileId, val);
            close();
            global.AppFeedback.showToast('새 비밀번호로 변경했어요! 🔒');
          };
        });
      };
    }

    const logoutBtn = container.querySelector('#btn-board-logout');
    if (logoutBtn) logoutBtn.onclick = () => app.logout();
  }

  global.BoardView = { render };
})(window);
