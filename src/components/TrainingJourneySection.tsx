import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { ArrowRight, CheckCircle2, Milestone, ChevronDown, Sparkles, ExternalLink } from 'lucide-react';
import { TRAINING_JOURNEY_CONTENT } from '../data/content';
import { JourneyStepModal, JourneyStepDetailItem } from './JourneyStepModal';

/**
 * Background Floating Particles & Ambient Glow
 * Implements subtle, GPU-optimized particle drift and ambient glow (opacity < 10%)
 */
const BackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;
    let isVisible = true;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    const particleCount = 20;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.5,
      speedY: -(Math.random() * 0.2 + 0.05),
      speedX: (Math.random() - 0.5) * 0.1,
      opacity: Math.random() * 0.08 + 0.02,
    }));

    const render = () => {
      if (!isVisible || document.hidden) {
        animFrameId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(19, 230, 208, ${p.opacity})`;
        ctx.fill();
      });

      animFrameId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible && !document.hidden && !animFrameId) {
        render();
      } else if (!isVisible && animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = 0;
      }
    });

    const handleVisibility = () => {
      if (!document.hidden && isVisible && !animFrameId) render();
      else if (document.hidden && animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = 0;
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    observer.observe(canvas);
    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      observer.disconnect();
      if (animFrameId) cancelAnimationFrame(animFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 opacity-70"
      aria-hidden="true"
    />
  );
};

interface TimelineCardProps {
  stepItem: typeof TRAINING_JOURNEY_CONTENT.steps[0];
  index: number;
  totalSteps: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
  isActive: boolean;
  onSetActive: (index: number) => void;
  onOpenModal: (stepItem: typeof TRAINING_JOURNEY_CONTENT.steps[0]) => void;
}

const TimelineCard: React.FC<TimelineCardProps> = ({
  stepItem,
  index,
  totalSteps,
  isExpanded,
  onToggleExpand,
  isActive,
  onSetActive,
  onOpenModal,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(cardRef, { margin: '-35% 0px -35% 0px' });

  useEffect(() => {
    if (isInView) {
      onSetActive(index);
    }
  }, [isInView, index, onSetActive]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.05,
      }}
      className="relative pl-7 sm:pl-10 lg:pl-12 group"
      onMouseEnter={() => onSetActive(index)}
    >
      {/* Node Bullet / Dot Indicator */}
      <div
        className={`absolute -left-[13px] sm:-left-[15px] top-6 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 z-20 ${
          isActive
            ? 'bg-[#050b11] border-2 border-cyan-400 shadow-sm shadow-cyan-400/15 scale-125'
            : 'bg-[#071017] border border-white/20 shadow-none scale-100 group-hover:border-cyan-400/60'
        }`}
      >
        <div
          className={`w-2 h-2 rounded-full transition-all duration-500 ${
            isActive ? 'bg-cyan-300 shadow-sm scale-110' : 'bg-slate-500 group-hover:bg-cyan-400'
          }`}
        />
      </div>

      {/* Main Timeline Card */}
      <div
        onClick={() => onOpenModal(stepItem)}
        className={`relative p-6 sm:p-8 rounded-3xl transition-all duration-500 border cursor-pointer ${
          isActive
            ? 'bg-[#0a1420]/95 border-cyan-400/45 shadow-[0_12px_34px_rgba(0,0,0,0.3)] scale-[1.02] -translate-y-1'
            : 'bg-[#071018]/70 border-white/10 opacity-75 lg:opacity-65 hover:opacity-100 hover:border-cyan-400/40 hover:-translate-y-1.5 hover:shadow-2xl'
        }`}
      >
        {/* Active Ambient Glow Edge */}
        {isActive && (
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent pointer-events-none" />
        )}

        {/* Step-specific training image */}
        <div className="relative z-10 mb-6 aspect-[16/7] overflow-hidden rounded-2xl border border-white/10 bg-[#050b11] group-hover:border-cyan-400/40 transition-colors">
          <img
            src={`/training-journey/step-${String(index + 1).padStart(2, '0')}-wide.webp`}
            alt={`${stepItem.title} training session`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071018]/75 via-transparent to-cyan-950/10"
            aria-hidden="true"
          />
          <div className="absolute top-3 right-3 rounded-full bg-black/60 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 flex items-center gap-1 opacity-90 group-hover:opacity-100 group-hover:border-cyan-400/50 transition">
            <Sparkles size={11} />
            <span>Click to View Stage</span>
          </div>
        </div>

        {/* Card Header: Step Badge & Counter */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <motion.span
            animate={{
              scale: isActive ? [0.95, 1.05, 1] : 1,
            }}
            transition={{ duration: 0.4 }}
            className={`px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider transition-all duration-300 border ${
              isActive
                ? 'bg-cyan-950/80 border-cyan-400/50 text-cyan-300 shadow-[0_0_6px_rgba(19,230,208,0.1)]'
                : 'bg-[#060d14] border-white/15 text-slate-400 group-hover:border-cyan-400/40 group-hover:text-cyan-400'
            }`}
          >
            [{stepItem.step}]
          </motion.span>

          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase">
            Step {index + 1} of {totalSteps}
          </span>
        </div>

        {/* Card Title */}
        <h3
          className={`text-xl sm:text-2xl md:text-3xl font-light leading-snug transition-colors duration-300 ${
            isActive ? 'text-white font-normal' : 'text-slate-200 group-hover:text-cyan-300'
          }`}
        >
          {stepItem.title}
        </h3>

        {/* Card Summary */}
        <p className="text-sm text-slate-300/90 mt-3 leading-relaxed font-normal">
          {stepItem.summary}
        </p>

        {/* Action Footer Bar */}
        <div className="pt-4 mt-5 flex items-center justify-between border-t border-white/10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal(stepItem);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition cursor-pointer"
          >
            <span>View Stage Architecture</span>
            <ArrowRight size={13} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand();
            }}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition cursor-pointer"
            aria-expanded={isExpanded}
          >
            <span>{isExpanded ? 'Hide' : 'Quick Summary'}</span>
            <ChevronDown
              size={13}
              className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'rotate-0'}`}
            />
          </button>
        </div>

        {/* Expand Details Animated Accordion */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {stepItem.details.map((detail, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-[#050b11]/80 border border-white/10 hover:border-cyan-400/40 transition-all cursor-default"
                  >
                    <CheckCircle2 size={14} className="text-cyan-400 shrink-0" />
                    <span className="text-slate-300 text-xs">{detail}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export const TrainingJourneySection: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [modalStep, setModalStep] = useState<JourneyStepDetailItem | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  // Scroll Progress for Vertical Cyan Beam Line
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 30%', 'end 80%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const indicatorTop = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const handleSetActive = useCallback((index: number) => {
    setActiveIndex((prev) => (prev === index ? prev : index));
  }, []);

  const toggleExpand = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  const scrollToContact = (customSubject?: string) => {
    const el = document.getElementById('contact');
    if (el) {
      const topOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      if (customSubject) {
        const messageBox = document.querySelector('textarea[name="message"]') as HTMLTextAreaElement | null;
        if (messageBox) {
          messageBox.value = `Hello Coggnisphere team, I would like to consult on: ${customSubject}`;
          messageBox.focus();
        }
      }
    }
  };

  return (
    <section
      id="training-journey"
      ref={sectionRef}
      className="py-12 sm:py-16 lg:py-20 border-t border-white/10 bg-[#05090e] relative z-10"
    >
      {/* Background Layer: Particle Canvas, Ambient Glow & Micro Streaks */}
      <BackgroundCanvas />

      {/* Ambient Soft Glows (zero blur-filter GPU cost) */}
      <div
        className="absolute top-1/4 left-1/4 w-[450px] h-[450px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)' }}
      />

      {/* Tiny Streak Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[linear-gradient(135deg,rgba(255,255,255,0.1)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.1)_50%,rgba(255,255,255,0.1)_75%,transparent_75%,transparent)] bg-[size:16px_16px]"
        aria-hidden="true"
      />

      {/* Main Container - Max Width 1440px */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 relative z-10">
        
        {/* Layout: Desktop 4-col sticky left (38%), 8-col scrollable right (62%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left column: its inner panel stays pinned while the right timeline scrolls. */}
          <div className="lg:col-span-5 lg:self-stretch z-20">
            <div className="space-y-8 lg:sticky lg:top-28 lg:self-start">
              <div className="space-y-5">
                {/* Badge */}
                <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400 px-4 py-2 rounded-full bg-cyan-950/40 border border-cyan-400/30 shadow-[0_0_10px_rgba(19,230,208,0.06)]">
                  <Milestone size={14} className="text-cyan-400 shrink-0 animate-pulse" />
                  <span>Training Journey</span>
                </div>

                {/* Large Apple-style Heading */}
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white leading-[1.06] tracking-tight">
                  {TRAINING_JOURNEY_CONTENT.heading}
                </h2>

                {/* Subheading Description */}
                <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed font-normal max-w-xl">
                  {TRAINING_JOURNEY_CONTENT.subHeading}
                </p>
              </div>

              {/* Sticky CTA Box & Interactive Button */}
              <div className="pt-6 border-t border-white/10 space-y-4">
                <div className="text-xs uppercase tracking-widest text-cyan-400 font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  <span>Start Your Training Program</span>
                </div>

                <p className="text-xs text-slate-300/80 leading-relaxed">
                  {TRAINING_JOURNEY_CONTENT.bottomCta.heading}
                </p>

                {/* CTA Button with Shine Sweep Animation */}
                <button
                  type="button"
                  onClick={() => scrollToContact()}
                  className="group relative w-full overflow-hidden rounded-full accent-gradient p-[1px] font-semibold text-xs uppercase tracking-wider cursor-pointer shadow-[0_6px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
                >
                  {/* Shine Sweep Overlay */}
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

                  <div className="relative w-full h-full px-6 py-4 rounded-full bg-[#07121a] group-hover:bg-transparent text-cyan-300 group-hover:text-[#071014] flex items-center justify-center gap-2.5 transition-colors duration-300">
                    <span className="font-semibold text-xs tracking-wider">
                      {TRAINING_JOURNEY_CONTENT.bottomCta.btnText}
                    </span>
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* SCROLLING RIGHT COLUMN: Only the right timeline moves upward while scrolling */}
          <div
            ref={timelineRef}
            className="lg:col-span-7 relative pl-4 sm:pl-8 lg:pl-10 pt-2 lg:pt-0"
          >
            {/* Timeline Line Base Track */}
            <div className="absolute left-[11px] sm:left-[13px] top-6 bottom-6 w-0.5 bg-white/10 rounded-full" />

            {/* Vertical Cyan Progress Line */}
            <motion.div
              style={{ height: lineHeight }}
              className="absolute left-[11px] sm:left-[13px] top-6 w-0.5 bg-gradient-to-b from-cyan-400 via-[#72f4e7] to-cyan-500 rounded-full shadow-[0_0_7px_rgba(19,230,208,0.3)]"
            />

            {/* Glowing Scroll Indicator Dot */}
            <motion.div
              style={{ top: indicatorTop }}
              className="absolute left-[7px] sm:left-[9px] w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_6px_rgba(19,230,208,.35)] pointer-events-none z-30"
            />

            {/* Timeline Cards Stack */}
            <div className="space-y-10 sm:space-y-14 lg:space-y-16">
              {TRAINING_JOURNEY_CONTENT.steps.map((stepItem, index) => (
                <TimelineCard
                  key={stepItem.step}
                  stepItem={stepItem}
                  index={index}
                  totalSteps={TRAINING_JOURNEY_CONTENT.steps.length}
                  isExpanded={expandedIndex === index}
                  onToggleExpand={() => toggleExpand(index)}
                  isActive={activeIndex === index}
                  onSetActive={handleSetActive}
                  onOpenModal={(item) => setModalStep(item as JourneyStepDetailItem)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stage Detail Modal */}
      <JourneyStepModal
        stepItem={modalStep}
        onClose={() => setModalStep(null)}
        onEnquire={(title) => scrollToContact(title)}
      />
    </section>
  );
};

export default TrainingJourneySection;
