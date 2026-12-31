import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Award,
  CheckCircle2,
  Users,
  Building,
  GraduationCap,
  Calendar,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export interface TrainerDetailItem {
  id: string;
  name: string;
  designation: string;
  expertise: string;
  profile: string;
  image: string;
  experienceYears?: string;
  studentsTrained?: string;
  topClients?: string[];
  coreTracks?: string[];
  targetAudience?: string[];
  certifications?: string[];
}

interface TrainerDetailsModalProps {
  trainer: TrainerDetailItem | null;
  onClose: () => void;
  onEnquire: (trainerName: string) => void;
}

export const TrainerDetailsModal: React.FC<TrainerDetailsModalProps> = ({
  trainer,
  onClose,
  onEnquire,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (trainer) {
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
  }, [trainer]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && trainer) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [trainer, onClose]);

  if (!trainer) return null;

  const linkedinUrl = `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(trainer.name)}`;
  const xUrl = `https://x.com/search?q=${encodeURIComponent(`"${trainer.name}"`)}&src=typed_query&f=user`;

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trainer-modal-title"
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
        {/* Glow background */}
        <div className="pointer-events-none absolute -top-32 -right-32 h-64 w-64 rounded-full bg-cyan-500/15 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-blue-600/15 blur-[90px]" />

        {/* Modal Header */}
        <div className="z-20 flex shrink-0 items-center justify-between border-b border-white/10 bg-[#08101a]/95 px-6 py-4.5 sm:px-8 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
            <span className="text-xs uppercase tracking-widest text-cyan-300 font-semibold">
              Trainer Profile & Faculty
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
            aria-label="Close trainer modal"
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
          {/* Trainer Hero Card */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <div className="relative shrink-0">
              <img
                src={trainer.image}
                alt={trainer.name}
                className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl border-2 border-cyan-400/40 object-cover shadow-[0_0_20px_rgba(6,182,212,0.25)]"
              />
              <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#08101a] border border-cyan-400/50 text-cyan-400">
                <Award size={16} />
              </div>
            </div>

            <div className="space-y-2 min-w-0 flex-1">
              <h2 id="trainer-modal-title" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {trainer.name}
              </h2>
              <p className="text-sm sm:text-base font-medium text-cyan-300">
                {trainer.designation}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="rounded-full bg-cyan-950/70 border border-cyan-500/30 px-3 py-1 text-xs font-semibold text-cyan-300">
                  {trainer.expertise}
                </span>
                {trainer.experienceYears && (
                  <span className="rounded-full bg-amber-500/10 border border-amber-400/30 px-3 py-1 text-xs font-semibold text-amber-300">
                    ⚡ {trainer.experienceYears}
                  </span>
                )}
                {trainer.studentsTrained && (
                  <span className="rounded-full bg-emerald-500/10 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                    👥 {trainer.studentsTrained}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Full Narrative Biography */}
          <div className="space-y-2">
            <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-400">
              Professional Background & Expertise
            </h3>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
              {trainer.profile}
            </p>
          </div>

          {/* Core Programs Conducted */}
          {trainer.coreTracks && trainer.coreTracks.length > 0 && (
            <div className="p-5 sm:p-6 rounded-2xl bg-[#060e17] border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-cyan-400">
                <CheckCircle2 size={18} />
                <h3 className="text-xs uppercase tracking-wider font-semibold text-white">
                  Core Training Programs & Tracks Conducted
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {trainer.coreTracks.map((track, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                    <span>{track}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Top Corporate Clients & Target Audience (2 columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Top Enterprise Clients */}
            {trainer.topClients && trainer.topClients.length > 0 && (
              <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-amber-400">
                  <Building size={16} />
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-white">
                    Past Corporate Clients & Brands
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trainer.topClients.map((client, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-200 font-medium"
                    >
                      {client}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Target Audience / Teams */}
            {trainer.targetAudience && trainer.targetAudience.length > 0 && (
              <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-indigo-400">
                  <Users size={16} />
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-white">
                    Target Departments & Teams
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trainer.targetAudience.map((team, i) => (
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

          {/* Social Profiles */}
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400 font-medium">Connect & Verify:</span>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-950/40 px-3 py-1 text-xs text-cyan-300 hover:bg-cyan-900/60 transition"
              >
                <FaLinkedinIn size={12} />
                <span>LinkedIn Search</span>
              </a>
              <a
                href={xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300 hover:bg-white/10 transition"
              >
                <FaXTwitter size={11} />
                <span>X Profile</span>
              </a>
            </div>
          </div>
        </div>

        {/* Fixed Footer with Action CTA */}
        <div className="shrink-0 relative z-20 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 bg-[#060e17] px-6 py-4 sm:px-8 shadow-[0_-10px_30px_rgba(0,0,0,0.6)]">
          <div className="text-xs text-slate-400 hidden sm:block">
            Custom workshops tailored directly to your team size & requirements.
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
                onEnquire(trainer.name);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-xs font-bold text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] transition hover:shadow-[0_0_35px_rgba(6,182,212,0.65)] hover:brightness-110 active:scale-95 cursor-pointer"
            >
              <Calendar size={14} />
              <span>Book Session with {trainer.name.split(' ')[0]}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default TrainerDetailsModal;
