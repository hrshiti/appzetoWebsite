import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const BubbleMenu = ({ items = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const bubbleRefs = useRef([]);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!menuRef.current) return;

    const bubbles = bubbleRefs.current.filter(Boolean);

    if (isOpen) {
      // Show overlay
      gsap.to(overlayRef.current, {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.3
      });

      // Open animation - bubbles spread in a circle
      gsap.set(bubbles, {
        scale: 0,
        opacity: 0,
        x: 0,
        y: 0
      });

      bubbles.forEach((bubble, index) => {
        const angle = (index * 360) / bubbles.length - 90; // Start from top
        const radius = 70;
        const x = Math.cos((angle * Math.PI) / 180) * radius;
        const y = Math.sin((angle * Math.PI) / 180) * radius;

        gsap.to(bubble, {
          scale: 1,
          opacity: 1,
          x: x,
          y: y,
          duration: 0.5,
          delay: index * 0.08,
          ease: 'back.out(1.4)'
        });
      });
    } else {
      // Hide overlay
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.2
      });

      // Close animation
      gsap.to(bubbles, {
        scale: 0,
        opacity: 0,
        x: 0,
        y: 0,
        duration: 0.3,
        stagger: 0.03,
        ease: 'power2.in'
      });
    }
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleItemClick = (item) => {
    if (item.onClick) item.onClick();
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-black/20 backdrop-blur-sm opacity-0 pointer-events-none z-30"
        style={{ transition: 'opacity 0.3s' }}
      />

      {/* Menu Button */}
      <button
        onClick={toggleMenu}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300 relative z-50"
        aria-label="Toggle Menu"
      >
        <div className="flex flex-col gap-1.5">
          <span
            className={`block w-5 h-0.5 bg-white transition-all duration-300 ${
              isOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-white transition-all duration-300 ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-white transition-all duration-300 ${
              isOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </div>
      </button>

      {/* Bubble Menu Items */}
      {items.map((item, index) => (
        <button
          key={index}
          ref={(el) => (bubbleRefs.current[index] = el)}
          onClick={() => handleItemClick(item)}
          className="absolute top-1/2 left-1/2 w-14 h-14 rounded-full bg-white hover:bg-gray-100 border-2 border-white/30 flex items-center justify-center text-gray-800 text-xs font-bold shadow-xl transition-all duration-200 z-40 group"
          style={{
            transform: 'translate(-50%, -50%)',
            pointerEvents: isOpen ? 'auto' : 'none'
          }}
          aria-label={item.label || item}
        >
          <span className="group-hover:scale-110 transition-transform duration-200">
            {item.icon || (typeof item === 'string' ? item.charAt(0).toUpperCase() : '?')}
          </span>
          {/* Tooltip */}
          {isOpen && item.label && (
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {item.label}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default BubbleMenu;

