import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity, useAnimationFrame } from 'framer-motion';

const TrustMarquee = () => {
  const logos = [
    "LeetCode", "Codeforces", "GeeksforGeeks", "GitHub", "HackerRank", "CodeChef"
  ];

  const marqueeLogos = [...logos, ...logos, ...logos, ...logos];
  
  const baseX = useRef(0);
  const containerRef = useRef(null);
  
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  const [xPos, setXPos] = React.useState(0);

  useAnimationFrame((t, delta) => {
    let moveBy = 1 * (delta / 16); // basic speed
    moveBy += moveBy * velocityFactor.get();
    
    baseX.current -= moveBy;
    
    // reset when scrolled past a certain amount to create infinite loop
    if (baseX.current <= -2000) {
      baseX.current = 0;
    }
    
    setXPos(baseX.current);
  });

  return (
    <section className="py-12 border-y border-white/5 bg-background overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      
      <div className="flex items-center whitespace-nowrap" ref={containerRef}>
        <motion.div
          className="flex gap-24 items-center"
          style={{ x: xPos }}
        >
          {marqueeLogos.map((logo, index) => (
            <div 
              key={index} 
              className="group flex items-center justify-center cursor-pointer gap-3"
            >
              <img 
                src="/favicon.svg" 
                alt="Logo" 
                className="w-8 h-8 opacity-50 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300"
              />
              <span className="text-2xl font-bold text-white/20 group-hover:text-primary transition-colors duration-300 drop-shadow-[0_0_15px_rgba(255,122,0,0)] group-hover:drop-shadow-[0_0_15px_rgba(255,122,0,0.5)]">
                {logo}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustMarquee;
