# Learn Shapes – Autism-Friendly React Application

**Learn Shapes** is an interactive, child-friendly web application designed especially for autistic children to help them learn basic shapes in a fun, comforting, and engaging manner. It includes animations, soft colors, rewards, simple navigation, and learning games — making it easy and enjoyable for kids with sensory needs.

---

## ⭐ Features

### 🎨 Shape Learning Pages
- Each shape has its own animated page
- Bright visuals with smooth transitions
- Large UI elements for easy interaction
- Optional audio pronunciation for shapes
- 10 different shapes: Circle, Square, Triangle, Rectangle, Star, Heart, Diamond, Oval, Pentagon, Hexagon

### 🧩 Shape Matching Game
- Simple click-to-select interaction
- Builds pattern recognition and memory
- Provides stars as rewards for correct answers
- Real-time feedback with animations
- Streak tracking for continuous learning

### 📊 Progress Tracker (NEW!)
- Set weekly learning goals
- Track milestones and achievements
- Monitor learning statistics
- Priority levels and difficulty ratings
- Target dates and estimated time tracking

### 🎈 Kids-Friendly User Interface
- Clean layout, minimal text
- Big colorful buttons
- Gentle background animations with floating shapes
- Predictable navigation flow
- Celebration confetti for achievements

### 👦 Autism-Friendly Considerations
- Low sensory overload design
- Repeated patterns to support memory
- Positive reinforcement (stars, badges)
- No time pressure, reducing stress
- Consistent color coding and navigation

---

## 🏗️ Technology Stack

### Frontend
- **ReactJS** (with Vite)
- **JavaScript/JSX**
- **React Router** (for navigation)
- **TailwindCSS** (styling)
- **ShadCN UI** components
- **Framer Motion** (animations)
- **Lucide React** (icons)
- **Canvas Confetti** (celebration effects)

### Backend
- **Node.js**
- **Express.js**
- Routes for rewards, stars, streak tracking

### Storage
- **LocalStorage** for persisting:
  - Weekly goals
  - Milestones
  - Learning statistics
  - Star count

---

## 📱 Responsiveness

The application is **fully responsive** across:
- 📱 Mobile phones
- 📱 Tablets
- 💻 Desktops

**Responsive methods used:**
- CSS Grid & Flexbox
- Tailwind responsive utilities (`sm:`, `md:`, `lg:`)
- Scalable UI components
- Breakpoints for small/medium/large devices

---

## 🔁 Workflow of the Application

### 1. **Home Page**
Kids choose between:
- 📚 Learn Shapes
- 🎮 Play Game
- ⭐ View Rewards
- 📊 Track Progress

### 2. **Shapes Learning**
- Displays shapes like circle, triangle, square, etc.
- Animations highlight each shape
- Interactive navigation (next/previous)
- Optional sound: "This is a circle!"
- Shape thumbnails for quick selection

### 3. **Shape Game**
- Child matches shapes to their names
- Every correct attempt gives a star
- Streak counter for motivation
- Score tracking
- Encouraging audio feedback

### 4. **Rewards System**
- Stars are collected in a rewards screen
- Achievement badges unlock at milestones
- Visual progress indicators
- Motivates children to repeat activities

### 5. **Progress Tracker** ⭐ NEW
- Add weekly learning goals
- Set priority levels and difficulty
- Track completion percentage
- Monitor learning milestones
- View weekly statistics

### 6. **Not Found Page**
- Friendly 404 page for incorrect navigation

---

## 📁 Project Structure

```
LEARN-SHAPES/
├── backend/                    # Express Server (Node.js)
│   ├── controllers/            # Request handling
│   │   └── rewardsController.js
│   ├── routes/                 # API Endpoints
│   │   ├── rewards.js
│   │   ├── stars.js
│   │   └── streak.js
│   ├── package.json            # Backend dependencies
│   └── server.js               # Backend entry point
│
├── public/                     # Static assets
│   └── vite.svg
│
├── src/                        # Frontend (React + JavaScript)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.jsx      # Main navigation bar
│   │   │   └── FloatingShapes.jsx  # Background animations
│   │   ├── shapes/
│   │   │   └── ShapeSVG.jsx        # Reusable shape component
│   │   └── ui/                     # ShadCN UI components
│   │
│   ├── hooks/                  # Custom hooks
│   │   ├── use-mobile.jsx
│   │   └── use-toast.js
│   │
│   ├── lib/                    # Utility functions
│   │   └── utils.js
│   │
│   ├── pages/                  # App views
│   │   ├── Index.jsx               # Home page
│   │   ├── LearnShapes.jsx         # Shape learning page
│   │   ├── ShapeGame.jsx           # Shape matching game
│   │   ├── Rewards.jsx             # Rewards & achievements
│   │   ├── ProgressTracker.jsx     # NEW: Goals & milestones (Class Component)
│   │   └── NotFound.jsx            # 404 page
│   │
│   ├── App.css                 # Main application styles
│   ├── App.jsx                 # Routing and global state
│   ├── index.css               # Global base styles (Tailwind)
│   └── main.jsx                # React entry point
│
├── .gitignore                  # Files to ignore in Git
├── components.json             # UI component configuration
├── eslint.config.js            # Linting configuration
├── index.html                  # Frontend entry HTML
├── package.json                # Root dependencies and scripts
├── postcss.config.js           # CSS processing configuration
├── README.md                   # Project documentation
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite build settings
```

---

## 🗂️ List of Important Files & Their Purpose

| File / Folder | Purpose |
|--------------|---------|
| `index.html` | Main HTML template |
| `/src/App.jsx` | App routes + main layout |
| `/src/main.jsx` | App entry point |
| `/src/pages/Index.jsx` | Home page with feature cards |
| `/src/pages/LearnShapes.jsx` | Interactive shape learning with carousel |
| `/src/pages/ShapeGame.jsx` | Shape matching game with scoring |
| `/src/pages/Rewards.jsx` | Star collection and achievements |
| `/src/pages/ProgressTracker.jsx` | **CLASS COMPONENT** - Weekly goals & milestones tracker |
| `/src/pages/NotFound.jsx` | Friendly 404 error page |
| `/src/components/layout/Navigation.jsx` | Top navigation bar with 5 sections |
| `/src/components/layout/FloatingShapes.jsx` | Animated background shapes |
| `/src/components/shapes/ShapeSVG.jsx` | Reusable SVG shape component |
| `/src/components/ui/` | ShadCN UI library components |
| `/src/index.css` | Custom design system with kid-friendly colors |
| `/backend/server.js` | Node.js Express server |
| `/backend/routes/` | API endpoints for rewards system |

---

## 🧩 React Component Types Demonstrated

### ✅ **Function Components**
- `Index.jsx` - Home page
- `LearnShapes.jsx` - Shape carousel
- `ShapeGame.jsx` - Game logic with hooks
- `Rewards.jsx` - Achievement display
- `ShapeSVG.jsx` - Reusable shape renderer
- `Navigation.jsx` - Navigation bar
- `FloatingShapes.jsx` - Background animations

### ✅ **Class Component** 
- `ProgressTracker.jsx` - **Full class component** with:
  - Constructor and state initialization
  - Lifecycle methods (`componentDidMount`, `componentDidUpdate`, `componentWillUnmount`)
  - Event handlers and methods
  - Form handling with multiple input types
  - LocalStorage integration

### ✅ **Stateless Components**
- `ShapeSVG.jsx` - Pure presentational component
- `FloatingShapes.jsx` - No internal state
- `NotFound.jsx` - Simple display component

### ✅ **State Management**
- **Hooks-based** - `useState`, `useEffect`, `useCallback` in function components
- **Class-based** - `this.state` and `this.setState()` in ProgressTracker

### ✅ **Event Handlers**
- Form submissions
- Button clicks
- Input changes
- Checkbox toggles
- Touch/tap interactions

---

## 🎨 Design System

### Color Palette (Kid-Friendly)
```css
/* Shape Colors */
--shape-red: hsl(0 85% 60%)
--shape-orange: hsl(25 100% 55%)
--shape-yellow: hsl(45 100% 55%)
--shape-green: hsl(140 70% 45%)
--shape-blue: hsl(210 100% 55%)
--shape-purple: hsl(280 70% 60%)
--shape-pink: hsl(330 80% 65%)
--shape-teal: hsl(175 70% 45%)
```

### Typography
- **Headings**: Bubblegum Sans (playful, rounded)
- **Body Text**: Nunito (clear, easy to read)

### Animations
- Floating shapes in background
- Bounce-in effects for elements
- Wiggle animations for feedback
- Pulse glow for interactive elements
- Confetti celebrations

---

## 🚀 How to Run the Project

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Frontend Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will run on `http://localhost:5173/`

### Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

The backend will run on `http://localhost:3000/`

---

## 📋 Available Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Index | Home page with feature cards |
| `/learn` | LearnShapes | Interactive shape learning |
| `/game` | ShapeGame | Shape matching game |
| `/rewards` | Rewards | Star collection & achievements |
| `/progress` | ProgressTracker | Weekly goals & milestones |
| `/*` | NotFound | 404 error page |

---

## 🎯 Key Features of Progress Tracker (Class Component)

### Form Input Types
1. **Text Input** - Goal description
2. **Select Dropdown** - Category, Priority, Estimated Time
3. **Date Picker** - Target date
4. **Range Slider** - Difficulty rating (1-5)
5. **Textarea** - Additional notes

### Form Features
- ✅ Form validation
- ✅ Multiple input types
- ✅ Dynamic state management
- ✅ LocalStorage persistence
- ✅ Success feedback
- ✅ Goal completion tracking
- ✅ Progress percentage calculation

### Class Component Concepts
- **Constructor** - State initialization and method binding
- **Lifecycle Methods**:
  - `componentDidMount()` - Load saved data
  - `componentDidUpdate()` - Auto-save changes
  - `componentWillUnmount()` - Cleanup
- **Event Handlers** - Form submission, input changes, deletions
- **State Management** - `this.state` and `this.setState()`
- **Render Method** - Returns JSX

---

## 🔧 API Endpoints (Backend)

### Rewards Routes
```javascript
GET  /api/rewards/stars    // Get total stars
POST /api/rewards/add      // Add a star
```

### Stars Routes
```javascript
GET  /api/stars/           // Get star count
POST /api/stars/add        // Increment stars
```

### Streak Routes
```javascript
GET  /api/streak/          // Get current streak
POST /api/streak/increment // Increment daily streak
```

---

## 🎮 Game Mechanics

### Shape Game Rules
1. A target shape is displayed at the top
2. Choose the correct shape from 4 options
3. Correct answer: +10 points, +1 star, streak continues
4. Wrong answer: Streak resets, encouragement message
5. New question loads automatically after correct answer

### Reward System
- **Stars**: Earned for each correct answer
- **Achievements**: Unlock at milestones (1, 5, 10, 20, 50, 100 stars)
- **Streaks**: Track consecutive correct answers
- **Visual Feedback**: Confetti, animations, sound effects

---

## 🌟 Accessibility Features

### For Autistic Children
- **Predictable Layout** - Consistent navigation
- **Visual Clarity** - High contrast, large buttons
- **Gentle Animations** - Not overwhelming
- **Audio Feedback** - Optional sound support
- **No Time Pressure** - Learn at their own pace
- **Positive Reinforcement** - Stars and celebrations
- **Repetition** - Familiar patterns and structure

---

## 🤝 Contributing

This project can be improved with:
- [ ] More shapes (hexagon, octagon, etc.)
- [ ] Better animations and transitions
- [ ] More mini-games (coloring, sorting)
- [ ] Voice instructions and narration
- [ ] Improved rewards system (badges, certificates)
- [ ] Parent dashboard with analytics
- [ ] Multi-language support
- [ ] Offline mode support

---

## 📝 License

This project is created for educational purposes.

---

## 🧑‍💻 Author

**Name**: GEETHIKA G NAIR  
**Roll No**: CB.SC.U4CSE23616  
**Course**: Full Stack Frameworks – Lab Evaluation  
**Project**: Learn Shapes – Autism-Friendly Application  

---

## 🙏 Acknowledgments

- Designed with love for children with autism
- Built using modern React best practices
- Inspired by inclusive education principles
- Special thanks to the open-source community

---

## 📞 Support

For questions or suggestions, please create an issue in the repository.

---

**Made with ❤️ for children learning shapes!** 🔷🔺⭐