import { SaveManager } from '../storage/SaveManager.js';
import { ThemeManager } from '../utilities/ThemeManager.js';
import { I18n } from '../utilities/I18n.js';
import { AudioManager } from '../audio/AudioManager.js';
import { CanvasRenderer } from './CanvasRenderer.js';
import { InputManager } from './InputManager.js';
import { ParticleSystem } from '../particles/ParticleSystem.js';
import { AnimationEngine } from '../animations/AnimationEngine.js';
import { Board } from '../entities/Board.js';
import { Shooter } from '../entities/Shooter.js';
import { PhysicsSystem } from '../systems/PhysicsSystem.js';
import { MergeSystem } from '../systems/MergeSystem.js';
import { PowerupSystem } from '../systems/PowerupSystem.js';
import { AchievementSystem } from '../systems/AchievementSystem.js';
import { UIManager } from '../ui/UIManager.js';

export const GameState = {
  LOADING: 'loading',
  MAIN_MENU: 'main_menu',
  PLAYING: 'playing',
  PAUSED: 'paused',
  GAME_OVER: 'game_over'
};

export class GameEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.state = GameState.LOADING;

    // Fixed timestep parameters
    this.fixedStep = 1 / 60; // 60 updates per second
    this.accumulator = 0;
    this.lastTime = 0;

    // Subsystems
    this.saveManager = new SaveManager();
    this.themeManager = new ThemeManager();
    this.i18n = new I18n();
    this.audioManager = new AudioManager();
    this.renderer = new CanvasRenderer(canvas);
    this.inputManager = new InputManager(canvas);

    this.particleSystem = new ParticleSystem();
    this.animationEngine = new AnimationEngine();

    this.board = new Board(5, 8);
    this.shooter = new Shooter(0, 0, 30);

    this.physicsSystem = new PhysicsSystem(this.board, this.renderer.bounds);
    this.mergeSystem = new MergeSystem(this.board, this.particleSystem, this.animationEngine, this.audioManager);
    this.powerupSystem = new PowerupSystem(this.board, this.particleSystem, this.animationEngine, this.audioManager, this.saveManager);

    this.uiManager = new UIManager(this.saveManager, this.i18n, this.themeManager, this.audioManager);
    this.achievementSystem = new AchievementSystem(this.saveManager, this.uiManager);

    this.activeShootingBlock = null;
    this.isProcessingMerge = false;
    this.autoSaveTimer = 0;
  }

  async init() {
    // Apply saved settings
    const settings = this.saveManager.data.settings;
    this.themeManager.setTheme(settings.theme || 'classic');
    this.themeManager.setDarkMode(settings.darkMode !== false);
    this.audioManager.setMusicVolume(settings.musicVolume);
    this.audioManager.setSfxVolume(settings.sfxVolume);

    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());

    // Bind UI controls
    this.uiManager.bindEvents({
      onNewGame: () => this.startNewGame(),
      onContinue: () => this.continueSavedGame(),
      onPause: () => this.pauseGame(),
      onResume: () => this.resumeGame(),
      onMainMenu: () => this.goToMainMenu(),
      onPowerup: (type) => this.handlePowerup(type),
      onOpenAchievements: () => {
        this.uiManager.renderAchievementsUI(this.achievementSystem.getAchievementsList());
      },
      onThemeChange: (themeId) => {
        this.themeManager.setTheme(themeId);
        this.render();
      }
    });

    // Bind Input callbacks
    this.inputManager.callbacks.onShoot = (x, y) => this.handleShoot(x, y);
    this.inputManager.callbacks.onPowerup = (type) => this.handlePowerup(type);

    // Simulate Splash loading sequence
    await this.runLoadingSequence();

    this.state = GameState.MAIN_MENU;
    this.uiManager.showMainMenuUI(this.saveManager.data.hasSavedGame);

    // Start main game loop
    this.lastTime = performance.now();
    requestAnimationFrame((time) => this.loop(time));
  }

  async runLoadingSequence() {
    const progressFill = document.getElementById('splash-progress-fill');
    const statusText = document.getElementById('splash-status-text');

    const steps = [
      { pct: 30, text: 'Compiling Canvas Physics Pipeline...' },
      { pct: 60, text: 'Initializing Audio Synthesizer...' },
      { pct: 90, text: 'Loading Theme Assets & Local Storage...' },
      { pct: 100, text: 'Ready!' }
    ];

    for (let s of steps) {
      progressFill.style.width = `${s.pct}%`;
      statusText.textContent = s.text;
      await new Promise((resolve) => setTimeout(resolve, 150));
    }

    document.getElementById('screen-splash').classList.remove('active');
  }

  handleResize() {
    const bounds = this.renderer.resize();
    this.board.resize(bounds.left, bounds.top, bounds.width, bounds.height);
    const shooterY = bounds.bottom + Math.max(28, Math.min(38, (this.renderer.height - bounds.bottom - 60) / 2));
    this.shooter.setPos(bounds.left + bounds.width / 2, shooterY, this.board.blockRadius);
    this.physicsSystem.setBounds(bounds);
  }

  startNewGame() {
    this.saveManager.data.score = 0;
    this.saveManager.data.stats.gamesPlayed++;
    this.board.populateInitialRows(3);
    this.spawnNextShooterBlocks();

    this.saveManager.data.hasSavedGame = true;
    this.saveManager.save();

    this.state = GameState.PLAYING;
    this.audioManager.startBGM();
    this.uiManager.showPlayingUI();
  }

  continueSavedGame() {
    if (!this.saveManager.data.hasSavedGame) {
      this.startNewGame();
      return;
    }

    this.board.initGrid();
    this.board.populateInitialRows(2);
    this.spawnNextShooterBlocks();

    this.state = GameState.PLAYING;
    this.audioManager.startBGM();
    this.uiManager.showPlayingUI();
  }

  pauseGame() {
    if (this.state === GameState.PLAYING) {
      this.state = GameState.PAUSED;
      this.audioManager.stopBGM();
      this.uiManager.showModal('pause');
    }
  }

  resumeGame() {
    if (this.state === GameState.PAUSED) {
      this.state = GameState.PLAYING;
      this.audioManager.startBGM();
      this.uiManager.hideModal('pause');
    }
  }

  goToMainMenu() {
    this.state = GameState.MAIN_MENU;
    this.audioManager.stopBGM();
    this.uiManager.showMainMenuUI(this.saveManager.data.hasSavedGame);
  }

  spawnNextShooterBlocks() {
    const highestTile = this.saveManager.data.highestTile || 2;
    const getRandomVal = () => {
      const rand = Math.random();
      if (rand < 0.70) return 2; // 70% chance minimum single number 2
      if (rand < 0.90) return 4; // 20% chance number 4
      if (highestTile >= 64 && rand < 0.97) return 8;
      if (highestTile >= 256) return 16;
      return 2;
    };

    const currVal = getRandomVal();
    const nextVal = getRandomVal();
    this.shooter.loadNextBlocks(currVal, nextVal);
  }

  handleShoot(aimX, aimY) {
    if (this.state !== GameState.PLAYING || this.activeShootingBlock || this.isProcessingMerge) return;

    this.powerupSystem.saveSnapshot();
    this.shooter.aimAt(aimX, aimY);
    const block = this.shooter.shoot();

    if (block) {
      this.activeShootingBlock = block;
      this.audioManager.playShoot();
      this.saveManager.data.stats.blocksShot++;
    }
  }

  handlePowerup(type) {
    if (this.state !== GameState.PLAYING || this.isProcessingMerge) return;

    if (this.powerupSystem.usePowerup(type)) {
      this.uiManager.updateHUD();
      this.uiManager.showToast(`✨ Used Powerup: ${type.toUpperCase()}`);
    }
  }

  loop(currentTime) {
    const dt = Math.min((currentTime - this.lastTime) / 1000, 0.1);
    this.lastTime = currentTime;

    if (this.state === GameState.PLAYING) {
      this.accumulator += dt;
      while (this.accumulator >= this.fixedStep) {
        this.updateFixed(this.fixedStep);
        this.accumulator -= this.fixedStep;
      }
    }

    this.particleSystem.update(dt);
    this.animationEngine.update(dt);

    this.render();

    requestAnimationFrame((time) => this.loop(time));
  }

  updateFixed(dt) {
    this.inputManager.updateGamepad();

    // Auto-Aim Shooter follow mouse/pointer if dragging
    if (this.inputManager.isPointerDown) {
      this.shooter.aimAt(this.inputManager.aimX, this.inputManager.aimY);
    }

    // Update active shooting block physics
    if (this.activeShootingBlock) {
      this.activeShootingBlock.update(dt);
      this.physicsSystem.update(dt, this.activeShootingBlock, (landedBlock) => {
        this.onBlockLanded(landedBlock);
      });
    }

    // Update board blocks
    this.board.blocks.forEach((b) => b.update(dt));

    // Track play time & Auto save
    this.saveManager.data.stats.playTimeSeconds += dt;
    this.autoSaveTimer += dt;
    if (this.autoSaveTimer >= 5.0) {
      this.autoSaveTimer = 0;
      this.saveManager.save();
    }
  }

  onBlockLanded(block) {
    this.activeShootingBlock = null;
    this.isProcessingMerge = true;

    this.mergeSystem.processMerges(block, (result) => {
      this.isProcessingMerge = false;

      // Update Score & Stats
      if (result.score > 0) {
        this.saveManager.data.score += result.score;
        this.saveManager.data.stats.blocksMerged += result.combo;
        if (result.score > this.saveManager.data.bestScore) {
          this.saveManager.data.bestScore = this.saveManager.data.score;
        }
        if (result.highestTile > this.saveManager.data.highestTile) {
          this.saveManager.data.highestTile = result.highestTile;
        }
        if (result.combo > this.saveManager.data.stats.longestCombo) {
          this.saveManager.data.stats.longestCombo = result.combo;
        }

        // Award Coins for merges
        const coinsEarned = Math.floor(result.score / 50);
        if (coinsEarned > 0) {
          this.saveManager.data.coins += coinsEarned;
          this.saveManager.data.stats.totalCoinsEarned += coinsEarned;
        }

        this.achievementSystem.checkAll(
          this.saveManager.data.stats,
          this.saveManager.data.score,
          this.saveManager.data.highestTile,
          result.combo
        );
      }

      this.uiManager.updateHUD();

      // Check Game Over condition
      if (this.board.isBlockedAtBottom()) {
        this.triggerGameOver();
      } else {
        this.spawnNextShooterBlocks();
      }
    });
  }

  triggerGameOver() {
    this.state = GameState.GAME_OVER;
    this.audioManager.stopBGM();
    this.audioManager.playGameOver();
    this.saveManager.data.hasSavedGame = false;
    this.saveManager.save();

    this.uiManager.showGameOverUI(
      this.saveManager.data.score,
      this.saveManager.data.bestScore,
      this.saveManager.data.highestTile
    );
  }

  render() {
    this.renderer.clear(this.themeManager);
    const ctx = this.renderer.ctx;

    ctx.save();
    this.animationEngine.applyCameraTransform(ctx);

    if (this.state === GameState.PLAYING || this.state === GameState.PAUSED || this.state === GameState.GAME_OVER) {
      this.board.render(ctx, this.themeManager);

      if (this.activeShootingBlock) {
        this.activeShootingBlock.render(ctx, this.themeManager);
      }

      if (this.state === GameState.PLAYING) {
        this.shooter.render(ctx, this.themeManager, this.renderer.bounds);
      }
    }

    this.particleSystem.render(ctx);
    this.animationEngine.render(ctx);

    ctx.restore();
  }
}
