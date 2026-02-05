 import { Link } from "react-router-dom";
 import { motion } from "framer-motion";
 import { BookOpen, Gamepad2, Star } from "lucide-react";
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
       transition: {
         staggerChildren: 0.2
       }
     }
   };
 
   const itemVariants = {
     hidden: { y: 50, opacity: 0 },
     visible: {
       y: 0,
       opacity: 1,
       transition: {
         type: "spring",
         stiffness: 100,
         damping: 12
       }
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
               <span className="rainbow-text">Shape Fun!</span>
             </motion.h1>
             <p className="text-xl md:text-2xl text-muted-foreground font-nunito max-w-2xl mx-auto">
               Learn about shapes in a fun and exciting way! 🎉
             </p>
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