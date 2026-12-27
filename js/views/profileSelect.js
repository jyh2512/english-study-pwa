(function (global) {
  function render(container, app) {
    const esc = global.AppFeedback.escapeHtml;
    let mode = 'list'; // 'list' | 'pin' | 'signup'
    let selectedId = null;
    let pinBuffer = '';
    let autoLoginChecked = true;
    let errorMsg = '';

    // 첫 로그인 시 기본 프로필용 하루 목표 / 교과서 선택 임시값
    let firstGoalXp = 30;
    let firstTextbook = 'common';

    // 신규 캐릭터 계정 생성 상태 (캐릭터가 곧 계정! 학년 코스는 로그인 후 자유 선택)
    let signupState = {
      displayName: '',
      dailyGoalXp: 30,
      avatar: '🐣',
      avatarImage: null,
      photoStyle: 'pastel',
      rawImgObj: null,
      pin: '',
      autoLogin: true
    };

    const STARTER_CHARACTERS = [
      { emoji: '🐣', label: '병아리' },
      { emoji: '🐱', label: '고양이' },
      { emoji: '🐶', label: '강아지' },
      { emoji: '🐻', label: '곰돌이' },
      { emoji: '🐧', label: '펭귄' },
      { emoji: '🌷', label: '튤립' },
      { emoji: '🌿', label: '새싹' },
      { emoji: '🚀', label: '로켓' }
    ];

    function renderScreen() {
      if (mode === 'pin' && selectedId) {
        renderPinLogin();
      } else if (mode === 'signup') {
        renderSignup();
      } else {
        renderProfileList();
      }
    }

    function renderProfileList() {
      const profiles = global.AppStorage.getAllProfiles();
      const myProfile = global.AppStorage.getLastProfile();
      const cos = global.AppCosmetics;
      const cur = global.AppCurriculum;

      if (!myProfile) {
        app.applyTheme('home');
        container.innerHTML = `
          <section class="home-hero">
            <div class="home-badge">🐾 캐릭터로 로그인하는 영어놀이터</div>
            <h1 class="home-title">우리집 영어놀이터</h1>
            <p class="home-desc">나만의 캐릭터를 만들어 로그인하면 초3~중3 모든 학년을 자유롭게 공부할 수 있어요!</p>
          </section>

          <div class="card" style="text-align:center; padding:32px 20px; margin-top:12px;">
            <div style="font-size:64px; margin-bottom:12px;">🐣</div>
            <h2 class="section-title" style="font-size:19px;">나만의 캐릭터로 시작해 볼까요?</h2>
            <p class="section-sub" style="margin-bottom:20px;">
              마음에 드는 캐릭터(또는 내 사진)와 이름, 비밀번호만 정하면 내 계정이 완성돼요.<br/>
              공부할 학년(초3~중3)은 로그인 후 언제든 바꿀 수 있어요!
            </p>
            <button type="button" class="btn btn-primary btn-full" id="btn-new-account">
              ➕ 내 캐릭터 만들기
            </button>
          </div>

          <div class="home-footer-note">
            <span>💾 한 번 로그인하면 다음부터 자동으로 바로 들어가요.</span>
            <button type="button" class="btn btn-outline btn-sm" id="btn-backup">기록 백업/복원</button>
          </div>
        `;
        container.querySelector('#btn-new-account').onclick = openNewSignup;
        container.querySelector('#btn-backup').onclick = () => openBackupModal(app);
        return;
      }

      const p = myProfile;
      const gm = cur.getGradeMeta(p.grade);
      const course = cur.getCourseForProfile(p);
      const daily = global.AppStorage.syncDailyProgress(p.id, course);
      const todayXp = global.AppStorage.getTodayXp(p.id);
      const todayPts = global.AppStorage.getTodayPoints(p.id);
      const xpPct = Math.min(100, Math.round((todayXp / p.dailyGoalXp) * 100));
      const bannerCls = cos ? cos.getBannerClass(p) : 'banner_basic';
      const titleObj = cos ? cos.getTitleObj(p) : null;

      app.applyTheme('home');

      const quickCharStripHtml = profiles.length > 1
        ? `
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin:8px 0 4px;">
            ${profiles.map((acc) => {
              const isSelected = acc.id === p.id;
              return `
                <button
                  type="button"
                  class="select-chip quick-char-pick ${isSelected ? 'active' : ''}"
                  data-acc="${acc.id}"
                  style="display:flex; align-items:center; gap:6px; padding:6px 11px; border-radius:999px; font-size:12.5px;"
                >
                  <span>${acc.avatar}</span>
                  <span>${esc(acc.displayName)}</span>
                </button>
              `;
            }).join('')}
          </div>
        `
        : '';

      container.innerHTML = `
        <section class="home-hero">
          <div class="home-badge">🐾 캐릭터로 로그인하는 영어놀이터</div>
          <h1 class="home-title">우리집 영어놀이터</h1>
          <p class="home-desc">내 캐릭터를 눌러 오늘의 영어 공부를 시작해요!</p>
        </section>

        ${quickCharStripHtml}

        <div class="profile-banner-card ${bannerCls}" id="my-character-card" role="button" tabindex="0" style="text-align:center; cursor:pointer; margin-top:10px; position:relative;">
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:5px;">
            <button type="button" class="icon-btn rename-btn" data-rename="${p.id}" title="캐릭터 이름 바꾸기">✏️</button>
            <button type="button" class="icon-btn delete-btn" data-delete="${p.id}" title="캐릭터 삭제">🗑️</button>
          </div>

          <div style="display:flex; justify-content:center; margin:8px 0 12px;">
            ${cos.renderAvatarBadge(p, 'lg')}
          </div>

          ${titleObj ? `
            <div style="display:flex; justify-content:center; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
              <span class="title-pill">${titleObj.preview} ${esc(titleObj.label)}</span>
            </div>
          ` : ''}

          <h2 class="profile-name" style="font-size:24px; margin:0 0 4px;">${esc(p.displayName)}</h2>
          <p class="profile-focus" style="margin:0 0 14px;">오늘 모은 포인트 <strong>🪙 +${todayPts} P</strong> · 보유 <strong>${(p.points || 0).toLocaleString()} P</strong></p>

          <div class="profile-metrics" style="justify-content:center; margin-top:0; margin-bottom:14px;">
            <span class="metric-chip">📅 Day ${daily ? daily.dayNumber : 1}</span>
            <span class="metric-chip">🔥 ${p.streak}일 연속</span>
            <span class="metric-chip">📚 최근 코스 ${esc(gm.short)} (${global.AppStorage.getCompletedCountForCourse(p.id, course)}/${course.stages.length})</span>
          </div>

          <div class="profile-progress-wrap" style="text-align:left; margin-bottom:16px;">
            <div class="profile-progress-label">
              <span>오늘의 학습 진도 (${xpPct}%)</span>
              <span>${todayXp} / ${p.dailyGoalXp} XP ${todayXp >= p.dailyGoalXp ? '🏅' : ''}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${xpPct}%"></div>
            </div>
          </div>

          <button type="button" class="btn btn-primary btn-full" id="btn-enter-my-profile">
            🔐 ${esc(p.displayName)} 캐릭터로 로그인
          </button>
        </div>

        <div style="display:flex; gap:8px; margin-top:14px;">
          <button type="button" class="btn btn-outline" style="flex:1; font-size:13.5px;" id="btn-new-account">
            ➕ 새 캐릭터 만들기
          </button>
          ${profiles.length > 1 ? `
            <button type="button" class="btn btn-soft" style="flex:1; font-size:13.5px;" id="btn-switch-account">
              🔄 캐릭터 관리·합치기 (${profiles.length})
            </button>
          ` : ''}
        </div>

        <div class="home-footer-note">
          <span>💡 학년이 아닌 내 캐릭터가 계정이에요! 로그인 후 초3~중3 코스를 자유롭게 오갈 수 있어요.</span>
          <button type="button" class="btn btn-outline btn-sm" id="btn-backup">기록 백업/복원</button>
        </div>
      `;

      const enterMine = () => {
        if (global.AppSound) global.AppSound.tap();
        selectedId = p.id;
        firstGoalXp = p.dailyGoalXp || 30;
        firstTextbook = p.textbook || 'common';
        pinBuffer = '';
        errorMsg = '';
        mode = 'pin';
        renderScreen();
      };

      container.querySelectorAll('.quick-char-pick').forEach((btn) => {
        btn.onclick = () => {
          const accId = btn.dataset.acc;
          if (!accId || accId === p.id) return;
          if (global.AppSound) global.AppSound.tap();
          global.AppStorage.setLastProfileId(accId);
          renderScreen();
        };
      });

      const cardEl = container.querySelector('#my-character-card');
      cardEl.addEventListener('click', (e) => {
        if (e.target.closest('.rename-btn') || e.target.closest('.delete-btn')) return;
        enterMine();
      });
      cardEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          enterMine();
        }
      });

      container.querySelector('#btn-new-account').onclick = openNewSignup;

      const switchBtn = container.querySelector('#btn-switch-account');
      if (switchBtn) {
        switchBtn.onclick = () => {
          if (global.AppSound) global.AppSound.tap();
          global.AppFeedback.showModal(`
            <div class="modal-emoji">🐾</div>
            <h2 class="modal-title">캐릭터 선택 · 합치기</h2>
            <p class="modal-desc">내 캐릭터를 선택하거나, 중복으로 만든 캐릭터를 <strong>합치기</strong>로 하나로 모을 수 있어요!</p>
            <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:14px;">
              ${profiles.map((acc) => {
                const isPrimary = acc.id === p.id;
                return `
                  <div class="family-cheer-row" style="width:100%; justify-content:space-between; gap:8px;">
                    <button type="button" class="pick-acc-btn" data-acc="${acc.id}" style="display:flex; align-items:center; gap:10px; flex:1; text-align:left;">
                      ${cos.renderAvatarBadge(acc, 'sm')}
                      <div>
                        <div style="font-size:14px; font-weight:900;">${esc(acc.displayName)}${isPrimary ? ' (현재)' : ''}</div>
                        <div style="font-size:11.5px; color:var(--text-sub);">🔥 ${acc.streak || 0}일 연속 · 🪙 ${(acc.points || 0).toLocaleString()} P</div>
                      </div>
                    </button>
                    <div style="display:flex; gap:5px; flex-shrink:0;">
                      ${!isPrimary ? `<button type="button" class="btn btn-outline btn-sm merge-acc-btn" data-merge="${acc.id}" style="padding:5px 8px; font-size:11px;">🔗 합치기</button>` : ''}
                      <button type="button" class="btn btn-soft btn-sm pick-acc-btn" data-acc="${acc.id}" style="padding:5px 9px; font-size:11.5px;">선택</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="sw-close">닫기</button>
          `, (root, close) => {
            root.querySelector('#sw-close').onclick = () => close();
            root.querySelectorAll('.pick-acc-btn').forEach((b) => {
              b.onclick = () => {
                const chosenId = b.dataset.acc;
                global.AppStorage.setLastProfileId(chosenId);
                close();
                selectedId = chosenId;
                const cp = global.AppStorage.getProfile(chosenId);
                firstGoalXp = cp.dailyGoalXp || 30;
                firstTextbook = cp.textbook || 'common';
                pinBuffer = '';
                errorMsg = '';
                mode = 'pin';
                renderScreen();
              };
            });
            root.querySelectorAll('.merge-acc-btn').forEach((b) => {
              b.onclick = () => {
                const secId = b.dataset.merge;
                const sec = global.AppStorage.getProfile(secId);
                if (!sec) return;
                global.AppFeedback.showModal(`
                  <div class="modal-emoji">🔗</div>
                  <h2 class="modal-title">"${esc(sec.displayName)}" → "${esc(p.displayName)}" 합치기</h2>
                  <p class="modal-desc">
                    두 캐릭터의 포인트(🪙 ${(p.points || 0) + (sec.points || 0)} P), XP, 모든 학년 진도, 스티커, 배지, 꾸미기 아이템이 <strong>"${esc(p.displayName)}"</strong> 캐릭터 하나로 안전하게 합쳐져요!
                  </p>
                  <div style="display:flex; gap:8px;">
                    <button type="button" class="btn btn-outline" style="flex:1;" id="mg-cancel">취소</button>
                    <button type="button" class="btn btn-primary" style="flex:1;" id="mg-ok">하나로 합치기</button>
                  </div>
                `, (mRoot, mClose) => {
                  mRoot.querySelector('#mg-cancel').onclick = () => mClose();
                  mRoot.querySelector('#mg-ok').onclick = () => {
                    global.AppStorage.mergeProfiles(p.id, secId);
                    mClose();
                    if (global.AppSound) global.AppSound.complete();
                    global.AppFeedback.showToast(`✨ "${p.displayName}" 캐릭터로 모든 기록을 합쳤어요!`, 2800);
                    renderScreen();
                  };
                });
              };
            });
          });
        };
      }

      function openNewSignup() {
        if (global.AppSound) global.AppSound.tap();
        signupState = {
          displayName: '',
          dailyGoalXp: 30,
          avatar: '🐣',
          avatarImage: null,
          photoStyle: 'pastel',
          rawImgObj: null,
          pin: '',
          autoLogin: true
        };
        mode = 'signup';
        renderScreen();
      }

      container.querySelectorAll('.rename-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const pid = btn.dataset.rename;
          const target = global.AppStorage.getProfile(pid);
          global.AppFeedback.showModal(`
            <div class="modal-emoji">${target.avatar}</div>
            <h2 class="modal-title">내 캐릭터 이름 바꾸기</h2>
            <p class="modal-desc">첫 화면에 표시할 내 캐릭터 이름을 적어 주세요.</p>
            <input type="text" class="text-input" id="rename-input" maxlength="12" value="${esc(target.displayName)}" placeholder="예: 병아리, 코코, 루나, 로키" />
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
              global.AppFeedback.showToast('캐릭터 이름을 바꿨어요!');
              renderScreen();
            };
          });
        });
      });

      container.querySelectorAll('.delete-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const pid = btn.dataset.delete;
          const target = global.AppStorage.getProfile(pid);
          if (!target) return;
          global.AppFeedback.showModal(`
            <div class="modal-emoji">🗑️</div>
            <h2 class="modal-title">"${esc(target.displayName)}" 캐릭터를 삭제할까요?</h2>
            <p class="modal-desc">이 캐릭터의 학습 기록과 포인트가 기기에서 지워져요.</p>
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn btn-outline" style="flex:1;" id="del-cancel">취소</button>
              <button type="button" class="btn btn-danger" style="flex:1;" id="del-ok">삭제하기</button>
            </div>
          `, (root, close) => {
            root.querySelector('#del-cancel').onclick = () => close();
            root.querySelector('#del-ok').onclick = () => {
              global.AppStorage.deleteProfile(pid);
              close();
              global.AppFeedback.showToast(`"${target.displayName}" 캐릭터를 삭제했어요.`);
              renderScreen();
            };
          });
        });
      });

      const backupBtn = container.querySelector('#btn-backup');
      if (backupBtn) backupBtn.onclick = () => openBackupModal(app);
    }

    function renderPinLogin() {
      const p = global.AppStorage.getProfile(selectedId);
      const isFirstSetup = !p.pin;
      const cur = global.AppCurriculum;
      app.applyTheme('home');

      const dotsHtml = [0, 1, 2, 3].map((i) => {
        const filled = i < pinBuffer.length;
        return `<span class="pin-dot ${filled ? 'filled' : ''} ${errorMsg ? 'error' : ''}"></span>`;
      }).join('');

      const firstSetupOptionsHtml = isFirstSetup
        ? `
          <div style="text-align:left; background:var(--bg-soft); border-radius:16px; padding:12px; margin:12px 0;">
            <span class="field-label" style="margin-top:0;">🎯 하루 목표 학습량 선택</span>
            <div class="chip-grid cols-2">
              ${cur.DAILY_GOALS.map((g) => `
                <button type="button" class="select-chip first-goal-chip ${firstGoalXp === g.xp ? 'active' : ''}" data-xp="${g.xp}">
                  ${g.emoji} ${g.label} (${g.xp} XP)
                </button>
              `).join('')}
            </div>
          </div>
        `
        : '';

      container.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
          <button type="button" class="btn btn-outline btn-sm" id="btn-back-profiles">← 다른 캐릭터 선택</button>
          <span style="font-size:12px; font-weight:800; color:var(--text-sub);">🐾 캐릭터 로그인</span>
        </div>

        <div class="login-panel">
          <div style="margin-bottom:8px; display:flex; justify-content:center;">
            ${global.AppCosmetics.renderAvatarBadge(p, 'lg')}
          </div>
          <h2 class="section-title" style="font-size:20px; margin-bottom:4px;">${esc(p.displayName)} 로그인</h2>
          <p class="section-sub">
            ${isFirstSetup
              ? '하루 학습량을 고른 뒤, 나만의 4자리 비밀번호를 눌러 주세요!'
              : '내 캐릭터의 4자리 비밀번호를 눌러 들어가요!'}
          </p>

          ${firstSetupOptionsHtml}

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
        mode = 'list';
        selectedId = null;
        renderScreen();
      };

      container.querySelectorAll('.first-goal-chip').forEach((btn) => {
        btn.onclick = () => {
          firstGoalXp = Number(btn.dataset.xp);
          renderPinLogin();
        };
      });

      const chk = container.querySelector('#chk-auto-login');
      if (chk) chk.onchange = () => { autoLoginChecked = chk.checked; };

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

      container.querySelector('#pin-clear').onclick = () => { pinBuffer = ''; errorMsg = ''; renderPinLogin(); };
      container.querySelector('#pin-del').onclick = () => { pinBuffer = pinBuffer.slice(0, -1); errorMsg = ''; renderPinLogin(); };

      const forgotBtn = container.querySelector('#btn-forgot-pin');
      if (forgotBtn) {
        forgotBtn.onclick = () => {
          global.AppFeedback.showModal(`
            <div class="modal-emoji">🔓</div>
            <h2 class="modal-title">${esc(p.displayName)} 비밀번호 초기화</h2>
            <p class="modal-desc">
              비밀번호만 지우고 새로 만들 수 있어요.<br/>
              <strong>학습 기록 · 포인트 · 스티커 · 오답노트는 그대로 안전하게 남아있어요!</strong>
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
        global.AppStorage.updateProfileSettings(selectedId, {
          dailyGoalXp: firstGoalXp
        });
        global.AppStorage.setProfilePin(selectedId, pinBuffer);
        if (autoLoginChecked) global.AppStorage.setAutoLogin(selectedId);
        else global.AppStorage.clearAutoLogin();
        if (global.AppSound) global.AppSound.correct();
        global.AppFeedback.showToast(`${p.avatar} ${p.displayName} 설정 완료! 오늘도 화이팅!`);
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

    /* 신규 캐릭터 계정 만들기 (선택한 캐릭터가 곧 계정! 학년은 로그인 후 자유 선택) */
    function renderSignup() {
      const cur = global.AppCurriculum;
      app.applyTheme('home');

      container.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
          <button type="button" class="btn btn-outline btn-sm" id="btn-signup-back">← 캐릭터 목록으로</button>
          <span style="font-size:12px; font-weight:800; color:var(--accent-dark);">가입 선물 🪙 +30 P</span>
        </div>

        <div class="card">
          <h2 class="section-title" style="font-size:19px;">✨ 나만의 캐릭터 만들기</h2>
          <p class="section-sub">고른 캐릭터가 내 계정이 돼요! 로그인한 뒤 초3~중3 중 원하는 학년 코스를 언제든 골라 공부할 수 있어요.</p>

          <span class="field-label">1. 내 캐릭터 고르기 · 📸 내 사진 캐릭터화</span>
          <div class="photo-studio-box">
            <div class="photo-preview-circle">
              ${signupState.avatarImage
                ? `<img src="${signupState.avatarImage}" alt="캐릭터화 사진" />`
                : `<span>${signupState.avatar}</span>`}
            </div>
            <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; margin-bottom:10px;">
              ${STARTER_CHARACTERS.map((ch) => {
                const isActive = !signupState.avatarImage && signupState.avatar === ch.emoji;
                return `
                  <button
                    type="button"
                    class="select-chip su-emoji-btn ${isActive ? 'active' : ''}"
                    data-em="${ch.emoji}"
                    style="padding:8px 4px; display:flex; flex-direction:column; align-items:center; gap:2px;"
                  >
                    <span style="font-size:22px; line-height:1.1;">${ch.emoji}</span>
                    <span style="font-size:11px; font-weight:800;">${ch.label}</span>
                  </button>
                `;
              }).join('')}
            </div>
            <label class="btn btn-soft btn-sm" style="cursor:pointer;">
              📸 내 사진 골라서 캐릭터 만들기
              <input type="file" accept="image/*" id="su-photo-input" style="display:none;" />
            </label>
            ${signupState.rawImgObj ? `
              <div class="chip-grid cols-2" style="margin-top:10px;">
                ${global.AppPhotoCartoon.STYLES.map((st) => `
                  <button type="button" class="select-chip su-style-btn ${signupState.photoStyle === st.id ? 'active' : ''}" data-style="${st.id}" style="font-size:11.5px; padding:7px 4px;">
                    ${st.label}
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <label class="field-label" for="su-name">2. 내 캐릭터 이름</label>
          <input type="text" id="su-name" class="text-input" maxlength="12" value="${esc(signupState.displayName)}" placeholder="예: 병아리, 코코, 루나, 로키" style="margin-bottom:4px;" />

          <label class="field-label" for="su-pin">3. 나만의 4자리 비밀번호</label>
          <input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="su-pin" class="text-input" value="${esc(signupState.pin)}" placeholder="숫자 4자리 (예: 1234)" style="text-align:center; letter-spacing:6px; font-size:18px;" />

          <span class="field-label">4. 하루 목표 학습량</span>
          <div class="chip-grid cols-2" style="margin-bottom:12px;">
            ${cur.DAILY_GOALS.map((g) => `
              <button type="button" class="select-chip su-goal-btn ${signupState.dailyGoalXp === g.xp ? 'active' : ''}" data-xp="${g.xp}">
                ${g.emoji} ${g.label}<br/><span style="font-size:11px; font-weight:700;">${g.xp} XP (${g.time})</span>
              </button>
            `).join('')}
          </div>

          <div style="font-size:12px; color:var(--text-sub); background:var(--bg-soft); border-radius:12px; padding:9px 11px; margin-bottom:12px;">
            💡 공부할 학년(초3~중3)과 학교 교과서는 캐릭터 로그인 후 상단에서 언제든 자유롭게 고를 수 있어요!
          </div>

          <label class="auto-login-row" style="margin-bottom:14px;">
            <input type="checkbox" id="su-auto" ${signupState.autoLogin ? 'checked' : ''} />
            <span>가입 후 다음부터 자동 로그인</span>
          </label>

          <button type="button" class="btn btn-primary btn-full" id="btn-signup-submit">
            🎉 내 캐릭터 만들고 시작하기
          </button>
        </div>
      `;

      container.querySelector('#btn-signup-back').onclick = () => {
        mode = 'list';
        renderScreen();
      };

      const nameInput = container.querySelector('#su-name');
      nameInput.oninput = () => { signupState.displayName = nameInput.value; };

      const pinInput = container.querySelector('#su-pin');
      pinInput.oninput = () => {
        pinInput.value = pinInput.value.replace(/\D/g, '').slice(0, 4);
        signupState.pin = pinInput.value;
      };

      const autoChk = container.querySelector('#su-auto');
      autoChk.onchange = () => { signupState.autoLogin = autoChk.checked; };

      container.querySelectorAll('.su-goal-btn').forEach((btn) => {
        btn.onclick = () => { signupState.dailyGoalXp = Number(btn.dataset.xp); renderSignup(); };
      });

      container.querySelectorAll('.su-emoji-btn').forEach((btn) => {
        btn.onclick = () => {
          signupState.avatar = btn.dataset.em;
          signupState.avatarImage = null;
          signupState.rawImgObj = null;
          renderSignup();
        };
      });

      container.querySelector('#su-photo-input').onchange = async (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        try {
          const img = await global.AppPhotoCartoon.loadImageFromFile(file);
          signupState.rawImgObj = img;
          signupState.avatarImage = global.AppPhotoCartoon.renderCartoonDataUrl(img, signupState.photoStyle);
          global.AppFeedback.showToast('✨ 사진을 귀여운 캐릭터로 바꿨어요!');
          renderSignup();
        } catch (err) {
          global.AppFeedback.showToast('사진을 불러오지 못했어요. 다른 사진을 골라 주세요.');
        }
      };

      container.querySelectorAll('.su-style-btn').forEach((btn) => {
        btn.onclick = () => {
          signupState.photoStyle = btn.dataset.style;
          if (signupState.rawImgObj) {
            signupState.avatarImage = global.AppPhotoCartoon.renderCartoonDataUrl(signupState.rawImgObj, signupState.photoStyle);
          }
          renderSignup();
        };
      });

      container.querySelector('#btn-signup-submit').onclick = () => {
        const name = (signupState.displayName || '').trim();
        if (!name) {
          global.AppFeedback.showToast('캐릭터 이름을 입력해 주세요!');
          nameInput.focus();
          return;
        }
        if (!/^\d{4}$/.test(signupState.pin)) {
          global.AppFeedback.showToast('숫자 4자리 비밀번호를 입력해 주세요!');
          pinInput.focus();
          return;
        }

        const existing = global.AppStorage.findProfileByName(name);
        if (existing) {
          global.AppFeedback.showModal(`
            <div class="modal-emoji">${existing.avatar}</div>
            <h2 class="modal-title">"${esc(existing.displayName)}" 캐릭터가 이미 있어요!</h2>
            <p class="modal-desc">
              새 계정을 또 만들 필요 없이 <strong>기존 캐릭터 하나로 초3~중3 모든 학년</strong>을 공부할 수 있어요.<br/>
              기존 <strong>"${esc(existing.displayName)}"</strong> 캐릭터로 바로 로그인할까요?
            </p>
            <div style="display:flex; flex-direction:column; gap:8px;">
              <button type="button" class="btn btn-primary btn-full" id="dup-use-existing">
                ✅ 기존 "${esc(existing.displayName)}" 캐릭터로 들어가기
              </button>
              <button type="button" class="btn btn-outline btn-full" id="dup-cancel">
                다른 이름으로 다시 입력하기
              </button>
            </div>
          `, (root, close) => {
            root.querySelector('#dup-cancel').onclick = () => {
              close();
              nameInput.focus();
            };
            root.querySelector('#dup-use-existing').onclick = () => {
              close();
              if (!existing.pin || existing.pin === signupState.pin) {
                if (signupState.autoLogin) global.AppStorage.setAutoLogin(existing.id);
                if (global.AppSound) global.AppSound.correct();
                global.AppFeedback.showToast(`${existing.avatar} 기존 "${existing.displayName}" 캐릭터로 로그인했어요!`, 2400);
                app.selectProfile(existing.id, { isAuto: false });
              } else {
                global.AppStorage.setLastProfileId(existing.id);
                selectedId = existing.id;
                pinBuffer = '';
                errorMsg = '';
                mode = 'pin';
                global.AppFeedback.showToast(`🔒 "${existing.displayName}" 캐릭터 비밀번호를 입력해 주세요!`, 2600);
                renderScreen();
              }
            };
          });
          return;
        }

        const created = global.AppStorage.createProfile({
          displayName: name,
          grade: 'g3',
          textbook: 'common',
          dailyGoalXp: signupState.dailyGoalXp,
          avatar: signupState.avatar,
          avatarImage: signupState.avatarImage,
          pin: signupState.pin
        });

        if (signupState.autoLogin) global.AppStorage.setAutoLogin(created.id);
        else global.AppStorage.clearAutoLogin();

        if (global.AppSound) global.AppSound.complete();
        global.AppFeedback.burstConfetti(28);
        global.AppFeedback.showToast(`🎉 ${created.avatar} ${created.displayName} 캐릭터 완성! 상단에서 공부할 학년 코스를 골라 보세요!`, 3200);
        app.selectProfile(created.id, { isAuto: false });
      };
    }

    renderScreen();
  }

  function openBackupModal(app) {
    const json = global.AppStorage.exportJson();
    global.AppFeedback.showModal(`
      <div class="modal-emoji">💾</div>
      <h2 class="modal-title">학습 기록 백업 · 복원</h2>
      <p class="modal-desc">다른 기기로 옮길 때 모든 계정 기록을 파일로 저장하거나 불러올 수 있어요.</p>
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
