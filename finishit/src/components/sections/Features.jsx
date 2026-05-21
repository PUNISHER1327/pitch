import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FeatureItem = ({ title, description, index, activeIndex }) => {
  const isActive = index === activeIndex;
  
  return (
    <div className={`transition-all duration-500 py-12 ${isActive ? 'opacity-100' : 'opacity-30'}`}>
      <h2 className="text-4xl font-bold mb-4">{title}</h2>
      <p className="text-xl text-text-muted">{description}</p>
    </div>
  );
};

const Features = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate which index is active based on scroll
  const activeIndex = useTransform(scrollYProgress, 
    [0, 0.25, 0.5, 0.75, 1], 
    [0, 0, 1, 2, 3]
  );
  
  const activeIndexNumber = Math.round(activeIndex.get());
  
  // Update state to trigger re-renders for the visual side (this is a simplified approach, in real app you might use motion values directly)
  const [active, setActive] = React.useState(0);
  
  React.useEffect(() => {
    return activeIndex.onChange((v) => {
      setActive(Math.round(v));
    });
  }, [activeIndex]);

  const features = [
    {
      title: "Smart Dashboard",
      desc: "Track your streaks, points, tasks, and leaderboard ranking all in one place.",
      visual: (
        <div className="card-glass w-full h-[400px] rounded-2xl p-8 relative overflow-hidden flex flex-col justify-center gap-6">
          <div className="w-full flex gap-4">
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex-1 bg-white/5 h-24 rounded-xl border border-white/10 p-4 flex flex-col justify-between">
              <span className="text-xs text-text-muted">Total Score</span>
              <span className="text-2xl font-bold text-primary">12,450</span>
            </motion.div>
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="flex-1 bg-white/5 h-24 rounded-xl border border-white/10 p-4 flex flex-col justify-between">
              <span className="text-xs text-text-muted">Global Rank</span>
              <span className="text-2xl font-bold text-accent">#142</span>
            </motion.div>
          </div>
          <div className="w-full h-40 bg-white/5 rounded-xl border border-white/10 overflow-hidden relative">
            <motion.div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary to-accent" />
            <svg className="w-full h-full opacity-50" viewBox="0 0 100 40" preserveAspectRatio="none">
              <motion.path 
                initial={{ pathLength: 0 }} 
                animate={{ pathLength: 1 }} 
                transition={{ duration: 2, ease: "easeInOut" }}
                d="M0,40 Q10,30 20,35 T40,20 T60,25 T80,10 T100,5" 
                fill="none" stroke="currentColor" strokeWidth="2" className="text-primary"
              />
            </svg>
          </div>
        </div>
      )
    },
    {
      title: "Interview Preparation",
      desc: "AI mock interviews with webcam monitoring, copy-paste detection, and real-time alerts.",
      visual: (
        <div className="card-glass w-full h-[400px] rounded-2xl p-8 relative overflow-hidden flex flex-col items-center justify-center border-red-500/20">
          <div className="absolute inset-0 bg-red-500/5 pulse-bg" />
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }}
            className="w-48 h-48 rounded-lg bg-black border border-white/10 flex items-center justify-center relative overflow-hidden"
          >
            <div className="absolute top-2 right-2 flex gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[8px] text-red-500">REC</span>
            </div>
            {/* Fake face mesh */}
            <div className="w-24 h-32 border border-primary/30 rounded-[40%] flex items-center justify-center">
              <div className="w-full h-[1px] bg-primary/50 relative shadow-[0_0_10px_rgba(255,122,0,1)]">
                <motion.div 
                  animate={{ y: [-15, 15, -15] }} 
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-x-0 h-[1px] bg-primary"
                />
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full text-red-400 text-sm flex items-center gap-2"
          >
            Tab switch detected! Warning 1/3
          </motion.div>
        </div>
      )
    },
    {
      title: "Contest & DSA Tracking",
      desc: "Stay on top of upcoming contests and track your progress across top DSA sheets.",
      visual: (
        <div className="card-glass w-full h-[400px] rounded-2xl p-8 relative overflow-hidden flex flex-col gap-4 justify-center">
          <h3 className="font-semibold text-white/80 mb-2">Contribution Heatmap</h3>
          <div className="grid grid-cols-12 gap-2">
            {Array.from({ length: 60 }).map((_, i) => (
              <motion.div 
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.01 }}
                className={`w-4 h-4 rounded-sm ${Math.random() > 0.6 ? 'bg-primary/80 shadow-[0_0_8px_rgba(255,122,0,0.5)]' : Math.random() > 0.3 ? 'bg-primary/40' : 'bg-white/5'}`}
              />
            ))}
          </div>
          <div className="mt-4 flex gap-4">
            <div className="flex-1 bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="text-xs text-text-muted">Striver SDE Sheet</p>
              <div className="w-full h-2 bg-white/10 rounded-full mt-2">
                <div className="h-full w-[65%] bg-accent rounded-full" />
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Analytics",
      desc: "Deep insights into your coding consistency, accuracy, and ranking growth.",
      visual: (
        <div className="card-glass w-full h-[400px] rounded-2xl p-8 relative overflow-hidden flex items-end justify-between gap-2">
          {Array.from({ length: 15 }).map((_, i) => {
            const height = 20 + Math.random() * 80;
            return (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ type: "spring", stiffness: 50, damping: 20, delay: i * 0.05 }}
                className="w-full bg-gradient-to-t from-primary/20 to-primary/80 rounded-t-sm hover:from-primary hover:to-glow transition-colors"
              />
            )
          })}
        </div>
      )
    }
  ];

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-background">
      <div className="sticky top-0 h-screen flex items-center container mx-auto px-6 overflow-hidden">
        
        {/* Left: Text Content */}
        <div className="w-1/2 pr-12 flex flex-col justify-center">
          <div className="max-w-md">
            {features.map((feature, index) => (
              <div key={index} className={index === active ? 'block' : 'hidden'}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-primary font-bold tracking-widest text-sm uppercase mb-2 block">Feature 0{index + 1}</span>
                  <h2 className="text-5xl font-bold mb-6 tracking-tight">{feature.title}</h2>
                  <p className="text-xl text-text-muted leading-relaxed">{feature.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Visuals */}
        <div className="w-1/2 pl-12 flex items-center justify-center perspective-[1000px]">
          {features.map((feature, index) => (
            <div key={index} className={`absolute w-full max-w-[500px] ${index === active ? 'z-10' : 'z-0 hidden'}`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: -15 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                {feature.visual}
              </motion.div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Features;
