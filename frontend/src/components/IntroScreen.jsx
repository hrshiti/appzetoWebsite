import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import logo from '../assets/logo.png';

const IntroScreen = ({ onComplete, onHalfway }) => {
  const containerRef = useRef(null);
  const circleRef = useRef(null);
  const logoRef = useRef(null);
  const halfwayTriggered = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    const circle = circleRef.current;
    const logoImg = logoRef.current;

    // Initial animation - fade in logo
    gsap.set([circle, logoImg], { opacity: 0, scale: 0.8 });
    gsap.to([circle, logoImg], {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: 'power2.out',
    });

    // Wait 1.8 seconds, then slide up (reduced from 2.5s)
    const timer = setTimeout(() => {
      // Slide up animation - from bottom to top
      const slideAnimation = gsap.to(container, {
        y: '-100%',
        duration: 1.2,
        ease: 'power3.inOut',
        onUpdate: () => {
          // Check if animation is halfway (50%)
          const progress = slideAnimation.progress();
          if (progress >= 0.5 && !halfwayTriggered.current && onHalfway) {
            halfwayTriggered.current = true;
            onHalfway();
          }
        },
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });
    }, 1800);

    return () => {
      clearTimeout(timer);
    };
  }, [onComplete, onHalfway]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-white flex items-center justify-center"
      style={{ willChange: 'transform' }}
    >
      {/* Small Circle with Logo */}
      <div
        ref={circleRef}
        className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center shadow-lg"
      >
        <img
          ref={logoRef}
          src={logo}
          alt="Appzeto Logo"
          className="w-16 h-16 md:w-20 md:h-20 object-contain"
        />
      </div>
    </div>
  );
};

export default IntroScreen;

