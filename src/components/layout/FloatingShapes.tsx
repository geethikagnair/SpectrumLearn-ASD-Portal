import { motion } from "framer-motion";
import ShapeSVG from "../shapes/ShapeSVG";

interface FloatingShape {
  shape: string;
  color: string;
  size: number;
  x: string;
  y: string;
  delay: number;
}

const FloatingShapes = () => {
  const shapes: FloatingShape[] = [
    { shape: "circle", color: "hsl(0, 85%, 60%)", size: 60, x: "5%", y: "20%", delay: 0 },
    { shape: "square", color: "hsl(210, 100%, 55%)", size: 50, x: "90%", y: "15%", delay: 0.5 },
    { shape: "triangle", color: "hsl(45, 100%, 55%)", size: 55, x: "85%", y: "70%", delay: 1 },
    { shape: "star", color: "hsl(280, 70%, 60%)", size: 45, x: "10%", y: "75%", delay: 1.5 },
    { shape: "heart", color: "hsl(330, 80%, 65%)", size: 40, x: "50%", y: "10%", delay: 2 },
    { shape: "diamond", color: "hsl(175, 70%, 45%)", size: 35, x: "15%", y: "45%", delay: 0.3 },
    { shape: "hexagon", color: "hsl(140, 70%, 45%)", size: 40, x: "80%", y: "40%", delay: 0.8 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{ left: shape.x, top: shape.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 0.6, 
            scale: 1,
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            opacity: { delay: shape.delay, duration: 0.5 },
            scale: { delay: shape.delay, duration: 0.5, type: "spring" },
            y: { 
              delay: shape.delay,
              duration: 4 + index * 0.5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            },
            rotate: {
              delay: shape.delay,
              duration: 6 + index * 0.3,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          <ShapeSVG 
            shape={shape.shape} 
            color={shape.color} 
            size={shape.size} 
            animate={false}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingShapes;