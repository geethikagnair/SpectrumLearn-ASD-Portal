/**
 * FactorialVisualise.jsx  ("/factorial/visualise")
 * ENHANCED: keyboard ← → to change N, Space to play/pause, R to reset,
 * scroll to reveal steps, hover tooltips on bar chart bars,
 * drag the N slider, click arrangement to highlight it,
 * mouse wheel to change N on the steps view,
 * "Watch Me" auto-demo mode.
 */
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useDragControls } from "framer-motion";
import { Play, Pause, RotateCcw, BarChart3, Grid, Layers, Keyboard, ChevronLeft, ChevronRight } from "lucide-react";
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
  "hsl(210,100%,55%)", "hsl(140,70%,45%)", "hsl(45,100%,55%)",
  "hsl(280,70%,60%)", "hsl(0,85%,60%)", "hsl(25,100%,55%)",
  "hsl(175,70%,45%)",
];

const ARRANGEMENTS_3 = [
  ["🔴", "🟢", "🟦"], ["🔴", "🟦", "🟢"],
  ["🟢", "🔴", "🟦"], ["🟢", "🟦", "🔴"],
  ["🟦", "🔴", "🟢"], ["🟦", "🟢", "🔴"],
];

// ── Tooltip component ─────────────────────────────────────────
const Tooltip = ({ visible, children, content }) => (
  <div className="relative inline-block">
    {children}
    <AnimatePresence>
      {visible && (
        <motion.div
          className="absolute -top-12 left-1/2 -translate-x-1/2 bg-foreground text-background px-3 py-1.5 rounded-lg text-xs font-nunito font-bold whitespace-nowrap z-50 pointer-events-none"
          initial={{ opacity: 0, y: 6, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6 }}
        >
          {content}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-foreground" />
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

// ── Step view ─────────────────────────────────────────────────
const StepView = ({ n, currentStep }) => {
  const steps = getSteps(n);
  const visibleSteps = steps.slice(0, currentStep + 1);
  const [hoveredStep, setHoveredStep] = useState(null);

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {visibleSteps.map((step, i) => (
          <motion.div key={i}
            className="flex items-center gap-3 bg-card rounded-2xl p-4 shadow-sm cursor-pointer"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.38 }}
            onMouseEnter={() => setHoveredStep(i)}
            onMouseLeave={() => setHoveredStep(null)}
            whileHover={{ scale: 1.02, boxShadow: "0 6px 24px -4px rgba(0,0,0,0.15)" }}>
            <Tooltip visible={hoveredStep === i} content={`Step ${i + 1}: multiply by ${step.num}`}>
              <motion.div
                className="w-14 h-14 rounded-xl flex items-center justify-center font-bubble text-2xl text-white flex-shrink-0"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
                whileHover={{ scale: 1.2, rotate: 12 }}>
                {step.num}
              </motion.div>
            </Tooltip>
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span className="font-nunito text-sm font-bold text-muted-foreground">× {step.num} = {step.running.toLocaleString()}</span>
                <span className="font-bubble text-sm" style={{ color: COLORS[i % COLORS.length] }}>Step {i + 1}</span>
              </div>
              <div className="h-4 bg-muted rounded-full overflow-hidden">
                <motion.div className="h-full rounded-full"
                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((step.running / factorial(n)) * 100, 100)}%` }}
                  transition={{ duration: 0.7, delay: 0.15 }}
                />
              </div>
            </div>
            <motion.div className="font-bubble text-xl text-foreground w-24 text-right"
              animate={{ scale: [1, 1.15, 1] }} transition={{ delay: 0.25 }}>
              {step.running.toLocaleString()}
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>

      {currentStep >= steps.length - 1 && (
        <motion.div
          className="bg-gradient-to-r from-shape-blue to-shape-purple p-5 rounded-2xl text-center"
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200 }}>
          <p className="font-bubble text-3xl text-white">{n}! = {factorial(n).toLocaleString()} 🎉</p>
        </motion.div>
      )}
    </div>
  );
};

// ── Bar chart view ─────────────────────────────────────────────
const BarView = ({ n }) => {
  const allData = Array.from({ length: n + 1 }, (_, i) => ({ i, val: factorial(i) }));
  const maxVal = factorial(n);
  const [hoveredBar, setHoveredBar] = useState(null);

  const fmt = (v) => {
    if (v >= 1_000_000) return (v / 1_000_000).toFixed(1) + "M";
    if (v >= 1_000) return (v / 1_000).toFixed(1) + "K";
    return String(v);
  };

  return (
    <div className="overflow-x-auto">
      <div className="flex items-end justify-center gap-2 h-64 px-2 min-w-max mx-auto">
        {allData.map(({ i, val }) => (
          <motion.div key={i} className="flex flex-col items-center gap-1"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, type: "spring" }}>
            <AnimatePresence>
              {hoveredBar === i && (
                <motion.div
                  className="bg-foreground text-background px-3 py-1 rounded-lg text-xs font-nunito font-bold whitespace-nowrap mb-1"
                  initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {i}! = {val.toLocaleString()}
                </motion.div>
              )}
            </AnimatePresence>
            {hoveredBar !== i && <span className="font-bubble text-xs text-foreground">{fmt(val)}</span>}
            <motion.div
              className="w-9 md:w-12 rounded-t-xl cursor-pointer relative"
              style={{ backgroundColor: COLORS[i % COLORS.length], minHeight: "12px" }}
              animate={{ height: `${Math.max((val / maxVal) * 210, 12)}px` }}
              transition={{ duration: 0.85, delay: i * 0.08 }}
              onMouseEnter={() => setHoveredBar(i)}
              onMouseLeave={() => setHoveredBar(null)}
              whileHover={{ scaleX: 1.22, filter: "brightness(1.15)" }}
              whileTap={{ scaleY: 0.95 }}
            />
            <span className="font-bubble text-sm text-foreground">{i}!</span>
          </motion.div>
        ))}
      </div>
      <p className="text-center font-nunito text-xs text-muted-foreground mt-3">
        Hover bars for exact values 🖱️
      </p>
    </div>
  );
};

// ── Arrangement view ───────────────────────────────────────────
const ArrangeView = ({ n }) => {
  const [highlighted, setHighlighted] = useState(null);

  if (n !== 3) {
    return (
      <div className="text-center py-10">
        <p className="font-bubble text-2xl text-muted-foreground">
          Set n = 3 to see all {factorial(3)} arrangements of 3 objects! 🎨
        </p>
        <p className="font-nunito text-muted-foreground mt-2">For n = 3, there are 3! = 6 ways to arrange 🔴🟢🟦</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-center font-nunito text-sm text-muted-foreground mb-4">
        Click any arrangement to highlight it! 👆
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {ARRANGEMENTS_3.map((arr, i) => (
          <motion.div key={i}
            className={`bg-card rounded-2xl p-4 text-center shadow-card cursor-pointer transition-all ${
              highlighted === i ? "ring-4 ring-shape-yellow bg-shape-yellow/10" : ""
            }`}
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, type: "spring" }}
            whileHover={{ scale: 1.08, rotate: 2 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setHighlighted(highlighted === i ? null : i)}>
            <p className="text-muted-foreground font-nunito text-sm mb-2">
              Way #{i + 1} {highlighted === i ? "⭐" : ""}
            </p>
            <div className="flex justify-center gap-2 text-3xl">
              {arr.map((emoji, j) => (
                <motion.span key={j}
                  animate={{ y: highlighted === i ? [0, -8, 0] : [0, -4, 0] }}
                  transition={{ duration: highlighted === i ? 0.6 : 1.5, repeat: Infinity, delay: j * 0.12 }}>
                  {emoji}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
        <motion.div
          className="bg-gradient-to-br from-shape-yellow/30 to-shape-orange/30 rounded-2xl p-4 text-center col-span-2 md:col-span-3"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}>
          <p className="font-bubble text-xl text-foreground">Total ways = 3! = 6 🌟</p>
        </motion.div>
      </div>
    </div>
  );
};

// ── Draggable N slider ─────────────────────────────────────────
const NDragger = ({ n, onChange }) => {
  const trackRef = useRef(null);
  const isDragging = useRef(false);

  const computeN = (clientX) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    onChange(Math.round(ratio * 10));
  };

  return (
    <div className="px-4 mb-4">
      <div className="flex items-center gap-3">
        <span className="font-bubble text-lg text-muted-foreground w-6">0</span>
        <div
          ref={trackRef}
          className="flex-1 h-4 bg-muted rounded-full relative cursor-pointer"
          onMouseDown={(e) => { isDragging.current = true; computeN(e.clientX); }}
          onMouseMove={(e) => { if (isDragging.current) computeN(e.clientX); }}
          onMouseUp={() => { isDragging.current = false; }}
          onMouseLeave={() => { isDragging.current = false; }}
          onTouchStart={(e) => computeN(e.touches[0].clientX)}
          onTouchMove={(e) => computeN(e.touches[0].clientX)}>
          {/* Track fill */}
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-shape-blue to-shape-purple"
            animate={{ width: `${(n / 10) * 100}%` }}
            transition={{ type: "spring", stiffness: 200 }}
          />
          {/* Thumb */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-7 h-7 bg-white border-4 border-primary rounded-full shadow-md cursor-grab active:cursor-grabbing"
            animate={{ left: `calc(${(n / 10) * 100}% - 14px)` }}
            transition={{ type: "spring", stiffness: 300 }}
            whileHover={{ scale: 1.3 }}
          />
        </div>
        <span className="font-bubble text-lg text-muted-foreground w-6">10</span>
      </div>
      <p className="text-center font-nunito text-xs text-muted-foreground mt-1">
        Drag to change n • or use ← → keys • or scroll on the visualiser
      </p>
    </div>
  );
};

const FactorialVisualise = () => {
  const [n, setN] = useState(4);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [viewMode, setViewMode] = useState("steps");
  const [intervalId, setIntervalId] = useState(null);
  const [autoDemo, setAutoDemo] = useState(false);
  const [showKeyHint, setShowKeyHint] = useState(false);
  const containerRef = useRef(null);

  const steps = getSteps(n);

  const handleN = useCallback((val) => {
    if (intervalId) clearInterval(intervalId);
    setIsPlaying(false); setCurrentStep(-1); setN(val);
  }, [intervalId]);

  const play = useCallback(() => {
    setCurrentStep(-1); setIsPlaying(true);
    let step = 0;
    const id = setInterval(() => {
      setCurrentStep(step); step++;
      if (step >= getSteps(n).length) { clearInterval(id); setIsPlaying(false); }
    }, 750);
    setIntervalId(id);
  }, [n]);

  const pause = useCallback(() => { if (intervalId) clearInterval(intervalId); setIsPlaying(false); }, [intervalId]);

  const reset = useCallback(() => { if (intervalId) clearInterval(intervalId); setIsPlaying(false); setCurrentStep(-1); }, [intervalId]);

  // ── Keyboard controls ─────────────────────────────────────
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT") return;
      if (e.key === "ArrowRight") { e.preventDefault(); handleN(Math.min(10, n + 1)); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); handleN(Math.max(0, n - 1)); }
      else if (e.key === " ") { e.preventDefault(); isPlaying ? pause() : play(); }
      else if (e.key === "r" || e.key === "R") reset();
      else if (e.key === "1") { reset(); setViewMode("steps"); }
      else if (e.key === "2") { reset(); setViewMode("bar"); }
      else if (e.key === "3") { reset(); setViewMode("arrange"); }
      else if (e.key === "?") setShowKeyHint(v => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n, isPlaying, play, pause, reset, handleN]);

  // ── Mouse-wheel on visualiser changes N ──────────────────
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      if (e.deltaY < 0) handleN(Math.min(10, n + 1));
      else handleN(Math.max(0, n - 1));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [n, handleN]);

  // ── Auto-demo mode ────────────────────────────────────────
  useEffect(() => {
    if (!autoDemo) return;
    let curN = 0;
    const cycle = setInterval(() => {
      curN = (curN + 1) % 11;
      handleN(curN);
      setTimeout(() => {
        let step = 0;
        const s = getSteps(curN);
        const id = setInterval(() => {
          setCurrentStep(step); step++;
          if (step >= s.length) clearInterval(id);
        }, 600);
      }, 300);
    }, 4500);
    return () => clearInterval(cycle);
  }, [autoDemo, handleN]);

  // Show key hint on mount
  useEffect(() => {
    setShowKeyHint(true);
    const t = setTimeout(() => setShowKeyHint(false), 5000);
    return () => clearTimeout(t);
  }, []);

  const views = [
    { id: "steps",   label: "Steps",        icon: Layers,   emoji: "📋", key: "1" },
    { id: "bar",     label: "Bar Chart",    icon: BarChart3, emoji: "📊", key: "2" },
    { id: "arrange", label: "Arrangements", icon: Grid,     emoji: "🎨", key: "3" },
  ];

  return (
    <div className="min-h-screen gradient-sky relative overflow-hidden">
      <FloatingShapes />
      <MathNavigation />

      {/* Keyboard hint */}
      <AnimatePresence>
        {showKeyHint && (
          <motion.div
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-foreground/90 text-background px-5 py-3 rounded-full flex items-center gap-3 shadow-lg"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            <Keyboard size={16} />
            <span className="font-nunito text-xs font-bold">
              ← → to change n • Space play/pause • R reset • 1/2/3 switch view • Scroll on chart
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 pt-28 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h1 className="font-bubble text-4xl md:text-6xl text-center text-foreground mb-2"
            initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            Visualise Factorial! 🔭
          </motion.h1>
          <p className="text-center font-nunito text-xl text-muted-foreground mb-6">
            Watch factorial come alive — scroll the chart or drag the slider to explore!
          </p>

          {/* Controls card */}
          <motion.div className="shape-card bg-card p-6 mb-8"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

            {/* N button row */}
            <div className="flex items-center justify-center gap-2 mb-4 flex-wrap">
              <motion.button onClick={() => handleN(Math.max(0, n - 1))}
                className="w-9 h-9 bg-muted rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}>
                <ChevronLeft size={18} />
              </motion.button>
              <span className="font-bubble text-2xl text-foreground w-10 text-center">n = {n}</span>
              <motion.button onClick={() => handleN(Math.min(10, n + 1))}
                className="w-9 h-9 bg-muted rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}>
                <ChevronRight size={18} />
              </motion.button>

              <div className="flex gap-1.5 ml-2 flex-wrap">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(val => (
                  <motion.button key={val} onClick={() => handleN(val)}
                    className={`w-10 h-10 rounded-xl font-bubble text-lg transition-all ${
                      n === val ? "text-white shadow-bounce" : "bg-muted text-foreground hover:bg-muted/70"
                    }`}
                    style={n === val ? { backgroundColor: COLORS[val % COLORS.length] } : {}}
                    whileHover={{ scale: 1.18, rotate: 4 }} whileTap={{ scale: 0.88 }}>
                    {val}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Drag slider */}
            <NDragger n={n} onChange={handleN} />

            {/* Answer display */}
            <motion.div className="text-center mb-5" key={n}
              initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <span className="font-bubble text-3xl md:text-4xl text-primary">
                {n}! = {factorial(n).toLocaleString()}
              </span>
            </motion.div>

            {/* Playback controls */}
            {viewMode === "steps" && (
              <div className="flex gap-3 justify-center flex-wrap">
                {!isPlaying ? (
                  <motion.button onClick={play}
                    className="bg-shape-green text-white px-6 py-3 rounded-full font-bubble text-lg flex items-center gap-2"
                    whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                    <Play size={20} /> Animate! ▶️ <span className="text-xs opacity-70">[Space]</span>
                  </motion.button>
                ) : (
                  <motion.button onClick={pause}
                    className="bg-shape-orange text-white px-6 py-3 rounded-full font-bubble text-lg flex items-center gap-2"
                    whileHover={{ scale: 1.08 }}>
                    <Pause size={20} /> Pause ⏸ <span className="text-xs opacity-70">[Space]</span>
                  </motion.button>
                )}
                <motion.button onClick={reset}
                  className="bg-muted text-foreground px-6 py-3 rounded-full font-bubble text-lg flex items-center gap-2"
                  whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                  <RotateCcw size={20} /> Reset <span className="text-xs opacity-60">[R]</span>
                </motion.button>
                <motion.button onClick={() => setCurrentStep(steps.length - 1)}
                  className="bg-shape-blue text-white px-6 py-3 rounded-full font-bubble text-lg"
                  whileHover={{ scale: 1.08 }}>
                  Show All ⚡
                </motion.button>
                <motion.button
                  onClick={() => setAutoDemo(v => !v)}
                  className={`px-6 py-3 rounded-full font-bubble text-lg flex items-center gap-2 ${autoDemo ? "bg-shape-purple text-white" : "bg-muted text-foreground"}`}
                  whileHover={{ scale: 1.08 }}>
                  {autoDemo ? "⏹ Stop Demo" : "🎬 Watch Me!"}
                </motion.button>
              </div>
            )}
          </motion.div>

          {/* View tabs */}
          <div className="flex justify-center gap-3 mb-6 flex-wrap">
            {views.map(v => (
              <motion.button key={v.id}
                onClick={() => { reset(); setViewMode(v.id); }}
                className={`px-5 py-3 rounded-full font-bubble text-lg flex items-center gap-2 transition-all ${
                  viewMode === v.id ? "bg-primary text-primary-foreground shadow-bounce" : "bg-card text-foreground hover:bg-card/80"
                }`}
                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}>
                {v.emoji} {v.label}
                <span className={`text-xs opacity-60 ${viewMode === v.id ? "opacity-80" : ""}`}>[{v.key}]</span>
              </motion.button>
            ))}
          </div>

          {/* Visualisation area — scroll to change N */}
          <motion.div ref={containerRef}
            className="shape-card bg-card p-6 md:p-8"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            key={viewMode}>
            <AnimatePresence mode="wait">
              {viewMode === "steps" && (
                <motion.div key="steps" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {currentStep === -1 ? (
                    <div className="text-center py-10">
                      <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2, repeat: Infinity }}
                        className="font-bubble text-2xl text-muted-foreground">
                        Press Animate! or use Space to see {n}! step by step 🎬
                      </motion.div>
                      <p className="font-nunito text-sm text-muted-foreground mt-2">
                        Scroll up/down on this area to change n
                      </p>
                    </div>
                  ) : <StepView n={n} currentStep={currentStep} />}
                </motion.div>
              )}

              {viewMode === "bar" && (
                <motion.div key="bar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h3 className="font-bubble text-2xl text-center text-foreground mb-6">Factorial Growth Chart 📈</h3>
                  <BarView n={n} />
                  <p className="text-center font-nunito text-muted-foreground mt-4">
                    0! to {n}! grows from 1 to {factorial(n).toLocaleString()} 🚀
                  </p>
                </motion.div>
              )}

              {viewMode === "arrange" && (
                <motion.div key="arrange" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h3 className="font-bubble text-2xl text-center text-foreground mb-4">All Ways to Arrange Objects! 🎨</h3>
                  <ArrangeView n={n} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Educational note */}
          <motion.div className="shape-card bg-gradient-to-br from-shape-yellow/20 to-shape-orange/20 p-6 mt-6 text-center"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <p className="font-bubble text-xl text-foreground mb-2">🧠 Did you know?</p>
            <p className="font-nunito text-muted-foreground">
              Factorial grows VERY fast! 10! = 3,628,800 — that's over 3 million! Scientists use factorials
              to count possibilities and solve real-world puzzles! 🌍
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default FactorialVisualise;