# 🚀 Station Ordering AI Dashboard

**A futuristic cinematic AI mission control dashboard** built with React + Vite + Tailwind CSS + Framer Motion.

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 🏗️ Build for Production

```bash
npm run build
npm run preview
```

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `react` + `react-dom` | Core UI framework |
| `vite` | Ultra-fast dev server & bundler |
| `tailwindcss` | Utility-first CSS |
| `framer-motion` | Production-grade animations |
| `react-router-dom` | Client-side routing (Level 1 → Level 2) |
| `lucide-react` | Icon system |
| `autoprefixer` + `postcss` | CSS processing pipeline |

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI primitives (GlowButton, SolTitle, SectionHeader, TerminalHeader)
│   ├── hero/            # HeroSection with particles, badge, animated title
│   ├── effects/         # CustomCursor, MouseGlow, CyberGrid, OrbBackground, FloatingParticles, MatrixCanvas, LoadingScreen
│   ├── charts/          # BarChart, StatBars
│   ├── solution/        # SolutionPanel, AsciiGrid, MergeSortViz, SortVisualization, InversionPanel, StepTracker, TerminalLog, NextLevelSection
│   ├── problem/         # ProblemSection
│   ├── transitions/     # GlitchOverlay
│   └── layout/          # Navbar, Footer
├── pages/
│   ├── LevelOne.jsx     # Main level 1 page (/)
│   └── LevelTwo.jsx     # Level 2 dependency matrix (/level-2)
├── hooks/
│   ├── useMousePosition.js   # Smooth cursor tracking with RAF
│   ├── useCounter.js         # Animated number counter
│   ├── useIntersectionObserver.js  # Scroll-based reveal
│   ├── useLoader.js          # Loading screen progress logic
│   └── useMatrixRain.js      # Canvas matrix rain effect
├── context/
│   └── SolutionContext.jsx   # Solution reveal state management
├── routes/
│   └── AppRouter.jsx         # AnimatePresence page transitions
├── data/
│   └── stationData.js        # All station data, ASCII values, merge levels, terminal lines
├── styles/
│   └── globals.css           # Tailwind base + custom utility classes
├── App.jsx                   # Root: global effects + router
└── main.jsx                  # React entry point
```

---

## 🎨 Features

- **Loading Screen** — Animated spinner with live progress percentage
- **Custom Cursor** — Dot + lagging ring cursor system
- **Mouse Glow** — Radial gradient follows pointer
- **Cyber Grid** — Persistent background grid
- **Orb Background** — Three floating blur orbs
- **Floating Particles** — 60 colored particles rising through hero
- **Animated Navbar** — Slides in from top, active underline on hover
- **Hero Section** — Staggered Framer Motion reveals, level badge, group badge
- **Problem Section** — Glass panel, station chips, task list, inversion formula, clue box
- **Solution Panel** — Revealed on button click with full animated sequence:
  - Step Tracker (5 nodes that activate in sequence)
  - Terminal Log (line-by-line output)
  - ASCII Conversion Grid (14 station cards)
  - Bar Chart (animated height transitions)
  - Sort Visualization (original vs sorted chips)
  - Merge Sort Visualization (9 levels of divide & conquer)
  - Stat Bars (horizontal progress bars for sorted values)
  - Inversion Counter (animated count to 25)
- **Matrix Rain** — Canvas-based on Next Level button click
- **Glitch Overlay** — Animated transition before routing to Level 2
- **Level 2 Page** — Full dependency matrix with animated nodes and edges
- **Framer Motion** — Page transitions, stagger reveals, whileHover effects throughout

---

## 🎮 Routing

| Path | Page |
|---|---|
| `/` | Level 1 — Station Ordering & Disorder Analysis |
| `/level-2` | Level 2 — Dependency Matrix Analysis |

The **NEXT LEVEL** button triggers:
1. Matrix rain canvas overlay
2. Glitch transition animation
3. React Router navigation to `/level-2`

---

## 🖥️ Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** with custom keyframes
- **Framer Motion 11**
- **React Router DOM 6**
- **Lucide React**
- Google Fonts: Orbitron, Space Grotesk, Exo 2

---

## 🎨 Design System

| Token | Value |
|---|---|
| `--bg` | `#050816` |
| `--cyan` | `#00F5FF` |
| `--purple` | `#7B2FF7` |
| `--pink` | `#FF4D9D` |
| `--blue` | `#00D9FF` |
| `--gold` | `#FFD700` |
| `--green` | `#00FF88` |
