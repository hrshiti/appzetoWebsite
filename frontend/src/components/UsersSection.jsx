import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const UsersSection = () => {
  const containerRef = useRef(null);
  const numberRef = useRef(null);
  const subtitleRef = useRef(null);
  const textContainerRef = useRef(null);
  const sectionRef = useRef(null);
  const imageRowRef = useRef(null);

  // Sample images - you can replace with actual images
  const images = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=faces',
  ];

  // Duplicate images for seamless loop
  const duplicatedImages = [...images, ...images, ...images];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Wait for images to load and DOM to be ready
    const timer = setTimeout(() => {
      // Get the width of one set of images
      const firstSet = container.querySelector('.image-set');
      if (!firstSet) return;
      
      const setWidth = firstSet.offsetWidth;
      
      // Set initial position
      gsap.set(container, { x: 0 });
      
      // Create infinite horizontal scroll animation
      const animation = gsap.to(container, {
        x: -setWidth,
        duration: 30,
        ease: 'none',
        repeat: -1,
      });

      return () => {
        animation.kill();
      };
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  // No animations - text will be visible by default

  return (
    <div ref={sectionRef} className="relative w-full min-h-screen bg-black overflow-hidden" style={{ willChange: 'transform' }}>
      {/* Top Section - Horizontal Scrolling Images */}
      <div ref={imageRowRef} className="relative w-full h-32 md:h-40 overflow-hidden bg-gray-100">
        <div 
          ref={containerRef}
          className="flex absolute top-0 left-0 h-full"
          style={{ willChange: 'transform' }}
        >
          {/* First set of images */}
          <div className="image-set flex h-full">
            {duplicatedImages.map((img, index) => (
              <div
                key={`set1-${index}`}
                className="flex-shrink-0 w-32 md:w-40 h-full overflow-hidden border-r border-gray-200"
              >
                <img
                  src={img}
                  alt={`User ${index + 1}`}
                  className="w-full h-full object-cover"
                  style={{
                    filter: 'grayscale(100%) contrast(120%) brightness(95%)',
                  }}
                />
              </div>
            ))}
          </div>
          
          {/* Second set for seamless loop */}
          <div className="image-set flex h-full">
            {duplicatedImages.map((img, index) => (
              <div
                key={`set2-${index}`}
                className="flex-shrink-0 w-32 md:w-40 h-full overflow-hidden border-r border-gray-200"
              >
                <img
                  src={img}
                  alt={`User ${index + 1}`}
                  className="w-full h-full object-cover"
                  style={{
                    filter: 'grayscale(100%) contrast(120%) brightness(95%)',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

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
            200+
          </h2>
          <p 
            ref={subtitleRef}
            className="text-white text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-light uppercase tracking-wider mt-4 md:mt-6"
            style={{
              transformOrigin: 'center center',
              willChange: 'transform, opacity'
            }}
          >
            happy users
          </p>
        </div>
      </div>
    </div>
  );
};

export default UsersSection;

