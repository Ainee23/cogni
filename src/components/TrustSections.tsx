import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowDown, Check, X } from 'lucide-react';

const roadmap = [
  ['Understand AI', 'A clear, jargon-free foundation for every employee.'],
  ['Choose the Right AI Tools', 'Select only the tools that fit your work and policies.'],
  ['Learn Through Business Examples', 'Training uses your documents, roles, and daily challenges.'],
  ['Practice Daily Workflows', 'Turn learning into repeatable habits your team can use.'],
  ['Team Assessment', 'Measure confidence, adoption, and practical capability.'],
  ['Business Implementation', 'Put the best workflows into the way your company operates.'],
  ['Continuous Support', 'Improve, troubleshoot, and expand as your needs change.'],
];

const industries: Record<string, string[]> = {
  Construction: ['Site report summaries', 'Tender drafting', 'Safety documentation'],
  Healthcare: ['Admin documentation', 'Patient communication', 'Knowledge search'],
  'Real Estate': ['Listing content', 'Lead follow-up', 'Market research'],
  Education: ['Lesson planning', 'Student support', 'Course content'],
  Retail: ['Product content', 'Inventory insights', 'Customer support'],
  Manufacturing: ['SOP search', 'Quality reports', 'Maintenance workflows'],
  Hospitality: ['Guest messaging', 'Review analysis', 'Booking support'],
  'Professional Services': ['Proposal drafting', 'Research', 'Client reporting'],
  Finance: ['Report summaries', 'Document workflows', 'Internal knowledge'],
  Logistics: ['Shipment updates', 'Exception alerts', 'Operations reporting'],
};

const SectionTitle = ({ eyebrow, children, copy }: { eyebrow: string; children: React.ReactNode; copy: string }) => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} className="max-w-3xl mb-12 md:mb-16">
    <div className="flex items-center gap-3 mb-3"><span className="w-8 h-px bg-stroke" /><span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">{eyebrow}</span></div>
    <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">{children}</h2>
    <p className="text-sm md:text-base text-muted mt-4 leading-relaxed max-w-2xl">{copy}</p>
  </motion.div>
);

export const LearningRoadmap: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  return (
    <section id="roadmap" className="py-16 md:py-24 border-t border-stroke/40">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <SectionTitle eyebrow="Your learning journey" copy="A practical path from first principles to confident, supported use across the business.">From AI curious to <span className="font-display italic">AI capable.</span></SectionTitle>
        <div ref={ref} className="relative max-w-4xl mx-auto">
          <div className="absolute left-5 md:left-1/2 top-6 bottom-6 w-px bg-stroke md:-translate-x-1/2" />
          <motion.div style={{ scaleY, transformOrigin: 'top' }} className="absolute left-5 md:left-1/2 top-6 bottom-6 w-px accent-gradient md:-translate-x-1/2" />
          <div className="space-y-8 md:space-y-4">
            {roadmap.map(([title, copy], index) => (
              <motion.article key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ delay: .06 }} className={`relative pl-16 md:pl-0 md:grid md:grid-cols-2 md:gap-20 ${index % 2 ? '' : 'md:text-right'}`}>
                <span className="absolute left-2.5 md:left-1/2 top-7 w-5 h-5 rounded-full bg-bg border border-white/40 md:-translate-x-1/2 z-10 flex items-center justify-center"><span className="w-1.5 h-1.5 rounded-full bg-white" /></span>
                <div className={`p-6 rounded-2xl bg-surface/60 border border-stroke hover:border-white/25 transition-colors ${index % 2 ? 'md:col-start-2' : ''}`}>
                  <span className="text-[10px] font-mono tracking-[.2em] text-muted">STEP {String(index + 1).padStart(2, '0')}</span>
                  <h3 className="text-xl mt-2 mb-2">{title}</h3><p className="text-sm text-muted leading-relaxed">{copy}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const IndustriesSection: React.FC = () => {
  const [active, setActive] = useState('Construction');
  return (
    <section id="industries" className="py-16 md:py-24 border-t border-stroke/40">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <SectionTitle eyebrow="Built around your world" copy="AI becomes useful when it understands the work. Explore a few practical opportunities by industry.">Industries we <span className="font-display italic">help.</span></SectionTitle>
        <div className="grid lg:grid-cols-2 gap-5">
          <div className="grid grid-cols-2 gap-3">
            {Object.keys(industries).map((name, i) => <motion.button key={name} onMouseEnter={() => setActive(name)} onFocus={() => setActive(name)} onClick={() => setActive(name)} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .035 }} className={`text-left px-5 py-4 rounded-2xl border transition-all cursor-pointer ${active === name ? 'bg-text-primary text-bg border-white' : 'bg-surface/50 text-muted border-stroke hover:text-white hover:border-white/25'}`}>{name}</motion.button>)}
          </div>
          <motion.div key={active} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="rounded-3xl border border-stroke bg-surface p-7 md:p-10 min-h-[300px] flex flex-col justify-between">
            <div><span className="text-xs uppercase tracking-[.25em] text-muted">AI opportunities for</span><h3 className="text-3xl md:text-4xl font-display italic mt-2">{active}</h3></div>
            <div className="space-y-3 mt-10">{industries[active].map((use) => <div key={use} className="flex items-center gap-3 p-4 rounded-xl bg-bg border border-stroke"><Check size={16} className="text-emerald-400"/><span className="text-sm">{use}</span></div>)}</div>
            <p className="text-xs text-muted mt-6">Every engagement starts with your processes—not a generic template.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const AdoptionSection: React.FC = () => (
  <section id="adoption" className="py-16 md:py-24 border-t border-stroke/40">
    <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
      <SectionTitle eyebrow="The adoption gap" copy="Buying an AI licence is easy. Changing how a business works takes training, implementation, and follow-through.">Why businesses fail <span className="font-display italic">with AI.</span></SectionTitle>
      <div className="grid md:grid-cols-2 rounded-3xl overflow-hidden border border-stroke">
        <div className="p-7 md:p-10 bg-red-950/10"><span className="text-xs uppercase tracking-[.25em] text-red-400">Software without a system</span><h3 className="text-2xl mt-3 mb-8">The common outcome</h3>{['Buy ChatGPT', 'Nobody uses it', 'No training', 'No workflow', 'No results'].map(x => <div key={x} className="flex gap-3 items-center py-3 border-t border-red-500/10 text-muted"><X size={17} className="text-red-400" />{x}</div>)}</div>
        <div className="p-7 md:p-10 bg-gradient-to-br from-blue-950/25 to-surface"><span className="text-xs uppercase tracking-[.25em] text-blue-300">The Coggnisphere method</span><h3 className="text-2xl mt-3 mb-8">Capability that compounds</h3>{['Practical training', 'Team adoption', 'Workflow automation', 'Ongoing support', 'Business improvement'].map(x => <div key={x} className="flex gap-3 items-center py-3 border-t border-blue-400/10"><Check size={17} className="text-emerald-400" />{x}</div>)}</div>
      </div>
    </div>
  </section>
);

const contactSteps = [['Consultation', 'Understand your goals'], ['Business analysis', 'Map work and bottlenecks'], ['Training plan', 'Prioritise people and skills'], ['Automation plan', 'Design the right workflows'], ['Implementation', 'Launch with your team'], ['Support', 'Measure and improve']];
export const ContactJourney: React.FC = () => (
  <section id="process" className="py-16 md:py-24 border-t border-stroke/40">
    <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
      <SectionTitle eyebrow="No black box" copy="You will always know what comes next, what we need from you, and what your team is working toward.">What happens after <span className="font-display italic">you contact us?</span></SectionTitle>
      <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {contactSteps.map(([title, copy], i) => <motion.div key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="relative p-5 rounded-2xl bg-surface border border-stroke min-h-[180px] flex flex-col"><span className="text-xs font-mono text-muted">{String(i + 1).padStart(2, '0')}</span><h3 className="text-lg mt-7 mb-2">{title}</h3><p className="text-xs text-muted leading-relaxed">{copy}</p>{i < contactSteps.length - 1 && <ArrowDown size={15} className="text-muted mt-auto lg:-rotate-90" />}</motion.div>)}
      </div>
      <div className="mt-8 flex items-center gap-3 text-sm text-muted"><Check size={16} className="text-emerald-400"/><span>Your first conversation is practical, confidential, and commitment-free.</span></div>
    </div>
  </section>
);
