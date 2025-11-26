import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BounceCards from './BounceCards';

gsap.registerPlugin(ScrollTrigger);

const ReviewsSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);

  const reviews = [
    {
      name: 'Jane Cooper',
      username: 'jane0617',
      rating: 4,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      date: '20 Mar. 2023'
    },
    {
      name: 'John Smith',
      username: 'john_smith',
      rating: 5,
      text: 'Exceptional service and attention to detail. The team delivered exactly what we needed and exceeded our expectations. Highly recommended for anyone looking for quality work.',
      date: '15 Apr. 2023'
    },
    {
      name: 'Sarah Johnson',
      username: 'sarah_j',
      rating: 4,
      text: 'Great experience working with this team. They understood our vision and brought it to life beautifully. The communication was excellent throughout the project.',
      date: '10 May 2023'
    },
    {
      name: 'Michael Brown',
      username: 'mike_brown',
      rating: 5,
      text: 'Outstanding results! The project was completed on time and the quality was exceptional. Would definitely work with them again on future projects.',
      date: '5 Jun. 2023'
    },
    {
      name: 'Emily Davis',
      username: 'emily_d',
      rating: 4,
      text: 'Professional team with great attention to detail. They delivered exactly what we needed and the communication was excellent throughout.',
      date: '1 Jul. 2023'
    }
  ];

  const transformStyles = [
    "rotate(5deg) translate(-150px)",
    "rotate(0deg) translate(-70px)",
    "rotate(-5deg)",
    "rotate(5deg) translate(70px)",
    "rotate(-5deg) translate(150px)"
  ];

  // Different colors for each card - dense/opaque backgrounds
  const cardColors = [
    { bg: 'rgba(94, 234, 212, 1)', border: 'rgba(94, 234, 212, 0.8)' }, // Cyan
    { bg: 'rgba(168, 85, 247, 1)', border: 'rgba(168, 85, 247, 0.8)' }, // Purple
    { bg: 'rgba(59, 130, 246, 1)', border: 'rgba(59, 130, 246, 0.8)' }, // Blue
    { bg: 'rgba(236, 72, 153, 1)', border: 'rgba(236, 72, 153, 0.8)' }, // Pink
    { bg: 'rgba(34, 197, 94, 1)', border: 'rgba(34, 197, 94, 0.8)' }  // Green
  ];

  useEffect(() => {
    if (!sectionRef.current || !headingRef.current) return;

    // Set initial state
    gsap.set([headingRef.current], {
      opacity: 0,
      y: 30
    });

    if (cardsRef.current) {
      gsap.set(cardsRef.current, {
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

        if (cardsRef.current) {
          gsap.to(cardsRef.current, {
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

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span 
        key={i} 
        className={`text-base md:text-lg ${i < rating ? 'text-yellow-400' : 'text-white/30'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div ref={sectionRef} className="relative w-full min-h-screen bg-black overflow-hidden">
      {/* Content */}
      <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center px-8 md:px-16 lg:px-24 xl:px-32 py-12 md:py-16 lg:py-20">
        {/* Headings */}
        <div ref={headingRef} className="text-center mb-12 md:mb-16">
          <p 
            className="text-white text-sm md:text-base uppercase tracking-widest mb-4 font-light"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            Rating & Reviews
          </p>
          <h2 
            className="text-white text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            What people are saying
          </h2>
        </div>

        {/* BounceCards Container */}
        <div ref={cardsRef} className="flex items-center justify-center w-full">
          <BounceCards
            className="custom-bounceCards"
            containerWidth={800}
            containerHeight={500}
            animationDelay={1}
            animationStagger={0.08}
            easeType="elastic.out(1, 0.5)"
            transformStyles={transformStyles}
            enableHover={true}
          >
            {reviews.map((review, idx) => {
              const colors = cardColors[idx % cardColors.length];
              return (
              <div
                key={idx}
                className="w-full h-full rounded-2xl p-6 md:p-8 border shadow-2xl"
                style={{
                  backgroundColor: colors.bg,
                  borderColor: colors.border,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '400px'
                }}
              >
                {/* User Info */}
                <div className="flex items-start gap-4 mb-4">
                  {/* User Icon */}
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="8" r="4" stroke="white" strokeWidth="2" fill="none"/>
                      <path d="M6 21c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="white" strokeWidth="2" fill="none"/>
                    </svg>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-white text-lg md:text-xl font-semibold mb-1">
                      {review.name}
                    </h3>
                    <p className="text-white/70 text-sm md:text-base mb-2">
                      {review.username}
                    </p>
                    
                    {/* Star Rating */}
                    <div className="flex gap-1 mb-4">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                </div>

                {/* Review Text */}
                <p 
                  className="text-white/90 text-sm md:text-base leading-relaxed mb-6 flex-1"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  {review.text}
                </p>

                {/* Date */}
                <p className="text-white/60 text-xs md:text-sm">
                  {review.date}
                </p>
              </div>
              );
            })}
          </BounceCards>
        </div>
      </div>
    </div>
  );
};

export default ReviewsSection;

