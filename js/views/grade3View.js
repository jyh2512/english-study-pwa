(function (global) {
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderStage(container, app, stage) {
    if (stage.type === 'cards') {
      renderCardsStage(container, app, stage);
    } else if (stage.type === 'match') {
      renderMatchStage(container, app, stage);
    } else {
      renderQuizStage(container, app, stage);
    }
  }

  /* 1. 그림·이모지 카드 & 영어 듣기 */
  function renderCardsStage(container, app, stage) {
    const esc = global.AppFeedback.escapeHtml;
    const items = stage.items;
    let index = 0;
    let sessionXp = 0;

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
            <button type="button" class="tts-btn" id="btn-speak-slow">🐢 천천히</button>
          </div>

          <div class="example-box">
            <div style="font-weight:800; color:var(--text-main);">${esc(item.example)}</div>
            <div style="font-size:12.5px; color:var(--text-sub); margin-top:3px;">${esc(item.exampleKo)}</div>
            <button type="button" class="tts-btn" id="btn-speak-example" style="margin-top:8px; padding:6px 12px; font-size:12px;">
              💬 예문 듣기
            </button>
          </div>
        </div>

        <div style="margin-top:16px;">
          <button type="button" class="btn btn-primary btn-full" id="btn-next-card">
            ${index + 1 < items.length ? '따라 읽었어요! 다음 카드 (+5 XP)' : '모두 배웠어요! 완료하기 (+10 XP)'}
          </button>
        </div>
      `;

      // 카드가 열릴 때 살짝 들려주기 (사용자 클릭 흐름 직후라 자연스러움)
      container.querySelector('#exit-stage').onclick = () => app.exitStage();
      container.querySelector('#btn-speak-normal').onclick = () => {
        global.AppSpeech.speak(item.word, { slow: false });
      };
      container.querySelector('#btn-speak-slow').onclick = () => {
        global.AppSpeech.speak(item.word, { slow: true });
      };
      container.querySelector('#btn-speak-example').onclick = () => {
        global.AppSpeech.speak(item.example, { slow: false });
      };

      container.querySelector('#btn-next-card').onclick = () => {
        const gain = index + 1 < items.length ? 5 : 10;
        sessionXp += gain;
        const xpRes = global.AppStorage.addXp('g3', gain, { correctCount: 1 });
        app.refreshHeader();

        if (index + 1 < items.length) {
          if (global.AppSound) global.AppSound.correct();
          global.AppFeedback.showToast(`👏 잘 따라 읽었어요! +${gain} XP`);
          index += 1;
          draw();
        } else {
          const done = global.AppStorage.completeStage('g3', stage.id, 100);
          global.AppFeedback.showStageCompleteModal({
            stageTitle: stage.title,
            xpEarned: sessionXp,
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
  function renderMatchStage(container, app, stage) {
    const esc = global.AppFeedback.escapeHtml;
    let roundIndex = 0;
    let totalAttempts = 0;
    let correctMatches = 0;
    let combo = 0;
    let sessionXp = 0;
    let goalReachedFlag = false;
    let earnedBadges = [];
    let missedPairs = [];
    let isRetryRound = false;

    function startRound(pairs, instruction, retryMode) {
      isRetryRound = retryMode;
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
                  return `
                    <button type="button" class="match-tile left-tile ${isM ? 'matched' : ''} ${isS ? 'selected' : ''}" data-id="${p.id}" ${isM ? 'disabled' : ''}>
                      ${esc(p.left)}
                    </button>
                  `;
                }).join('')}
              </div>
              <div class="match-col">
                ${rightList.map((p) => {
                  const isM = matchedIds.has(p.id);
                  const isS = selectedRight === p.id;
                  return `
                    <button type="button" class="match-tile right-tile ${isM ? 'matched' : ''} ${isS ? 'selected' : ''}" data-id="${p.id}" ${isM ? 'disabled' : ''}>
                      🔊 ${esc(p.right)}
                    </button>
                  `;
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
        if (!selectedLeft || !selectedRight) {
          draw();
          return;
        }
        totalAttempts += 1;
        if (selectedLeft === selectedRight) {
          matchedIds.add(selectedLeft);
          correctMatches += 1;
          combo += 1;
          const gain = combo >= 3 ? 7 : 5;
          sessionXp += gain;
          const res = global.AppStorage.addXp('g3', gain, { correctCount: 1, combo });
          if (res.goalJustReached) goalReachedFlag = true;
          earnedBadges = earnedBadges.concat(res.newBadges);

          if (retryMode) {
            const hRes = global.AppStorage.recoverHeart('g3', 1);
            if (hRes.gained > 0) {
              global.AppFeedback.showToast('❤️ 복습 성공으로 하트 1개를 되찾았어요!');
            }
          }
          app.refreshHeader();

          if (combo >= 3) {
            if (global.AppSound) global.AppSound.combo(combo);
            global.AppFeedback.showCombo(combo);
          } else {
            if (global.AppSound) global.AppSound.correct();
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
          global.AppStorage.loseHeart('g3');
          app.refreshHeader();

          const leftPair = pairs.find((p) => p.id === selectedLeft);
          if (leftPair && !retryMode) {
            missedPairs.push(leftPair);
          }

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
      const res = global.AppStorage.addXp('g3', bonusXp);
      if (res.goalJustReached) goalReachedFlag = true;
      const done = global.AppStorage.completeStage('g3', stage.id, accuracy);
      app.refreshHeader();

      global.AppFeedback.showStageCompleteModal({
        stageTitle: stage.title,
        xpEarned: sessionXp,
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

  /* 3. 짧은 생활 표현 퀴즈 (틀린 문제 끝에서 자동 다시 풀기 + 하트 회복) */
  function renderQuizStage(container, app, stage) {
    const esc = global.AppFeedback.escapeHtml;
    const queue = stage.questions.map((q) => ({ ...q, isRetry: false }));
    const initialCount = queue.length;
    let cursor = 0;
    let firstPassCorrect = 0;
    let combo = 0;
    let sessionXp = 0;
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
            <button type="button" class="tts-btn" id="btn-quiz-hint">🔊 힌트 소리 듣기</button>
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

      container.querySelector('#btn-quiz-hint').onclick = () => {
        global.AppSpeech.speak(q.speakText, { slow: true });
      };

      container.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === q.answerIndex;

          global.AppSpeech.speak(q.choices[q.answerIndex]);

          if (isCorrect) {
            btn.classList.add('correct');
            if (!q.isRetry) firstPassCorrect += 1;
            combo += 1;
            const gain = combo >= 3 ? 7 : 5;
            sessionXp += gain;
            const xpRes = global.AppStorage.addXp('g3', gain, { correctCount: 1, combo });
            if (xpRes.goalJustReached) goalReachedFlag = true;
            earnedBadges = earnedBadges.concat(xpRes.newBadges);

            let extraMsg = '';
            if (q.isRetry) {
              const hRes = global.AppStorage.recoverHeart('g3', 1);
              if (hRes.gained > 0) extraMsg = ' (복습 성공! 하트 +1 ❤️)';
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
              message: `${q.explanation}${extraMsg}`,
              xpText: `+${gain} XP`,
              buttonText: cursor + 1 < queue.length ? '다음 문제' : '완료하기',
              onContinue: advance
            });
          } else {
            btn.classList.add('wrong');
            const rightBtn = container.querySelector(`.choice-btn[data-idx="${q.answerIndex}"]`);
            if (rightBtn) rightBtn.classList.add('correct');

            combo = 0;
            if (global.AppSound) global.AppSound.wrong();
            global.AppStorage.loseHeart('g3');
            app.refreshHeader();

            // 끝부분에 자동 다시 풀기 추가
            queue.push({ ...q, isRetry: true });

            global.AppFeedback.showBanner({
              type: 'error',
              title: global.AppBadges.pickWrongCheer(),
              message: `정답: "${q.choices[q.answerIndex]}" · ${q.explanation}`,
              xpText: '끝에서 다시 풀기 🔁',
              buttonText: '알겠어요!',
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
        const res = global.AppStorage.addXp('g3', bonusXp);
        if (res.goalJustReached) goalReachedFlag = true;
        const done = global.AppStorage.completeStage('g3', stage.id, accuracy);
        app.refreshHeader();

        global.AppFeedback.showStageCompleteModal({
          stageTitle: stage.title,
          xpEarned: sessionXp,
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
