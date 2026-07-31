export class UIManager {
  constructor(saveManager, i18n, themeManager, audioManager) {
    this.saveManager = saveManager;
    this.i18n = i18n;
    this.themeManager = themeManager;
    this.audioManager = audioManager;

    this.screens = {
      splash: document.getElementById('screen-splash'),
      mainMenu: document.getElementById('screen-main-menu'),
      pause: document.getElementById('screen-pause'),
      gameOver: document.getElementById('screen-game-over'),
      settings: document.getElementById('modal-settings'),
      stats: document.getElementById('modal-stats'),
      achievements: document.getElementById('modal-achievements'),
      themes: document.getElementById('modal-themes'),
      about: document.getElementById('modal-about')
    };

    this.hud = document.getElementById('hud-header');
    this.powerupBar = document.getElementById('powerup-bar');
    this.toastContainer = document.getElementById('toast-container');

    this.callbacks = {};
  }

  bindEvents(callbacks) {
    this.callbacks = callbacks;

    // Main Menu
    document.getElementById('btn-new-game').addEventListener('click', () => {
      this.audioManager.playClick();
      callbacks.onNewGame();
    });

    document.getElementById('btn-continue').addEventListener('click', () => {
      this.audioManager.playClick();
      callbacks.onContinue();
    });

    // Pause & Resume
    document.getElementById('btn-pause').addEventListener('click', () => {
      this.audioManager.playClick();
      callbacks.onPause();
    });

    document.getElementById('btn-resume').addEventListener('click', () => {
      this.audioManager.playClick();
      callbacks.onResume();
    });

    document.getElementById('btn-restart-pause').addEventListener('click', () => {
      this.audioManager.playClick();
      callbacks.onNewGame();
    });

    document.getElementById('btn-pause-main-menu').addEventListener('click', () => {
      this.audioManager.playClick();
      callbacks.onMainMenu();
    });

    // Game Over
    document.getElementById('btn-restart-go').addEventListener('click', () => {
      this.audioManager.playClick();
      callbacks.onNewGame();
    });

    document.getElementById('btn-go-main-menu').addEventListener('click', () => {
      this.audioManager.playClick();
      callbacks.onMainMenu();
    });

    // Modal Triggers
    document.getElementById('btn-open-settings').addEventListener('click', () => this.showModal('settings'));
    document.getElementById('btn-pause-settings').addEventListener('click', () => this.showModal('settings'));
    document.getElementById('btn-close-settings').addEventListener('click', () => this.hideModal('settings'));

    document.getElementById('btn-open-stats').addEventListener('click', () => {
      this.updateStatsUI();
      this.showModal('stats');
    });
    document.getElementById('btn-close-stats').addEventListener('click', () => this.hideModal('stats'));

    document.getElementById('btn-open-achievements').addEventListener('click', () => {
      callbacks.onOpenAchievements();
      this.showModal('achievements');
    });
    document.getElementById('btn-close-achievements').addEventListener('click', () => this.hideModal('achievements'));

    document.getElementById('btn-open-themes').addEventListener('click', () => {
      this.renderThemesUI();
      this.showModal('themes');
    });
    document.getElementById('btn-close-themes').addEventListener('click', () => this.hideModal('themes'));

    document.getElementById('btn-open-about').addEventListener('click', () => this.showModal('about'));
    document.getElementById('btn-pause-about').addEventListener('click', () => this.showModal('about'));
    document.getElementById('btn-close-about').addEventListener('click', () => this.hideModal('about'));

    // Settings inputs
    document.getElementById('setting-music').addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      this.audioManager.setMusicVolume(val);
      this.saveManager.data.settings.musicVolume = val;
      this.saveManager.save();
    });

    document.getElementById('setting-sfx').addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      this.audioManager.setSfxVolume(val);
      this.saveManager.data.settings.sfxVolume = val;
      this.saveManager.save();
    });

    document.getElementById('setting-dark-mode').addEventListener('change', (e) => {
      const isDark = e.target.checked;
      this.themeManager.setDarkMode(isDark);
      this.saveManager.data.settings.darkMode = isDark;
      this.saveManager.save();
      if (this.callbacks.onThemeChange) {
        this.callbacks.onThemeChange(this.themeManager.currentThemeId);
      }
    });

    document.getElementById('setting-vibration').addEventListener('change', (e) => {
      this.saveManager.data.settings.vibration = e.target.checked;
      this.saveManager.save();
    });

    document.getElementById('setting-reduced-motion').addEventListener('change', (e) => {
      this.saveManager.data.settings.reducedMotion = e.target.checked;
      this.saveManager.save();
    });

    document.getElementById('btn-reset-data').addEventListener('click', () => {
      if (confirm('Are you sure you want to reset all game progress?')) {
        this.saveManager.resetProgress();
        location.reload();
      }
    });

    // Powerup buttons
    ['bomb', 'hammer', 'undo', 'shuffle', 'freeze'].forEach((p) => {
      document.getElementById(`powerup-${p}`).addEventListener('click', () => {
        callbacks.onPowerup(p);
      });
    });
  }

  syncSettingsUI() {
    const s = this.saveManager.data.settings;
    document.getElementById('setting-music').value = s.musicVolume;
    document.getElementById('setting-sfx').value = s.sfxVolume;
    document.getElementById('setting-dark-mode').checked = s.darkMode !== false;
    document.getElementById('setting-vibration').checked = s.vibration !== false;
    document.getElementById('setting-reduced-motion').checked = !!s.reducedMotion;
  }

  showModal(name) {
    this.audioManager.playClick();
    if (name === 'settings') {
      this.syncSettingsUI();
    }
    if (this.screens[name]) {
      this.screens[name].classList.add('active');
    }
  }

  hideModal(name) {
    this.audioManager.playClick();
    if (this.screens[name]) {
      this.screens[name].classList.remove('active');
    }
  }

  showPlayingUI() {
    this.hideAllModals();
    this.hud.style.display = 'flex';
    this.powerupBar.style.display = 'flex';
    this.updateHUD();
  }

  showMainMenuUI(hasSavedGame = false) {
    this.hideAllModals();
    this.hud.style.display = 'none';
    this.powerupBar.style.display = 'none';
    this.screens.mainMenu.classList.add('active');

    const btnContinue = document.getElementById('btn-continue');
    btnContinue.style.display = hasSavedGame ? 'inline-flex' : 'none';
  }

  showGameOverUI(score, best, highestTile) {
    this.hud.style.display = 'none';
    this.powerupBar.style.display = 'none';
    document.getElementById('go-score-val').textContent = score.toLocaleString();
    document.getElementById('go-best-val').textContent = best.toLocaleString();
    document.getElementById('go-tile-val').textContent = highestTile.toString();
    this.showModal('gameOver');
  }

  hideAllModals() {
    Object.values(this.screens).forEach((s) => s.classList.remove('active'));
  }

  updateHUD() {
    const data = this.saveManager.data;
    document.getElementById('hud-score-val').textContent = data.score.toLocaleString();
    document.getElementById('hud-best-val').textContent = data.bestScore.toLocaleString();
    document.getElementById('hud-coins-val').textContent = `🪙 ${data.coins.toLocaleString()}`;

    // Update powerup badges
    ['bomb', 'hammer', 'undo', 'shuffle', 'freeze'].forEach((p) => {
      const badge = document.getElementById(`badge-${p}`);
      const btn = document.getElementById(`powerup-${p}`);
      const count = data.powerups[p] || 0;
      badge.textContent = count;
      btn.disabled = count <= 0;
    });
  }

  updateStatsUI() {
    const stats = this.saveManager.data.stats;
    document.getElementById('stat-games-played').textContent = stats.gamesPlayed;
    document.getElementById('stat-highest-tile').textContent = this.saveManager.data.highestTile;
    document.getElementById('stat-total-merges').textContent = stats.blocksMerged;
    document.getElementById('stat-longest-combo').textContent = `${stats.longestCombo}x`;
    document.getElementById('stat-play-time').textContent = `${Math.floor(stats.playTimeSeconds / 60)}m`;
    document.getElementById('stat-powerups-used').textContent = stats.powerupsUsed;
  }

  renderAchievementsUI(achievementsList) {
    const container = document.getElementById('achievements-container');
    container.innerHTML = '';

    achievementsList.forEach((ach) => {
      const el = document.createElement('div');
      el.className = `achievement-card glass-card ${ach.unlocked ? '' : 'locked'}`;
      el.innerHTML = `
        <div class="achievement-icon">${ach.icon}</div>
        <div class="achievement-details">
          <div style="font-weight: 700;">${ach.name}</div>
          <div style="font-size: 0.8rem; color: var(--text-secondary);">${ach.desc}</div>
        </div>
      `;
      container.appendChild(el);
    });
  }

  renderThemesUI() {
    const container = document.getElementById('themes-container');
    container.innerHTML = '';
    const currentTheme = this.themeManager.currentThemeId;

    Object.values(this.themeManager.themes).forEach((t) => {
      const isUnlocked = this.saveManager.data.unlockedThemes.includes(t.id);
      const isActive = t.id === currentTheme;

      const el = document.createElement('div');
      el.className = `theme-card glass-card ${isActive ? 'active' : ''}`;
      el.innerHTML = `
        <div class="theme-preview">
          <div class="theme-color-swatch" style="background: ${t.bgGradient[0]};"></div>
          <div class="theme-color-swatch" style="background: ${t.shooterColor};"></div>
          <div class="theme-color-swatch" style="background: ${t.bgGradient[1]};"></div>
        </div>
        <div style="font-weight: 700; font-size: 0.9rem;">${t.name}</div>
        ${!isUnlocked ? '<span style="font-size: 0.75rem; color: var(--warning);">🔒 200 Coins</span>' : ''}
      `;

      el.addEventListener('click', () => {
        this.audioManager.playClick();
        if (isUnlocked) {
          this.themeManager.setTheme(t.id);
          this.saveManager.data.settings.theme = t.id;
          this.saveManager.save();
          this.renderThemesUI();
          if (this.callbacks.onThemeChange) this.callbacks.onThemeChange(t.id);
          this.showToast(`🎨 Theme Applied: ${t.name}`);
        } else if (this.saveManager.data.coins >= 200) {
          this.saveManager.data.coins -= 200;
          this.saveManager.data.unlockedThemes.push(t.id);
          this.themeManager.setTheme(t.id);
          this.saveManager.data.settings.theme = t.id;
          this.saveManager.save();
          this.renderThemesUI();
          this.updateHUD();
          if (this.callbacks.onThemeChange) this.callbacks.onThemeChange(t.id);
          this.showToast(`🎨 Theme Unlocked & Applied: ${t.name}`);
        } else {
          this.showToast('⚠️ Not enough coins to unlock theme!');
        }
      });

      container.appendChild(el);
    });
  }


  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }
}
