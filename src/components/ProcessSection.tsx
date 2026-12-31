import React, { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Target, GraduationCap, Cpu, Layout, Handshake, TrendingUp } from 'lucide-react';
import { WHY_CHOOSE_US_CONTENT, PROCESS_CONTENT } from '../data/content';

const ICON_MAP: Record<string, React.FC<{ size?: number; className?: string }>> = {
  Target,
  GraduationCap,
  Cpu,
  Layout,
  Handshake,
  TrendingUp,
};

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" ref={sectionRef} className="bg-bg py-16 md:py-24 border-t border-stroke/40 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* ================= SECTION 1: WHY BUSINESSES CHOOSE COGGNISPHERE ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-3xl mb-14"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
              {WHY_CHOOSE_US_CONTENT.eyebrow}
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary mb-4 leading-tight">
            {WHY_CHOOSE_US_CONTENT.headingLine1}{' '}
            <span className="font-display italic font-normal">
              {WHY_CHOOSE_US_CONTENT.headingLine2}
            </span>
          </h2>

          <p className="text-sm md:text-base text-muted leading-relaxed">
            {WHY_CHOOSE_US_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* 6 Value Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {WHY_CHOOSE_US_CONTENT.features.map((feature, idx) => {
            const IconComponent = ICON_MAP[feature.iconName] || Target;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: 'easeOut' }}
                className="group relative p-7 rounded-3xl bg-surface/50 border border-stroke/70 hover:border-white/30 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl overflow-hidden flex flex-col justify-between"
              >
                {/* Accent Gradient Border Overlay on Hover */}
                <div className="absolute inset-0 border-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl pointer-events-none" />

                <div>
                  {/* Top Icon & Number Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl accent-gradient p-[1px] flex items-center justify-center">
                      <div className="w-full h-full bg-bg rounded-2xl flex items-center justify-center text-text-primary group-hover:text-white transition-colors">
                        <IconComponent size={22} />
                      </div>
                    </div>

                    <span className="text-xs font-mono text-muted/60 font-semibold group-hover:text-muted transition-colors">
                      {feature.id}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-medium text-text-primary mb-2.5 group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs md:text-sm text-muted leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Highlight Line */}
                <div className="w-0 group-hover:w-full h-[2px] accent-gradient transition-all duration-500 rounded-full mt-6" />
              </motion.div>
            );
          })}
        </div>

        {/* ================= SECTION 2: OUR WORKING PROCESS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-3xl mb-14"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
              {PROCESS_CONTENT.eyebrow}
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary mb-4 leading-tight">
            {PROCESS_CONTENT.headingLine1}{' '}
            <span className="font-display italic font-normal">
              {PROCESS_CONTENT.headingLine2}
            </span>
          </h2>

          <p className="text-sm md:text-base text-muted leading-relaxed">
            {PROCESS_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* Timeline Process Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-surface/60 border border-stroke p-6 md:p-10 shadow-2xl relative overflow-hidden"
        >
          {/* Connecting Line (Desktop) */}
          <div className="relative">
            <div className="hidden lg:block absolute left-[8%] right-[8%] top-6 h-px bg-stroke/80">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: reduceMotion ? 0 : 1.4, ease: 'easeOut' }}
                className="h-full accent-gradient origin-left"
              />
            </div>

            {/* Steps Grid: Horizontal on Desktop, Vertical Timeline on Mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 lg:gap-3 relative z-10">
              {PROCESS_CONTENT.steps.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    key={step.number}
                    onClick={() => setActiveStep(index)}
                    className={`relative text-left lg:text-center p-5 lg:p-3 rounded-2xl border lg:border-0 cursor-pointer transition-all duration-300 ${
                      isActive
                        ? 'bg-surface border-white/30 shadow-xl ring-1 ring-blue-400/30'
                        : 'border-stroke bg-bg/40 lg:bg-transparent hover:border-white/20'
                    }`}
                  >
                    {/* Number Pill / Circle */}
                    <div
                      className={`mx-0 lg:mx-auto w-12 h-12 rounded-2xl border flex items-center justify-center text-xs font-mono font-semibold mb-4 transition-all duration-300 ${
                        isActive
                          ? 'accent-gradient text-bg border-transparent shadow-[0_0_20px_rgba(78,133,191,0.5)] scale-110'
                          : 'bg-bg text-muted border-stroke'
                      }`}
                    >
                      {step.number}
                    </div>

                    {/* Step Title */}
                    <h4
                      className={`text-base lg:text-sm font-medium transition-colors mb-1.5 ${
                        isActive ? 'text-white font-semibold' : 'text-text-primary'
                      }`}
                    >
                      {step.title}
                    </h4>

                    {/* Step Description */}
                    <p className="text-xs text-muted leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
