import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  MessageSquareQuote,
  Quote,
  Star,
  Sparkles,
  ShieldCheck,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { TESTIMONIALS_CONTENT } from '../data/content';
import { ShareExperienceModal, TestimonialItem } from './ShareExperienceModal';

const STORAGE_KEY = 'coggnisphere_client_testimonials';

interface TestimonialsColumnProps {
  testimonials: TestimonialItem[];
  duration: number;
  className?: string;
  reverse?: boolean;
  isActive?: boolean;
}

const TestimonialCard: React.FC<{ item: TestimonialItem }> = ({ item }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group relative rounded-3xl border border-white/10 bg-[#071018]/95 p-6 md:p-7 shadow-[0_18px_55px_rgba(0,0,0,.35)] transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(6,182,212,0.15)]">
      {/* Top row: Service badge & 5 Stars */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {item.service ? (
          <span className="rounded-full border border-cyan-500/25 bg-cyan-950/40 px-3 py-1 text-[11px] font-semibold text-cyan-300 tracking-wide">
            {item.service}
          </span>
        ) : (
          <Quote size={24} className="text-cyan-400/40" aria-hidden="true" />
        )}

        <div className="flex items-center gap-1 text-amber-300" aria-label={`${item.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              size={13}
              fill={index < item.rating ? 'currentColor' : 'none'}
              className={index < item.rating ? 'text-amber-300 drop-shadow-[0_0_6px_rgba(251,191,36,0.4)]' : 'text-slate-700'}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>

      {/* Outcome Metric Chip (if present) */}
      {item.outcomeMetric && (
        <div className="mt-3.5">
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-0.5 text-xs font-semibold text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.15)]">
            {item.outcomeMetric}
          </span>
        </div>
      )}

      {/* Quote Block or Client Profile Card */}
      {item.feedback ? (
        <blockquote className="mt-4">
          <p className="text-sm md:text-base leading-relaxed text-slate-200/90 whitespace-pre-line">
            “{item.feedback}”
          </p>

          <footer className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4.5">
            {item.avatar && !imgError ? (
              <img
                src={item.avatar}
                alt=""
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-11 w-11 shrink-0 rounded-full border border-cyan-300/30 object-cover shadow-[0_0_12px_rgba(6,182,212,0.2)]"
              />
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cyan-300/30 bg-gradient-to-br from-cyan-500/20 to-blue-600/30 text-sm font-semibold text-cyan-300">
                {item.clientName?.trim()?.charAt(0)?.toUpperCase() || 'C'}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <cite className="block truncate text-sm font-semibold not-italic text-white">
                  {item.clientName}
                </cite>
                {item.verified !== false && (
                  <ShieldCheck size={14} className="text-cyan-400 shrink-0" title="Verified Client Review" />
                )}
              </div>
              <p className="truncate text-xs text-slate-400">
                {item.designation ? (
                  <>
                    {item.designation} · <span className="text-cyan-300/90">{item.companyName}</span>
                  </>
                ) : (
                  <span className="text-cyan-300/90">{item.companyName}</span>
                )}
                {item.location && <span className="text-slate-500"> ({item.location})</span>}
              </p>
            </div>
          </footer>
        </blockquote>
      ) : (
        <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4.5">
          {item.avatar && !imgError ? (
            <img
              src={item.avatar}
              alt=""
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-11 w-11 shrink-0 rounded-full border border-cyan-300/30 object-cover shadow-[0_0_12px_rgba(6,182,212,0.2)]"
            />
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cyan-300/30 bg-gradient-to-br from-cyan-500/20 to-blue-600/30 text-sm font-semibold text-cyan-300">
              {item.clientName?.trim()?.charAt(0)?.toUpperCase() || 'C'}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="block truncate text-sm font-semibold text-white">
                {item.clientName}
              </span>
              {item.verified !== false && (
                <ShieldCheck size={14} className="text-cyan-400 shrink-0" title="Verified Client Review" />
              )}
            </div>
            <p className="truncate text-xs text-slate-400">
              {item.designation ? (
                <>
                  {item.designation} · <span className="text-cyan-300/90">{item.companyName}</span>
                </>
              ) : (
                <span className="text-cyan-300/90">{item.companyName}</span>
              )}
              {item.location && <span className="text-slate-500"> ({item.location})</span>}
            </p>
          </div>
        </div>
      )}
    </article>
  );
};

const TestimonialsColumn: React.FC<TestimonialsColumnProps> = ({
  testimonials,
  duration,
  className = '',
  reverse = false,
  isActive = true,
}) => {
  const reduceMotion = useReducedMotion();
  const items = testimonials.length > 0 ? testimonials : TESTIMONIALS_CONTENT.testimonials;
  const repeatedTestimonials =
    items.length <= 2 ? [...items, ...items, ...items, ...items] : [...items, ...items];

  return (
    <div className={`min-w-0 flex-1 ${className}`}>
      <motion.div
        className="flex flex-col gap-5 pb-5 will-change-transform"
        animate={reduceMotion || !isActive ? undefined : { y: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {repeatedTestimonials.map((item, index) => (
          <TestimonialCard key={`${item.id}-${index}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
};

export const TestimonialsSection: React.FC = () => {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch {
        // Fallback to default
      }
    }
    return TESTIMONIALS_CONTENT.testimonials;
  });

  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      setIsVisible(entry?.isIntersecting ?? false);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Sync to local storage if updated
  const handleAddTestimonial = (newTestimonial: TestimonialItem) => {
    setTestimonials((prev) => {
      const updated = [newTestimonial, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.error('Failed to save testimonial to localStorage', err);
      }
      return updated;
    });

    showToast(`✨ Thank you ${newTestimonial.clientName}! Your review has been added.`);
  };

  const secondColumn =
    testimonials.length > 1
      ? [...testimonials.slice(1), ...testimonials.slice(0, 1)]
      : testimonials;

  const thirdColumn =
    testimonials.length > 2
      ? [...testimonials.slice(2), ...testimonials.slice(0, 2)]
      : secondColumn;

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative z-10 overflow-hidden border-t border-stroke/40 bg-[#05090e] py-20 md:py-28"
    >
      {/* Theme-integrated ambient background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035] bg-[linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] bg-[size:42px_42px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-[48rem] -translate-x-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(29,78,216,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-full border border-cyan-400/50 bg-[#08131e]/95 px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_15px_40px_rgba(6,182,212,0.35)] backdrop-blur-xl"
          >
            <CheckCircle2 size={18} className="text-cyan-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-10 lg:px-16">
        <motion.header
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-950/40 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
            <MessageSquareQuote size={14} className="shrink-0" />
            <span>Client Testimonials & Reviews</span>
          </div>

          <h2 className="mt-5 text-4xl font-light leading-[1.08] text-text-primary md:text-5xl lg:text-6xl">
            {TESTIMONIALS_CONTENT.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-slate-300/75 md:text-base">
            Real feedback and verified ratings from corporate teams using our AI training, automation, and business solutions.
          </p>

          {/* Single Unified Action CTA */}
          <div className="mt-7 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setIsShareModalOpen(true)}
              className="group inline-flex items-center gap-2.5 rounded-full border border-cyan-400/40 bg-gradient-to-r from-cyan-500/20 via-cyan-400/25 to-blue-500/20 px-7 py-3 text-xs sm:text-sm font-semibold text-cyan-200 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/80 hover:bg-cyan-400/30 hover:text-white hover:shadow-[0_0_35px_rgba(6,182,212,0.45)] active:scale-95 cursor-pointer"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <Sparkles size={16} className="text-cyan-300 transition-transform duration-300 group-hover:scale-115 group-hover:rotate-12" />
              <span>Share Your Experience</span>
            </button>
          </div>

          {/* Live Trust & Satisfaction Bar */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400 border-t border-white/5 pt-5 max-w-2xl mx-auto">
            <div className="flex items-center gap-1.5 font-medium text-slate-300">
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} className="fill-amber-400" />
                ))}
              </div>
              <span className="font-bold text-amber-300">4.9 / 5.0</span>
              <span className="text-slate-500 font-normal">Rating</span>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="flex items-center gap-1.5 text-slate-300">
              <ShieldCheck size={14} className="text-cyan-400" />
              <span>100% Verified Feedback</span>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="flex items-center gap-1.5 text-slate-300">
              <Users size={14} className="text-blue-400" />
              <span>140+ Teams Upskilled</span>
            </div>
          </div>
        </motion.header>

        {/* Moving 3D Testimonials Wall */}
        <div className="relative mx-auto mt-12 flex h-[680px] max-w-6xl justify-center gap-5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] md:mt-16 md:h-[720px]">
          <TestimonialsColumn testimonials={testimonials} duration={19} isActive={isVisible} />
          <TestimonialsColumn
            testimonials={secondColumn}
            duration={23}
            reverse
            isActive={isVisible}
            className="hidden md:block"
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            duration={21}
            isActive={isVisible}
            className="hidden lg:block"
          />
        </div>
      </div>

      {/* Share Experience Modal (Full Unified Testimonial & Rating Builder) */}
      <ShareExperienceModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        onSubmit={handleAddTestimonial}
      />
    </section>
  );
};

export default TestimonialsSection;
