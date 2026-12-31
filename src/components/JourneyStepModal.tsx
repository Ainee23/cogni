import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Milestone,
  CheckCircle2,
  Users,
  Clock,
  Sparkles,
  Package,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

export interface JourneyStepDetailItem {
  step: string;
  title: string;
  summary: string;
  details: string[];
  methodology?: string;
  deliverables?: string[];
  targetTeams?: string[];
  durationEstimate?: string;
  expectedOutcome?: string;
}

interface JourneyStepModalProps {
  stepItem: JourneyStepDetailItem | null;
  onClose: () => void;
  onEnquire: (stepTitle: string) => void;
}

export const JourneyStepModal: React.FC<JourneyStepModalProps> = ({
  stepItem,
  onClose,
  onEnquire,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (stepItem) {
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
  }, [stepItem]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && stepItem) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stepItem, onClose]);

  if (!stepItem) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="journey-modal-title"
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
        {/* Ambient glow */}
        <div className="pointer-events-none absolute -top-32 -right-32 h-64 w-64 rounded-full bg-cyan-500/15 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-blue-600/15 blur-[90px]" />

        {/* Modal Header */}
        <div className="z-20 flex shrink-0 items-center justify-between border-b border-white/10 bg-[#08101a]/95 px-6 py-4.5 sm:px-8 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-[11px] font-bold text-cyan-300 border border-cyan-400/40">
              {stepItem.step}
            </span>
            <span className="text-xs uppercase tracking-widest text-cyan-300 font-semibold">
              Training Stage · Process Architecture
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
            aria-label="Close stage modal"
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
          {/* Header & Summary */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-sm font-mono font-bold text-cyan-400">STAGE {stepItem.step}</span>
              {stepItem.durationEstimate && (
                <span className="rounded-full bg-white/5 border border-white/10 px-3 py-0.5 text-xs text-slate-300 flex items-center gap-1">
                  <Clock size={12} className="text-cyan-400" />
                  {stepItem.durationEstimate}
                </span>
              )}
            </div>

            <h2 id="journey-modal-title" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              {stepItem.title}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              {stepItem.summary}
            </p>
          </div>

          {/* Methodology Card */}
          {stepItem.methodology && (
            <div className="p-4 sm:p-5 rounded-2xl bg-cyan-950/30 border border-cyan-500/20 text-xs sm:text-sm text-cyan-200/90 flex items-start gap-3">
              <Sparkles size={18} className="text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-cyan-300 block mb-0.5 uppercase tracking-wider text-[11px]">Execution Methodology:</strong>
                <span>{stepItem.methodology}</span>
              </div>
            </div>
          )}

          {/* Step Activities & Tasks */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#060e17] border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-cyan-400">
              <CheckCircle2 size={18} />
              <h3 className="text-xs uppercase tracking-wider font-semibold text-white">
                Stage Execution Tasks & Topics
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {stepItem.details.map((detail, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables & Target Teams (2 columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Key Deliverables */}
            {stepItem.deliverables && stepItem.deliverables.length > 0 && (
              <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-amber-400">
                  <Package size={16} />
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-white">
                    Key Deliverables & Artifacts
                  </h3>
                </div>
                <div className="space-y-2">
                  {stepItem.deliverables.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <span className="text-amber-400">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Target Teams */}
            {stepItem.targetTeams && stepItem.targetTeams.length > 0 && (
              <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-indigo-400">
                  <Users size={16} />
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-white">
                    Involved Stakeholders & Teams
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {stepItem.targetTeams.map((team, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-xs text-cyan-200 font-medium"
                    >
                      {team}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Expected Outcome */}
          {stepItem.expectedOutcome && (
            <div className="p-4 sm:p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex items-start gap-3">
              <TrendingUp size={18} className="text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-emerald-300 block mb-0.5 uppercase tracking-wider text-[11px]">Expected Business Impact:</strong>
                <span className="text-xs sm:text-sm text-emerald-200/90">{stepItem.expectedOutcome}</span>
              </div>
            </div>
          )}
        </div>

        {/* Fixed Footer with Action CTA */}
        <div className="shrink-0 relative z-20 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 bg-[#060e17] px-6 py-4 sm:px-8 shadow-[0_-10px_30px_rgba(0,0,0,0.6)]">
          <div className="text-xs text-slate-400 hidden sm:block">
            Seamlessly integrated into every Coggnisphere corporate training engagement.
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
                onEnquire(`Training Journey Stage ${stepItem.step}: ${stepItem.title}`);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-xs font-bold text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] transition hover:shadow-[0_0_35px_rgba(6,182,212,0.65)] hover:brightness-110 active:scale-95 cursor-pointer"
            >
              <span>Consult on Stage {stepItem.step}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default JourneyStepModal;
