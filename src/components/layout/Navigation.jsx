import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, BookOpen, Gamepad2, Trophy, TrendingUp } from "lucide-react";

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Home, color: "bg-shape-blue" },
    { path: "/learn", label: "Learn", icon: BookOpen, color: "bg-shape-green" },
    { path: "/game", label: "Play", icon: Gamepad2, color: "bg-shape-orange" },
    { path: "/rewards", label: "Stars", icon: Trophy, color: "bg-shape-yellow" },
    { path: "/progress", label: "Progress", icon: TrendingUp, color: "bg-shape-purple" },
  ];

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="bg-card/90 backdrop-blur-md rounded-full px-6 py-3 shadow-card flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-shape-pink to-shape-purple flex items-center justify-center"
            >
              <span className="text-xl">🔷</span>
            </motion.div>
            <span className="font-bubble text-2xl text-foreground hidden sm:block">
              Shape Studio!
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    className={`nav-bubble flex items-center gap-2 ${item.color} text-primary-foreground ${
                      isActive ? "ring-4 ring-primary/30" : ""
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={20} />
                    <span className="hidden md:inline">{item.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;