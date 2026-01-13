import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { ArrowRight, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="size-full relative overflow-hidden bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 size-80 bg-yellow-300/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 size-80 bg-amber-300/20 rounded-full blur-3xl" />
      </div>

      {/* Main content */}
      <div className="relative size-full flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl bg-[rgba(0,0,0,0)]"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-purple-200 mb-8"
          >
            <Package className="size-4 text-purple-600" />
            <span className="text-sm text-purple-900">Simplify, Bundle, Succeed</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-5xl sm:text-6xl md:text-7xl mb-12 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            Welcome to Bunddle.com
            <br />
            One Stop Solution To All
          </motion.h1>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button 
              size="lg" 
              className="gap-2 group"
              onClick={() => navigate('/bundling')}
            >
              Start Bundling Free
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="bg-white/50 backdrop-blur-sm">
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
