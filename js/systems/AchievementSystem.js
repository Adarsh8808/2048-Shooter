export class AchievementSystem {
  constructor(saveManager, uiManager) {
    this.saveManager = saveManager;
    this.uiManager = uiManager;

    this.achievements = {
      first_merge: {
        id: 'first_merge',
        name: 'First Merge',
        desc: 'Merge your very first matching numbers.',
        icon: '🌱'
      },
      first_2048: {
        id: 'first_2048',
        name: 'Legendary 2048',
        desc: 'Craft a 2048 tile block!',
        icon: '👑'
      },
      merges_100: {
        id: 'merges_100',
        name: '100 Merges',
        desc: 'Merge 100 blocks total across all games.',
        icon: '🔥'
      },
      score_10k: {
        id: 'score_10k',
        name: 'Novice Scorer',
        desc: 'Reach a score of 10,000 points.',
        icon: '🎯'
      },
      score_50k: {
        id: 'score_50k',
        name: 'Master Scorer',
        desc: 'Reach a score of 50,000 points.',
        icon: '⭐'
      },
      score_100k: {
        id: 'score_100k',
        name: 'Grand Champion',
        desc: 'Reach a score of 100,000 points.',
        icon: '🏆'
      },
      combo_master: {
        id: 'combo_master',
        name: 'Combo Master',
        desc: 'Trigger a 5x or higher chain reaction combo.',
        icon: '⚡'
      },
      collector: {
        id: 'collector',
        name: 'Theme Collector',
        desc: 'Unlock all 9 visual themes.',
        icon: '🎨'
      }
    };
  }

  checkAll(stats, score, highestTile, combo) {
    const saved = this.saveManager.data.achievements;

    if (stats.blocksMerged >= 1 && !saved.first_merge) {
      this.unlock('first_merge');
    }
    if (highestTile >= 2048 && !saved.first_2048) {
      this.unlock('first_2048');
    }
    if (stats.blocksMerged >= 100 && !saved.merges_100) {
      this.unlock('merges_100');
    }
    if (score >= 10000 && !saved.score_10k) {
      this.unlock('score_10k');
    }
    if (score >= 50000 && !saved.score_50k) {
      this.unlock('score_50k');
    }
    if (score >= 100000 && !saved.score_100k) {
      this.unlock('score_100k');
    }
    if (combo >= 5 && !saved.combo_master) {
      this.unlock('combo_master');
    }
  }

  unlock(id) {
    const achievement = this.achievements[id];
    if (achievement && !this.saveManager.data.achievements[id]) {
      this.saveManager.data.achievements[id] = {
        unlocked: true,
        timestamp: Date.now()
      };
      // Award 50 bonus coins
      this.saveManager.data.coins += 50;
      this.saveManager.save();

      this.uiManager.showToast(`🏆 Achievement Unlocked: ${achievement.name} (+50 Coins)`);
    }
  }

  getAchievementsList() {
    const saved = this.saveManager.data.achievements;
    return Object.values(this.achievements).map((ach) => ({
      ...ach,
      unlocked: !!saved[ach.id]
    }));
  }
}
