import React from 'react';
import { motion } from 'framer-motion';
import { Ship, Landmark, ShoppingBag, Cross, Cpu, Building2 } from 'lucide-react';
import { TRUSTED_CLIENTS } from '../data/content';

const logoIcons: Record<string, React.ReactNode> = {
  Ship: <Ship className="w-5 h-5 text-cyan-400" />,
  Landmark: <Landmark className="w-5 h-5 text-cyan-400" />,
  ShoppingBag: <ShoppingBag className="w-5 h-5 text-cyan-400" />,
  Cross: <Cross className="w-5 h-5 text-cyan-400" />,
  Cpu: <Cpu className="w-5 h-5 text-cyan-400" />,
  Building2: <Building2 className="w-5 h-5 text-cyan-400" />,
};

export const ClientLogoStrip: React.FC = () => {
  return (
    <section id="trusted" className="py-10 md:py-14 border-t border-stroke/40 bg-bg/80 relative z-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-muted font-medium mb-6">
            {TRUSTED_CLIENTS.heading}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 items-center">
            {TRUSTED_CLIENTS.logos.map((client, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-surface/40 border border-stroke/60 hover:border-white/20 transition-all group min-h-[72px]"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="p-1 rounded-lg bg-surface group-hover:scale-105 transition-transform">
                    {logoIcons[client.icon]}
                  </div>
                  <span className="text-xs font-semibold text-text-primary tracking-tight">
                    {client.name}
                  </span>
                </div>
                <span className="text-[10px] text-muted/70">{client.badge}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
