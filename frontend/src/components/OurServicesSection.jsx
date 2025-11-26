import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import mobileImg from '../assets/mobilemg.png';

gsap.registerPlugin(ScrollTrigger);

const OurServicesSection = () => {
  const sectionRef = useRef(null);
  const leftContentRef = useRef(null);
  const leftHeadingRef = useRef(null);
  const leftDotsRef = useRef(null);
  const centerMobilesRef = useRef(null);
  const rightContentRef = useRef(null);
  const rightHeadingRef = useRef(null);
  const rightDescriptionRef = useRef(null);
  const rightButtonRef = useRef(null);
  const rightPrivacyRef = useRef(null);
  const bottomCategoriesRef = useRef(null);
  const [activeDot, setActiveDot] = useState(1); // 2nd dot is active (0-indexed: 1)

  useEffect(() => {
    if (!sectionRef.current) return;

    let scrollTrigger = null;
    let timeline = null;

    // Set initial states immediately
    if (leftHeadingRef.current && leftHeadingRef.current.children.length > 0) {
      gsap.set(leftHeadingRef.current.children, { opacity: 0, x: -100 });
    }
    if (leftDotsRef.current && leftDotsRef.current.children.length > 0) {
      gsap.set(leftDotsRef.current.children, { opacity: 0, x: -50, scale: 0 });
    }
    if (centerMobilesRef.current) {
      const phones = centerMobilesRef.current.querySelectorAll('div[class*="absolute"]');
      if (phones && phones.length > 0) {
        gsap.set(phones, { opacity: 0, scale: 0.5, y: 50 });
      }
    }
    if (rightHeadingRef.current) {
      gsap.set(rightHeadingRef.current, { opacity: 0, x: 100 });
    }
    if (rightDescriptionRef.current) {
      gsap.set(rightDescriptionRef.current, { opacity: 0, x: 100 });
    }
    if (rightButtonRef.current) {
      gsap.set(rightButtonRef.current, { opacity: 0, y: 30, scale: 0.9 });
    }
    if (rightPrivacyRef.current) {
      gsap.set(rightPrivacyRef.current, { opacity: 0, y: 20 });
    }
    if (bottomCategoriesRef.current && bottomCategoriesRef.current.children.length > 0) {
      gsap.set(bottomCategoriesRef.current.children, { opacity: 0, y: 50 });
    }

    // Wait for next frame to ensure DOM is ready
    const rafId = requestAnimationFrame(() => {
      // Create timeline for all animations
      timeline = gsap.timeline({ paused: true });

      // Left Content Animations
      if (leftHeadingRef.current && leftHeadingRef.current.children.length > 0) {
        timeline.to(leftHeadingRef.current.children, {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.15,
        }, 0.2);
      }

      if (leftDotsRef.current && leftDotsRef.current.children.length > 0) {
        timeline.to(leftDotsRef.current.children, {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.8,
          ease: 'back.out(1.7)',
          stagger: 0.1,
        }, 0.6);
      }

      // Center Mobile Images Animations
      if (centerMobilesRef.current) {
        const phones = centerMobilesRef.current.querySelectorAll('div[class*="absolute"]');
        if (phones && phones.length > 0) {
          timeline.to(phones, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.4,
            ease: 'power3.out',
            stagger: 0.2,
          }, 0.4);
        }
      }

      // Right Content Animations
      if (rightHeadingRef.current) {
        timeline.to(rightHeadingRef.current, {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: 'power3.out',
        }, 0.3);
      }

      if (rightDescriptionRef.current) {
        timeline.to(rightDescriptionRef.current, {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: 'power2.out',
        }, 0.5);
      }

      if (rightButtonRef.current) {
        timeline.to(rightButtonRef.current, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'back.out(1.7)',
        }, 0.7);
      }

      if (rightPrivacyRef.current) {
        timeline.to(rightPrivacyRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        }, 0.9);
      }

      // Bottom Categories Animation
      if (bottomCategoriesRef.current && bottomCategoriesRef.current.children.length > 0) {
        timeline.to(bottomCategoriesRef.current.children, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          stagger: 0.08,
        }, 0.8);
      }

      // Create ScrollTrigger
      scrollTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          if (timeline) timeline.play();
        },
        onEnterBack: () => {
          if (timeline) timeline.play();
        },
        onLeave: () => {
          if (timeline) timeline.reverse();
        },
        onLeaveBack: () => {
          if (timeline) timeline.reverse();
        },
      });

      // Refresh ScrollTrigger after a short delay
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 100);
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (scrollTrigger) scrollTrigger.kill();
      if (timeline) timeline.kill();
    };
  }, []);

  return (
    <div 
      ref={sectionRef} 
      className="relative w-full h-screen overflow-hidden"
      style={{ backgroundColor: '#4a148c' }} // Dark purple background
    >
      <div className="relative z-10 w-full h-full flex flex-col">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row relative px-6 md:px-12 lg:px-16 xl:px-24 py-8 md:py-12">
          
          {/* Left Content Area */}
          <div ref={leftContentRef} className="flex-1 flex flex-col justify-between">
            {/* Top Left Content */}
            <div ref={leftHeadingRef}>
              {/* CREATIVE SERVICES */}
              <div className="mb-4">
                <p className="text-white text-xs md:text-sm uppercase tracking-widest mb-2" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                  CREATIVE SERVICES
                </p>
                <div className="w-16 h-0.5 bg-white"></div>
              </div>

              {/* OUR SERVICES Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-8" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                OUR SERVICES
              </h2>
            </div>

            {/* Navigation Dots */}
            <div ref={leftDotsRef} className="flex flex-col gap-3">
              {[0, 1, 2, 3, 4].map((index) => (
                <button
                  key={index}
                  onClick={() => setActiveDot(index)}
                  className={`w-3 h-3 rounded-full border-2 border-white transition-all ${
                    activeDot === index ? 'bg-white' : 'bg-transparent'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Center - Mobile Mockups */}
          <div className="flex-1 flex items-center justify-center relative">
            <div ref={centerMobilesRef} className="relative w-full max-w-2xl h-full flex items-center justify-center">
              {/* Left Phone (Front) */}
              <div 
                className="absolute z-20"
                style={{
                  left: '10%',
                  top: '50%',
                  transform: 'translateY(-50%) rotate(-10deg)',
                  filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5))'
                }}
              >
                <div className="relative w-48 md:w-64 lg:w-72 h-auto">
                  <img 
                    src={mobileImg} 
                    alt="Mobile App 1" 
                    className="w-full h-auto"
                  />
                  {/* Mock App Screen Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ padding: '6% 4%' }}>
                    <div className="w-full h-full bg-gray-900 rounded-2xl overflow-hidden">
                      {/* Mock house image */}
                      <div className="w-full h-3/4 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 relative">
                        {/* Circular inset image */}
                        <div className="absolute bottom-3 right-3 w-16 h-16 bg-white rounded-full border-2 border-white shadow-xl overflow-hidden">
                          <div className="w-full h-full bg-gradient-to-br from-amber-200 via-orange-200 to-yellow-200"></div>
                        </div>
                      </div>
                      {/* Stars */}
                      <div className="flex gap-0.5 p-2 bg-gray-900">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-yellow-400 text-xs">★</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Phone (Back) */}
              <div 
                className="absolute z-10"
                style={{
                  right: '10%',
                  top: '50%',
                  transform: 'translateY(-50%) rotate(10deg)',
                  filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5))'
                }}
              >
                <div className="relative w-48 md:w-64 lg:w-72 h-auto opacity-90">
                  <img 
                    src={mobileImg} 
                    alt="Mobile App 2" 
                    className="w-full h-auto"
                  />
                  {/* Mock App Screen Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ padding: '6% 4%' }}>
                    <div className="w-full h-full bg-gray-900 rounded-2xl overflow-hidden p-2">
                      {/* Search Bar */}
                      <div className="flex items-center gap-2 mb-3 p-2 bg-gray-800 rounded-lg">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                        </svg>
                        <span className="text-white/80 text-xs">Q Search</span>
                      </div>
                      <h3 className="text-white text-sm font-bold mb-3">Explore</h3>
                      {/* Product Cards */}
                      <div className="space-y-2">
                        <div className="bg-gray-700 rounded-lg p-2">
                          <div className="w-full h-16 bg-gradient-to-br from-gray-500 to-gray-600 rounded mb-1"></div>
                          <p className="text-white text-xs mb-0.5">Item Name</p>
                          <p className="text-white text-xs font-bold">$98.00</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-2">
                          <div className="w-full h-16 bg-gradient-to-br from-gray-500 to-gray-600 rounded mb-1"></div>
                          <p className="text-white text-xs mb-0.5">Item Name</p>
                          <p className="text-white text-xs font-bold">$98.00</p>
                        </div>
                        {/* Minimal Chair item */}
                        <div className="flex items-center justify-between p-2">
                          <span className="text-white text-xs">Minimal Chair</span>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Area */}
          <div ref={rightContentRef} className="flex-1 flex flex-col justify-between">
            {/* Top Right Content */}
            <div>
              {/* Mobile Application Development Heading */}
              <h3 ref={rightHeadingRef} className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                Mobile Application Development
              </h3>

              {/* Description */}
              <p ref={rightDescriptionRef} className="text-white text-base md:text-lg leading-relaxed mb-8 max-w-md" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                Transform your ideas into innovative and user-friendly mobile apps with JachOOs. Whether you are targeting iOS, Android, or cross-platform development, our Mobile Application Development services ensure a seamless and engaging user experience.
              </p>

              {/* LEARN MORE Button */}
              <button ref={rightButtonRef} className="px-8 py-4 bg-black border-2 border-white text-white uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all duration-300" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                LEARN MORE
              </button>
            </div>

            {/* Bottom Right - Privacy Terms */}
            <div className="flex flex-col items-end">
              <div ref={rightPrivacyRef} className="text-white text-xs" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                Privacy - Terms
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Service Categories */}
        <div className="w-full border-t border-white/20 py-4 px-6 md:px-12 lg:px-16 xl:px-24">
          <div ref={bottomCategoriesRef} className="flex flex-wrap gap-6 md:gap-8 lg:gap-12 justify-center">
            {['AI', 'ML', 'Web Development', 'App Development', 'E-commerce', 'Software'].map((service, index) => (
              <span 
                key={index}
                className="text-white text-sm md:text-base cursor-pointer hover:text-white/80 transition-colors"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurServicesSection;

