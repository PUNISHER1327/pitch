import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const InteractiveShowcase = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [20, 0, -20]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section ref={containerRef} className="py-32 bg-background relative overflow-hidden flex items-center justify-center min-h-screen">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 perspective-[2000px]">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold mb-4 tracking-tighter">Experience <span className="text-gradient">The Flow.</span></h2>
          <p className="text-xl text-text-muted">A workspace that adapts to your speed.</p>
        </div>

        <motion.div 
          style={{ rotateX, scale }}
          className="w-full max-w-5xl mx-auto h-[600px] card-glass rounded-3xl border border-white/20 p-2 shadow-[0_0_100px_rgba(255,122,0,0.15)] relative transform-style-3d overflow-hidden"
        >
          {/* Fake IDE / Dashboard UI */}
          <div className="w-full h-full bg-[#0a0a0c] rounded-2xl overflow-hidden flex flex-col">
            {/* Header */}
            <div className="h-12 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            
            {/* Body */}
            <div className="flex-1 flex">
              {/* Sidebar */}
              <div className="w-64 border-r border-white/5 p-4 flex flex-col gap-2">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="h-8 bg-white/5 rounded-md w-full animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>
              
              {/* Main Content */}
              <div className="flex-1 p-8 relative">
                {/* Code lines mock */}
                <div className="flex flex-col gap-3 opacity-50">
                  <div className="h-4 w-1/3 bg-accent/40 rounded-sm" />
                  <div className="h-4 w-1/2 bg-white/20 rounded-sm ml-4" />
                  <div className="h-4 w-3/4 bg-white/20 rounded-sm ml-4" />
                  <div className="h-4 w-2/3 bg-primary/40 rounded-sm ml-8" />
                  <div className="h-4 w-1/4 bg-white/20 rounded-sm ml-8" />
                  <div className="h-4 w-1/2 bg-white/20 rounded-sm ml-4" />
                  <div className="h-4 w-1/3 bg-accent/40 rounded-sm" />
                </div>
                
                {/* Floating Modal overlay */}
                <motion.div 
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="absolute bottom-8 right-8 w-80 p-6 card-glass rounded-xl shadow-2xl border-primary/30"
                >
                  <h4 className="text-primary font-semibold mb-2">AI Suggestion</h4>
                  <p className="text-sm text-white/80">Consider optimizing this loop to O(N) using a Hash Map.</p>
                  <div className="mt-4 flex gap-2">
                    <button className="px-4 py-1.5 bg-primary/20 text-primary rounded-md text-xs font-medium">Apply Fix</button>
                    <button className="px-4 py-1.5 bg-white/5 text-white/60 rounded-md text-xs font-medium">Dismiss</button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InteractiveShowcase;
