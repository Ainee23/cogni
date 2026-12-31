import React from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, Presentation, MessageSquare, FileSearch, Image as ImageIcon } from 'lucide-react';
import { AI_ASSISTANT_CONTENT } from '../data/content';

const assistantIcons: Record<string, React.ReactNode> = {
  Mail: <Mail className="w-6 h-6 text-cyan-400" />,
  FileText: <FileText className="w-6 h-6 text-cyan-400" />,
  Presentation: <Presentation className="w-6 h-6 text-cyan-400" />,
  MessageSquareSquare: <MessageSquare className="w-6 h-6 text-cyan-400" />,
  FileSearch: <FileSearch className="w-6 h-6 text-cyan-400" />,
  Image: <ImageIcon className="w-6 h-6 text-cyan-400" />,
};

export const AIAssistantSection: React.FC = () => {
  return (
    <section id="ai-assistant" className="py-20 md:py-28 border-t border-stroke/40 bg-bg/60 relative z-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-14 md:mb-18"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
              Employee Productivity
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-text-primary">
            {AI_ASSISTANT_CONTENT.heading}
          </h2>

          <p className="text-base md:text-lg text-muted mt-5 leading-relaxed">
            {AI_ASSISTANT_CONTENT.description}
          </p>
        </motion.div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {AI_ASSISTANT_CONTENT.features.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="p-6 md:p-7 rounded-3xl bg-surface/60 border border-stroke hover:border-white/20 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-bg border border-stroke flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                {assistantIcons[item.icon]}
              </div>

              <h3 className="text-xl font-light text-text-primary mb-2">
                {item.title}
              </h3>

              <p className="text-xs md:text-sm text-muted leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
