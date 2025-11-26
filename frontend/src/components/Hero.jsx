import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Canvas } from '@react-three/fiber';
import logo from '../assets/logo.png';
import BubbleMenu from './BubbleMenu';

gsap.registerPlugin(ScrollTrigger);

// 3D Particle Background Component
function ParticleField({ mouse }) {
  const particlesRef = useRef();
  const particlesGeometry = useRef();
  const particlesMaterial = useRef();
  const originalPositions = useRef(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const count = 8000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const originalPos = new Float32Array(count * 3);

    // Create wave-like particle formations
    for (let i = 0; i < count * 3; i += 3) {
      const index = i / 3;
      const x = (Math.random() - 0.5) * 60;
      const y = (Math.random() - 0.5) * 60;
      const z = (Math.random() - 0.5) * 30;

      // Create wave patterns
      const waveX = Math.sin(y * 0.1) * 5;
      const waveY = Math.cos(x * 0.1) * 5;
      const waveZ = Math.sin((x + y) * 0.05) * 3;

      positions[i] = x + waveX;
      positions[i + 1] = y + waveY;
      positions[i + 2] = z + waveZ;

      originalPos[i] = positions[i];
      originalPos[i + 1] = positions[i + 1];
      originalPos[i + 2] = positions[i + 2];

      // White/light grey colors
      const brightness = 0.7 + Math.random() * 0.3;
      colors[i] = brightness;
      colors[i + 1] = brightness;
      colors[i + 2] = brightness;
    }

    originalPositions.current = originalPos;

    if (particlesGeometry.current) {
      particlesGeometry.current.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particlesGeometry.current.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
  }, []);

  useFrame((state, delta) => {
    timeRef.current += delta;
    
    if (particlesRef.current && particlesGeometry.current && originalPositions.current) {
      const positions = particlesGeometry.current.attributes.position.array;
      const count = positions.length / 3;

      for (let i = 0; i < count * 3; i += 3) {
        const index = i / 3;
        const originalX = originalPositions.current[i];
        const originalY = originalPositions.current[i + 1];
        const originalZ = originalPositions.current[i + 2];

        // Animated wave motion
        const waveX = Math.sin(originalY * 0.1 + timeRef.current * 0.5) * 3;
        const waveY = Math.cos(originalX * 0.1 + timeRef.current * 0.3) * 3;
        const waveZ = Math.sin((originalX + originalY) * 0.05 + timeRef.current * 0.4) * 2;

        // Mouse interaction - create flow effect
        let mouseInfluenceX = 0;
        let mouseInfluenceY = 0;
        if (mouse.current) {
          const dx = originalX - mouse.current.x * 20;
          const dy = originalY - mouse.current.y * 20;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const influence = Math.max(0, 1 - distance / 30);
          mouseInfluenceX = dx * influence * 0.1;
          mouseInfluenceY = dy * influence * 0.1;
        }

        positions[i] = originalX + waveX + mouseInfluenceX;
        positions[i + 1] = originalY + waveY + mouseInfluenceY;
        positions[i + 2] = originalZ + waveZ;
      }

      particlesGeometry.current.attributes.position.needsUpdate = true;

      // Subtle rotation
      particlesRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry ref={particlesGeometry} />
      <pointsMaterial
        ref={particlesMaterial}
        size={0.08}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Main Hero Component
function Hero({ animateText = false }) {
  const mouseRef = useRef({ x: 0, y: 0 });
  const textRef = useRef(null);
  const lettersRef = useRef([]);
  const navbarLeftRef = useRef(null);
  const navbarLogoRef = useRef(null);
  const navbarRightRef = useRef(null);
  const subtitleRef = useRef(null);
  const footerLeftRef = useRef(null);
  const footerRightRef = useRef(null);
  const footerCenterRef = useRef(null);
  const heroSectionRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animate all hero section elements with reverse capability
  useEffect(() => {
    if (!animateText || !heroSectionRef.current) return;

    // Create timeline for all hero animations
    const heroTimeline = gsap.timeline({ paused: true });

    // Set initial states
    if (navbarLeftRef.current) {
      gsap.set(navbarLeftRef.current.children, { opacity: 0, y: -50 });
      heroTimeline.to(navbarLeftRef.current.children, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.1,
      }, 0.3);
    }
    
    if (navbarLogoRef.current) {
      gsap.set(navbarLogoRef.current, { opacity: 0, y: -50 });
      heroTimeline.to(navbarLogoRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
      }, 0.5);
    }
    
    if (navbarRightRef.current) {
      gsap.set(navbarRightRef.current.children, { opacity: 0, y: -50 });
      heroTimeline.to(navbarRightRef.current.children, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.1,
      }, 0.3);
    }

    if (subtitleRef.current) {
      gsap.set(subtitleRef.current, { opacity: 0, y: 30 });
      heroTimeline.to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'power2.out',
      }, 1.5);
    }

    if (footerLeftRef.current) {
      gsap.set(footerLeftRef.current, { opacity: 0, y: 50 });
      heroTimeline.to(footerLeftRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
      }, 0.8);
    }

    if (footerCenterRef.current) {
      gsap.set(footerCenterRef.current, { opacity: 0, y: 50 });
      heroTimeline.to(footerCenterRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
      }, 1.0);
    }

    if (footerRightRef.current) {
      gsap.set(footerRightRef.current.children, { opacity: 0, x: 100 });
      heroTimeline.to(footerRightRef.current.children, {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.1,
      }, 0.8);
    }

    // Create ScrollTrigger for hero section with reverse
    const heroScrollTrigger = ScrollTrigger.create({
      trigger: heroSectionRef.current,
      start: 'top top',
      end: 'bottom top',
      onEnter: () => {
        heroTimeline.play();
      },
      onEnterBack: () => {
        heroTimeline.play();
      },
      onLeave: () => {
        heroTimeline.reverse();
      },
      onLeaveBack: () => {
        heroTimeline.reverse();
      },
    });

    // Play initially when animateText is true
    heroTimeline.play();

    return () => {
      heroScrollTrigger.kill();
      heroTimeline.kill();
    };
  }, [animateText]);

  useEffect(() => {
    if (!animateText || !textRef.current || !heroSectionRef.current) return;

    const text = textRef.current;
    const textContent = text.textContent || '';
    
    // Split text into individual letters
    const letters = textContent.split('');
    text.innerHTML = '';
    lettersRef.current = [];
    
    // Create span for each letter
    letters.forEach((letter) => {
      const span = document.createElement('span');
      span.textContent = letter === ' ' ? '\u00A0' : letter;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      // Start from far left (off-screen)
      span.style.transform = 'translateX(-100vw)';
      text.appendChild(span);
      lettersRef.current.push(span);
    });

    // Create timeline for letter animation
    const letterTimeline = gsap.timeline({ paused: true });
    letterTimeline.to(lettersRef.current, {
      opacity: 1,
      x: 0,
      duration: 1.0,
      ease: 'power2.out',
      stagger: {
        amount: 0.8,
        from: 'start',
      },
    });

    // Create ScrollTrigger for letter animation with reverse
    const letterScrollTrigger = ScrollTrigger.create({
      trigger: heroSectionRef.current,
      start: 'top top',
      end: 'bottom top',
      onEnter: () => {
        letterTimeline.play();
      },
      onEnterBack: () => {
        letterTimeline.play();
      },
      onLeave: () => {
        letterTimeline.reverse();
      },
      onLeaveBack: () => {
        letterTimeline.reverse();
      },
    });

    // Play initially when animateText is true
    letterTimeline.play();

    return () => {
      letterScrollTrigger.kill();
      letterTimeline.kill();
    };
  }, [animateText]);

  return (
    <div ref={heroSectionRef} className="relative w-full h-screen overflow-hidden bg-black">
      {/* Top Gradient */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-purple-900/20 via-blue-900/10 to-transparent z-10 pointer-events-none" />
      
      {/* 3D Background Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ParticleField mouse={mouseRef} />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Navbar */}
        <nav className="w-full px-8 py-6 flex items-center justify-between">
          <div ref={navbarLeftRef} className="flex items-center gap-12 flex-1">
            <a href="#about" className="text-white text-sm font-light uppercase tracking-[0.15em] hover:opacity-70 transition-opacity cursor-pointer">
              ABOUT
            </a>
            <a href="#work" className="text-white text-sm font-light uppercase tracking-[0.15em] hover:opacity-70 transition-opacity cursor-pointer">
              WORK
            </a>
          </div>
          
          <a ref={navbarLogoRef} href="#home" className="hover:opacity-70 transition-opacity cursor-pointer">
            <img 
              src={logo} 
              alt="Appzeto Logo" 
              className="h-12 md:h-16 lg:h-20 w-auto object-contain"
            />
          </a>
          
          <div ref={navbarRightRef} className="flex items-center gap-12 flex-1 justify-end">
            <a href="#news" className="text-white text-sm font-light uppercase tracking-[0.15em] hover:opacity-70 transition-opacity cursor-pointer hidden md:block">
              NEWS
            </a>
            <a href="#contact" className="text-white text-sm font-light uppercase tracking-[0.15em] hover:opacity-70 transition-opacity cursor-pointer hidden md:block">
              CONTACT
            </a>
          </div>
        </nav>

        {/* Main Content - Centered */}
        <div className="flex-1 flex flex-col items-center justify-center px-4">
          <div className="flex items-center gap-20 md:gap-24 lg:gap-32 mb-6">
            <h1 
              ref={textRef}
              className="text-white text-8xl md:text-[10rem] lg:text-[12rem] font-bold uppercase tracking-tight leading-none"
            >
              appzeto
            </h1>
            {/* Bubble Menu - Same row as appzeto */}
            <BubbleMenu
              items={[
                { label: 'About', icon: 'A', onClick: () => window.location.href = '#about' },
                { label: 'Work', icon: 'W', onClick: () => window.location.href = '#work' },
                { label: 'News', icon: 'N', onClick: () => window.location.href = '#news' },
                { label: 'Contact', icon: 'C', onClick: () => window.location.href = '#contact' }
              ]}
            />
          </div>
          <p ref={subtitleRef} className="text-white text-xs md:text-sm font-light uppercase tracking-[0.3em] text-center">
            A CREATIVE AGENCY DRIVEN BY DIGITAL TECHNOLOGY
          </p>
        </div>

        {/* Footer */}
        <footer className="w-full px-8 py-6 flex items-end justify-between">
          {/* Left - Description */}
          <div ref={footerLeftRef} className="text-white text-sm font-light leading-relaxed max-w-md">
            <p>Appzeto Studio blends artistry and precision to bring</p>
            <p>your vision to life with creativity that resonates.</p>
            <p className="mt-2">© 2025</p>
          </div>

          {/* Center - Location */}
          <div ref={footerCenterRef} className="flex items-center gap-2 text-white text-sm font-light">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1" fill="none"/>
              <circle cx="8" cy="8" r="2" fill="currentColor"/>
            </svg>
            <span>Based in Berlin</span>
          </div>

          {/* Right - Social Links */}
          <div ref={footerRightRef} className="flex flex-col gap-2 text-white text-sm font-light">
            <a href="#instagram" className="hover:opacity-70 transition-opacity">Instagram</a>
            <a href="#x" className="hover:opacity-70 transition-opacity">X</a>
            <a href="#facebook" className="hover:opacity-70 transition-opacity">Facebook</a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Hero;

