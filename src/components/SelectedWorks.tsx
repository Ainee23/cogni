import React from 'react';
import { motion } from 'framer-motion';
import { CORE_SERVICES } from '../data/content';

const images = [
  '/services-v2/expertise-ai-training-india.webp',
  '/services-v2/expertise-automation-india.webp',
  '/services-v2/expertise-web-development-india.webp',
  '/services-v2/expertise-app-development-india.webp',
];
const anchors = ['#training', '#automation', '#development', '#development'];
const categories = ['Workforce Enablement', 'Connected Workflows', 'Digital Presence', 'Custom Products'];
const objectPositions = ['object-center', 'object-center', 'object-top', 'object-center'];
const technologyStacks = [
  [{ name: 'ChatGPT', domain: 'openai.com' }, { name: 'Gemini', domain: 'gemini.google.com' }, { name: 'Claude', domain: 'claude.ai' }, { name: 'Copilot', domain: 'copilot.microsoft.com' }],
  [{ name: 'Zapier', domain: 'zapier.com' }, { name: 'Make', domain: 'make.com' }, { name: 'HubSpot', domain: 'hubspot.com' }],
  [{ name: 'React', domain: 'react.dev' }, { name: 'TypeScript', domain: 'typescriptlang.org' }, { name: 'Vite', domain: 'vite.dev' }],
  [{ name: 'React Native', domain: 'reactnative.dev' }, { name: 'Node.js', domain: 'nodejs.org' }, { name: 'Expo', domain: 'expo.dev' }],
] as const;

export const SelectedWorks: React.FC = () => {
  const scrollToServices = () => document.getElementById('training')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="services" className="relative z-10 bg-bg py-16 md:py-24 border-t border-stroke/40 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .8 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3"><span className="w-8 h-px bg-stroke"/><span className="text-xs text-muted uppercase tracking-[.3em]">{CORE_SERVICES.eyebrow}</span></div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">{CORE_SERVICES.headingLine1}<br/><span className="font-display italic">{CORE_SERVICES.headingLine2}</span></h2>
            <p className="text-sm md:text-base text-muted mt-4 max-w-md">{CORE_SERVICES.subtext}</p>
          </div>
          <button onClick={scrollToServices} className="hidden md:flex text-xs uppercase tracking-widest rounded-full px-6 py-3 border border-stroke bg-surface hover:border-white/30 items-center gap-2 cursor-pointer">{CORE_SERVICES.desktopBtnText} →</button>
        </motion.div>

        <div className="expertise-editorial-grid">
          {CORE_SERVICES.cards.map((service, index) => (
            <a
              key={service.id}
              href={anchors[index]}
              className="expertise-editorial-card group relative block rounded-3xl overflow-hidden border border-white/10 bg-surface shadow-[0_18px_55px_rgba(0,0,0,.32)] hover:border-cyan-200/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70 transition-[border-color,box-shadow] duration-500"
            >
              <img src={images[index]} alt={`${service.title} business interface preview`} width="1536" height="1024" loading={index === 0 ? 'eager' : 'lazy'} className={`absolute inset-0 w-full h-full object-cover ${objectPositions[index]} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}/>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10 group-hover:from-black group-hover:via-black/45 transition-colors duration-500"/>
              <div className="absolute left-5 top-5 md:left-6 md:top-6 flex items-center gap-2.5">
                <span className="text-[10px] font-mono tracking-[.2em] text-white/85">{String(index + 1).padStart(2, '0')}</span>
                <span className="h-px w-5 bg-cyan-200/60"/>
                <span className="text-[9px] uppercase tracking-[.18em] text-white/55">{categories[index]}</span>
              </div>
              <div className="absolute right-5 top-5 md:right-6 md:top-6 flex -space-x-2" aria-label={`${service.title} technologies`}>
                {technologyStacks[index].map((technology) => <span key={technology.name} title={technology.name} className="h-8 w-8 md:h-9 md:w-9 rounded-xl border-2 border-black/45 bg-white p-1.5 shadow-lg transition-transform duration-300 group-hover:-translate-y-1"><img src={`https://www.google.com/s2/favicons?domain=${technology.domain}&sz=128`} alt={`${technology.name} logo`} loading="lazy" className="h-full w-full object-contain"/></span>)}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 pr-16 md:pr-20">
                <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                  <h3 className="text-2xl md:text-3xl font-display italic leading-tight mb-2">{service.title}</h3>
                  <p className="text-xs md:text-sm text-white/65 group-hover:text-white/85 leading-relaxed max-w-lg transition-colors duration-500">{service.shortLabel}</p>
                </div>
              </div>
              <span className="absolute right-5 bottom-5 md:right-7 md:bottom-7 w-10 h-10 rounded-full border border-white/20 bg-black/30 backdrop-blur-md flex items-center justify-center group-hover:bg-cyan-200 group-hover:text-[#071014] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
