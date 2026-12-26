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
    if (stage.type === 'flashcards') {
      renderFlashcardsStage(container, app, stage, pid);
    } else if (stage.type === 'sentence') {
      renderSentenceStage(container, app, stage, pid);
    } else {
      renderReadingStage(container, app, stage, pid);
    }
  }

  /* 1. 교과 필수 영단어 플래시카드 (단어/예문 모두 천천히 듣기 지원) */
  function renderFlashcardsStage(container, app, stage, profileId) {
    const esc = global.AppFeedback.escapeHtml;
    const queue = stage.cards.map((c) => ({ ...c, isRetry: false }));
    const initialCount = queue.length;
    let cursor = 0;
    let firstKnown = 0;
    let sessionXp = 0;
    let sessionPoints = 0;
    let goalReachedFlag = false;
    let earnedBadges = [];

    function draw() {
      const card = queue[cursor];
      global.AppSpeech.prefetchWord(card.word);
      let flipped = false;
      const pct = Math.min(100, Math.round((cursor / queue.length) * 100));

      function renderCardBody() {
        const cardEl = container.querySelector('#flashcard-box');
        if (!cardEl) return;
        cardEl.className = `flashcard ${flipped ? 'flipped' : ''}`;
        if (!flipped) {
          cardEl.innerHTML = `
            <span class="phonics-pill">${esc(card.pos)}</span>
            <h2 class="word-big" style="margin-top:10px;">${esc(card.word)}</h2>
            <div class="tts-row" style="margin-top:16px;">
              <button type="button" class="tts-btn" id="fc-speak">🔊 단어 듣기</button>
              <button type="button" class="tts-btn" id="fc-speak-slow">🐢 천천히</button>
            </div>
            <div class="flashcard-hint">카드를 누르면 뜻과 예문이 나와요 👆</div>
          `;
        } else {
          cardEl.innerHTML = `
            <span class="phonics-pill">${esc(card.word)} (${esc(card.pos)})</span>
            <div class="meaning-big" style="font-size:24px; margin-top:10px;">${esc(card.meaning)}</div>
            <div class="example-box" style="width:100%;">
              <div style="font-weight:800;">${esc(card.example)}</div>
              <div style="font-size:12.5px; color:var(--text-sub); margin-top:3px;">${esc(card.exampleKo)}</div>
              <div class="tts-row" style="margin-top:8px;">
                <button type="button" class="tts-btn" id="fc-speak-ex" style="padding:6px 12px; font-size:12px;">💬 문장 듣기</button>
                <button type="button" class="tts-btn" id="fc-speak-ex-slow" style="padding:6px 12px; font-size:12px;">🐢 문장 천천히</button>
              </div>
            </div>
            <div class="flashcard-hint">다시 누르면 앞면으로 돌아가요</div>
          `;
        }

        const sp = cardEl.querySelector('#fc-speak');
        if (sp) sp.onclick = (e) => { e.stopPropagation(); global.AppSpeech.speak(card.word, { slow: false }); };
        const sps = cardEl.querySelector('#fc-speak-slow');
        if (sps) sps.onclick = (e) => { e.stopPropagation(); global.AppSpeech.speak(card.word, { slow: true }); };
        const spx = cardEl.querySelector('#fc-speak-ex');
        if (spx) spx.onclick = (e) => { e.stopPropagation(); global.AppSpeech.speak(card.example, { slow: false }); };
        const spxs = cardEl.querySelector('#fc-speak-ex-slow');
        if (spxs) spxs.onclick = (e) => { e.stopPropagation(); global.AppSpeech.speak(card.example, { slow: true }); };
      }

      container.innerHTML = `
        <div class="session-top">
          <button type="button" class="icon-btn" id="exit-stage" aria-label="나가기">✕</button>
          <div class="session-progress-bar">
            <div class="session-progress-fill" style="width:${pct}%"></div>
          </div>
          <span class="session-counter">${cursor + 1} / ${queue.length}</span>
        </div>

        ${card.isRetry ? `<div class="retry-banner">🔁 "다시 볼래요"로 체크한 단어 복습 중이에요!</div>` : ''}

        <div class="flashcard-wrap">
          <div id="flashcard-box" class="flashcard" role="button" tabindex="0"></div>
        </div>

        <div class="flashcard-actions">
          <button type="button" class="btn btn-outline" id="btn-again">🔁 다시 볼래요</button>
          <button type="button" class="btn btn-primary" id="btn-know">✅ 알아요 (+5 XP)</button>
        </div>
      `;

      renderCardBody();

      container.querySelector('#exit-stage').onclick = () => app.exitStage();
      container.querySelector('#flashcard-box').onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        flipped = !flipped;
        renderCardBody();
      };

      container.querySelector('#btn-again').onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        queue.push({ ...card, isRetry: true });
        global.AppFeedback.showToast('좋아요! 끝부분에서 한 번 더 복습해요 🌿', 1600);
        advance();
      };

      container.querySelector('#btn-know').onclick = () => {
        if (!card.isRetry) firstKnown += 1;
        sessionXp += 5;
        global.AppStorage.markMasteredWord(profileId, card.word);
        const res = global.AppStorage.addXp(profileId, 5, { correctCount: 1 });
        sessionPoints += res.pointsGained;
        if (res.goalJustReached) goalReachedFlag = true;
        earnedBadges = earnedBadges.concat(res.newBadges);

        if (card.isRetry) {
          const hRes = global.AppStorage.recoverHeart(profileId, 1);
          if (hRes.gained > 0) global.AppFeedback.showToast('❤️ 복습 완료! 하트 +1 회복!');
        }
        app.refreshHeader();
        if (global.AppSound) global.AppSound.correct();
        advance();
      };
    }

    function advance() {
      cursor += 1;
      if (cursor < queue.length) {
        draw();
      } else {
        const accuracy = Math.round((firstKnown / initialCount) * 100);
        sessionXp += 10;
        const res = global.AppStorage.addXp(profileId, 10);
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
          newBadges: [...earnedBadges, ...res.newBadges, ...done.newBadges],
          goalJustReached: goalReachedFlag,
          onClose: () => app.exitStage()
        });
      }
    }

    draw();
  }

  /* 2. 단어 카드 눌러 문장 배열하기 (문장 보통/천천히 듣기 지원) */
  function renderSentenceStage(container, app, stage, profileId) {
    const esc = global.AppFeedback.escapeHtml;
    const queue = stage.items.map((it) => ({ ...it, isRetry: false }));
    const initialCount = queue.length;
    let cursor = 0;
    let firstPassCorrect = 0;
    let combo = 0;
    let sessionXp = 0;
    let sessionPoints = 0;
    let goalReachedFlag = false;
    let earnedBadges = [];

    function draw() {
      const item = queue[cursor];
      const pct = Math.min(100, Math.round((cursor / queue.length) * 100));
      const tokens = shuffle(item.answer.map((word, idx) => ({ key: `${idx}_${word}`, word })));
      let picked = [];
      let checked = false;
      let showHint = false;

      function renderBuilder() {
        container.innerHTML = `
          <div class="session-top">
            <button type="button" class="icon-btn" id="exit-stage" aria-label="나가기">✕</button>
            <div class="session-progress-bar">
              <div class="session-progress-fill" style="width:${pct}%"></div>
            </div>
            <span class="session-counter">${cursor + 1} / ${queue.length}</span>
          </div>

          ${item.isRetry ? `<div class="retry-banner">🔁 아까 틀렸던 문장 다시 만들기! 맞히면 하트 +1 ❤️</div>` : ''}

          <div class="card">
            <div style="font-size:12px; font-weight:800; color:var(--accent-dark); margin-bottom:4px;">단어 카드를 순서대로 눌러 문장을 완성하세요</div>
            <h2 class="section-title" style="font-size:18px;">"${esc(item.korean)}"</h2>

            <div class="helper-toggle-row">
              <button type="button" class="tts-btn" id="btn-listen-sen" style="padding:6px 11px; font-size:12px;">🔊 문장 듣기</button>
              <button type="button" class="tts-btn" id="btn-listen-sen-slow" style="padding:6px 11px; font-size:12px;">🐢 문장 천천히</button>
              <button type="button" class="tts-btn" id="btn-hint-sen" style="padding:6px 11px; font-size:12px;">💡 어순 힌트</button>
            </div>
            ${showHint ? `<div class="helper-panel">💡 ${esc(item.hint)}</div>` : ''}

            <div class="answer-tray" id="answer-tray">
              ${picked.length === 0
                ? `<span class="answer-tray-placeholder">아래 단어 카드를 눌러 여기에 문장을 채워 보세요</span>`
                : picked.map((tok, idx) => `<button type="button" class="word-chip in-tray" data-pick-idx="${idx}">${esc(tok.word)}</button>`).join('')}
            </div>

            <div class="word-bank">
              ${tokens.map((tok) => {
                const isUsed = picked.some((p) => p.key === tok.key);
                return `<button type="button" class="word-chip bank-chip ${isUsed ? 'used' : ''}" data-key="${esc(tok.key)}">${esc(tok.word)}</button>`;
              }).join('')}
            </div>

            <div style="display:flex; gap:8px; margin-top:12px;">
              <button type="button" class="btn btn-outline" id="btn-reset-sen" style="width:92px;">지우기</button>
              <button type="button" class="btn btn-primary" id="btn-check-sen" style="flex:1;" ${picked.length !== item.answer.length || checked ? 'disabled' : ''}>
                정답 확인
              </button>
            </div>
          </div>
        `;

        container.querySelector('#exit-stage').onclick = () => {
          global.AppFeedback.hideBanner();
          app.exitStage();
        };
        container.querySelector('#btn-listen-sen').onclick = () => global.AppSpeech.speak(item.answer.join(' '), { slow: false });
        container.querySelector('#btn-listen-sen-slow').onclick = () => global.AppSpeech.speak(item.answer.join(' '), { slow: true });
        container.querySelector('#btn-hint-sen').onclick = () => { showHint = !showHint; renderBuilder(); };

        container.querySelectorAll('.bank-chip').forEach((btn) => {
          btn.onclick = () => {
            if (checked) return;
            const tok = tokens.find((t) => t.key === btn.dataset.key);
            if (!tok || picked.some((p) => p.key === tok.key)) return;
            if (global.AppSound) global.AppSound.tap();
            picked.push(tok);
            renderBuilder();
          };
        });

        container.querySelectorAll('.in-tray').forEach((btn) => {
          btn.onclick = () => {
            if (checked) return;
            const idx = Number(btn.dataset.pickIdx);
            if (global.AppSound) global.AppSound.tap();
            picked.splice(idx, 1);
            renderBuilder();
          };
        });

        container.querySelector('#btn-reset-sen').onclick = () => {
          if (checked) return;
          picked = [];
          renderBuilder();
        };

        container.querySelector('#btn-check-sen').onclick = () => {
          if (checked) return;
          checked = true;
          const userSen = picked.map((p) => p.word).join(' ');
          const answerSen = item.answer.join(' ');
          const isCorrect = userSen === answerSen;
          global.AppSpeech.speak(answerSen);

          const expObj = {
            translation: item.korean,
            explanation: item.explanation || item.hint,
            tip: item.tip || '영어는 [누가 + 무엇을 한다 + 나머지] 순서로 말해요!'
          };

          if (isCorrect) {
            if (!item.isRetry) firstPassCorrect += 1;
            combo += 1;
            const gain = combo >= 3 ? 8 : 6;
            sessionXp += gain;
            const xpRes = global.AppStorage.addXp(profileId, gain, { correctCount: 1, combo });
            sessionPoints += xpRes.pointsGained;
            if (xpRes.goalJustReached) goalReachedFlag = true;
            earnedBadges = earnedBadges.concat(xpRes.newBadges);

            let extra = '';
            if (item.isRetry) {
              const hRes = global.AppStorage.recoverHeart(profileId, 1);
              if (hRes.gained > 0) extra = ' (복습 성공! 하트 +1 ❤️)';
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
              htmlMessage: global.AppCurriculum.buildBeginnerExplanationHtml(expObj, answerSen + extra),
              xpText: `+${gain} XP · 🪙 +${xpRes.pointsGained} P`,
              buttonText: cursor + 1 < queue.length ? '다음 문장' : '완료하기',
              onContinue: advance
            });
          } else {
            combo = 0;
            if (global.AppSound) global.AppSound.wrong();
            global.AppStorage.loseHeart(profileId);
            app.refreshHeader();
            queue.push({ ...item, isRetry: true });

            global.AppFeedback.showBanner({
              type: 'error',
              title: global.AppBadges.pickWrongCheer(),
              htmlMessage: global.AppCurriculum.buildBeginnerExplanationHtml(expObj, answerSen),
              xpText: '끝에서 다시 풀기 🔁',
              buttonText: '이해했어요!',
              onContinue: advance
            });
          }
        };
      }

      renderBuilder();
    }

    function advance() {
      cursor += 1;
      if (cursor < queue.length) {
        draw();
      } else {
        const accuracy = Math.round((firstPassCorrect / initialCount) * 100);
        sessionXp += 10;
        const res = global.AppStorage.addXp(profileId, 10);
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
          newBadges: [...earnedBadges, ...res.newBadges, ...done.newBadges],
          goalJustReached: goalReachedFlag,
          onClose: () => app.exitStage()
        });
      }
    }

    draw();
  }

  /* 3. 짧은 리딩 + 빈칸 채우기 (지문 듣기 / 천천히 듣기 / 멈추기 완벽 지원) */
  function renderReadingStage(container, app, stage, profileId) {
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
    let showTranslation = false;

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

        ${q.isRetry ? `<div class="retry-banner">🔁 아까 틀렸던 빈칸 다시 채우기! 맞히면 하트 +1 ❤️</div>` : ''}

        <div class="card" style="margin-bottom:12px;">
          <div style="font-size:12px; font-weight:800; color:var(--accent-dark);">📖 짧은 리딩 · ${esc(stage.titleEn)}</div>
          <div class="passage-box" style="margin-top:10px; margin-bottom:10px;">
            ${esc(stage.fullText)}
          </div>
          <div class="helper-toggle-row">
            <button type="button" class="tts-btn" id="btn-read-all" style="padding:6px 11px; font-size:12px;">🔊 지문 듣기</button>
            <button type="button" class="tts-btn" id="btn-read-slow" style="padding:6px 11px; font-size:12px;">🐢 지문 천천히</button>
            <button type="button" class="tts-btn" id="btn-read-stop" style="padding:6px 11px; font-size:12px;">⏹ 멈추기</button>
            <button type="button" class="tts-btn" id="btn-toggle-tr" style="padding:6px 11px; font-size:12px;">🇰🇷 해석 ${showTranslation ? '숨기기' : '보기'}</button>
          </div>
          ${showTranslation ? `<div class="helper-panel">${esc(stage.translation)}</div>` : ''}
        </div>

        <div class="card">
          <div style="font-size:13px; font-weight:800; color:var(--text-sub); margin-bottom:8px;">${esc(q.prompt)}</div>
          <div style="font-size:16px; font-weight:800; line-height:1.7; background:var(--bg-soft); padding:12px 14px; border-radius:14px;">
            ${esc(q.sentenceBefore)} <span class="passage-blank" id="blank-slot">_____</span> ${esc(q.sentenceAfter)}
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
        global.AppSpeech.stop();
        global.AppFeedback.hideBanner();
        app.exitStage();
      };
      container.querySelector('#btn-read-all').onclick = () => global.AppSpeech.speak(stage.fullText, { slow: false });
      container.querySelector('#btn-read-slow').onclick = () => global.AppSpeech.speak(stage.fullText, { slow: true });
      container.querySelector('#btn-read-stop').onclick = () => global.AppSpeech.stop();
      container.querySelector('#btn-toggle-tr').onclick = () => { showTranslation = !showTranslation; draw(); };

      container.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === q.answerIndex;
          const correctText = q.choices[q.answerIndex];
          const slot = container.querySelector('#blank-slot');
          if (slot) slot.textContent = correctText;

          if (isCorrect) {
            btn.classList.add('correct');
            if (!q.isRetry) firstPassCorrect += 1;
            combo += 1;
            const gain = combo >= 3 ? 8 : 6;
            sessionXp += gain;
            const xpRes = global.AppStorage.addXp(profileId, gain, { correctCount: 1, combo });
            sessionPoints += xpRes.pointsGained;
            if (xpRes.goalJustReached) goalReachedFlag = true;
            earnedBadges = earnedBadges.concat(xpRes.newBadges);

            let extra = '';
            if (q.isRetry) {
              const hRes = global.AppStorage.recoverHeart(profileId, 1);
              if (hRes.gained > 0) extra = ' (복습 성공! 하트 +1 ❤️)';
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
              htmlMessage: global.AppCurriculum.buildBeginnerExplanationHtml(q, correctText + extra),
              xpText: `+${gain} XP · 🪙 +${xpRes.pointsGained} P`,
              buttonText: cursor + 1 < queue.length ? '다음 빈칸' : '완료하기',
              onContinue: advance
            });
          } else {
            btn.classList.add('wrong');
            const rightBtn = container.querySelector(`.choice-btn[data-idx="${q.answerIndex}"]`);
            if (rightBtn) rightBtn.classList.add('correct');

            combo = 0;
            if (global.AppSound) global.AppSound.wrong();
            global.AppStorage.loseHeart(profileId);
            global.AppStorage.recordWrongNote(profileId, {
              ...q,
              category: '리딩 빈칸',
              question: `${q.prompt} — ${q.sentenceBefore} ( ___ ) ${q.sentenceAfter}`
            });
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
        sessionXp += 10;
        const res = global.AppStorage.addXp(profileId, 10);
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
          newBadges: [...earnedBadges, ...res.newBadges, ...done.newBadges],
          goalJustReached: goalReachedFlag,
          onClose: () => app.exitStage()
        });
      }
    }

    draw();
  }

  global.Grade5View = { renderStage };
})(window);
