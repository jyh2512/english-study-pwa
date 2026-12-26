(function (global) {
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderStage(container, app, stage, profileId) {
    const pid = profileId || app.activeProfileId;
    if (stage.type === 'cards') {
      renderCardsStage(container, app, stage, pid);
    } else if (stage.type === 'match') {
      renderMatchStage(container, app, stage, pid);
    } else {
      renderQuizStage(container, app, stage, pid);
    }
  }

  /* 1. 그림·이모지 카드 & 단어/문장 느리게 듣기 */
  function renderCardsStage(container, app, stage, profileId) {
    const esc = global.AppFeedback.escapeHtml;
    const items = stage.items;
    let index = 0;
    let sessionXp = 0;
    let sessionPoints = 0;

    function draw() {
      const item = items[index];
      global.AppSpeech.prefetchWord(item.word);
      const pct = Math.round(((index + 1) / items.length) * 100);

      container.innerHTML = `
        <div class="session-top">
          <button type="button" class="icon-btn" id="exit-stage" aria-label="나가기">✕</button>
          <div class="session-progress-bar">
            <div class="session-progress-fill" style="width:${pct}%"></div>
          </div>
          <span class="session-counter">${index + 1} / ${items.length}</span>
        </div>

        <div class="card emoji-card">
          <span class="emoji-big">${item.emoji}</span>
          <h2 class="word-big">${esc(item.word)}</h2>
          <span class="phonics-pill">${esc(item.phonics)}</span>
          <div class="meaning-big">${esc(item.meaning)}</div>

          <div class="tts-row" style="margin-top:12px;">
            <button type="button" class="tts-btn" id="btn-speak-normal">🔊 단어 듣기</button>
            <button type="button" class="tts-btn" id="btn-speak-slow">🐢 단어 천천히</button>
          </div>

          <div class="example-box">
            <div style="font-weight:800; color:var(--text-main);">${esc(item.example)}</div>
            <div style="font-size:12.5px; color:var(--text-sub); margin-top:3px;">${esc(item.exampleKo)}</div>
            <div class="tts-row" style="margin-top:8px;">
              <button type="button" class="tts-btn" id="btn-speak-example" style="padding:6px 12px; font-size:12px;">💬 문장 듣기</button>
              <button type="button" class="tts-btn" id="btn-speak-example-slow" style="padding:6px 12px; font-size:12px;">🐢 문장 천천히</button>
            </div>
          </div>
        </div>

        <div style="margin-top:16px;">
          <button type="button" class="btn btn-primary btn-full" id="btn-next-card">
            ${index + 1 < items.length ? '따라 읽었어요! 다음 카드 (+5 XP · +10 P)' : '모두 배웠어요! 완료하기 (+10 XP)'}
          </button>
        </div>
      `;

      container.querySelector('#exit-stage').onclick = () => app.exitStage();
      container.querySelector('#btn-speak-normal').onclick = () => global.AppSpeech.speak(item.word, { slow: false });
      container.querySelector('#btn-speak-slow').onclick = () => global.AppSpeech.speak(item.word, { slow: true });
      container.querySelector('#btn-speak-example').onclick = () => global.AppSpeech.speak(item.example, { slow: false });
      container.querySelector('#btn-speak-example-slow').onclick = () => global.AppSpeech.speak(item.example, { slow: true });

      container.querySelector('#btn-next-card').onclick = () => {
        const gain = index + 1 < items.length ? 5 : 10;
        sessionXp += gain;
        const xpRes = global.AppStorage.addXp(profileId, gain, { correctCount: 1 });
        sessionPoints += xpRes.pointsGained;
        app.refreshHeader();

        if (index + 1 < items.length) {
          if (global.AppSound) global.AppSound.correct();
          global.AppFeedback.showToast(`👏 잘 따라 읽었어요! +${gain} XP · 🪙 +${xpRes.pointsGained} P`);
          index += 1;
          draw();
        } else {
          const done = global.AppStorage.completeStage(profileId, stage.id, 100);
          sessionPoints += done.stageBonusPoints;
          app.refreshHeader();
          global.AppFeedback.showStageCompleteModal({
            stageTitle: stage.title,
            xpEarned: sessionXp,
            pointsEarned: sessionPoints,
            accuracy: 100,
            sticker: done.earnedSticker,
            newBadges: [...xpRes.newBadges, ...done.newBadges],
            goalJustReached: xpRes.goalJustReached,
            onClose: () => app.exitStage()
          });
        }
      };
    }

    draw();
  }

  /* 2. 파닉스·기초 단어 짝 맞추기 */
  function renderMatchStage(container, app, stage, profileId) {
    const esc = global.AppFeedback.escapeHtml;
    let roundIndex = 0;
    let totalAttempts = 0;
    let correctMatches = 0;
    let combo = 0;
    let sessionXp = 0;
    let sessionPoints = 0;
    let goalReachedFlag = false;
    let earnedBadges = [];
    let missedPairs = [];

    function startRound(pairs, instruction, retryMode) {
      const leftList = shuffle(pairs);
      const rightList = shuffle(pairs);
      const matchedIds = new Set();
      let selectedLeft = null;
      let selectedRight = null;
      let locked = false;

      function draw() {
        const totalSteps = stage.rounds.length + (missedPairs.length && !retryMode ? 1 : 0);
        const pct = Math.min(100, Math.round(((roundIndex + (matchedIds.size / pairs.length)) / Math.max(1, totalSteps)) * 100));

        container.innerHTML = `
          <div class="session-top">
            <button type="button" class="icon-btn" id="exit-stage" aria-label="나가기">✕</button>
            <div class="session-progress-bar">
              <div class="session-progress-fill" style="width:${pct}%"></div>
            </div>
            <span class="session-counter">${retryMode ? '복습' : `${roundIndex + 1}/${stage.rounds.length}`}</span>
          </div>

          ${retryMode ? `<div class="retry-banner">🔁 아까 헷갈렸던 짝을 다시 맞춰 봐요! 맞히면 하트도 회복돼요 ❤️</div>` : ''}

          <div class="card">
            <h2 class="section-title">${esc(stage.title)}</h2>
            <p class="section-sub">${esc(instruction)}</p>

            <div class="match-columns">
              <div class="match-col">
                ${leftList.map((p) => {
                  const isM = matchedIds.has(p.id);
                  const isS = selectedLeft === p.id;
                  return `<button type="button" class="match-tile left-tile ${isM ? 'matched' : ''} ${isS ? 'selected' : ''}" data-id="${p.id}" ${isM ? 'disabled' : ''}>${esc(p.left)}</button>`;
                }).join('')}
              </div>
              <div class="match-col">
                ${rightList.map((p) => {
                  const isM = matchedIds.has(p.id);
                  const isS = selectedRight === p.id;
                  return `<button type="button" class="match-tile right-tile ${isM ? 'matched' : ''} ${isS ? 'selected' : ''}" data-id="${p.id}" ${isM ? 'disabled' : ''}>🔊 ${esc(p.right)}</button>`;
                }).join('')}
              </div>
            </div>
          </div>
        `;

        container.querySelector('#exit-stage').onclick = () => app.exitStage();
        container.querySelectorAll('.left-tile').forEach((btn) => {
          btn.onclick = () => {
            if (locked) return;
            if (global.AppSound) global.AppSound.tap();
            selectedLeft = btn.dataset.id;
            checkPair();
          };
        });
        container.querySelectorAll('.right-tile').forEach((btn) => {
          btn.onclick = () => {
            if (locked) return;
            const pair = pairs.find((x) => x.id === btn.dataset.id);
            if (pair && pair.speak) global.AppSpeech.speak(pair.speak);
            selectedRight = btn.dataset.id;
            checkPair();
          };
        });
      }

      function checkPair() {
        if (!selectedLeft || !selectedRight) { draw(); return; }
        totalAttempts += 1;
        if (selectedLeft === selectedRight) {
          matchedIds.add(selectedLeft);
          correctMatches += 1;
          combo += 1;
          const gain = combo >= 3 ? 7 : 5;
          sessionXp += gain;
          const res = global.AppStorage.addXp(profileId, gain, { correctCount: 1, combo });
          sessionPoints += res.pointsGained;
          if (res.goalJustReached) goalReachedFlag = true;
          earnedBadges = earnedBadges.concat(res.newBadges);

          if (retryMode) {
            const hRes = global.AppStorage.recoverHeart(profileId, 1);
            if (hRes.gained > 0) global.AppFeedback.showToast('❤️ 복습 성공으로 하트 1개를 되찾았어요!');
          }
          app.refreshHeader();

          if (combo >= 3) {
            if (global.AppSound) global.AppSound.combo(combo);
            global.AppFeedback.showCombo(combo);
          } else if (global.AppSound) {
            global.AppSound.correct();
          }

          selectedLeft = null;
          selectedRight = null;
          draw();

          if (matchedIds.size === pairs.length) {
            locked = true;
            setTimeout(() => {
              if (!retryMode && roundIndex + 1 < stage.rounds.length) {
                roundIndex += 1;
                const nextR = stage.rounds[roundIndex];
                startRound(nextR.pairs, nextR.instruction, false);
              } else if (!retryMode && missedPairs.length > 0) {
                const uniqueMissed = missedPairs.filter((p, i, a) => a.findIndex((x) => x.id === p.id) === i);
                missedPairs = [];
                startRound(uniqueMissed, '틀렸던 단어 짝을 한 번 더 연결해 볼까요?', true);
              } else {
                finishStage();
              }
            }, 420);
          }
        } else {
          combo = 0;
          if (global.AppSound) global.AppSound.wrong();
          global.AppStorage.loseHeart(profileId);
          app.refreshHeader();

          const leftPair = pairs.find((p) => p.id === selectedLeft);
          if (leftPair && !retryMode) missedPairs.push(leftPair);

          locked = true;
          draw();
          const lEl = container.querySelector(`.left-tile[data-id="${selectedLeft}"]`);
          const rEl = container.querySelector(`.right-tile[data-id="${selectedRight}"]`);
          if (lEl) lEl.classList.add('wrong-flash');
          if (rEl) rEl.classList.add('wrong-flash');
          global.AppFeedback.showToast('괜찮아요! 그림과 소리를 다시 맞춰 볼까요? 💛', 1600);

          setTimeout(() => {
            selectedLeft = null;
            selectedRight = null;
            locked = false;
            draw();
          }, 520);
        }
      }

      draw();
    }

    function finishStage() {
      const accuracy = totalAttempts > 0 ? Math.min(100, Math.round((correctMatches / totalAttempts) * 100)) : 100;
      const bonusXp = 10;
      sessionXp += bonusXp;
      const res = global.AppStorage.addXp(profileId, bonusXp);
      sessionPoints += res.pointsGained;
      if (res.goalJustReached) goalReachedFlag = true;
      const done = global.AppStorage.completeStage(profileId, stage.id, accuracy);
      sessionPoints += done.stageBonusPoints;
      app.refreshHeader();

      global.AppFeedback.showStageCompleteModal({
        stageTitle: stage.title,
        xpEarned: sessionXp,
        pointsEarned: sessionPoints,
        accuracy,
        sticker: done.earnedSticker,
        newBadges: [...earnedBadges, ...res.newBadges, ...done.newBadges],
        goalJustReached: goalReachedFlag,
        onClose: () => app.exitStage()
      });
    }

    const first = stage.rounds[0];
    startRound(first.pairs, first.instruction, false);
  }

  /* 3. 짧은 생활 표현 퀴즈 */
  function renderQuizStage(container, app, stage, profileId) {
    const esc = global.AppFeedback.escapeHtml;
    const queue = stage.questions.map((q) => ({ ...q, isRetry: false }));
    const initialCount = queue.length;
    let cursor = 0;
    let firstPassCorrect = 0;
    let combo = 0;
    let sessionXp = 0;
    let sessionPoints = 0;
    let goalReachedFlag = false;
    let earnedBadges = [];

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

        ${q.isRetry ? `<div class="retry-banner">🔁 아까 틀렸던 문제 다시 풀기! 맞히면 하트 +1 ❤️</div>` : ''}

        <div class="card" style="text-align:center;">
          <div style="font-size:56px; line-height:1.1; margin-bottom:10px;">${q.emoji}</div>
          <h2 class="section-title" style="font-size:17px;">${esc(q.situation)}</h2>
          <div class="tts-row" style="margin-top:10px;">
            <button type="button" class="tts-btn" id="btn-quiz-listen">🔊 문장 듣기</button>
            <button type="button" class="tts-btn" id="btn-quiz-slow">🐢 천천히 듣기</button>
          </div>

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
        global.AppFeedback.hideBanner();
        app.exitStage();
      };
      container.querySelector('#btn-quiz-listen').onclick = () => global.AppSpeech.speak(q.speakText, { slow: false });
      container.querySelector('#btn-quiz-slow').onclick = () => global.AppSpeech.speak(q.speakText, { slow: true });

      container.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === q.answerIndex;
          const correctText = q.choices[q.answerIndex];
          global.AppSpeech.speak(correctText);

          if (isCorrect) {
            btn.classList.add('correct');
            if (!q.isRetry) firstPassCorrect += 1;
            combo += 1;
            const gain = combo >= 3 ? 7 : 5;
            sessionXp += gain;
            const xpRes = global.AppStorage.addXp(profileId, gain, { correctCount: 1, combo });
            sessionPoints += xpRes.pointsGained;
            if (xpRes.goalJustReached) goalReachedFlag = true;
            earnedBadges = earnedBadges.concat(xpRes.newBadges);

            let extraMsg = '';
            if (q.isRetry) {
              const hRes = global.AppStorage.recoverHeart(profileId, 1);
              if (hRes.gained > 0) extraMsg = ' (복습 성공! 하트 +1 ❤️)';
            }
            app.refreshHeader();

            if (combo >= 2) {
              if (global.AppSound) global.AppSound.combo(combo);
              global.AppFeedback.showCombo(combo);
            } else if (global.AppSound) {
              global.AppSound.correct();
            }

            global.AppFeedback.showBanner({
              type: 'success',
              title: global.AppBadges.pickCorrectCheer(),
              htmlMessage: global.AppCurriculum.buildBeginnerExplanationHtml(q, correctText + extraMsg),
              xpText: `+${gain} XP · 🪙 +${xpRes.pointsGained} P`,
              buttonText: cursor + 1 < queue.length ? '다음 문제' : '완료하기',
              onContinue: advance
            });
          } else {
            btn.classList.add('wrong');
            const rightBtn = container.querySelector(`.choice-btn[data-idx="${q.answerIndex}"]`);
            if (rightBtn) rightBtn.classList.add('correct');

            combo = 0;
            if (global.AppSound) global.AppSound.wrong();
            global.AppStorage.loseHeart(profileId);
            global.AppStorage.recordWrongNote(profileId, { ...q, category: '생활 표현', question: q.situation });
            app.refreshHeader();
            queue.push({ ...q, isRetry: true });

            global.AppFeedback.showBanner({
              type: 'error',
              title: global.AppBadges.pickWrongCheer(),
              htmlMessage: global.AppCurriculum.buildBeginnerExplanationHtml(q, correctText),
              xpText: '오답노트 저장 + 다시 풀기 🔁',
              buttonText: '이해했어요!',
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
        const bonusXp = 10;
        sessionXp += bonusXp;
        const res = global.AppStorage.addXp(profileId, bonusXp);
        sessionPoints += res.pointsGained;
        if (res.goalJustReached) goalReachedFlag = true;
        const done = global.AppStorage.completeStage(profileId, stage.id, accuracy);
        sessionPoints += done.stageBonusPoints;
        app.refreshHeader();

        global.AppFeedback.showStageCompleteModal({
          stageTitle: stage.title,
          xpEarned: sessionXp,
          pointsEarned: sessionPoints,
          accuracy,
          sticker: done.earnedSticker,
          newBadges: [...earnedBadges, ...res.newBadges, ...done.newBadges],
          goalJustReached: goalReachedFlag,
          onClose: () => app.exitStage()
        });
      }
    }

    draw();
  }

  global.Grade3View = { renderStage };
})(window);
