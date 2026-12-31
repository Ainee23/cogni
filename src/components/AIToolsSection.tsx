import React from 'react';
import { AI_TOOLS_LIST } from '../data/content';

const toolDomains: Record<string, string> = {
  ChatGPT: 'openai.com', Gemini: 'gemini.google.com', Claude: 'claude.ai',
  'Microsoft Copilot': 'copilot.microsoft.com', 'Canva AI': 'canva.com',
  'Adobe Firefly': 'firefly.adobe.com', Gamma: 'gamma.app', 'Notion AI': 'notion.so',
  Perplexity: 'perplexity.ai', NotebookLM: 'notebooklm.google.com',
  ElevenLabs: 'elevenlabs.io', 'Napkin AI': 'napkin.ai',
};

const logoUrl = (name: string) => `https://www.google.com/s2/favicons?domain=${toolDomains[name]}&sz=128`;

export const AIToolsSection: React.FC = () => {
  const logoRow = (duplicate = false) => (
    <div className="flex items-center gap-5 pr-5" aria-hidden={duplicate || undefined}>
      {AI_TOOLS_LIST.map((tool) => (
        <div key={`${duplicate ? 'copy-' : ''}${tool.name}`} title={tool.name} className="group w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-2xl bg-surface/80 border border-stroke flex items-center justify-center hover:border-white/30 hover:-translate-y-1 transition-all duration-300">
          <img src={logoUrl(tool.name)} alt={duplicate ? '' : `${tool.name} logo`} loading="lazy" className="w-9 h-9 sm:w-10 sm:h-10 object-contain group-hover:scale-110 transition-transform duration-300" />
        </div>
      ))}
    </div>
  );

  return (
    <section id="tools" className="bg-bg py-7 border-y border-stroke/40 overflow-hidden" aria-label="AI tools covered in training">
      <div className="tools-logo-marquee relative">
        <div className="absolute inset-y-0 left-0 w-16 md:w-28 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-28 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />
        <div className="tools-logo-track flex w-max px-5">{logoRow()}{logoRow(true)}</div>
      </div>
    </section>
  );
};
