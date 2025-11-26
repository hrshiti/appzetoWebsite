import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FinalTouchesSection = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const numberRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Set initial state
    gsap.set([textRef.current, buttonRef.current], {
      opacity: 0,
      y: 30
    });

    gsap.set([numberRef.current, subtitleRef.current], {
      opacity: 0,
      scale: 0.8
    });

    // Scroll animation
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => {
        // Animate left side text and button
        gsap.to([textRef.current, buttonRef.current], {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.2
        });

        // Animate right side number and subtitle
        gsap.to([numberRef.current, subtitleRef.current], {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.15,
          delay: 0.3
        });
      },
      once: true
    });
  }, []);

  return (
    <div ref={sectionRef} className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col">
      {/* Content */}
      <div className="relative z-10 w-full flex-1 flex flex-col lg:flex-row items-end justify-between px-8 md:px-16 lg:px-24 xl:px-32 pb-8 md:pb-12 lg:pb-16">
        {/* Left Side - Text and Button (Bottom aligned) */}
        <div className="flex-1 max-w-xl lg:max-w-2xl mb-12 lg:mb-0 flex flex-col items-center lg:items-start">
          <p 
            ref={textRef}
            className="text-white text-base md:text-lg lg:text-xl leading-relaxed text-center mb-8"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
          >
            Unlock the potential of collaboration with Appzeto team. As your dedicated partner in the digital video production realm, we extend our services to clients and agencies.
          </p>
          
          <button 
            ref={buttonRef}
            className="text-white text-xs md:text-sm uppercase tracking-widest border border-white px-8 md:px-10 py-3 md:py-4 rounded-lg hover:bg-white hover:text-black transition-all duration-300 cursor-pointer font-light"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            CONTACT US
          </button>
        </div>

        {/* Right Side - Large Number and Subtitle */}
        <div className="flex-1 flex flex-col items-center justify-end relative">
          {/* Small "I" indicator - positioned above and left of "3" */}
          <div 
            className="absolute top-4 lg:top-8 right-8 md:right-12 lg:right-16 text-white text-lg md:text-xl font-light"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            I
          </div>

          {/* Number and Subtitle in same row */}
          <div className="flex items-end gap-8 md:gap-12 lg:gap-16">
            {/* Subtitle "Final Touches" - Before number, bottom aligned */}
            <p
              ref={subtitleRef}
              className="text-white text-lg md:text-xl lg:text-2xl font-serif"
              style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontWeight: 400,
                transformOrigin: 'center center'
              }}
            >
              Final Touches
            </p>

            {/* Large Number "03" */}
            <h2
              ref={numberRef}
              className="text-white text-[10rem] md:text-[14rem] lg:text-[18rem] xl:text-[22rem] font-bold leading-none"
              style={{ 
                fontFamily: "system-ui, -apple-system, sans-serif",
                transformOrigin: 'center center'
              }}
            >
              03
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinalTouchesSection;

