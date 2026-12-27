(function (global) {
  const THEME_COLORS = {
    home: '#FAF8F5',
    g3: '#FFF9F5',
    g4: '#FFFBF3',
    g5: '#F4F9F7',
    g6: '#F2F9FA',
    m1: '#F4F8FC',
    m2: '#F3F6FA',
    g8: '#F3F6FA',
    m3: '#F5F5FA'
  };

  const app = {
    activeProfileId: null,
    activeTab: 'map',     // 'map' | 'wrongnotes' | 'customize' | 'board'
    activeStageId: null,  // stageId | '__extra__' | '__daily_master__' | null
    lastKstDate: null,
    midnightTimer: null,
    pendingMidnightToast: false,

    init() {
      this.lastKstDate = global.AppStorage.getTodayStr();
      this.registerServiceWorker();
      this.startKstMidnightWatcher();
      this.checkIncomingPeerShare();
      if (global.AppCloudSync) {
        global.AppCloudSync.onUpdate(() => {
          // 퀴즈/학습 진행 중에는 방해하지 않고, 학습 길이나 응원 보드를 보고 있을 때만 즉시 실시간 갱신!
          if (this.activeProfileId && !this.activeStageId && (this.activeTab === 'map' || this.activeTab === 'board')) {
            this.render(true);
          }
        });
        global.AppCloudSync.init();
      }
      const savedProfileId = global.AppStorage.getAutoLoginProfileId();
      const autoMerged = global.AppStorage.consumeAutoMergeNotice ? global.AppStorage.consumeAutoMergeNotice() : 0;
      if (savedProfileId) {
        this.selectProfile(savedProfileId, { isAuto: true });
      } else {
        this.render();
      }
      if (autoMerged > 0) {
        setTimeout(() => {
          global.AppFeedback.showToast('✨ 같은 이름의 중복 계정을 하나로 합쳤어요! 모든 학년 기록과 포인트가 유지돼요.', 3600);
        }, 450);
      }
    },

    startKstMidnightWatcher() {
      const scheduleNext = () => {
        clearTimeout(this.midnightTimer);
        const waitMs = Math.max(1000, global.AppStorage.getMsUntilKstMidnight() + 1200);
        this.midnightTimer = setTimeout(() => {
          this.checkKstDateRollover(true);
          scheduleNext();
        }, Math.min(waitMs, 2147483000));
      };
      scheduleNext();

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          this.checkKstDateRollover(true);
        }
      });
      window.addEventListener('focus', () => {
        this.checkKstDateRollover(true);
      });
      setInterval(() => {
        if (document.visibilityState === 'visible') {
          this.checkKstDateRollover(true);
        }
      }, 30000);
    },

    checkKstDateRollover(notifyUser = false) {
      const nowKst = global.AppStorage.getTodayStr();
      if (!this.lastKstDate) {
        this.lastKstDate = nowKst;
        return false;
      }
      if (nowKst === this.lastKstDate) return false;

      this.lastKstDate = nowKst;
      if (this.activeProfileId) {
        const p = global.AppStorage.getProfile(this.activeProfileId);
        if (p) {
          global.AppStorage.checkStreakOnVisit(this.activeProfileId);
          const course = global.AppCurriculum.getCourseForProfile(p);
          global.AppStorage.syncDailyProgress(this.activeProfileId, course);
          if (global.AppCloudSync) {
            global.AppCloudSync.upsertProfileNow(p);
            global.AppCloudSync.fetchAllLearners();
          }
        }
      }

      if (this.activeStageId) {
        if (notifyUser) this.pendingMidnightToast = true;
      } else {
        this.render();
        if (notifyUser && global.AppFeedback) {
          global.AppFeedback.showToast('🌅 한국시간 자정이 지나 새로운 날의 다음 진도가 열렸어요!', 3400);
        }
      }
      return true;
    },

    checkIncomingPeerShare() {
      try {
        const params = new URLSearchParams(window.location.search);
        const peerCode = params.get('peer');
        if (!peerCode) return;
        const imported = global.AppStorage.importSharePayload(peerCode);
        const cleanUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
        if (imported) {
          setTimeout(() => {
            global.AppFeedback.showToast(
              `🎉 ${imported.displayName}님의 오늘 진도(🪙 +${imported.todayPoints} P)가 함께 공부 보드에 추가됐어요!`,
              3600
            );
          }, 300);
        }
      } catch (e) {}
    },

    shareTodayProgress(profileId) {
      const p = global.AppStorage.getProfile(profileId);
      if (!p) return;
      const code = global.AppStorage.encodeSharePayload(profileId);
      const base = window.location.origin + window.location.pathname;
      const shareUrl = `${base}?peer=${code}`;
      const todayPts = global.AppStorage.getTodayPoints(profileId);
      const todayXp = global.AppStorage.getTodayXp(profileId);
      const text = `${p.displayName}의 오늘 영어 공부 진도: 🪙 +${todayPts} P (${todayXp}/${p.dailyGoalXp} XP)! 링크를 눌러 함께 응원 보드에 등록해 보세요!`;

      if (navigator.share) {
        navigator.share({ title: '우리집 영어놀이터 · 오늘 진도 공유', text, url: shareUrl }).catch(() => {});
        return;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(`${text}\n${shareUrl}`)
          .then(() => global.AppFeedback.showToast('📤 오늘 진도 공유 링크를 복사했어요! 카톡에 붙여넣어 보내 보세요!'))
          .catch(() => this.showManualShareModal(shareUrl, p.displayName));
      } else {
        this.showManualShareModal(shareUrl, p.displayName);
      }
    },

    showManualShareModal(shareUrl, name) {
      const esc = global.AppFeedback.escapeHtml;
      global.AppFeedback.showModal(`
        <div class="modal-emoji">📤</div>
        <h2 class="modal-title">${esc(name)} 오늘 진도 공유 링크</h2>
        <p class="modal-desc">아래 링크를 복사해 다른 폰(카톡 등)으로 보내면 내 이름과 오늘 포인트가 친구 화면에 바로 표시돼요!</p>
        <input type="text" class="text-input" id="share-url-input" readonly value="${esc(shareUrl)}" style="font-size:12px;" />
        <button type="button" class="btn btn-primary btn-full" id="share-close-btn">닫기</button>
      `, (root, close) => {
        const inp = root.querySelector('#share-url-input');
        inp.focus();
        inp.select();
        root.querySelector('#share-close-btn').onclick = () => close();
      });
    },

    registerServiceWorker() {
      if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
        let refreshing = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (refreshing) return;
          refreshing = true;
          window.location.reload();
        });
        navigator.serviceWorker.register('./sw.js?v=13').then((reg) => {
          if (reg && typeof reg.update === 'function') reg.update();
        }).catch(() => {});
      }
    },

    applyTheme(gradeKey) {
      document.body.dataset.grade = gradeKey;
      const meta = document.getElementById('meta-theme-color');
      if (meta) meta.setAttribute('content', THEME_COLORS[gradeKey] || THEME_COLORS.home);
    },

    selectProfile(profileId, options = {}) {
      this.activeProfileId = profileId;
      this.lastKstDate = global.AppStorage.getTodayStr();
      global.AppStorage.setLastProfileId(profileId);
      this.activeTab = 'map';
      this.activeStageId = null;
      const streakCheck = global.AppStorage.checkStreakOnVisit(profileId);
      const p = global.AppStorage.getProfile(profileId);
      if (p && global.AppCurriculum) {
        const course = global.AppCurriculum.getCourseForProfile(p);
        global.AppStorage.syncDailyProgress(profileId, course);
      }
      if (global.AppCloudSync) {
        if (p) global.AppCloudSync.upsertProfileNow(p);
        global.AppCloudSync.fetchAllLearners();
      }
      this.render();

      if (streakCheck.streakProtected) {
        global.AppFeedback.showToast(
          `❄️ 어제는 쉬었지만 무료 휴식권 ${streakCheck.usedFreezes}개로 연속 학습일을 지켜냈어요!`,
          3400
        );
      } else if (options.isAuto) {
        global.AppFeedback.showToast(`${p.avatar} ${p.displayName} 자동 로그인 되었어요!`, 2000);
      }
    },

    logout() {
      if (global.Grade8View) global.Grade8View.clearQuizTimer();
      global.AppSpeech.stop();
      global.AppFeedback.hideBanner();
      global.AppStorage.clearAutoLogin();
      this.activeProfileId = null;
      this.activeStageId = null;
      this.render();
      global.AppFeedback.showToast('로그아웃했어요. 다른 캐릭터를 선택해 로그인할 수 있어요!', 2000);
    },

    goHome() {
      this.logout();
    },

    setTab(tab) {
      if (global.Grade8View) global.Grade8View.clearQuizTimer();
      global.AppSpeech.stop();
      global.AppFeedback.hideBanner();
      this.activeStageId = null;
      this.activeTab = tab;
      this.render();
    },

    startStage(stageId) {
      this.activeStageId = stageId;
      this.render();
    },

    startExtraStudy() {
      this.activeStageId = '__extra__';
      this.render();
    },

    startDailyMaster() {
      this.activeStageId = '__daily_master__';
      this.render();
    },

    exitStage() {
      if (global.Grade8View) global.Grade8View.clearQuizTimer();
      global.AppSpeech.stop();
      global.AppFeedback.hideBanner();
      this.activeStageId = null;
      this.checkKstDateRollover(false);
      this.render();
      if (this.pendingMidnightToast) {
        this.pendingMidnightToast = false;
        global.AppFeedback.showToast('🌅 한국시간 자정이 지나 새로운 날의 다음 진도가 열렸어요!', 3400);
      }
    },

    refreshHeader() {
      const header = document.getElementById('app-header');
      if (!header || !this.activeProfileId) return;
      const p = global.AppStorage.getProfile(this.activeProfileId);
      const soundOn = global.AppStorage.getState().soundEnabled !== false;
      const esc = global.AppFeedback.escapeHtml;

      header.innerHTML = `
        <div class="header-row">
          <button type="button" class="header-profile-btn" id="hdr-home-btn" title="로그아웃 / 다른 계정 전환">
            ${global.AppCosmetics ? global.AppCosmetics.renderAvatarBadge(p, 'sm') : `<span class="header-avatar">${p.avatar}</span>`}
            <span>${esc(p.displayName)}</span>
            <span style="font-size:10px; color:var(--text-muted);">▾</span>
          </button>

          <div class="header-stats">
            <span class="stat-pill streak" title="연속 학습일">🔥 ${p.streak}</span>
            <button type="button" class="stat-pill points" id="hdr-points-btn" title="학습 포인트 (꾸미기 상점)">🪙 ${p.points || 0}</button>
            <button type="button" class="stat-pill heart" id="hdr-heart-btn" title="하트 회복 복습">❤️ ${p.hearts}</button>
            <button type="button" class="icon-btn" id="hdr-sound-btn" aria-label="효과음 켜기/끄기">${soundOn ? '🔊' : '🔇'}</button>
          </div>
        </div>
      `;

      header.querySelector('#hdr-home-btn').onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        this.logout();
      };

      header.querySelector('#hdr-points-btn').onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        this.setTab('customize');
      };

      header.querySelector('#hdr-heart-btn').onclick = () => {
        if (p.hearts >= p.maxHearts) {
          global.AppFeedback.showToast('❤️ 하트가 가득 차 있어요! 마음 편히 공부해 봐요!');
        } else {
          global.AppFeedback.showHeartRecoveryModal(this.activeProfileId, () => {
            this.refreshHeader();
            if (!this.activeStageId) this.render();
          });
        }
      };

      header.querySelector('#hdr-sound-btn').onclick = () => {
        const next = !(global.AppStorage.getState().soundEnabled !== false);
        global.AppStorage.setSoundEnabled(next);
        this.refreshHeader();
        global.AppFeedback.showToast(next ? '🔊 효과음을 켰어요' : '🔇 효과음을 껐어요', 1400);
      };
    },

    renderNav() {
      const nav = document.getElementById('app-nav');
      if (!nav) return;

      if (!this.activeProfileId || this.activeStageId) {
        nav.classList.add('hidden');
        return;
      }

      const p = global.AppStorage.getProfile(this.activeProfileId);
      const gm = global.AppCurriculum.getGradeMeta(p.grade);
      const pendingWrong = (p.wrongNotes || []).filter((n) => !n.resolved).length;

      const items = [
        { id: 'map', icon: '🗺️', label: '학습 길' },
        { id: 'training', icon: '🎯', label: '집중훈련' },
        { id: 'wrongnotes', icon: '📝', label: '오답노트', badge: pendingWrong },
        { id: 'customize', icon: '🎨', label: '꾸미기' },
        { id: 'board', icon: gm.band === 'junior' ? '🌟' : '🏅', label: gm.band === 'junior' ? '스티커·배지' : '배지·응원' }
      ];

      nav.innerHTML = items.map((it) => `
        <button type="button" class="nav-item ${this.activeTab === it.id ? 'active' : ''}" data-tab="${it.id}">
          <span class="nav-icon">${it.icon}</span>
          <span>${it.label}</span>
          ${it.badge ? `<span class="nav-badge">${it.badge}</span>` : ''}
        </button>
      `).join('');

      nav.classList.remove('hidden');

      nav.querySelectorAll('.nav-item').forEach((btn) => {
        btn.onclick = () => {
          if (global.AppSound) global.AppSound.tap();
          const tab = btn.dataset.tab;
          if (tab === 'home') this.logout();
          else this.setTab(tab);
        };
      });
    },

    render(keepScroll = false) {
      const header = document.getElementById('app-header');
      const main = document.getElementById('app-main');
      if (!keepScroll) window.scrollTo(0, 0);

      if (!this.activeProfileId) {
        this.applyTheme('home');
        header.classList.add('hidden');
        main.classList.add('no-nav');
        this.renderNav();
        global.ProfileSelectView.render(main, this);
        return;
      }

      const p = global.AppStorage.getProfile(this.activeProfileId);
      const course = global.AppCurriculum.getCourseForProfile(p);
      this.applyTheme(course.gradeMeta.code);
      header.classList.remove('hidden');
      this.refreshHeader();

      if (this.activeStageId) {
        main.classList.add('no-nav');
        this.renderNav();
        if (this.activeStageId === '__extra__') {
          global.Grade8View.renderExtraPractice(main, this, this.activeProfileId);
          return;
        }
        if (this.activeStageId === '__daily_master__') {
          const daily = global.AppStorage.syncDailyProgress(this.activeProfileId, course);
          const todayStr = global.AppStorage.getTodayStr();
          const dailyStage = global.AppCurriculum.getDailyMasterStage(p, todayStr, daily ? daily.dayNumber : 1);
          global.Grade8View.renderDailyMaster(main, this, this.activeProfileId, dailyStage);
          return;
        }
        const stage = course.stages.find((s) => s.id === this.activeStageId);
        if (!stage) {
          this.exitStage();
          return;
        }
        if (course.gradeMeta.band === 'junior') {
          global.Grade3View.renderStage(main, this, stage, this.activeProfileId);
        } else if (course.gradeMeta.band === 'upper') {
          global.Grade5View.renderStage(main, this, stage, this.activeProfileId);
        } else {
          global.Grade8View.renderStage(main, this, stage, this.activeProfileId);
        }
        return;
      }

      main.classList.remove('no-nav');
      this.renderNav();

      if (this.activeTab === 'training') {
        global.TrainingView.render(main, this, this.activeProfileId);
      } else if (this.activeTab === 'customize') {
        global.CustomizeView.render(main, this, this.activeProfileId);
      } else if (this.activeTab === 'board') {
        global.BoardView.render(main, this, this.activeProfileId);
      } else if (this.activeTab === 'wrongnotes') {
        global.Grade8View.renderWrongNotes(main, this, this.activeProfileId);
      } else {
        global.PathMapView.render(main, this, this.activeProfileId);
      }
    }
  };

  window.addEventListener('DOMContentLoaded', () => app.init());
  global.FamilyEnglishApp = app;
})(window);
