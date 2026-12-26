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
    let selectedId = null;
    let pinBuffer = '';
    let autoLoginChecked = true;
    let errorMsg = '';

    function renderScreen() {
      if (selectedId) {
        renderPinLogin();
        return;
      }

      const cardsHtml = ids.map((id) => {
        const p = state.profiles[id];
        const todayXp = global.AppStorage.getTodayXp(id);
        const xpPct = Math.min(100, Math.round((todayXp / p.dailyGoalXp) * 100));
        const totalStages = getGradeStagesCount(id);
        const doneStages = p.completedStages.length;
        const hasPin = Boolean(p.pin);
        const cos = global.AppCosmetics;
        const bannerCls = cos ? cos.getBannerClass(p) : 'banner_basic';
        const titleObj = cos ? cos.getTitleObj(p) : null;
        const avatarHtml = cos
          ? cos.renderAvatarBadge(p, 'md')
          : `<div class="profile-avatar-circle">${p.avatar}</div>`;

        return `
          <div class="profile-card ${id} ${bannerCls !== 'banner_basic' ? bannerCls : ''}" role="button" tabindex="0" data-profile="${id}">
            <div class="profile-card-top">
              ${avatarHtml}
              <div class="profile-meta">
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:4px;">
                  <span class="profile-grade-tag" style="margin-bottom:0;">${esc(p.gradeLabel)}</span>
                  ${titleObj ? `<span class="title-pill">${titleObj.preview} ${esc(titleObj.label)}</span>` : ''}
                  <span class="login-status-pill ${hasPin ? 'set' : ''}">
                    ${hasPin ? '🔒 비밀번호' : '✨ 첫 로그인'}
                  </span>
                </div>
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
              <span class="metric-chip">⚡ 누적 ${p.totalXp}XP</span>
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
          <div class="home-badge">🔐 개인 로그인 · 자동 로그인 지원</div>
          <h1 class="home-title">우리집 영어놀이터</h1>
          <p class="home-desc">내 프로필을 눌러 로그인하면 다음부터는 자동으로 바로 들어가요!</p>
        </section>

        <div class="profile-list">
          ${cardsHtml}
        </div>

        <div class="home-footer-note">
          <span>💾 각자의 비밀번호·학습 기록·스티커·오답노트는 이 기기에 안전하게 저장돼요.</span>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-outline btn-sm" id="btn-backup">기록 백업/복원</button>
          </div>
        </div>
      `;

      container.querySelectorAll('.profile-card').forEach((card) => {
        const choose = () => {
          if (global.AppSound) global.AppSound.tap();
          selectedId = card.dataset.profile;
          pinBuffer = '';
          errorMsg = '';
          app.applyTheme(selectedId);
          renderScreen();
        };
        card.addEventListener('click', (e) => {
          if (e.target.closest('.rename-btn')) return;
          choose();
        });
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            choose();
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
              renderScreen();
            };
          });
        });
      });

      const backupBtn = container.querySelector('#btn-backup');
      if (backupBtn) {
        backupBtn.onclick = () => openBackupModal(app);
      }
    }

    function renderPinLogin() {
      const p = global.AppStorage.getProfile(selectedId);
      const isFirstSetup = !p.pin;

      const dotsHtml = [0, 1, 2, 3].map((i) => {
        const filled = i < pinBuffer.length;
        return `<span class="pin-dot ${filled ? 'filled' : ''} ${errorMsg ? 'error' : ''}"></span>`;
      }).join('');

      container.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
          <button type="button" class="btn btn-outline btn-sm" id="btn-back-profiles">← 다른 프로필 선택</button>
          <span style="font-size:12px; font-weight:800; color:var(--text-sub);">${esc(p.gradeLabel)}</span>
        </div>

        <div class="login-panel">
          <div style="margin-bottom:10px; display:flex; justify-content:center;">
            ${global.AppCosmetics ? global.AppCosmetics.renderAvatarBadge(p, 'lg') : `<div style="font-size:52px;">${p.avatar}</div>`}
          </div>
          <h2 class="section-title" style="font-size:20px; margin-bottom:4px;">${esc(p.displayName)} 로그인</h2>
          <p class="section-sub">
            ${isFirstSetup
              ? '처음 접속했어요! 나만의 4자리 비밀번호(예: 생일 4자리)를 정해 주세요.'
              : '내 4자리 비밀번호를 눌러 오늘의 학습으로 들어가요!'}
          </p>

          <div class="pin-dots" aria-label="비밀번호 4자리">${dotsHtml}</div>
          <div class="pin-error-msg">${esc(errorMsg)}</div>

          <label class="auto-login-row">
            <input type="checkbox" id="chk-auto-login" ${autoLoginChecked ? 'checked' : ''} />
            <span>다음부터 자동으로 바로 로그인</span>
          </label>

          <div class="pin-keypad">
            ${['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n) => `
              <button type="button" class="pin-key" data-digit="${n}">${n}</button>
            `).join('')}
            <button type="button" class="pin-key action" id="pin-clear">지우기</button>
            <button type="button" class="pin-key" data-digit="0">0</button>
            <button type="button" class="pin-key action" id="pin-del">⌫</button>
          </div>

          ${!isFirstSetup ? `
            <button type="button" id="btn-forgot-pin" style="font-size:12.5px; color:var(--text-muted); font-weight:700; text-decoration:underline; margin-top:4px;">
              비밀번호를 잊었어요 (초기화)
            </button>
          ` : ''}
        </div>
      `;

      container.querySelector('#btn-back-profiles').onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        selectedId = null;
        pinBuffer = '';
        errorMsg = '';
        app.applyTheme('home');
        renderScreen();
      };

      const chk = container.querySelector('#chk-auto-login');
      if (chk) {
        chk.onchange = () => {
          autoLoginChecked = chk.checked;
        };
      }

      container.querySelectorAll('.pin-key[data-digit]').forEach((btn) => {
        btn.onclick = () => {
          if (pinBuffer.length >= 4) return;
          if (global.AppSound) global.AppSound.tap();
          errorMsg = '';
          pinBuffer += btn.dataset.digit;
          if (pinBuffer.length === 4) {
            handlePinComplete(p, isFirstSetup);
          } else {
            renderPinLogin();
          }
        };
      });

      container.querySelector('#pin-clear').onclick = () => {
        pinBuffer = '';
        errorMsg = '';
        renderPinLogin();
      };

      container.querySelector('#pin-del').onclick = () => {
        pinBuffer = pinBuffer.slice(0, -1);
        errorMsg = '';
        renderPinLogin();
      };

      const forgotBtn = container.querySelector('#btn-forgot-pin');
      if (forgotBtn) {
        forgotBtn.onclick = () => {
          global.AppFeedback.showModal(`
            <div class="modal-emoji">🔓</div>
            <h2 class="modal-title">${esc(p.displayName)} 비밀번호 초기화</h2>
            <p class="modal-desc">
              비밀번호만 지우고 새로 만들 수 있어요.<br/>
              <strong>학습 기록 · 연속 학습일 · 스티커 · 오답노트는 그대로 안전하게 남아있어요!</strong>
            </p>
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn btn-outline" style="flex:1;" id="reset-pin-cancel">취소</button>
              <button type="button" class="btn btn-primary" style="flex:1;" id="reset-pin-ok">초기화하기</button>
            </div>
          `, (root, close) => {
            root.querySelector('#reset-pin-cancel').onclick = () => close();
            root.querySelector('#reset-pin-ok').onclick = () => {
              global.AppStorage.resetProfilePin(selectedId);
              pinBuffer = '';
              errorMsg = '';
              close();
              global.AppFeedback.showToast('비밀번호를 초기화했어요. 새 4자리를 눌러 주세요!');
              renderPinLogin();
            };
          });
        };
      }
    }

    function handlePinComplete(p, isFirstSetup) {
      if (isFirstSetup) {
        global.AppStorage.setProfilePin(selectedId, pinBuffer);
        if (autoLoginChecked) global.AppStorage.setAutoLogin(selectedId);
        else global.AppStorage.clearAutoLogin();
        if (global.AppSound) global.AppSound.correct();
        global.AppFeedback.showToast(`${p.avatar} ${p.displayName} 비밀번호를 저장하고 로그인했어요!`);
        app.selectProfile(selectedId, { isAuto: false });
        return;
      }

      if (global.AppStorage.verifyProfilePin(selectedId, pinBuffer)) {
        if (autoLoginChecked) global.AppStorage.setAutoLogin(selectedId);
        else global.AppStorage.clearAutoLogin();
        if (global.AppSound) global.AppSound.correct();
        app.selectProfile(selectedId, { isAuto: false });
      } else {
        if (global.AppSound) global.AppSound.wrong();
        errorMsg = '비밀번호가 달라요. 다시 눌러 볼까요?';
        pinBuffer = '';
        renderPinLogin();
      }
    }

    renderScreen();
  }

  function openBackupModal(app) {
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
  }

  global.ProfileSelectView = { render };
})(window);
