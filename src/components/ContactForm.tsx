import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { CONTACT_CONTENT } from '../data/content';

interface ContactFormProps {
  selectedService?: string;
}

interface FormData {
  fullName: string;
  companyName: string;
  workEmail: string;
  phoneNumber: string;
  interestedService: string;
  message: string;
  website: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ selectedService }) => {
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    companyName: '',
    workEmail: '',
    phoneNumber: '+91 ',
    interestedService: '',
    message: '',
    website: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({
        ...prev,
        interestedService: selectedService,
      }));
      // Focus the first input field
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 300);
    }
  }, [selectedService]);

  const validate = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.workEmail.trim()) {
      newErrors.workEmail = 'Work email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.workEmail)) {
      newErrors.workEmail = 'Please enter a valid email address';
    }
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^[+()\d\s-]{7,24}$/.test(formData.phoneNumber) || formData.phoneNumber.replace(/\D/g, '').length < 7) {
      newErrors.phoneNumber = 'Please enter a valid phone number';
    }
    if (!formData.interestedService) {
      newErrors.interestedService = 'Please select a service';
    }
    if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          companyName: formData.companyName,
          phone: formData.phoneNumber,
          email: formData.workEmail,
          service: formData.interestedService,
          message: formData.message,
          website: formData.website,
          submittedAt: new Date().toISOString(),
          source: 'Coggnisphere Website',
        }),
      });

      const result = (await response.json().catch(() => null)) as { errors?: Record<string, string> } | null;

      if (!response.ok) {
        if (result?.errors) {
          setErrors({
            fullName: result.errors.fullName,
            companyName: result.errors.companyName,
            phoneNumber: result.errors.phone,
            workEmail: result.errors.email,
            interestedService: result.errors.service,
            message: result.errors.message,
          });
        }
        throw new Error('Contact request failed');
      }

      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        fullName: '',
        companyName: '',
        workEmail: '',
        phoneNumber: '+91 ',
        interestedService: '',
        message: '',
        website: '',
      });
    } catch {
      setIsSubmitting(false);
      setSubmitStatus('error');
    }
  };

  const handleWhatsAppClick = () => {
    const recipient = '919724326314';
    const text = encodeURIComponent(
      `Hello Coggnisphere Team! I am interested in your ${
        formData.interestedService || 'corporate training & business'
      } services.`
    );
    window.open(`https://wa.me/${recipient}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="bg-bg py-20 md:py-28 border-t border-stroke/40 relative z-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-cyan-400" />
              <span className="text-xs text-cyan-400 uppercase tracking-[0.3em] font-semibold">
                Get In Touch
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary leading-tight">
              {CONTACT_CONTENT.heading}
            </h2>

            <p className="text-base text-muted leading-relaxed">
              {CONTACT_CONTENT.description}
            </p>

            <div className="pt-4 space-y-4 text-xs text-muted">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-surface/50 border border-stroke">
                <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Custom proposal returned within 24 business hours</span>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-surface/50 border border-stroke">
                <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Practical, tailored programs designed around your team's real workflow</span>
              </div>
            </div>

            {/* WhatsApp Secondary CTA */}
            <div className="pt-6 border-t border-stroke/60">
              <p className="text-xs text-muted mb-3 font-medium">Prefer direct messaging?</p>
              <button
                type="button"
                onClick={handleWhatsAppClick}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <MessageSquare size={16} />
                <span>Chat on WhatsApp</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column Lead Generation Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 p-8 md:p-10 rounded-3xl bg-surface border border-stroke shadow-2xl"
          >
            {submitStatus === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="p-8 text-center bg-emerald-950/20 border border-emerald-500/30 rounded-2xl space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-3xl">
                  ✓
                </div>
                <h3 className="text-2xl font-light text-text-primary">
                  Consultation Request Received
                </h3>
                <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. Our team will review your business requirements and contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitStatus('idle')}
                  className="mt-4 text-xs font-semibold px-6 py-3 rounded-full border border-stroke text-text-primary hover:bg-stroke/40 transition-colors cursor-pointer"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} autoComplete="off" className="space-y-5">
                {/* Honeypot field */}
                <div className="absolute -left-[10000px]" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block text-xs uppercase tracking-wider text-text-primary font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="fullName"
                      autoComplete="name"
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-2xl bg-[#080f14] border ${
                        errors.fullName ? 'border-red-500' : 'border-white/20'
                      } text-white placeholder:text-muted/70 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all`}
                    />
                    {errors.fullName && (
                      <span id="fullName-error" role="alert" className="text-[11px] text-red-400 mt-1 block">
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label htmlFor="companyName" className="block text-xs uppercase tracking-wider text-text-primary font-semibold mb-2">
                      Company Name *
                    </label>
                    <input
                      id="companyName"
                      autoComplete="organization"
                      aria-invalid={!!errors.companyName}
                      aria-describedby={errors.companyName ? 'companyName-error' : undefined}
                      type="text"
                      required
                      placeholder="e.g. Acme Corp"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-2xl bg-[#080f14] border ${
                        errors.companyName ? 'border-red-500' : 'border-white/20'
                      } text-white placeholder:text-muted/70 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all`}
                    />
                    {errors.companyName && (
                      <span id="companyName-error" role="alert" className="text-[11px] text-red-400 mt-1 block">
                        {errors.companyName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Work Email */}
                  <div>
                    <label htmlFor="workEmail" className="block text-xs uppercase tracking-wider text-text-primary font-semibold mb-2">
                      Work Email *
                    </label>
                    <input
                      id="workEmail"
                      autoComplete="email"
                      aria-invalid={!!errors.workEmail}
                      aria-describedby={errors.workEmail ? 'workEmail-error' : undefined}
                      type="email"
                      required
                      placeholder="rahul@acme.com"
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-2xl bg-[#080f14] border ${
                        errors.workEmail ? 'border-red-500' : 'border-white/20'
                      } text-white placeholder:text-muted/70 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all`}
                    />
                    {errors.workEmail && (
                      <span id="workEmail-error" role="alert" className="text-[11px] text-red-400 mt-1 block">
                        {errors.workEmail}
                      </span>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label htmlFor="phoneNumber" className="block text-xs uppercase tracking-wider text-text-primary font-semibold mb-2">
                      Phone Number *
                    </label>
                    <input
                      id="phoneNumber"
                      autoComplete="tel"
                      type="tel"
                      required
                      maxLength={20}
                      aria-invalid={!!errors.phoneNumber}
                      aria-describedby={errors.phoneNumber ? 'phoneNumber-error' : undefined}
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-2xl bg-[#080f14] border ${
                        errors.phoneNumber ? 'border-red-500' : 'border-white/20'
                      } text-white placeholder:text-muted/70 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all`}
                    />
                    {errors.phoneNumber && (
                      <span id="phoneNumber-error" role="alert" className="text-[11px] text-red-400 mt-1 block">
                        {errors.phoneNumber}
                      </span>
                    )}
                  </div>
                </div>

                {/* Interested Service Dropdown */}
                <div>
                  <label htmlFor="interestedService" className="block text-xs uppercase tracking-wider text-text-primary font-semibold mb-2">
                    Interested Service *
                  </label>
                  <select
                    id="interestedService"
                    required
                    aria-invalid={!!errors.interestedService}
                    aria-describedby={errors.interestedService ? 'interestedService-error' : undefined}
                    value={formData.interestedService}
                    onChange={(e) => setFormData({ ...formData, interestedService: e.target.value })}
                    className={`w-full px-4 py-3.5 rounded-2xl bg-[#080f14] border ${
                      errors.interestedService ? 'border-red-500' : 'border-white/20'
                    } text-white text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all cursor-pointer`}
                  >
                    <option value="" disabled className="bg-surface text-muted">Select a service</option>
                    {CONTACT_CONTENT.serviceOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#080f14] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.interestedService && (
                    <span id="interestedService-error" role="alert" className="text-[11px] text-red-400 mt-1 block">
                      {errors.interestedService}
                    </span>
                  )}
                </div>

                {/* Message Textarea */}
                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-wider text-text-primary font-semibold mb-2">
                    Message / Requirements *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    maxLength={2000}
                    placeholder="Tell us about your team size, training requirements, or business goals..."
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-3.5 rounded-2xl bg-[#080f14] border ${
                      errors.message ? 'border-red-500' : 'border-white/20'
                    } text-white placeholder:text-muted/70 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none shadow-inner`}
                  />
                  {errors.message && (
                    <span id="message-error" role="alert" className="text-[11px] text-red-400 mt-1 block">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Primary Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full py-4 accent-gradient text-[#071014] font-semibold text-sm hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Processing Request...</span>
                    ) : (
                      <>
                        <span>Request Consultation</span>
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </div>

                {submitStatus === 'error' && (
                  <div role="alert" className="flex items-center gap-2 text-xs text-red-400 pt-2">
                    <AlertCircle size={15} />
                    <span>We could not send your enquiry right now. Please try again or contact us via WhatsApp.</span>
                  </div>
                )}
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
