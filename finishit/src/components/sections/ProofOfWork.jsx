import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Terminal, GitCommit, Code2, Code, ShieldCheck } from 'lucide-react';

const ProofOfWork = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <section ref={containerRef} className="py-32 bg-[#050505] relative overflow-hidden border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-24 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-mono font-bold mb-6 uppercase tracking-widest shadow-[0_0_15px_rgba(255,122,0,0.15)]"
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Proof of Work
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black tracking-tighter text-white mb-6 max-w-4xl"
          >
            Forget resumes. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff7a00] to-[#ffb347]">Build your engineering DNA.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl font-medium"
          >
            We aggregate your raw technical output from across the web into an unforgeable, cryptographically secure developer profile. 
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
          
          {/* Left: Terminal Window */}
          <motion.div 
            style={{ y: y1 }}
            className="w-full lg:w-1/2 max-w-lg"
          >
            <div className="bg-[#0a0a0c] rounded-2xl border border-white/10 overflow-hidden shadow-2xl relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Terminal Header */}
              <div className="h-10 border-b border-white/5 flex items-center px-4 gap-2 bg-[#050505]">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <div className="mx-auto text-[10px] text-white/30 font-mono tracking-widest flex items-center gap-2">
                  <Terminal size={12} /> SYNC_ENGINE.SH
                </div>
              </div>
              
              {/* Terminal Body */}
              <div className="p-6 font-mono text-xs md:text-sm text-white/70 space-y-4">
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="text-primary">$</span> finishit sync --provider github
                  <br />
                  <span className="text-green-400">✔ Fetching commit history... [1,243 found]</span>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                >
                  <span className="text-primary">$</span> finishit sync --provider leetcode
                  <br />
                  <span className="text-green-400">✔ Analyzing solution complexity... [482 solved]</span>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 }}
                >
                  <span className="text-primary">$</span> finishit sync --provider codeforces
                  <br />
                  <span className="text-green-400">✔ Verifying contest ratings... [Max: 1845]</span>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2 }}
                  className="pt-4 border-t border-white/5"
                >
                  <span className="text-primary">$</span> finishit build-profile
                  <br />
                  <span className="text-white font-bold animate-pulse">Generating Unified DNA... 100%</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right: Abstract Profile Card */}
          <motion.div 
            style={{ y: y2 }}
            className="w-full lg:w-5/12 max-w-sm relative"
          >
            {/* Holographic Card */}
            <div className="aspect-[3/4] rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/20 backdrop-blur-xl p-8 relative overflow-hidden shadow-[0_0_50px_rgba(255,122,0,0.15)] group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
                <ShieldCheck size={100} />
              </div>

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-16 h-16 rounded-full bg-white/10 border-2 border-primary/50 overflow-hidden relative p-0.5">
                    <div className="w-full h-full bg-black rounded-full" />
                  </div>
                  <div>
                    <div className="h-2 w-24 bg-white/20 rounded-full mb-2" />
                    <div className="h-2 w-16 bg-white/10 rounded-full" />
                  </div>
                </div>

                <div className="space-y-6 mt-auto">
                  <div className="bg-black/40 rounded-xl p-4 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <GitCommit size={18} className="text-white/50" />
                      <span className="text-xs font-mono text-white/70">Commits</span>
                    </div>
                    <span className="font-bold text-white">1,243</span>
                  </div>

                  <div className="bg-black/40 rounded-xl p-4 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Code2 size={18} className="text-white/50" />
                      <span className="text-xs font-mono text-white/70">Algorithms</span>
                    </div>
                    <span className="font-bold text-white">482</span>
                  </div>

                  <div className="bg-black/40 rounded-xl p-4 border border-white/5 flex items-center justify-between relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
                    <div className="flex items-center gap-3 relative z-10">
                      <Code size={18} className="text-primary" />
                      <span className="text-xs font-mono text-primary font-bold">Global Rank</span>
                    </div>
                    <span className="font-black text-white relative z-10 text-lg">Top 1%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ProofOfWork;
