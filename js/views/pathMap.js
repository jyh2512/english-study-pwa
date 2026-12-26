(function (global) {
  function getCourseData(profileId) {
    if (profileId === 'g3') return global.Grade3Data;
    if (profileId === 'g5') return global.Grade5Data;
    return global.Grade8Data;
  }

  function render(container, app, profileId) {
    const p = global.AppStorage.getProfile(profileId);
    const course = getCourseData(profileId);
    const esc = global.AppFeedback.escapeHtml;
    const todayXp = global.AppStorage.getTodayXp(profileId);
    const goalPct = Math.min(100, Math.round((todayXp / p.dailyGoalXp) * 100));
    const goalDone = todayXp >= p.dailyGoalXp;

    // 다음으로 열려 있는 단계 인덱스 계산
    const completedSet = new Set(p.completedStages);
    let nextOpenIndex = course.stages.findIndex((s) => !completedSet.has(s.id));
    if (nextOpenIndex === -1) nextOpenIndex = course.stages.length - 1;

    const offsets = ['offset-center', 'offset-left', 'offset-right', 'offset-center', 'offset-right', 'offset-left'];

    const heartBanner = p.hearts < p.maxHearts
      ? `
        <div class="heart-recover-banner">
          <span>❤️ 하트가 ${p.hearts}/${p.maxHearts}개예요. 가벼운 복습으로 채울까요?</span>
          <button type="button" class="btn btn-outline btn-sm" id="btn-recover-hearts" style="background:#fff; flex-shrink:0;">복습 회복</button>
        </div>
      `
      : '';

    const unitsHtml = course.units.map((unit) => {
      const unitStages = course.stages.filter((s) => s.unitId === unit.id);
      const nodesHtml = unitStages.map((stage) => {
        const globalIdx = course.stages.findIndex((s) => s.id === stage.id);
        const isCompleted = completedSet.has(stage.id);
        const isCurrent = !isCompleted && globalIdx === nextOpenIndex;
        const isUnlocked = isCompleted || globalIdx <= nextOpenIndex;
        const offsetClass = offsets[globalIdx % offsets.length];
        const stars = p.stageStars[stage.id] || 0;
        const starText = isCompleted ? '★'.repeat(stars) : '';

        let stateClass = 'locked';
        if (isCompleted) stateClass = 'completed';
        else if (isCurrent) stateClass = 'current';

        return `
          <div class="path-node-wrap ${offsetClass}">
            ${globalIdx > 0 ? `<div class="path-connector ${isCompleted || isCurrent ? 'done' : ''}"></div>` : ''}
            ${isCurrent ? `<div class="node-start-pill">✨ 오늘의 학습 시작!</div>` : ''}
            <button
              type="button"
              class="node-circle ${stateClass}"
              data-stage-id="${stage.id}"
              data-unlocked="${isUnlocked ? '1' : '0'}"
              aria-label="${stage.stepNum}단계 ${esc(stage.title)}"
            >
              <span>${isUnlocked ? stage.icon : '🔒'}</span>
              <span class="node-step-badge">${stage.stepNum}단계</span>
            </button>
            <div class="node-label">
              <div class="node-title">${esc(stage.title)} ${starText ? `<span style="color:#E8A12F;">${starText}</span>` : ''}</div>
              <div class="node-type">${esc(stage.typeLabel)}</div>
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="unit-banner">
          <div>
            <div class="unit-banner-kicker">${esc(unit.kicker)}</div>
            <div class="unit-banner-title">${esc(unit.title)}</div>
          </div>
          <div class="unit-banner-icon">${unit.icon}</div>
        </div>
        <div class="path-column">
          ${nodesHtml}
        </div>
      `;
    }).join('');

    const extraQuickBtn = profileId === 'g8'
      ? (() => {
          const pendingWrong = p.wrongNotes.filter((n) => !n.resolved).length;
          return `
            <div class="card" style="margin-bottom:16px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
              <div>
                <div style="font-size:14px; font-weight:800;">📝 내 오답노트 (${pendingWrong}문제 대기중)</div>
                <div style="font-size:12px; color:var(--text-sub);">틀린 문법·독해 문제를 다시 풀고 해결해요</div>
              </div>
              <button type="button" class="btn btn-soft btn-sm" id="btn-open-wrongnotes">복습하기</button>
            </div>
          `;
        })()
      : profileId === 'g3'
        ? `
          <div class="card" style="margin-bottom:16px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
            <div>
              <div style="font-size:14px; font-weight:800;">🌟 내 스티커북 (${p.stickers.length}개 모았어요!)</div>
              <div style="font-size:12px; color:var(--text-sub);">단계를 깰 때마다 예쁜 스티커를 선물로 받아요</div>
            </div>
            <button type="button" class="btn btn-soft btn-sm" id="btn-open-stickers">스티커 보기</button>
          </div>
        `
        : '';

    container.innerHTML = `
      <section class="daily-goal-card">
        <div class="daily-goal-top">
          <h2 class="goal-title">${goalDone ? '🔥 오늘 목표 달성 완료!' : '✨ 오늘의 학습 목표'}</h2>
          <span class="goal-xp-badge ${goalDone ? 'done' : ''}">${todayXp} / ${p.dailyGoalXp} XP</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${goalPct}%"></div>
        </div>
        <div class="goal-meta-row">
          <span>🔥 ${p.streak}일 연속 학습 중</span>
          <button type="button" id="btn-freeze-info" style="color:var(--freeze); font-weight:800; font-size:12.5px;">
            ❄️ 휴식권 ${p.freezes}/${p.maxFreezes}개
          </button>
        </div>
        ${heartBanner}
      </section>

      ${extraQuickBtn}

      <section aria-label="단계별 학습 길">
        ${unitsHtml}
      </section>
    `;

    // Bind stage node clicks
    container.querySelectorAll('.node-circle').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.unlocked !== '1') {
          if (global.AppSound) global.AppSound.tap();
          global.AppFeedback.showToast('앞 단계를 완료하면 이 길이 열려요! 차근차근 가볼까요? 🌱');
          return;
        }
        if (global.AppSound) global.AppSound.tap();
        app.startStage(btn.dataset.stageId);
      });
    });

    const recoverBtn = container.querySelector('#btn-recover-hearts');
    if (recoverBtn) {
      recoverBtn.onclick = () => {
        global.AppFeedback.showHeartRecoveryModal(profileId, () => app.render());
      };
    }

    const freezeInfoBtn = container.querySelector('#btn-freeze-info');
    if (freezeInfoBtn) {
      freezeInfoBtn.onclick = () => {
        global.AppFeedback.showModal(`
          <div class="modal-emoji">❄️</div>
          <h2 class="modal-title">무료 휴식권 (스트릭 프리즈)</h2>
          <p class="modal-desc">
            바쁘거나 쉬고 싶은 날이 있어도 괜찮아요!<br/>
            하루를 건너뛰면 남은 휴식권(<strong>현재 ${p.freezes}개</strong>)이 자동으로 사용되어
            <strong>연속 학습일(${p.streak}일)</strong>을 따뜻하게 지켜준답니다.
          </p>
          <button type="button" class="btn btn-primary btn-full" id="freeze-ok">안심이에요!</button>
        `, (root, close) => {
          root.querySelector('#freeze-ok').onclick = () => close();
        });
      };
    }

    const openWrongBtn = container.querySelector('#btn-open-wrongnotes');
    if (openWrongBtn) {
      openWrongBtn.onclick = () => app.setTab('wrongnotes');
    }

    const openStickerBtn = container.querySelector('#btn-open-stickers');
    if (openStickerBtn) {
      openStickerBtn.onclick = () => app.setTab('board');
    }
  }

  global.PathMapView = { render };
})(window);
