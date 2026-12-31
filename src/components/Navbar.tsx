import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, ArrowUpRight } from 'lucide-react';
import { CoggnisphereLogo } from './CoggnisphereLogo';
import { NAV_ITEMS } from '../data/content';

export const Navbar: React.FC = () => {
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let rafPending = false;
    let sectionBounds: { name: string; top: number; bottom: number }[] = [];

    const measureSections = () => {
      sectionBounds = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.target);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        return { name: item.name, top, bottom: top + rect.height };
      }).filter((entry): entry is { name: string; top: number; bottom: number } => entry !== null);
    };

    const updateFromScroll = () => {
      rafPending = false;
      const y = window.scrollY;
      setIsScrolledPastHero((prev) => {
        const next = y > 250;
        return prev === next ? prev : next;
      });

      const scrollPosition = y + 200;
      for (const sec of sectionBounds) {
        if (scrollPosition >= sec.top && scrollPosition < sec.bottom) {
          setActiveNav((prev) => (prev === sec.name ? prev : sec.name));
          break;
        }
      }
    };

    const handleScroll = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(updateFromScroll);
    };

    measureSections();
    const resizeObserver = new ResizeObserver(measureSections);
    resizeObserver.observe(document.body);
    window.addEventListener('scroll', handleScroll, { passive: true });
    updateFromScroll();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const scrollToTarget = (targetId: string) => {
    setMobileMenuOpen(false);
    if (targetId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(targetId);
    if (el) {
      const topOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      {/* ============================================================ */}
      {/* 1. HERO HEADER: Standalone Logo & Enquiry Button (In Hero)   */}
      {/* ============================================================ */}
      <header
        aria-label="Hero Top Header"
        className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between py-3.5 md:py-5 px-4 sm:px-6 md:px-10 lg:px-16 bg-transparent transition-all duration-500 ease-in-out ${
          isScrolledPastHero ? 'opacity-0 -translate-y-6 pointer-events-none' : 'opacity-100 translate-y-0 pointer-events-auto'
        }`}
      >
        {/* Left Top Corner: Logo */}
        <button
          type="button"
          onClick={() => scrollToTarget('hero')}
          className="cursor-pointer flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 rounded-full"
          aria-label="Coggnisphere Home"
        >
          <CoggnisphereLogo />
        </button>

        {/* Right Top Corner: Enquiry CTA Button */}
        <button
          type="button"
          onClick={() => scrollToTarget('contact')}
          className="relative group rounded-full accent-gradient p-2 sm:px-3 sm:py-1.5 md:px-3.5 md:py-1.5 text-[11px] font-semibold text-[#071014] flex items-center gap-1 cursor-pointer shadow-md hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
          aria-label="Book a Consultation"
        >
          <Calendar size={13} className="shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap">Book Consultation</span>
          <ArrowUpRight size={13} className="shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </header>

      {/* ============================================================ */}
      {/* 2. FLOATING GLASS NAVBAR: Appears smoothly past Hero         */}
      {/* ============================================================ */}
      <nav
        aria-label="Main Floating Navigation"
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center pt-2 sm:pt-3 lg:pt-4 px-3 sm:px-4 transition-all duration-500 ease-out ${
          isScrolledPastHero
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-12 pointer-events-none'
        }`}
      >
        <div className="site-floating-nav flex w-full lg:w-auto items-center justify-between rounded-full backdrop-blur-2xl backdrop-saturate-150 border border-white/20 bg-black/75 shadow-[inset_0_1px_0_rgba(255,255,255,.15),0_20px_60px_rgba(0,0,0,.6)] px-3.5 sm:px-5 py-2 transition-all duration-300 max-w-[800px] lg:max-w-7xl pointer-events-auto">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollToTarget('hero')}
            className="cursor-pointer flex min-w-0 items-center pr-2 focus:outline-none"
            aria-label="Coggnisphere Home"
          >
            <CoggnisphereLogo />
          </button>

          {/* Desktop Divider */}
          <div className="w-px h-5 bg-white/15 mx-3 hidden lg:block" />

          {/* Desktop Nav Buttons */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => scrollToTarget(item.target)}
                  className={`text-xs xl:text-sm rounded-full px-3.5 py-1.5 transition-all duration-200 cursor-pointer font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-300 ${
                    isActive
                      ? 'text-text-primary bg-white/20 font-semibold shadow-inner border border-white/15'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Desktop Divider */}
          <div className="w-px h-5 bg-white/15 mx-3 hidden lg:block" />

          {/* Desktop CTA Button */}
          <div className="hidden lg:block relative group rounded-full">
            <button
              type="button"
              onClick={() => scrollToTarget('contact')}
              className="relative text-xs rounded-full px-4 py-1.5 accent-gradient text-[#071014] flex items-center gap-1 cursor-pointer transition-transform duration-200 whitespace-nowrap font-semibold shadow-md hover:scale-[1.03] active:scale-[0.97]"
            >
              <span>Book Consultation</span>
              <ArrowUpRight size={13} className="shrink-0" />
            </button>
          </div>

          {/* Mobile Actions: CTA + Hamburger */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToTarget('contact')}
              className="h-8 sm:h-9 rounded-full accent-gradient px-3 text-[11px] font-semibold text-[#071014] flex items-center justify-center cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform whitespace-nowrap shadow-sm"
              aria-label="Book a Consultation"
            >
              <span>Book</span>
              <ArrowUpRight size={12} className="ml-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 border border-white/20 text-text-primary flex items-center justify-center cursor-pointer hover:bg-white/20 focus:outline-none transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Menu */}
          <div
            className="fixed top-16 inset-x-4 max-w-lg mx-auto bg-[#071014]/95 border border-white/20 rounded-3xl p-6 shadow-2xl backdrop-blur-2xl z-50 flex flex-col gap-3 animate-role-fade-in"
            role="dialog"
            aria-label="Mobile Navigation Menu"
          >
            <div className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold pb-2 border-b border-white/10 px-2">
              Menu Navigation
            </div>

            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => scrollToTarget(item.target)}
                    className={`flex items-center justify-between text-left px-4 py-3 rounded-2xl text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white/15 text-white font-semibold border border-cyan-400/30'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-cyan-400" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10 mt-1">
              <button
                type="button"
                onClick={() => scrollToTarget('contact')}
                className="w-full py-3 px-5 rounded-2xl accent-gradient text-[#071014] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-[0.98] transition-transform"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
