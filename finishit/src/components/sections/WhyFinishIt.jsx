import React from 'react';
import { motion } from 'framer-motion';
import { Code2, LineChart, Trophy, Zap, Eye, ShieldAlert } from 'lucide-react';

const WhyFinishIt = () => {
  return (
    <section className="min-h-screen lg:h-[100dvh] bg-background relative border-t border-white/5 flex flex-col justify-center py-12 lg:py-8 lg:overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-[90rem] h-full flex flex-col">
        
        {/* Section Header */}
        <div className="mb-6 lg:mb-8 flex-shrink-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs font-mono mb-3 lg:mb-4"
          >
            THE FINISHIT DIFFERENCE
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-4xl leading-[1.1]"
          >
            An elite environment to <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">forge 10x engineers.</span>
          </motion.h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:flex-grow lg:min-h-0">
          
          {/* Top Left: Wide Box */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-[#0a0a0c] rounded-[2rem] p-6 lg:p-8 border border-white/[0.05] relative overflow-hidden group hover:border-white/[0.1] transition-colors flex flex-col h-full min-h-[300px] lg:min-h-0"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none">
              <Code2 size={160} strokeWidth={0.5} className="text-white transform rotate-12 translate-x-8 -translate-y-8" />
            </div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div>
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4 backdrop-blur-md border border-primary/20">
                  <Zap size={18} />
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 tracking-tight max-w-lg">
                  Unified coding ecosystem.
                </h3>
                <p className="text-sm lg:text-base text-white/60 max-w-md leading-relaxed">
                  Connect LeetCode, Codeforces, and GitHub. Your entire engineering footprint automatically synced and evaluated in one powerful dashboard.
                </p>
              </div>
              
              {/* Decorative Graphic Element */}
              <div className="flex gap-3 items-end mt-auto pt-6">
                <div className="h-10 px-6 bg-white/5 rounded-full border border-white/10 flex items-center justify-center text-xs font-mono text-white/50 shadow-lg">LeetCode</div>
                <div className="h-12 px-8 bg-white/10 rounded-full border border-white/20 flex items-center justify-center text-xs font-mono text-white shadow-lg">Codeforces</div>
                <div className="h-10 px-6 bg-white/5 rounded-full border border-white/10 flex items-center justify-center text-xs font-mono text-white/50 shadow-lg hidden sm:flex">GitHub</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Tall Box */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1 lg:row-span-2 bg-[#050505] rounded-[2rem] p-6 lg:p-8 border border-white/[0.05] relative overflow-hidden group hover:border-white/[0.1] transition-colors flex flex-col h-full min-h-[400px] lg:min-h-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="px-3 py-1 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  Proctored
                </div>
              </div>

              {/* Monitoring Image element */}
              <div className="w-full flex-grow min-h-[180px] lg:min-h-[220px] bg-[#0a0a0c] rounded-2xl border border-white/5 mb-6 relative overflow-hidden shadow-2xl">
                <img 
                  src="/eye.jpeg" 
                  alt="Strict Monitoring Eye" 
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 opacity-90"
                />
                {/* Subtle gradient overlay to blend the image into the dark theme */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/40 pointer-events-none" />
              </div>
              
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 tracking-tight">
                  Strict AI Interviews
                </h3>
                <p className="text-sm lg:text-base text-white/50 leading-relaxed mb-4">
                  Practice under real-world pressure. Our system monitors tab switches, copy-pasting, and idle time to ensure maximum integrity.
                </p>
              </div>
            
              <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/40 font-mono relative z-10">
                <span>Anti-Cheat Active</span>
                <ShieldAlert size={14} />
              </div>
            </div>
          </motion.div>

          {/* Bottom Left 1: Accent Color Box */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-primary rounded-[2rem] p-6 lg:p-8 relative overflow-hidden group flex flex-col h-full min-h-[250px] lg:min-h-0"
          >
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-center mb-4">
                <div className="px-3 py-1 rounded-full bg-black/10 border border-black/20 text-black text-[10px] font-mono font-bold uppercase tracking-widest">
                  Accuracy Rate
                </div>
                <LineChart className="text-black/50" size={18} />
              </div>
              
              <div className="flex flex-col flex-grow justify-end">
                {/* Bar chart illustration */}
                <div className="flex items-end gap-1.5 h-16 lg:h-20 mb-4 mt-4">
                  {[40, 55, 35, 70, 50, 85, 100].map((h, i) => (
                    <div key={i} className="flex-1 bg-black/20 rounded-t-sm transition-all duration-500 hover:bg-black/50" style={{ height: `${h}%` }} />
                  ))}
                </div>
                
                <div className="text-3xl lg:text-4xl font-black text-black mb-1 tracking-tighter">
                  +46.3%
                </div>
                <p className="text-black/70 font-medium text-xs lg:text-sm">
                  Average improvement in problem-solving accuracy over 30 days.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bottom Left 2: Darker/Secondary Box */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-[#12121a] rounded-[2rem] p-6 lg:p-8 border border-white/[0.05] relative overflow-hidden group hover:bg-[#151520] transition-colors flex flex-col h-full min-h-[250px] lg:min-h-0"
          >
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-center mb-4">
                <div className="px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 text-[10px] font-mono font-bold uppercase tracking-widest">
                  Leaderboard
                </div>
                <Trophy className="text-accent/50" size={18} />
              </div>
              
              <div className="flex flex-col flex-grow justify-end">
                {/* Rank illustration */}
                <div className="space-y-2 mb-4 mt-4">
                  <div className="w-full h-8 bg-white/5 rounded-lg flex items-center px-3 border border-white/10 shadow-lg">
                     <div className="w-3 h-3 rounded-full bg-accent/50 mr-3 flex-shrink-0" />
                     <div className="h-1.5 w-24 bg-white/30 rounded-full" />
                  </div>
                  <div className="w-[85%] h-8 bg-white/5 rounded-lg flex items-center px-3">
                     <div className="w-3 h-3 rounded-full bg-white/10 mr-3 flex-shrink-0" />
                     <div className="h-1.5 w-16 bg-white/10 rounded-full" />
                  </div>
                  <div className="w-[70%] h-8 bg-white/5 rounded-lg flex items-center px-3">
                     <div className="w-3 h-3 rounded-full bg-white/10 mr-3 flex-shrink-0" />
                     <div className="h-1.5 w-20 bg-white/10 rounded-full" />
                  </div>
                </div>
                
                <h3 className="text-xl lg:text-2xl font-bold text-white mb-1 tracking-tight">
                  Gamified Growth
                </h3>
                <p className="text-white/50 text-xs lg:text-sm">
                  Earn points, maintain streaks, and climb the ranks by consistently shipping code.
                </p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default WhyFinishIt;
