(function (global) {
  function getGradeStagesCount(profileId) {
    if (profileId === 'g3') return global.Grade3Data.stages.length;
    if (profileId === 'g5') return global.Grade5Data.stages.length;
    return global.Grade8Data.stages.length;
  }

  function render(container, app) {
    const state = global.AppStorage.getState();
    const esc = global.AppFeedback.escapeHtml;
    const ids = ['g3', 'g5', 'g8'];

    const cardsHtml = ids.map((id) => {
      const p = state.profiles[id];
      const todayXp = global.AppStorage.getTodayXp(id);
      const xpPct = Math.min(100, Math.round((todayXp / p.dailyGoalXp) * 100));
      const totalStages = getGradeStagesCount(id);
      const doneStages = p.completedStages.length;

      let extraChip = '';
      if (id === 'g3') {
        extraChip = `🌟 스티커 ${p.stickers.length}개`;
      } else if (id === 'g5') {
        extraChip = `📘 익힌 단어 ${p.masteredWords.length}개`;
      } else {
        const activeWrong = p.wrongNotes.filter((n) => !n.resolved).length;
        extraChip = `📝 오답노트 ${activeWrong}문제`;
      }

      return `
        <div class="profile-card ${id}" role="button" tabindex="0" data-profile="${id}">
          <div class="profile-card-top">
            <div class="profile-avatar-circle">${p.avatar}</div>
            <div class="profile-meta">
              <span class="profile-grade-tag">${esc(p.gradeLabel)}</span>
              <div class="profile-name-row">
                <h2 class="profile-name">${esc(p.displayName)}</h2>
                <button type="button" class="icon-btn rename-btn" data-rename="${id}" title="이름 바꾸기" aria-label="${esc(p.displayName)} 이름 바꾸기">✏️</button>
              </div>
              <p class="profile-focus">${esc(p.focusText)}</p>
            </div>
          </div>

          <div class="profile-metrics">
            <span class="metric-chip">🔥 ${p.streak}일 연속</span>
            <span class="metric-chip">🗺️ ${doneStages}/${totalStages}단계</span>
            <span class="metric-chip">${extraChip}</span>
          </div>

          <div class="profile-progress-wrap">
            <div class="profile-progress-label">
              <span>오늘의 목표 XP</span>
              <span>${todayXp} / ${p.dailyGoalXp} XP ${todayXp >= p.dailyGoalXp ? '🏅' : ''}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${xpPct}%"></div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <section class="home-hero">
        <div class="home-badge">🏡 초3 · 초5 · 중2 함께 쓰는 영어 공부</div>
        <h1 class="home-title">우리집 영어놀이터</h1>
        <p class="home-desc">내 프로필을 누르면 오늘의 학습 길로 바로 들어가요!</p>
      </section>

      <div class="profile-list">
        ${cardsHtml}
      </div>

      <div class="home-footer-note">
        <span>💾 모든 학습 기록·스티커·오답노트는 이 기기에 자동 저장돼요.</span>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-outline btn-sm" id="btn-backup">기록 백업/복원</button>
        </div>
      </div>
    `;

    container.querySelectorAll('.profile-card').forEach((card) => {
      const openProfile = () => {
        if (global.AppSound) global.AppSound.tap();
        app.selectProfile(card.dataset.profile);
      };
      card.addEventListener('click', (e) => {
        if (e.target.closest('.rename-btn')) return;
        openProfile();
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProfile();
        }
      });
    });

    container.querySelectorAll('.rename-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.dataset.rename;
        const p = global.AppStorage.getProfile(pid);
        global.AppFeedback.showModal(`
          <div class="modal-emoji">${p.avatar}</div>
          <h2 class="modal-title">${esc(p.gradeLabel)} 이름 바꾸기</h2>
          <p class="modal-desc">아이의 애칭이나 이름을 적어 주세요.</p>
          <input type="text" class="text-input" id="rename-input" maxlength="12" value="${esc(p.displayName)}" placeholder="예: 지우, 서연, 민준" />
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-outline" style="flex:1;" id="rename-cancel">취소</button>
            <button type="button" class="btn btn-primary" style="flex:1;" id="rename-save">저장</button>
          </div>
        `, (root, close) => {
          const input = root.querySelector('#rename-input');
          setTimeout(() => input.focus(), 50);
          root.querySelector('#rename-cancel').onclick = () => close();
          root.querySelector('#rename-save').onclick = () => {
            global.AppStorage.renameProfile(pid, input.value);
            close();
            global.AppFeedback.showToast('이름을 바꿨어요!');
            app.render();
          };
        });
      });
    });

    const backupBtn = container.querySelector('#btn-backup');
    if (backupBtn) {
      backupBtn.onclick = () => {
        const json = global.AppStorage.exportJson();
        global.AppFeedback.showModal(`
          <div class="modal-emoji">💾</div>
          <h2 class="modal-title">학습 기록 백업 · 복원</h2>
          <p class="modal-desc">다른 기기로 옮길 때 기록을 파일로 저장하거나 불러올 수 있어요.</p>
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:14px;">
            <button type="button" class="btn btn-primary btn-full" id="do-export">백업 파일(JSON) 내려받기</button>
            <label class="btn btn-outline btn-full" style="cursor:pointer;">
              백업 파일 불러오기
              <input type="file" accept="application/json" id="do-import" style="display:none;" />
            </label>
          </div>
          <button type="button" class="btn btn-soft btn-sm" id="backup-close">닫기</button>
        `, (root, close) => {
          root.querySelector('#backup-close').onclick = () => close();
          root.querySelector('#do-export').onclick = () => {
            const blob = new Blob([json], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `english-study-backup-${global.AppStorage.getTodayStr()}.json`;
            a.click();
            URL.revokeObjectURL(url);
            global.AppFeedback.showToast('백업 파일을 저장했어요!');
          };
          root.querySelector('#do-import').onchange = (ev) => {
            const file = ev.target.files && ev.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              try {
                global.AppStorage.importJson(reader.result);
                close();
                global.AppFeedback.showToast('학습 기록을 복원했어요!');
                app.render();
              } catch (err) {
                global.AppFeedback.showToast('백업 파일을 읽지 못했어요.');
              }
            };
            reader.readAsText(file);
          };
        });
      };
    }
  }

  global.ProfileSelectView = { render };
})(window);
