import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Main Values Section Component
function ValuesSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const expandedRefs = useRef([]);
  const itemRefs = useRef([]);
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const buttonRef = useRef(null);
  const listRef = useRef(null);

  const values = [
    {
      title: '01. Passionate Expertise',
      description: 'We bring deep passion and expertise to every project, combining years of experience with genuine enthusiasm for what we do. Our team\'s dedication ensures that every detail is crafted with precision and care, delivering exceptional results that exceed expectations.'
    },
    {
      title: '02. Client-Centric Approach',
      description: 'Your vision is at the heart of everything we do. We prioritize understanding your unique needs and goals, working closely with you to create solutions that truly resonate. Our collaborative approach ensures that your voice is heard and your objectives are achieved.'
    },
    {
      title: '03. Innovative Solutions',
      description: 'We tackle challenges with fresh ideas and forward-thinking strategies, delivering innovative solutions that drive real results. By combining creativity with cutting edge tools, we help you stay ahead in a constantly evolving landscape.'
    },
    {
      title: '04. Reliable Delivery',
      description: 'Consistency and reliability are the foundations of our work. We commit to delivering on time, within budget, and to the highest standards. Your trust is earned through our unwavering dedication to quality and professionalism in every project.'
    }
  ];

  // Scroll animation on mount
  useEffect(() => {
    if (!sectionRef.current) return;

    // Set initial state - all elements from bottom
    gsap.set([headingRef.current, descriptionRef.current, buttonRef.current], {
      opacity: 0,
      y: 80
    });

    // Animate list items
    if (listRef.current) {
      const listItems = listRef.current.querySelectorAll('li');
      gsap.set(listItems, {
        opacity: 0,
        y: 60
      });
    }

    // Create timeline for all animations
    const animationTimeline = gsap.timeline({ paused: true });

    // Add animations to timeline
    if (headingRef.current) {
      animationTimeline.to(headingRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, 0.1);
    }

    if (descriptionRef.current) {
      animationTimeline.to(descriptionRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, 0.3);
    }

    if (buttonRef.current) {
      animationTimeline.to(buttonRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, 0.5);
    }

    if (listRef.current) {
      const listItems = listRef.current.querySelectorAll('li');
      animationTimeline.to(listItems, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
      }, 0.7);
    }

    // Create ScrollTrigger animation with reverse
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%', // Trigger when section is 80% from top
      onEnter: () => {
        animationTimeline.play(); // Play forward
      },
      onEnterBack: () => {
        animationTimeline.play(); // Play forward when scrolling back down
      },
      onLeave: () => {
        animationTimeline.reverse(); // Reverse when scrolling past
      },
      onLeaveBack: () => {
        animationTimeline.reverse(); // Reverse when scrolling back up
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === sectionRef.current) {
          trigger.kill();
        }
      });
    };
  }, []);

  // Hover animation for expanded boxes
  useEffect(() => {
    values.forEach((_, index) => {
      const expandedEl = expandedRefs.current[index];
      
      if (!expandedEl) return;

      if (hoveredIndex === index) {
        // Show immediately and animate
        gsap.set(expandedEl, { display: 'block' });
        
        // Get natural height
        gsap.set(expandedEl, { height: 'auto', opacity: 1 });
        const height = expandedEl.scrollHeight;
        gsap.set(expandedEl, { height: 0, opacity: 0, overflow: 'hidden' });
        
        // Animate height and opacity with smooth expansion
        gsap.to(expandedEl, {
          height: height,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          onComplete: () => {
            gsap.set(expandedEl, { height: 'auto', overflow: 'visible' });
          }
        });

        // Animate content inside
        const content = expandedEl.querySelector('.expanded-content');
        if (content) {
          gsap.fromTo(content,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.3, delay: 0.1, ease: 'power2.out' }
          );
        }
      } else {
        // Animate expanded content out
        if (expandedEl.offsetHeight > 0 || expandedEl.style.display === 'block') {
          const height = expandedEl.scrollHeight;
          gsap.set(expandedEl, { height: height, overflow: 'hidden' });
          
          gsap.to(expandedEl, {
            height: 0,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
              gsap.set(expandedEl, { display: 'none', overflow: 'visible' });
            }
          });
        } else {
          gsap.set(expandedEl, { display: 'none', height: 0, opacity: 0 });
        }
      }
    });
  }, [hoveredIndex]);

  return (
    <div ref={sectionRef} className="relative w-full min-h-screen overflow-hidden bg-black">
      {/* Bottom Gradient - only at very bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-r from-purple-900/20 via-blue-900/20 to-transparent z-5 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 h-full min-h-screen flex flex-col px-8 md:px-16 lg:px-24 xl:px-32 py-12 md:py-16 lg:py-20 bg-black">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12 md:mb-16">
          {/* Left Side - Heading and Description */}
          <div className="flex-1 max-w-3xl mb-8 lg:mb-0 lg:pr-8 pt-4 md:pt-6 lg:pt-8 pl-2 md:pl-4 lg:pl-0">
            <h2 
              ref={headingRef}
              className="text-white text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif mb-6 leading-[1.1]"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
            >
              At Appzeto Studio, Our Values<br />
              Drive Every Frame We Create
            </h2>
            <div ref={descriptionRef} className="pl-4 md:pl-6 lg:pl-8">
              <p 
                className="text-white text-sm md:text-base lg:text-lg font-serif leading-relaxed"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
              >
                At Appzeto Studio, our work is guided by a commitment to creativity, integrity, and collaboration. Every frame we craft reflects our dedication to meaningful storytelling and lasting impact, ensuring your vision comes to life with purpose and passion.
              </p>
            </div>
          </div>

          {/* Right Side - Contact Button */}
          <div className="flex items-center justify-end lg:justify-end mt-6 lg:mt-0 lg:mr-8 xl:mr-12">
            <button 
              ref={buttonRef}
              className="text-white text-xs md:text-sm uppercase tracking-[0.2em] border border-white px-10 py-4 pr-12 md:pr-14 lg:pr-16 hover:bg-white hover:text-black transition-all duration-300 cursor-pointer font-light"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              CONTACT US
            </button>
          </div>
        </div>

        {/* Values List Section with Expanded Content */}
        <div className="flex-1 flex flex-col justify-center mt-4 md:mt-0 pb-24 bg-black pl-2 md:pl-4 lg:pl-0">
          <ul ref={listRef} className="space-y-6 md:space-y-8 lg:space-y-10">
            {values.map((value, index) => (
              <li 
                key={index}
                ref={el => itemRefs.current[index] = el}
                className="relative"
              >
                {/* List Item */}
                <div
                  onMouseEnter={() => setHoveredIndex(index)}
                  className="text-white text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-serif leading-[1.1] cursor-pointer transition-opacity duration-300"
                  style={{ 
                    fontFamily: "'Playfair Display', serif", 
                    fontWeight: 400, 
                    backgroundColor: '#000000',
                    opacity: hoveredIndex === index ? 0 : 1,
                    visibility: hoveredIndex === index ? 'hidden' : 'visible'
                  }}
                >
                  {value.title}
                </div>

                {/* Expanded Content Block - Directly below the item, merged with heading */}
                <div
                  ref={el => expandedRefs.current[index] = el}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="w-full bg-white overflow-hidden -mt-2"
                  style={{ display: 'none', height: 0, opacity: 0 }}
                >
                  <div className="expanded-content p-3 md:p-4 lg:p-5 pt-4 md:pt-5 lg:pt-6">
                    {/* Heading inside box - Black text */}
                    <h3 
                      className="text-black text-lg md:text-xl lg:text-2xl xl:text-3xl font-serif mb-2 leading-tight"
                      style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                    >
                      {value.title}
                    </h3>

                    {/* Description and Images Row */}
                    <div className="flex flex-col lg:flex-row gap-2 lg:gap-3 lg:items-center">
                      {/* Description Text - Left Side */}
                      <div className="flex-1 lg:flex lg:items-center">
                        <p 
                          className="text-black text-xs leading-tight"
                          style={{ fontFamily: "system-ui, -apple-system, sans-serif", fontWeight: 400 }}
                        >
                          {value.description}
                        </p>
                      </div>

                      {/* Images Grid - Right Side, 3 person images horizontally */}
                      <div className="flex gap-2 flex-shrink-0 items-center justify-center lg:justify-start">
                        {/* Image 1 - Person */}
                        <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 overflow-hidden flex-shrink-0" style={{ borderRadius: 0 }}>
                          <img 
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces" 
                            alt="Person 1"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        {/* Image 2 - Person */}
                        <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 overflow-hidden flex-shrink-0" style={{ borderRadius: 0 }}>
                          <img 
                            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces" 
                            alt="Person 2"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        {/* Image 3 - Person */}
                        <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 overflow-hidden flex-shrink-0" style={{ borderRadius: 0 }}>
                          <img 
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=faces" 
                            alt="Person 3"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ValuesSection;
