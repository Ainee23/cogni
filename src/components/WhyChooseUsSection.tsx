import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  Sliders,
  UserCheck,
  Laptop,
  TrendingUp,
  Headphones,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { WHY_CHOOSE_US_CONTENT } from '../data/content';
import { AdvantageDetailsModal, AdvantageDetailItem } from './AdvantageDetailsModal';

const iconMap: Record<string, any> = {
  Target,
  Sliders,
  UserCheck,
  Laptop,
  TrendingUp,
  Headphones,
};

export const WhyChooseUsSection: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [selectedAdvantage, setSelectedAdvantage] = useState<AdvantageDetailItem | null>(null);

  const features = WHY_CHOOSE_US_CONTENT.features;

  const slideByOneCard = (direction: 1 | -1) => {
    const carousel = carouselRef.current;
    const firstCard = carousel?.firstElementChild as HTMLElement | null;
    if (!carousel || !firstCard) return;

    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap) || 16;
    const step = firstCard.getBoundingClientRect().width + gap;
    const atEnd = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - step / 2;
    const atStart = carousel.scrollLeft <= step / 2;

    if (direction === 1 && atEnd) {
      carousel.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === -1 && atStart) {
      carousel.scrollTo({ left: carousel.scrollWidth, behavior: 'smooth' });
    } else {
      carousel.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  };

  // Advance one card automatically only while visible & tab active.
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let isVisible = false;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const start = () => {
      if (!intervalId && isVisible && !document.hidden) {
        intervalId = setInterval(() => slideByOneCard(1), 3600);
      }
    };

    const stop = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      if (isVisible) start();
      else stop();
    });
    io.observe(carousel);

    const handleVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const handleEnquire = (advantageTitle: string) => {
    const el = document.getElementById('contact');
    if (el) {
      const topOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      const messageBox = document.querySelector('textarea[name="message"]') as HTMLTextAreaElement | null;
      if (messageBox) {
        messageBox.value = `Hello Coggnisphere team, I am interested in consulting about your strategic advantage: ${advantageTitle}.`;
        messageBox.focus();
      }
    }
  };

  return (
    <section id="why-choose-us" className="py-20 md:py-32 border-t border-stroke/40 bg-bg relative z-10 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 lg:px-16 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400 mb-3 px-3.5 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-400/30">
            <CheckCircle2 size={14} className="text-cyan-400 shrink-0" />
            <span>Why Choose Us • Advantage</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light leading-[1.08] text-text-primary">
            {WHY_CHOOSE_US_CONTENT.headingLine1}{' '}
            <span className="font-display italic text-cyan-400">
              {WHY_CHOOSE_US_CONTENT.headingLine2}
            </span>
          </h2>
          <p className="text-sm sm:text-lg text-slate-300/80 mt-3 max-w-2xl leading-relaxed">
            {WHY_CHOOSE_US_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* Basic auto-sliding row */}
        <div className="relative">
          <div
            ref={carouselRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-5 scrollbar-none scroll-smooth"
            aria-label="Why choose Coggnisphere advantages"
          >
            {features.map((feature, idx) => {
              const Icon = iconMap[feature.icon] || Target;
              return (
                <article
                  key={feature.id || feature.title}
                  onClick={() => setSelectedAdvantage(feature as AdvantageDetailItem)}
                  className="w-[84vw] sm:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] max-w-[390px] shrink-0 snap-start p-6 md:p-7 rounded-2xl border border-white/10 bg-[#071018] hover:border-cyan-400/50 hover:shadow-[0_12px_35px_rgba(0,0,0,0.5)] transition-all duration-300 flex flex-col justify-between min-h-[280px] cursor-pointer group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-cyan-950/60 border border-cyan-400/25 flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-400/60 transition-all duration-300">
                        <Icon className="h-5 w-5 text-cyan-400" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-semibold text-cyan-300/80 bg-cyan-950/60 border border-cyan-500/20 px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                          Click to View
                        </span>
                        <span className="text-xs font-mono text-slate-500">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl font-medium text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-300/80 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAdvantage(feature as AdvantageDetailItem);
                      }}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-200 transition-colors cursor-pointer"
                    >
                      <span>Explore Advantage Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
              Interactive cards · click any card to view complete details
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => slideByOneCard(-1)}
                className="w-10 h-10 rounded-full border border-white/15 bg-[#081018] text-slate-300 flex items-center justify-center hover:border-cyan-400/40 hover:text-cyan-300 active:scale-95 transition-colors cursor-pointer"
                aria-label="Previous advantage"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => slideByOneCard(1)}
                className="w-10 h-10 rounded-full border border-white/15 bg-[#081018] text-slate-300 flex items-center justify-center hover:border-cyan-400/40 hover:text-cyan-300 active:scale-95 transition-colors cursor-pointer"
                aria-label="Next advantage"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Advantage Details Modal */}
      <AdvantageDetailsModal
        advantage={selectedAdvantage}
        onClose={() => setSelectedAdvantage(null)}
        onEnquire={handleEnquire}
      />
    </section>
  );
};

export default WhyChooseUsSection;
