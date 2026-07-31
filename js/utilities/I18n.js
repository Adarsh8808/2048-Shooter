/**
 * I18n - English Text Dictionary Manager.
 */
export class I18n {
  constructor() {
    this.translations = {
      score: "SCORE",
      best: "BEST",
      coins: "COINS",
      continue: "CONTINUE",
      newGame: "NEW GAME",
      stats: "STATS",
      achievements: "TROPHIES",
      themes: "THEMES",
      settings: "SETTINGS",
      paused: "PAUSED",
      resume: "RESUME",
      restart: "RESTART",
      mainMenu: "MAIN MENU",
      gameOver: "GAME OVER",
      finalScore: "FINAL SCORE",
      bestScore: "BEST SCORE",
      highestTile: "HIGHEST TILE",
      playAgain: "PLAY AGAIN",
      musicVolume: "Music Volume",
      sfxVolume: "Effects Volume",
      vibration: "Haptic Vibration",
      darkMode: "Dark Mode",
      reducedMotion: "Reduced Motion",
      resetData: "RESET PROGRESS",
      gamesPlayed: "GAMES PLAYED",
      totalMerges: "TOTAL MERGES",
      longestCombo: "BEST COMBO",
      playTime: "PLAY TIME",
      powerupsUsed: "POWERUPS USED",
      about: "ABOUT",
      aboutTitle: "ABOUT GAME",
      bomb: "BOMB",
      hammer: "HAMMER",
      undo: "UNDO",
      shuffle: "SHUFFLE",
      freeze: "FREEZE"
    };
  }

  t(key) {
    return this.translations[key] || key;
  }

  updateDOM() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const text = this.t(key);
      if (text) {
        el.textContent = text;
      }
    });
  }
}
