/**
 * MathNavigation.jsx
 * Navigation bar shown on ALL Math/Factorial pages.
 * Has links within the maths module and a "Go to Shapes" button.
 */
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, BookOpen, Gamepad2, BarChart3, Star, Shield } from "lucide-react";

const MathNavigation = () => {
  const location = useLocation();

  const links = [
    { to: "/factorial",           label: "Home",      icon: Home },
    { to: "/factorial/learn",     label: "Learn",     icon: BookOpen },
    { to: "/factorial/game",      label: "Game",      icon: Gamepad2 },
    { to: "/factorial/visualise", label: "Visualise", icon: BarChart3 },
    { to: "/rewards",             label: "Rewards",   icon: Star },
    { to: "/about",               label: "About",     icon: Shield },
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
            background: "rgba(245,240,255,0.90)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 4px 24px -4px rgba(120,80,200,0.22)"
          }}
        >
          {/* Brand */}
          <Link to="/factorial">
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.div
                className="w-9 h-9 bg-shape-purple rounded-xl flex items-center justify-center"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              >
                <span className="text-white font-bubble text-base">!</span>
              </motion.div>
              <span className="font-bubble text-lg text-shape-purple hidden sm:block">Factorial Lab!</span>
            </motion.div>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-1 flex-wrap">
            {links.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to}>
                <motion.div
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bubble text-sm transition-all ${
                    isActive(to)
                      ? "bg-shape-purple text-white shadow-sm"
                      : "text-foreground hover:bg-shape-purple/10"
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

          {/* Switch to Shapes */}
          <Link to="/shape">
            <motion.div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bubble text-sm bg-gradient-to-r from-shape-blue to-shape-green text-white"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <span>🔷</span>
              <span className="hidden sm:inline">Learn Shapes!</span>
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default MathNavigation;