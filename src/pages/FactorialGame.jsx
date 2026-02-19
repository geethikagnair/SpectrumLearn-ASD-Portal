/**
 * FactorialGame.jsx  ("/factorial/game")
 *
 * react-screencapture is used here to let the child capture their
 * score card and download/share it with a teacher or parent.
 *
 * How react-screencapture works:
 *  - <ScreenCapture onEndCapture={fn}> wraps the page
 *  - calling onStartCapture() activates a crosshair cursor
 *  - the child drags a rectangle over the score card
 *  - onEndCapture receives a base64 PNG of the selected region
 *  - we display it in a modal and offer Download + Share buttons
 *
 * Install: npm install react-screencapture
 */

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star, RefreshCw, Trophy, CheckCircle, XCircle,
  Zap, Camera, Download, Share2, X, Keyboard
} from "lucide-react";
import confetti from "canvas-confetti";
import { ScreenCapture } from "react-screen-capture";
import MathNavigation from "../components/layout/MathNavigation";
import FloatingShapes from "../components/layout/FloatingShapes";

// ── Helpers ────────────────────────────────────────────────────
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function generateQuestion(level) {
  const maxN = level <= 0 ? 5 : level <= 1 ? 7 : 10;
  const n = Math.floor(Math.random() * (maxN + 1));
  const answer = factorial(n);
  const wrongSet = new Set();
  let attempts = 0;
  while (wrongSet.size < 3 && attempts < 200) {
    attempts++;
    const factor =
      answer > 1000
        ? Math.floor(answer * (0.1 + Math.random() * 0.5))
        : Math.floor(Math.random() * 20) + 1;
    const wrong = answer + (Math.random() > 0.5 ? factor : -factor);
    if (wrong > 0 && wrong !== answer) wrongSet.add(wrong);
  }
  return { n, answer, options: [answer, ...wrongSet].sort(() => Math.random() - 0.5) };
}

function generateFillBlank(level) {
  const opts = level <= 0 ? [3, 4] : level <= 1 ? [5, 6] : [7, 8];
  const n = opts[Math.floor(Math.random() * opts.length)];
  const steps = Array.from({ length: n }, (_, i) => n - i);
  const blankIndex = Math.floor(Math.random() * steps.length);
  return { n, steps, blankIndex, answer: steps[blankIndex] };
}

const LEVEL_CONFIG = [
  { label: "Easy",   color: "bg-shape-green",  emoji: "🌱", description: "Factorials 0! to 5!" },
  { label: "Medium", color: "bg-shape-orange",  emoji: "🌻", description: "Factorials 0! to 7!" },
  { label: "Hard",   color: "bg-shape-red",     emoji: "🚀", description: "Factorials 0! to 10!" },
];

const COLORS = [
  "hsl(0,85%,60%)", "hsl(210,100%,55%)",
  "hsl(45,100%,55%)", "hsl(140,70%,45%)", "hsl(280,70%,60%)"
];

// ── Ripple burst from click point ──────────────────────────────
const Ripple = ({ x, y, color }) => (
  <motion.div
    className="fixed pointer-events-none rounded-full z-50"
    style={{ left: x - 30, top: y - 30, width: 60, height: 60, border: `3px solid ${color}` }}
    initial={{ scale: 0.3, opacity: 0.9 }}
    animate={{ scale: 3.5, opacity: 0 }}
    transition={{ duration: 0.55 }}
  />
);

/** Floating +score label that rises from click point */
const ScorePop = ({ value, x, y }) => (
  <motion.div
    className="fixed pointer-events-none z-50 font-bubble text-2xl text-shape-green drop-shadow"
    style={{ left: x, top: y }}
    initial={{ opacity: 1, y: 0, scale: 0.6 }}
    animate={{ opacity: 0, y: -70, scale: 1.3 }}
    transition={{ duration: 0.9 }}
  >
    +{value}
  </motion.div>
);

/** Streak combo progress bar */
const StreakBar = ({ streak }) => {
  const pct = Math.min((streak / 8) * 100, 100);
  return (
    <div className="w-full max-w-xs mx-auto mb-1">
      <div className="flex justify-between mb-1">
        <span className="font-nunito text-xs font-bold text-muted-foreground">Combo meter 🔥</span>
        <span className="font-bubble text-xs text-shape-orange">{streak}x</span>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-shape-yellow to-shape-orange"
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 80 }}
        />
      </div>
    </div>
  );
};

// ── Score Card ─────────────────────────────────────────────────
/**
 * This is the region the child captures with react-screencapture.
 * Always visible during gameplay so they can screenshot at any time.
 */
const ScoreCard = ({ score, totalStars, bestStreak, questionsAnswered, level }) => (
  <motion.div
    id="score-card"
    className="bg-gradient-to-br from-shape-purple/20 via-card to-shape-blue/20
               rounded-3xl p-6 shadow-card border-2 border-shape-purple/20 text-center"
    initial={{ scale: 0.9, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
  >
    <p className="font-bubble text-lg text-shape-purple mb-3">📊 My Factorial Score</p>

    <div className="grid grid-cols-3 gap-3 mb-3">
      <div className="bg-card rounded-2xl p-3 shadow-sm">
        <Trophy className="text-shape-yellow mx-auto mb-1" size={22} />
        <p className="font-bubble text-2xl text-foreground">{score}</p>
        <p className="font-nunito text-xs text-muted-foreground font-bold">Score</p>
      </div>
      <div className="bg-card rounded-2xl p-3 shadow-sm">
        <Star className="text-shape-yellow fill-shape-yellow mx-auto mb-1" size={22} />
        <p className="font-bubble text-2xl text-foreground">{totalStars}</p>
        <p className="font-nunito text-xs text-muted-foreground font-bold">Stars</p>
      </div>
      <div className="bg-card rounded-2xl p-3 shadow-sm">
        <Zap className="text-shape-orange mx-auto mb-1" size={22} />
        <p className="font-bubble text-2xl text-foreground">{bestStreak}🔥</p>
        <p className="font-nunito text-xs text-muted-foreground font-bold">Best Streak</p>
      </div>
    </div>

    <div className="flex justify-center gap-4 text-sm font-nunito text-muted-foreground">
      <span>✅ <strong>{questionsAnswered}</strong> answered</span>
      <span>📚 Level: <strong>{LEVEL_CONFIG[level]?.label}</strong></span>
    </div>

    <motion.p
      className="font-bubble text-base text-shape-purple mt-3"
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {score >= 100 ? "🏆 Champion!" : score >= 50 ? "⭐ Star Learner!" : "🌱 Great Start!"}
    </motion.p>

    <p className="font-nunito text-xs text-muted-foreground/60 mt-2">
      Factorial Lab · SpectrumLearn
    </p>
  </motion.div>
);

// ── Capture result modal ───────────────────────────────────────
/**
 * Shown after react-screencapture's onEndCapture fires.
 * Displays the captured PNG and lets the child Download or Share it.
 */
const CaptureModal = ({ imageData, onClose }) => {
  /** Trigger browser file download of the PNG */
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = imageData;
    link.download = `my-factorial-score-${Date.now()}.png`;
    link.click();
  };

  /**
   * Web Share API — on mobile this opens the native share sheet
   * (WhatsApp, email, AirDrop etc.). Falls back to alert on desktop.
   */
  const handleShare = async () => {
    if (!navigator.share) {
      alert("Sharing is not supported on this browser.\nPlease use 'Save Picture' and share manually.");
      return;
    }
    try {
      const res = await fetch(imageData);
      const blob = await res.blob();
      const file = new File([blob], "factorial-score.png", { type: "image/png" });
      await navigator.share({
        title: "My Factorial Score! 🎉",
        text: "Look at my score on Factorial Lab — SpectrumLearn!",
        files: [file],
      });
    } catch (err) {
      console.error("Share failed:", err);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.65)", backdropFilter: "blur(6px)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        className="bg-card rounded-3xl p-6 max-w-sm w-full shadow-2xl text-center relative"
        initial={{ scale: 0.7, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.7, opacity: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={22} />
        </button>

        <Camera className="mx-auto text-shape-purple mb-3" size={36} />
        <h3 className="font-bubble text-2xl text-foreground mb-1">Score Captured! 📸</h3>
        <p className="font-nunito text-sm text-muted-foreground mb-4">
          Show your teacher or parent how well you did!
        </p>

        {/* Preview of what was captured */}
        <div className="rounded-2xl overflow-hidden border-2 border-shape-purple/20 mb-5 shadow-md">
          <img
            src={imageData}
            alt="Your captured score card"
            className="w-full h-auto"
          />
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 justify-center flex-wrap">
          <motion.button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-shape-blue text-white px-5 py-3 rounded-full font-bubble text-base shadow-md"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.93 }}
          >
            <Download size={18} /> Save Picture
          </motion.button>

          <motion.button
            onClick={handleShare}
            className="flex items-center gap-2 bg-shape-green text-white px-5 py-3 rounded-full font-bubble text-base shadow-md"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.93 }}
          >
            <Share2 size={18} /> Share
          </motion.button>
        </div>

        <p className="font-nunito text-xs text-muted-foreground mt-4">
          Tap outside or ✕ to close
        </p>
      </motion.div>
    </motion.div>
  );
};

// ── Pre-capture instruction overlay ───────────────────────────
/**
 * Shown for ~1.8 s before react-screencapture activates,
 * so the child knows what the crosshair cursor means.
 */
const CaptureInstructions = ({ onCancel }) => (
  <motion.div
    className="fixed inset-0 z-[150] flex items-center justify-center p-4"
    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
  >
    <motion.div
      className="bg-card rounded-3xl px-8 py-7 text-center shadow-2xl max-w-xs"
      initial={{ scale: 0.8, y: -20 }} animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.8, opacity: 0 }}
    >
      <motion.div
        className="text-5xl mb-4"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      >
        📸
      </motion.div>
      <p className="font-bubble text-xl text-foreground mb-2">
        Draw a box around your score!
      </p>
      <p className="font-nunito text-sm text-muted-foreground mb-5">
        A crosshair will appear — click and drag over the score card to capture it.
      </p>
      <motion.button
        onClick={onCancel}
        className="bg-muted text-foreground px-5 py-2 rounded-full font-bubble text-base"
        whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
      >
        Cancel
      </motion.button>
    </motion.div>
  </motion.div>
);

// ── Main component ─────────────────────────────────────────────
const FactorialGame = () => {
  const [level, setLevel] = useState(0);
  const [gamePhase, setGamePhase] = useState("level-select");
  const [questionType, setQuestionType] = useState("mcq");
  const [question, setQuestion] = useState(null);
  const [fillBlank, setFillBlank] = useState(null);
  const [userInput, setUserInput] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [totalStars, setTotalStars] = useState(() => {
    try { return parseInt(localStorage.getItem("shapeGameStars") || "0", 10); } catch { return 0; }
  });
  const [feedback, setFeedback] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [showSteps, setShowSteps] = useState(false);
  const [wrongOption, setWrongOption] = useState(null);

  // ── react-screencapture state ──────────────────────────────
  /** true while waiting for the user to drag their selection */
  const [captureMode, setCaptureMode] = useState(false);
  /** brief instruction overlay shown before crosshair activates */
  const [showInstructions, setShowInstructions] = useState(false);
  /** base64 PNG returned by react-screencapture */
  const [capturedImage, setCapturedImage] = useState(null);
  /** controls the result modal */
  const [showCaptureModal, setShowCaptureModal] = useState(false);

  // ── Ripple / score-pop state ───────────────────────────────
  const [ripples, setRipples] = useState([]);
  const [scorePops, setScorePops] = useState([]);
  const rippleId = useRef(0);
  const popId = useRef(0);
  const fillInputRef = useRef(null);

  const addRipple = (e, color) => {
    const id = ++rippleId.current;
    setRipples(p => [...p.slice(-8), { id, x: e.clientX, y: e.clientY, color }]);
    setTimeout(() => setRipples(p => p.filter(r => r.id !== id)), 600);
  };

  const addPop = (value, e) => {
    const id = ++popId.current;
    setScorePops(p => [...p.slice(-5), { id, value, x: e.clientX - 20, y: e.clientY - 50 }]);
    setTimeout(() => setScorePops(p => p.filter(s => s.id !== id)), 950);
  };

  // ── react-screencapture callback ────────────────────────────
  /**
   * react-screencapture calls this automatically once the user
   * releases their drag selection.
   * @param {string} imageData  base64 PNG of the selected screen region
   */
  const handleScreenCapture = (imageData) => {
    setCaptureMode(false);
    setShowInstructions(false);
    if (imageData) {
      setCapturedImage(imageData);
      setShowCaptureModal(true);
    }
  };

  /**
   * Called when the child presses "📸 Capture My Score!".
   * Shows instructions for 1.8 s then activates react-screencapture.
   * @param {Function} onStartCapture  — provided by react-screencapture's render prop
   */
  const startCapture = (onStartCapture) => {
    setShowInstructions(true);
    setTimeout(() => {
      setShowInstructions(false);
      setCaptureMode(true);
      onStartCapture(); // hands control to react-screencapture
    }, 1800);
  };

  const cancelCapture = () => {
    setShowInstructions(false);
    setCaptureMode(false);
  };

  // ── Game logic ─────────────────────────────────────────────
  const celebrate = useCallback((newStreak) => {
    const burst = newStreak >= 5 ? 200 : newStreak >= 3 ? 130 : 80;
    confetti({ particleCount: burst, spread: 85, origin: { y: 0.6 }, colors: ['#ff6b6b', '#4ecdc4', '#f9ca24', '#6c5ce7'] });
    if (newStreak >= 3) {
      confetti({ particleCount: 60, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 60, angle: 120, spread: 55, origin: { x: 1 } });
    }
    const msg = newStreak >= 5 ? "Incredible! You're on fire!" : "Fantastic! You got it right!";
    const u = new SpeechSynthesisUtterance(msg);
    u.rate = 0.9; u.pitch = 1.3; speechSynthesis.speak(u);
  }, []);

  const makeQuestion = useCallback(() => {
    const type = Math.random() > 0.5 ? "mcq" : "fill";
    setQuestionType(type);
    if (type === "mcq") { setQuestion(generateQuestion(level + 1)); setFillBlank(null); }
    else { setFillBlank(generateFillBlank(level + 1)); setQuestion(null); }
    setFeedback(null); setIsAnimating(false); setUserInput("");
    setShowSteps(false); setWrongOption(null);
    if (type === "fill") setTimeout(() => fillInputRef.current?.focus(), 300);
  }, [level]);

  useEffect(() => { if (gamePhase === "playing") makeQuestion(); }, [gamePhase, makeQuestion]);

  // Keyboard shortcuts
  useEffect(() => {
    if (gamePhase !== "playing") return;
    const onKey = (e) => {
      if (e.target.tagName === "INPUT") return;
      if (questionType === "mcq" && question) {
        const idx = parseInt(e.key) - 1;
        if (idx >= 0 && idx < question.options.length && !isAnimating) handleMCQ(question.options[idx]);
        if (e.key === "Escape") makeQuestion();
      }
      if (questionType === "fill") {
        if (e.key === "Enter") handleFill();
        if (e.key === "Escape") makeQuestion();
      }
      if (e.key === "n" || e.key === "N") makeQuestion();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gamePhase, questionType, question, fillBlank, userInput, isAnimating]);

  const handleMCQ = (option, e) => {
    if (isAnimating || !question) return;
    if (e) addRipple(e, option === question.answer ? "hsl(140,70%,45%)" : "hsl(0,85%,60%)");
    setIsAnimating(true);
    setQuestionsAnswered(q => q + 1);
    if (option === question.answer) {
      setFeedback("correct");
      const gained = 10 + streak * 2;
      setScore(s => s + gained);
      const ns = streak + 1;
      setStreak(ns);
      setBestStreak(b => Math.max(b, ns));
      const ns2 = totalStars + 1;
      setTotalStars(ns2);
      try { localStorage.setItem("shapeGameStars", ns2.toString()); } catch {}
      if (e) addPop(gained, e);
      celebrate(ns);
      setTimeout(makeQuestion, 1600);
    } else {
      setFeedback("wrong");
      setWrongOption(option);
      setStreak(0);
      const u = new SpeechSynthesisUtterance(`Oops! The answer was ${question.answer}. Try the next one!`);
      u.rate = 0.85; speechSynthesis.speak(u);
      setTimeout(makeQuestion, 2000);
    }
  };

  const handleFill = (e) => {
    if (!fillBlank || isAnimating) return;
    const ans = parseInt(userInput, 10);
    setIsAnimating(true);
    setQuestionsAnswered(q => q + 1);
    if (ans === fillBlank.answer) {
      setFeedback("correct");
      const gained = 15 + streak * 2;
      setScore(s => s + gained);
      const ns = streak + 1;
      setStreak(ns);
      setBestStreak(b => Math.max(b, ns));
      const ns2 = totalStars + 1;
      setTotalStars(ns2);
      try { localStorage.setItem("shapeGameStars", ns2.toString()); } catch {}
      celebrate(ns);
      setTimeout(makeQuestion, 1600);
    } else {
      setFeedback("wrong");
      setStreak(0);
      const u = new SpeechSynthesisUtterance(`Not quite! The answer was ${fillBlank.answer}!`);
      u.rate = 0.85; speechSynthesis.speak(u);
      setTimeout(makeQuestion, 2000);
    }
  };

  const resetGame = () => {
    setScore(0); setStreak(0); setBestStreak(0);
    setQuestionsAnswered(0); setGamePhase("level-select");
  };

  // ── Level select ───────────────────────────────────────────
  if (gamePhase === "level-select") {
    return (
      <div className="min-h-screen gradient-sky relative overflow-hidden">
        <FloatingShapes />
        <MathNavigation />
        <main className="relative z-10 pt-28 pb-12 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1
              className="font-bubble text-5xl md:text-6xl text-foreground mb-4"
              initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              Factorial Game! 🎮
            </motion.h1>
            <p className="font-nunito text-xl text-muted-foreground mb-10">
              Choose your level and test your factorial powers!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LEVEL_CONFIG.map((cfg, i) => (
                <motion.div key={cfg.label}
                  initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12 }}>
                  <motion.button
                    onClick={() => { setLevel(i); setGamePhase("playing"); }}
                    className={`w-full shape-card ${cfg.color} text-primary-foreground p-8 text-center`}
                    whileHover={{ scale: 1.08, y: -8 }} whileTap={{ scale: 0.95 }}>
                    <div className="text-5xl mb-4">{cfg.emoji}</div>
                    <h2 className="font-bubble text-3xl mb-2">{cfg.label}</h2>
                    <p className="font-nunito text-sm opacity-90">{cfg.description}</p>
                    <p className="mt-3 text-xs font-bold opacity-70">Press {i + 1} to select</p>
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ── Playing screen ─────────────────────────────────────────
  /*
   * The entire playing screen is wrapped in <ScreenCapture>.
   * ScreenCapture uses a render prop pattern:
   *   children({ onStartCapture }) => JSX
   * When onStartCapture() is called, react-screencapture
   * overlays a crosshair and listens for a mouse drag.
   * On mouseup it calls our onEndCapture with the base64 PNG.
   */
  return (
    <ScreenCapture onEndCapture={handleScreenCapture}>
      {({ onStartCapture }) => (
        <div className="min-h-screen gradient-sky relative overflow-hidden">

          {/* Click ripples */}
          {ripples.map(r => <Ripple key={r.id} x={r.x} y={r.y} color={r.color} />)}
          {/* Floating score pops */}
          {scorePops.map(p => <ScorePop key={p.id} value={p.value} x={p.x} y={p.y} />)}

          {/* Pre-capture instruction overlay */}
          <AnimatePresence>
            {showInstructions && <CaptureInstructions onCancel={cancelCapture} />}
          </AnimatePresence>

          {/* Post-capture result modal */}
          <AnimatePresence>
            {showCaptureModal && capturedImage && (
              <CaptureModal
                imageData={capturedImage}
                onClose={() => { setShowCaptureModal(false); setCapturedImage(null); }}
              />
            )}
          </AnimatePresence>

          {/* Keyboard shortcut hint */}
          <motion.div
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-foreground/80 text-background px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
            <Keyboard size={14} />
            <span className="font-nunito text-xs font-bold">
              {questionType === "mcq"
                ? "Keys 1–4 to answer • Esc skip • N new question"
                : "Type answer • Enter submit • Esc skip"}
            </span>
          </motion.div>

          <FloatingShapes />
          <MathNavigation />

          <main className="relative z-10 pt-28 pb-24 px-4">
            <div className="max-w-3xl mx-auto text-center">

              {/* Score board row */}
              <motion.div
                className="flex justify-center gap-3 mb-5 flex-wrap"
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                {[
                  { icon: Trophy, label: `Score: ${score}`,       color: "text-shape-yellow" },
                  { icon: Zap,    label: `Streak: ${streak}🔥`,   color: "text-shape-orange" },
                  { icon: Star,   label: `Stars: ${totalStars}`,  color: "text-shape-yellow" },
                ].map(({ icon: Icon, label, color }, i) => (
                  <motion.div key={i}
                    className="bg-card px-5 py-2.5 rounded-full shadow-card flex items-center gap-2"
                    whileHover={{ scale: 1.06, y: -2 }}>
                    <Icon className={color} size={20} />
                    <span className="font-bubble text-lg">{label}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Combo bar */}
              <StreakBar streak={streak} />

              {/*
               * ══════════════════════════════════════════════════
               *  SCORE CARD + react-screencapture BUTTON
               *  The child presses "📸 Capture My Score!" which
               *  calls startCapture(onStartCapture).
               *  They then drag a box over the ScoreCard below.
               *  react-screencapture returns a base64 PNG via
               *  handleScreenCapture, which we show in CaptureModal.
               * ══════════════════════════════════════════════════
               */}
              <div className="my-5 max-w-sm mx-auto">
                <ScoreCard
                  score={score}
                  totalStars={totalStars}
                  bestStreak={bestStreak}
                  questionsAnswered={questionsAnswered}
                  level={level}
                />

                <motion.button
                  onClick={() => startCapture(onStartCapture)}
                  disabled={captureMode || showInstructions}
                  className="mt-4 flex items-center gap-2 bg-shape-purple text-white
                             px-6 py-3 rounded-full font-bubble text-base shadow-md
                             mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.93 }}
                  animate={{ boxShadow: [
                    "0 0 0px hsl(280,70%,60%,0)",
                    "0 0 20px hsl(280,70%,60%,0.55)",
                    "0 0 0px hsl(280,70%,60%,0)"
                  ]}}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  <Camera size={18} />
                  {captureMode ? "Draw a box on screen…" : "📸 Capture My Score!"}
                </motion.button>

                <p className="font-nunito text-xs text-muted-foreground mt-2">
                  Screenshot your score to show your teacher or parent! 🎉
                </p>
              </div>

              {/* Question area */}
              <AnimatePresence mode="wait">

                {/* MCQ */}
                {questionType === "mcq" && question && (
                  <motion.div key="mcq"
                    className="shape-card bg-card p-8 max-w-2xl mx-auto mb-6 text-center"
                    initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }} transition={{ type: "spring", stiffness: 200 }}>

                    <h2 className="font-bubble text-3xl md:text-4xl text-foreground mb-2">
                      What is <span className="text-primary">{question.n}!</span>?
                    </h2>
                    <p className="font-nunito text-muted-foreground mb-3">
                      {question.n}! = {Array.from({ length: question.n }, (_, i) => question.n - i).join(" × ") || "1"}
                    </p>

                    <motion.button
                      onClick={() => setShowSteps(s => !s)}
                      className="bg-shape-yellow/30 hover:bg-shape-yellow/50 px-4 py-2 rounded-full font-nunito text-sm mb-5 font-bold"
                      whileHover={{ scale: 1.05 }}>
                      {showSteps ? "Hide" : "Show"} Steps 💡
                    </motion.button>

                    <AnimatePresence>
                      {showSteps && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="bg-muted rounded-xl p-4 mb-4 overflow-hidden">
                          <div className="flex items-center justify-center flex-wrap gap-2">
                            {Array.from({ length: question.n || 1 }, (_, i) => (question.n || 1) - i).map((num, i) => (
                              <motion.div key={i} className="flex items-center gap-1"
                                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.08 }}>
                                <motion.div
                                  className="w-10 h-10 rounded-lg flex items-center justify-center font-bubble text-lg text-white"
                                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                                  whileHover={{ scale: 1.25, rotate: 10 }}>
                                  {num}
                                </motion.div>
                                {i < (question.n || 1) - 1 && <span className="font-bold text-muted-foreground">×</span>}
                              </motion.div>
                            ))}
                            <span className="font-bubble text-xl text-muted-foreground">= {question.answer}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="grid grid-cols-2 gap-4">
                      {question.options.map((opt, i) => (
                        <motion.button key={i}
                          onClick={(e) => handleMCQ(opt, e)}
                          disabled={isAnimating}
                          className={`py-4 rounded-2xl font-bubble text-2xl text-primary-foreground shadow-md relative overflow-hidden ${
                            feedback === "correct" && opt === question.answer ? "ring-4 ring-white scale-105" :
                            wrongOption === opt ? "opacity-40" : ""
                          }`}
                          style={{ backgroundColor: COLORS[i] }}
                          whileHover={{ scale: 1.08, y: -4 }}
                          whileTap={{ scale: 0.92 }}
                          initial={{ opacity: 0, y: 24 }}
                          animate={wrongOption === opt
                            ? { x: [0, -10, 10, -6, 6, 0], opacity: 0.4 }
                            : { opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.08 }}>
                          <span className="absolute top-1.5 left-2 text-xs opacity-50 font-nunito font-bold">{i + 1}</span>
                          {opt}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Fill in the blank */}
                {questionType === "fill" && fillBlank && (
                  <motion.div key="fill"
                    className="shape-card bg-card p-8 max-w-2xl mx-auto mb-6 text-center"
                    initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }} transition={{ type: "spring", stiffness: 200 }}>

                    <h2 className="font-bubble text-2xl md:text-3xl text-foreground mb-4">
                      Fill in the blank! 🤔
                    </h2>
                    <p className="font-nunito text-xl text-muted-foreground mb-6">
                      Complete the factorial calculation:
                    </p>

                    <div className="flex items-center justify-center flex-wrap gap-2 mb-6">
                      <span className="font-bubble text-2xl text-primary">{fillBlank.n}! = </span>
                      {fillBlank.steps.map((num, i) => (
                        <motion.div key={i} className="flex items-center gap-2"
                          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.08 }}>
                          {i === fillBlank.blankIndex ? (
                            <motion.div
                              className="w-16 h-14 rounded-xl border-4 border-dashed border-primary flex items-center justify-center font-bubble text-2xl text-primary"
                              animate={{ borderColor: ["hsl(210,100%,55%)", "hsl(280,70%,60%)", "hsl(210,100%,55%)"], scale: [1, 1.05, 1] }}
                              transition={{ duration: 1.8, repeat: Infinity }}>
                              ?
                            </motion.div>
                          ) : (
                            <motion.div
                              className="w-12 h-12 rounded-lg flex items-center justify-center font-bubble text-xl text-white"
                              style={{ backgroundColor: COLORS[i % COLORS.length] }}
                              whileHover={{ scale: 1.2, rotate: 8 }}>
                              {num}
                            </motion.div>
                          )}
                          {i < fillBlank.steps.length - 1 && <span className="font-bold text-muted-foreground">×</span>}
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex gap-3 justify-center flex-wrap">
                      <input
                        ref={fillInputRef}
                        type="number" value={userInput}
                        onChange={e => setUserInput(e.target.value)}
                        onKeyDown={e => { if (e.key === "Enter") handleFill(e); if (e.key === "Escape") makeQuestion(); }}
                        className="w-28 text-center rounded-2xl border-4 border-primary px-4 py-3 font-bubble text-2xl text-primary focus:outline-none focus:ring-4 focus:ring-primary/40"
                        placeholder="?" min="0" max="720"
                      />
                      <motion.button onClick={handleFill}
                        disabled={isAnimating || !userInput}
                        className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bubble text-xl disabled:opacity-40"
                        whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                        Check! ✅
                      </motion.button>
                    </div>
                    <p className="font-nunito text-xs text-muted-foreground mt-3">
                      Press Enter to submit • Esc to skip
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Feedback overlay */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
                    initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.4 }}>
                    <div className="flex flex-col items-center gap-2">
                      {feedback === "correct"
                        ? <CheckCircle size={90} className="text-shape-green drop-shadow-lg" />
                        : <XCircle size={90} className="text-destructive drop-shadow-lg" />}
                      <motion.span
                        className="font-bubble text-3xl text-foreground bg-card px-6 py-2 rounded-full shadow-card"
                        animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 0.4 }}>
                        {feedback === "correct"
                          ? (streak >= 5 ? "🔥 ON FIRE!" : streak >= 3 ? "⚡ Amazing!" : "🎉 Correct!")
                          : "💪 Keep Going!"}
                      </motion.span>
                      {streak >= 3 && feedback === "correct" && (
                        <motion.div
                          className="font-bubble text-xl text-shape-orange bg-shape-orange/20 px-4 py-1 rounded-full"
                          initial={{ scale: 0 }} animate={{ scale: 1 }}>
                          🔥 {streak}x Combo!
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Controls */}
              <div className="flex gap-4 justify-center flex-wrap mt-2">
                <motion.button onClick={resetGame}
                  className="bg-shape-blue text-primary-foreground px-8 py-4 rounded-full font-bubble text-xl flex items-center gap-2"
                  whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <RefreshCw size={22} /> Change Level
                </motion.button>
                <motion.button onClick={makeQuestion}
                  className="bg-shape-green text-primary-foreground px-8 py-4 rounded-full font-bubble text-xl flex items-center gap-2"
                  whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <Zap size={22} /> New Question
                </motion.button>
              </div>

              <motion.p className="font-nunito text-muted-foreground text-center mt-4"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                Questions answered: <strong>{questionsAnswered}</strong>
                {bestStreak >= 2 && (
                  <span className="ml-2 text-shape-orange font-bold">🏆 Best streak: {bestStreak}</span>
                )}
              </motion.p>

            </div>
          </main>
        </div>
      )}
    </ScreenCapture>
  );
};

export default FactorialGame;