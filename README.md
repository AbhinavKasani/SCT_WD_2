# Chronos | Professional Stopwatch Web Application

A sleek, modern, and high-precision stopwatch web application built with vanilla HTML, CSS, and JavaScript. Featuring a futuristic glassmorphic dark theme, millisecond-level precision, dynamic animations, and native keyboard hotkey support.

This project is built for **SkillCraft Technology Web Development Internship - Task 2**.

## 🚀 Features

### 1. High-Precision Timing Display
- High-fidelity **HH : MM : SS : MS** format.
- Powered by `requestAnimationFrame` and high-resolution timer (`performance.now()`) to ensure lag-free rendering and zero clock drift.
- Dynamic SVG progress ring tracking seconds inside the current minute.

### 2. Full Lap Analysis
- Track laps with ease: clicking **Lap** records the split time (time since the last lap) and cumulative time.
- Chronological lap tracker displaying the latest laps at the top.
- Slide-in entry animations for new lap records.

### 3. Sleek Futuristic UI/UX
- Premium **Glassmorphism design** with saturated backdrop blurs and frosted glass borders.
- Dark cosmic background with glowing animated accent spots.
- Fully **responsive layout** matching Desktop, Tablet, and Mobile screens.
- Interactive controls with subtle button scaling, glow shadows, and feedback indicators.

### 4. Native Keyboard Shortcuts
- ⌨️ **Spacebar**: Toggle Start & Pause
- ⌨️ **L**: Record Lap Split
- ⌨️ **R**: Reset Stopwatch

---

## 🛠️ Technologies Used

- **HTML5**: Structured semantic markup and inline SVG icons.
- **CSS3**: Custom HSL color design system, backdrop filtering, CSS flexbox/grid alignments, keyframe animations, and media queries.
- **JavaScript (ES6)**: State machine-driven architecture, event handling, hotkey bindings, and high-performance animation frames.
- **Google Fonts**:
  - `Outfit` (for typography)
  - `Share Tech Mono` (for layout-stable, monospace numerical displays)

---

## 💻 How To Run

1. Clone or download the project files into a folder.
2. Open the [index.html](file:///Users/kasaniabhinav/intership2/index.html) file directly in your browser of choice.
3. *Alternatively*, run the project using a local dev server:
   ```bash
   npx serve .
   # or
   python3 -m http.server 8080
   ```
4. Access the web page at `http://localhost:8080` (or the port specified by your tool).

---

## 🎓 Internship Task Information

- **Company**: SkillCraft Technology
- **Internship**: Web Development
- **Task 2**: 
  > "Create an interactive and user-friendly stopwatch web application. Implement functions for starting, pausing, and resetting the stopwatch, as well as tracking and displaying lap times."
