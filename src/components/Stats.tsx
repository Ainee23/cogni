import React from 'react';
import { motion } from 'framer-motion';
import { STATS_CONTENT } from '../data/content';

export const Stats: React.FC = () => {
  return (
    <section id="stats" className="bg-bg py-16 md:py-24 border-t border-stroke/40">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {STATS_CONTENT.map((stat, idx) => (
            <motion.div
              key={stat.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: 'easeOut' }}
              className="group relative p-8 md:p-10 rounded-3xl bg-surface border border-stroke hover:border-white/20 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl pointer-events-none group-hover:bg-accent/10 transition-colors" />

              <div className="text-5xl lg:text-7xl font-display italic text-text-primary mb-6 group-hover:scale-105 transition-transform origin-left duration-300">
                {stat.number}
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-medium text-text-primary mb-1">
                  {stat.label}
                </h3>
                <p className="text-xs md:text-sm text-muted font-normal">
                  {stat.sublabel}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
