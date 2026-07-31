/**
 * ThemeManager - Manages 9 dynamic game themes and block color schemes.
 */
export class ThemeManager {
  constructor() {
    this.currentThemeId = 'classic';

    this.themes = {
      classic: {
        id: 'classic',
        name: 'Classic',
        bgGradient: ['#0f172a', '#1e1b4b'],
        gridBg: 'rgba(30, 41, 59, 0.6)',
        gridBorder: 'rgba(255, 255, 255, 0.1)',
        shooterColor: '#6366f1',
        blockColors: {
          2: { bg: '#e2e8f0', text: '#1e293b' },
          4: { bg: '#cbd5e1', text: '#0f172a' },
          8: { bg: '#ff9800', text: '#ffffff' },
          16: { bg: '#f57c00', text: '#ffffff' },
          32: { bg: '#f4511e', text: '#ffffff' },
          64: { bg: '#e53935', text: '#ffffff' },
          128: { bg: '#fdd835', text: '#1e293b' },
          256: { bg: '#ffee58', text: '#1e293b' },
          512: { bg: '#43a047', text: '#ffffff' },
          1024: { bg: '#1e88e5', text: '#ffffff' },
          2048: { bg: '#8e24aa', text: '#ffffff' },
          4096: { bg: '#d81b60', text: '#ffffff' },
          8192: { bg: '#00acc1', text: '#ffffff' },
          16384: { bg: '#3949ab', text: '#ffffff' },
          32768: { bg: '#00897b', text: '#ffffff' },
          65536: { bg: '#c0ca33', text: '#1e293b' }
        }
      },
      cyberpunk: {
        id: 'cyberpunk',
        name: 'Cyberpunk',
        bgGradient: ['#050515', '#1a0033'],
        gridBg: 'rgba(25, 0, 50, 0.7)',
        gridBorder: 'rgba(255, 0, 128, 0.3)',
        shooterColor: '#ff007f',
        blockColors: {
          2: { bg: '#00f0ff', text: '#000000' },
          4: { bg: '#ff007f', text: '#ffffff' },
          8: { bg: '#ffe600', text: '#000000' },
          16: { bg: '#39ff14', text: '#000000' },
          32: { bg: '#bf00ff', text: '#ffffff' },
          64: { bg: '#ff3300', text: '#ffffff' },
          128: { bg: '#00ffff', text: '#000000' },
          256: { bg: '#ff00aa', text: '#ffffff' },
          512: { bg: '#ffff00', text: '#000000' },
          1024: { bg: '#7000ff', text: '#ffffff' },
          2048: { bg: '#ff0055', text: '#ffffff' },
          4096: { bg: '#00ffaa', text: '#000000' },
          8192: { bg: '#ffaa00', text: '#000000' },
          16384: { bg: '#0055ff', text: '#ffffff' },
          32768: { bg: '#ff00cc', text: '#ffffff' },
          65536: { bg: '#00ff55', text: '#000000' }
        }
      },
      space: {
        id: 'space',
        name: 'Space',
        bgGradient: ['#030712', '#0f172a'],
        gridBg: 'rgba(15, 23, 42, 0.8)',
        gridBorder: 'rgba(56, 189, 248, 0.2)',
        shooterColor: '#38bdf8',
        blockColors: {
          2: { bg: '#1e293b', text: '#94a3b8' },
          4: { bg: '#334155', text: '#f8fafc' },
          8: { bg: '#0284c7', text: '#ffffff' },
          16: { bg: '#2563eb', text: '#ffffff' },
          32: { bg: '#4f46e5', text: '#ffffff' },
          64: { bg: '#7c3aed', text: '#ffffff' },
          128: { bg: '#9333ea', text: '#ffffff' },
          256: { bg: '#c026d3', text: '#ffffff' },
          512: { bg: '#db2777', text: '#ffffff' },
          1024: { bg: '#e11d48', text: '#ffffff' },
          2048: { bg: '#f43f5e', text: '#ffffff' },
          4096: { bg: '#06b6d4', text: '#ffffff' },
          8192: { bg: '#0d9488', text: '#ffffff' },
          16384: { bg: '#16a34a', text: '#ffffff' },
          32768: { bg: '#ca8a04', text: '#ffffff' },
          65536: { bg: '#ea580c', text: '#ffffff' }
        }
      },
      neon: {
        id: 'neon',
        name: 'Neon Night',
        bgGradient: ['#0a0a0a', '#171717'],
        gridBg: 'rgba(23, 23, 23, 0.8)',
        gridBorder: 'rgba(57, 255, 20, 0.3)',
        shooterColor: '#39ff14',
        blockColors: {
          2: { bg: '#ff0055', text: '#ffffff' },
          4: { bg: '#00e5ff', text: '#000000' },
          8: { bg: '#ffe600', text: '#000000' },
          16: { bg: '#ff00ff', text: '#ffffff' },
          32: { bg: '#39ff14', text: '#000000' },
          64: { bg: '#ff9900', text: '#000000' },
          128: { bg: '#00ffcc', text: '#000000' },
          256: { bg: '#cc00ff', text: '#ffffff' },
          512: { bg: '#ff3366', text: '#ffffff' },
          1024: { bg: '#33ff33', text: '#000000' },
          2048: { bg: '#ffff33', text: '#000000' },
          4096: { bg: '#33ffff', text: '#000000' },
          8192: { bg: '#ff33ff', text: '#ffffff' },
          16384: { bg: '#ff6600', text: '#ffffff' },
          32768: { bg: '#66ff00', text: '#000000' },
          65536: { bg: '#0066ff', text: '#ffffff' }
        }
      },
      minimal: {
        id: 'minimal',
        name: 'Minimal Dark',
        bgGradient: ['#18181b', '#27272a'],
        gridBg: 'rgba(39, 39, 42, 0.7)',
        gridBorder: 'rgba(255, 255, 255, 0.08)',
        shooterColor: '#a1a1aa',
        blockColors: {
          2: { bg: '#27272a', text: '#e4e4e7' },
          4: { bg: '#3f3f46', text: '#f4f4f5' },
          8: { bg: '#52525b', text: '#ffffff' },
          16: { bg: '#71717a', text: '#ffffff' },
          32: { bg: '#a1a1aa', text: '#18181b' },
          64: { bg: '#d4d4d8', text: '#18181b' },
          128: { bg: '#e4e4e7', text: '#18181b' },
          256: { bg: '#f4f4f5', text: '#18181b' },
          512: { bg: '#ffffff', text: '#18181b' },
          1024: { bg: '#fbbf24', text: '#18181b' },
          2048: { bg: '#f59e0b', text: '#ffffff' },
          4096: { bg: '#d97706', text: '#ffffff' },
          8192: { bg: '#b45309', text: '#ffffff' },
          16384: { bg: '#78350f', text: '#ffffff' },
          32768: { bg: '#451a03', text: '#ffffff' },
          65536: { bg: '#fb7185', text: '#ffffff' }
        }
      },
      candy: {
        id: 'candy',
        name: 'Candy Sweet',
        bgGradient: ['#2e1065', '#581c87'],
        gridBg: 'rgba(88, 28, 135, 0.6)',
        gridBorder: 'rgba(244, 114, 182, 0.3)',
        shooterColor: '#f472b6',
        blockColors: {
          2: { bg: '#fbcfe8', text: '#831843' },
          4: { bg: '#f9a8d4', text: '#831843' },
          8: { bg: '#f472b6', text: '#ffffff' },
          16: { bg: '#ec4899', text: '#ffffff' },
          32: { bg: '#db2777', text: '#ffffff' },
          64: { bg: '#be185d', text: '#ffffff' },
          128: { bg: '#c084fc', text: '#ffffff' },
          256: { bg: '#a855f7', text: '#ffffff' },
          512: { bg: '#9333ea', text: '#ffffff' },
          1024: { bg: '#38bdf8', text: '#ffffff' },
          2048: { bg: '#34d399', text: '#ffffff' },
          4096: { bg: '#fbbf24', text: '#831843' },
          8192: { bg: '#fb7185', text: '#ffffff' },
          16384: { bg: '#e879f9', text: '#ffffff' },
          32768: { bg: '#818cf8', text: '#ffffff' },
          65536: { bg: '#2dd4bf', text: '#ffffff' }
        }
      },
      retro: {
        id: 'retro',
        name: 'Retro Arcade',
        bgGradient: ['#1a0c00', '#331a00'],
        gridBg: 'rgba(51, 26, 0, 0.7)',
        gridBorder: 'rgba(255, 153, 0, 0.3)',
        shooterColor: '#ff9900',
        blockColors: {
          2: { bg: '#ffcc99', text: '#331a00' },
          4: { bg: '#ffb366', text: '#331a00' },
          8: { bg: '#ff9933', text: '#ffffff' },
          16: { bg: '#ff8000', text: '#ffffff' },
          32: { bg: '#e67300', text: '#ffffff' },
          64: { bg: '#cc6600', text: '#ffffff' },
          128: { bg: '#993300', text: '#ffffff' },
          256: { bg: '#cc0000', text: '#ffffff' },
          512: { bg: '#ff0033', text: '#ffffff' },
          1024: { bg: '#ff3399', text: '#ffffff' },
          2048: { bg: '#cc0099', text: '#ffffff' },
          4096: { bg: '#9900cc', text: '#ffffff' },
          8192: { bg: '#6600cc', text: '#ffffff' },
          16384: { bg: '#3300cc', text: '#ffffff' },
          32768: { bg: '#0033cc', text: '#ffffff' },
          65536: { bg: '#0066cc', text: '#ffffff' }
        }
      },
      ocean: {
        id: 'ocean',
        name: 'Ocean Deep',
        bgGradient: ['#041c32', '#04293a'],
        gridBg: 'rgba(4, 41, 58, 0.7)',
        gridBorder: 'rgba(6, 182, 212, 0.3)',
        shooterColor: '#06b6d4',
        blockColors: {
          2: { bg: '#cffaff', text: '#041c32' },
          4: { bg: '#a5f3fc', text: '#041c32' },
          8: { bg: '#67e8f9', text: '#041c32' },
          16: { bg: '#22d3ee', text: '#041c32' },
          32: { bg: '#06b6d4', text: '#ffffff' },
          64: { bg: '#0891b2', text: '#ffffff' },
          128: { bg: '#0e7490', text: '#ffffff' },
          256: { bg: '#155e75', text: '#ffffff' },
          512: { bg: '#164e63', text: '#ffffff' },
          1024: { bg: '#0284c7', text: '#ffffff' },
          2048: { bg: '#0369a1', text: '#ffffff' },
          4096: { bg: '#075985', text: '#ffffff' },
          8192: { bg: '#0c4a6e', text: '#ffffff' },
          16384: { bg: '#3b82f6', text: '#ffffff' },
          32768: { bg: '#1d4ed8', text: '#ffffff' },
          65536: { bg: '#1e40af', text: '#ffffff' }
        }
      },
      forest: {
        id: 'forest',
        name: 'Forest Mist',
        bgGradient: ['#052e16', '#14532d'],
        gridBg: 'rgba(20, 83, 45, 0.7)',
        gridBorder: 'rgba(74, 222, 128, 0.3)',
        shooterColor: '#4ade80',
        blockColors: {
          2: { bg: '#dcfce7', text: '#052e16' },
          4: { bg: '#bbf7d0', text: '#052e16' },
          8: { bg: '#86efac', text: '#052e16' },
          16: { bg: '#4ade80', text: '#052e16' },
          32: { bg: '#22c55e', text: '#ffffff' },
          64: { bg: '#16a34a', text: '#ffffff' },
          128: { bg: '#15803d', text: '#ffffff' },
          256: { bg: '#166534', text: '#ffffff' },
          512: { bg: '#14532d', text: '#ffffff' },
          1024: { bg: '#eab308', text: '#052e16' },
          2048: { bg: '#ca8a04', text: '#ffffff' },
          4096: { bg: '#a16207', text: '#ffffff' },
          8192: { bg: '#854d0e', text: '#ffffff' },
          16384: { bg: '#f97316', text: '#ffffff' },
          32768: { bg: '#ea580c', text: '#ffffff' },
          65536: { bg: '#c2410c', text: '#ffffff' }
        }
      }
    };
  }

  setTheme(themeId) {
    if (this.themes[themeId]) {
      this.currentThemeId = themeId;
      document.documentElement.setAttribute('data-theme', themeId);
      document.body.setAttribute('data-theme', themeId);
      return true;
    }
    return false;
  }

  setDarkMode(isDark) {
    this.isDarkMode = isDark;
    if (isDark) {
      document.documentElement.removeAttribute('data-mode');
      document.body.removeAttribute('data-mode');
    } else {
      document.documentElement.setAttribute('data-mode', 'light');
      document.body.setAttribute('data-mode', 'light');
    }
  }

  getCurrentTheme() {
    return this.themes[this.currentThemeId] || this.themes.classic;
  }

  getBlockStyle(value) {
    const theme = this.getCurrentTheme();
    if (theme.blockColors[value]) {
      return theme.blockColors[value];
    }
    // Fallback formula for arbitrarily large values > 65536
    const hue = (Math.log2(value) * 35) % 360;
    return {
      bg: `hsl(${hue}, 85%, 50%)`,
      text: '#ffffff'
    };
  }
}
