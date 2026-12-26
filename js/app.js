(function (global) {
  const THEME_COLORS = {
    home: '#FAF8F5',
    g3: '#FFF9F5',
    g5: '#F4F9F7',
    g8: '#F3F6FA'
  };

  const app = {
    activeProfileId: null,
    activeTab: 'map',     // 'map' | 'board' | 'wrongnotes'
    activeStageId: null,

    init() {
      this.registerServiceWorker();
      const savedProfileId = global.AppStorage.getAutoLoginProfileId();
      if (savedProfileId) {
        this.selectProfile(savedProfileId, { isAuto: true });
      } else {
        this.render();
      }
    },

    registerServiceWorker() {
      if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
    },

    applyTheme(gradeKey) {
      document.body.dataset.grade = gradeKey;
      const meta = document.getElementById('meta-theme-color');
      if (meta) meta.setAttribute('content', THEME_COLORS[gradeKey] || THEME_COLORS.home);
    },

    selectProfile(profileId, options = {}) {
      this.activeProfileId = profileId;
      this.activeTab = 'map';
      this.activeStageId = null;
      const streakCheck = global.AppStorage.checkStreakOnVisit(profileId);
      this.render();

      if (streakCheck.streakProtected) {
        global.AppFeedback.showToast(
          `❄️ 어제는 쉬었지만 무료 휴식권 ${streakCheck.usedFreezes}개로 연속 학습일을 지켜냈어요!`,
          3400
        );
      } else if (options.isAuto) {
        const p = global.AppStorage.getProfile(profileId);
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
      global.AppFeedback.showToast('로그아웃했어요. 다른 프로필로 로그인할 수 있어요!', 2000);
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

    exitStage() {
      if (global.Grade8View) global.Grade8View.clearQuizTimer();
      global.AppSpeech.stop();
      global.AppFeedback.hideBanner();
      this.activeStageId = null;
      this.render();
    },

    findStage(profileId, stageId) {
      const data = profileId === 'g3'
        ? global.Grade3Data
        : profileId === 'g5'
          ? global.Grade5Data
          : global.Grade8Data;
      return data.stages.find((s) => s.id === stageId);
    },

    refreshHeader() {
      const header = document.getElementById('app-header');
      if (!header || !this.activeProfileId) return;
      const p = global.AppStorage.getProfile(this.activeProfileId);
      const soundOn = global.AppStorage.getState().soundEnabled !== false;
      const esc = global.AppFeedback.escapeHtml;

      header.innerHTML = `
        <div class="header-row">
          <button type="button" class="header-profile-btn" id="hdr-home-btn" title="로그아웃 / 다른 프로필">
            ${global.AppCosmetics ? global.AppCosmetics.renderAvatarBadge(p, 'sm') : `<span class="header-avatar">${p.avatar}</span>`}
            <span>${esc(p.displayName)}</span>
            <span style="font-size:11px; color:var(--text-muted);">로그아웃</span>
          </button>

          <div class="header-stats">
            <span class="stat-pill streak" title="연속 학습일">🔥 ${p.streak}</span>
            <span class="stat-pill freeze" title="무료 휴식권">❄️ ${p.freezes}</span>
            <button type="button" class="stat-pill heart" id="hdr-heart-btn" title="하트 회복 복습">❤️ ${p.hearts}</button>
            <button type="button" class="icon-btn" id="hdr-sound-btn" aria-label="효과음 켜기/끄기">${soundOn ? '🔊' : '🔇'}</button>
          </div>
        </div>
      `;

      header.querySelector('#hdr-home-btn').onclick = () => {
        if (global.AppSound) global.AppSound.tap();
        this.goHome();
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
      const pendingWrong = p.wrongNotes ? p.wrongNotes.filter((n) => !n.resolved).length : 0;

      const items = [
        { id: 'map', icon: '🗺️', label: '학습 길' }
      ];

      if (this.activeProfileId === 'g8') {
        items.push({ id: 'wrongnotes', icon: '📝', label: '오답노트', badge: pendingWrong });
      }

      items.push({ id: 'customize', icon: '🎨', label: '꾸미기' });

      items.push({
        id: 'board',
        icon: this.activeProfileId === 'g3' ? '🌟' : '🏅',
        label: this.activeProfileId === 'g3' ? '스티커·배지' : '배지·응원'
      });

      items.push({ id: 'home', icon: '🔐', label: '로그아웃' });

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
          if (tab === 'home') this.goHome();
          else this.setTab(tab);
        };
      });
    },

    render() {
      const header = document.getElementById('app-header');
      const main = document.getElementById('app-main');
      window.scrollTo(0, 0);

      if (!this.activeProfileId) {
        this.applyTheme('home');
        header.classList.add('hidden');
        main.classList.add('no-nav');
        this.renderNav();
        global.ProfileSelectView.render(main, this);
        return;
      }

      this.applyTheme(this.activeProfileId);
      header.classList.remove('hidden');
      this.refreshHeader();

      if (this.activeStageId) {
        main.classList.add('no-nav');
        this.renderNav();
        const stage = this.findStage(this.activeProfileId, this.activeStageId);
        if (!stage) {
          this.exitStage();
          return;
        }
        if (this.activeProfileId === 'g3') {
          global.Grade3View.renderStage(main, this, stage);
        } else if (this.activeProfileId === 'g5') {
          global.Grade5View.renderStage(main, this, stage);
        } else {
          global.Grade8View.renderStage(main, this, stage);
        }
        return;
      }

      main.classList.remove('no-nav');
      this.renderNav();

      if (this.activeTab === 'customize') {
        global.CustomizeView.render(main, this, this.activeProfileId);
      } else if (this.activeTab === 'board') {
        global.BoardView.render(main, this, this.activeProfileId);
      } else if (this.activeTab === 'wrongnotes' && this.activeProfileId === 'g8') {
        global.Grade8View.renderWrongNotes(main, this);
      } else {
        global.PathMapView.render(main, this, this.activeProfileId);
      }
    }
  };

  window.addEventListener('DOMContentLoaded', () => app.init());
  global.FamilyEnglishApp = app;
})(window);
