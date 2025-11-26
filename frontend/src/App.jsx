import { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';
import IntroScreen from './components/IntroScreen';
import Hero from './components/Hero';
import ValuesSection from './components/ValuesSection';
import OurServicesSection from './components/OurServicesSection';
import UsersSection from './components/UsersSection';
import ProjectsSection from './components/ProjectsSection';
import LatestProjectsSection from './components/LatestProjectsSection';
import ServicesSection from './components/ServicesSection';
import FinalTouchesSection from './components/FinalTouchesSection';
import ReviewsSection from './components/ReviewsSection';
import AppDownloadSection from './components/AppDownloadSection';
import NewsletterSection from './components/NewsletterSection';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introComplete, setIntroComplete] = useState(false);
  const [animateText, setAnimateText] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    // Wait for intro to complete before initializing Lenis
    if (!introComplete) return;

    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Update ScrollTrigger on Lenis scroll
    lenis.on('scroll', ScrollTrigger.update);

    // Refresh ScrollTrigger after Lenis is ready
    ScrollTrigger.refresh();

    // Cleanup
    return () => {
      lenis.destroy();
    };
  }, [introComplete]);


  const handleIntroComplete = () => {
    setIntroComplete(true);
    // Small delay before removing intro screen from DOM
    setTimeout(() => {
      setShowIntro(false);
    }, 1200); // Wait for slide animation to complete
  };

  const handleHalfway = () => {
    // Trigger text animation when slide is halfway
    setAnimateText(true);
  };

  return (
    <div className="App relative">
      {/* Hero Section - Always visible, behind intro screen */}
      <div className="w-full">
        <Hero animateText={animateText} />
        <ValuesSection />
        <OurServicesSection />
        <UsersSection />
        <ProjectsSection />
        <LatestProjectsSection />
        <ServicesSection />
        <FinalTouchesSection />
        <ReviewsSection />
        <div className="px-4 md:px-8 lg:px-12 xl:px-16 py-8 md:py-12">
          <AppDownloadSection />
        </div>
        <NewsletterSection />
      </div>
      
      {/* Intro Screen - Slides up to reveal hero section */}
      {showIntro && (
        <IntroScreen onComplete={handleIntroComplete} onHalfway={handleHalfway} />
      )}
    </div>
  );
}

export default App;
