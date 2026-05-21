import React, { useEffect, useRef, useState } from 'react';
import { ReactLenis } from 'lenis/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Hero from './components/sections/Hero';
import TrustMarquee from './components/sections/TrustMarquee';
import FloatingIcons from './components/sections/FloatingIcons';
import FeatureSlider from './components/sections/FeatureSlider';
import WhyFinishIt from './components/sections/WhyFinishIt';
import StorySection from './components/sections/StorySection';
import ProofOfWork from './components/sections/ProofOfWork';
import Footer from './components/sections/Footer';
import CustomCursor from './components/ui/CustomCursor';
import Preloader from './components/ui/Preloader';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
        <div className="bg-background min-h-screen text-text-main relative">
          <div className="noise-bg" />
          <CustomCursor />

          <Hero />

          {/* Grid overlay — fixed, starts below hero */}
          <div
            style={{
              position: 'fixed',
              top: '100vh',
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
              pointerEvents: 'none',
              zIndex: 40,
            }}
          />

          <div className="relative" style={{ zIndex: 2 }}>
            <TrustMarquee />
            <FloatingIcons />
            <FeatureSlider />
            <WhyFinishIt />
            {/* <ProofOfWork /> */}
            <StorySection />
            <Footer />
          </div>
        </div>
      </ReactLenis>
    </>
  );
}

export default App;
