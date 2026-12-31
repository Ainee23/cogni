import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MessageSquare, ArrowRight, ArrowUpRight } from 'lucide-react';
import { FOOTER_CONTENT } from '../data/content';
import { ShaderBackground } from './ui/adisyon-shader';

const HLS_URL = 'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8';

export const ContactFooter: React.FC = () => {
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const [videoReady, setVideoReady] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const marqueeTimelineRef = useRef<gsap.core.Tween | null>(null);

  // Fetch dynamic WhatsApp link from Netlify function or environment
  useEffect(() => {
    let active = true;
    void fetch('/api/whatsapp-link')
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data: { url?: string }) => {
        if (active && data.url) setWhatsAppUrl(data.url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Background Video Setup (only loads when footer nears viewport in dark mode)
  useEffect(() => {
    const video = videoRef.current;
    const footer = footerRef.current;
    if (!video || !footer) return;

    let cancelled = false;
    let initialized = false;
    let isNear = false;
    let isVisible = false;
    let hls: { destroy: () => void } | null = null;

    const isDarkTheme = () => document.documentElement.dataset.theme !== 'light';

    const playIfAllowed = () => {
      if (isDarkTheme() && isVisible && !document.hidden) {
        video.play().catch(() => {});
      }
    };

    const setupHls = async () => {
      if (initialized || cancelled || !isDarkTheme() || !isNear) return;
      initialized = true;

      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = HLS_URL;
        video.addEventListener('loadedmetadata', playIfAllowed, { once: true });
        return;
      }

      const { default: Hls } = await import('hls.js');
      if (cancelled || !isDarkTheme() || !Hls.isSupported()) return;

      const instance = new Hls({
        capLevelToPlayerSize: true,
        autoStartLoad: true,
        maxBufferLength: 10,
        maxMaxBufferLength: 20,
      });
      hls = instance;
      instance.loadSource(HLS_URL);
      instance.attachMedia(video);
      instance.on(Hls.Events.MANIFEST_PARSED, playIfAllowed);
    };

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          isNear = true;
          void setupHls();
        }
      },
      { rootMargin: '400px' },
    );
    loadObserver.observe(footer);

    const playObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      if (isVisible) playIfAllowed();
      else video.pause();
    });
    playObserver.observe(footer);

    const themeObserver = new MutationObserver(() => {
      if (isDarkTheme()) {
        if (isNear && !initialized) void setupHls();
        else playIfAllowed();
      } else {
        video.pause();
      }
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const handleVisibility = () => {
      if (document.hidden || !isVisible || !isDarkTheme()) video.pause();
      else playIfAllowed();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      loadObserver.disconnect();
      playObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      hls?.destroy();
    };
  }, []);

  // GSAP Continuous Marquee Loop
  useEffect(() => {
    const marqueeTrack = marqueeTrackRef.current;
    if (!marqueeTrack) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      gsap.set(marqueeTrack, { xPercent: 0 });
      return;
    }

    marqueeTimelineRef.current = gsap.to(marqueeTrack, {
      xPercent: -50,
      duration: 40,
      ease: 'none',
      repeat: -1,
    });

    return () => {
      marqueeTimelineRef.current?.kill();
    };
  }, []);

  const handleBookConsultation = () => {
    const el = document.getElementById('contact');
    if (el) {
      const topOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleWhatsAppClick = () => {
    const url = whatsAppUrl || 'https://wa.me/919724326314?text=Hello%20Coggnisphere%20team';
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Repeated marquee text string for seamless infinite loop
  const marqueeText = Array(4).fill(FOOTER_CONTENT.marquee).join('');

  return (
    <footer ref={footerRef} aria-label="Footer" className="site-footer relative bg-bg pt-20 pb-12 overflow-hidden border-t border-stroke/50 z-10">
      {/* 1. Background HLS Video (Flipped vertically using scale-y-[-1], dark overlay) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        <ShaderBackground className="theme-adisyon-shader absolute inset-0 h-full w-full" />
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => setVideoReady(true)}
          className={`absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1] transition-opacity duration-700 ${
            videoReady ? 'opacity-75' : 'opacity-0'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/62 to-black/75" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-bg to-transparent" />
      </div>

      {/* 2. Continuous GSAP Large Marquee */}
      <div className="relative z-10 w-full overflow-hidden py-6 pointer-events-none select-none" aria-hidden="true">
        <div ref={marqueeTrackRef} className="flex whitespace-nowrap will-change-transform">
          <span className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-[0.2em] text-white/20 px-4">
            {marqueeText}
          </span>
          <span className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-[0.2em] text-white/20 px-4">
            {marqueeText}
          </span>
        </div>
      </div>

      {/* 3. Large Centered CTA Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center my-10 md:my-14">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-cyan-400">
            {FOOTER_CONTENT.eyebrow}
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-white leading-[1.08] tracking-tight">
          {FOOTER_CONTENT.headingLine1}
          <span className="font-display italic font-normal text-cyan-300">
            {FOOTER_CONTENT.headingLineHighlight}
          </span>
          {FOOTER_CONTENT.headingLine2}
        </h2>

        {/* Supporting Description */}
        <p className="max-w-xl mx-auto text-sm md:text-base text-slate-300 font-normal mt-5 leading-relaxed">
          {FOOTER_CONTENT.description}
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleBookConsultation}
            className="w-full sm:w-auto rounded-full accent-gradient px-8 py-4 text-sm font-semibold text-[#071014] flex items-center justify-center gap-2 cursor-pointer shadow-xl hover:scale-[1.03] active:scale-[0.97] transition-all"
          >
            <span>{FOOTER_CONTENT.primaryCta}</span>
            <ArrowRight size={18} />
          </button>

          <button
            type="button"
            onClick={handleWhatsAppClick}
            className="w-full sm:w-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 px-6 py-4 text-sm font-semibold text-emerald-400 flex items-center justify-center gap-2 cursor-pointer hover:bg-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <MessageSquare size={16} />
            <span>Chat on WhatsApp</span>
          </button>
        </div>
      </div>

      {/* 4. Compact Footer Bar */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 pt-8 mt-12 border-t border-white/15">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left Side: WhatsApp Only */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleWhatsAppClick}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface/80 border border-white/15 text-xs font-semibold text-emerald-400 hover:bg-surface hover:border-emerald-400/40 transition-all cursor-pointer"
              aria-label="Chat with our team on WhatsApp"
            >
              <MessageSquare size={14} className="shrink-0" />
              <span>{FOOTER_CONTENT.whatsappLabel}</span>
              <span className="text-[11px] font-normal text-slate-400">({FOOTER_CONTENT.whatsappSublabel})</span>
              <ArrowUpRight size={13} className="shrink-0" />
            </button>
          </div>

          {/* Right Side: Availability Status with Pulsing Aqua Dot */}
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface/80 border border-white/15 text-xs font-medium text-slate-200 text-center sm:text-right">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0" />
            <span>{FOOTER_CONTENT.availability}</span>
          </div>
        </div>

        {/* 5. Bottom Copyright & Minimal Policy Links */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-normal">
          <div>{FOOTER_CONTENT.copyright}</div>

          <div className="flex items-center gap-4">
            {FOOTER_CONTENT.links.map((link) => (
              <a
                key={link.label}
                href={link.target}
                className="hover:text-cyan-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
