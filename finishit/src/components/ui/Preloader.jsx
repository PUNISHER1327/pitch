import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const stairsRef = useRef([]);
  const brainContainerRef = useRef(null);
  const waterBackRef = useRef(null);
  const waterFrontRef = useRef(null);
  const waveAnim1 = useRef(null);
  const waveAnim2 = useRef(null);
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    // Prevent scrolling during preloader
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    
    // Set initial water level to bottom
    gsap.set([waterBackRef.current, waterFrontRef.current], { y: 550 });

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = '';
        if(onComplete) onComplete();
      }
    });

    const counterObj = { val: 0 };

    // 1. Water filling up the brain and counter increment
    tl.to([waterBackRef.current, waterFrontRef.current], {
      y: -40, // Rise to the top
      duration: 3.5,
      ease: "power2.inOut"
    }, "start");

    tl.to(counterObj, {
      val: 100,
      duration: 3.5,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(counterObj.val))
    }, "start");

    // 2. Hide brain container after fill
    tl.to(brainContainerRef.current, {
      scale: 1.1,
      opacity: 0,
      duration: 0.5,
      ease: "power2.in"
    });

    // 3. Stair Animation (sliding columns up) to reveal the site
    tl.to(stairsRef.current, {
      y: '-100%',
      duration: 0.8,
      stagger: 0.08,
      ease: "power4.inOut"
    }, "-=0.2");

    // 4. Hide container entirely
    tl.set(containerRef.current, { display: 'none' });

    // Infinite wave scrolling animations
    waveAnim1.current = gsap.to(waterBackRef.current, {
      x: 512,
      duration: 2.5,
      repeat: -1,
      ease: "linear"
    });

    waveAnim2.current = gsap.to(waterFrontRef.current, {
      x: -512,
      duration: 3,
      repeat: -1,
      ease: "linear"
    });

    return () => {
      document.body.style.overflow = '';
      tl.kill();
      if(waveAnim1.current) waveAnim1.current.kill();
      if(waveAnim2.current) waveAnim2.current.kill();
    };
  }, [onComplete]);

  // The brain solid path we use for both the faint background outline and the clip mask
  const brainPath = "M208 48c-44.18 0-80 35.82-80 80 0 10.22 1.95 20 5.44 29.13-28.72 13.91-48.44 43.12-48.44 76.88 0 40.06 27.06 74.05 64.12 85.16-3.88 17.5-6.12 35.69-6.12 54.83 0 16.53 13.47 30 30 30h32c16.53 0 30-13.47 30-30 0-4.41-3.59-8-8-8-22.06 0-40-17.94-40-40 0-4.41 3.59-8 8-8h24c8.84 0 16-7.16 16-16V136c0-8.84-7.16-16-16-16h-16c-4.41 0-8-3.59-8-8 0-22.06 17.94-40 40-40 4.41 0 8-3.59 8-8s-3.59-8-8-8zm240 80c0-44.18-35.82-80-80-80-4.41 0-8 3.59-8 8s3.59 8 8 8c22.06 0 40 17.94 40 40 0 4.41-3.59 8-8 8h-16c-8.84 0-16 7.16-16 16v152c0 8.84 7.16 16 16 16h24c4.41 0 8 3.59 8 8 0 22.06-17.94 40-40 40-4.41 0-8 3.59-8 8 0 16.53 13.47 30 30 30h32c16.53 0 30-13.47 30-30 0-19.14-2.24-37.33-6.12-54.83C437.94 308.05 465 274.06 465 234c0-33.76-19.72-62.97-48.44-76.88 3.49-9.13 5.44-18.91 5.44-29.12z";

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[99999] flex w-full h-[100dvh]"
    >
      {/* Background Columns (Stairs) */}
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          ref={(el) => (stairsRef.current[i] = el)}
          className="h-full w-1/5 bg-[#050505] origin-top border-r border-white/[0.02]"
        />
      ))}

      {/* Center Liquid Brain */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div ref={brainContainerRef} className="relative flex flex-col items-center">
          
          <svg viewBox="0 0 512 512" className="w-32 h-32 md:w-48 md:h-48 drop-shadow-[0_0_25px_rgba(255,122,0,0.5)]">
            <defs>
              {/* This mask defines the brain's internal boundary */}
              <mask id="brainMask">
                <path fill="white" d={brainPath} />
              </mask>
              <linearGradient id="waterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffb347" />
                <stop offset="100%" stopColor="#ff7a00" />
              </linearGradient>
            </defs>

            {/* Faint brain outline so we can see it before water fills */}
            <path fill="rgba(255,255,255,0.06)" d={brainPath} />

            {/* The liquid masking layer */}
            <g mask="url(#brainMask)">
              {/* Back wave (lighter orange, offset) */}
              <g ref={waterBackRef}>
                <path 
                  d="M-512 50 Q -384 10, -256 50 T 0 50 T 256 50 T 512 50 T 768 50 T 1024 50 L 1024 800 L -512 800 Z" 
                  fill="#ffb347" 
                  opacity="0.4"
                />
              </g>
              {/* Front wave (vibrant gradient) */}
              <g ref={waterFrontRef}>
                <path 
                  d="M-512 60 Q -384 100, -256 60 T 0 60 T 256 60 T 512 60 T 768 60 T 1024 60 L 1024 800 L -512 800 Z" 
                  fill="url(#waterGradient)" 
                />
              </g>
            </g>
          </svg>

          {/* Loading counter below the brain */}
          <div className="mt-8 text-primary font-mono text-2xl tracking-[0.2em] font-semibold drop-shadow-[0_0_10px_rgba(255,122,0,0.4)]">
            {progress}%
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Preloader;
