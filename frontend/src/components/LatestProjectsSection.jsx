import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LatestProjectsSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const galleryRef = useRef(null);

  // HD Images - Website landing pages and mobile app screenshots (grayscale side strips)
  const sideImages = [
    'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=200&h=800&fit=crop', // Website/Dashboard
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=200&h=800&fit=crop', // Mobile App
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=800&fit=crop', // Website Interface
    'https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=800&fit=crop', // Dashboard/App
    'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=200&h=800&fit=crop', // Mobile Interface
    'https://images.unsplash.com/photo-1557683316-973673baf926?w=200&h=800&fit=crop', // Website Design
  ];

  const centerImage = 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=1000&h=800&fit=crop'; // Center project image

  useEffect(() => {
    if (!sectionRef.current || !headingRef.current) return;

    // Set initial state
    gsap.set([headingRef.current], {
      opacity: 0,
      y: 30
    });

    if (galleryRef.current) {
      gsap.set(galleryRef.current, {
        opacity: 0,
        y: 50
      });
    }

    // Scroll animation
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(headingRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out'
        });

        if (galleryRef.current) {
          gsap.to(galleryRef.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            delay: 0.2
          });
        }
      },
      once: true
    });
  }, []);

  return (
    <div ref={sectionRef} className="relative w-full min-h-screen bg-black overflow-hidden">
      {/* Top Section - Heading */}
      <div className="w-full py-12 md:py-16 lg:py-20 pb-16 md:pb-20 lg:pb-24 bg-black">
        <h2 
          ref={headingRef}
          className="text-white text-lg md:text-xl lg:text-2xl uppercase tracking-widest text-center font-light"
          style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
        >
          ( OUR LATEST PROJECTS )
        </h2>
      </div>

      {/* Main Gallery Section - Horizontal Scrollable */}
      <div className="relative w-full bg-black overflow-x-auto overflow-y-hidden" style={{ height: '70vh', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <style>{`
          .gallery-container::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        <div 
          ref={galleryRef}
          className="gallery-container flex items-center h-full gap-0"
          style={{ minWidth: 'max-content' }}
        >
          {/* Left Side Images - Narrow Vertical Strips (Grayscale) */}
          {sideImages.slice(0, 2).map((img, index) => (
            <div 
              key={`left-${index}`}
              className="flex-shrink-0 h-full w-16 md:w-20 lg:w-24 overflow-hidden"
            >
              <img 
                src={img}
                alt={`Side ${index + 1}`}
                className="w-full h-full object-cover"
                style={{ filter: 'grayscale(100%)' }}
              />
            </div>
          ))}

          {/* Center Main Image - Large with Text Overlays */}
          <div className="relative flex-shrink-0 h-full w-[400px] md:w-[550px] lg:w-[700px] xl:w-[850px] overflow-hidden">
            <img 
              src={centerImage}
              alt="Main Project"
              className="w-full h-full object-cover"
            />
            
            {/* Text Overlays */}
            <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8 lg:p-12">
              {/* Top Text - Centered */}
              <div className="text-white text-center">
                <p 
                  className="text-xs md:text-sm lg:text-base uppercase tracking-widest mb-2 md:mb-4 font-light"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  HEALTHCARE
                </p>
                <h3 
                  className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif leading-tight"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                >
                  Spacer
                </h3>
              </div>

              {/* Bottom Keywords */}
              <div className="text-white text-center">
                <p 
                  className="text-xs md:text-sm uppercase tracking-widest font-light"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  STRATEGY SOUND COPYWRITING MIXING SCENARIO
                </p>
              </div>
            </div>
          </div>

          {/* Right Side Images - Narrow Vertical Strips (Grayscale) */}
          {sideImages.slice(2).map((img, index) => (
            <div 
              key={`right-${index}`}
              className="flex-shrink-0 h-full w-16 md:w-20 lg:w-24 overflow-hidden"
            >
              <img 
                src={img}
                alt={`Side ${index + 3}`}
                className="w-full h-full object-cover"
                style={{ filter: 'grayscale(100%)' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section - Black */}
      <div className="w-full h-32 bg-black"></div>
    </div>
  );
};

export default LatestProjectsSection;

