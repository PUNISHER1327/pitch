import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const FinalCTA = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden flex items-center justify-center min-h-[80vh]">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/30 blur-[150px] rounded-full mix-blend-screen" 
        />
        <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-background to-transparent z-10" />
        <div className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-background to-transparent z-10" />
      </div>

      <motion.div 
        style={{ scale, opacity }}
        className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center"
      >
        <h2 className="text-6xl lg:text-8xl font-bold tracking-tighter mb-6">
          Start Finishing <br />
          <span className="text-gradient">What You Begin.</span>
        </h2>
        
        <p className="text-xl lg:text-2xl text-white/70 max-w-2xl mx-auto mb-12">
          Join thousands of developers who have stopped procrastinating and started building their dream careers.
        </p>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative px-10 py-5 bg-primary text-background font-bold text-lg rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(255,122,0,0.5)] hover:shadow-[0_0_80px_rgba(255,122,0,0.8)] transition-shadow duration-500"
        >
          {/* Hover Sweep Effect */}
          <div className="absolute inset-0 -translate-x-full group-hover:animate-[sweep_1s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12" />
          
          <span className="relative z-10 flex items-center gap-2">
            Create Your Account <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </span>
        </motion.button>
        
        <p className="mt-6 text-sm text-text-muted">No credit card required. Free forever for students.</p>
      </motion.div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes sweep {
          0% { transform: translateX(-100%) skewX(12deg); }
          100% { transform: translateX(200%) skewX(12deg); }
        }
      `}} />
    </section>
  );
};

export default FinalCTA;
