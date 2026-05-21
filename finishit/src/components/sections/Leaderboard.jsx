import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flame, Crown, ChevronUp } from 'lucide-react';

const LeaderboardPodium = ({ users }) => {
  // Reorder for Podium: 2nd, 1st, 3rd
  const podiumUsers = [users[1], users[0], users[2]];
  
  return (
    <div className="flex flex-col md:flex-row items-end justify-center gap-4 lg:gap-8 mb-24 mt-12 min-h-[400px]">
      {podiumUsers.map((user, idx) => {
        const isFirst = idx === 1;
        const isSecond = idx === 0;
        const rank = isFirst ? 1 : isSecond ? 2 : 3;
        
        // Define heights and colors based on rank
        const heightClass = isFirst ? 'h-[320px] md:h-[400px]' : isSecond ? 'h-[260px] md:h-[320px]' : 'h-[220px] md:h-[260px]';
        const borderClass = isFirst ? 'border-primary/50 shadow-[0_0_50px_rgba(255,122,0,0.2)]' : 'border-white/10';
        const bgClass = isFirst ? 'bg-gradient-to-t from-primary/20 to-[#0a0a0c]' : 'bg-gradient-to-t from-white/5 to-[#0a0a0c]';
        
        return (
          <motion.div
            key={rank}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: isFirst ? 0.2 : isSecond ? 0.4 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`w-full md:w-1/3 flex flex-col items-center relative ${isFirst ? 'z-10' : 'z-0'}`}
          >
            {/* Avatar & Info floating above the pedestal */}
            <div className="flex flex-col items-center mb-6 relative">
              {isFirst && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.8, type: "spring" }}
                  className="absolute -top-12 text-yellow-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]"
                >
                  <Crown size={40} strokeWidth={1.5} />
                </motion.div>
              )}
              
              <div className={`w-20 h-20 md:w-24 md:h-24 rounded-full p-1 mb-4 ${isFirst ? 'bg-gradient-to-tr from-primary to-yellow-500' : 'bg-white/20'}`}>
                <div className="w-full h-full rounded-full overflow-hidden bg-black">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </div>
              </div>
              
              <h4 className={`font-bold text-lg md:text-xl tracking-tight text-white mb-1 ${isFirst ? 'text-primary' : ''}`}>
                {user.name}
              </h4>
              <div className="flex items-center gap-1.5 text-xs font-mono text-white/50 bg-black/50 px-3 py-1 rounded-full border border-white/10">
                <Flame size={12} className={isFirst ? 'text-primary' : ''} />
                {user.streak} days
              </div>
            </div>

            {/* Pedestal */}
            <div className={`w-full ${heightClass} rounded-t-[2rem] border-t border-l border-r ${borderClass} ${bgClass} relative overflow-hidden group flex flex-col items-center justify-start pt-8`}>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.1)_0%,transparent_70%)] pointer-events-none" />
              
              <div className={`text-5xl md:text-7xl font-black mb-2 ${isFirst ? 'text-white' : 'text-white/20'}`}>
                {rank}
              </div>
              
              <div className="mt-auto pb-8 text-center">
                <div className="text-2xl md:text-3xl font-bold text-white tracking-tighter mb-1">
                  {user.score.toLocaleString()}
                </div>
                <div className="text-xs uppercase tracking-widest text-white/40">Points</div>
              </div>
              
              {/* Scanline effect */}
              <div className="absolute inset-0 h-full w-full bg-gradient-to-b from-transparent via-white/5 to-transparent -translate-y-full group-hover:animate-[scanline_2s_linear_infinite]" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

const LeaderboardList = ({ users }) => {
  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-3">
      {users.map((user, i) => {
        const rank = i + 4; // Starts from 4th
        return (
          <motion.div
            key={rank}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex items-center justify-between p-4 px-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-white/10 transition-all group"
          >
            <div className="flex items-center gap-6">
              <div className="w-6 text-center font-mono text-white/30 font-bold group-hover:text-white/70 transition-colors">
                {rank}
              </div>
              <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full grayscale group-hover:grayscale-0 transition-all duration-300 border border-white/10" />
              <div>
                <h4 className="font-semibold text-white/90">{user.name}</h4>
                <div className="text-xs font-mono text-white/40 flex items-center gap-1">
                  <Flame size={12} /> {user.streak} days
                </div>
              </div>
            </div>
            
            <div className="text-right flex items-center gap-4">
              <div>
                <div className="font-bold text-white">{user.score.toLocaleString()}</div>
                <div className="text-[10px] uppercase tracking-widest text-white/30">Points</div>
              </div>
              <ChevronUp size={16} className="text-green-500/50" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

const Leaderboard = () => {
  const users = [
    { name: "Alex Chen", score: 24500, streak: 142, avatar: "https://i.pravatar.cc/150?u=1" },
    { name: "Sarah Jenkins", score: 23150, streak: 89, avatar: "https://i.pravatar.cc/150?u=2" },
    { name: "David Kim", score: 21400, streak: 215, avatar: "https://i.pravatar.cc/150?u=3" },
    { name: "Priya Sharma", score: 19800, streak: 45, avatar: "https://i.pravatar.cc/150?u=4" },
    { name: "Michael Ross", score: 18200, streak: 67, avatar: "https://i.pravatar.cc/150?u=5" },
    { name: "Elena Rostova", score: 17950, streak: 31, avatar: "https://i.pravatar.cc/150?u=6" },
  ];

  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden border-t border-white/5">
      {/* Cinematic Ambient Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-mono font-bold mb-6 uppercase tracking-widest shadow-[0_0_15px_rgba(255,122,0,0.15)]"
          >
            <Trophy className="w-3.5 h-3.5" /> Global Rankings
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black tracking-tighter text-white mb-6"
          >
            Compete With <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff7a00] to-[#ffb347]">The Best.</span>
          </motion.h2>
        </div>

        {/* Podium for Top 3 */}
        <LeaderboardPodium users={users.slice(0, 3)} />

        {/* List for 4th onwards */}
        <LeaderboardList users={users.slice(3)} />
        
        {/* View All Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <button className="group relative px-8 py-3 bg-white/5 border border-white/10 rounded-full overflow-hidden transition-colors hover:bg-white/10 hover:border-white/20">
            <span className="relative z-10 text-sm font-semibold text-white/70 group-hover:text-white transition-colors flex items-center gap-2">
              View Full Leaderboard
            </span>
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default Leaderboard;
