import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: {
    title: string;
    imageUrl: string;
    tag: string;
  } | null;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ isOpen, onClose, item }) => {
  if (!isOpen || !item) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[99999] bg-bg/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-8 cursor-zoom-out"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-4xl w-full max-h-[85vh] rounded-3xl overflow-hidden border border-stroke bg-surface shadow-2xl flex flex-col cursor-default"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
          >
            ✕
          </button>

          {/* Image */}
          <div className="relative w-full h-[60vh] bg-black flex items-center justify-center overflow-hidden">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Footer Bar */}
          <div className="p-6 bg-surface border-t border-stroke flex justify-between items-center">
            <div>
              <span className="text-xs uppercase tracking-widest text-muted block mb-1">
                {item.tag}
              </span>
              <h3 className="text-2xl font-display italic text-text-primary">
                {item.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-xs uppercase tracking-widest px-5 py-2.5 rounded-full border border-stroke text-muted hover:text-text-primary hover:border-white/30 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
