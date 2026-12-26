(function (global) {
  let activeTimer = null;

  function clearQuizTimer() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  }

  function renderStage(container, app, stage) {
    clearQuizTimer();
    if (stage.type === 'timed_quiz') {
      renderTimedQuizStage(container, app, stage);
    } else {
      renderReadingStage(container, app, stage);
    }
  }

  /* 1. 핵심 문법·숙어 1분 퀴즈 (오답 자동 오답노트 저장 + 끝에서 다시 풀기) */
  function renderTimedQuizStage(container, app, stage) {
    const esc = global.AppFeedback.escapeHtml;
    const queue = stage.questions.map((q) => ({ ...q, isRetry: false }));
    const initialCount = queue.length;
    let cursor = 0;
    let firstPassCorrect = 0;
    let combo = 0;
    let sessionXp = 0;
    let goalReachedFlag = false;
    let earnedBadges = [];
    let secondsLeft = stage.timeLimitSec || 60;
    let timerPaused = false;
    let timeUpNotified = false;

    activeTimer = setInterval(() => {
      if (timerPaused) return;
      if (secondsLeft > 0) {
        secondsLeft -= 1;
        const el = container.querySelector('#quiz-timer-val');
        const pill = container.querySelector('#quiz-timer-pill');
        if (el) el.textContent = `${secondsLeft}초`;
        if (pill && secondsLeft <= 10) pill.classList.add('urgent');
      } else if (!timeUpNotified) {
        timeUpNotified = true;
        global.AppFeedback.showToast('⏱️ 1분이 지났어요! 괜찮아요, 남은 문제도 차분히 끝까지 풀어봐요 💙', 2600);
      }
    }, 1000);

    function draw() {
      const q = queue[cursor];
      const pct = Math.min(100, Math.round((cursor / queue.length) * 100));
      let answered = false;
      timerPaused = false;

      container.innerHTML = `
        <div class="session-top">
          <button type="button" class="icon-btn" id="exit-stage" aria-label="나가기">✕</button>
          <div class="session-progress-bar">
            <div class="session-progress-fill" style="width:${pct}%"></div>
          </div>
          <span id="quiz-timer-pill" class="timer-pill ${secondsLeft <= 10 ? 'urgent' : ''}">
            ⏱️ <span id="quiz-timer-val">${secondsLeft}초</span>
          </span>
        </div>

        ${q.isRetry ? `<div class="retry-banner">🔁 아까 틀렸던 문제 다시 풀기! 맞히면 하트 +1 ❤️</div>` : ''}

        <div class="card">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
            <span class="phonics-pill" style="margin:0; background:var(--accent-soft); color:var(--accent-dark);">${esc(q.category)}</span>
            <span style="font-size:12px; font-weight:800; color:var(--text-sub);">${cursor + 1} / ${queue.length}</span>
          </div>
          <h2 class="section-title" style="font-size:17px; line-height:1.55;">${esc(q.question)}</h2>

          <div class="choice-list">
            ${q.choices.map((c, idx) => `
              <button type="button" class="choice-btn" data-idx="${idx}">
                <span class="choice-num">${idx + 1}</span>
                <span>${esc(c)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;

      container.querySelector('#exit-stage').onclick = () => {
        clearQuizTimer();
        global.AppFeedback.hideBanner();
        app.exitStage();
      };

      container.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          timerPaused = true;
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === q.answerIndex;

          if (isCorrect) {
            btn.classList.add('correct');
            if (!q.isRetry) firstPassCorrect += 1;
            combo += 1;
            const gain = combo >= 3 ? 8 : 6;
            sessionXp += gain;
            const xpRes = global.AppStorage.addXp('g8', gain, { correctCount: 1, combo });
            if (xpRes.goalJustReached) goalReachedFlag = true;
            earnedBadges = earnedBadges.concat(xpRes.newBadges);

            let extra = '';
            if (q.isRetry) {
              const hRes = global.AppStorage.recoverHeart('g8', 1);
              if (hRes.gained > 0) extra = ' (복습 성공! 하트 +1 ❤️)';
            }
            app.refreshHeader();

            if (combo >= 2) {
              if (global.AppSound) global.AppSound.combo(combo);
              global.AppFeedback.showCombo(combo);
            } else {
              if (global.AppSound) global.AppSound.correct();
            }

            global.AppFeedback.showBanner({
              type: 'success',
              title: global.AppBadges.pickCorrectCheer(),
              message: `${q.explanation}${extra}`,
              xpText: `+${gain} XP`,
              buttonText: cursor + 1 < queue.length ? '다음 문제' : '결과 보기',
              onContinue: advance
            });
          } else {
            btn.classList.add('wrong');
            const rightBtn = container.querySelector(`.choice-btn[data-idx="${q.answerIndex}"]`);
            if (rightBtn) rightBtn.classList.add('correct');

            combo = 0;
            if (global.AppSound) global.AppSound.wrong();
            global.AppStorage.loseHeart('g8');
            global.AppStorage.recordWrongNote('g8', q);
            app.refreshHeader();

            queue.push({ ...q, isRetry: true });

            global.AppFeedback.showBanner({
              type: 'error',
              title: global.AppBadges.pickWrongCheer(),
              message: `정답: ${q.choices[q.answerIndex]} · ${q.explanation} (오답노트에 자동 저장됐어요 📝)`,
              xpText: '오답노트 저장 + 다시 풀기',
              buttonText: '이해했어요',
              onContinue: advance
            });
          }
        };
      });
    }

    function advance() {
      cursor += 1;
      if (cursor < queue.length) {
        draw();
      } else {
        clearQuizTimer();
        const accuracy = Math.round((firstPassCorrect / initialCount) * 100);
        sessionXp += 12;
        const res = global.AppStorage.addXp('g8', 12);
        if (res.goalJustReached) goalReachedFlag = true;
        const done = global.AppStorage.completeStage('g8', stage.id, accuracy);
        app.refreshHeader();

        global.AppFeedback.showStageCompleteModal({
          stageTitle: stage.title,
          xpEarned: sessionXp,
          accuracy,
          newBadges: [...earnedBadges, ...res.newBadges, ...done.newBadges],
          goalJustReached: goalReachedFlag,
          onClose: () => app.exitStage()
        });
      }
    }

    draw();
  }

  /* 2. 짧은 실전 독해 (2~3문제 + 오답노트 자동 저장 + 끝에서 다시 풀기) */
  function renderReadingStage(container, app, stage) {
    const esc = global.AppFeedback.escapeHtml;
    const queue = stage.questions.map((q) => ({ ...q, passage: stage.passage, isRetry: false }));
    const initialCount = queue.length;
    let cursor = 0;
    let firstPassCorrect = 0;
    let combo = 0;
    let sessionXp = 0;
    let goalReachedFlag = false;
    let earnedBadges = [];
    let showVocab = false;
    let showTrans = false;

    function draw() {
      const q = queue[cursor];
      const pct = Math.min(100, Math.round((cursor / queue.length) * 100));
      let answered = false;

      container.innerHTML = `
        <div class="session-top">
          <button type="button" class="icon-btn" id="exit-stage" aria-label="나가기">✕</button>
          <div class="session-progress-bar">
            <div class="session-progress-fill" style="width:${pct}%"></div>
          </div>
          <span class="session-counter">${cursor + 1} / ${queue.length}</span>
        </div>

        ${q.isRetry ? `<div class="retry-banner">🔁 아까 틀렸던 독해 문제 다시 풀기! 맞히면 하트 +1 ❤️</div>` : ''}

        <div class="card" style="margin-bottom:12px;">
          <div style="font-size:12px; font-weight:800; color:var(--accent-dark);">📰 실전 독해 · ${esc(stage.titleEn)}</div>
          <div class="passage-box" style="margin-top:10px; margin-bottom:10px;">
            ${esc(stage.passage)}
          </div>
          <div class="helper-toggle-row">
            <button type="button" class="tts-btn" id="btn-g8-read" style="padding:6px 12px; font-size:12px;">🔊 지문 듣기</button>
            <button type="button" class="tts-btn" id="btn-g8-vocab" style="padding:6px 12px; font-size:12px;">📘 핵심 어휘</button>
            <button type="button" class="tts-btn" id="btn-g8-trans" style="padding:6px 12px; font-size:12px;">🇰🇷 해석 보기</button>
          </div>
          ${showVocab ? `<div class="helper-panel">📘 ${esc(stage.vocab)}</div>` : ''}
          ${showTrans ? `<div class="helper-panel">🇰🇷 ${esc(stage.translation)}</div>` : ''}
        </div>

        <div class="card">
          <span class="phonics-pill" style="margin:0 0 8px; background:var(--accent-soft); color:var(--accent-dark);">${esc(q.category)}</span>
          <h2 class="section-title" style="font-size:16px;">${esc(q.question)}</h2>
          <div class="choice-list">
            ${q.choices.map((c, idx) => `
              <button type="button" class="choice-btn" data-idx="${idx}">
                <span class="choice-num">${idx + 1}</span>
                <span>${esc(c)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;

      container.querySelector('#exit-stage').onclick = () => {
        global.AppSpeech.stop();
        global.AppFeedback.hideBanner();
        app.exitStage();
      };
      container.querySelector('#btn-g8-read').onclick = () => global.AppSpeech.speak(stage.passage);
      container.querySelector('#btn-g8-vocab').onclick = () => { showVocab = !showVocab; draw(); };
      container.querySelector('#btn-g8-trans').onclick = () => { showTrans = !showTrans; draw(); };

      container.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === q.answerIndex;

          if (isCorrect) {
            btn.classList.add('correct');
            if (!q.isRetry) firstPassCorrect += 1;
            combo += 1;
            const gain = combo >= 2 ? 10 : 8;
            sessionXp += gain;
            const xpRes = global.AppStorage.addXp('g8', gain, { correctCount: 1, combo });
            if (xpRes.goalJustReached) goalReachedFlag = true;
            earnedBadges = earnedBadges.concat(xpRes.newBadges);

            let extra = '';
            if (q.isRetry) {
              const hRes = global.AppStorage.recoverHeart('g8', 1);
              if (hRes.gained > 0) extra = ' (복습 성공! 하트 +1 ❤️)';
            }
            app.refreshHeader();

            if (combo >= 2) {
              if (global.AppSound) global.AppSound.combo(combo);
              global.AppFeedback.showCombo(combo);
            } else {
              if (global.AppSound) global.AppSound.correct();
            }

            global.AppFeedback.showBanner({
              type: 'success',
              title: global.AppBadges.pickCorrectCheer(),
              message: `${q.explanation}${extra}`,
              xpText: `+${gain} XP`,
              buttonText: cursor + 1 < queue.length ? '다음 문제' : '독해 완료',
              onContinue: advance
            });
          } else {
            btn.classList.add('wrong');
            const rightBtn = container.querySelector(`.choice-btn[data-idx="${q.answerIndex}"]`);
            if (rightBtn) rightBtn.classList.add('correct');

            combo = 0;
            if (global.AppSound) global.AppSound.wrong();
            global.AppStorage.loseHeart('g8');
            global.AppStorage.recordWrongNote('g8', q);
            app.refreshHeader();

            queue.push({ ...q, isRetry: true });

            global.AppFeedback.showBanner({
              type: 'error',
              title: global.AppBadges.pickWrongCheer(),
              message: `정답: ${q.choices[q.answerIndex]} · ${q.explanation} (오답노트에 자동 저장됐어요 📝)`,
              xpText: '오답노트 저장 + 다시 풀기',
              buttonText: '확인했어요',
              onContinue: advance
            });
          }
        };
      });
    }

    function advance() {
      cursor += 1;
      if (cursor < queue.length) {
        draw();
      } else {
        const accuracy = Math.round((firstPassCorrect / initialCount) * 100);
        sessionXp += 12;
        const res = global.AppStorage.addXp('g8', 12);
        if (res.goalJustReached) goalReachedFlag = true;
        const done = global.AppStorage.completeStage('g8', stage.id, accuracy);
        app.refreshHeader();
        global.AppFeedback.showStageCompleteModal({
          stageTitle: stage.title,
          xpEarned: sessionXp,
          accuracy,
          newBadges: [...earnedBadges, ...res.newBadges, ...done.newBadges],
          goalJustReached: goalReachedFlag,
          onClose: () => app.exitStage()
        });
      }
    }

    draw();
  }

  /* 3. 중2 전용 오답노트 복습 화면 */
  function renderWrongNotes(container, app) {
    const esc = global.AppFeedback.escapeHtml;
    const p = global.AppStorage.getProfile('g8');
    const pending = p.wrongNotes.filter((n) => !n.resolved);
    const resolved = p.wrongNotes.filter((n) => n.resolved);

    if (p.wrongNotes.length === 0) {
      container.innerHTML = `
        <div class="card" style="text-align:center; padding:32px 20px;">
          <div style="font-size:52px; margin-bottom:10px;">✨</div>
          <h2 class="section-title">아직 저장된 오답이 없어요!</h2>
          <p class="section-sub" style="margin-bottom:18px;">
            1분 퀴즈나 실전 독해에서 틀린 문제가 생기면 이곳에 자동으로 차곡차곡 저장돼요.
          </p>
          <button type="button" class="btn btn-primary" id="btn-go-map">학습 길로 가기</button>
        </div>
      `;
      container.querySelector('#btn-go-map').onclick = () => app.setTab('map');
      return;
    }

    container.innerHTML = `
      <div class="card" style="margin-bottom:14px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
          <div>
            <h2 class="section-title">📝 나의 자동 오답노트</h2>
            <p class="section-sub">미해결 ${pending.length}문제 · 복습 완료 ${resolved.length}문제</p>
          </div>
          ${pending.length > 0 ? `<button type="button" class="btn btn-primary btn-sm" id="btn-start-review">지금 복습하기</button>` : ''}
        </div>
      </div>

      ${pending.length > 0 ? `<h3 class="section-title" style="font-size:15px; margin:12px 4px 10px;">🔁 다시 풀어볼 문제</h3>` : ''}
      ${pending.map((n) => `
        <div class="wrong-note-item">
          <span class="wrong-tag">${esc(n.category)} · ${n.wrongCount}번 틀림</span>
          <div style="font-size:15px; font-weight:800; margin-bottom:8px;">${esc(n.question)}</div>
          <div style="font-size:13px; color:var(--text-sub); background:var(--bg-soft); padding:10px 12px; border-radius:12px;">
            <strong>정답:</strong> ${esc(n.choices[n.answerIndex])}<br/>
            <span>${esc(n.explanation)}</span>
          </div>
        </div>
      `).join('')}

      ${resolved.length > 0 ? `<h3 class="section-title" style="font-size:15px; margin:16px 4px 10px;">✅ 복습 완료한 문제</h3>` : ''}
      ${resolved.map((n) => `
        <div class="wrong-note-item" style="opacity:0.78;">
          <span class="wrong-tag resolved">해결 완료 · ${esc(n.category)}</span>
          <div style="font-size:14px; font-weight:800;">${esc(n.question)}</div>
          <div style="font-size:12.5px; color:var(--text-sub); margin-top:4px;">정답: ${esc(n.choices[n.answerIndex])}</div>
        </div>
      `).join('')}
    `;

    const reviewBtn = container.querySelector('#btn-start-review');
    if (reviewBtn) {
      reviewBtn.onclick = () => startWrongNoteReview(container, app, pending);
    }
  }

  function startWrongNoteReview(container, app, items) {
    const esc = global.AppFeedback.escapeHtml;
    let idx = 0;

    function draw() {
      const n = items[idx];
      let answered = false;

      container.innerHTML = `
        <div class="session-top">
          <button type="button" class="icon-btn" id="exit-review" aria-label="나가기">✕</button>
          <div class="session-progress-bar">
            <div class="session-progress-fill" style="width:${Math.round(((idx + 1) / items.length) * 100)}%"></div>
          </div>
          <span class="session-counter">${idx + 1} / ${items.length}</span>
        </div>

        <div class="retry-banner">📝 오답노트 집중 복습! 맞히면 "해결 완료" + 하트 회복 ❤️</div>

        <div class="card">
          <span class="phonics-pill" style="margin:0 0 8px;">${esc(n.category)}</span>
          ${n.passage ? `<div class="passage-box" style="font-size:13.5px; margin-bottom:10px;">${esc(n.passage)}</div>` : ''}
          <h2 class="section-title" style="font-size:16px;">${esc(n.question)}</h2>
          <div class="choice-list">
            ${n.choices.map((c, ci) => `
              <button type="button" class="choice-btn" data-idx="${ci}">
                <span class="choice-num">${ci + 1}</span>
                <span>${esc(c)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;

      container.querySelector('#exit-review').onclick = () => {
        global.AppFeedback.hideBanner();
        app.setTab('wrongnotes');
      };

      container.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === n.answerIndex;

          if (isCorrect) {
            btn.classList.add('correct');
            if (global.AppSound) global.AppSound.correct();
            global.AppStorage.resolveWrongNote('g8', n.id);
            global.AppStorage.addXp('g8', 6, { correctCount: 1 });
            const hRes = global.AppStorage.recoverHeart('g8', 1);
            app.refreshHeader();

            global.AppFeedback.showBanner({
              type: 'success',
              title: '오답 정복 성공! 멋져요!',
              message: `${n.explanation}${hRes.gained > 0 ? ' (하트 +1 회복 ❤️)' : ''}`,
              xpText: '+6 XP · 해결 완료',
              buttonText: idx + 1 < items.length ? '다음 오답' : '오답노트 보기',
              onContinue: () => {
                idx += 1;
                if (idx < items.length) draw();
                else app.setTab('wrongnotes');
              }
            });
          } else {
            btn.classList.add('wrong');
            const rightBtn = container.querySelector(`.choice-btn[data-idx="${n.answerIndex}"]`);
            if (rightBtn) rightBtn.classList.add('correct');
            if (global.AppSound) global.AppSound.wrong();

            global.AppFeedback.showBanner({
              type: 'error',
              title: '괜찮아요! 한 번 더 눈으로 익혀요',
              message: `정답: ${n.choices[n.answerIndex]} · ${n.explanation}`,
              xpText: '복습 계속',
              buttonText: idx + 1 < items.length ? '다음 오답' : '오답노트 보기',
              onContinue: () => {
                idx += 1;
                if (idx < items.length) draw();
                else app.setTab('wrongnotes');
              }
            });
          }
        };
      });
    }

    draw();
  }

  global.Grade8View = {
    renderStage,
    renderWrongNotes,
    clearQuizTimer
  };
})(window);
