"use client";
import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import { FaArrowLeft, FaArrowRight, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";

export interface Testimonial {
  quote: string;
  name: string;
  designation: string;
  src: string;
  socialLinks?: {
    linkedin?: string;
    x?: string;
  };
}
export interface Colors {
  name?: string;
  designation?: string;
  testimony?: string;
  arrowBackground?: string;
  arrowForeground?: string;
  arrowHoverBackground?: string;
}
export interface FontSizes {
  name?: string;
  designation?: string;
  quote?: string;
}
export interface CircularTestimonialsProps {
  testimonials: Testimonial[];
  autoplay?: boolean;
  colors?: Colors;
  fontSizes?: FontSizes;
  className?: string;
  onViewDetails?: (index: number) => void;
}

function calculateGap(width: number) {
  const minWidth = 640;
  const maxWidth = 1456;
  const minGap = 24;
  const maxGap = 86;
  if (width <= 480) return 16;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth)
    return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export const CircularTestimonials: React.FC<CircularTestimonialsProps> = ({
  testimonials,
  autoplay = true,
  colors = {},
  fontSizes = {},
  className = "",
  onViewDetails,
}) => {
  // Color & font config
  const colorName = colors.name ?? "#ffffff";
  const colorDesignation = colors.designation ?? "#38bdf8";
  const colorTestimony = colors.testimony ?? "#e2e8f0";
  const colorArrowBg = colors.arrowBackground ?? "#0f172a";
  const colorArrowFg = colors.arrowForeground ?? "#00f0ff";
  const colorArrowHoverBg = colors.arrowHoverBackground ?? "#0284c7";
  const fontSizeName = fontSizes.name ?? "1.75rem";
  const fontSizeDesignation = fontSizes.designation ?? "0.95rem";
  const fontSizeQuote = fontSizes.quote ?? "1.125rem";

  // State
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPrev, setHoverPrev] = useState(false);
  const [hoverNext, setHoverNext] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1200);

  const imageContainerRef = useRef<HTMLDivElement>(null);
  const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const testimonialsLength = useMemo(() => testimonials.length, [testimonials]);
  const activeTestimonial = useMemo(
    () => testimonials[activeIndex] || testimonials[0],
    [activeIndex, testimonials]
  );

  // Responsive gap calculation
  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Autoplay
  useEffect(() => {
    if (autoplay && testimonialsLength > 0) {
      autoplayIntervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonialsLength);
      }, 4000);
    }
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [autoplay, testimonialsLength]);

  // Navigation handlers
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonialsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [testimonialsLength]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonialsLength) % testimonialsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [testimonialsLength]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handlePrev, handleNext]);

  // Compute transforms for each image (3D circular stack: left, center, right)
  function getImageStyle(index: number): React.CSSProperties {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.7;
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + testimonialsLength) % testimonialsLength === index;
    const isRight = (activeIndex + 1) % testimonialsLength === index;

    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(0px) translateY(0px) scale(1) rotateY(0deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 0.85,
        pointerEvents: "auto",
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 0.85,
        pointerEvents: "auto",
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: "none",
      transform: `scale(0.7)`,
      transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
    };
  }

  // Framer Motion variants for quote
  const quoteVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <div className={`w-full max-w-5xl mx-auto p-4 sm:p-8 overflow-hidden ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center overflow-hidden">
        {/* 3D Image Stack */}
        <div
          className="relative w-full h-80 sm:h-[26rem] [perspective:1000px] flex items-center justify-center"
          ref={imageContainerRef}
        >
          {testimonials.map((testimonial, index) => (
            <img
              key={`${testimonial.name}-${index}`}
              src={testimonial.src}
              alt={testimonial.name}
              className="absolute inset-0 w-full h-full object-cover object-center rounded-3xl border border-cyan-500/30 shadow-[0_10px_35px_rgba(0,0,0,0.6)] cursor-pointer"
              data-index={index}
              style={getImageStyle(index)}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between min-h-[18rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={quoteVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="space-y-4"
            >
              <div>
                <h3
                  className="font-bold text-white tracking-tight"
                  style={{ color: colorName, fontSize: fontSizeName }}
                >
                  {activeTestimonial.name}
                </h3>
                <p
                  className="font-mono text-cyan-400 uppercase text-sm tracking-wider mt-1"
                  style={{ color: colorDesignation, fontSize: fontSizeDesignation }}
                >
                  {activeTestimonial.designation}
                </p>
              </div>

              <motion.p
                className="leading-relaxed font-light text-slate-200"
                style={{ color: colorTestimony, fontSize: fontSizeQuote }}
              >
                {activeTestimonial.quote.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{
                      filter: "blur(10px)",
                      opacity: 0,
                      y: 5,
                    }}
                    animate={{
                      filter: "blur(0px)",
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.22,
                      ease: "easeInOut",
                      delay: 0.025 * i,
                    }}
                    style={{ display: "inline-block" }}
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
              </motion.p>

              {activeTestimonial.socialLinks && (
                <div className="flex items-center gap-2 pt-2" aria-label={`${activeTestimonial.name} social links`}>
                  {activeTestimonial.socialLinks.linkedin && (
                    <a
                      href={activeTestimonial.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Find ${activeTestimonial.name} on LinkedIn`}
                      title={`Find ${activeTestimonial.name} on LinkedIn`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/25 bg-[#071220] text-cyan-300 transition-all hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-cyan-400 hover:text-[#071014]"
                    >
                      <FaLinkedinIn size={16} />
                    </a>
                  )}
                  {activeTestimonial.socialLinks.x && (
                    <a
                      href={activeTestimonial.socialLinks.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Find ${activeTestimonial.name} on X`}
                      title={`Find ${activeTestimonial.name} on X`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#071220] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-white/40 hover:bg-white hover:text-[#071014]"
                    >
                      <FaXTwitter size={15} />
                    </a>
                  )}
                  <span className="ml-1 text-[10px] uppercase tracking-[0.14em] text-slate-500">
                    Professional profiles
                  </span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls & View Details */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <div className="flex items-center gap-3">
              <button
                className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 border border-cyan-500/30 hover:scale-105 active:scale-95"
                onClick={handlePrev}
                style={{
                  backgroundColor: hoverPrev ? colorArrowHoverBg : colorArrowBg,
                }}
                onMouseEnter={() => setHoverPrev(true)}
                onMouseLeave={() => setHoverPrev(false)}
                aria-label="Previous trainer"
              >
                <FaArrowLeft size={18} color={colorArrowFg} />
              </button>
              <button
                className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 border border-cyan-500/30 hover:scale-105 active:scale-95"
                onClick={handleNext}
                style={{
                  backgroundColor: hoverNext ? colorArrowHoverBg : colorArrowBg,
                }}
                onMouseEnter={() => setHoverNext(true)}
                onMouseLeave={() => setHoverNext(false)}
                aria-label="Next trainer"
              >
                <FaArrowRight size={18} color={colorArrowFg} />
              </button>
            </div>

            {onViewDetails && (
              <button
                type="button"
                onClick={() => onViewDetails(activeIndex)}
                className="inline-flex items-center gap-2 rounded-full bg-cyan-950/80 border border-cyan-400/40 px-4 py-2.5 text-xs font-semibold text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)] transition hover:bg-cyan-900/60 hover:border-cyan-400 hover:text-white hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>View Full Credentials & Tracks</span>
                <span>→</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CircularTestimonials;
