(function (global) {
  function shuffle(arr) {
    return arr.slice().sort(() => Math.random() - 0.5);
  }

  /* 학년·교과서 기반 영역별 트레이닝 문제 은행 생성 */
  function buildVocabItems(course) {
    const raw = [];
    course.stages.forEach((st) => {
      if (st.type === 'cards' && st.items) {
        st.items.forEach((it) => {
          raw.push({ word: it.word, meaning: it.meaning, example: it.example, exampleKo: it.exampleKo, hint: it.phonics || it.word });
        });
      } else if (st.type === 'flashcards' && st.cards) {
        st.cards.forEach((c) => {
          raw.push({ word: c.word, meaning: c.meaning, example: c.example, exampleKo: c.exampleKo, hint: c.pos });
        });
      } else if (st.type === 'reading' && st.vocab) {
        st.vocab.split('·').forEach((pair) => {
          const idx = pair.indexOf(':');
          if (idx > 0) {
            const w = pair.slice(0, idx).trim();
            const m = pair.slice(idx + 1).trim();
            if (w && m) raw.push({ word: w, meaning: m, example: st.titleEn || w, exampleKo: m, hint: '독해 핵심 어휘' });
          }
        });
      }
    });

    // 중등 기본 필수 어휘 보충 (항상 6문제 이상 풍성하게)
    if (raw.length < 6) {
      const extras = [
        { word: 'improve', meaning: '향상시키다', example: 'Reading helps improve memory.', exampleKo: '독서는 기억력을 향상시키는 데 도움이 돼요.', hint: '동사' },
        { word: 'precious', meaning: '소중한, 귀중한', example: 'Water is a precious resource.', exampleKo: '물은 소중한 자원이에요.', hint: '형용사' },
        { word: 'organize', meaning: '정리하다, 조직하다', example: 'Our brain organizes new memories.', exampleKo: '우리 뇌는 새 기억을 정리해요.', hint: '동사' },
        { word: 'empathy', meaning: '공감 능력', example: 'Empathy helps us understand friends.', exampleKo: '공감은 친구를 이해하도록 도와요.', hint: '명사' },
        { word: 'reduce', meaning: '줄이다', example: 'We should reduce plastic waste.', exampleKo: '플라스틱 쓰레기를 줄여야 해요.', hint: '동사' },
        { word: 'patience', meaning: '인내심', example: 'Growing plants teaches patience.', exampleKo: '식물을 키우면 인내심을 배워요.', hint: '명사' },
        { word: 'experience', meaning: '경험, 체험하다', example: 'It was a valuable experience.', exampleKo: '값진 경험이었어요.', hint: '명사/동사' }
      ];
      extras.forEach((e) => {
        if (!raw.some((r) => r.word === e.word)) raw.push(e);
      });
    }

    const picked = shuffle(raw).slice(0, 6);
    return picked.map((item, idx) => {
      const distractors = shuffle(raw.filter((x) => x.word !== item.word)).slice(0, 2).map((x) => x.meaning);
      const choices = shuffle([item.meaning, ...distractors]);
      return {
        id: `tr_v_${idx}_${item.word}`,
        category: '📚 단어 집중훈련',
        question: `영어 단어 "${item.word}" (${item.hint})의 뜻은?`,
        speakText: item.word,
        exampleText: item.example,
        choices,
        answerIndex: choices.indexOf(item.meaning),
        translation: `${item.word} = ${item.meaning} / 예문: ${item.example} (${item.exampleKo})`,
        explanation: `"${item.word}"는 "${item.meaning}"이라는 뜻이에요. 소리 내어 2번 따라 읽어 보세요!`,
        tip: `단어를 들으며 예문(${item.example})까지 함께 외우면 기억이 2배 오래 남아요!`
      };
    });
  }

  function buildListeningItems(course) {
    const raw = [];
    course.stages.forEach((st) => {
      if (st.type === 'cards' && st.items) {
        st.items.forEach((it) => raw.push({ en: it.example, ko: it.exampleKo }));
      } else if (st.type === 'quiz' && st.questions) {
        st.questions.forEach((q) => raw.push({ en: q.speakText || q.choices[q.answerIndex], ko: q.translation || q.situation }));
      } else if (st.type === 'flashcards' && st.cards) {
        st.cards.forEach((c) => raw.push({ en: c.example, ko: c.exampleKo }));
      } else if (st.type === 'sentence' && st.items) {
        st.items.forEach((it) => raw.push({ en: it.answer.join(' '), ko: it.korean }));
      } else if (st.type === 'timed_quiz' && st.questions) {
        st.questions.forEach((q) => {
          const fullEn = q.question.replace(/\(\s*_+\s*\)/g, q.choices[q.answerIndex]);
          if (q.translation && /[a-zA-Z]{4,}/.test(fullEn)) {
            raw.push({ en: fullEn, ko: q.translation });
          }
        });
      }
    });

    if (raw.length < 5) {
      raw.push(
        { en: 'Turning off screens before bed helps you sleep faster.', ko: '잠들기 전에 화면을 끄면 더 빨리 잠드는 데 도움이 돼요.' },
        { en: 'Taking a shorter shower saves a lot of water.', ko: '샤워 시간을 줄이면 많은 물을 아낄 수 있어요.' },
        { en: 'Practice makes your English stronger every day.', ko: '연습은 매일 여러분의 영어를 더 탄탄하게 만들어요.' },
        { en: 'I am looking forward to seeing you this weekend.', ko: '이번 주말에 너를 만나기를 정말 기대하고 있어.' },
        { en: 'Let us protect our planet with small daily habits.', ko: '매일의 작은 습관으로 우리 지구를 지켜요.' }
      );
    }

    const picked = shuffle(raw).slice(0, 5);
    return picked.map((item, idx) => {
      const others = shuffle(raw.filter((x) => x.en !== item.en)).slice(0, 2).map((x) => x.ko);
      const choices = shuffle([item.ko, ...others]);
      return {
        id: `tr_l_${idx}`,
        category: '🎧 리스닝 집중훈련',
        listenMode: true,
        script: item.en,
        speakText: item.en,
        question: '영어 문장을 잘 듣고, 들린 내용과 일치하는 우리말 뜻을 골라 보세요!',
        choices,
        answerIndex: choices.indexOf(item.ko),
        translation: `${item.en} = ${item.ko}`,
        explanation: `방금 들은 문장은 "${item.en}"이에요! 천천히 다시 들으며 귀로 익혀 보세요.`,
        tip: '처음엔 안 들려도 🐢 천천히 듣기를 2번 들으면 핵심 단어가 귀에 쏙 들어와요!'
      };
    });
  }

  function buildGrammarItems(course) {
    const pool = [];
    course.stages.forEach((st) => {
      if (st.type === 'timed_quiz' && st.questions) {
        st.questions.forEach((q) => pool.push({ ...q }));
      } else if (st.type === 'quiz' && st.questions) {
        st.questions.forEach((q) => {
          pool.push({
            id: q.id,
            category: '📐 핵심 표현·패턴',
            question: q.situation,
            speakText: q.speakText || q.choices[q.answerIndex],
            choices: q.choices,
            answerIndex: q.answerIndex,
            translation: q.translation || '',
            explanation: q.explanation || '',
            tip: q.tip || ''
          });
        });
      } else if (st.type === 'reading' && st.questions && st.questions[0] && st.questions[0].sentenceBefore) {
        st.questions.forEach((q) => {
          pool.push({
            id: q.id,
            category: '📐 문장 빈칸 문법',
            question: `${q.prompt}\n"${q.sentenceBefore} ( _____ ) ${q.sentenceAfter}"`,
            speakText: `${q.sentenceBefore} ${q.choices[q.answerIndex]} ${q.sentenceAfter}`,
            choices: q.choices,
            answerIndex: q.answerIndex,
            translation: q.translation || '',
            explanation: q.explanation || '',
            tip: q.tip || ''
          });
        });
      }
    });
    return shuffle(pool).slice(0, 6);
  }

  function render(container, app, profileId) {
    const p = global.AppStorage.getProfile(profileId);
    const course = global.AppCurriculum.getCourseForProfile(p);
    const esc = global.AppFeedback.escapeHtml;
    const readingStages = course.stages.filter((s) => s.type === 'reading');

    container.innerHTML = `
      <div class="card" style="margin-bottom:14px; background:linear-gradient(135deg, #FFFFFF 55%, var(--accent-soft) 100%);">
        <div style="font-size:12px; font-weight:800; color:var(--accent-dark); margin-bottom:4px;">
          📚 ${esc(course.gradeMeta.label)} · ${esc(course.textbookMeta.name)} 맞춤
        </div>
        <h2 class="section-title" style="font-size:19px;">🎯 영역별 집중 트레이닝</h2>
        <p class="section-sub">약한 영역이나 더 연습하고 싶은 분야를 골라 집중 훈련하고 🪙 포인트를 모아요!</p>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:14px;">
        <button type="button" class="card training-tile" id="tr-btn-vocab" style="text-align:left; padding:16px;">
          <div style="font-size:32px; margin-bottom:6px;">📚</div>
          <div style="font-size:15px; font-weight:900;">단어 집중</div>
          <div style="font-size:12px; color:var(--text-sub); margin-top:3px;">교과 핵심 단어 뜻·발음 스피드 퀴즈</div>
          <span class="metric-chip" style="display:inline-block; margin-top:10px; font-size:11px;">🪙 완료 +25 P</span>
        </button>

        <button type="button" class="card training-tile" id="tr-btn-listen" style="text-align:left; padding:16px;">
          <div style="font-size:32px; margin-bottom:6px;">🎧</div>
          <div style="font-size:15px; font-weight:900;">리스닝 집중</div>
          <div style="font-size:12px; color:var(--text-sub); margin-top:3px;">자막 없이 귀로 듣고 맞히는 듣기 훈련</div>
          <span class="metric-chip" style="display:inline-block; margin-top:10px; font-size:11px;">🐢 천천히 지원</span>
        </button>

        <button type="button" class="card training-tile" id="tr-btn-grammar" style="text-align:left; padding:16px;">
          <div style="font-size:32px; margin-bottom:6px;">📐</div>
          <div style="font-size:15px; font-weight:900;">문법 · 표현</div>
          <div style="font-size:12px; color:var(--text-sub); margin-top:3px;">초보자 쉬운 해설로 핵심 문법 마스터</div>
          <span class="metric-chip" style="display:inline-block; margin-top:10px; font-size:11px;">📝 자동 오답노트</span>
        </button>

        <button type="button" class="card training-tile" id="tr-btn-reading" style="text-align:left; padding:16px;">
          <div style="font-size:32px; margin-bottom:6px;">📖</div>
          <div style="font-size:15px; font-weight:900;">지문 독해 · 듣기</div>
          <div style="font-size:12px; color:var(--text-sub); margin-top:3px;">원어민 지문 듣기 + 독해 실전 훈련</div>
          <span class="metric-chip" style="display:inline-block; margin-top:10px; font-size:11px;">🔊 전체 지문 재생</span>
        </button>
      </div>

      ${readingStages.length > 0 ? `
        <div class="card">
          <h3 class="section-title" style="font-size:15px;">📖 바로 듣는 지문 독해 목록</h3>
          <p class="section-sub" style="margin-bottom:10px;">원하는 지문을 누르면 지문 듣기와 문제를 바로 연습할 수 있어요.</p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${readingStages.map((rs) => `
              <button type="button" class="family-cheer-row tr-read-pick" data-stage="${rs.id}" style="width:100%; text-align:left;">
                <div style="display:flex; align-items:center; gap:10px;">
                  <span style="font-size:24px;">${rs.icon}</span>
                  <div>
                    <div style="font-size:14px; font-weight:800;">${esc(rs.title)}</div>
                    <div style="font-size:12px; color:var(--text-sub);">${esc(rs.titleEn || rs.typeLabel)}</div>
                  </div>
                </div>
                <span class="btn btn-soft btn-sm">연습 →</span>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;

    container.querySelector('#tr-btn-vocab').onclick = () => {
      if (global.AppSound) global.AppSound.tap();
      runDrill(container, app, profileId, '단어 집중 트레이닝', buildVocabItems(course));
    };

    container.querySelector('#tr-btn-listen').onclick = () => {
      if (global.AppSound) global.AppSound.tap();
      runDrill(container, app, profileId, '리스닝 집중 트레이닝', buildListeningItems(course));
    };

    container.querySelector('#tr-btn-grammar').onclick = () => {
      if (global.AppSound) global.AppSound.tap();
      runDrill(container, app, profileId, '문법·표현 집중 트레이닝', buildGrammarItems(course));
    };

    container.querySelector('#tr-btn-reading').onclick = () => {
      if (global.AppSound) global.AppSound.tap();
      if (readingStages.length > 0) {
        app.startStage(readingStages[0].id);
      } else {
        // 초3/초4는 리스닝·생활표현 집중 훈련으로 연결
        runDrill(container, app, profileId, '지문·생활표현 듣기 트레이닝', buildListeningItems(course));
      }
    };

    container.querySelectorAll('.tr-read-pick').forEach((btn) => {
      btn.onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        app.startStage(btn.dataset.stage);
      };
    });
  }

  function runDrill(container, app, profileId, drillTitle, rawQuestions) {
    const esc = global.AppFeedback.escapeHtml;
    const queue = rawQuestions.map((q) => ({ ...q, isRetry: false }));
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
      const pct = Math.min(100, Math.round((cursor / Math.max(1, queue.length)) * 100));
      let answered = false;
      let showScript = false;
      const speakTarget = q.speakText || (q.question && /[a-zA-Z]{3,}/.test(q.question)
        ? q.question.replace(/\(\s*_+\s*\)/g, q.choices[q.answerIndex])
        : q.choices[q.answerIndex]);

      function paint() {
        container.innerHTML = `
          <div class="session-top">
            <button type="button" class="icon-btn" id="exit-drill" aria-label="나가기">✕</button>
            <div class="session-progress-bar">
              <div class="session-progress-fill" style="width:${pct}%"></div>
            </div>
            <span class="session-counter">${cursor + 1} / ${queue.length}</span>
          </div>

          ${q.isRetry ? `<div class="retry-banner">🔁 아까 틀렸던 문제 다시 풀기!</div>` : ''}

          <div class="card">
            <span class="phonics-pill" style="margin:0 0 8px; background:var(--accent-soft); color:var(--accent-dark);">${esc(q.category || drillTitle)}</span>
            <h2 class="section-title" style="font-size:17px; line-height:1.55; white-space:pre-line;">${esc(q.question)}</h2>

            ${q.listenMode ? `
              <div style="background:var(--bg-soft); border-radius:16px; padding:16px; margin:12px 0; text-align:center;">
                <div style="font-size:38px; margin-bottom:8px;">🎧</div>
                <div class="tts-row">
                  <button type="button" class="btn btn-primary btn-sm" id="dr-speak">🔊 문장 듣기</button>
                  <button type="button" class="btn btn-soft btn-sm" id="dr-speak-slow">🐢 천천히 듣기</button>
                </div>
                <button type="button" id="dr-toggle-script" style="margin-top:10px; font-size:12px; font-weight:800; color:var(--text-sub); text-decoration:underline;">
                  ${showScript ? '자막 숨기기' : '👀 영어 자막 힌트 보기'}
                </button>
                ${showScript ? `<div style="margin-top:8px; font-size:15px; font-weight:900; color:var(--accent-dark);">"${esc(q.script)}"</div>` : ''}
              </div>
            ` : `
              <div class="helper-toggle-row" style="margin-top:8px;">
                <button type="button" class="tts-btn" id="dr-speak" style="padding:6px 11px; font-size:12px;">🔊 듣기</button>
                <button type="button" class="tts-btn" id="dr-speak-slow" style="padding:6px 11px; font-size:12px;">🐢 천천히</button>
              </div>
            `}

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

        container.querySelector('#exit-drill').onclick = () => {
          global.AppSpeech.stop();
          global.AppFeedback.hideBanner();
          app.setTab('training');
        };
        const sp = container.querySelector('#dr-speak');
        if (sp) sp.onclick = () => global.AppSpeech.speak(speakTarget, { slow: false });
        const sps = container.querySelector('#dr-speak-slow');
        if (sps) sps.onclick = () => global.AppSpeech.speak(speakTarget, { slow: true });
        const tog = container.querySelector('#dr-toggle-script');
        if (tog) tog.onclick = () => { showScript = !showScript; paint(); };

        container.querySelectorAll('.choice-btn').forEach((btn) => {
          btn.onclick = () => {
            if (answered) return;
            answered = true;
            const chosen = Number(btn.dataset.idx);
            const isCorrect = chosen === q.answerIndex;
            const correctText = q.choices[q.answerIndex];

            if (isCorrect) {
              btn.classList.add('correct');
              if (!q.isRetry) firstPassCorrect += 1;
              combo += 1;
              const gain = 6;
              sessionXp += gain;
              const xpRes = global.AppStorage.addXp(profileId, gain, { correctCount: 1, combo });
              sessionPoints += xpRes.pointsGained;
              if (xpRes.goalJustReached) goalReachedFlag = true;
              earnedBadges = earnedBadges.concat(xpRes.newBadges);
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
                htmlMessage: global.AppCurriculum.buildBeginnerExplanationHtml(q, correctText),
                xpText: `+${gain} XP · 🪙 +${xpRes.pointsGained} P`,
                buttonText: cursor + 1 < queue.length ? '다음 문제' : '트레이닝 완료',
                onContinue: advance
              });
            } else {
              btn.classList.add('wrong');
              const rightBtn = container.querySelector(`.choice-btn[data-idx="${q.answerIndex}"]`);
              if (rightBtn) rightBtn.classList.add('correct');

              combo = 0;
              if (global.AppSound) global.AppSound.wrong();
              global.AppStorage.recordWrongNote(profileId, q);
              queue.push({ ...q, isRetry: true });
              app.refreshHeader();

              global.AppFeedback.showBanner({
                type: 'error',
                title: global.AppBadges.pickWrongCheer(),
                htmlMessage: global.AppCurriculum.buildBeginnerExplanationHtml(q, correctText),
                xpText: '오답노트 저장 + 다시 풀기 🔁',
                buttonText: '해설 이해했어요',
                onContinue: advance
              });
            }
          };
        });
      }

      paint();
    }

    function advance() {
      cursor += 1;
      if (cursor < queue.length) {
        draw();
      } else {
        const accuracy = Math.round((firstPassCorrect / Math.max(1, initialCount)) * 100);
        const bonusP = global.AppStorage.recordExtraSession(profileId) || 25;
        sessionPoints += bonusP;
        app.refreshHeader();
        global.AppFeedback.showStageCompleteModal({
          stageTitle: drillTitle,
          xpEarned: sessionXp,
          pointsEarned: sessionPoints,
          accuracy,
          newBadges: earnedBadges,
          goalJustReached: goalReachedFlag,
          isExtra: true,
          onClose: () => app.setTab('training')
        });
      }
    }

    draw();
  }

  global.TrainingView = { render };
})(window);
