import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    image: '/first.png',
    title: 'Command Center',
    subtitle: 'Unified Dashboard',
    description: 'Track your streaks, points, tasks, and leaderboard ranking all in one beautifully designed space.',
  },
  {
    id: 2,
    image: '/second.png',
    title: 'Mock Interviews',
    subtitle: 'AI-Powered Practice',
    description: 'Experience realistic interview environments with webcam monitoring, copy-paste detection, and real-time alerts.',
  },
  {
    id: 3,
    image: '/third.png',
    title: 'DSA Tracking',
    subtitle: 'Stay Consistent',
    description: 'Stay on top of upcoming contests and track your progress across top DSA sheets seamlessly.',
  },
  {
    id: 4,
    image: '/fourth.png',
    title: 'Deep Analytics',
    subtitle: 'Measure Growth',
    description: 'Gain deep insights into your coding consistency, accuracy, and ranking growth over time.',
  },
  {
    id: 5,
    image: '/fifth.png',
    title: 'Platform Integration',
    subtitle: 'Everything Connected',
    description: 'Connect all your favorite tools into one unified platform.',
  }
];

const FeatureSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 800 : -800,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? 15 : -15,
      z: -300
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      z: 0
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 800 : -800,
      opacity: 0,
      scale: 0.8,
      rotateY: direction < 0 ? 15 : -15,
      z: -300
    })
  };

  const currentSlide = SLIDES[currentIndex];

  return (
    <section className="relative w-full py-32 bg-background overflow-hidden min-h-screen flex items-center">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full max-w-[90rem]">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary from-80% to-white pb-4"
            style={{ fontFamily: 'cursive, "Brush Script MT", "Dancing Script", pt-sans' }}
          >
            What We Offer?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/90 text-lg md:text-xl font-medium mt-2 max-w-2xl"
          >
            Everything you need to ace your journey.
          </motion.p>
        </div>

        {/* Slider Container */}
        <div 
          className="relative w-full h-[80vh] rounded-[2rem] overflow-hidden bg-white/[0.02] border border-white/[0.05] shadow-2xl backdrop-blur-xl group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{ perspective: 1500 }}
        >
          
          {/* Main Image Area */}
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                  rotateY: { duration: 0.4 },
                  scale: { duration: 0.4 }
                }}
                className="absolute inset-0 w-full h-full flex items-center justify-center"
              >
                {/* Image Container with Fallback styling */}
                <div className="w-full h-full relative flex items-center justify-center">
                   <img 
                      src={currentSlide.image} 
                      alt={currentSlide.title}
                      className="absolute inset-0 w-full h-full object-contain object-center opacity-100 transition-transform duration-700 ease-out hover:scale-105"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                   />
                   <div className="hidden absolute inset-0 flex-col items-center justify-center text-white/20 font-mono text-sm bg-[#0a0a0a]">
                      [ Image placeholder: {currentSlide.image} ]
                      <br/>
                      <span className="text-xs mt-2 text-white/10">(Add this file to the public folder)</span>
                   </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Text Overlay Content Removed */}

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 md:left-8 md:right-8 flex justify-between z-30 pointer-events-none">
            <button 
              onClick={prevSlide}
              className={`pointer-events-auto w-12 h-12 md:w-16 md:h-16 rounded-full bg-black/40 border border-white/10 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white hover:bg-black/80 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,122,0,0.4)] transition-all duration-300 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className={`pointer-events-auto w-12 h-12 md:w-16 md:h-16 rounded-full bg-black/40 border border-white/10 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white hover:bg-black/80 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,122,0,0.4)] transition-all duration-300 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          {/* Progress Indicators */}
          <div className="absolute bottom-8 right-8 md:bottom-16 md:right-16 flex gap-3 z-30 pointer-events-auto">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`relative h-2 rounded-full transition-all duration-500 overflow-hidden ${
                  idx === currentIndex ? 'w-16 bg-white/20' : 'w-6 bg-white/20 hover:bg-white/40'
                }`}
              >
                {idx === currentIndex && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className="absolute inset-0 bg-primary shadow-[0_0_15px_rgba(255,122,0,0.8)]" 
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeatureSlider;
