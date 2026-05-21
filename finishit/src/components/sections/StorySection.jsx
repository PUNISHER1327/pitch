import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const StorySection = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [0, 1, 0.3]);
  const opacity2 = useTransform(scrollYProgress, [0.3, 0.5, 0.6], [0, 1, 0.3]);
  const opacity3 = useTransform(scrollYProgress, [0.6, 0.8, 1], [0, 1, 1]);
  
  const blur1 = useTransform(scrollYProgress, [0, 0.2], ["blur(20px)", "blur(0px)"]);
  const blur2 = useTransform(scrollYProgress, [0.3, 0.5], ["blur(20px)", "blur(0px)"]);
  const blur3 = useTransform(scrollYProgress, [0.6, 0.8], ["blur(20px)", "blur(0px)"]);

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section ref={containerRef} className="relative h-[250vh] bg-background">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Parallax Background */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 opacity-40">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/20 blur-[150px] rounded-full mix-blend-screen" />
          
          {/* Fake Code Snippets */}
          <div className="absolute top-1/4 left-1/4 text-white/10 font-mono text-sm blur-[2px] transform -rotate-12">
            {'function optimize(graph) {'}<br/>
            &nbsp;&nbsp;{'const visited = new Set();'}<br/>
            &nbsp;&nbsp;{'return dfs(graph.root);'}<br/>
            {'}'}
          </div>
          <div className="absolute bottom-1/3 right-1/4 text-white/10 font-mono text-sm blur-[4px] transform rotate-12 scale-150">
            {'while (left <= right) {'}<br/>
            &nbsp;&nbsp;{'let mid = Math.floor((left+right)/2);'}<br/>
            &nbsp;&nbsp;{'if (arr[mid] === target) return mid;'}<br/>
            {'}'}
          </div>
        </motion.div>

        {/* Story Text */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6 flex flex-col gap-12">
          <motion.h2 
            style={{ opacity: opacity1, filter: blur1 }}
            className="text-5xl lg:text-7xl font-bold tracking-tighter"
          >
            Most people start.
          </motion.h2>
          
          <motion.h2 
            style={{ opacity: opacity2, filter: blur2 }}
            className="text-5xl lg:text-7xl font-bold tracking-tighter"
          >
            Very few stay consistent.
          </motion.h2>
          
          <motion.h2 
            style={{ opacity: opacity3, filter: blur3 }}
            className="text-6xl lg:text-8xl font-bold tracking-tighter text-gradient pb-4"
          >
            FinishIt makes sure you do.
          </motion.h2>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
