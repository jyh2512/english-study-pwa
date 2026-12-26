(function (global) {
  let toastTimer = null;
  let comboTimer = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message, duration = 2600) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, duration);
  }

  function burstConfetti(count = 24) {
    const layer = document.getElementById('confetti-layer');
    if (!layer) return;
    const colors = ['#E8836B', '#F4B942', '#4D9A84', '#4A74A8', '#F29BB2', '#7EC8A4'];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.25}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 1600);
    }
  }

  function showCombo(comboCount) {
    if (comboCount < 2) return;
    const el = document.getElementById('combo-toast');
    if (!el) return;
    const label = comboCount >= 5
      ? `🌟 ${comboCount}연속 정답! 대단해요!`
      : comboCount >= 3
        ? `🔥 ${comboCount}연속 콤보! 멋져요!`
        : `✨ ${comboCount}연속 정답!`;
    el.textContent = label;
    el.classList.remove('hidden');
    if (comboCount >= 3) {
      burstConfetti(16);
    }
    clearTimeout(comboTimer);
    comboTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, 1800);
  }

  function hideBanner() {
    const el = document.getElementById('feedback-overlay');
    if (el) {
      el.classList.add('hidden');
      el.innerHTML = '';
    }
  }

  function showBanner({ type = 'success', title, message, xpText, buttonText = '계속하기', onContinue }) {
    const el = document.getElementById('feedback-overlay');
    if (!el) return;
    el.className = `feedback-banner ${type}`;
    const icon = type === 'success' ? '🎉' : '💛';
    const btnClass = type === 'success' ? 'btn-success' : 'btn-danger';

    el.innerHTML = `
      <div class="feedback-header">
        <div class="feedback-title">${icon} ${escapeHtml(title)}</div>
        ${xpText ? `<span class="feedback-xp">${escapeHtml(xpText)}</span>` : ''}
      </div>
      <p class="feedback-body">${escapeHtml(message)}</p>
      <button type="button" class="btn ${btnClass} btn-full" id="feedback-continue-btn">
        ${escapeHtml(buttonText)}
      </button>
    `;
    el.classList.remove('hidden');

    const btn = document.getElementById('feedback-continue-btn');
    if (btn) {
      btn.onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        hideBanner();
        if (typeof onContinue === 'function') onContinue();
      };
    }
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    if (root) {
      root.classList.add('hidden');
      root.innerHTML = '';
    }
  }

  function showModal(html, onBind) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = `<div class="modal-card">${html}</div>`;
    root.classList.remove('hidden');
    if (typeof onBind === 'function') onBind(root, closeModal);
  }

  function showStageCompleteModal({ stageTitle, xpEarned, accuracy, sticker, newBadges = [], goalJustReached, onClose }) {
    if (global.AppSound) global.AppSound.complete();
    burstConfetti(34);

    const activeId = global.FamilyEnglishApp && global.FamilyEnglishApp.activeProfileId;
    const newCosmetics = activeId && global.AppStorage.collectNewCosmetics
      ? global.AppStorage.collectNewCosmetics(activeId)
      : [];

    const stickerHtml = sticker
      ? `
        <div class="sticker-reward-box">
          <div style="font-size:38px; line-height:1.1;">${sticker.emoji}</div>
          <div style="font-size:14px; font-weight:900; margin-top:4px;">새 스티커 획득: ${escapeHtml(sticker.name)}!</div>
          <div style="font-size:12px; color:#6F665E;">${escapeHtml(sticker.desc)}</div>
        </div>
      `
      : '';

    const badgesHtml = newBadges.length
      ? `
        <div class="sticker-reward-box" style="background:#ECF6FC; border-color:#B4D8EE;">
          <div style="font-size:13px; font-weight:900; color:#2F6A91;">🏅 새 배지를 얻었어요!</div>
          <div style="font-size:14px; font-weight:800; margin-top:4px;">
            ${newBadges.map((b) => `${b.emoji} ${escapeHtml(b.name)}`).join(' · ')}
          </div>
        </div>
      `
      : '';

    const cosmeticHtml = newCosmetics.length
      ? `
        <div class="sticker-reward-box" style="background:#F7F1FF; border-color:#D7C4F4;">
          <div style="font-size:13px; font-weight:900; color:#6A46A8;">🎨 새 프로필 꾸미기 아이템 ${newCosmetics.length}개가 열렸어요!</div>
          <div style="font-size:12.5px; font-weight:700; color:#4F4463; margin-top:4px;">
            ${newCosmetics.slice(0, 4).map((c) => `${c.emoji || c.preview || '✨'} ${escapeHtml(c.label)}`).join(' · ')}${newCosmetics.length > 4 ? ` 외 ${newCosmetics.length - 4}개` : ''}
          </div>
        </div>
      `
      : '';

    const goalHtml = goalJustReached
      ? `<div style="margin-bottom:12px; padding:8px 12px; border-radius:12px; background:#FFF7E4; color:#B36B0E; font-size:13px; font-weight:800;">🔥 오늘의 목표 30XP를 모두 채웠어요!</div>`
      : '';

    showModal(`
      <div class="modal-emoji">🎉</div>
      <h2 class="modal-title">${escapeHtml(stageTitle)} 완료!</h2>
      <p class="modal-desc">끝까지 차근차근 잘 해냈어요. 다음 길도 열렸답니다!</p>
      ${goalHtml}
      <div class="modal-stats">
        <span class="modal-stat-chip">⚡ +${xpEarned} XP</span>
        <span class="modal-stat-chip">🎯 정확도 ${accuracy}%</span>
      </div>
      ${stickerHtml}
      ${badgesHtml}
      ${cosmeticHtml}
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${newCosmetics.length ? `<button type="button" class="btn btn-soft btn-full" id="stage-go-customize">🎨 내 프로필 바로 꾸미기</button>` : ''}
        <button type="button" class="btn btn-primary btn-full" id="stage-done-btn">학습 길로 돌아가기</button>
      </div>
    `, (root, close) => {
      const custBtn = root.querySelector('#stage-go-customize');
      if (custBtn) {
        custBtn.onclick = () => {
          if (global.AppSound) global.AppSound.tap();
          close();
          if (global.FamilyEnglishApp) global.FamilyEnglishApp.setTab('customize');
        };
      }
      root.querySelector('#stage-done-btn').onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        close();
        if (typeof onClose === 'function') onClose();
      };
    });
  }

  /**
   * 하트 회복용 따뜻한 1~2문항 미니 복습 모달
   */
  function showHeartRecoveryModal(profileId, onDone) {
    const pool = getRecoveryItems(profileId);
    let idx = 0;

    function renderItem() {
      const item = pool[idx];
      showModal(`
        <div class="modal-emoji">❤️</div>
        <h2 class="modal-title">하트 채우기 가벼운 복습</h2>
        <p class="modal-desc">부담 없이 복습 문제를 풀면 하트가 쏙 채워져요! (${idx + 1}/${pool.length})</p>
        <div style="background:var(--bg-soft); border-radius:16px; padding:14px; margin-bottom:14px; font-size:16px; font-weight:800;">
          ${escapeHtml(item.prompt)}
        </div>
        <div class="choice-list" style="margin-top:0; margin-bottom:14px;">
          ${item.choices.map((c, ci) => `
            <button type="button" class="choice-btn recover-choice" data-idx="${ci}">
              <span class="choice-num">${ci + 1}</span>
              <span>${escapeHtml(c)}</span>
            </button>
          `).join('')}
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="recover-close-btn">나중에 할게요</button>
      `, (root, close) => {
        root.querySelector('#recover-close-btn').onclick = () => close();
        root.querySelectorAll('.recover-choice').forEach((btn) => {
          btn.onclick = () => {
            const chosen = Number(btn.dataset.idx);
            if (chosen === item.answerIndex) {
              if (global.AppSound) global.AppSound.heart();
              global.AppStorage.recoverHeart(profileId, 2);
              global.AppStorage.addXp(profileId, 5, { correctCount: 1 });
              idx += 1;
              if (idx < pool.length) {
                renderItem();
              } else {
                close();
                showToast('❤️ 복습 완료! 하트가 따뜻하게 채워졌어요 (+5 XP)');
                if (typeof onDone === 'function') onDone();
              }
            } else {
              if (global.AppSound) global.AppSound.wrong();
              btn.classList.add('wrong');
              showToast('괜찮아요! 다른 보기를 눌러 볼까요?');
            }
          };
        });
      });
    }

    renderItem();
  }

  function getRecoveryItems(profileId) {
    if (profileId === 'g3') {
      return [
        { prompt: '🍎 apple 의 뜻은 무엇일까요?', choices: ['사과', '바나나', '강아지'], answerIndex: 0 },
        { prompt: '고마울 때 하는 영어 인사는?', choices: ['Good night.', 'Thank you!', 'I am sleepy.'], answerIndex: 1 }
      ];
    }
    if (profileId === 'g5') {
      return [
        { prompt: '"favorite"의 뜻으로 알맞은 것은?', choices: ['가장 좋아하는', '어려운', '조용한'], answerIndex: 0 },
        { prompt: '"주말"을 뜻하는 영어 단어는?', choices: ['morning', 'weekend', 'library'], answerIndex: 1 }
      ];
    }
    return [
      { prompt: '"look forward to ~"의 의미는?', choices: ['~을 포기하다', '~을 고대하다', '~을 돌보다'], answerIndex: 1 },
      { prompt: 'She decided ( ___ ) early. 빈칸에 알맞은 형태는?', choices: ['leave', 'to leave', 'leaving'], answerIndex: 1 }
    ];
  }

  global.AppFeedback = {
    escapeHtml,
    showToast,
    burstConfetti,
    showCombo,
    showBanner,
    hideBanner,
    showModal,
    closeModal,
    showStageCompleteModal,
    showHeartRecoveryModal
  };
})(window);
