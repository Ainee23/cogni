import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Bot, Zap, TrendingUp, FileSpreadsheet, BarChart3, HeartHandshake } from 'lucide-react';
import { HERO_CONTENT } from '../data/content';
import { ShaderBackground } from './ui/adisyon-shader';
import { SeamlessLoopVideo } from './ui/seamless-loop-video';

interface HeroProps {
  onSelectService?: (serviceId: string) => void;
}

const serviceIcons: Record<string, React.ReactNode> = {
  Bot: <Bot size={15} className="text-cyan-400 shrink-0" />,
  Zap: <Zap size={15} className="text-cyan-400 shrink-0" />,
  TrendingUp: <TrendingUp size={15} className="text-cyan-400 shrink-0" />,
  FileSpreadsheet: <FileSpreadsheet size={15} className="text-cyan-400 shrink-0" />,
  BarChart3: <BarChart3 size={15} className="text-cyan-400 shrink-0" />,
  HeartHandshake: <HeartHandshake size={15} className="text-cyan-400 shrink-0" />,
};

export const Hero: React.FC<HeroProps> = ({ onSelectService }) => {
  const heroRef = useRef<HTMLElement | null>(null);

  // GSAP Reveal Animation (pure GPU opacity + transform — no blur filter lag)
  useEffect(() => {
    const context = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const targets = gsap.utils.toArray<HTMLElement>('[data-hero-reveal]');
      if (reduced) {
        gsap.set(targets, { autoAlpha: 1, y: 0 });
        return;
      }
      gsap.set(targets, { autoAlpha: 0, y: 18 });
      gsap.to(targets, {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);
    return () => context.revert();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroServiceClick = (serviceId: string) => {
    scrollToSection('services');
    if (onSelectService) {
      onSelectService(serviceId);
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero-viewport relative flex w-full min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-bg pt-24 pb-16 px-4"
    >
      {/* Background Layer: Seamless cosmic MP4 loop in dark mode, Adisyon WebGL shader in light mode */}
      <div className="hero-media absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="hero-cosmic-fallback absolute inset-0" aria-hidden="true" />
        <SeamlessLoopVideo crossfadeSeconds={1.4} />
        <ShaderBackground
          enableInDark={false}
          className="theme-adisyon-shader hero-light-shader absolute inset-0 h-full w-full"
        />
        <div className="hero-cosmic-overlay absolute inset-0" />
        <div className="hero-bottom-fade absolute inset-x-0 bottom-0 h-48" />
      </div>

      <div className="hero-content relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* Eyebrow */}
        <div
          data-hero-reveal
          className="inline-flex items-center gap-2.5 text-[11px] md:text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/90 mb-6 drop-shadow-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>{HERO_CONTENT.eyebrow}</span>
        </div>

        {/* Hero Headline */}
        <h1
          data-hero-reveal
          className="hero-heading select-none font-light tracking-[-0.035em] text-white max-w-4xl leading-[1.05] drop-shadow-md"
        >
          Practical Training and <br className="hidden sm:inline" />
          <span className="font-display italic font-normal text-cyan-300">Business Solutions</span> for Modern Teams
        </h1>

        {/* Hero Description */}
        <p
          data-hero-reveal
          className="hero-description mt-6 max-w-2xl text-sm md:text-base leading-relaxed text-slate-200 font-normal drop-shadow"
        >
          {HERO_CONTENT.description}
        </p>

        {/* Hero Action Buttons */}
        <div
          data-hero-reveal
          className="hero-actions mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto"
        >
          <button
            onClick={() => scrollToSection('services')}
            className="relative w-full sm:w-auto cursor-pointer whitespace-nowrap rounded-full accent-gradient px-8 py-4 text-sm font-semibold text-[#071014] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center justify-center gap-2"
          >
            <span>{HERO_CONTENT.primaryCta}</span>
            <span aria-hidden="true">↓</span>
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="relative w-full sm:w-auto cursor-pointer whitespace-nowrap rounded-full border border-white/25 bg-black/60 hover:bg-black/80 px-8 py-4 text-sm font-medium text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-md backdrop-blur-md flex items-center justify-center gap-2"
          >
            <span>{HERO_CONTENT.secondaryCta}</span>
            <span className="text-cyan-400" aria-hidden="true">↗</span>
          </button>
        </div>

        {/* Hero Services Showcase */}
        <div data-hero-reveal className="hero-services-showcase w-full max-w-4xl mt-12 pt-8 border-t border-white/15">
          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-300 font-semibold mb-4">
            Explore Our Key Corporate Services
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {HERO_CONTENT.heroServices.map((svc) => (
              <button
                key={svc.id}
                onClick={() => handleHeroServiceClick(svc.id)}
                className="hero-service-button flex items-center gap-2 p-2.5 sm:p-3 rounded-2xl bg-black/60 border border-white/15 hover:border-cyan-400/60 hover:bg-black/80 backdrop-blur-md transition-all cursor-pointer text-left group focus-visible:outline-2 focus-visible:outline-cyan-400"
                aria-label={`View ${svc.name} details`}
              >
                {serviceIcons[svc.icon]}
                <span className="text-xs font-medium text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-1">
                  {svc.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
