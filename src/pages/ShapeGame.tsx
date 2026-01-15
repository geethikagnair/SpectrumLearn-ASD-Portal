import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, RefreshCw, Trophy } from "lucide-react";
import confetti from "canvas-confetti";
import Navigation from "../components/layout/Navigation";
import FloatingShapes from "../components/layout/FloatingShapes";
import ShapeSVG from "../components/shapes/ShapeSVG";

interface GameShape {
  name: string;
  shape: string;
  color: string;
}

const ShapeGame = () => {
  const allShapes: GameShape[] = [
    { name: "Circle", shape: "circle", color: "hsl(0, 85%, 60%)" },
    { name: "Square", shape: "square", color: "hsl(210, 100%, 55%)" },
    { name: "Triangle", shape: "triangle", color: "hsl(45, 100%, 55%)" },
    { name: "Rectangle", shape: "rectangle", color: "hsl(140, 70%, 45%)" },
    { name: "Star", shape: "star", color: "hsl(280, 70%, 60%)" },
    { name: "Heart", shape: "heart", color: "hsl(330, 80%, 65%)" },
    { name: "Diamond", shape: "diamond", color: "hsl(175, 70%, 45%)" },
    { name: "Oval", shape: "oval", color: "hsl(25, 100%, 55%)" },
  ];

  const [targetShape, setTargetShape] = useState<GameShape | null>(null);
  const [options, setOptions] = useState<GameShape[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [totalStars, setTotalStars] = useState(() => {
    const saved = localStorage.getItem("shapeGameStars");
    return saved ? parseInt(saved, 10) : 0;
  });

  // Load streak from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/streak")
      .then(res => res.json())
      .then(data => setStreak(data.streak))
      .catch(err => console.error("Error loading streak:", err));
  }, []);

  const generateQuestion = useCallback(() => {
    const shuffled = [...allShapes].sort(() => Math.random() - 0.5);
    const target = shuffled[0];
    const gameOptions = shuffled.slice(0, 4).sort(() => Math.random() - 0.5);

    setTargetShape(target);
    setOptions(gameOptions);
    setFeedback(null);
    setIsAnimating(false);
  }, []);

  useEffect(() => {
    generateQuestion();
  }, [generateQuestion]);

  const celebrateSuccess = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#f9ca24", "#6c5ce7"],
    });

    const utterance = new SpeechSynthesisUtterance(
      "Great job! That's correct!"
    );
    utterance.rate = 0.9;
    utterance.pitch = 1.3;
    speechSynthesis.speak(utterance);
  };

  const handleAnswer = (selected: GameShape) => {
    if (isAnimating || !targetShape) return;

    setIsAnimating(true);

    if (selected.name === targetShape.name) {
      setFeedback("correct");
      setScore(prev => prev + 10);

      // ⭐ Update stars in backend
      fetch("http://localhost:5000/api/stars/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      })
        .then(res => res.json())
        .then(data => {
          setTotalStars(data.stars);
          localStorage.setItem("shapeGameStars", data.stars.toString());
        });

      // ⭐ Update daily streak in backend
      fetch("http://localhost:5000/api/streak/increment", {
        method: "POST",
      })
        .then(res => res.json())
        .then(data => {
          setStreak(data.streak);
        });

      celebrateSuccess();

      setTimeout(() => {
        generateQuestion();
      }, 1500);
    } else {
      setFeedback("wrong");

      const utterance = new SpeechSynthesisUtterance("Oops! Try again!");
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);

      setTimeout(() => {
        setFeedback(null);
        setIsAnimating(false);
      }, 1000);
    }
  };

  const resetGame = () => {
    setScore(0);
    generateQuestion();
  };

  return (
    <div className="min-h-screen gradient-sky relative overflow-hidden">
      <FloatingShapes />
      <Navigation />

      <main className="relative z-10 pt-28 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            className="font-bubble text-4xl md:text-6xl text-center text-foreground mb-6"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            Find the Shape! 🎮
          </motion.h1>

          {/* Score Board */}
          <motion.div
            className="flex justify-center gap-4 mb-8 flex-wrap"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="bg-card px-6 py-3 rounded-full shadow-card flex items-center gap-2">
              <Trophy className="text-shape-yellow" size={24} />
              <span className="font-bubble text-xl">Score: {score}</span>
            </div>

            <div className="bg-card px-6 py-3 rounded-full shadow-card flex items-center gap-2">
              <Star className="text-shape-orange" size={24} />
              <span className="font-bubble text-xl">Streak: {streak}🔥</span>
            </div>

            <div className="bg-card px-6 py-3 rounded-full shadow-card flex items-center gap-2">
              <Star
                className="text-shape-yellow fill-shape-yellow"
                size={24}
              />
              <span className="font-bubble text-xl">
                Stars: {totalStars}
              </span>
            </div>
          </motion.div>

          {/* Question */}
          {targetShape && (
            <motion.div
              className="shape-card bg-card p-8 text-center max-w-xl mx-auto mb-8"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <h2 className="font-bubble text-3xl md:text-4xl mb-4 text-foreground">
                Find the <span className="text-primary">{targetShape.name}</span>!
              </h2>

              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ShapeSVG
                  shape={targetShape.shape}
                  color={targetShape.color}
                  size={120}
                  className="mx-auto"
                />
              </motion.div>
            </motion.div>
          )}

          {/* Options Grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {options.map((option, index) => (
              <motion.button
                key={`${option.name}-${index}`}
                onClick={() => handleAnswer(option)}
                className={`shape-card bg-card p-6 text-center`}
                whileHover={{ scale: 1.05, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
                disabled={isAnimating}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ShapeSVG
                  shape={option.shape}
                  color={option.color}
                  size={80}
                  className="mx-auto mb-2"
                  animate={false}
                />
                <span className="font-bubble text-lg text-foreground">
                  {option.name}
                </span>
              </motion.button>
            ))}
          </motion.div>

          {/* Feedback animation */}
          <AnimatePresence>
            {feedback && (
              <motion.div
                className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
              >
                <div className={`text-8xl ${feedback === "correct" ? "animate-bounce" : "animate-wiggle"}`}>
                  {feedback === "correct" ? "⭐" : "💫"}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Reset button */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <motion.button
              onClick={resetGame}
              className="bg-shape-blue text-primary-foreground px-8 py-4 rounded-full font-bubble text-xl flex items-center gap-2 mx-auto"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <RefreshCw size={24} />
              New Game
            </motion.button>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default ShapeGame;
