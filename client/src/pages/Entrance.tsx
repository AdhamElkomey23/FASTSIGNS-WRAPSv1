import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Zap } from "lucide-react";

export default function Entrance() {
  const [, setLocation] = useLocation();

  const handleEnter = () => {
    setLocation("/home");
  };

  return (
    <div className="h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden relative">
      {/* Background Glitch Effects/Textures */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-50 contrast-150"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent"></div>
      </div>

      {/* Abstract Light Trails (Animated) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ 
              x: "200%", 
              opacity: [0, 1, 0] 
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              delay: i * 0.4,
              ease: "linear"
            }}
            className="absolute h-[2px] w-[300px] bg-primary blur-sm"
            style={{ top: `${20 + i * 15}%` }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-12 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="inline-flex items-center justify-center w-24 h-24 border-2 border-primary rounded-full mb-8 relative group">
             <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />
             <Zap className="text-primary w-12 h-12 relative z-10" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mb-2">
            FAST<span className="text-primary">SIGNS</span><br />
            & WRAPS
          </h1>
          <p className="text-primary font-mono text-xs uppercase tracking-[0.5em] opacity-80">
            Precision Car Wrap Design
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col items-center gap-6"
        >
          <button
            onClick={handleEnter}
            data-testid="button-enter-site"
            className="group relative px-12 py-5 bg-transparent border border-primary/50 text-primary font-bold uppercase tracking-[0.3em] text-sm overflow-hidden transition-all hover:border-primary"
          >
            {/* Hover Slide Effect */}
            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10 group-hover:text-black">Ignition</span>
          </button>
          
          <div className="flex gap-2 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-primary/30" />
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <div className="w-1.5 h-1.5 rounded-full bg-primary/30" />
          </div>
        </motion.div>
      </div>

      {/* Footer Decoration */}
      <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
        <div className="font-mono text-[10px] text-white/20 uppercase tracking-widest leading-relaxed">
          EST. 2026<br />
          USA BASED STUDIO
        </div>
        <div className="font-mono text-[10px] text-white/20 uppercase tracking-widest text-right leading-relaxed">
          DIGITAL FILES ONLY<br />
          NO PRINT / NO INSTALL
        </div>
      </div>
    </div>
  );
}
