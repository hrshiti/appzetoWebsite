import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const servicesRef = useRef(null);

  const services = [
    {
      name: 'Creative Development',
      price: '600$',
      duration: '4-6 weeks'
    },
    {
      name: 'Branding',
      price: '540$',
      duration: '5-8 weeks'
    },
    {
      name: 'Strategy',
      price: '250$',
      duration: '2-5 weeks'
    },
    {
      name: 'Web Design',
      price: '450$',
      duration: '3-5 weeks'
    },
    {
      name: 'Mobile Development',
      price: '700$',
      duration: '6-10 weeks'
    },
    {
      name: 'UI/UX Design',
      price: '500$',
      duration: '4-7 weeks'
    },
    {
      name: 'E-commerce Solutions',
      price: '800$',
      duration: '8-12 weeks'
    },
    {
      name: 'Digital Marketing',
      price: '350$',
      duration: '3-6 weeks'
    }
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    // Set initial state
    gsap.set([headingRef.current, descriptionRef.current], {
      opacity: 0,
      y: 30
    });

    if (servicesRef.current) {
      const serviceCards = servicesRef.current.querySelectorAll('.service-card');
      gsap.set(serviceCards, {
        opacity: 0,
        y: 40
      });
    }

    // Scroll animation
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => {
        gsap.to([headingRef.current, descriptionRef.current], {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1
        });

        if (servicesRef.current) {
          const serviceCards = servicesRef.current.querySelectorAll('.service-card');
          gsap.to(serviceCards, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            delay: 0.2
          });
        }
      },
      once: true
    });
  }, []);

  return (
    <div ref={sectionRef} className="relative w-full min-h-screen bg-black overflow-hidden">
      {/* Purple-Blue Gradient - Top Left */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-900/30 via-blue-900/20 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full min-h-screen flex flex-col px-12 md:px-20 lg:px-32 xl:px-40 2xl:px-48 py-12 md:py-16 lg:py-20">
        {/* Top Section - Heading and Description */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-12 md:mb-16 lg:mb-20">
          {/* Left Side - Heading */}
          <div className="flex-1 max-w-2xl mb-8 lg:mb-0 lg:pr-8">
            <h2 
              ref={headingRef}
              className="text-white text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
            >
              Services tailored<br />
              for your needs
            </h2>
          </div>

          {/* Right Side - Description */}
          <div className="flex-1 max-w-2xl">
            <p 
              ref={descriptionRef}
              className="text-white text-sm md:text-base lg:text-lg leading-relaxed"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif", fontWeight: 400 }}
            >
              We offer personalized services designed to meet your unique goals and challenges. Whether you need a complete solution or targeted support, we adapt to fit your exact requirements—efficiently and with care.
            </p>
          </div>
        </div>

        {/* Services List - Centered with reduced width */}
        <div ref={servicesRef} className="flex-1 flex flex-col gap-4 md:gap-6 max-w-5xl mx-auto w-full">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card bg-gray-900 rounded-lg p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-6"
            >
              {/* Service Name - Left */}
              <div className="md:w-48 flex-shrink-0">
                <h3 
                  className="text-white text-lg md:text-xl lg:text-2xl font-serif"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                >
                  {service.name}
                </h3>
              </div>

              {/* Price - Middle */}
              <div className="flex-1 text-center md:text-left">
                <p 
                  className="text-white text-xs md:text-sm lg:text-base"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif", fontWeight: 400 }}
                >
                  starting at {service.price}
                </p>
              </div>

              {/* Duration - Right */}
              <div className="md:w-28 flex-shrink-0 text-center md:text-left">
                <p 
                  className="text-white text-xs md:text-sm lg:text-base"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif", fontWeight: 400 }}
                >
                  {service.duration}
                </p>
              </div>

              {/* Contact Button - Far Right */}
              <div className="flex-shrink-0">
                <button 
                  className="bg-gray-800 hover:bg-gray-700 text-white text-xs uppercase tracking-widest px-5 md:px-6 py-2.5 md:py-3 rounded-lg transition-all duration-300 cursor-pointer font-light"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  CONTACT US
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;

