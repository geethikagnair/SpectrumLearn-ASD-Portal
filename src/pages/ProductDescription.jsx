/**
 * ProductDescription.jsx  ("/about")
 * 
 * Product description page covering BOTH portals:
 * - Shape Fun (shapes learning)
 * - Math Fun (factorial learning)
 * Explains purpose, features, and why it's built for autism kids.
 */
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Heart, Brain, Eye, Gamepad2, Star, Sparkles, 
  BookOpen, BarChart3, Shield, Users, Shapes
} from "lucide-react";

const ProductDescription = () => {
  const portalFeatures = [
    {
      portal: "Shape Studio",
      emoji: "🔷",
      color: "hsl(210,100%,55%)",
      features: [
        { icon: BookOpen, title: "Learn Shapes", desc: "Animated lessons teaching circles, squares, triangles, stars, and hearts with visual examples and real-world objects" },
        { icon: Gamepad2, title: "Shape Matching Game", desc: "Fun matching game where children identify and match shapes with instant visual feedback and celebrations" },
        { icon: Star, title: "Star Rewards", desc: "Earn stars for correct answers and completed lessons — building motivation through immediate positive reinforcement" },
        { icon: BarChart3, title: "Progress Tracking", desc: "Visual progress tracker showing weekly goals, milestones achieved, and total learning time" }
      ]
    },
    {
      portal: "Factorial Lab (Factorial)",
      emoji: "🔢",
      color: "hsl(280,70%,60%)",
      features: [
        { icon: BookOpen, title: "11 Factorial Lessons", desc: "Complete curriculum from 0! through 10! with colour-coded animated blocks, fun facts, and real-world contexts" },
        { icon: Gamepad2, title: "Three-Level Game", desc: "Easy (0!-5!), Medium (0!-7!), Hard (0!-10!) with MCQ and fill-in-the-blank questions, confetti celebrations" },
        { icon: Eye, title: "Three Visualisation Modes", desc: "Step-by-step animation, bar chart growth, and arrangement grid showing all permutations concretely" },
        { icon: Star, title: "Day-Based Streak", desc: "Real calendar-day streak tracking that resets on missed days — rewarding consistent daily learning habits" }
      ]
    }
  ];

  const stats = [
    { label: "Shape Lessons", value: "5+", emoji: "🔷", desc: "Circles, Squares, Triangles, Stars, Hearts" },
    { label: "Factorial Lessons", value: "11", emoji: "🔢", desc: "From 0! through 10!" },
    { label: "Game Levels", value: "3", emoji: "🎮", desc: "Easy, Medium, Hard" },
    { label: "Visualisation Modes", value: "3", emoji: "🔭", desc: "Steps, Chart, Arrangements" },
  ];

  const whyAutism = [
    {
      icon: Brain,
      title: "Working Memory Support",
      desc: "Step-by-step animations break complex tasks into single visible chunks, reducing the load on working memory — a core challenge in ASD."
    },
    {
      icon: Eye,
      title: "Visual-First Design",
      desc: "Every concept starts with visual animation before verbal explanation. Visual-spatial processing is often a strength in autistic learners."
    },
    {
      icon: Heart,
      title: "Self-Paced Learning",
      desc: "No timers, no pressure, no forced progression. Each child moves through lessons at their own comfortable speed without anxiety."
    },
    {
      icon: Sparkles,
      title: "Predictable Structure",
      desc: "Consistent layout, identical lesson format, and predictable animations create the structured routine that autistic children thrive in."
    },
    {
      icon: Gamepad2,
      title: "Immediate Positive Reinforcement",
      desc: "Confetti, stars, TTS praise, and visual celebrations provide instant feedback — proven effective in Applied Behaviour Analysis (ABA)."
    },
    {
      icon: BookOpen,
      title: "Multi-Sensory Input",
      desc: "Visual animations, Text-to-Speech audio, and colour coding engage multiple sensory channels for better retention and understanding."
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden" 
      style={{ background: "linear-gradient(160deg, hsl(200,100%,97%) 0%, hsl(270,40%,97%) 100%)" }}>
      
      {/* Minimal nav */}
      <motion.div className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
        initial={{ y: -60 }} animate={{ y: 0 }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between bg-white/90 backdrop-blur rounded-2xl px-5 py-2 shadow-card">
          <Link to="/">
            <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.05 }}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-shape-blue to-shape-purple flex items-center justify-center">
                <Sparkles size={18} className="text-white" />
              </div>
              <span className="font-bubble text-lg text-foreground">Learn &amp; Play!</span>
            </motion.div>
          </Link>
          <div className="flex gap-2">
            <Link to="/shape">
              <motion.span className="bg-shape-blue text-white px-3 py-1 rounded-full font-bubble text-sm" whileHover={{ scale: 1.05 }}>
                🔷 Shapes
              </motion.span>
            </Link>
            <Link to="/factorial">
              <motion.span className="bg-shape-purple text-white px-3 py-1 rounded-full font-bubble text-sm" whileHover={{ scale: 1.05 }}>
                🔢 Maths
              </motion.span>
            </Link>
          </div>
        </div>
      </motion.div>

      <main className="relative z-10 pt-28 pb-16 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Hero */}
          <motion.div className="text-center mb-16"
            initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }}>
            <motion.div
              className="inline-flex items-center gap-2 bg-white px-5 py-2 rounded-full shadow-card mb-5"
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 3, repeat: Infinity }}>
              <Shield size={20} className="text-shape-purple" />
              <span className="font-bubble text-lg text-shape-purple">Product Description</span>
            </motion.div>

            <h1 className="font-bubble text-5xl md:text-7xl text-foreground mb-5">
              SpectrumLearn! 🌟
            </h1>
            <p className="font-nunito text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-3">
              An Interactive Learning Portal for <strong className="text-shape-purple">Autism Spectrum Disorder (ASD) Children</strong>
            </p>
            <p className="font-nunito text-lg text-muted-foreground max-w-2xl mx-auto">
              Two complete learning portals: <strong className="text-shape-blue">Shape Fun</strong> for geometry and <strong className="text-shape-purple">Math Fun</strong> for factorial mathematics — both designed specifically for autistic learners.
            </p>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}>
            {stats.map((s, i) => (
              <motion.div key={s.label}
                className="bg-white rounded-2xl p-6 text-center shadow-card"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.08, type: "spring" }}
                whileHover={{ y: -6 }}>
                <div className="text-4xl mb-2">{s.emoji}</div>
                <div className="font-bubble text-4xl text-primary mb-1">{s.value}</div>
                <div className="font-bubble text-base text-foreground mb-1">{s.label}</div>
                <div className="font-nunito text-xs text-muted-foreground">{s.desc}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Why for autism kids */}
          <motion.div
            className="bg-white rounded-3xl p-8 md:p-10 shadow-card mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-shape-pink flex items-center justify-center">
                <Heart size={24} className="text-white" />
              </div>
              <h2 className="font-bubble text-3xl text-foreground">Why Designed for Autism Kids?</h2>
            </div>
            <div className="space-y-3 font-nunito text-base text-foreground leading-relaxed">
              <p>
                Children with <strong>Autism Spectrum Disorder (ASD)</strong> face unique challenges in traditional
                education: difficulty with abstract symbols, working memory limitations, sensory sensitivities,
                attention regulation challenges, social communication barriers, and trouble generalising learning to new contexts.
              </p>
              <p>
                This portal addresses <strong>every single one</strong> of these barriers through evidence-based design:
                <strong> visual-first learning</strong> (leveraging the visual-spatial strength common in ASD),
                <strong> multi-sensory input</strong> (visual + audio + text),
                <strong> self-paced progression</strong> (no timers, no pressure),
                <strong> predictable structure</strong> (identical lesson layouts),
                <strong> immediate positive reinforcement</strong> (confetti, stars, TTS praise), and
                <strong> concrete visualisation</strong> (abstract concepts made visible).
              </p>
              <p>
                Every design decision — from animation timing (800ms step reveals) to colour palettes (calm blues and purples)
                to font choices (rounded Bubblegum Sans for headings, highly legible Nunito for body text) — is informed by
                autism education research, sensory processing theory, and Applied Behaviour Analysis (ABA) principles.
              </p>
            </div>
          </motion.div>

          {/* Why these features help */}
          <div className="mb-12">
            <h2 className="font-bubble text-3xl text-center text-foreground mb-8">How This Portal Helps Autism Kids</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyAutism.map((w, i) => (
                <motion.div key={w.title}
                  className="bg-white rounded-2xl p-6 shadow-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  whileHover={{ y: -6, scale: 1.02 }}>
                  <div className="w-14 h-14 rounded-xl bg-shape-purple/10 mb-4 flex items-center justify-center">
                    <w.icon size={28} className="text-shape-purple" />
                  </div>
                  <h3 className="font-bubble text-xl text-foreground mb-2">{w.title}</h3>
                  <p className="font-nunito text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Two portals detailed breakdown */}
          {portalFeatures.map((portal, pIdx) => (
            <motion.div key={portal.portal}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-card mb-12"
              initial={{ opacity: 0, x: pIdx === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + pIdx * 0.2 }}>
              
              {/* Portal header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl"
                  style={{ backgroundColor: portal.color + "22" }}>
                  {portal.emoji}
                </div>
                <div>
                  <h2 className="font-bubble text-3xl text-foreground">{portal.portal}</h2>
                  <p className="font-nunito text-sm text-muted-foreground">
                    {pIdx === 0 ? "Geometry & Shape Recognition Learning" : "Factorial Mathematics (0! to 10!)"}
                  </p>
                </div>
              </div>

              {/* Features grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {portal.features.map((f, fIdx) => (
                  <motion.div key={f.title}
                    className="rounded-xl p-5 border-2"
                    style={{ borderColor: portal.color + "33", backgroundColor: portal.color + "08" }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + pIdx * 0.2 + fIdx * 0.08 }}
                    whileHover={{ scale: 1.03 }}>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: portal.color }}>
                        <f.icon size={20} className="text-white" />
                      </div>
                      <div>
                        <h4 className="font-bubble text-lg mb-1" style={{ color: portal.color }}>{f.title}</h4>
                        <p className="font-nunito text-sm text-foreground leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Portal CTA */}
              <div className="mt-6 text-center">
                <Link to={pIdx === 0 ? "/shape" : "/factorial"}>
                  <motion.button
                    className="font-bubble text-lg px-8 py-3 rounded-full text-white shadow-lg"
                    style={{ backgroundColor: portal.color }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.95 }}>
                    {portal.emoji} Enter {portal.portal} →
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          ))}

          {/* Key design principles */}
          <motion.div
            className="bg-gradient-to-br from-shape-blue/10 to-shape-purple/10 rounded-3xl p-8 md:p-10 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-shape-teal flex items-center justify-center">
                <Shapes size={24} className="text-white" />
              </div>
              <h2 className="font-bubble text-3xl text-foreground">Key Design Principles</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "Visual-First Learning", desc: "Every abstract concept starts with animation and colour before verbal explanation" },
                { label: "Predictable Structure", desc: "Identical lesson layouts, consistent navigation, and same interaction patterns throughout" },
                { label: "Self-Paced Control", desc: "Children control progression speed — no timers, pause/resume anytime, Show Tip on demand" },
                { label: "Multi-Sensory Channels", desc: "Visual animation + Text-to-Speech audio + readable text engage all learning modalities" },
                { label: "Immediate Reinforcement", desc: "Confetti, stars, TTS praise, and visual checkmarks provide instant positive feedback (ABA)" },
                { label: "Colour Consistency", desc: "Same colours mean the same things across all pages — creating a stable visual language" },
                { label: "Large Touch Targets", desc: "Minimum 44×44px buttons for children with fine motor differences" },
                { label: "Calm Aesthetic", desc: "Soft pastel gradients, rounded corners, generous spacing — reducing sensory overwhelm" }
              ].map((p, i) => (
                <motion.div key={p.label}
                  className="bg-white rounded-xl p-4 flex gap-3"
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.3 + i * 0.06 }}>
                  <div className="w-2 h-2 rounded-full bg-shape-purple flex-shrink-0 mt-2"></div>
                  <div>
                    <p className="font-bubble text-base text-shape-purple mb-1">{p.label}</p>
                    <p className="font-nunito text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Final CTA */}
          <motion.div className="text-center"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            <p className="font-nunito text-lg text-muted-foreground mb-6">
              Ready to explore both portals?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/shape">
                <motion.button
                  className="bg-shape-blue text-white font-bubble text-xl px-10 py-4 rounded-full shadow-bounce"
                  whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                  🔷 Enter Shape Studio
                </motion.button>
              </Link>
              <Link to="/factorial">
                <motion.button
                  className="bg-shape-purple text-white font-bubble text-xl px-10 py-4 rounded-full shadow-bounce"
                  whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                  🔢 Enter Factorial Lab
                </motion.button>
              </Link>
            </div>
          </motion.div>

        </div>
      </main>
    </div>
  );
};

export default ProductDescription;