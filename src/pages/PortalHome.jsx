/**
 * PortalHome.jsx  ("/")
 * The main entry point — two equal portals: Shape Fun & Math Fun (Factorial).
 * Title: "Learn & Play!" — covers both domains.
 * When clicked, each portal goes to its own dedicated section with its own nav.
 */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";

// Floating decorative element
const FloatDot = ({ x, y, size, color, delay }) => (
  <motion.div
    className="absolute rounded-full opacity-30 pointer-events-none"
    style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, backgroundColor: color }}
    animate={{ y: [0, -18, 0], scale: [1, 1.15, 1] }}
    transition={{ duration: 3.5, repeat: Infinity, delay, ease: "easeInOut" }}
  />
);

const dots = [
  { x: 5,  y: 15, size: 28, color: "hsl(210,100%,55%)", delay: 0 },
  { x: 12, y: 70, size: 18, color: "hsl(45,100%,55%)",  delay: 0.4 },
  { x: 20, y: 35, size: 22, color: "hsl(140,70%,45%)",  delay: 0.8 },
  { x: 78, y: 20, size: 24, color: "hsl(280,70%,60%)",  delay: 0.2 },
  { x: 85, y: 60, size: 20, color: "hsl(0,85%,60%)",    delay: 0.6 },
  { x: 90, y: 80, size: 32, color: "hsl(330,80%,65%)",  delay: 1.0 },
  { x: 50, y: 5,  size: 16, color: "hsl(45,100%,55%)",  delay: 0.3 },
  { x: 35, y: 88, size: 26, color: "hsl(175,70%,45%)",  delay: 0.7 },
];

const PortalHome = () => {
  const containerVariants = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.18 } }
  };
  const itemVariants = {
    hidden:  { y: 48, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 90, damping: 14 } }
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col"
      style={{ background: "linear-gradient(160deg, hsl(200,100%,95%) 0%, hsl(270,60%,97%) 60%, hsl(200,100%,93%) 100%)" }}
    >
      {/* Background decorative dots */}
      {dots.map((d, i) => <FloatDot key={i} {...d} />)}

      {/* Minimal top bar */}
      <motion.div
        className="relative z-10 flex items-center justify-between px-6 pt-5 pb-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center gap-2">
          <motion.div
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-shape-blue to-shape-purple flex items-center justify-center"
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Sparkles size={20} className="text-white" />
          </motion.div>
          <span className="font-bubble text-xl text-foreground">SpectrumLearn!</span>
        </div>
        <div className="flex items-center gap-1">
          <Star size={18} className="text-shape-yellow fill-shape-yellow" />
          <span className="font-nunito text-sm font-bold text-muted-foreground">For Autism Kids</span>
        </div>
      </motion.div>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8">
        <motion.div
          className="max-w-5xl w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Hero heading */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <motion.h1
              className="font-bubble text-5xl md:text-7xl text-foreground mb-4"
              animate={{ scale: [1, 1.015, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Welcome to{" "}
              <span className="rainbow-text">SpectrumLearn!</span> 🌟
            </motion.h1>
            <p className="font-nunito text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Choose your adventure — explore shapes or dive into maths!
            </p>
          </motion.div>

          {/* Two portal cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
          >
            {/* ── SHAPE FUN PORTAL ── */}
            <Link to="/shape">
              <motion.div
                className="relative overflow-hidden rounded-3xl p-8 md:p-10 cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, hsl(210,100%,55%) 0%, hsl(140,70%,45%) 60%, hsl(175,70%,45%) 100%)",
                  boxShadow: "0 12px 40px -8px hsl(210,100%,55%,0.45)"
                }}
                whileHover={{ scale: 1.03, y: -8 }}
                whileTap={{ scale: 0.97 }}
              >
                {/* Animated background shapes */}
                {["🔴","🟦","🟡","🟢","🔷"].map((s, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-3xl opacity-20"
                    style={{ left: `${8 + i * 18}%`, top: `${5 + (i % 3) * 28}%` }}
                    animate={{ rotate: 360, scale: [1, 1.3, 1] }}
                    transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.4 }}
                  >
                    {s}
                  </motion.div>
                ))}

                <div className="relative z-10">
                  <motion.div
                    className="text-6xl mb-4 text-center"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    🔷
                  </motion.div>
                  <h2 className="font-bubble text-4xl md:text-5xl text-white text-center mb-3">
                    Shape Studio!
                  </h2>
                  <p className="font-nunito text-white/90 text-center text-lg mb-6">
                    Learn circles, squares, triangles and more through games and lessons!
                  </p>

                  <div className="flex flex-wrap justify-center gap-2 mb-6">
                    {["📚 Learn Shapes", "🎮 Shape Game", "⭐ Earn Stars", "📊 Progress"].map(t => (
                      <span key={t} className="bg-white/20 text-white text-sm font-bold px-3 py-1 rounded-full font-nunito">{t}</span>
                    ))}
                  </div>

                  <motion.div
                    className="bg-white text-shape-blue font-bubble text-xl px-8 py-4 rounded-full text-center shadow-md"
                    whileHover={{ scale: 1.06 }}
                    animate={{ boxShadow: ["0 4px 16px rgba(255,255,255,0.3)", "0 8px 32px rgba(255,255,255,0.5)", "0 4px 16px rgba(255,255,255,0.3)"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Enter Shape Studio! 🔷
                  </motion.div>
                </div>
              </motion.div>
            </Link>

            {/* ── MATH FUN PORTAL ── */}
            <Link to="/factorial">
              <motion.div
                className="relative overflow-hidden rounded-3xl p-8 md:p-10 cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, hsl(280,70%,55%) 0%, hsl(330,80%,60%) 60%, hsl(210,100%,55%) 100%)",
                  boxShadow: "0 12px 40px -8px hsl(280,70%,55%,0.45)"
                }}
                whileHover={{ scale: 1.03, y: -8 }}
                whileTap={{ scale: 0.97 }}
              >
                {/* Animated number particles */}
                {["1!", "2!", "3!", "4!", "5!"].map((n, i) => (
                  <motion.div
                    key={i}
                    className="absolute font-bubble text-2xl text-white opacity-20"
                    style={{ left: `${6 + i * 18}%`, top: `${8 + (i % 3) * 26}%` }}
                    animate={{ y: [0, -12, 0], scale: [1, 1.2, 1] }}
                    transition={{ duration: 2.5 + i * 0.3, repeat: Infinity, delay: i * 0.35 }}
                  >
                    {n}
                  </motion.div>
                ))}

                <div className="relative z-10">
                  <motion.div
                    className="text-6xl mb-4 text-center"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    🔢
                  </motion.div>
                  <h2 className="font-bubble text-4xl md:text-5xl text-white text-center mb-3">
                    Factorial Lab!
                  </h2>
                  <p className="font-nunito text-white/90 text-center text-lg mb-6">
                    Discover the magic of factorial with animations, games & visualisations!
                  </p>

                  <div className="flex flex-wrap justify-center gap-2 mb-6">
                    {["📚 Learn Factorial", "🎮 Factorial Game", "🔭 Visualise", "⭐ Rewards"].map(t => (
                      <span key={t} className="bg-white/20 text-white text-sm font-bold px-3 py-1 rounded-full font-nunito">{t}</span>
                    ))}
                  </div>

                  <motion.div
                    className="bg-white text-shape-purple font-bubble text-xl px-8 py-4 rounded-full text-center shadow-md"
                    whileHover={{ scale: 1.06 }}
                    animate={{ boxShadow: ["0 4px 16px rgba(255,255,255,0.3)", "0 8px 32px rgba(255,255,255,0.5)", "0 4px 16px rgba(255,255,255,0.3)"] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    Enter Factorial Lab! 🔢
                  </motion.div>
                </div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Bottom tagline */}
          <motion.div variants={itemVariants} className="text-center">
            <div className="inline-flex items-center gap-3 bg-white/70 backdrop-blur px-6 py-3 rounded-full shadow-sm">
              <span className="text-2xl">🌈</span>
              <span className="font-nunito font-bold text-muted-foreground">
                Designed with love for children with Autism Spectrum Disorder
              </span>
              <span className="text-2xl">💜</span>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default PortalHome;