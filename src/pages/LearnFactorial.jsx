/**
 * LearnFactorial.jsx  ("/factorial/learn")
 * ENHANCED: keyboard arrows, swipe gestures, mouse-trail sparkles,
 * scroll-progress bar, double-click to highlight, right-click context hint,
 * idle detection, shake animation on wrong swipe direction.
 */
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Volume2, ChevronLeft, ChevronRight, Lightbulb, Star, Keyboard } from "lucide-react";
import MathNavigation from "../components/layout/MathNavigation";
import FloatingShapes from "../components/layout/FloatingShapes";

// ─── Lesson data ───────────────────────────────────────────────
const lessons = [
  {
    id: 0, title: "Zero Factorial — The Magic One!",
    emoji: "🎩", color: "hsl(280,70%,60%)",
    content: "Here's a magical rule: 0! = 1. Zero factorial equals ONE! This is a special rule in maths that even confuses adults!",
    example: "0! = 1   (special rule!)",
    steps: [], magic: true,
    funFact: "0! = 1 because there is exactly ONE way to arrange ZERO objects — doing nothing at all!",
    tip: "Just memorise it: 0! is always 1. It's a maths superpower!"
  },
  {
    id: 1, title: "1! — Super Simple!",
    emoji: "☝️", color: "hsl(140,70%,45%)",
    content: "1 factorial is easy! 1! = 1 because there is only ONE number — the number 1 itself.",
    example: "1! = 1",
    steps: [1],
    funFact: "With only 1 toy, there is just 1! = 1 way to arrange it. It sits where it sits!",
    tip: "1! = 1. The easiest factorial of all — just the number 1!"
  },
  {
    id: 2, title: "2! — Two Ways!",
    emoji: "✌️", color: "hsl(210,100%,55%)",
    content: "2 factorial means 2 × 1 = 2. If you have 2 toys — a car and a ball — you can put the car first or the ball first. That's 2 ways!",
    example: "2! = 2 × 1 = 2",
    steps: [2, 1],
    funFact: "With 2 toys, there are 2! = 2 arrangements: Car-Ball or Ball-Car!",
    tip: "2! = 2. Two friends swapping seats — two ways!"
  },
  {
    id: 3, title: "3! — Six Arrangements!",
    emoji: "🔺", color: "hsl(45,100%,55%)",
    content: "3 factorial means 3 × 2 × 1 = 6. Imagine you have 3 coloured balls — red, blue, green. How many orders can you place them in? Six!",
    example: "3! = 3 × 2 × 1 = 6",
    steps: [3, 2, 1],
    funFact: "RGB, RBG, GRB, GBR, BRG, BGR — all 6 arrangements! Count them!",
    tip: "3! = 6. A triangle has 3 sides, and 3! makes 6 — count on your fingers!"
  },
  {
    id: 4, title: "4! — Twenty Four!",
    emoji: "🟦", color: "hsl(0,85%,60%)",
    content: "4 factorial grows quickly! 4 × 3 × 2 × 1 = 24. Did you know a day has 24 hours? And 4! = 24!",
    example: "4! = 4 × 3 × 2 × 1 = 24",
    steps: [4, 3, 2, 1],
    funFact: "A day has 24 hours and 4! = 24. That's a fun way to remember it!",
    tip: "4! = 24. Think: 4 friends choosing seats in a row."
  },
  {
    id: 5, title: "5! — The Famous 120!",
    emoji: "⭐", color: "hsl(25,100%,55%)",
    content: "5! is very famous in maths! 5 × 4 × 3 × 2 × 1 = 120. This comes up in probability and combinations all the time!",
    example: "5! = 5 × 4 × 3 × 2 × 1 = 120",
    steps: [5, 4, 3, 2, 1],
    funFact: "5 friends standing in a line can be arranged in 5! = 120 different orders!",
    tip: "5! = 120. Five fingers, one hundred and twenty possibilities!"
  },
  {
    id: 6, title: "6! — Seven Hundred Twenty!",
    emoji: "💎", color: "hsl(175,70%,45%)",
    content: "6 factorial = 720. That's more than the number of minutes in 12 hours! Factorial grows VERY fast.",
    example: "6! = 6 × 5 × 4 × 3 × 2 × 1 = 720",
    steps: [6, 5, 4, 3, 2, 1],
    funFact: "720 minutes = 12 hours. And 6! = 720. Your day is a factorial!",
    tip: "6! = 720. Remember: 6 × 5! = 6 × 120 = 720."
  },
  {
    id: 7, title: "7! — Five Thousand Forty!",
    emoji: "🏆", color: "hsl(330,80%,65%)",
    content: "7! = 5,040. The ancient Greek philosopher Plato wrote about 5,040 being a perfect number for a city's population!",
    example: "7! = 7 × 6 × 5 × 4 × 3 × 2 × 1 = 5,040",
    steps: [7, 6, 5, 4, 3, 2, 1],
    funFact: "Plato said a city of 5,040 people (= 7!) was the perfect size for good governance!",
    tip: "7! = 5,040. Seven is lucky — and its factorial is historically famous!"
  },
  {
    id: 8, title: "8! — Forty Thousand!",
    emoji: "🌈", color: "hsl(200,80%,50%)",
    content: "8! = 40,320. That's bigger than the population of many small towns! Factorial grows so quickly it's hard to imagine.",
    example: "8! = 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1 = 40,320",
    steps: [8, 7, 6, 5, 4, 3, 2, 1],
    funFact: "A standard 8-piece chess piece set can be arranged in 8! = 40,320 different orders!",
    tip: "8! = 40,320. Think: 8 × 7! = 8 × 5,040 = 40,320."
  },
  {
    id: 9, title: "9! — Over Three Hundred Thousand!",
    emoji: "🤯", color: "hsl(50,90%,50%)",
    content: "9! = 362,880. Nearly four hundred thousand! This shows how explosively factorial grows with each step.",
    example: "9! = 9 × 8 × 7 × ... × 1 = 362,880",
    steps: [9, 8, 7, 6, 5, 4, 3, 2, 1],
    funFact: "There are 9! = 362,880 ways to arrange 9 different books on a shelf!",
    tip: "9! = 362,880. Think: 9 × 8! = 9 × 40,320 = 362,880."
  },
  {
    id: 10, title: "10! — Over Three Million!",
    emoji: "🔥", color: "hsl(0,85%,60%)",
    content: "10! = 3,628,800. That's over THREE MILLION! From 0 to 10, factorial has grown from 1 to over 3 million. Incredible!",
    example: "10! = 10 × 9 × 8 × ... × 1 = 3,628,800",
    steps: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
    funFact: "A standard deck of 52 cards can be shuffled in 52! ways — a number larger than atoms in the observable universe!",
    tip: "10! = 3,628,800. Think: 10 × 9! = 10 × 362,880 = 3,628,800."
  }
];

const BLOCK_COLORS = [
  "hsl(210,100%,55%)", "hsl(140,70%,45%)", "hsl(45,100%,55%)",
  "hsl(280,70%,60%)", "hsl(0,85%,60%)", "hsl(25,100%,55%)",
  "hsl(175,70%,45%)", "hsl(330,80%,65%)", "hsl(200,80%,50%)",
  "hsl(50,90%,50%)"
];

function factorial(n) {
  if (n === 0) return 1;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

// ─── Mouse-trail sparkle ───────────────────────────────────────
const Sparkle = ({ x, y, color }) => (
  <motion.div
    className="fixed pointer-events-none z-50 rounded-full"
    style={{ left: x - 6, top: y - 6, width: 12, height: 12, backgroundColor: color }}
    initial={{ scale: 1, opacity: 0.9 }}
    animate={{ scale: 0, opacity: 0, y: -20 }}
    transition={{ duration: 0.55 }}
  />
);

// ─── Multiply blocks visual ────────────────────────────────────
const MultiplyVisual = ({ steps, color, n }) => {
  const result = factorial(n);
  const displaySteps = steps.length > 6
    ? [...steps.slice(0, 3), "...", ...steps.slice(-2)]
    : steps;

  return (
    <div className="flex items-center justify-center flex-wrap gap-2 mt-4">
      {displaySteps.map((num, i) => (
        <motion.div key={i} className="flex items-center gap-1.5"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: (typeof num === "number" ? i : 0) * 0.1, type: "spring" }}>
          {typeof num === "number" ? (
            <motion.div
              className="w-12 h-12 rounded-xl flex items-center justify-center font-bubble text-xl text-white shadow-md cursor-pointer select-none"
              style={{ backgroundColor: BLOCK_COLORS[i % BLOCK_COLORS.length] }}
              whileHover={{ scale: 1.3, rotate: 15, boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }}
              whileTap={{ scale: 0.85 }}
            >
              {num}
            </motion.div>
          ) : (
            <span className="font-bubble text-2xl text-muted-foreground px-1">...</span>
          )}
          {i < displaySteps.length - 1 && typeof num === "number" && typeof displaySteps[i + 1] === "number" && (
            <span className="font-bold text-xl text-muted-foreground">×</span>
          )}
          {typeof num === "number" && typeof displaySteps[i + 1] === "string" && (
            <span className="font-bold text-xl text-muted-foreground">×</span>
          )}
        </motion.div>
      ))}
      <span className="font-bubble text-2xl text-muted-foreground mx-1">=</span>
      <motion.div
        className="px-4 py-2 rounded-xl font-bubble text-2xl text-white shadow-md"
        style={{ backgroundColor: color }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        {result.toLocaleString()}
      </motion.div>
    </div>
  );
};

const MagicVisual = () => (
  <div className="flex justify-center gap-4 mt-4">
    {["✨", "🎩", "0!", "=", "1", "✨"].map((s, i) => (
      <motion.div key={i}
        className="font-bubble text-3xl"
        animate={{ y: [0, -10, 0], rotate: i % 2 === 0 ? [0, 10, 0] : [0, -10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}>
        {s}
      </motion.div>
    ))}
  </div>
);

// ─── Scroll progress bar ───────────────────────────────────────
const ScrollProgressBar = ({ current, total }) => {
  const pct = total > 1 ? (current / (total - 1)) * 100 : 0;
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-1.5 bg-muted/50">
      <motion.div
        className="h-full bg-gradient-to-r from-shape-blue via-shape-purple to-shape-pink"
        animate={{ width: `${pct}%` }}
        transition={{ type: "spring", stiffness: 80 }}
      />
    </div>
  );
};

// ─── Keyboard hint toast ───────────────────────────────────────
const KeyHint = ({ visible }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-foreground/90 text-background px-6 py-3 rounded-full flex items-center gap-3 shadow-lg"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
      >
        <Keyboard size={18} />
        <span className="font-nunito text-sm font-bold">
          ← → arrow keys to navigate • Space to hear • T for tip
        </span>
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── Idle nudge ────────────────────────────────────────────────
const IdleNudge = ({ visible }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        className="fixed bottom-24 right-6 z-50 bg-shape-yellow/90 text-foreground px-4 py-3 rounded-2xl shadow-lg max-w-xs"
        initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }}
      >
        <p className="font-bubble text-base">👀 Swipe or use arrow keys to explore more lessons!</p>
      </motion.div>
    )}
  </AnimatePresence>
);

const LearnFactorial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [showTip, setShowTip] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [showKeyHint, setShowKeyHint] = useState(false);
  const [showIdleNudge, setShowIdleNudge] = useState(false);
  const [highlighted, setHighlighted] = useState(false); // double-click highlight
  const [shakeCard, setShakeCard] = useState(false);
  const [contextMsg, setContextMsg] = useState(null);

  const lesson = lessons[currentIndex];
  const sparkleColors = ["hsl(45,100%,55%)", "hsl(280,70%,60%)", "hsl(210,100%,55%)", "hsl(140,70%,45%)", "hsl(0,85%,60%)"];
  const sparkleIdRef = useRef(0);
  const idleTimerRef = useRef(null);
  const lastActivityRef = useRef(Date.now());

  // ── Swipe / drag state ─────────────────────────────────────
  const dragX = useMotionValue(0);
  const cardOpacity = useTransform(dragX, [-150, 0, 150], [0.4, 1, 0.4]);
  const cardRotate = useTransform(dragX, [-150, 0, 150], [-8, 0, 8]);

  const resetIdle = useCallback(() => {
    lastActivityRef.current = Date.now();
    setShowIdleNudge(false);
    clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => setShowIdleNudge(true), 12000);
  }, []);

  // ── Navigation helpers ─────────────────────────────────────
  const goNext = useCallback(() => {
    if (currentIndex < lessons.length - 1) {
      setDirection(1); setCurrentIndex(i => i + 1); setShowTip(false); setHighlighted(false);
    } else {
      // Shake — already at last
      setShakeCard(true); setTimeout(() => setShakeCard(false), 500);
    }
    resetIdle();
  }, [currentIndex, resetIdle]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1); setCurrentIndex(i => i - 1); setShowTip(false); setHighlighted(false);
    } else {
      setShakeCard(true); setTimeout(() => setShakeCard(false), 500);
    }
    resetIdle();
  }, [currentIndex, resetIdle]);

  // ── Keyboard events ────────────────────────────────────────
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      resetIdle();
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); goNext(); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); goPrev(); }
      else if (e.key === " ") { e.preventDefault(); speak(); }
      else if (e.key === "t" || e.key === "T") { setShowTip(s => !s); }
      else if (e.key === "?") { setShowKeyHint(v => !v); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, resetIdle]);

  // ── Idle timer ─────────────────────────────────────────────
  useEffect(() => {
    idleTimerRef.current = setTimeout(() => setShowIdleNudge(true), 12000);
    return () => clearTimeout(idleTimerRef.current);
  }, []);

  // Show key hint briefly on mount
  useEffect(() => {
    setShowKeyHint(true);
    const t = setTimeout(() => setShowKeyHint(false), 4000);
    return () => clearTimeout(t);
  }, []);

  // ── Mouse-trail sparkles ───────────────────────────────────
  useEffect(() => {
    let last = 0;
    const onMove = (e) => {
      const now = Date.now();
      if (now - last < 60) return;
      last = now;
      resetIdle();
      const id = ++sparkleIdRef.current;
      const color = sparkleColors[id % sparkleColors.length];
      setSparkles(prev => [...prev.slice(-18), { id, x: e.clientX, y: e.clientY, color }]);
      setTimeout(() => setSparkles(prev => prev.filter(s => s.id !== id)), 600);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [resetIdle]);

  // ── Right-click context hint ───────────────────────────────
  useEffect(() => {
    const onCtx = (e) => {
      e.preventDefault();
      setContextMsg({ x: e.clientX, y: e.clientY });
      setTimeout(() => setContextMsg(null), 2500);
    };
    window.addEventListener("contextmenu", onCtx);
    return () => window.removeEventListener("contextmenu", onCtx);
  }, []);

  const speak = () => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(
      `Lesson ${lesson.id}: ${lesson.title}. ${lesson.content} Fun fact: ${lesson.funFact}`
    );
    u.rate = 0.82; u.pitch = 1.2;
    speechSynthesis.speak(u);
  };

  // ── Drag-to-navigate ───────────────────────────────────────
  const onDragEnd = (_, info) => {
    if (info.offset.x < -60) goNext();
    else if (info.offset.x > 60) goPrev();
    dragX.set(0);
  };

  const slideVariants = {
    enter:  dir => ({ x: dir > 0 ? 340 : -340, opacity: 0, scale: 0.88, rotate: dir > 0 ? 6 : -6 }),
    center: { x: 0, opacity: 1, scale: 1, rotate: 0 },
    exit:   dir => ({ x: dir < 0 ? 340 : -340, opacity: 0, scale: 0.88, rotate: dir < 0 ? 6 : -6 })
  };

  return (
    <div className="min-h-screen gradient-sky relative overflow-hidden" onMouseMove={resetIdle}>
      {/* Scroll progress */}
      <ScrollProgressBar current={currentIndex} total={lessons.length} />

      {/* Mouse trail sparkles */}
      {sparkles.map(s => <Sparkle key={s.id} x={s.x} y={s.y} color={s.color} />)}

      {/* Right-click hint */}
      <AnimatePresence>
        {contextMsg && (
          <motion.div
            className="fixed z-50 bg-foreground text-background px-4 py-2 rounded-xl shadow-lg font-nunito text-sm pointer-events-none"
            style={{ left: contextMsg.x + 12, top: contextMsg.y - 10 }}
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          >
            💡 Double-click the card to highlight it!
          </motion.div>
        )}
      </AnimatePresence>

      <KeyHint visible={showKeyHint} />
      <IdleNudge visible={showIdleNudge} />
      <FloatingShapes />
      <MathNavigation />

      <main className="relative z-10 pt-28 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            className="font-bubble text-4xl md:text-6xl text-center text-foreground mb-4"
            initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          >
            Learn Factorial! 📐
          </motion.h1>

          {/* Hint bar */}
          <motion.div
            className="text-center mb-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-card/70 px-4 py-1.5 rounded-full text-xs font-nunito text-muted-foreground shadow-sm">
              <Keyboard size={13} /> ← → keys • Swipe • Space = hear • T = tip • ? = shortcuts
            </span>
          </motion.div>

          {/* Dot progress */}
          <motion.div className="text-center mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="inline-flex items-center gap-1.5 bg-card px-5 py-2 rounded-full shadow-card flex-wrap justify-center">
              {lessons.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i); setShowTip(false); resetIdle(); }}
                  className={`rounded-full transition-all ${i === currentIndex ? "w-7 h-3 bg-primary" : i < currentIndex ? "w-3 h-3 bg-shape-green" : "w-3 h-3 bg-muted-foreground/25"}`}
                  whileHover={{ scale: 1.4 }}
                  whileTap={{ scale: 0.9 }}
                  title={`Lesson ${i}: ${lessons[i].id}!`}
                />
              ))}
              <span className="font-bubble text-base ml-2 text-foreground">{currentIndex + 1}/{lessons.length}</span>
            </div>
          </motion.div>

          {/* Lesson card */}
          <div className="relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter" animate="center" exit="exit"
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
                style={{ opacity: cardOpacity, rotate: cardRotate }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                animate={shakeCard ? {
                  x: [0, -12, 12, -8, 8, 0],
                  transition: { duration: 0.4 }
                } : "center"}
                className={`shape-card p-8 md:p-10 max-w-2xl mx-auto cursor-grab active:cursor-grabbing select-none transition-all duration-200 ${
                  highlighted ? "ring-4 ring-shape-yellow shadow-[0_0_32px_hsl(45,100%,55%,0.5)]" : "bg-card"
                }`}
                onDoubleClick={() => setHighlighted(h => !h)}
                whileHover={{ boxShadow: "0 20px 60px -12px rgba(0,0,0,0.18)" }}
              >
                {/* Swipe hint overlay */}
                <motion.div
                  className="absolute inset-0 rounded-3xl pointer-events-none flex items-center justify-between px-6 opacity-0"
                  style={{ opacity: useTransform(dragX, [-150, -30, 0, 30, 150], [0.6, 0.2, 0, 0.2, 0.6]) }}
                >
                  <span className="font-bubble text-4xl text-shape-blue">←</span>
                  <span className="font-bubble text-4xl text-shape-blue">→</span>
                </motion.div>

                {/* Header */}
                <div className="text-center mb-5">
                  <motion.div className="text-6xl mb-3"
                    animate={{ scale: [1, 1.15, 1], rotate: [0, 8, -8, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity }}>
                    {lesson.emoji}
                  </motion.div>
                  <h2 className="font-bubble text-3xl md:text-4xl" style={{ color: lesson.color }}>
                    {lesson.title}
                  </h2>
                  {highlighted && (
                    <motion.span
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      className="inline-block mt-1 bg-shape-yellow text-foreground text-xs px-3 py-0.5 rounded-full font-bold"
                    >
                      ⭐ Highlighted!
                    </motion.span>
                  )}
                </div>

                {/* Content */}
                <div className="bg-muted rounded-2xl p-5 mb-5">
                  <p className="font-nunito text-lg text-foreground leading-relaxed mb-4">
                    {lesson.content}
                  </p>
                  {lesson.magic ? <MagicVisual /> : <MultiplyVisual steps={lesson.steps} color={lesson.color} n={lesson.id} />}
                  <motion.div
                    className="mt-5 bg-card rounded-xl p-4 text-center border-2 border-dashed"
                    style={{ borderColor: lesson.color }}
                    animate={{ borderColor: [lesson.color, "hsl(210,100%,80%)", lesson.color] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  >
                    <p className="font-bubble text-xl md:text-2xl" style={{ color: lesson.color }}>
                      {lesson.example}
                    </p>
                  </motion.div>
                </div>

                {/* Fun fact */}
                <motion.div className="bg-shape-yellow/20 rounded-xl p-4 mb-4" whileHover={{ scale: 1.02, backgroundColor: "hsl(45,100%,88%)" }}>
                  <div className="flex items-start gap-3">
                    <Star className="text-shape-yellow flex-shrink-0 mt-0.5" size={20} />
                    <p className="font-nunito text-sm font-bold text-foreground">{lesson.funFact}</p>
                  </div>
                </motion.div>

                {/* Tip */}
                <AnimatePresence>
                  {showTip && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-shape-blue/10 rounded-xl p-4 mb-4"
                    >
                      <div className="flex items-start gap-3">
                        <Lightbulb className="text-shape-blue flex-shrink-0 mt-0.5" size={20} />
                        <p className="font-nunito text-sm text-foreground">{lesson.tip}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Buttons */}
                <div className="flex gap-3 justify-center flex-wrap">
                  <motion.button onClick={speak}
                    className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-bubble text-base flex items-center gap-2"
                    whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.9 }}>
                    <Volume2 size={20} /> Hear It! 🔊
                  </motion.button>
                  <motion.button onClick={() => setShowTip(s => !s)}
                    className="bg-shape-yellow text-foreground px-6 py-3 rounded-full font-bubble text-base flex items-center gap-2"
                    whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.9 }}>
                    <Lightbulb size={20} /> {showTip ? "Hide Tip" : "Show Tip"} 💡
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Nav arrows — pulse when at first/last lesson */}
            <motion.button onClick={goPrev} disabled={currentIndex === 0}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:translate-x-0 bg-shape-blue text-primary-foreground p-3 md:p-4 rounded-full shadow-bounce disabled:opacity-30"
              whileHover={currentIndex > 0 ? { scale: 1.2, x: -5 } : {}} whileTap={{ scale: 0.9 }}>
              <ChevronLeft size={30} />
            </motion.button>
            <motion.button onClick={goNext} disabled={currentIndex === lessons.length - 1}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-0 bg-shape-blue text-primary-foreground p-3 md:p-4 rounded-full shadow-bounce disabled:opacity-30"
              whileHover={currentIndex < lessons.length - 1 ? { scale: 1.2, x: 5 } : {}} whileTap={{ scale: 0.9 }}
              animate={currentIndex < lessons.length - 1 ? { x: [0, 5, 0] } : {}}
              transition={{ duration: 1.5, repeat: Infinity }}>
              <ChevronRight size={30} />
            </motion.button>
          </div>

          {/* Thumbnail nav */}
          <motion.div className="flex flex-wrap justify-center gap-2 mt-8"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            {lessons.map((l, i) => (
              <motion.button key={l.id}
                onClick={() => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i); setShowTip(false); resetIdle(); }}
                className={`px-3 py-2 rounded-xl font-bubble text-sm transition-all ${i === currentIndex ? "ring-4 ring-primary bg-card shadow-bounce scale-110" : "bg-card/60 hover:bg-card"}`}
                whileHover={{ scale: 1.15, y: -4 }} whileTap={{ scale: 0.95 }}>
                {l.emoji} {l.id}!
              </motion.button>
            ))}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default LearnFactorial;