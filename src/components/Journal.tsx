import React from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck, Sparkles } from 'lucide-react';
import { AI_TRAINING_OUTCOMES } from '../data/content';

const toolDomains: Record<string, string> = {
  ChatGPT: 'openai.com', Gemini: 'gemini.google.com', Copilot: 'copilot.microsoft.com',
  Gamma: 'gamma.app', Canva: 'canva.com', Midjourney: 'midjourney.com',
  Firefly: 'firefly.adobe.com', Perplexity: 'perplexity.ai', Claude: 'claude.ai',
  NotebookLM: 'notebooklm.google.com', 'Notion AI': 'notion.so', 'Excel Copilot': 'microsoft.com',
};

const getTools = (group: string) => group.split(' • ').filter((tool) => toolDomains[tool]);
const logoUrl = (tool: string) => `https://www.google.com/s2/favicons?domain=${toolDomains[tool]}&sz=128`;

export const Journal: React.FC = () => {
  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  const renderOutcomeCard = (skill: (typeof AI_TRAINING_OUTCOMES.skillsList)[number], duplicate = false) => {
    const tools = getTools(skill.toolGroup);
    return <motion.article key={`${duplicate ? 'copy-' : ''}${skill.id}`} aria-hidden={duplicate || undefined} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group relative text-left p-5 rounded-2xl border overflow-hidden transition-all duration-300 w-[250px] sm:w-[280px] min-h-[145px] shrink-0 bg-surface/75 border-stroke hover:bg-surface hover:border-blue-300/30 hover:-translate-y-1 flex flex-col justify-between">
      <div className="absolute -right-10 -top-10 w-28 h-28 rounded-full bg-blue-400/5 blur-2xl group-hover:bg-blue-400/10 transition-colors" />
      <h3 className="relative text-lg font-medium leading-snug mb-5">{skill.title}</h3>
      <div className="relative flex -space-x-2.5">{tools.slice(0, 3).map((tool) => <span key={tool} title={tool} className="w-11 h-11 rounded-xl bg-white border-[3px] border-surface p-2 overflow-hidden shadow-lg group-hover:-translate-y-0.5 transition-transform"><img src={logoUrl(tool)} alt={`${tool} logo`} loading="lazy" className="w-full h-full object-contain" /></span>)}{!tools.length && <span className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center"><ShieldCheck size={18} className="text-blue-300"/></span>}</div>
    </motion.article>;
  };

  return (
    <section id="training" className="bg-bg py-16 md:py-24 border-t border-stroke/40">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1 }} className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div><div className="flex items-center gap-3 mb-3"><span className="w-8 h-px bg-stroke" /><span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">{AI_TRAINING_OUTCOMES.eyebrow}</span></div><h2 className="text-4xl md:text-5xl lg:text-6xl font-light">{AI_TRAINING_OUTCOMES.headingLine1} <span className="font-display italic">{AI_TRAINING_OUTCOMES.headingLine2}</span></h2><p className="text-sm md:text-base text-muted mt-3 max-w-xl">{AI_TRAINING_OUTCOMES.subtext}</p></div>
          <div className="hidden md:inline-flex relative group rounded-full"><span className="absolute inset-[-1.5px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" /><button onClick={scrollToContact} className="relative text-xs uppercase tracking-widest rounded-full px-6 py-3 border border-stroke bg-surface flex items-center gap-2 group-hover:border-transparent cursor-pointer">Book Training <span>→</span></button></div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-5 mb-8">
            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }} className="lg:col-span-8 relative rounded-3xl border border-white/15 bg-gradient-to-br from-blue-950/35 via-surface to-bg p-7 md:p-10 overflow-hidden min-h-[330px] flex flex-col justify-between">
              <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-blue-400/10 blur-3xl" />
              <div className="relative flex justify-between gap-6"><div><span className="text-xs text-blue-200/60 font-mono tracking-[.2em]">PRACTICAL AI TRAINING</span><p className="text-xs uppercase tracking-[.22em] text-muted mt-3">Built for everyday business work</p></div><Sparkles className="text-blue-200/30" size={38}/></div>
              <div className="relative my-8"><h3 className="text-3xl md:text-5xl font-display italic max-w-2xl mb-4">Useful AI skills your team can apply from day one.</h3><p className="text-sm md:text-base text-muted leading-relaxed max-w-2xl">Your employees learn how to communicate, research, create, analyse, and work faster with AI—using practical exercises based on the responsibilities they already have.</p></div>
              <div className="relative flex flex-wrap items-center gap-3">{['ChatGPT', 'Gemini', 'Claude', 'Copilot', 'Canva'].map((tool) => <div key={tool} className="flex items-center gap-2.5 rounded-full bg-black/45 border border-white/10 py-2 pl-2 pr-4"><span className="w-8 h-8 rounded-full bg-white p-1.5 overflow-hidden"><img src={logoUrl(tool)} alt={`${tool} logo`} className="w-full h-full object-contain" /></span><span className="text-xs">{tool}</span></div>)}</div>
            </motion.div>
          <div className="lg:col-span-4 rounded-3xl border border-stroke bg-surface/60 p-6 flex flex-col justify-between">
            <div><span className="w-10 h-10 rounded-xl accent-gradient flex items-center justify-center text-bg mb-6"><ShieldCheck size={18}/></span><h3 className="text-xl mb-2">Training designed to stick</h3><p className="text-sm text-muted leading-relaxed">Clear guidance, relevant practice, and safe working habits help your team turn new knowledge into consistent daily capability.</p></div>
            <div className="space-y-3 mt-8">{['Practice with real business tasks', 'Guidance for non-technical teams', 'Privacy and responsible use', 'Role-specific workflows'].map((item) => <div key={item} className="flex items-center gap-2.5 text-xs text-text-primary/80"><Check size={14} className="text-emerald-400"/>{item}</div>)}</div>
          </div>
        </div>

        <div className="outcomes-marquee relative overflow-hidden -mx-6 md:-mx-10 lg:-mx-16 py-2" aria-label="Training outcomes">
          <div className="absolute inset-y-0 left-0 w-16 md:w-28 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" /><div className="absolute inset-y-0 right-0 w-16 md:w-28 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />
          <div className="outcomes-marquee-track flex w-max gap-4 px-6 md:px-10 lg:px-16">
            <div className="flex gap-4">{AI_TRAINING_OUTCOMES.skillsList.map((skill) => renderOutcomeCard(skill))}</div>
            <div className="flex gap-4" aria-hidden="true">{AI_TRAINING_OUTCOMES.skillsList.map((skill) => renderOutcomeCard(skill, true))}</div>
          </div>
        </div>
      </div>
    </section>
  );
};
