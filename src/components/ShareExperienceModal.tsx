import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Star,
  Upload,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  User,
  Building2,
  Briefcase,
  MapPin,
  Trash2,
  ShieldCheck,
  Eye,
} from 'lucide-react';

export interface TestimonialItem {
  id: string;
  clientName: string;
  designation?: string;
  companyName: string;
  rating: number;
  feedback?: string;
  avatar: string;
  service?: string;
  outcomeMetric?: string;
  verified?: boolean;
  location?: string;
  date?: string;
}

interface ShareExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (testimonial: TestimonialItem) => void;
}

export const PRESET_AVATARS = [
  { id: 'p1', label: 'Management', role: 'Executive Leadership', url: '/departments/department-management-india.webp' },
  { id: 'p2', label: 'Sales & Growth', role: 'Revenue Team', url: '/departments/department-sales-india.webp' },
  { id: 'p3', label: 'HR & People', role: 'Human Resources', url: '/departments/department-hr-india.webp' },
  { id: 'p4', label: 'Operations & Admin', role: 'Operations Lead', url: '/departments/department-administration-india.webp' },
  { id: 'p5', label: 'Support & Ops', role: 'Customer Success', url: '/departments/department-support-india.webp' },
  { id: 'p6', label: 'Marketing', role: 'Growth Marketing', url: '/departments/department-marketing-india.webp' },
];

export const SERVICE_OPTIONS = [
  'AI Training for Employees',
  'Business Automation',
  'Sales & Negotiation Training',
  'Power BI & Advanced Excel',
  'Corporate Mental Wellness',
  'Custom Digital Solutions',
  'Executive Consultation',
];

const RATING_LABELS: Record<number, string> = {
  1: '1.0 · Needs Improvement',
  2: '2.0 · Fair Experience',
  3: '3.0 · Good & Helpful',
  4: '4.0 · Very Good Solution',
  5: '5.0 · Exceptional & Highly Recommended',
};

export const ShareExperienceModal: React.FC<ShareExperienceModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [clientName, setClientName] = useState('');
  const [designation, setDesignation] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [selectedAvatar, setSelectedAvatar] = useState<string>(PRESET_AVATARS[0].url);
  const [customAvatar, setCustomAvatar] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const [errors, setErrors] = useState<{
    clientName?: string;
    companyName?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  // Lock body & html scroll when open and focus modal
  useEffect(() => {
    if (isOpen) {
      const prevBody = document.body.style.overflow;
      const prevHtml = document.documentElement.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      modalRef.current?.focus();

      return () => {
        document.body.style.overflow = prevBody;
        document.documentElement.style.overflow = prevHtml;
      };
    }
  }, [isOpen]);

  // Reset form when reopened
  useEffect(() => {
    if (isOpen) {
      setIsSuccess(false);
      setIsSubmitting(false);
      setErrors({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (PNG, JPG, WebP).');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      alert('Image size exceeds 3MB limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomAvatar(reader.result);
        setSelectedAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveCustomAvatar = () => {
    setCustomAvatar(null);
    setSelectedAvatar(PRESET_AVATARS[0].url);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!clientName.trim()) {
      newErrors.clientName = 'Your name is required';
    } else if (clientName.trim().length < 2) {
      newErrors.clientName = 'Name must be at least 2 characters';
    }

    if (!companyName.trim()) {
      newErrors.companyName = 'Company or Organization name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const newTestimonial: TestimonialItem = {
      id: `client-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      clientName: clientName.trim(),
      designation: designation.trim() || undefined,
      companyName: companyName.trim(),
      location: location.trim() || undefined,
      service,
      verified: true,
      rating,
      avatar: selectedAvatar,
      date: new Date().toISOString(),
    };

    setTimeout(() => {
      onSubmit(newTestimonial);
      setIsSubmitting(false);
      setIsSuccess(true);

      // Auto close after showing success animation
      setTimeout(() => {
        onClose();
        // Reset form
        setClientName('');
        setDesignation('');
        setCompanyName('');
        setLocation('');
        setRating(5);
        setCustomAvatar(null);
        setSelectedAvatar(PRESET_AVATARS[0].url);
        setShowPreview(false);
      }, 1600);
    }, 450);
  };

  const activeRating = hoverRating !== null ? hoverRating : rating;

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden p-3 sm:p-6 md:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
        onClick={() => !isSubmitting && onClose()}
        aria-hidden="true"
      />

      {/* Modal Card with strict flex layout: Header, Scrollable Body, Fixed Footer */}
      <div
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative z-10 flex flex-col max-h-[88dvh] sm:max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-cyan-500/25 bg-[#08101a] text-slate-100 shadow-[0_25px_80px_rgba(0,0,0,0.95)] backdrop-blur-2xl animate-in zoom-in-95 duration-200 focus:outline-none"
      >
        {/* Glow ambient background */}
        <div className="pointer-events-none absolute -top-32 -right-32 h-64 w-64 rounded-full bg-cyan-500/15 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-blue-600/15 blur-[90px]" />

        {/* 1. FIXED HEADER */}
        <div className="shrink-0 relative z-20 flex items-center justify-between border-b border-white/10 bg-[#08101a]/95 px-6 py-4.5 sm:px-8 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.25)]">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 id="modal-title" className="text-lg font-semibold text-white sm:text-xl">
                Share Your Experience
              </h3>
              <p className="text-xs text-slate-400">
                Feature in our verified corporate client carousel
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPreview((prev) => !prev)}
              className={`hidden sm:flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                showPreview
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              <Eye size={13} />
              <span>{showPreview ? 'Hide Preview' : 'Live Preview'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Success View */}
        {isSuccess ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center sm:px-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-[0_0_35px_rgba(16,185,129,0.3)] animate-in zoom-in-50 duration-300">
              <CheckCircle2 size={36} />
            </div>
            <h4 className="mt-5 text-2xl font-bold text-white">Thank You, {clientName.split(' ')[0]}!</h4>
            <p className="mt-2 max-w-sm text-sm text-slate-300">
              Your feedback is now live in our client testimonials carousel. We deeply appreciate your partnership and trust in Coggnisphere!
            </p>
          </div>
        ) : (
          <>
            {/* 2. SCROLLABLE FORM BODY */}
            <form
              id="testimonial-form"
              onSubmit={handleSubmit}
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y [scrollbar-gutter:stable] px-6 py-6 sm:px-8 space-y-5"
            >
              {/* Optional Live Preview Card */}
              {showPreview && (
                <div className="rounded-2xl border border-cyan-500/40 bg-[#07111b]/95 p-5 shadow-[0_0_30px_rgba(6,182,212,0.15)] animate-in fade-in duration-200">
                  <div className="flex items-center justify-between text-xs text-cyan-400 font-semibold mb-3">
                    <span className="flex items-center gap-1.5">
                      <Eye size={14} /> LIVE CAROUSEL PREVIEW
                    </span>
                    {service && <span className="rounded-full bg-cyan-950/60 border border-cyan-500/30 px-2.5 py-0.5 text-[11px] text-cyan-300">{service}</span>}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-300">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          size={14}
                          fill={idx < rating ? 'currentColor' : 'none'}
                          className={idx < rating ? 'text-amber-300' : 'text-slate-600'}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-amber-300">{rating}.0 / 5.0 Rating</span>
                  </div>

                  <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3">
                    <img
                      src={selectedAvatar}
                      alt=""
                      className="h-10 w-10 rounded-full border border-cyan-400/40 object-cover"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-white truncate">
                          {clientName.trim() || 'Client Name'}
                        </span>
                        <ShieldCheck size={13} className="text-cyan-400" title="Verified Client" />
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">
                        {designation.trim() ? (
                          <>
                            {designation.trim()} ·{' '}
                            <span className="text-cyan-300/90">{companyName.trim() || 'Organization'}</span>
                          </>
                        ) : (
                          <span className="text-cyan-300/90">{companyName.trim() || 'Organization'}</span>
                        )}
                        {location.trim() && ` · ${location.trim()}`}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 1. Service Trained or Automated */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-2">
                  Service / Program Completed *
                </label>
                <div className="relative">
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-white/10 bg-[#0b1622] px-3.5 py-2.5 text-xs sm:text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40 cursor-pointer"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0b1622] text-white py-1">
                        {opt}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* 2. Star Rating Selector */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-2">
                  Overall Experience Rating *
                </label>
                <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(null)}
                          className="group p-1 transition-transform hover:scale-115 focus:outline-none cursor-pointer"
                          aria-label={`${star} star`}
                        >
                          <Star
                            size={28}
                            className={`transition-colors duration-150 ${
                              star <= activeRating
                                ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                                : 'fill-none text-slate-600 group-hover:text-slate-500'
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
                      {activeRating}.0 / 5.0
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {RATING_LABELS[activeRating] || 'Select your star rating'}
                  </p>
                </div>
              </div>

              {/* 3. Avatar Selection / Upload */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-2">
                  Choose Avatar or Upload Photo
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  {/* Preset Avatars */}
                  {PRESET_AVATARS.map((preset) => {
                    const isSelected = selectedAvatar === preset.url && !customAvatar;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setSelectedAvatar(preset.url);
                          setCustomAvatar(null);
                        }}
                        title={`${preset.label} (${preset.role})`}
                        className={`relative h-12 w-12 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-cyan-400 ring-2 ring-cyan-400/40 scale-105 shadow-[0_0_15px_rgba(6,182,212,0.5)]'
                            : 'border-white/20 opacity-70 hover:opacity-100 hover:border-cyan-400/60'
                        }`}
                      >
                        <img
                          src={preset.url}
                          alt={preset.label}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}

                  {/* Custom Uploaded Avatar preview or Upload button */}
                  {customAvatar ? (
                    <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-cyan-400 ring-2 ring-cyan-400/40 shadow-[0_0_15px_rgba(6,182,212,0.5)] group">
                      <img src={customAvatar} alt="Custom photo" className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={handleRemoveCustomAvatar}
                        className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 flex items-center justify-center text-red-400 transition cursor-pointer"
                        title="Remove custom photo"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex h-12 items-center gap-2 rounded-full border border-dashed border-cyan-400/40 bg-cyan-950/30 px-3.5 text-xs font-medium text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-900/40 cursor-pointer"
                    >
                      <Upload size={14} />
                      <span>Upload Photo</span>
                    </button>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>
              </div>

              {/* 4. Name & Designation (2 columns) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                    <User size={13} className="text-cyan-400" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => {
                      setClientName(e.target.value);
                      if (errors.clientName) setErrors((prev) => ({ ...prev, clientName: undefined }));
                    }}
                    placeholder="e.g. Rajesh Nair"
                    className={`w-full rounded-xl border bg-white/[0.04] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:bg-white/[0.07] ${
                      errors.clientName ? 'border-red-500/80 ring-1 ring-red-500/50' : 'border-white/10'
                    }`}
                  />
                  {errors.clientName && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle size={12} /> {errors.clientName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                    <Briefcase size={13} className="text-cyan-400" />
                    Role / Designation (Optional)
                  </label>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Head of Operations"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:bg-white/[0.07]"
                  />
                </div>
              </div>

              {/* 5. Company & City/Location (2 columns) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                    <Building2 size={13} className="text-cyan-400" />
                    Company / Organization *
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      if (errors.companyName) setErrors((prev) => ({ ...prev, companyName: undefined }));
                    }}
                    placeholder="e.g. Apex Financial Services"
                    className={`w-full rounded-xl border bg-white/[0.04] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:bg-white/[0.07] ${
                      errors.companyName ? 'border-red-500/80 ring-1 ring-red-500/50' : 'border-white/10'
                    }`}
                  />
                  {errors.companyName && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle size={12} /> {errors.companyName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                    <MapPin size={13} className="text-cyan-400" />
                    City / Location (Optional)
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Mumbai, India"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:bg-white/[0.07]"
                  />
                </div>
              </div>
            </form>

            {/* 3. PERMANENTLY FIXED BOTTOM ACTION FOOTER */}
            <div className="shrink-0 relative z-20 flex items-center justify-between border-t border-white/10 bg-[#060e17] px-6 py-4 sm:px-8 shadow-[0_-10px_30px_rgba(0,0,0,0.6)]">
              <button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                className="text-xs text-cyan-400 hover:underline sm:hidden flex items-center gap-1 cursor-pointer"
              >
                <Eye size={12} /> {showPreview ? 'Hide preview' : 'View live card preview'}
              </button>

              <div className="ml-auto flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  form="testimonial-form"
                  disabled={isSubmitting}
                  className="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-xs font-bold text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] transition hover:shadow-[0_0_35px_rgba(6,182,212,0.65)] hover:brightness-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={15} />
                      <span>Submit Testimonial</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  );
};

export default ShareExperienceModal;
