import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientLogoStrip } from './components/ClientLogoStrip';
import { MainServicesSection } from './components/MainServicesSection';
import { ServiceDetailsModal } from './components/ServiceDetailsModal';
import { TrainingJourneySection } from './components/TrainingJourneySection';
import { TrainingGallery } from './components/TrainingGallery';
import { TrainersGrid } from './components/TrainersGrid';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactForm } from './components/ContactForm';
import { ContactFooter } from './components/ContactFooter';
import { Starfield } from './components/ui/starfield-1';
import { FloatingThemeControls } from './components/FloatingThemeControls';
import { MAIN_SERVICES, ServiceDetail } from './data/content';

export function App() {
  const [activeModalService, setActiveModalService] = useState<ServiceDetail | null>(null);
  const [selectedContactService, setSelectedContactService] = useState<string>('');

  // Smooth Scroll Setup with Lenis (Apple / Linear.app inertia feel)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleSelectServiceById = (serviceId: string) => {
    const found = MAIN_SERVICES.services.find((s) => s.id === serviceId);
    if (found) {
      setActiveModalService(found);
    }
  };

  const handleEnquireFromModal = (dropdownValue: string) => {
    setActiveModalService(null);
    setSelectedContactService(dropdownValue);
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="relative bg-bg text-text-primary min-h-screen selection:bg-cyan-900 selection:text-white font-sans">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* 1. Header */}
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        {/* 2. Hero */}
        <Hero onSelectService={handleSelectServiceById} />

        <div className="starfield-sections relative bg-bg">
          <div className="sticky top-0 h-screen w-full pointer-events-none z-0" aria-hidden="true">
            <Starfield />
          </div>

          <div className="relative -mt-[100vh] z-10">
            {/* 3. Trusted by Businesses */}
            <ClientLogoStrip />

            {/* 4. Main Services */}
            <MainServicesSection
              activeModalService={activeModalService}
              onSelectService={(svc) => setActiveModalService(svc)}
            />

            {/* 5. Employee Training Journey */}
            <TrainingJourneySection />

            {/* 6. Corporate Training Gallery */}
            <TrainingGallery />

            {/* 7. Trainers and Staff */}
            <TrainersGrid />

            {/* 8. Why Choose Us */}
            <WhyChooseUsSection />

            {/* 9. Client Testimonials */}
            <TestimonialsSection />

            {/* 10. Contact and Consultation */}
            <ContactForm selectedService={selectedContactService} />
          </div>
        </div>
      </main>

      {/* Service Details Modal */}
      <ServiceDetailsModal
        service={activeModalService}
        onClose={() => setActiveModalService(null)}
        onEnquire={handleEnquireFromModal}
      />

      {/* 11. Footer */}
      <ContactFooter />
      <FloatingThemeControls />
    </div>
  );
}

export default App;
