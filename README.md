# SpectrumLearn 🌟

> Interactive Learning Portal for Children with Autism Spectrum Disorder (ASD)

SpectrumLearn is a full-stack educational web application featuring **Shape Studio** (geometry learning) and **Factorial Lab** (mathematics 0!-10!). Designed specifically for autistic children with visual-first learning, self-paced progression, and evidence-based autism education principles.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start frontend (http://localhost:8080)
npm run dev

# Start backend (http://localhost:3000)
cd backend
npm install
npm start
```

---

## 📁 Project Structure

```
learn-shapes/
├── backend/
│   ├── controllers/
│   │   └── rewardsController.js
│   ├── routes/
│   │   ├── factorial.js       # 4 API paradigms (sync/callback/promise/stream)
│   │   ├── rewards.js
│   │   ├── stars.js
│   │   └── streak.js          # Day-based streak tracking
│   ├── data/
│   ├── node_modules/
│   ├── package.json
│   └── server.js
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── FloatingShapes.jsx
│   │   │   ├── MathNavigation.jsx      # Factorial Lab navigation
│   │   │   ├── ShapeNavigation.jsx     # Shape Studio navigation
│   │   │   └── Navigation.jsx
│   │   ├── shapes/
│   │   │   └── ShapeSVG.jsx
│   │   └── ui/                         # shadcn/ui components
│   ├── pages/
│   │   ├── FactorialGame.jsx           # MCQ + fill-blank game
│   │   ├── FactorialLanding.jsx        # Factorial Lab home
│   │   ├── FactorialVisualise.jsx      # 3 visualisation modes
│   │   ├── LearnFactorial.jsx          # 11 lessons (0! to 10!)
│   │   ├── LearnShapes.jsx
│   │   ├── NotFound.jsx
│   │   ├── PortalHome.jsx              # Main portal selector (/)
│   │   ├── ProductDescription.jsx      # About page
│   │   ├── ProgressTracker.jsx
│   │   ├── Rewards.jsx
│   │   ├── ShapeGame.jsx
│   │   └── ShapeHome.jsx
│   ├── hooks/
│   ├── lib/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── public/
├── package.json
└── README.md
```

---

## ✨ Features

### Shape Studio 🔷
- Animated shape lessons (Circle, Square, Triangle, Star, Heart, etc.)
- Interactive matching game with instant feedback
- Star rewards and progress tracking

### Factorial Lab 🔢
- **11 Lessons**: Complete 0! through 10! curriculum
- **3 Game Levels**: Easy (0!-5!), Medium (0!-7!), Hard (0!-10!)
- **3 Visualisation Modes**:
  - Step-by-step animation (800ms pacing)
  - Bar chart growth (with K/M notation)
  - Arrangement grid (permutations)
- **Day-Based Streak**: Real calendar tracking with reset on missed days

### Autism-Focused Design ♿
- ✅ Visual-first learning with colour-coded animations
- ✅ Self-paced (no timers, child controls speed)
- ✅ Predictable structure (identical lesson layouts)
- ✅ Multi-sensory (visual + Text-to-Speech audio)
- ✅ Large touch targets (44×44px minimum)
- ✅ Calm aesthetic (soft gradients, rounded corners)

---

## 🛠️ Tech Stack

**Frontend**: React 18, React Router v6, Framer Motion, TailwindCSS, shadcn/ui, Lucide Icons, Canvas Confetti, Web Speech API  
**Backend**: Node.js, Express.js, CORS  
**Dev Tools**: Vite, ESLint

---

## 🎮 Routes

### Main Portals
- `/` — Portal selector
- `/shape` — Shape Studio home
- `/factorial` — Factorial Lab home
- `/about` — Product description

### Shape Studio Routes
- `/learn` — Shape lessons
- `/game` — Shape matching game
- `/rewards` — Star rewards
- `/progress` — Progress tracker

### Factorial Lab Routes
- `/factorial/learn` — 11 factorial lessons
- `/factorial/game` — Factorial game (MCQ + fill-blank)
- `/factorial/visualise` — Visualisation modes

---

## 🔌 API Endpoints

**Base URL**: `http://localhost:3000/api`

### Factorial
```http
GET /factorial/sync/:n        # Synchronous
GET /factorial/callback/:n    # Callback pattern
GET /factorial/promise/:n     # Promise-based
GET /factorial/stream/:n      # NDJSON streaming (150ms chunks)
```

### Streak
```http
GET  /streak/status           # Current streak info
POST /streak/checkin          # Daily checkin (increments or resets)
POST /streak/reset            # Manual reset
```

---

## 🎨 Design Principles

**Visual-First**: Every concept starts with animation before text  
**Working Memory Support**: Step-by-step reveals (one number at a time)  
**Sensory Regulation**: 800ms pacing, calm colours, no sudden movements  
**Predictable Structure**: Consistent layouts reduce navigation overhead  
**Immediate Reinforcement**: Confetti, stars, TTS praise (ABA principles)  
**Self-Regulation**: "Show Tip" and "Show Steps" toggles give child control

---

## 📦 Installation Details

### Prerequisites
- Node.js 18+ 
- npm 9+

### Environment Variables
Create `backend/.env`:
```env
PORT=3000
NODE_ENV=development
```

### Build for Production
```bash
npm run build
```

---

## 🧩 Key Components

### Navigation
- **ShapeNavigation**: Blue theme, shape links, "Factorial Lab" switcher
- **MathNavigation**: Purple theme, maths links, "Shape Studio" switcher

### Algorithms
- **Iterative Factorial**: O(n) time, O(1) space
- **Distractor Generation**: Magnitude-scaled wrong answers for MCQ
- **Day-Based Streak**: YYYY-MM-DD comparison with gap detection
- **Streaming**: 150ms NDJSON chunks aligned to frontend animation

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

**Guidelines**: Follow ESLint config, maintain WCAG 2.1 AA standards, keep 44×44px minimum touch targets.

---

## 📄 License

MIT License - See LICENSE file for details.

---

## 🙏 Acknowledgments

**Research-Informed Design**: Stanford HCIL Autism & Technology Lab, MIT Media Lab Personal Robots Group, UCSB Koegel Autism Center, Yale Child Study Center, Carnegie Mellon HCII

**Similar Products**: Khan Academy Kids, ST Math, Todo Math, Prodigy Math

---

## 🧑‍💻 Author

**Name**: GEETHIKA G NAIR  
**Roll No**: CB.SC.U4CSE23616  
**Course**: Full Stack Frameworks – Lab Evaluation  
**Project**: SpectrumLearn 

---

<div align="center">

**Built with 💜 for children with Autism Spectrum Disorder**

[Report Bug](https://github.com/geethikagnair/SpectrumLearn-ASD-Portal/issues) · [Request Feature](https://github.com/geethikagnair/SpectrumLearn-ASD-Portal/issues)

</div>
