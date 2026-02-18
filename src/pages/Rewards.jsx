import { useState } from "react";
 import { motion } from "framer-motion";
 import { Star, Trophy, Sparkles } from "lucide-react";
 import confetti from "canvas-confetti";
 import ShapeNavigation from "../../src/components/layout/ShapeNavigation";
 import FloatingShapes from "../../src/components/layout/FloatingShapes";
 
 const Rewards = () => {
   const [totalStars] = useState(() => {
     const saved = localStorage.getItem("shapeGameStars");
     return saved ? parseInt(saved, 10) : 0;
   });
 
   const achievements = [
     {
       id: "first-star",
       title: "First Star!",
       description: "Get your first star",
       starsRequired: 1,
       emoji: "⭐",
       unlocked: totalStars >= 1
     },
     {
       id: "five-stars",
       title: "Star Collector",
       description: "Collect 5 stars",
       starsRequired: 5,
       emoji: "🌟",
       unlocked: totalStars >= 5
     },
     {
       id: "ten-stars",
       title: "Shape Master",
       description: "Collect 10 stars",
       starsRequired: 10,
       emoji: "👑",
       unlocked: totalStars >= 10
     },
     {
       id: "twenty-stars",
       title: "Super Learner",
       description: "Collect 20 stars",
       starsRequired: 20,
       emoji: "🚀",
       unlocked: totalStars >= 20
     },
     {
       id: "fifty-stars",
       title: "Shape Champion",
       description: "Collect 50 stars",
       starsRequired: 50,
       emoji: "🏆",
       unlocked: totalStars >= 50
     },
     {
       id: "hundred-stars",
       title: "Shape Legend",
       description: "Collect 100 stars",
       starsRequired: 100,
       emoji: "💎",
       unlocked: totalStars >= 100
     }
   ];
 
   const celebrate = () => {
     confetti({
       particleCount: 150,
       spread: 180,
       origin: { y: 0.5 },
       colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#ff9ff3']
     });
   };
 
   const containerVariants = {
     hidden: { opacity: 0 },
     visible: {
       opacity: 1,
       transition: {
         staggerChildren: 0.1
       }
     }
   };
 
   const itemVariants = {
     hidden: { y: 30, opacity: 0 },
     visible: {
       y: 0,
       opacity: 1,
       transition: {
         type: "spring",
         stiffness: 100
       }
     }
   };
 
   return (
     <div className="min-h-screen gradient-sky relative overflow-hidden">
       <FloatingShapes />
       <ShapeNavigation />
       
       <main className="relative z-10 pt-28 pb-12 px-4">
         <div className="max-w-4xl mx-auto">
           <motion.h1 
             className="font-bubble text-4xl md:text-6xl text-center text-foreground mb-6"
             initial={{ y: -50, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
           >
             Your Rewards! 🎉
           </motion.h1>
 
           {/* Star Count Display */}
           <motion.div
             className="shape-card bg-gradient-to-br from-shape-yellow to-shape-orange p-8 text-center max-w-md mx-auto mb-12"
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             transition={{ type: "spring", stiffness: 200 }}
             onClick={celebrate}
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
           >
             <motion.div
               animate={{ 
                 rotate: [0, 10, -10, 0],
                 scale: [1, 1.1, 1]
               }}
               transition={{ duration: 2, repeat: Infinity }}
             >
               <Star className="w-24 h-24 mx-auto text-primary-foreground fill-primary-foreground" />
             </motion.div>
             <h2 className="font-bubble text-5xl md:text-6xl text-primary-foreground mt-4">
               {totalStars}
             </h2>
             <p className="font-nunito text-xl text-primary-foreground/90 mt-2">
               Total Stars Collected!
             </p>
             <p className="font-nunito text-sm text-primary-foreground/70 mt-2">
               (Tap to celebrate! 🎊)
             </p>
           </motion.div>
 
           {/* Achievements */}
           <motion.h2 
             className="font-bubble text-3xl text-center text-foreground mb-6"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
           >
             <Trophy className="inline mr-2 text-shape-yellow" size={32} />
             Achievements
           </motion.h2>
 
           <motion.div 
             className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
             variants={containerVariants}
             initial="hidden"
             animate="visible"
           >
             {achievements.map((achievement) => (
               <motion.div
                 key={achievement.id}
                 variants={itemVariants}
                 className={`shape-card p-6 text-center ${
                   achievement.unlocked 
                     ? "bg-card" 
                     : "bg-muted/50 opacity-60"
                 }`}
                 whileHover={achievement.unlocked ? { scale: 1.05, rotate: 2 } : {}}
               >
                 <motion.div
                   className="text-5xl mb-3"
                   animate={achievement.unlocked ? {
                     scale: [1, 1.2, 1],
                     rotate: [0, 10, -10, 0]
                   } : {}}
                   transition={{ duration: 2, repeat: Infinity }}
                 >
                   {achievement.unlocked ? achievement.emoji : "🔒"}
                 </motion.div>
                 <h3 className="font-bubble text-xl text-foreground mb-1">
                   {achievement.title}
                 </h3>
                 <p className="font-nunito text-sm text-muted-foreground mb-2">
                   {achievement.description}
                 </p>
                 <div className="flex items-center justify-center gap-1">
                   <Star 
                     size={16} 
                     className={achievement.unlocked 
                       ? "text-shape-yellow fill-shape-yellow" 
                       : "text-muted-foreground"
                     } 
                   />
                   <span className="font-bubble text-sm">
                     {achievement.starsRequired} stars
                   </span>
                 </div>
                 {achievement.unlocked && (
                   <motion.div
                     className="mt-2"
                     initial={{ scale: 0 }}
                     animate={{ scale: 1 }}
                   >
                     <span className="bg-shape-green text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                       ✓ Unlocked!
                     </span>
                   </motion.div>
                 )}
               </motion.div>
             ))}
           </motion.div>
 
           {/* Encouragement */}
           <motion.div 
             className="text-center mt-12"
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.5 }}
           >
             <div className="shape-card bg-card p-6 max-w-lg mx-auto">
               <Sparkles className="w-12 h-12 mx-auto text-shape-purple mb-3" />
               <p className="font-bubble text-2xl text-foreground mb-2">
                 Keep Playing to Earn More Stars!
               </p>
               <p className="font-nunito text-muted-foreground">
                 Every correct answer earns you a star! ⭐
               </p>
             </div>
           </motion.div>
         </div>
       </main>
     </div>
   );
 };
 
 export default Rewards;