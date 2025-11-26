import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const ProjectsSection = () => {
  const numberRef = useRef(null);
  const subtitleRef = useRef(null);
  const sectionRef = useRef(null);

  // No animations - text will be visible by default

  return (
    <div ref={sectionRef} className="relative w-full min-h-screen bg-black overflow-hidden" style={{ willChange: 'transform' }}>
      {/* Center Section - Number Display */}
      <div className="relative w-full h-screen flex items-center justify-center">
        <div className="text-center w-full h-full flex flex-col items-center justify-center">
          <h2
            ref={numberRef}
            className="text-white text-[10rem] md:text-[14rem] lg:text-[18rem] xl:text-[22rem] 2xl:text-[28rem] font-bold leading-none mb-8 md:mb-12"
            style={{ 
              fontFamily: 'system-ui, -apple-system, sans-serif',
              transformOrigin: 'center center',
              willChange: 'transform, opacity'
            }}
          >
            2k
          </h2>
          <p 
            ref={subtitleRef}
            className="text-white text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-light uppercase tracking-wider mt-4 md:mt-6"
            style={{
              transformOrigin: 'center center',
              willChange: 'transform, opacity'
            }}
          >
            projects successfully delivered
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectsSection;

