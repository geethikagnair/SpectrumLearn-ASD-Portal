import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Trophy, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import Navigation from "../components/layout/Navigation";
import FloatingShapes from "../components/layout/FloatingShapes";

const Rewards = () => {
  const [totalStars, setTotalStars] = useState(0);

  // Fetch stars from backend on load
  useEffect(() => {
    fetch("http://localhost:5000/api/stars")
      .then(res => res.json())
      .then(data => {
        setTotalStars(data.stars);
        localStorage.setItem("shapeGameStars", data.stars.toString());
      })
      .catch(err => console.error("Error fetching stars:", err));
  }, []);

  const celebrate = () => {
    confetti({
      particleCount: 150,
      spread: 180,
      origin: { y: 0.5 },
    });
  };

  const achievements = [
    { id: "first-star", starsRequired: 1, title: "First Star!",  emoji: "⭐" },
    { id: "five-stars", starsRequired: 5, title: "Star Collector", emoji: "🌟" },
    { id: "ten-stars", starsRequired: 10, title: "Shape Master", emoji: "👑" },
    { id: "twenty-stars", starsRequired: 20, title: "Super Learner", emoji: "🚀" },
    { id: "fifty-stars", starsRequired: 50, title: "Shape Champion", emoji: "🏆" },
    { id: "hundred-stars", starsRequired: 100, title: "Shape Legend", emoji: "💎" },
  ].map(a => ({
    ...a,
    unlocked: totalStars >= a.starsRequired
  }));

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
            Your Rewards! 🎉
          </motion.h1>

          {/* Star total */}
          <motion.div
            className="shape-card bg-gradient-to-br from-shape-yellow to-shape-orange p-8 text-center max-w-md mx-auto mb-12"
            onClick={celebrate}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <Star className="w-24 h-24 mx-auto text-primary-foreground fill-primary-foreground" />
            <h2 className="font-bubble text-5xl md:text-6xl mt-4">
              {totalStars}
            </h2>
            <p className="font-nunito text-xl mt-2">Total Stars Collected!</p>
          </motion.div>

          {/* Achievements */}
          <motion.h2
            className="font-bubble text-3xl text-center mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Trophy className="inline mr-2 text-shape-yellow" size={32} />
            Achievements
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`shape-card p-6 text-center ${
                  achievement.unlocked ? "bg-card" : "bg-muted/50 opacity-60"
                }`}
              >
                <div className="text-5xl mb-3">
                  {achievement.unlocked ? achievement.emoji : "🔒"}
                </div>
                <h3 className="font-bubble text-xl mb-1">{achievement.title}</h3>

                <div className="flex items-center justify-center gap-1">
                  <Star size={16} />
                  <span className="font-bubble text-sm">
                    {achievement.starsRequired} stars
                  </span>
                </div>

                {achievement.unlocked && (
                  <div className="mt-2">
                    <span className="bg-shape-green text-white px-3 py-1 rounded-full text-sm font-bold">
                      ✓ Unlocked!
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="shape-card bg-card p-6 max-w-lg mx-auto">
              <Sparkles className="w-12 h-12 mx-auto text-shape-purple mb-3" />
              <p className="font-bubble text-2xl mb-2">
                Keep Playing to Earn More Stars!
              </p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Rewards;
