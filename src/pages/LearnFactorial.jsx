/**
 * LearnFactorial.jsx  ("/factorial/learn")
 * 10 lessons covering 0! through 9! — uses MathNavigation.
 * Each lesson has colour-coded animated multiplication blocks,
 * a staircase or bar visual, fun fact, hidden tip, and TTS button.
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, ChevronLeft, ChevronRight, Lightbulb, Star } from "lucide-react";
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

// ─── Multiply blocks visual ────────────────────────────────────
const MultiplyVisual = ({ steps, color, n }) => {
  const result = factorial(n);
  // For large n, show abbreviated steps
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
              className="w-12 h-12 rounded-xl flex items-center justify-center font-bubble text-xl text-white shadow-md"
              style={{ backgroundColor: BLOCK_COLORS[i % BLOCK_COLORS.length] }}
              whileHover={{ scale: 1.25, rotate: 10 }}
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
        className="px-4 h-14 rounded-2xl flex items-center justify-center font-bubble text-xl text-white shadow-bounce"
        style={{ backgroundColor: color }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {result.toLocaleString()}
      </motion.div>
    </div>
  );
};

// ─── Magic visual for 0! ───────────────────────────────────────
const MagicVisual = () => (
  <div className="flex justify-center mt-4">
    <motion.div
      className="w-28 h-28 rounded-full bg-shape-purple flex items-center justify-center"
      animate={{ rotate: 360, scale: [1, 1.15, 1] }}
      transition={{ rotate: { duration: 4, repeat: Infinity, ease: "linear" }, scale: { duration: 2, repeat: Infinity } }}
    >
      <span className="font-bubble text-2xl text-white text-center px-2">0! = 1</span>
    </motion.div>
  </div>
);

// ─── Main component ────────────────────────────────────────────
const LearnFactorial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [showTip, setShowTip] = useState(false);

  const lesson = lessons[currentIndex];

  const goNext = () => {
    setDirection(1);
    setCurrentIndex(p => Math.min(p + 1, lessons.length - 1));
    setShowTip(false);
  };
  const goPrev = () => {
    setDirection(-1);
    setCurrentIndex(p => Math.max(p - 1, 0));
    setShowTip(false);
  };

  const speak = () => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(
      `Lesson ${lesson.id}: ${lesson.title}. ${lesson.content} Fun fact: ${lesson.funFact}`
    );
    u.rate = 0.82; u.pitch = 1.2;
    speechSynthesis.speak(u);
  };

  const slideVariants = {
    enter:  dir => ({ x: dir > 0 ? 320 : -320, opacity: 0, scale: 0.88 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit:   dir => ({ x: dir < 0 ? 320 : -320, opacity: 0, scale: 0.88 })
  };

  return (
    <div className="min-h-screen gradient-sky relative overflow-hidden">
      <FloatingShapes />
      <MathNavigation />

      <main className="relative z-10 pt-28 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            className="font-bubble text-4xl md:text-6xl text-center text-foreground mb-6"
            initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          >
            Learn Factorial! 📐
          </motion.h1>

          {/* Dot progress */}
          <motion.div className="text-center mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="inline-flex items-center gap-1.5 bg-card px-5 py-2 rounded-full shadow-card flex-wrap justify-center">
              {lessons.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i); setShowTip(false); }}
                  className={`rounded-full transition-all ${i === currentIndex ? "w-7 h-3 bg-primary" : i < currentIndex ? "w-3 h-3 bg-shape-green" : "w-3 h-3 bg-muted-foreground/25"}`}
                  whileHover={{ scale: 1.35 }}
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
                className="shape-card bg-card p-8 md:p-10 max-w-2xl mx-auto"
              >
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
                </div>

                {/* Content */}
                <div className="bg-muted rounded-2xl p-5 mb-5">
                  <p className="font-nunito text-lg text-foreground leading-relaxed mb-4">
                    {lesson.content}
                  </p>

                  {/* Visual */}
                  {lesson.magic ? (
                    <MagicVisual />
                  ) : (
                    <MultiplyVisual steps={lesson.steps} color={lesson.color} n={lesson.id} />
                  )}

                  {/* Example box */}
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
                <motion.div className="bg-shape-yellow/20 rounded-xl p-4 mb-4" whileHover={{ scale: 1.02 }}>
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
                    whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                    <Volume2 size={20} /> Hear It! 🔊
                  </motion.button>
                  <motion.button onClick={() => setShowTip(s => !s)}
                    className="bg-shape-yellow text-foreground px-6 py-3 rounded-full font-bubble text-base flex items-center gap-2"
                    whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                    <Lightbulb size={20} /> {showTip ? "Hide Tip" : "Show Tip"} 💡
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Nav arrows */}
            <motion.button onClick={goPrev} disabled={currentIndex === 0}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:translate-x-0 bg-shape-blue text-primary-foreground p-3 md:p-4 rounded-full shadow-bounce disabled:opacity-30"
              whileHover={currentIndex > 0 ? { scale: 1.2, x: -5 } : {}} whileTap={{ scale: 0.9 }}>
              <ChevronLeft size={30} />
            </motion.button>
            <motion.button onClick={goNext} disabled={currentIndex === lessons.length - 1}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-0 bg-shape-blue text-primary-foreground p-3 md:p-4 rounded-full shadow-bounce disabled:opacity-30"
              whileHover={currentIndex < lessons.length - 1 ? { scale: 1.2, x: 5 } : {}} whileTap={{ scale: 0.9 }}>
              <ChevronRight size={30} />
            </motion.button>
          </div>

          {/* Thumbnail nav */}
          <motion.div className="flex flex-wrap justify-center gap-2 mt-8"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            {lessons.map((l, i) => (
              <motion.button key={l.id}
                onClick={() => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i); setShowTip(false); }}
                className={`px-3 py-2 rounded-xl font-bubble text-sm transition-all ${i === currentIndex ? "ring-4 ring-primary bg-card shadow-bounce" : "bg-card/60 hover:bg-card"}`}
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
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