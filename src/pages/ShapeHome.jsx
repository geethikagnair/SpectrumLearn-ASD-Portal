/**
 * ShapeHome.jsx  ("/shape")
 * Dedicated Shape Fun home — mirrors the original Index.jsx but
 * with ShapeNavigation and a "back to portal" awareness.
 */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Gamepad2, Star, Target } from "lucide-react";
import ShapeNavigation from "../components/layout/ShapeNavigation";
import FloatingShapes from "../components/layout/FloatingShapes";
import ShapeSVG from "../components/shapes/ShapeSVG";

const ShapeHome = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Learn Shapes",
      description: "Discover circles, squares, triangles and more!",
      color: "bg-shape-green",
      link: "/learn",
      emoji: "📚"
    },
    {
      icon: Gamepad2,
      title: "Play Games",
      description: "Fun matching games to test your skills!",
      color: "bg-shape-orange",
      link: "/game",
      emoji: "🎮"
    },
    {
      icon: Star,
      title: "Earn Stars",
      description: "Collect stars and celebrate your wins!",
      color: "bg-shape-yellow",
      link: "/rewards",
      emoji: "⭐"
    },
    {
      icon: Target,
      title: "Track Progress",
      description: "Set goals and celebrate milestones!",
      color: "bg-shape-purple",
      link: "/progress",
      emoji: "📊"
    }
  ];

  const containerVariants = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  const itemVariants = {
    hidden:  { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 12 } }
  };

  return (
    <div className="min-h-screen gradient-sky relative overflow-hidden">
      <FloatingShapes />
      <ShapeNavigation />

      <main className="relative z-10 pt-28 pb-12 px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Hero */}
          <motion.div variants={itemVariants} className="mb-12">
            <motion.h1
              className="font-bubble text-5xl md:text-7xl text-foreground mb-5"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              Welcome to{" "}
              <span className="rainbow-text">Shape Studio!</span> 🔷
            </motion.h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-nunito max-w-2xl mx-auto">
              Learn about shapes in a fun and exciting way! 🎉
            </p>
          </motion.div>

          {/* Animated Shapes Display */}
          <motion.div
            className="flex justify-center gap-4 md:gap-8 mb-14 flex-wrap"
            variants={itemVariants}
          >
            {[
              { shape: "circle",   color: "hsl(0,85%,60%)" },
              { shape: "square",   color: "hsl(210,100%,55%)" },
              { shape: "triangle", color: "hsl(45,100%,55%)" },
              { shape: "star",     color: "hsl(280,70%,60%)" },
              { shape: "heart",    color: "hsl(330,80%,65%)" },
            ].map(s => (
              <ShapeSVG key={s.shape} shape={s.shape} color={s.color} size={80} />
            ))}
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-12"
            variants={containerVariants}
          >
            {features.map((f, i) => (
              <motion.div key={f.title} variants={itemVariants} custom={i}>
                <Link to={f.link}>
                  <motion.div
                    className="shape-card bg-card p-6 text-center"
                    whileHover={{ y: -8, rotate: [-1, 1, 0] }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <motion.div
                      className={`w-16 h-16 ${f.color} rounded-full mx-auto mb-3 flex items-center justify-center`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <f.icon size={32} className="text-primary-foreground" />
                    </motion.div>
                    <div className="text-3xl mb-2">{f.emoji}</div>
                    <h2 className="font-bubble text-xl text-foreground mb-1">{f.title}</h2>
                    <p className="text-muted-foreground font-nunito text-sm">{f.description}</p>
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

export default ShapeHome;