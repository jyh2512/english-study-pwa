(function (global) {
  function render(container, app, profileId) {
    const p = global.AppStorage.getProfile(profileId);
    const course = global.AppCurriculum.getCourseForProfile(p);
    const daily = global.AppStorage.syncDailyProgress(profileId, course);
    const esc = global.AppFeedback.escapeHtml;
    const todayStr = global.AppStorage.getTodayStr();
    const todayDateLabel = global.AppStorage.formatKstDateLabel(todayStr);
    const timeToMidnight = global.AppStorage.formatTimeUntilKstMidnight();
    const todayXp = global.AppStorage.getTodayXp(profileId);
    const goalPct = Math.min(100, Math.round((todayXp / p.dailyGoalXp) * 100));
    const goalDone = todayXp >= p.dailyGoalXp;

    const completedSet = new Set(p.completedStages);
    const todayStageIdx = daily && !daily.isDailyMaster
      ? course.stages.findIndex((s) => s.id === daily.stageId)
      : -1;
    const todayStageObj = todayStageIdx >= 0
      ? course.stages[todayStageIdx]
      : (daily && daily.isDailyMaster
        ? global.AppCurriculum.getDailyMasterStage(p, todayStr, daily.dayNumber)
        : null);

    let nextOpenIndex = course.stages.findIndex((s) => !completedSet.has(s.id));
    if (nextOpenIndex === -1) nextOpenIndex = course.stages.length - 1;
    const maxUnlockedIdx = Math.max(nextOpenIndex, todayStageIdx);
    const allStagesDone = course.stages.every((s) => completedSet.has(s.id));

    // 오늘 진도 완료 후 미리 해볼 수 있는 다음 미완료 단계
    const nextPreviewStage = course.stages.find((s, idx) => !completedSet.has(s.id) && idx !== todayStageIdx) || null;
    const isTodayMissionDone = Boolean(daily && daily.completed);

    const offsets = ['offset-center', 'offset-left', 'offset-right', 'offset-center', 'offset-right', 'offset-left'];

    const heartBanner = p.hearts < p.maxHearts
      ? `
        <div class="heart-recover-banner">
          <span>❤️ 하트가 ${p.hearts}/${p.maxHearts}개예요. 가벼운 복습으로 채울까요?</span>
          <button type="button" class="btn btn-outline btn-sm" id="btn-recover-hearts" style="background:#fff;">복습 회복</button>
        </div>
      `
      : '';

    const todayMissionCardHtml = daily && todayStageObj
      ? `
        <section class="card" style="margin-bottom:14px; border:2px solid var(--accent); background:linear-gradient(135deg, #FFFFFF 58%, var(--accent-soft) 100%);">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
            <span class="phonics-pill" style="margin:0; background:var(--accent); color:#fff;">
              📅 ${esc(todayDateLabel)} · Day ${daily.dayNumber} 진도
            </span>
            <span style="font-size:11.5px; font-weight:800; color:var(--text-sub);">
              🕛 자정(KST) 다음 진도까지 ${esc(timeToMidnight)}
            </span>
          </div>

          <div style="display:flex; align-items:center; gap:12px; margin-bottom:12px;">
            <div style="width:52px; height:52px; border-radius:16px; background:#fff; border:1px solid var(--border-soft); display:flex; align-items:center; justify-content:center; font-size:28px; flex-shrink:0;">
              ${todayStageObj.icon}
            </div>
            <div style="min-width:0;">
              <div style="font-size:12px; font-weight:800; color:var(--accent-dark);">
                ${daily.isDailyMaster ? '매일 밤 12시 새 문제 자동 출제' : `오늘의 진도 · ${todayStageObj.stepNum}단계 / 총 ${course.stages.length}단계`}
              </div>
              <div style="font-size:16.5px; font-weight:900; color:var(--text-main); margin-top:2px;">
                ${esc(todayStageObj.title)}
              </div>
              <div style="font-size:12px; color:var(--text-sub); margin-top:2px;">
                ${esc(todayStageObj.typeLabel)}
              </div>
            </div>
          </div>

          ${isTodayMissionDone ? `
            <div style="background:var(--success-bg); color:var(--success-dark); border-radius:12px; padding:9px 12px; font-size:12.5px; font-weight:800; margin-bottom:10px;">
              ✅ 오늘의 진도(Day ${daily.dayNumber}) 완료! 한국시간 밤 12시가 지나면 다음 진도가 자동으로 열려요.
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" id="btn-start-today-stage" style="flex:1;">🔁 오늘 진도 복습</button>
              ${nextPreviewStage ? `
                <button type="button" class="btn btn-primary btn-sm" id="btn-preview-next-stage" data-next-id="${nextPreviewStage.id}" style="flex:1;">⚡ ${nextPreviewStage.stepNum}단계 미리 하기</button>
              ` : `
                <button type="button" class="btn btn-primary btn-sm" id="btn-today-bonus" style="flex:1;">🚀 보너스 퀴즈 풀기</button>
              `}
            </div>
          ` : `
            <button type="button" class="btn btn-primary btn-full" id="btn-start-today-stage">
              ▶️ Day ${daily.dayNumber} 오늘의 진도 시작하기
            </button>
          `}
        </section>
      `
      : '';

    const unitsHtml = course.units.map((unit) => {
      const unitStages = course.stages.filter((s) => s.unitId === unit.id);
      const nodesHtml = unitStages.map((stage) => {
        const globalIdx = course.stages.findIndex((s) => s.id === stage.id);
        const isCompleted = completedSet.has(stage.id);
        const isTodayTarget = !daily.isDailyMaster && daily.stageId === stage.id;
        const isCurrent = isTodayTarget ? !isCompleted : (!isCompleted && globalIdx === nextOpenIndex && todayStageIdx < 0);
        const isUnlocked = isCompleted || globalIdx <= maxUnlockedIdx;
        const offsetClass = offsets[globalIdx % offsets.length];
        const stars = p.stageStars[stage.id] || 0;
        const starText = isCompleted ? '★'.repeat(stars) : '';

        let stateClass = 'locked';
        if (isCompleted) stateClass = 'completed';
        else if (isCurrent || isTodayTarget) stateClass = 'current';

        return `
          <div class="path-node-wrap ${offsetClass}">
            ${globalIdx > 0 ? `<div class="path-connector ${isCompleted || isCurrent || isTodayTarget ? 'done' : ''}"></div>` : ''}
            ${isTodayTarget && !isCompleted ? `<div class="node-start-pill">✨ 오늘의 진도 (Day ${daily.dayNumber})</div>` : ''}
            ${isTodayTarget && isCompleted ? `<div class="node-start-pill" style="background:var(--success-dark);">✅ Day ${daily.dayNumber} 완료!</div>` : ''}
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

    const pendingWrong = (p.wrongNotes || []).filter((n) => !n.resolved).length;
    const participants = global.AppStorage.getTodayParticipants();

    const liveBadge = global.AppCloudSync && global.AppCloudSync.isConnected()
      ? `<span style="font-size:10.5px; font-weight:800; color:var(--success-dark); background:var(--success-bg); padding:2px 7px; border-radius:999px;">🟢 실시간 v13</span>`
      : `<span style="font-size:10.5px; font-weight:800; color:var(--text-sub); background:var(--bg-soft); padding:2px 7px; border-radius:999px;">⏳ 연결 중 v13</span>`;

    const gradeSwitcherHtml = `
      <div style="margin-bottom:12px; padding-bottom:10px; border-bottom:1px solid var(--border-soft);">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:7px;">
          <span style="font-size:11.5px; font-weight:800; color:var(--text-sub);">📚 공부할 학년 코스 선택 (내 캐릭터에 모든 기록 합산)</span>
        </div>
        <div style="display:flex; gap:5px; overflow-x:auto; padding-bottom:2px; -webkit-overflow-scrolling:touch;">
          ${global.AppCurriculum.GRADES.map((g) => {
            const isActive = g.code === course.gradeMeta.code;
            const doneCnt = global.AppStorage.getCompletedCountForGrade(profileId, g.code);
            return `
              <button
                type="button"
                class="select-chip quick-grade-chip ${isActive ? 'active' : ''}"
                data-grade="${g.code}"
                style="flex:0 0 auto; padding:6px 10px; font-size:12px; white-space:nowrap;"
              >
                ${g.short}${doneCnt > 0 ? ` <span style="opacity:0.85; font-size:10.5px;">✓${doneCnt}</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const peerStripHtml = `
      <section class="card" style="margin-bottom:14px; padding:14px 16px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
          <div style="font-size:14px; font-weight:900; display:flex; align-items:center; gap:6px;">
            <span>🔥 오늘 함께 공부 중</span>
            ${liveBadge}
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-share-today" style="padding:4px 9px; font-size:11px;">🔄 새로고침</button>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          ${participants.map((m) => {
            const mPct = Math.min(100, Math.round((m.todayXp / m.dailyGoalXp) * 100));
            const isMe = m.id === profileId;
            return `
              <div style="background:${isMe ? 'var(--accent-soft)' : 'var(--bg-soft)'}; border-radius:13px; padding:9px 11px; border:1px solid ${isMe ? 'var(--accent)' : 'transparent'};">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:5px;">
                  <div style="display:flex; align-items:center; gap:8px;">
                    ${global.AppCosmetics.renderAvatarBadge(m, 'sm')}
                    <span style="font-size:13px; font-weight:900;">${esc(m.displayName)}${isMe ? ' (나)' : ''}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:6px;">
                    <span style="font-size:12px; font-weight:900; color:#A66A08;">🪙 오늘 +${m.todayPoints.toLocaleString()} P</span>
                    <button type="button" class="btn btn-soft btn-sm peer-cheer-btn" data-target="${m.id}" style="padding:3px 8px; font-size:11px;">👏 ${m.cheersReceived || 0}</button>
                  </div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <div class="progress-track" style="height:6px; flex:1;">
                    <div class="progress-fill" style="width:${mPct}%"></div>
                  </div>
                  <span style="font-size:11px; font-weight:800; color:var(--text-sub); min-width:44px; text-align:right;">${mPct >= 100 ? '🏅 완료' : `${mPct}%`}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        ${participants.length <= 1 ? `
          <div style="font-size:11.5px; color:var(--text-muted); margin-top:8px;">
            🟢 다른 가족 폰에서 앱을 한 번 새로고침하거나 공부하면 여기에 실시간으로 자동 표시돼요!
          </div>
        ` : ''}
      </section>
    `;

    container.innerHTML = `
      <section class="daily-goal-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px; padding-bottom:10px; border-bottom:1px solid var(--border-soft);">
          <div style="font-size:12.5px; font-weight:800; color:var(--accent-dark);">
            📚 ${esc(course.gradeMeta.label)} · ${esc(course.textbookMeta.name)}
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-course-settings" style="padding:5px 10px; font-size:11.5px;">⚙️ 교과서·목표</button>
        </div>

        ${gradeSwitcherHtml}

        <div class="daily-goal-top">
          <h2 class="goal-title">${goalDone ? '🔥 오늘 목표 달성 완료!' : '✨ 오늘의 학습 목표'}</h2>
          <span class="goal-xp-badge ${goalDone ? 'done' : ''}">${todayXp} / ${p.dailyGoalXp} XP</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${goalPct}%"></div>
        </div>
        <div class="goal-meta-row">
          <span>🔥 ${p.streak}일 연속 · 🪙 ${p.points || 0} P</span>
          <button type="button" id="btn-freeze-info" style="color:var(--freeze); font-weight:800; font-size:12.5px;">
            ❄️ 휴식권 ${p.freezes}/${p.maxFreezes}개
          </button>
        </div>
        ${heartBanner}
      </section>

      ${todayMissionCardHtml}

      <section class="extra-study-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
          <div>
            <div style="font-size:14.5px; font-weight:900; color:var(--accent-dark);">
              ${goalDone || allStagesDone ? '🌟 오늘 목표 완료! 보너스 추가 학습' : '🚀 무제한 추가 학습 · 집중 트레이닝'}
            </div>
            <div style="font-size:12px; color:var(--text-sub); margin-top:2px;">
              단어 · 리스닝 · 문법 · 독해를 골라 집중 연습하고 🪙 포인트도 더 모아요!
            </div>
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-start-extra">보너스 퀴즈</button>
            <button type="button" class="btn btn-soft btn-sm" id="btn-go-training">🎯 집중훈련</button>
          </div>
        </div>
      </section>

      ${peerStripHtml}

      ${pendingWrong > 0 ? `
        <div class="card" style="margin-bottom:14px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
          <div>
            <div style="font-size:14px; font-weight:800;">📝 내 오답노트 (${pendingWrong}문제 대기중)</div>
            <div style="font-size:12px; color:var(--text-sub);">쉬운 해설을 보고 다시 풀면 🪙 +15 P & 하트 회복!</div>
          </div>
          <button type="button" class="btn btn-soft btn-sm" id="btn-open-wrongnotes">복습하기</button>
        </div>
      ` : ''}

      <section aria-label="단계별 학습 길">
        ${unitsHtml}
      </section>
    `;

    container.querySelectorAll('.quick-grade-chip').forEach((btn) => {
      btn.onclick = () => {
        const nextGrade = btn.dataset.grade;
        if (!nextGrade || nextGrade === course.gradeMeta.code) return;
        if (global.AppSound) global.AppSound.tap();
        global.AppStorage.switchActiveGrade(profileId, nextGrade);
        const nextMeta = global.AppCurriculum.getGradeMeta(nextGrade);
        global.AppFeedback.showToast(`📚 ${nextMeta.label} 진도로 전환했어요! 한 계정에 기록이 모두 합쳐져요.`, 2200);
        app.render();
      };
    });

    const startTodayBtn = container.querySelector('#btn-start-today-stage');
    if (startTodayBtn && daily) {
      startTodayBtn.onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        if (daily.isDailyMaster) app.startDailyMaster();
        else app.startStage(daily.stageId);
      };
    }

    const previewNextBtn = container.querySelector('#btn-preview-next-stage');
    if (previewNextBtn) {
      previewNextBtn.onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        app.startStage(previewNextBtn.dataset.nextId);
      };
    }

    const todayBonusBtn = container.querySelector('#btn-today-bonus');
    if (todayBonusBtn) {
      todayBonusBtn.onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        app.startExtraStudy();
      };
    }

    container.querySelectorAll('.node-circle').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.unlocked !== '1') {
          if (global.AppSound) global.AppSound.tap();
          global.AppFeedback.showToast('앞 단계를 완료하거나 다음 날 밤 12시가 지나면 열려요! 🌱');
          return;
        }
        if (global.AppSound) global.AppSound.tap();
        app.startStage(btn.dataset.stageId);
      });
    });

    const extraBtn = container.querySelector('#btn-start-extra');
    if (extraBtn) extraBtn.onclick = () => app.startExtraStudy();

    const trainBtn = container.querySelector('#btn-go-training');
    if (trainBtn) trainBtn.onclick = () => app.setTab('training');

    const shareBtn = container.querySelector('#btn-share-today');
    if (shareBtn) {
      shareBtn.onclick = async () => {
        if (global.AppSound) global.AppSound.tap();
        if (global.AppCloudSync) {
          await global.AppCloudSync.syncAllLocalProfiles();
          global.AppFeedback.showToast('🟢 모든 가족의 최신 학습 진도를 불러왔어요!', 1800);
        }
      };
    }

    container.querySelectorAll('.peer-cheer-btn').forEach((btn) => {
      btn.onclick = () => {
        const tid = btn.dataset.target;
        const cnt = global.AppStorage.sendCheer(tid);
        if (global.AppSound) global.AppSound.heart();
        btn.textContent = `👏 ${cnt}`;
        global.AppFeedback.showToast('따뜻한 응원을 보냈어요! 💛', 1800);
      };
    });

    const settingsBtn = container.querySelector('#btn-course-settings');
    if (settingsBtn) settingsBtn.onclick = () => openCourseSettingsModal(profileId, app);

    const recoverBtn = container.querySelector('#btn-recover-hearts');
    if (recoverBtn) {
      recoverBtn.onclick = () => global.AppFeedback.showHeartRecoveryModal(profileId, () => app.render());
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
    if (openWrongBtn) openWrongBtn.onclick = () => app.setTab('wrongnotes');
  }

  function openCourseSettingsModal(profileId, app) {
    const p = global.AppStorage.getProfile(profileId);
    const cur = global.AppCurriculum;
    const esc = global.AppFeedback.escapeHtml;
    let draftGrade = p.grade;
    let draftTb = p.textbook || 'common';
    let draftGoal = p.dailyGoalXp || 30;

    function renderModal() {
      global.AppFeedback.showModal(`
        <h2 class="modal-title" style="font-size:18px;">📚 학습 코스 · 학교 교과서 · 하루 목표</h2>
        <p class="modal-desc" style="margin-bottom:8px;">학년 코스를 바꿔도 내 캐릭터 계정과 포인트는 그대로 유지돼요!</p>

        <span class="field-label">1. 공부할 학년 코스 (초3 ~ 중3)</span>
        <div class="chip-grid">
          ${cur.GRADES.map((g) => `
            <button type="button" class="select-chip cfg-grade ${draftGrade === g.code ? 'active' : ''}" data-val="${g.code}">${g.short}</button>
          `).join('')}
        </div>

        <span class="field-label">2. 학교 교과서 출판사</span>
        <div class="chip-grid cols-2">
          ${cur.TEXTBOOKS.map((t) => `
            <button type="button" class="select-chip cfg-tb ${draftTb === t.id ? 'active' : ''}" data-val="${t.id}">📚 ${esc(t.short)}</button>
          `).join('')}
        </div>

        <span class="field-label">3. 하루 목표 학습량</span>
        <div class="chip-grid cols-2" style="margin-bottom:16px;">
          ${cur.DAILY_GOALS.map((g) => `
            <button type="button" class="select-chip cfg-goal ${draftGoal === g.xp ? 'active' : ''}" data-val="${g.xp}">${g.emoji} ${g.label} (${g.xp} XP)</button>
          `).join('')}
        </div>

        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-outline" style="flex:1;" id="cfg-cancel">취소</button>
          <button type="button" class="btn btn-primary" style="flex:1;" id="cfg-save">적용하기</button>
        </div>
      `, (root, close) => {
        root.querySelectorAll('.cfg-grade').forEach((b) => {
          b.onclick = () => { draftGrade = b.dataset.val; renderModal(); };
        });
        root.querySelectorAll('.cfg-tb').forEach((b) => {
          b.onclick = () => { draftTb = b.dataset.val; renderModal(); };
        });
        root.querySelectorAll('.cfg-goal').forEach((b) => {
          b.onclick = () => { draftGoal = Number(b.dataset.val); renderModal(); };
        });
        root.querySelector('#cfg-cancel').onclick = () => close();
        root.querySelector('#cfg-save').onclick = () => {
          global.AppStorage.updateProfileSettings(profileId, {
            grade: draftGrade,
            textbook: draftTb,
            dailyGoalXp: draftGoal
          });
          close();
          global.AppFeedback.showToast('📚 학년·교과서·목표 설정을 바로 반영했어요!');
          app.render();
        };
      });
    }

    renderModal();
  }

  global.PathMapView = { render, openCourseSettingsModal };
})(window);
