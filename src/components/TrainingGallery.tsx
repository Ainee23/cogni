import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Sparkles } from 'lucide-react';
import { GALLERY_CONTENT } from '../data/content';
import { GalleryLightbox } from './GalleryLightbox';

interface MarqueeRowProps {
  images: typeof GALLERY_CONTENT.images;
  direction: 'left' | 'right';
  onSelectImage: (index: number) => void;
  startIndex: number;
}

const MarqueeRow: React.FC<MarqueeRowProps> = ({ images, direction, onSelectImage, startIndex }) => {
  // Duplicate array internally so there is zero empty space during infinite looping
  const duplicatedImages = [...images, ...images];

  return (
    <div className="marquee-row overflow-hidden whitespace-nowrap w-full py-1 select-none">
      <div
        className={`flex items-center gap-6 w-max ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        }`}
      >
        {duplicatedImages.map((img, idx) => {
          const originalIndex = startIndex + (idx % images.length);
          return (
            <div
              key={`${img.id}-${idx}`}
              onClick={() => onSelectImage(originalIndex)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectImage(originalIndex);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View ${img.title}`}
              className="training-card group relative inline-block w-[320px] sm:w-[420px] h-[230px] sm:h-[290px] rounded-[24px] overflow-hidden bg-[#081018] border border-white/15 cursor-pointer shrink-0 shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_16px_38px_rgba(0,0,0,0.38)]"
            >
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: (img as any).objectPosition || 'center 20%' }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Gradient Overlay - keeping faces at top/mid 100% visible */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05090e]/95 via-[#05090e]/25 via-40% to-transparent opacity-80 group-hover:opacity-90 transition-opacity pointer-events-none" />

              {/* Zoom Button */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 shadow-md backdrop-blur-md">
                <Maximize2 size={16} className="text-cyan-400" />
              </div>

              {/* Card Label */}
              <div className="absolute bottom-0 inset-x-0 p-5 space-y-1.5 transform group-hover:-translate-y-1 transition-transform">
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-[10px] uppercase tracking-widest font-semibold text-cyan-300 backdrop-blur-md">
                  {img.category}
                </span>
                <h3 className="text-base sm:text-lg font-light text-white line-clamp-1 group-hover:text-cyan-300 transition-colors">
                  {img.title}
                </h3>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const TrainingGallery: React.FC = () => {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      setIsVisible(entry?.isIntersecting ?? true);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handlePrev = () => {
    if (activeImageIndex === null) return;
    setActiveImageIndex((prev) => (prev! === 0 ? GALLERY_CONTENT.images.length - 1 : prev! - 1));
  };

  const handleNext = () => {
    if (activeImageIndex === null) return;
    setActiveImageIndex((prev) => (prev! === GALLERY_CONTENT.images.length - 1 ? 0 : prev! + 1));
  };

  const scrollToContact = (workshopTitle?: string) => {
    const el = document.getElementById('contact');
    if (el) {
      const topOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      if (workshopTitle) {
        const messageBox = document.querySelector('textarea[name="message"]') as HTMLTextAreaElement | null;
        if (messageBox) {
          messageBox.value = `Hello Coggnisphere team, I am interested in booking / consulting on the "${workshopTitle}" training workshop.`;
          messageBox.focus();
        }
      }
    }
  };

  // Divide 15 gallery images into two fluid marquee rows
  const row1Images = GALLERY_CONTENT.images.slice(0, 8);
  const row2Images = GALLERY_CONTENT.images.slice(8);

  return (
    <section ref={sectionRef} id="gallery" className="py-12 sm:py-16 lg:py-20 border-t border-white/10 bg-[#05090e] relative z-10 overflow-hidden h-auto">
      {/* Header Container */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 relative z-10 mb-8 sm:mb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-3"
        >
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400 px-4 py-2 rounded-full bg-cyan-950/40 border border-cyan-400/30 shadow-[0_0_10px_rgba(19,230,208,0.05)]">
            <Sparkles size={14} className="text-cyan-400 shrink-0 animate-pulse" />
            <span>Corporate Workshop Gallery</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.08] text-white tracking-tight">
            {GALLERY_CONTENT.heading}
          </h2>

          <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed font-normal">
            {GALLERY_CONTENT.description}
          </p>
        </motion.div>
      </div>

      {/* Dual Row Marquee Container sizing directly to content */}
      <div className={`relative w-full h-auto overflow-hidden flex flex-col gap-6 ${isVisible ? '' : 'marquee-paused'}`}>
        {/* Left & Right Edge Vignettes */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#05090e] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#05090e] to-transparent z-20" />

        {/* Top Marquee Row (Right to Left) */}
        <MarqueeRow
          images={row1Images}
          direction="left"
          startIndex={0}
          onSelectImage={(idx) => setActiveImageIndex(idx)}
        />

        {/* Bottom Marquee Row (Left to Right) */}
        <MarqueeRow
          images={row2Images}
          direction="right"
          startIndex={8}
          onSelectImage={(idx) => setActiveImageIndex(idx)}
        />
      </div>

      {/* Interactive Lightbox Modal */}
      <GalleryLightbox
        images={GALLERY_CONTENT.images}
        currentIndex={activeImageIndex}
        onClose={() => setActiveImageIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelectIndex={(idx) => setActiveImageIndex(idx)}
        onEnquire={scrollToContact}
      />
    </section>
  );
};

export default TrainingGallery;
