import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, RefreshCw, Trophy, CheckCircle, XCircle, Zap } from "lucide-react";
import confetti from "canvas-confetti";
import MathNavigation from "../components/layout/MathNavigation";
import FloatingShapes from "../components/layout/FloatingShapes";

// Compute factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

// Generate a multiple choice question
function generateQuestion(level) {
  // Easy: 0-5, Medium: 0-7, Hard: 0-10
  const maxN = level <= 0 ? 5 : level <= 1 ? 7 : 10;
  const n = Math.floor(Math.random() * (maxN + 1));
  const answer = factorial(n);

  // Generate wrong options (scaled to answer magnitude)
  const wrongSet = new Set();
  let attempts = 0;
  while (wrongSet.size < 3 && attempts < 200) {
    attempts++;
    const factor = answer > 1000 ? Math.floor(answer * (0.1 + Math.random() * 0.5)) : Math.floor(Math.random() * 20) + 1;
    const wrong = answer + (Math.random() > 0.5 ? factor : -factor);
    if (wrong > 0 && wrong !== answer) wrongSet.add(wrong);
  }

  const options = [answer, ...wrongSet].sort(() => Math.random() - 0.5);
  return { n, answer, options };
}

// Generate a fill-in-the-blank question (step in calculation)
function generateFillBlank(level) {
  // Easy: n=3 or 4, Medium: n=5 or 6, Hard: n=7 or 8
  const options = level <= 0 ? [3, 4] : level <= 1 ? [5, 6] : [7, 8];
  const n = options[Math.floor(Math.random() * options.length)];
  const steps = Array.from({ length: n }, (_, i) => n - i);
  const blankIndex = Math.floor(Math.random() * steps.length);
  const answer = steps[blankIndex];
  return { n, steps, blankIndex, answer };
}

const LEVEL_CONFIG = [
  { label: "Easy",   color: "bg-shape-green",  emoji: "🌱", description: "Factorials 0! to 5!" },
  { label: "Medium", color: "bg-shape-orange",  emoji: "🌻", description: "Factorials 0! to 7!" },
  { label: "Hard",   color: "bg-shape-red",     emoji: "🚀", description: "Factorials 0! to 10!" },
];

const COLORS = ["hsl(0,85%,60%)", "hsl(210,100%,55%)", "hsl(45,100%,55%)", "hsl(140,70%,45%)", "hsl(280,70%,60%)"];

const FactorialGame = () => {
  const [level, setLevel] = useState(0);
  const [gamePhase, setGamePhase] = useState("level-select"); // level-select | playing | result
  const [questionType, setQuestionType] = useState("mcq"); // mcq | fill
  const [question, setQuestion] = useState(null);
  const [fillBlank, setFillBlank] = useState(null);
  const [userInput, setUserInput] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalStars, setTotalStars] = useState(() => {
    try { return parseInt(localStorage.getItem("shapeGameStars") || "0", 10); } catch { return 0; }
  });
  const [feedback, setFeedback] = useState(null); // null | "correct" | "wrong"
  const [isAnimating, setIsAnimating] = useState(false);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [showSteps, setShowSteps] = useState(false);

  const makeQuestion = useCallback(() => {
    const type = Math.random() > 0.5 ? "mcq" : "fill";
    setQuestionType(type);
    if (type === "mcq") {
      setQuestion(generateQuestion(level + 1));
      setFillBlank(null);
    } else {
      setFillBlank(generateFillBlank(level + 1));
      setQuestion(null);
    }
    setFeedback(null);
    setIsAnimating(false);
    setUserInput("");
    setShowSteps(false);
  }, [level]);

  useEffect(() => {
    if (gamePhase === "playing") makeQuestion();
  }, [gamePhase, makeQuestion]);

  const celebrate = () => {
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ['#ff6b6b', '#4ecdc4', '#f9ca24', '#6c5ce7'] });
    const u = new SpeechSynthesisUtterance("Fantastic! You got it right!");
    u.rate = 0.9; u.pitch = 1.3; speechSynthesis.speak(u);
  };

  const handleMCQ = (option) => {
    if (isAnimating || !question) return;
    setIsAnimating(true);
    setQuestionsAnswered(q => q + 1);

    if (option === question.answer) {
      setFeedback("correct");
      setScore(s => s + 10 + streak * 2);
      setStreak(s => s + 1);
      const ns = totalStars + 1;
      setTotalStars(ns);
      try { localStorage.setItem("shapeGameStars", ns.toString()); } catch { }
      celebrate();
      setTimeout(makeQuestion, 1600);
    } else {
      setFeedback("wrong");
      setStreak(0);
      const u = new SpeechSynthesisUtterance(`Oops! The answer was ${question.answer}. Try the next one!`);
      u.rate = 0.85; speechSynthesis.speak(u);
      setTimeout(makeQuestion, 2000);
    }
  };

  const handleFill = () => {
    if (!fillBlank || isAnimating) return;
    const ans = parseInt(userInput, 10);
    setIsAnimating(true);
    setQuestionsAnswered(q => q + 1);

    if (ans === fillBlank.answer) {
      setFeedback("correct");
      setScore(s => s + 15 + streak * 2);
      setStreak(s => s + 1);
      const ns = totalStars + 1;
      setTotalStars(ns);
      try { localStorage.setItem("shapeGameStars", ns.toString()); } catch { }
      celebrate();
      setTimeout(makeQuestion, 1600);
    } else {
      setFeedback("wrong");
      setStreak(0);
      setTimeout(makeQuestion, 2000);
    }
  };

  const resetGame = () => {
    setScore(0);
    setStreak(0);
    setQuestionsAnswered(0);
    setGamePhase("level-select");
  };

  // Level select screen
  if (gamePhase === "level-select") {
    return (
      <div className="min-h-screen gradient-sky relative overflow-hidden">
        <FloatingShapes />
        <MathNavigation />
        <main className="relative z-10 pt-28 pb-12 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 className="font-bubble text-5xl md:text-6xl text-foreground mb-4"
              initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              Factorial Game! 🎮
            </motion.h1>
            <p className="font-nunito text-xl text-muted-foreground mb-10">
              Choose your level and test your factorial powers!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {LEVEL_CONFIG.map((cfg, i) => (
                <motion.button key={i}
                  onClick={() => { setLevel(i); setGamePhase("playing"); }}
                  className={`shape-card bg-card p-8 text-center`}
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -8, scale: 1.03 }} whileTap={{ scale: 0.97 }}
                >
                  <div className="text-5xl mb-4">{cfg.emoji}</div>
                  <div className={`w-14 h-14 ${cfg.color} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                    <span className="text-white font-bubble text-xl">{i + 1}</span>
                  </div>
                  <h3 className="font-bubble text-2xl text-foreground mb-2">{cfg.label}</h3>
                  <p className="font-nunito text-muted-foreground text-sm">{cfg.description}</p>
                </motion.button>
              ))}
            </div>

            <motion.div className="shape-card bg-card p-6 max-w-md mx-auto"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <p className="font-bubble text-2xl text-foreground mb-2">⭐ Total Stars: {totalStars}</p>
              <p className="font-nunito text-muted-foreground">Keep earning stars to unlock achievements!</p>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-sky relative overflow-hidden">
      <FloatingShapes />
      <MathNavigation />

      <main className="relative z-10 pt-28 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h1 className="font-bubble text-4xl md:text-5xl text-center text-foreground mb-6"
            initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            {LEVEL_CONFIG[level].emoji} {LEVEL_CONFIG[level].label} Level
          </motion.h1>

          {/* Scoreboard */}
          <motion.div className="flex justify-center gap-4 mb-8 flex-wrap"
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
            {[
              { icon: Trophy, label: `Score: ${score}`, color: "text-shape-yellow" },
              { icon: Zap, label: `Streak: ${streak}🔥`, color: "text-shape-orange" },
              { icon: Star, label: `Stars: ${totalStars}`, color: "text-shape-yellow" },
            ].map(({ icon: Icon, label, color }, i) => (
              <div key={i} className="bg-card px-6 py-3 rounded-full shadow-card flex items-center gap-2">
                <Icon className={color} size={22} />
                <span className="font-bubble text-xl">{label}</span>
              </div>
            ))}
          </motion.div>

          {/* Question Area */}
          <AnimatePresence mode="wait">
            {questionType === "mcq" && question && (
              <motion.div key="mcq" className="shape-card bg-card p-8 max-w-2xl mx-auto mb-8 text-center"
                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }} transition={{ type: "spring", stiffness: 200 }}>
                
                <h2 className="font-bubble text-3xl md:text-4xl text-foreground mb-2">
                  What is <span className="text-primary">{question.n}!</span>?
                </h2>
                <p className="font-nunito text-muted-foreground mb-2">
                  {question.n}! = {Array.from({ length: question.n }, (_, i) => question.n - i).join(" × ") || "1"}
                </p>

                {/* Show steps toggle */}
                <motion.button onClick={() => setShowSteps(s => !s)}
                  className="bg-shape-yellow/30 px-4 py-2 rounded-full font-nunito text-sm mb-5 font-bold"
                  whileHover={{ scale: 1.05 }}>
                  {showSteps ? "Hide" : "Show"} Steps 💡
                </motion.button>

                <AnimatePresence>
                  {showSteps && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} className="bg-muted rounded-xl p-4 mb-4">
                      <div className="flex items-center justify-center flex-wrap gap-2">
                        {Array.from({ length: question.n || 1 }, (_, i) => (question.n || 1) - i).map((num, i) => (
                          <motion.div key={i} className="flex items-center gap-1"
                            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.1 }}>
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bubble text-lg text-white"
                              style={{ backgroundColor: COLORS[i % COLORS.length] }}>{num}</div>
                            {i < (question.n || 1) - 1 && <span className="font-bold text-muted-foreground">×</span>}
                          </motion.div>
                        ))}
                        <span className="font-bubble text-xl text-muted-foreground">= {question.answer}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Options */}
                <div className="grid grid-cols-2 gap-4">
                  {question.options.map((opt, i) => (
                    <motion.button key={i} onClick={() => handleMCQ(opt)}
                      disabled={isAnimating}
                      className={`py-4 rounded-2xl font-bubble text-2xl text-primary-foreground shadow-md transition-all ${
                        feedback === "correct" && opt === question.answer ? "ring-4 ring-white" :
                        feedback === "wrong" && opt !== question.answer ? "opacity-50" : ""
                      }`}
                      style={{ backgroundColor: COLORS[i] }}
                      whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}>
                      {opt}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {questionType === "fill" && fillBlank && (
              <motion.div key="fill" className="shape-card bg-card p-8 max-w-2xl mx-auto mb-8 text-center"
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
                      initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.1 }}>
                      {i === fillBlank.blankIndex ? (
                        <motion.div
                          className="w-16 h-14 rounded-xl border-4 border-dashed border-primary flex items-center justify-center font-bubble text-2xl text-primary"
                          animate={{ borderColor: ["hsl(210,100%,55%)", "hsl(280,70%,60%)", "hsl(210,100%,55%)"] }}
                          transition={{ duration: 2, repeat: Infinity }}>
                          ?
                        </motion.div>
                      ) : (
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center font-bubble text-xl text-white"
                          style={{ backgroundColor: COLORS[i % COLORS.length] }}>{num}</div>
                      )}
                      {i < fillBlank.steps.length - 1 && <span className="font-bold text-muted-foreground">×</span>}
                    </motion.div>
                  ))}
                </div>

                <div className="flex gap-3 justify-center flex-wrap">
                  <input
                    type="number" value={userInput}
                    onChange={e => setUserInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleFill()}
                    className="w-28 text-center rounded-2xl border-4 border-primary px-4 py-3 font-bubble text-2xl text-primary focus:outline-none focus:ring-4 focus:ring-primary/40"
                    placeholder="?" min="0" max="720"
                  />
                  <motion.button onClick={handleFill} disabled={isAnimating || !userInput}
                    className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bubble text-xl disabled:opacity-50"
                    whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                    Check! ✅
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Feedback overlay */}
          <AnimatePresence>
            {feedback && (
              <motion.div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
                initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}>
                <div className="flex flex-col items-center gap-2">
                  {feedback === "correct" ? (
                    <CheckCircle size={80} className="text-shape-green" />
                  ) : (
                    <XCircle size={80} className="text-destructive" />
                  )}
                  <span className="font-bubble text-3xl text-foreground bg-card px-6 py-2 rounded-full shadow-card">
                    {feedback === "correct" ? "🎉 Correct!" : "💪 Keep Going!"}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls */}
          <div className="flex gap-4 justify-center flex-wrap">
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

          {/* Questions answered counter */}
          <motion.div className="text-center mt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="font-nunito text-muted-foreground">
              Questions answered: <strong className="text-foreground">{questionsAnswered}</strong>
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default FactorialGame;