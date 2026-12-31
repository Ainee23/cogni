import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  CheckCircle2,
  Sparkles,
  Zap,
  Package,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export interface AdvantageDetailItem {
  id: string;
  title: string;
  description: string;
  icon?: string;
  deepDive?: string;
  keyBenefits?: string[];
  deliverables?: string[];
  impactMetric?: string;
}

interface AdvantageDetailsModalProps {
  advantage: AdvantageDetailItem | null;
  onClose: () => void;
  onEnquire: (advantageTitle: string) => void;
}

export const AdvantageDetailsModal: React.FC<AdvantageDetailsModalProps> = ({
  advantage,
  onClose,
  onEnquire,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (advantage) {
      const previousBodyOverflow = document.body.style.overflow;
      const previousHtmlOverflow = document.documentElement.style.overflow;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      modalRef.current?.focus();

      return () => {
        document.body.style.overflow = previousBodyOverflow;
        document.documentElement.style.overflow = previousHtmlOverflow;
      };
    }
  }, [advantage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && advantage) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [advantage, onClose]);

  if (!advantage) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="advantage-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative z-10 flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-cyan-500/25 bg-[#08101a] text-slate-100 shadow-[0_25px_80px_rgba(0,0,0,0.95)] backdrop-blur-2xl focus:outline-none animate-in zoom-in-95 duration-200"
      >
        {/* Glow ambient */}
        <div className="pointer-events-none absolute -top-32 -right-32 h-64 w-64 rounded-full bg-cyan-500/15 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-blue-600/15 blur-[90px]" />

        {/* Modal Header */}
        <div className="z-20 flex shrink-0 items-center justify-between border-b border-white/10 bg-[#08101a]/95 px-6 py-4.5 sm:px-8 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
            <span className="text-xs uppercase tracking-widest text-cyan-300 font-semibold">
              Strategic Advantage · Why Coggnisphere
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
            aria-label="Close advantage modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content - Scrollable */}
        <div
          className="min-h-0 flex-1 touch-pan-y space-y-6 overflow-y-auto overscroll-contain p-6 [scrollbar-gutter:stable] sm:p-8 md:p-10"
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          {/* Header & Overview */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {advantage.impactMetric && (
                <span className="rounded-full bg-amber-500/10 border border-amber-400/30 px-3 py-1 text-xs font-semibold text-amber-300">
                  {advantage.impactMetric}
                </span>
              )}
              <span className="rounded-full bg-cyan-950/70 border border-cyan-500/30 px-3 py-1 text-xs font-semibold text-cyan-300">
                ⭐ Verified Pillar
              </span>
            </div>

            <h2 id="advantage-modal-title" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              {advantage.title}
            </h2>

            <p className="text-base md:text-lg text-slate-200 leading-relaxed font-normal">
              {advantage.description}
            </p>
          </div>

          {/* Deep Dive Narrative */}
          {advantage.deepDive && (
            <div className="p-5 sm:p-6 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-slate-200 leading-relaxed flex items-start gap-3">
              <Sparkles size={20} className="text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-cyan-300 block mb-1 uppercase tracking-wider text-xs">The Coggnisphere Execution Standard:</strong>
                <span>{advantage.deepDive}</span>
              </div>
            </div>
          )}

          {/* Key Enterprise Benefits */}
          {advantage.keyBenefits && advantage.keyBenefits.length > 0 && (
            <div className="p-5 sm:p-6 rounded-2xl bg-[#060e17] border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-cyan-400">
                <CheckCircle2 size={18} />
                <h3 className="text-xs uppercase tracking-wider font-semibold text-white">
                  Key Enterprise Benefits & Capabilities
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {advantage.keyBenefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Deliverables & Quality Guarantee (2 columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Deliverables */}
            {advantage.deliverables && advantage.deliverables.length > 0 && (
              <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-amber-400">
                  <Package size={16} />
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-white">
                    Included Artifacts & Support
                  </h3>
                </div>
                <div className="space-y-2">
                  {advantage.deliverables.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <span className="text-amber-400">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quality Guarantee */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400">
                <ShieldCheck size={16} />
                <h3 className="text-xs uppercase tracking-wider font-semibold text-white">
                  Enterprise Commitment
                </h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Every program and consultation is customized to your exact team scale, ensuring immediate actionable ROI without disrupting active operational workflows.
              </p>
            </div>
          </div>
        </div>

        {/* Fixed Footer with Action CTA */}
        <div className="shrink-0 relative z-20 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 bg-[#060e17] px-6 py-4 sm:px-8 shadow-[0_-10px_30px_rgba(0,0,0,0.6)]">
          <div className="text-xs text-slate-400 hidden sm:block">
            Empowering modern businesses with intelligence installed.
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              Close
            </button>

            <button
              onClick={() => {
                onClose();
                onEnquire(`Advantage: ${advantage.title}`);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-xs font-bold text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] transition hover:shadow-[0_0_35px_rgba(6,182,212,0.65)] hover:brightness-110 active:scale-95 cursor-pointer"
            >
              <span>Consult on This Advantage</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AdvantageDetailsModal;
