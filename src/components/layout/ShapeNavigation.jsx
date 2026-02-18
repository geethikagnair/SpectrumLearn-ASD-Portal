/**
 * ShapeNavigation.jsx
 * Navigation bar shown on ALL Shape Fun pages (shapes learning, shape game, rewards, progress).
 * Has links back to the main home "/" and to each shape section.
 */
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, BookOpen, Gamepad2, Star, Target, ArrowLeft, Shield } from "lucide-react";

const ShapeNavigation = () => {
  const location = useLocation();

  const links = [
    { to: "/shape",    label: "Home",     icon: Home },
    { to: "/learn",    label: "Learn",    icon: BookOpen },
    { to: "/game",     label: "Game",     icon: Gamepad2 },
    { to: "/rewards",  label: "Rewards",  icon: Star },
    { to: "/progress", label: "Progress", icon: Target },
    { to: "/about",    label: "About",    icon: Shield },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
    >
      <div className="max-w-5xl mx-auto">
        <div
          className="rounded-2xl px-4 py-2 flex items-center justify-between gap-2 flex-wrap"
          style={{
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 4px 24px -4px rgba(80,120,200,0.18)"
          }}
        >
          {/* Brand */}
          <Link to="/">
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.div
                className="w-9 h-9 bg-shape-blue rounded-xl flex items-center justify-center"
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <span className="text-white font-bubble text-base">🔷</span>
              </motion.div>
              <span className="font-bubble text-lg text-shape-blue hidden sm:block">Shape Studio!</span>
            </motion.div>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-1 flex-wrap">
            {links.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to}>
                <motion.div
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bubble text-sm transition-all ${
                    isActive(to)
                      ? "bg-shape-blue text-white shadow-sm"
                      : "text-foreground hover:bg-shape-blue/10"
                  }`}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={15} />
                  <span className="hidden sm:inline">{label}</span>
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Switch to Math */}
          <Link to="/factorial">
            <motion.div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bubble text-sm bg-gradient-to-r from-shape-purple to-shape-pink text-white"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <span>🔢</span>
              <span className="hidden sm:inline">Learn Maths!</span>
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default ShapeNavigation;