/**
 * SaveManager - Manages LocalStorage persistence for game saves, settings, statistics, and rewards.
 */
export class SaveManager {
  constructor() {
    this.SAVE_KEY = '2048_shooter_ultra_save_v1';

    this.defaultSave = {
      version: 1,
      hasSavedGame: false,
      score: 0,
      bestScore: 0,
      coins: 100, // starting coins
      highestTile: 2,
      gridData: null, // Array of grid tiles
      nextValue: 2,
      currentValue: 2,
      powerups: {
        bomb: 3,
        hammer: 3,
        undo: 3,
        shuffle: 3,
        freeze: 3
      },
      stats: {
        gamesPlayed: 0,
        blocksShot: 0,
        blocksMerged: 0,
        longestCombo: 0,
        playTimeSeconds: 0,
        totalCoinsEarned: 100,
        powerupsUsed: 0
      },
      achievements: {}, // id: { unlocked: boolean, timestamp: number }
      settings: {
        musicVolume: 0.7,
        sfxVolume: 0.8,
        vibration: true,
        darkMode: true,
        reducedMotion: false,
        theme: 'classic'
      },
      unlockedThemes: ['classic', 'cyberpunk'] // default unlocked
    };

    this.data = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(this.SAVE_KEY);
      if (!raw) {
        return JSON.parse(JSON.stringify(this.defaultSave));
      }
      const parsed = JSON.parse(raw);
      // Merge defaults for potential structural updates
      return {
        ...this.defaultSave,
        ...parsed,
        powerups: { ...this.defaultSave.powerups, ...(parsed.powerups || {}) },
        stats: { ...this.defaultSave.stats, ...(parsed.stats || {}) },
        settings: { ...this.defaultSave.settings, ...(parsed.settings || {}) }
      };
    } catch (e) {
      console.warn('Failed to load save data from localStorage, using defaults.', e);
      return JSON.parse(JSON.stringify(this.defaultSave));
    }
  }

  save() {
    try {
      localStorage.setItem(this.SAVE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.error('Failed to write save data to localStorage.', e);
    }
  }

  resetProgress() {
    this.data = JSON.parse(JSON.stringify(this.defaultSave));
    this.save();
    return this.data;
  }
}
