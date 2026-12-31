import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2, Users, Calendar, Clock, Award, ArrowRight } from 'lucide-react';
import { ServiceDetail } from '../data/content';

interface ServiceDetailsModalProps {
  service: ServiceDetail | null;
  onClose: () => void;
  onEnquire: (dropdownValue: string) => void;
}

export const ServiceDetailsModal: React.FC<ServiceDetailsModalProps> = ({
  service,
  onClose,
  onEnquire,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (service) {
      const previousBodyOverflow = document.body.style.overflow;
      const previousHtmlOverflow = document.documentElement.style.overflow;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      // Focus modal close button or container
      modalRef.current?.focus();

      return () => {
        document.body.style.overflow = previousBodyOverflow;
        document.documentElement.style.overflow = previousHtmlOverflow;
      };
    }
  }, [service]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && service) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative z-10 flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-surface text-text-primary shadow-2xl focus:outline-none animate-role-fade-in"
      >
        {/* Modal Header */}
        <div className="z-20 flex shrink-0 items-center justify-between border-b border-stroke bg-surface/95 px-6 py-5 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
            <span className="text-xs uppercase tracking-widest text-muted font-medium">
              Service Details
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-bg border border-stroke text-muted hover:text-text-primary hover:bg-stroke/60 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
            aria-label="Close details modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content: the only scrollable area; Lenis must ignore it. */}
        <div
          className="min-h-0 flex-1 touch-pan-y space-y-8 overflow-y-auto overscroll-contain p-6 [scrollbar-gutter:stable] md:p-10"
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
        >
          {/* Banner & Title */}
          <div className="space-y-4">
            <h2 id="modal-title" className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight">
              {service.name}
            </h2>
            <p className="text-base md:text-lg text-muted leading-relaxed font-normal">
              {service.completeDescription}
            </p>
          </div>

          {/* Topics Covered */}
          <div className="p-6 rounded-2xl bg-bg/70 border border-stroke space-y-4">
            <div className="flex items-center gap-2 text-cyan-400">
              <CheckCircle2 size={20} />
              <h3 className="text-base font-semibold text-text-primary uppercase tracking-wider text-xs">
                Topics Covered
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {service.topicsCovered.map((topic, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Grid: Who Should Attend & Formats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Who Should Attend */}
            <div className="p-6 rounded-2xl bg-bg/50 border border-stroke space-y-4">
              <div className="flex items-center gap-2 text-indigo-400">
                <Users size={18} />
                <h3 className="text-xs uppercase tracking-wider font-semibold text-text-primary">
                  Who Should Attend
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.whoShouldAttend.map((attendee, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-xl bg-surface border border-stroke text-xs text-text-primary font-medium"
                  >
                    {attendee}
                  </span>
                ))}
              </div>
            </div>

            {/* Available Formats */}
            <div className="p-6 rounded-2xl bg-bg/50 border border-stroke space-y-4">
              <div className="flex items-center gap-2 text-emerald-400">
                <Calendar size={18} />
                <h3 className="text-xs uppercase tracking-wider font-semibold text-text-primary">
                  Available Formats
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-muted">
                {service.availableFormats.map((fmt, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>{fmt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Business Benefits & Duration */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Benefits (2 cols) */}
            <div className="md:col-span-2 p-6 rounded-2xl bg-bg/50 border border-stroke space-y-4">
              <div className="flex items-center gap-2 text-amber-400">
                <Award size={18} />
                <h3 className="text-xs uppercase tracking-wider font-semibold text-text-primary">
                  Business Benefits
                </h3>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-muted">
                {service.businessBenefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Duration */}
            <div className="p-6 rounded-2xl bg-bg/50 border border-stroke flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-sky-400 mb-2">
                  <Clock size={18} />
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-text-primary">
                    Duration
                  </h3>
                </div>
                <p className="text-xs text-muted capitalize leading-relaxed">
                  {service.duration}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-stroke/60 text-[11px] text-muted/70">
                Fully customizable for your organization.
              </div>
            </div>
          </div>

          {/* Modal Action CTA */}
          <div className="pt-4 border-t border-stroke flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted">
              Ready to upskill your team or automate workflows? Request a customized proposal today.
            </p>

            <button
              onClick={() => onEnquire(service.dropdownValue)}
              className="w-full sm:w-auto px-8 py-4 rounded-full accent-gradient text-[#071014] font-semibold text-sm hover:scale-[1.02] active:scale-[0.98] transition-transform cursor-pointer shadow-lg flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>{service.ctaText}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
