import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { TRAINERS_CONTENT } from '../data/content';
import { CircularTestimonials, Testimonial } from './ui/circular-testimonials';
import { TrainerDetailsModal, TrainerDetailItem } from './TrainerDetailsModal';

export const TrainersGrid: React.FC = () => {
  const trainers = TRAINERS_CONTENT.trainers;
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerDetailItem | null>(null);

  // Map trainers data to Testimonial format
  const trainerTestimonials: Testimonial[] = trainers.map((t) => ({
    name: t.name,
    designation: `${t.designation} — ${t.expertise}`,
    quote: t.profile,
    src: t.image,
    socialLinks: {
      linkedin: `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(t.name)}`,
      x: `https://x.com/search?q=${encodeURIComponent(`"${t.name}"`)}&src=typed_query&f=user`,
    },
  }));

  const handleEnquire = (trainerName: string) => {
    const el = document.getElementById('contact');
    if (el) {
      const topOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      const messageBox = document.querySelector('textarea[name="message"]') as HTMLTextAreaElement | null;
      if (messageBox) {
        messageBox.value = `Hello Coggnisphere team, I would like to book a training session / consultation with ${trainerName}.`;
        messageBox.focus();
      }
    }
  };

  return (
    <section
      id="trainers"
      className="bg-[#05090e] border-t border-white/10 relative z-10 py-20 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400 px-4 py-2 rounded-full bg-cyan-950/40 border border-cyan-400/30 shadow-[0_0_10px_rgba(19,230,208,0.05)] backdrop-blur-md"
          >
            <Award size={13} className="shrink-0 animate-pulse text-cyan-400" />
            <span>Our Expert Trainers • Faculty</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight"
          >
            Meet Our Trainers
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-slate-300/80 max-w-2xl mx-auto leading-relaxed"
          >
            Meet the professionals who deliver practical AI, Power BI, Leadership and Corporate Training programs.
          </motion.p>
        </div>

        {/* 3D Circular Testimonials / Trainers Carousel */}
        <div className="flex items-center justify-center">
          <CircularTestimonials
            testimonials={trainerTestimonials}
            autoplay={true}
            onViewDetails={(idx) => {
              const selected = trainers[idx] || trainers[0];
              setSelectedTrainer(selected as TrainerDetailItem);
            }}
            colors={{
              name: "#ffffff",
              designation: "#38bdf8",
              testimony: "#cbd5e1",
              arrowBackground: "#071220",
              arrowForeground: "#38bdf8",
              arrowHoverBackground: "#0284c7",
            }}
            fontSizes={{
              name: "1.75rem",
              designation: "0.9rem",
              quote: "1.1rem",
            }}
          />
        </div>
      </div>

      {/* Trainer Details Modal */}
      <TrainerDetailsModal
        trainer={selectedTrainer}
        onClose={() => setSelectedTrainer(null)}
        onEnquire={handleEnquire}
      />
    </section>
  );
};

export default TrainersGrid;
