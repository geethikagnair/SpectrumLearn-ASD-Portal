import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// ── Main portal home ──────────────────────────────────────────
import PortalHome from "./pages/PortalHome";

// ── Shape Fun pages ───────────────────────────────────────────
import ShapeHome from "./pages/ShapeHome";
import LearnShapes from "./pages/LearnShapes";
import ShapeGame from "./pages/ShapeGame";
import Rewards from "./pages/Rewards";
import ProgressTracker from "./pages/ProgressTracker";

// ── Math / Factorial pages ────────────────────────────────────
import FactorialLanding from "./pages/FactorialLanding";
import LearnFactorial from "./pages/LearnFactorial";
import FactorialGame from "./pages/FactorialGame";
import FactorialVisualise from "./pages/FactorialVisualise";

// ── Shared ────────────────────────────────────────────────────
import NotFound from "./pages/NotFound";
import ProductDescription from "./pages/ProductDescription";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Portal selector (root) */}
          <Route path="/" element={<PortalHome />} />

          {/* Shape Fun section */}
          <Route path="/shape"    element={<ShapeHome />} />
          <Route path="/learn"    element={<LearnShapes />} />
          <Route path="/game"     element={<ShapeGame />} />
          <Route path="/rewards"  element={<Rewards />} />
          <Route path="/progress" element={<ProgressTracker />} />

          {/* Math / Factorial section */}
          <Route path="/factorial"           element={<FactorialLanding />} />
          <Route path="/factorial/learn"     element={<LearnFactorial />} />
          <Route path="/factorial/game"      element={<FactorialGame />} />
          <Route path="/factorial/visualise" element={<FactorialVisualise />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />

          {/* Product description */}
          <Route path="/about" element={<ProductDescription />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;