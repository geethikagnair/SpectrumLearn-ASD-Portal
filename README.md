# Learn Shapes – Autism-Friendly React Application

Learn Shapes is an interactive, child-friendly web application designed especially for autistic children to help them learn basic shapes in a fun, comforting, and engaging manner.  
It includes animations, soft colors, rewards, simple navigation, and learning games — making it easy and enjoyable for kids with sensory needs.

---

## ⭐ Features

### 🎨 Shape Learning Pages
- Each shape has its own animated page.
- Bright visuals with smooth transitions.
- Large UI elements for easy interaction.
- Optional audio pronunciation for shapes.

### 🧩 Shape Matching Game
- Simple drag-and-drop or click-match interaction.
- Builds pattern recognition and memory.
- Provides stars as rewards for correct answers.

### 🎈 Kids-Friendly User Interface
- Clean layout, minimal text.
- Big colorful buttons.
- Gentle background animations.
- Predictable navigation flow.

### 👦 Autism-Friendly Considerations
- Low sensory overload design.
- Repeated patterns to support memory.
- Positive reinforcement (stars, badges).
- No time pressure, reducing stress.

---

## 🏗️ Technology Stack

### **Frontend**
- ReactJS (with Vite)
- TypeScript
- React Router
- TailwindCSS
- ShadCN UI components
- Framer Motion (animations)

### **Backend**
- Node.js  
- Express.js  
- Routes for rewards, shapes, etc.

---

## 📱 Responsiveness

The application is fully responsive across:
- Mobile phones  
- Tablets  
- Desktops  

Responsive methods used:
- CSS Grid & Flexbox  
- Tailwind responsive utilities  
- Scalable UI components  
- Breakpoints for small/medium/large devices  

---

## 🔁 Workflow of the Application

1. **Home Page**
   - Kids choose between Learn Shapes, Play Game, or View Rewards.

2. **Shapes Learning**
   - Displays shapes like circle, triangle, square, etc.
   - Animations highlight the shapes.
   - Optional sound: “This is a circle!”

3. **Shape Game**
   - Child matches shapes to their outlines.
   - Every correct attempt gives a star.
   - Encourages problem-solving and focus.

4. **Rewards System**
   - Stars are collected in a rewards screen.
   - Motivates children to repeat activities.

5. **Not Found Page**
   - Friendly 404 page for incorrect navigation.

---

## 📁 Project Structure
LEARN-SHAPES/
├── backend/                # Express Server (Node.js)
│   ├── controllers/        # Request handling (rewardsController.js)
│   ├── routes/             # API Endpoints (rewards, stars, streak)
│   ├── package.json        # Backend dependencies
│   └── server.js           # Backend entry point
├── public/                 # Static assets (vite.svg)
├── src/                    # Frontend (React + TypeScript)
│   ├── assets/             # Images and SVGs (react.svg)
│   ├── components/         # UI components (layout, shapes, ui, NavLink.tsx)
│   ├── hooks/              # Custom hooks (use-mobile.tsx, use-toast.ts)
│   ├── lib/                # Utility functions (utils.ts)
│   ├── pages/              # App views (Index, LearnShapes, Rewards, ShapeGame, NotFound)
│   ├── App.css             # Main application styles
│   ├── App.tsx             # Routing and global state
│   ├── index.css           # Global base styles
│   └── main.tsx            # React entry point
├── .gitignore              # Files to ignore in Git
├── components.json         # UI component configuration
├── eslint.config.js        # Linting configuration
├── index.html              # Frontend entry HTML
├── package-lock.json       # Locked dependency versions
├── package.json            # Root dependencies and scripts
├── postcss.config.js       # CSS processing configuration
├── README.md               # Project documentation
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.app.json       # TS config for the application
├── tsconfig.json           # Root TypeScript configuration
├── tsconfig.node.json      # TS config for the environment
└── vite.config.ts          # Vite build settings


---

## 🗂️ List of Important Files & Their Purpose

| File / Folder                    | Purpose                         |
|----------------------------------|---------------------------------|
|`index.html`                      | Main HTML template              |
| `/src/App.tsx`                   | App routes + main layout        |
| `/src/main.tsx`                  | App entry point                 |
| `/src/pages/LearnShapes.tsx`     | Displays and teaches shapes     |
| `/src/pages/ShapeGame.tsx`       | Shape matching game             |
| `/src/pages/Rewards.tsx`         | Shows stars/badges              |
| `/src/pages/NotFound.tsx`        | Friendly 404 page               |
| `/src/components/layout/`        | Navigation & animated background|
| `/src/components/shapes/`        | Shape drawings/components       |
| `/src/components/ui/`            | ShadCN UI library components    |
| `/backend/server.js`             | Node server file                |

---

## 🚀 How to Run the Project

### **Frontend**
npm install
npm run dev

### **Backend**
cd backend
npm install
npm start

---

🤝 Contributing

This project can be improved with:
More shapes
Better animations
More mini-games
Voice instructions
Improved rewards system

---

## 🧑‍💻 Author

**Name:** GEETHIKA G NAIR
**Roll No:** CB.SC.U4CSE23616
**Course:** Full Stack Frameworks – Lab Evaluation  
**Project:** Learn Shapes – Autism-Friendly Application
