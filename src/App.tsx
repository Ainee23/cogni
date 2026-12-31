import React, { useState, useEffect, Suspense, lazy } from 'react';
import 'lenis/dist/lenis.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientLogoStrip } from './components/ClientLogoStrip';
import { Starfield } from './components/ui/starfield-1';
import { FloatingThemeControls } from './components/FloatingThemeControls';
import { MAIN_SERVICES, ServiceDetail } from './data/content';

const MainServicesSection = lazy(() =>
  import('./components/MainServicesSection').then((m) => ({ default: m.MainServicesSection })),
);
const ServiceDetailsModal = lazy(() =>
  import('./components/ServiceDetailsModal').then((m) => ({ default: m.ServiceDetailsModal })),
);
const TrainingJourneySection = lazy(() =>
  import('./components/TrainingJourneySection').then((m) => ({ default: m.TrainingJourneySection })),
);
const TrainingGallery = lazy(() =>
  import('./components/TrainingGallery').then((m) => ({ default: m.TrainingGallery })),
);
const TrainersGrid = lazy(() =>
  import('./components/TrainersGrid').then((m) => ({ default: m.TrainersGrid })),
);
const WhyChooseUsSection = lazy(() =>
  import('./components/WhyChooseUsSection').then((m) => ({ default: m.WhyChooseUsSection })),
);
const TestimonialsSection = lazy(() =>
  import('./components/TestimonialsSection').then((m) => ({ default: m.TestimonialsSection })),
);
const ContactForm = lazy(() =>
  import('./components/ContactForm').then((m) => ({ default: m.ContactForm })),
);
const ContactFooter = lazy(() =>
  import('./components/ContactFooter').then((m) => ({ default: m.ContactFooter })),
);

export function App() {
  const [activeModalService, setActiveModalService] = useState<ServiceDetail | null>(null);
  const [selectedContactService, setSelectedContactService] = useState<string>('');

  // Smooth Scroll Setup with Lenis on fine-pointer desktop only (native momentum scroll on mobile/touch)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || isTouchDevice) return;

    let cancelled = false;
    let rafId = 0;
    let destroyLenis: (() => void) | null = null;

    void import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.0,
      });

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      destroyLenis = () => {
        cancelAnimationFrame(rafId);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      destroyLenis?.();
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

            <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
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
            </Suspense>
          </div>
        </div>
      </main>

      {/* Service Details Modal (only downloaded when opened) */}
      {activeModalService && (
        <Suspense fallback={null}>
          <ServiceDetailsModal
            service={activeModalService}
            onClose={() => setActiveModalService(null)}
            onEnquire={handleEnquireFromModal}
          />
        </Suspense>
      )}

      {/* 11. Footer */}
      <Suspense fallback={null}>
        <ContactFooter />
      </Suspense>
      <FloatingThemeControls />
    </div>
  );
}

export default App;
