import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import contentDataRaw from './data/contentData.json';
import { SiteContent } from './types';
import { Header } from './components/Header';
import { FloatingActions } from './components/FloatingActions';
import { QuickBookingModal } from './components/QuickBookingModal';
import { Footer } from './components/Footer';

// Slides
import { HeroSlide } from './components/slides/HeroSlide';
import { ServicesBentoSlide } from './components/slides/ServicesBentoSlide';
import { PricingTableSlide } from './components/slides/PricingTableSlide';
import { DetailedItemsSlide } from './components/slides/DetailedItemsSlide';
import { ProcessPolicySlide } from './components/slides/ProcessPolicySlide';
import { GalleryCoverageSlide } from './components/slides/GalleryCoverageSlide';

gsap.registerPlugin(ScrollTrigger);

const contentData = contentDataRaw as unknown as SiteContent;

export default function App() {
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string>('');
  
  const mainContainerRef = useRef<HTMLDivElement>(null);

  // GSAP ScrollTrigger Setup
  useEffect(() => {
    // Setup Scrollspy & Active Section Tracker for all 6 slides
    const slideIds = ['slide-1', 'slide-2', 'slide-3', 'slide-4', 'slide-5', 'slide-6'];
    const triggers: ScrollTrigger[] = [];

    slideIds.forEach((id, index) => {
      const element = document.getElementById(id);
      if (!element) return;

      const trigger = ScrollTrigger.create({
        trigger: element,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setActiveSlide(index),
        onEnterBack: () => setActiveSlide(index),
      });

      triggers.push(trigger);
    });

    // Global Scroll Progress Tracker for Header 2px Electric Blue line
    const progressTrigger = ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });
    triggers.push(progressTrigger);

    // Magazine-style subtle reveal animations on scroll
    const bentoCards = document.querySelectorAll('.luminous-card, .luminous-card-static');
    bentoCards.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0.85, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  // Smooth scroll handler to target slide
  const handleNavigateToSlide = (index: number) => {
    const slideId = `slide-${index + 1}`;
    const targetElement = document.getElementById(slideId);
    if (targetElement) {
      const headerOffset = 72;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSlide(index);
    }
  };

  const handleOpenBooking = (serviceName?: string) => {
    if (serviceName) {
      setSelectedServiceForBooking(serviceName);
    } else {
      setSelectedServiceForBooking('');
    }
    setIsBookingOpen(true);
  };

  return (
    <div ref={mainContainerRef} className="min-h-screen bg-[#F8F9FA] text-[#334155] font-body relative selection:bg-[#0052FF]/15 selection:text-[#0052FF]">
      {/* Glassmorphism Header with Scrollspy tracking & 2px electric blue progress bar */}
      <Header
        brand={contentData.brand}
        navigation={contentData.navigation}
        activeSlide={activeSlide}
        onNavigate={handleNavigateToSlide}
        scrollProgress={scrollProgress}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Floating Quick Action Panel (Call, Zalo, Instant Booking) */}
      <FloatingActions
        brand={contentData.brand}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Interactive Quick Booking Modal */}
      <QuickBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        brand={contentData.brand}
        initialService={selectedServiceForBooking}
      />

      {/* 6 MAIN PORTFOLIO SLIDES */}
      <main id="portfolio-slides-wrapper" className="relative z-10">
        {/* Slide 1: Hero Section */}
        <HeroSlide
          slideData={contentData.slides.slide1}
          brand={contentData.brand}
          onNavigateToPricing={() => handleNavigateToSlide(2)}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Slide 2: Bento Grid Services */}
        <ServicesBentoSlide
          slideData={contentData.slides.slide2}
          onSelectCategory={(id) => handleOpenBooking(id)}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Slide 3: Adaptive Showcase Pricing Table */}
        <PricingTableSlide
          slideData={contentData.slides.slide3}
          brand={contentData.brand}
          onOpenBooking={(serviceName) => handleOpenBooking(serviceName)}
        />

        {/* Slide 4: Split Dashboard Detailed Items */}
        <DetailedItemsSlide
          slideData={contentData.slides.slide4}
          brand={contentData.brand}
          onOpenBooking={(serviceName) => handleOpenBooking(serviceName)}
        />

        {/* Slide 5: Zig-zag Split Dashboard Workflow & Policy */}
        <ProcessPolicySlide
          slideData={contentData.slides.slide5}
          brand={contentData.brand}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Slide 6: Adaptive Showcase Gallery & Hanoi Service Coverage */}
        <GalleryCoverageSlide
          slideData={contentData.slides.slide6}
          brand={contentData.brand}
          onOpenBooking={() => handleOpenBooking()}
        />
      </main>

      {/* Comprehensive Footer */}
      <Footer
        brand={contentData.brand}
        navigation={contentData.navigation}
        onNavigate={handleNavigateToSlide}
        onOpenBooking={() => handleOpenBooking()}
      />
    </div>
  );
}
