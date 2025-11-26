import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import mobileImg from '../assets/mobilemg.png';

gsap.registerPlugin(ScrollTrigger);

const AppDownloadSection = () => {
  const sectionRef = useRef(null);
  const leftContentRef = useRef(null);
  const rightContentRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Set initial state
    gsap.set([leftContentRef.current, rightContentRef.current], {
      opacity: 0,
      y: 50
    });

    // Scroll animation
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => {
        gsap.to([leftContentRef.current, rightContentRef.current], {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.2
        });
      },
      once: true
    });
  }, []);

  return (
    <div 
      ref={sectionRef} 
      className="relative w-full h-[85vh] max-h-[700px] overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #a8b5ff 0%, #6b5b95 100%)',
        borderRadius: '24px'
      }}
    >
      <div className="relative z-10 w-full h-full flex flex-col lg:flex-row items-center justify-between px-6 md:px-10 lg:px-16 xl:px-20 py-6 md:py-8 lg:py-10">
        {/* Left Section - Text and CTA */}
        <div ref={leftContentRef} className="flex-1 lg:pr-12 xl:pr-16 mb-12 lg:mb-0">
          {/* Main Heading */}
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            Get unlimited<br />
            Custom-Made<br />
            workouts
          </h2>

          {/* Feature List */}
          <ul className="space-y-2 md:space-y-3 mb-6 md:mb-8">
            <li className="flex items-start gap-3">
              <span className="text-orange-500 text-lg mt-1">▶</span>
              <p className="text-gray-700 text-sm md:text-base" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                Get unlimited workouts anytime you want
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-500 text-lg mt-1">▶</span>
              <p className="text-gray-700 text-sm md:text-base" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                Track your progress and stay motivated
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-500 text-lg mt-1">▶</span>
              <p className="text-gray-700 text-sm md:text-base" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                Analyze your performance
              </p>
            </li>
          </ul>

          {/* App Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* App Store Button */}
            <button className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl border-2 border-white bg-transparent text-white hover:bg-white/10 transition-all duration-300">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              <span className="font-semibold text-base" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                App Store
              </span>
            </button>

            {/* Google Play Button */}
            <button className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl border-2 border-white bg-transparent text-white hover:bg-white/10 transition-all duration-300">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              <span className="font-semibold text-base" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                Google Play
              </span>
            </button>
          </div>
        </div>

        {/* Right Section - Mobile Mockups */}
        <div ref={rightContentRef} className="flex-1 flex items-center justify-center lg:justify-end relative h-full">
          <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
            {/* Front Phone (Left, more prominent) */}
            <div 
              className="absolute z-20"
              style={{
                left: '5%',
                top: '50%',
                transform: 'translateY(-50%) rotate(-15deg)',
                filter: 'drop-shadow(0 25px 50px rgba(0, 0, 0, 0.4))'
              }}
            >
              <img 
                src={mobileImg} 
                alt="Mobile App Front" 
                className="w-72 md:w-96 lg:w-[450px] xl:w-[500px] h-auto"
              />
            </div>

            {/* Back Phone (Right, partially obscured) */}
            <div 
              className="absolute z-10"
              style={{
                right: '5%',
                top: '50%',
                transform: 'translateY(-50%) rotate(15deg)',
                filter: 'drop-shadow(0 25px 50px rgba(0, 0, 0, 0.4))'
              }}
            >
              <img 
                src={mobileImg} 
                alt="Mobile App Back" 
                className="w-72 md:w-96 lg:w-[450px] xl:w-[500px] h-auto opacity-75"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDownloadSection;

