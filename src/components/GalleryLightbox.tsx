import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Calendar,
  ArrowRight,
} from 'lucide-react';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  url: string;
  alt: string;
  objectPosition?: string;
}

interface GalleryLightboxProps {
  images: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex?: (index: number) => void;
  onEnquire?: (workshopTitle: string) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
  onEnquire,
}) => {
  useEffect(() => {
    if (currentIndex !== null) {
      const prevBody = document.body.style.overflow;
      const prevHtml = document.documentElement.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      return () => {
        document.body.style.overflow = prevBody;
        document.documentElement.style.overflow = prevHtml;
      };
    }
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, onClose, onPrev, onNext]);

  if (currentIndex === null || !images[currentIndex]) return null;

  const currentImage = images[currentIndex];

  const handleEnquireClick = () => {
    onClose();
    if (onEnquire) {
      onEnquire(currentImage.title);
    } else {
      const el = document.getElementById('contact');
      if (el) {
        const topOffset = 90;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - topOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        const messageBox = document.querySelector('textarea[name="message"]') as HTMLTextAreaElement | null;
        if (messageBox) {
          messageBox.value = `Hello Coggnisphere team, I would like to enquire about the "${currentImage.title}" workshop format.`;
          messageBox.focus();
        }
      }
    }
  };

  const lightboxContent = (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      {/* Deep Solid Dark Backdrop */}
      <div
        className="fixed inset-0 bg-black/92 backdrop-blur-2xl transition-opacity duration-300 animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Ambient Glows */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-80 w-80 rounded-full bg-cyan-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-600/15 blur-[120px]" />

      {/* Main Cinematic Card Container */}
      <div
        className="relative z-10 flex flex-col w-full max-w-5xl max-h-[92dvh] overflow-hidden rounded-3xl border border-cyan-500/30 bg-[#07111c] text-slate-100 shadow-[0_30px_100px_rgba(0,0,0,0.95)] backdrop-blur-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="shrink-0 flex items-center justify-between px-5 py-3.5 sm:px-7 sm:py-4 border-b border-white/10 bg-[#060e17]/95 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-xs font-semibold text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.2)]">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>{currentImage.category}</span>
            </span>

            <span className="text-xs font-mono font-medium text-slate-400">
              {currentIndex + 1} <span className="text-slate-600">/</span> {images.length}
            </span>
          </div>

          {/* Keyboard hints & Close */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
              <kbd className="px-2 py-0.5 rounded bg-white/10 border border-white/15 text-slate-300">←</kbd>
              <kbd className="px-2 py-0.5 rounded bg-white/10 border border-white/15 text-slate-300">→</kbd>
              <span className="text-slate-500">Navigate</span>
              <kbd className="ml-2 px-2 py-0.5 rounded bg-white/10 border border-white/15 text-slate-300">Esc</kbd>
              <span className="text-slate-500">Close</span>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/15 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
              aria-label="Close Lightbox"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Cinematic Stage Area */}
        <div className="relative flex-1 min-h-[300px] sm:min-h-[420px] md:min-h-[480px] max-h-[64vh] flex items-center justify-center overflow-hidden bg-[#03070d] p-3 sm:p-5">
          {/* Ambient Blurred Background from Current Image */}
          <img
            key={`blur-${currentImage.url}`}
            src={currentImage.url}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover filter blur-3xl scale-125 opacity-30 pointer-events-none transition-opacity duration-700"
          />

          {/* Vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-transparent to-[#07111c]/60 pointer-events-none" />

          {/* Main High-Res Photo */}
          <img
            key={`main-${currentImage.url}`}
            src={currentImage.url}
            alt={currentImage.alt}
            className="relative z-10 max-h-[58vh] w-auto max-w-full object-contain rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.8)] border border-white/10 transition-all duration-300 animate-in fade-in zoom-in-95"
          />

          {/* Floating Navigation Controls */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onPrev();
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#07111c]/85 border border-cyan-500/40 text-cyan-300 flex items-center justify-center cursor-pointer hover:bg-cyan-500 hover:text-[#07111c] hover:scale-110 active:scale-95 transition-all shadow-[0_0_25px_rgba(0,0,0,0.85)] backdrop-blur-md"
                aria-label="Previous Workshop Photo"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#07111c]/85 border border-cyan-500/40 text-cyan-300 flex items-center justify-center cursor-pointer hover:bg-cyan-500 hover:text-[#07111c] hover:scale-110 active:scale-95 transition-all shadow-[0_0_25px_rgba(0,0,0,0.85)] backdrop-blur-md"
                aria-label="Next Workshop Photo"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        {/* Integrated Glass Details & Action Panel */}
        <div
          className="shrink-0 px-6 py-4.5 sm:px-8 sm:py-5 bg-[#060e17]/95 border-t border-white/10 backdrop-blur-xl"
          data-lenis-prevent
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0 flex-1">
              <h3 id="lightbox-title" className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {currentImage.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                {currentImage.caption}
              </p>
            </div>

            {/* Inquire Action Button */}
            <div className="shrink-0 flex items-center">
              <button
                onClick={handleEnquireClick}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(6,182,212,0.35)] transition hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] hover:brightness-110 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <Calendar size={13} />
                <span>Enquire About Workshop</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(lightboxContent, document.body);
};

export default GalleryLightbox;
