# 👩‍💻 Developer Guide & Customization

## 1. Adding New Visual Themes

To add a new theme to `ThemeManager.js`:

1. Open `js/utilities/ThemeManager.js`.
2. Insert a new theme definition inside `this.themes`:

```javascript
myCustomTheme: {
  id: 'myCustomTheme',
  name: 'Custom Palette',
  bgGradient: ['#101827', '#1f2937'],
  gridBg: 'rgba(31, 41, 55, 0.7)',
  gridBorder: 'rgba(255, 255, 255, 0.1)',
  shooterColor: '#10b981',
  blockColors: {
    2: { bg: '#e0f2fe', text: '#0369a1' },
    4: { bg: '#bae6fd', text: '#0369a1' },
    // ...
  }
}
```

---

## 2. Creating Custom Powerups

To introduce a new powerup:

1. Add initial count to default save structure in `SaveManager.js`.
2. Add execution method to `PowerupSystem.js`.
3. Add button in `index.html` under `#powerup-bar`.
4. Bind click handler in `UIManager.js`.

---

## 3. Keyboard & Control Mapping

`InputManager.js` maps controls automatically:
- **Left / Right / Mouse / Touch**: Aim shooter cannon trajectory.
- **Space / Up Arrow / Key W / Tap / Click**: Fire current block.
- **Keys 1 to 5**: Activate powerups (`1`: Bomb, `2`: Hammer, `3`: Undo, `4`: Shuffle, `5`: Freeze).
- **Gamepad Axis 0 & Buttons 0/5**: Aim and fire using Xbox / PlayStation controllers.
