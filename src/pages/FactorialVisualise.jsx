import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, BarChart3, Grid, Layers } from "lucide-react";
import MathNavigation from "../components/layout/MathNavigation";
import FloatingShapes from "../components/layout/FloatingShapes";

function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function getSteps(n) {
  if (n === 0) return [{ num: 0, running: 1 }];
  const steps = [];
  let running = 1;
  for (let i = 1; i <= n; i++) {
    running *= i;
    steps.push({ num: i, running });
  }
  return steps;
}

const COLORS = [
  "hsl(210,100%,55%)",
  "hsl(140,70%,45%)",
  "hsl(45,100%,55%)",
  "hsl(280,70%,60%)",
  "hsl(0,85%,60%)",
  "hsl(25,100%,55%)",
  "hsl(175,70%,45%)",
];

const ARRANGEMENTS_3 = [
  ["🔴", "🟢", "🟦"],
  ["🔴", "🟦", "🟢"],
  ["🟢", "🔴", "🟦"],
  ["🟢", "🟦", "🔴"],
  ["🟦", "🔴", "🟢"],
  ["🟦", "🟢", "🔴"],
];

// View 1: Step-by-step multiplication
const StepView = ({ n, currentStep }) => {
  const steps = getSteps(n);
  const visibleSteps = steps.slice(0, currentStep + 1);

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {visibleSteps.map((step, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-3 bg-card rounded-2xl p-4 shadow-sm"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Number block */}
            <motion.div
              className="w-14 h-14 rounded-xl flex items-center justify-center font-bubble text-2xl text-white flex-shrink-0"
              style={{ backgroundColor: COLORS[i % COLORS.length] }}
              whileHover={{ scale: 1.15, rotate: 10 }}
            >
              {step.num}
            </motion.div>

            {/* Progress bar */}
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span className="font-nunito text-sm font-bold text-muted-foreground">
                  × {step.num} = {step.running}
                </span>
                <span className="font-bubble text-sm" style={{ color: COLORS[i % COLORS.length] }}>
                  Step {i + 1}
                </span>
              </div>
              <div className="h-4 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((step.running / factorial(n)) * 100, 100)}%` }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                />
              </div>
            </div>

            {/* Running total */}
            <motion.div
              className="font-bubble text-2xl text-foreground w-20 text-right"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ delay: 0.3 }}
            >
              {step.running}
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Final answer */}
      {currentStep >= steps.length - 1 && (
        <motion.div
          className="bg-gradient-to-r from-shape-blue to-shape-purple p-5 rounded-2xl text-center"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <p className="font-bubble text-3xl text-white">
            {n}! = {factorial(n).toLocaleString()} 🎉
          </p>
        </motion.div>
      )}
    </div>
  );
};

// View 2: Bar chart visualisation
const BarView = ({ n }) => {
  const allData = Array.from({ length: n + 1 }, (_, i) => ({ i, val: factorial(i) }));
  const maxVal = factorial(n);

  // Format large numbers compactly
  const fmt = (v) => {
    if (v >= 1_000_000) return (v / 1_000_000).toFixed(1) + "M";
    if (v >= 1_000)     return (v / 1_000).toFixed(1) + "K";
    return String(v);
  };

  return (
    <div className="overflow-x-auto">
      <div className="flex items-end justify-center gap-2 h-64 px-2 min-w-max mx-auto">
        {allData.map(({ i, val }) => (
          <motion.div
            key={i}
            className="flex flex-col items-center gap-1"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, type: "spring" }}
          >
            <span className="font-bubble text-xs text-foreground">{fmt(val)}</span>
            <motion.div
              className="w-8 md:w-11 rounded-t-xl cursor-pointer"
              style={{ backgroundColor: COLORS[i % COLORS.length], minHeight: "12px" }}
              animate={{ height: `${Math.max((val / maxVal) * 210, 12)}px` }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              whileHover={{ scaleX: 1.18 }}
            />
            <span className="font-bubble text-sm text-foreground">{i}!</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// View 3: Arrangement visualisation (for n=3)
const ArrangeView = ({ n }) => {
  if (n !== 3) {
    return (
      <div className="text-center py-10">
        <p className="font-bubble text-2xl text-muted-foreground">
          Set n = 3 to see all {factorial(3)} arrangements of 3 objects! 🎨
        </p>
        <p className="font-nunito text-muted-foreground mt-2">
          For n = 3, there are 3! = 6 ways to arrange 🔴🟢🟦
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {ARRANGEMENTS_3.map((arr, i) => (
        <motion.div
          key={i}
          className="bg-card rounded-2xl p-4 text-center shadow-card"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.12, type: "spring" }}
          whileHover={{ scale: 1.06, rotate: 2 }}
        >
          <p className="text-muted-foreground font-nunito text-sm mb-2">Way #{i + 1}</p>
          <div className="flex justify-center gap-2 text-3xl">
            {arr.map((emoji, j) => (
              <motion.span
                key={j}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 + j * 0.1 }}
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </motion.div>
      ))}
      <motion.div
        className="bg-gradient-to-br from-shape-yellow/30 to-shape-orange/30 rounded-2xl p-4 text-center col-span-2 md:col-span-3"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <p className="font-bubble text-xl text-foreground">Total ways = 3! = 6 🌟</p>
      </motion.div>
    </div>
  );
};

const FactorialVisualise = () => {
  const [n, setN] = useState(4);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [viewMode, setViewMode] = useState("steps"); // steps | bar | arrange
  const [intervalId, setIntervalId] = useState(null);

  const steps = getSteps(n);

  const play = () => {
    setCurrentStep(-1);
    setIsPlaying(true);
    let step = 0;
    const id = setInterval(() => {
      setCurrentStep(step);
      step++;
      if (step >= steps.length) {
        clearInterval(id);
        setIsPlaying(false);
      }
    }, 800);
    setIntervalId(id);
  };

  const pause = () => {
    if (intervalId) clearInterval(intervalId);
    setIsPlaying(false);
  };

  const reset = () => {
    if (intervalId) clearInterval(intervalId);
    setIsPlaying(false);
    setCurrentStep(-1);
  };

  const handleN = (val) => {
    reset();
    setN(val);
  };

  const views = [
    { id: "steps", label: "Steps", icon: Layers, emoji: "📋" },
    { id: "bar", label: "Bar Chart", icon: BarChart3, emoji: "📊" },
    { id: "arrange", label: "Arrangements", icon: Grid, emoji: "🎨" },
  ];

  return (
    <div className="min-h-screen gradient-sky relative overflow-hidden">
      <FloatingShapes />
      <MathNavigation />

      <main className="relative z-10 pt-28 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            className="font-bubble text-4xl md:text-6xl text-center text-foreground mb-4"
            initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          >
            Visualise Factorial! 🔭
          </motion.h1>
          <p className="text-center font-nunito text-xl text-muted-foreground mb-8">
            Watch factorial come alive with animations and charts!
          </p>

          {/* Controls */}
          <motion.div
            className="shape-card bg-card p-6 mb-8"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          >
            {/* N selector */}
            <div className="flex items-center justify-center gap-4 mb-6 flex-wrap">
              <span className="font-bubble text-2xl text-foreground">n =</span>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(val => (
                <motion.button
                  key={val}
                  onClick={() => handleN(val)}
                  className={`w-12 h-12 rounded-xl font-bubble text-xl transition-all ${
                    n === val
                      ? "text-white shadow-bounce"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                  style={n === val ? { backgroundColor: COLORS[val % COLORS.length] } : {}}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {val}
                </motion.button>
              ))}
            </div>

            {/* Answer display */}
            <motion.div
              className="text-center mb-6"
              key={n}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <span className="font-bubble text-3xl md:text-4xl text-primary">
                {n}! = {factorial(n).toLocaleString()}
              </span>
            </motion.div>

            {/* Play controls (only for steps view) */}
            {viewMode === "steps" && (
              <div className="flex gap-3 justify-center flex-wrap">
                {!isPlaying ? (
                  <motion.button onClick={play}
                    className="bg-shape-green text-white px-6 py-3 rounded-full font-bubble text-lg flex items-center gap-2"
                    whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                    <Play size={20} /> Animate! ▶️
                  </motion.button>
                ) : (
                  <motion.button onClick={pause}
                    className="bg-shape-orange text-white px-6 py-3 rounded-full font-bubble text-lg flex items-center gap-2"
                    whileHover={{ scale: 1.08 }}>
                    <Pause size={20} /> Pause ⏸
                  </motion.button>
                )}
                <motion.button onClick={reset}
                  className="bg-muted text-foreground px-6 py-3 rounded-full font-bubble text-lg flex items-center gap-2"
                  whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                  <RotateCcw size={20} /> Reset 🔄
                </motion.button>
                <motion.button
                  onClick={() => setCurrentStep(steps.length - 1)}
                  className="bg-shape-blue text-white px-6 py-3 rounded-full font-bubble text-lg"
                  whileHover={{ scale: 1.08 }}>
                  Show All ⚡
                </motion.button>
              </div>
            )}
          </motion.div>

          {/* View Mode Tabs */}
          <div className="flex justify-center gap-3 mb-6 flex-wrap">
            {views.map(v => (
              <motion.button
                key={v.id}
                onClick={() => { reset(); setViewMode(v.id); }}
                className={`px-5 py-3 rounded-full font-bubble text-lg flex items-center gap-2 transition-all ${
                  viewMode === v.id ? "bg-primary text-primary-foreground shadow-bounce" : "bg-card text-foreground hover:bg-card/80"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                {v.emoji} {v.label}
              </motion.button>
            ))}
          </div>

          {/* Visualisation Area */}
          <motion.div
            className="shape-card bg-card p-6 md:p-8"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            key={viewMode}
          >
            <AnimatePresence mode="wait">
              {viewMode === "steps" && (
                <motion.div key="steps" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {currentStep === -1 ? (
                    <div className="text-center py-10">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="font-bubble text-3xl text-muted-foreground"
                      >
                        Press Animate! to see {n}! step by step 🎬
                      </motion.div>
                    </div>
                  ) : (
                    <StepView n={n} currentStep={currentStep} />
                  )}
                </motion.div>
              )}

              {viewMode === "bar" && (
                <motion.div key="bar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h3 className="font-bubble text-2xl text-center text-foreground mb-6">
                    Factorial Growth Chart 📈
                  </h3>
                  <BarView n={n} />
                  <p className="text-center font-nunito text-muted-foreground mt-4">
                    Notice how fast factorial grows! 0! to {n}! goes from 1 to {factorial(n).toLocaleString()} 🚀
                  </p>
                </motion.div>
              )}

              {viewMode === "arrange" && (
                <motion.div key="arrange" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h3 className="font-bubble text-2xl text-center text-foreground mb-4">
                    All Ways to Arrange Objects! 🎨
                  </h3>
                  <ArrangeView n={n} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Educational note */}
          <motion.div
            className="shape-card bg-gradient-to-br from-shape-yellow/20 to-shape-orange/20 p-6 mt-6 text-center"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          >
            <p className="font-bubble text-xl text-foreground mb-2">🧠 Did you know?</p>
            <p className="font-nunito text-muted-foreground">
              Factorial grows VERY fast! 10! = 3,628,800 — that's over 3 million! 
              Scientists use factorials to count possibilities and solve real-world puzzles! 🌍
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default FactorialVisualise;