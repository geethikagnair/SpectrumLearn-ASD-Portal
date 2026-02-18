/**
 * FactorialLanding.jsx  ("/factorial")
 * Landing page for the Math Fun portal — uses MathNavigation.
 */
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, Gamepad2, BarChart3, Sparkles, Star, Zap, Brain } from "lucide-react";
import MathNavigation from "../components/layout/MathNavigation";
import FloatingShapes from "../components/layout/FloatingShapes";

const FactorialLanding = () => {
  const modules = [
    {
      icon: BookOpen,
      title: "Learn Factorial",
      description: "Discover what factorial means with animated visual storytelling from 0! to 10!!",
      color: "bg-shape-blue",
      link: "/factorial/learn",
      emoji: "📚",
      badge: "Start Here"
    },
    {
      icon: Gamepad2,
      title: "Factorial Game",
      description: "Play exciting MCQ and fill-in-the-blank games across 3 difficulty levels!",
      color: "bg-shape-orange",
      link: "/factorial/game",
      emoji: "🎮",
      badge: "Play Now"
    },
    {
      icon: BarChart3,
      title: "Visual Explorer",
      description: "Watch factorials come alive with animated bar charts, step animations and arrangement grids!",
      color: "bg-shape-purple",
      link: "/factorial/visualise",
      emoji: "🔭",
      badge: "Explore"
    }
  ];

  const funFacts = [
    { number: "0!", value: "= 1",         emoji: "🤩" },
    { number: "1!", value: "= 1",         emoji: "😊" },
    { number: "2!", value: "= 2",         emoji: "✌️" },
    { number: "3!", value: "= 6",         emoji: "🌟" },
    { number: "4!", value: "= 24",        emoji: "🎉" },
    { number: "5!", value: "= 120",       emoji: "🚀" },
    { number: "6!", value: "= 720",       emoji: "💎" },
    { number: "7!", value: "= 5,040",     emoji: "🏆" },
    { number: "8!", value: "= 40,320",    emoji: "🌈" },
    { number: "9!", value: "= 362,880",   emoji: "🤯" },
    { number: "10!", value: "= 3,628,800", emoji: "🔥" },
  ];

  const containerVariants = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };
  const itemVariants = {
    hidden:  { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 90, damping: 14 } }
  };

  return (
    <div className="min-h-screen gradient-sky relative overflow-hidden">
      <FloatingShapes />
      <MathNavigation />

      <main className="relative z-10 pt-28 pb-16 px-4">
        <motion.div
          className="max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Hero */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <motion.div
              className="inline-flex items-center gap-3 bg-card px-6 py-3 rounded-full shadow-card mb-6"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <Brain className="text-shape-purple" size={28} />
              <span className="font-bubble text-xl text-shape-purple">Maths Learning Zone</span>
              <Sparkles className="text-shape-yellow" size={24} />
            </motion.div>

            <motion.h1
              className="font-bubble text-5xl md:text-7xl text-foreground mb-5"
              animate={{ scale: [1, 1.015, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Let's Learn{" "}
              <span className="rainbow-text">Factorial!</span>
            </motion.h1>

            <p className="text-xl md:text-2xl text-muted-foreground font-nunito max-w-2xl mx-auto mb-4">
              Factorial is a special maths superpower! When you see <strong>!</strong>, multiply all numbers from 1 up to that number! 🌟
            </p>

            <motion.div
              className="inline-block bg-card px-8 py-4 rounded-2xl shadow-card"
              whileHover={{ scale: 1.03 }}
            >
              <p className="font-bubble text-2xl md:text-3xl text-primary">
                5! = 5 × 4 × 3 × 2 × 1 = 120 🎉
              </p>
            </motion.div>
          </motion.div>

          {/* Factorial facts strip — 0! to 10! */}
          <motion.div variants={itemVariants} className="mb-14">
            <h2 className="font-bubble text-3xl text-center text-foreground mb-6">
              Quick Facts — 0! to 10! ⚡
            </h2>
            <div className="flex flex-wrap justify-center gap-2">
              {funFacts.map((fact, i) => (
                <motion.div
                  key={fact.number}
                  className="bg-card px-4 py-3 rounded-2xl shadow-card text-center min-w-[86px]"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.25 + i * 0.07, type: "spring" }}
                  whileHover={{ y: -6, rotate: [-1, 1, 0] }}
                >
                  <div className="text-2xl mb-1">{fact.emoji}</div>
                  <p className="font-bubble text-base text-primary leading-tight">{fact.number}</p>
                  <p className="font-nunito text-xs font-bold text-muted-foreground">{fact.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Module Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14"
            variants={containerVariants}
          >
            {modules.map((mod, index) => (
              <motion.div key={mod.title} variants={itemVariants} custom={index}>
                <Link to={mod.link}>
                  <motion.div
                    className="shape-card bg-card p-8 text-center relative overflow-hidden"
                    whileHover={{ y: -10 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <motion.div
                      className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {mod.badge}
                    </motion.div>
                    <motion.div
                      className={`w-20 h-20 ${mod.color} rounded-full mx-auto mb-4 flex items-center justify-center`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <mod.icon size={38} className="text-primary-foreground" />
                    </motion.div>
                    <div className="text-4xl mb-3">{mod.emoji}</div>
                    <h2 className="font-bubble text-2xl text-foreground mb-2">{mod.title}</h2>
                    <p className="text-muted-foreground font-nunito text-sm leading-relaxed">
                      {mod.description}
                    </p>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Why Factorial is Awesome */}
          <motion.div
            variants={itemVariants}
            className="shape-card bg-gradient-to-br from-shape-blue/20 to-shape-purple/20 p-8 max-w-3xl mx-auto text-center mb-10"
          >
            <Zap className="w-14 h-14 mx-auto text-shape-yellow mb-4" />
            <h3 className="font-bubble text-3xl text-foreground mb-3">Why is Factorial Amazing? 🤔</h3>
            <p className="font-nunito text-lg text-muted-foreground leading-relaxed">
              Factorial helps us count the number of ways we can arrange things!
              If you have 3 different coloured blocks, there are <strong className="text-primary">3! = 6</strong> different
              ways to arrange them. And with 10 blocks, there are <strong className="text-primary">10! = 3,628,800</strong> ways! 🌈
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="text-center">
            <Link to="/factorial/learn">
              <motion.button
                className="bg-primary text-primary-foreground font-bubble text-2xl px-14 py-5 rounded-full shadow-bounce pulse-glow"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Learning! 🚀
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default FactorialLanding;