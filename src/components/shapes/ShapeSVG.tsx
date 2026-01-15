import { motion } from "framer-motion";

interface ShapeSVGProps {
  shape: string;
  color: string;
  size?: number;
  className?: string;
  animate?: boolean;
}

const ShapeSVG = ({ shape, color, size = 100, className = "", animate = true }: ShapeSVGProps) => {
  const shapeVariants = {
    initial: { scale: 0, rotate: -180 },
    animate: { 
      scale: 1, 
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    },
    hover: { 
      scale: 1.1,
      rotate: 10,
      transition: { duration: 0.3 }
    },
    tap: { scale: 0.95 }
  };

  const renderShape = () => {
    switch (shape) {
      case "circle":
        return <circle cx="50" cy="50" r="45" fill={color} />;
      case "square":
        return <rect x="5" y="5" width="90" height="90" fill={color} />;
      case "triangle":
        return <polygon points="50,5 95,95 5,95" fill={color} />;
      case "rectangle":
        return <rect x="5" y="20" width="90" height="60" fill={color} />;
      case "oval":
        return <ellipse cx="50" cy="50" rx="45" ry="30" fill={color} />;
      case "star":
        return (
          <polygon
            points="50,5 61,40 98,40 68,62 79,97 50,75 21,97 32,62 2,40 39,40"
            fill={color}
          />
        );
      case "heart":
        return (
          <path
            d="M50 88 C20 60 5 40 5 25 C5 10 20 5 35 5 C45 5 50 15 50 15 C50 15 55 5 65 5 C80 5 95 10 95 25 C95 40 80 60 50 88"
            fill={color}
          />
        );
      case "diamond":
        return <polygon points="50,5 95,50 50,95 5,50" fill={color} />;
      case "pentagon":
        return <polygon points="50,5 97,38 79,95 21,95 3,38" fill={color} />;
      case "hexagon":
        return <polygon points="50,5 93,27.5 93,72.5 50,95 7,72.5 7,27.5" fill={color} />;
      default:
        return <circle cx="50" cy="50" r="45" fill={color} />;
    }
  };

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      variants={animate ? shapeVariants : undefined}
      initial={animate ? "initial" : undefined}
      animate={animate ? "animate" : undefined}
      whileHover="hover"
      whileTap="tap"
      style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.15))" }}
    >
      {renderShape()}
    </motion.svg>
  );
};

export default ShapeSVG;