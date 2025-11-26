import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Canvas } from '@react-three/fiber';

gsap.registerPlugin(ScrollTrigger);

// 3D Smoke Animation Component
function SmokeField() {
  const smokeRef = useRef();
  const smokeGeometry = useRef();
  const smokeMaterial = useRef();
  const timeRef = useRef(0);

  useEffect(() => {
    const count = 5000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    // Create smoke-like particle formations
    for (let i = 0; i < count * 3; i += 3) {
      const index = i / 3;
      // Spread particles in a wider area
      const x = (Math.random() - 0.5) * 100;
      const y = (Math.random() - 0.5) * 100;
      const z = (Math.random() - 0.5) * 50;

      positions[i] = x;
      positions[i + 1] = y;
      positions[i + 2] = z;

      // Grayscale colors for smoke effect
      const grayValue = 0.2 + Math.random() * 0.6; // Dark to light gray
      colors[i] = grayValue;
      colors[i + 1] = grayValue;
      colors[i + 2] = grayValue;

      // Varying sizes for more organic look
      sizes[index] = Math.random() * 0.5 + 0.2;
    }

    if (smokeGeometry.current) {
      smokeGeometry.current.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      smokeGeometry.current.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      smokeGeometry.current.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    }
  }, []);

  useFrame((state, delta) => {
    timeRef.current += delta * 0.3;

    if (smokeRef.current && smokeGeometry.current) {
      const positions = smokeGeometry.current.attributes.position.array;
      const count = positions.length / 3;

      // Create flowing, swirling smoke motion
      for (let i = 0; i < count * 3; i += 3) {
        const index = i / 3;
        const x = positions[i];
        const y = positions[i + 1];
        const z = positions[i + 2];

        // Create organic, swirling motion
        const swirlX = Math.sin(y * 0.02 + timeRef.current) * 2;
        const swirlY = Math.cos(x * 0.02 + timeRef.current * 0.8) * 2;
        const swirlZ = Math.sin((x + y) * 0.01 + timeRef.current * 0.6) * 1.5;

        // Add upward flow
        const upwardFlow = timeRef.current * 0.5;

        positions[i] = x + swirlX;
        positions[i + 1] = y + swirlY + upwardFlow;
        positions[i + 2] = z + swirlZ;
      }

      smokeGeometry.current.attributes.position.needsUpdate = true;

      // Slow rotation for more dynamic effect
      smokeRef.current.rotation.z += delta * 0.02;
    }
  });

  return (
    <points ref={smokeRef}>
      <bufferGeometry ref={smokeGeometry} />
      <pointsMaterial
        ref={smokeMaterial}
        size={0.15}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

const NewsletterSection = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    // Set initial state
    gsap.set(contentRef.current, {
      opacity: 0,
      y: 30
    });

    // Scroll animation
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(contentRef.current, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out'
        });
      },
      once: true
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle subscription logic here
    console.log('Subscribed:', email);
    setEmail('');
  };

  return (
    <div 
      ref={sectionRef} 
      className="relative w-full min-h-screen overflow-hidden bg-black"
    >
      {/* 3D Smoke Background Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <SmokeField />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-16 xl:px-24 py-12 md:py-16 lg:py-20">
        <div ref={contentRef} className="w-full max-w-3xl text-center">
          {/* Main Heading */}
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 md:mb-8 leading-tight"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700
            }}
          >
            Stay updated with our<br />
            work behind the scene
          </h2>

          {/* Description */}
          <p 
            className="text-white/80 text-base md:text-lg lg:text-xl mb-10 md:mb-12 leading-relaxed max-w-2xl mx-auto"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            Get an exclusive look at what goes on behind the scenes—our creative process, daily challenges, and exciting milestones. Follow along as we share regular updates and insights straight from the heart of our work.
          </p>

          {/* Email Input and Subscribe Button */}
          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-6">
            {/* Email Input */}
            <div className="w-full max-w-md relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your mail address"
                className="w-full bg-transparent text-white placeholder-white/60 text-center text-lg md:text-xl pb-2 border-0 border-b-2 border-white/30 focus:outline-none focus:border-white transition-colors"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                required
              />
            </div>

            {/* Subscribe Button */}
            <button
              type="submit"
              className="px-12 py-4 border-2 border-white text-white uppercase tracking-widest text-sm md:text-base hover:bg-white hover:text-black transition-all duration-300"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSection;

