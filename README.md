# 🎮 Super Majed Adventure (JavaScript)

A simple 2D platformer game inspired by classic Mario games, built using
vanilla JavaScript with a modular structure.

---

## 🕹️ Game Idea
The player controls a character that can:
- Move left and right
- Jump on platforms
- Collect coins
- Defeat enemies
- Use camel to travel to the next level

The goal is to finish levels while collecting points and avoiding enemies.

---

## ▶️ How to Run
1. Open the project folder
2. Open `index.html` in a modern browser (Chrome / Edge / Firefox)
3. Click **Start Game**

> No libraries or frameworks required

---

## 🛠️ Technologies Used
- HTML5
- CSS3
- JavaScript (ES Modules)

---

## 📂 Project Structure

```text
index.html        // Main HTML file
style.css         // Game styling
assets/           // Images and sprites
js/
 ├─ main.js        // Entry point
 ├─ gameLoop.js    // Game loop
 ├─ update.js      // Game update logic
 ├─ player.js      // Player data
 ├─ state.js       // Game & pause state
 ├─ input.js       // Keyboard handling
 ├─ utils.js       // Helper functions, collision detection
 ├─ ui.js          // Menus and UI logic
 ├─ objects.js     // Platforms, enemies, coins
 ├─ fps.js         // FPS counter / performance tracking
 ├─ constants.js   // Game constants (speed, gravity, sizes, etc.)
 ├─ level.js       // Level data & level loading logic
 ├─ pause.js       // Pause / resume handling
 └─ timer.js       // Game timer / countdown / time tracking
