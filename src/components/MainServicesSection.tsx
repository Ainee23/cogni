import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sparkles, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { MAIN_SERVICES, ServiceDetail } from '../data/content';

interface MainServicesSectionProps {
  activeModalService: ServiceDetail | null;
  onSelectService: (service: ServiceDetail) => void;
}

interface BentoCardData {
  number: string;
  category: string;
  title: string;
  description: string;
  image: string;
  techBadges: string[];
  serviceObj: ServiceDetail;
  gridSpan: string;
  minHeight: string;
}

const techDomains: Record<string, string> = {
  OpenAI: 'openai.com',
  Copilot: 'copilot.microsoft.com',
  Claude: 'claude.ai',
  NotebookLM: 'notebooklm.google.com',
  Python: 'python.org',
  Zapier: 'zapier.com',
  Make: 'make.com',
  'REST APIs': 'postman.com',
  'AI Sales': 'hubspot.com',
  'CRM Enablement': 'salesforce.com',
  'Pitch AI': 'pitch.com',
  'Power Query': 'microsoft.com',
  'VBA Macros': 'microsoft.com',
  Solver: 'microsoft.com',
  'Power BI': 'powerbi.microsoft.com',
  DAX: 'microsoft.com',
  SQL: 'postgresql.org',
  'Azure Data': 'azure.microsoft.com',
  'Workplace Health': 'who.int',
  'Focus AI': 'microsoft.com',
  Wellbeing: 'headspace.com',
};

const techLogo = (tech: string) =>
  `https://www.google.com/s2/favicons?domain=${techDomains[tech]}&sz=128`;

/* ─── Individual 3D Parallax Bento Service Card ─────────────────────────── */
const BentoServiceCard: React.FC<{
  card: BentoCardData;
  index: number;
  onSelect: () => void;
  isMobile?: boolean;
}> = ({ card, index, onSelect, isMobile = false }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse Parallax Motion Values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-150, 150], [3, -3]), {
    stiffness: 250,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(x, [-250, 250], [-4, 4]), {
    stiffness: 250,
    damping: 25,
  });

  const imageX = useSpring(useTransform(x, [-250, 250], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const imageY = useSpring(useTransform(y, [-150, 150], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX: isMobile ? 0 : rotateX, rotateY: isMobile ? 0 : rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onSelect}
      className={`service-card group relative rounded-[24px] md:rounded-[28px] overflow-hidden border border-white/15 bg-[#050b12] cursor-pointer shadow-[0_20px_55px_rgba(0,0,0,.34)] ring-1 ring-white/[0.035] transition-all duration-400 hover:border-cyan-300/45 hover:shadow-[0_24px_65px_rgba(0,0,0,.42)] ${
        isMobile ? 'w-[85vw] max-w-[340px] shrink-0 snap-center min-h-[380px]' : `${card.gridSpan} ${card.minHeight}`
      } [perspective:1000px]`}
    >
      {/* ── Background Image & Parallax ── */}
      <motion.div
        style={{ x: isMobile ? 0 : imageX, y: isMobile ? 0 : imageY }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src={card.image}
          alt={card.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter contrast-[1.05]"
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#03070d]/95 via-[#040910]/45 to-black/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(73,236,221,.13),transparent_62%)]" />
      </motion.div>

      {/* ── Glass Sheen Reflection Sweep on Hover ── */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: isHovered ? '200%' : '-100%' }}
        transition={{ duration: 0.85, ease: 'easeInOut' }}
        className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
      />

      {/* ── Subtle Hover Ambient Highlight ── */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_center,rgba(19,230,208,0.08)_0%,transparent_65%)]" />
      )}

      {/* ── Card Header ── */}
      <div className="relative z-20 p-5 sm:p-7 flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-mono font-bold text-cyan-300 bg-cyan-950/60 border border-cyan-400/30 px-2.5 py-0.5 rounded-full">
            {card.number}
          </span>
          <span className="w-5 h-px bg-cyan-400/30" />
          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-slate-300">
            {card.category}
          </span>
        </div>

        {/* Tech Badges */}
        <div className="flex flex-wrap items-center justify-end gap-2 max-w-[120px]">
          {card.techBadges.slice(0, 3).map((tech) => (
            <span
              key={tech}
              title={tech}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/95 p-2 shadow-md backdrop-blur-md transition-transform duration-300 group-hover:scale-105"
            >
              <img
                src={techLogo(tech)}
                alt={`${tech} logo`}
                loading="lazy"
                className="h-5 w-5 object-contain"
              />
            </span>
          ))}
        </div>
      </div>

      {/* ── Card Footer ── */}
      <div className="absolute bottom-0 inset-x-0 z-20 p-5 sm:p-7 flex items-end justify-between gap-3">
        <div className="relative max-w-lg space-y-2 pl-4 transition-transform duration-300 group-hover:-translate-y-0.5">
          <span className="absolute inset-y-0 left-0 w-0.5 rounded-full bg-gradient-to-b from-cyan-300 via-cyan-400 to-violet-400 shadow-[0_0_7px_rgba(19,230,208,.24)]" aria-hidden="true" />
          <h3 className="bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-xl font-semibold leading-tight tracking-tight text-transparent drop-shadow-[0_2px_12px_rgba(0,0,0,.7)] sm:text-2xl">
            {card.title}
          </h3>
          <p className="text-xs text-slate-200/85 leading-relaxed line-clamp-2 font-normal">
            {card.description}
          </p>
        </div>

        <div className="shrink-0">
          <div className="w-10 h-10 rounded-full bg-cyan-400 group-hover:bg-cyan-300 text-[#040910] flex items-center justify-center shadow-md transition-all duration-300">
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ─── Main Services Bento Section ────────────────────────────────────────── */
export const MainServicesSection: React.FC<MainServicesSectionProps> = ({
  onSelectService,
}) => {
  const services = MAIN_SERVICES.services;
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);

  /* 6 Complete Bento Card Configurations */
  const bentoCards: BentoCardData[] = [
    {
      number: '01',
      category: 'AI Workforce Training',
      title: 'AI Training for Employees',
      description:
        'Empower non-technical employees to use ChatGPT, Gemini, Copilot, and custom AI tools safely in daily operations.',
      image: '/services-highlight/service-01-landscape.webp',
      techBadges: ['OpenAI', 'Copilot', 'Claude', 'NotebookLM'],
      serviceObj: services.find((s) => s.id === 'ai-training') || services[0],
      gridSpan: 'lg:col-span-2 lg:row-span-1',
      minHeight: 'min-h-[340px] sm:min-h-[360px]',
    },
    {
      number: '02',
      category: 'Business Automation',
      title: 'Process & Workflow Automation',
      description:
        'Custom connected automations that handle enquiries, emails, document parsing, CRM updates, and repetitive business tasks.',
      image: '/services-highlight/service-02.webp',
      techBadges: ['Python', 'Zapier', 'Make', 'REST APIs'],
      serviceObj: services.find((s) => s.id === 'business-automation') || services[1],
      gridSpan: 'lg:col-span-1 lg:row-span-2',
      minHeight: 'min-h-[480px] sm:min-h-[660px]',
    },
    {
      number: '03',
      category: 'Sales & Leadership',
      title: 'B2B Sales & Leadership Training',
      description:
        'Modern AI-driven sales enablement, executive communication, and high-impact negotiation training for teams.',
      image: '/services-highlight/service-03.webp',
      techBadges: ['AI Sales', 'CRM Enablement', 'Pitch AI'],
      serviceObj: services.find((s) => s.id === 'sales-training') || services[2],
      gridSpan: 'lg:col-span-1 lg:row-span-1',
      minHeight: 'min-h-[340px] sm:min-h-[360px]',
    },
    {
      number: '04',
      category: 'Data Modeling',
      title: 'Advanced Excel Masterclass',
      description:
        'Master complex financial models, Power Query, advanced formulas, macros, and spreadsheet automation.',
      image: '/services-highlight/service-04.webp',
      techBadges: ['Power Query', 'VBA Macros', 'Solver'],
      serviceObj: services.find((s) => s.id === 'advanced-excel') || services[3],
      gridSpan: 'lg:col-span-1 lg:row-span-1',
      minHeight: 'min-h-[340px] sm:min-h-[360px]',
    },
    {
      number: '05',
      category: 'Analytics & Intelligence',
      title: 'Power BI & Executive Dashboards',
      description:
        'Transform complex raw operational data into interactive, real-time executive decision dashboards and automated reporting.',
      image: '/services-highlight/service-05.webp',
      techBadges: ['Power BI', 'DAX', 'SQL', 'Azure Data'],
      serviceObj: services.find((s) => s.id === 'power-bi') || services[4],
      gridSpan: 'lg:col-span-2 lg:row-span-1',
      minHeight: 'min-h-[340px] sm:min-h-[360px]',
    },
    {
      number: '06',
      category: 'Corporate Wellbeing',
      title: 'Corporate Mental Wellness & Productivity',
      description:
        'Practical workshops on stress management, focus techniques, digital balance, and employee wellbeing in modern workplaces.',
      image: '/services-highlight/service-06.webp',
      techBadges: ['Workplace Health', 'Focus AI', 'Wellbeing'],
      serviceObj: services.find((s) => s.id === 'mental-wellness') || services[5],
      gridSpan: 'lg:col-span-1 lg:row-span-1',
      minHeight: 'min-h-[340px] sm:min-h-[360px]',
    },
  ];

  // Mobile Auto-Scroll Interval (paused offscreen or when tab hidden)
  useEffect(() => {
    const el = mobileScrollRef.current;
    if (!el || window.innerWidth >= 768) return;

    let isVisible = false;
    let autoScroll: ReturnType<typeof setInterval> | null = null;

    const start = () => {
      if (!autoScroll && isVisible && !document.hidden) {
        autoScroll = setInterval(() => {
          if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
            el.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            el.scrollBy({ left: 300, behavior: 'smooth' });
          }
        }, 4500);
      }
    };

    const stop = () => {
      if (autoScroll) {
        clearInterval(autoScroll);
        autoScroll = null;
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      if (isVisible) start();
      else stop();
    });
    io.observe(el);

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

  const scrollMobile = (dir: 'left' | 'right') => {
    if (!mobileScrollRef.current) return;
    const amount = dir === 'left' ? -300 : 300;
    mobileScrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="services-section py-20 md:py-36 relative z-10 bg-[#04080e] border-t border-b border-white/10 overflow-hidden"
    >
      {/* ── Background Animations: Subtle Ambient Glow & Grid ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute -left-48 top-24 h-[620px] w-[620px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -right-48 bottom-10 h-[680px] w-[680px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)' }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.035) 0%, transparent 70%)' }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(83,238,223,0.08)_1px,transparent_1px)] bg-[size:32px_32px] opacity-60" />
        <div className="absolute inset-x-[8%] top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent shadow-[0_0_12px_rgba(19,230,208,.16)]" />
        <div className="absolute left-1/2 top-24 -translate-x-1/2 text-[clamp(5rem,15vw,14rem)] font-semibold tracking-[-.08em] text-white/[0.018]">
          SERVICES
        </div>
        <div className="services-top-fade absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#04080e] to-transparent" />
        <div className="services-bottom-fade absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#04080e] to-transparent" />
      </div>

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16 relative z-10">
        
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-20 space-y-3"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-400/25">
            <Sparkles size={13} className="text-cyan-400 shrink-0" />
            <span>OUR SERVICES • SHOWCASE</span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-[1.08] tracking-tight">
            Services Designed for Your{' '}
            <span className="services-heading-accent font-display italic bg-gradient-to-r from-cyan-300 via-white to-violet-300 bg-clip-text text-transparent block sm:inline">
              Business & Employees
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300/80 leading-relaxed font-normal max-w-2xl mx-auto">
            {MAIN_SERVICES.sectionDescription}
          </p>
        </motion.div>

        {/* ── DESKTOP BENTO GRID VIEW (3-Column Layout) ── */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {bentoCards.map((card, idx) => (
            <BentoServiceCard
              key={card.number}
              card={card}
              index={idx}
              onSelect={() => onSelectService(card.serviceObj)}
            />
          ))}
        </div>

        {/* ── MOBILE HORIZONTAL SWIPE & AUTO-SCROLL CAROUSEL (<768px) ── */}
        <div className="block md:hidden relative">
          <div
            ref={mobileScrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 px-2 scrollbar-none scroll-smooth"
          >
            {bentoCards.map((card, idx) => (
              <BentoServiceCard
                key={card.number}
                card={card}
                index={idx}
                isMobile={true}
                onSelect={() => onSelectService(card.serviceObj)}
              />
            ))}
          </div>

          {/* Mobile Swipe Navigation Controls */}
          <div className="flex items-center justify-between mt-4 px-2">
            <span className="text-[11px] font-mono text-slate-400">
              Swipe left/right to view all 6 services
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollMobile('left')}
                className="w-9 h-9 rounded-full border border-white/15 bg-[#081018] text-slate-300 flex items-center justify-center active:scale-95"
                aria-label="Previous service"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollMobile('right')}
                className="w-9 h-9 rounded-full border border-white/15 bg-[#081018] text-slate-300 flex items-center justify-center active:scale-95"
                aria-label="Next service"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default MainServicesSection;
