import { useState } from "react";
 import { motion, AnimatePresence } from "framer-motion";
 import { Volume2, ChevronLeft, ChevronRight } from "lucide-react";
 import ShapeNavigation from "../components/layout/ShapeNavigation";
 import FloatingShapes from "../components/layout/FloatingShapes";
 import ShapeSVG from "../components/shapes/ShapeSVG";
 
 const LearnShapes = () => {
   const shapes = [
     {
       name: "Circle",
       shape: "circle",
       color: "hsl(0, 85%, 60%)",
       description: "A circle is round like a ball! It has no corners.",
       sides: "0 sides",
       emoji: "🔴"
     },
     {
       name: "Square",
       shape: "square",
       color: "hsl(210, 100%, 55%)",
       description: "A square has 4 equal sides and 4 corners!",
       sides: "4 equal sides",
       emoji: "🟦"
     },
     {
       name: "Triangle",
       shape: "triangle",
       color: "hsl(45, 100%, 55%)",
       description: "A triangle has 3 sides and 3 corners!",
       sides: "3 sides",
       emoji: "🔺"
     },
     {
       name: "Rectangle",
       shape: "rectangle",
       color: "hsl(140, 70%, 45%)",
       description: "A rectangle has 4 sides - 2 long and 2 short!",
       sides: "4 sides",
       emoji: "🟩"
     },
     {
       name: "Star",
       shape: "star",
       color: "hsl(280, 70%, 60%)",
       description: "A star has 5 points that twinkle in the sky!",
       sides: "5 points",
       emoji: "⭐"
     },
     {
       name: "Heart",
       shape: "heart",
       color: "hsl(330, 80%, 65%)",
       description: "A heart shape shows love and happiness!",
       sides: "Curved shape",
       emoji: "❤️"
     },
     {
       name: "Diamond",
       shape: "diamond",
       color: "hsl(175, 70%, 45%)",
       description: "A diamond is a tilted square - so sparkly!",
       sides: "4 sides",
       emoji: "💎"
     },
     {
       name: "Oval",
       shape: "oval",
       color: "hsl(25, 100%, 55%)",
       description: "An oval is like a stretched circle - like an egg!",
       sides: "0 sides",
       emoji: "🥚"
     },
     {
       name: "Pentagon",
       shape: "pentagon",
       color: "hsl(200, 80%, 50%)",
       description: "A pentagon has 5 sides and 5 corners!",
       sides: "5 sides",
       emoji: "🔵"
     },
     {
       name: "Hexagon",
       shape: "hexagon",
       color: "hsl(50, 90%, 50%)",
       description: "A hexagon has 6 sides - like a honeycomb!",
       sides: "6 sides",
       emoji: "🐝"
     }
   ];
 
   const [currentIndex, setCurrentIndex] = useState(0);
   const [direction, setDirection] = useState(0);
 
   const currentShape = shapes[currentIndex];
 
   const goToNext = () => {
     setDirection(1);
     setCurrentIndex((prev) => (prev + 1) % shapes.length);
   };
 
   const goToPrev = () => {
     setDirection(-1);
     setCurrentIndex((prev) => (prev - 1 + shapes.length) % shapes.length);
   };
 
   const speakShape = () => {
     const utterance = new SpeechSynthesisUtterance(
       `This is a ${currentShape.name}. ${currentShape.description}`
     );
     utterance.rate = 0.8;
     utterance.pitch = 1.2;
     speechSynthesis.speak(utterance);
   };
 
   const slideVariants = {
     enter: (direction) => ({
       x: direction > 0 ? 300 : -300,
       opacity: 0,
       scale: 0.8
     }),
     center: {
       x: 0,
       opacity: 1,
       scale: 1
     },
     exit: (direction) => ({
       x: direction < 0 ? 300 : -300,
       opacity: 0,
       scale: 0.8
     })
   };
 
   return (
     <div className="min-h-screen gradient-sky relative overflow-hidden">
       <FloatingShapes />
       <ShapeNavigation />
       
       <main className="relative z-10 pt-28 pb-12 px-4">
         <div className="max-w-4xl mx-auto">
           <motion.h1 
             className="font-bubble text-4xl md:text-6xl text-center text-foreground mb-8"
             initial={{ y: -50, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
           >
             Learn Your Shapes! 📚
           </motion.h1>
 
           {/* Shape Counter */}
           <motion.div 
             className="text-center mb-6"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
           >
             <span className="bg-card px-6 py-2 rounded-full font-bubble text-xl shadow-card">
               {currentIndex + 1} of {shapes.length}
             </span>
           </motion.div>
 
           {/* Main Shape Display */}
           <div className="relative">
             <AnimatePresence mode="wait" custom={direction}>
               <motion.div
                 key={currentIndex}
                 custom={direction}
                 variants={slideVariants}
                 initial="enter"
                 animate="center"
                 exit="exit"
                 transition={{ type: "spring", stiffness: 300, damping: 30 }}
                 className="shape-card bg-card p-8 md:p-12 text-center max-w-2xl mx-auto"
               >
                 {/* Shape Display */}
                 <motion.div
                   className="mb-6"
                   animate={{ 
                     rotate: [0, 5, -5, 0],
                     scale: [1, 1.05, 1]
                   }}
                   transition={{ duration: 2, repeat: Infinity }}
                 >
                   <ShapeSVG 
                     shape={currentShape.shape} 
                     color={currentShape.color} 
                     size={200}
                     className="mx-auto"
                   />
                 </motion.div>
 
                 {/* Shape Name */}
                 <motion.h2 
                   className="font-bubble text-5xl md:text-6xl mb-4"
                   style={{ color: currentShape.color }}
                   animate={{ scale: [1, 1.02, 1] }}
                   transition={{ duration: 1.5, repeat: Infinity }}
                 >
                   {currentShape.emoji} {currentShape.name}
                 </motion.h2>
 
                 {/* Shape Info */}
                 <div className="bg-muted rounded-2xl p-4 mb-6">
                   <p className="font-nunito text-lg md:text-xl text-foreground mb-2">
                     {currentShape.description}
                   </p>
                   <span className="inline-block bg-secondary text-secondary-foreground px-4 py-1 rounded-full font-bold">
                     {currentShape.sides}
                   </span>
                 </div>
 
                 {/* Sound Button */}
                 <motion.button
                   onClick={speakShape}
                   className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-bubble text-lg flex items-center gap-2 mx-auto"
                   whileHover={{ scale: 1.1 }}
                   whileTap={{ scale: 0.95 }}
                 >
                   <Volume2 size={24} />
                   Hear It! 🔊
                 </motion.button>
               </motion.div>
             </AnimatePresence>
 
             {/* Navigation Arrows */}
             <motion.button
               onClick={goToPrev}
               className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:translate-x-0 bg-shape-blue text-primary-foreground p-3 md:p-4 rounded-full shadow-bounce"
               whileHover={{ scale: 1.2, x: -5 }}
               whileTap={{ scale: 0.9 }}
             >
               <ChevronLeft size={32} />
             </motion.button>
 
             <motion.button
               onClick={goToNext}
               className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-0 bg-shape-blue text-primary-foreground p-3 md:p-4 rounded-full shadow-bounce"
               whileHover={{ scale: 1.2, x: 5 }}
               whileTap={{ scale: 0.9 }}
             >
               <ChevronRight size={32} />
             </motion.button>
           </div>
 
           {/* Shape Thumbnails */}
           <motion.div 
             className="flex flex-wrap justify-center gap-3 mt-8"
             initial={{ opacity: 0, y: 50 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
           >
             {shapes.map((shape, index) => (
               <motion.button
                 key={shape.name}
                 onClick={() => {
                   setDirection(index > currentIndex ? 1 : -1);
                   setCurrentIndex(index);
                 }}
                 className={`p-2 rounded-xl transition-all ${
                   index === currentIndex 
                     ? "ring-4 ring-primary bg-card shadow-bounce" 
                     : "bg-card/50 hover:bg-card"
                 }`}
                 whileHover={{ scale: 1.1 }}
                 whileTap={{ scale: 0.95 }}
               >
                 <ShapeSVG 
                   shape={shape.shape} 
                   color={shape.color} 
                   size={50}
                   animate={false}
                 />
               </motion.button>
             ))}
           </motion.div>
         </div>
       </main>
     </div>
   );
 };
 
 export default LearnShapes;