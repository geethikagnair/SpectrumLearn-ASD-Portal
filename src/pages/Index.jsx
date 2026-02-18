import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Gamepad2, Star, Calculator, Brain, Sparkles } from "lucide-react";
import Navigation from "../components/layout/Navigation";
import FloatingShapes from "../components/layout/FloatingShapes";
import ShapeSVG from "../components/shapes/ShapeSVG";

const Index = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Learn Shapes",
      description: "Discover circles, squares, triangles and more!",
      color: "bg-shape-green",
      link: "/learn"
    },
    {
      icon: Gamepad2,
      title: "Play Games",
      description: "Fun matching games to test your skills!",
      color: "bg-shape-orange",
      link: "/game"
    },
    {
      icon: Star,
      title: "Earn Stars",
      description: "Collect stars and celebrate your wins!",
      color: "bg-shape-yellow",
      link: "/rewards"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 12 }
    }
  };

  return (
    <div className="min-h-screen gradient-sky relative overflow-hidden">
      <FloatingShapes />
      <Navigation />

      <main className="relative z-10 pt-28 pb-12 px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Hero Section */}
          <motion.div variants={itemVariants} className="mb-12">
            <motion.h1
              className="font-bubble text-5xl md:text-7xl text-foreground mb-6"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Welcome to{" "}
              <span className="rainbow-text">Shape Studio!</span>
            </motion.h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-nunito max-w-2xl mx-auto">
              Learn about shapes and maths in a fun and exciting way! 🎉
            </p>
          </motion.div>

          {/* =============================================
              LEARN MATH FACTORIAL — FEATURED BANNER
              ============================================= */}
          <motion.div variants={itemVariants} className="mb-12">
            <Link to="/factorial">
              <motion.div
                className="relative overflow-hidden rounded-3xl p-8 md:p-10 text-center shadow-bounce cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, hsl(210,100%,55%) 0%, hsl(280,70%,60%) 50%, hsl(330,80%,65%) 100%)"
                }}
                whileHover={{ scale: 1.03, y: -6 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Animated background particles */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full opacity-20"
                    style={{
                      width: `${20 + i * 10}px`,
                      height: `${20 + i * 10}px`,
                      backgroundColor: "white",
                      left: `${10 + i * 12}%`,
                      top: `${10 + (i % 3) * 30}%`,
                    }}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
                    transition={{ duration: 2 + i * 0.4, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}

                <div className="relative z-10">
                  <motion.div
                    className="flex items-center justify-center gap-3 mb-4"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Brain size={48} className="text-white" />
                    <Calculator size={48} className="text-white" />
                    <Sparkles size={48} className="text-yellow-200" />
                  </motion.div>

                  <motion.div
                    className="inline-block bg-white/20 text-white text-sm font-bold px-4 py-1 rounded-full mb-3"
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  >
                    ✨ NEW — Maths Learning Zone!
                  </motion.div>

                  <h2 className="font-bubble text-3xl md:text-5xl text-white mb-3">
                    Learn Maths: Factorial! 🔢
                  </h2>

                  <p className="font-nunito text-lg text-white/90 max-w-xl mx-auto mb-5">
                    Discover the magic of factorial through interactive games, step-by-step animations, 
                    and beautiful visualisations designed for every learner!
                  </p>

                  <motion.div
                    className="inline-flex items-center gap-3 bg-white text-shape-purple font-bubble text-xl px-8 py-4 rounded-full shadow-md"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Calculator size={24} />
                    Start Learning Factorial! 🚀
                  </motion.div>

                  <div className="flex justify-center gap-6 mt-5 text-white/80 font-nunito text-sm">
                    {["📚 Visual Lessons", "🎮 Fun Games", "🔭 Animations"].map(txt => (
                      <span key={txt} className="font-bold">{txt}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Animated Shapes Display */}
          <motion.div
            className="flex justify-center gap-4 md:gap-8 mb-16 flex-wrap"
            variants={itemVariants}
          >
            <ShapeSVG shape="circle" color="hsl(0, 85%, 60%)" size={80} />
            <ShapeSVG shape="square" color="hsl(210, 100%, 55%)" size={80} />
            <ShapeSVG shape="triangle" color="hsl(45, 100%, 55%)" size={80} />
            <ShapeSVG shape="star" color="hsl(280, 70%, 60%)" size={80} />
            <ShapeSVG shape="heart" color="hsl(330, 80%, 65%)" size={80} />
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            variants={containerVariants}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                custom={index}
              >
                <Link to={feature.link}>
                  <motion.div
                    className="shape-card bg-card p-8 text-center"
                    whileHover={{
                      y: -10,
                      rotate: [-1, 1, 0],
                      transition: { rotate: { duration: 0.3 } }
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.div
                      className={`w-20 h-20 ${feature.color} rounded-full mx-auto mb-4 flex items-center justify-center`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <feature.icon size={40} className="text-primary-foreground" />
                    </motion.div>
                    <h2 className="font-bubble text-2xl text-foreground mb-2">
                      {feature.title}
                    </h2>
                    <p className="text-muted-foreground font-nunito">
                      {feature.description}
                    </p>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Start Button */}
          <motion.div variants={itemVariants}>
            <Link to="/learn">
              <motion.button
                className="bg-primary text-primary-foreground font-bubble text-2xl px-12 py-5 rounded-full shadow-bounce pulse-glow"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Start Learning! 🚀
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default Index;