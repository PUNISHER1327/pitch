import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from '../ui/Navbar';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';

const Hero = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0 bg-center bg-contain bg-no-repeat"
        style={{
          backgroundImage: "url('/hero-bg.png')",
          y: yBg
        }}
      />
      
      {/* Overlay to ensure text readability if needed (optional) */}
      <div className="absolute inset-0 z-0 bg-black/20" />

      <Navbar />

      <div className="relative z-10 flex flex-col items-center justify-start pt-[15vh] text-center w-full px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-5xl lg:text-[56px] font-medium text-white leading-[1.1] tracking-tight mb-8"
        >
          When intelligence reaches out <br />
          to instinct, the future takes shape
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-sm md:text-base text-white/50 font-mono tracking-wide mb-10"
        >
          an unlikely alliance - where human intuition <br />
          and algorithmic precision move as one
        </motion.p>

        <motion.a 
          href="https://finishit-tau.vercel.app/login"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="group relative flex items-center justify-center gap-2 bg-white/90 text-black px-6 py-2.5 rounded-full text-sm font-medium overflow-hidden transition-colors duration-300 hover:text-white"
        >
          {/* Liquid fill overlay */}
          <div className="absolute left-0 top-[100%] w-full h-[150%] bg-primary rounded-t-[50%] group-hover:top-0 group-hover:rounded-t-none transition-all duration-500 ease-out z-0" />
          
          <span className="relative z-10 flex items-center gap-2">
            See it in action <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </motion.a>
      </div>

    </section>
  );
};

export default Hero;
