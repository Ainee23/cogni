import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Moon, Sun } from 'lucide-react';

type Theme = 'dark' | 'light';

const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') return 'dark';
  return window.localStorage.getItem('coggnisphere-theme') === 'light' ? 'light' : 'dark';
};

export const FloatingThemeControls: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem('coggnisphere-theme', theme);
  }, [theme]);

  useEffect(() => {
    const hero = document.getElementById('hero');
    const footer = document.querySelector('footer');
    let heroVisible = true;
    let footerVisible = false;

    const update = () => {
      setShowBackToTop(window.scrollY > 500 && !heroVisible && !footerVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === hero) heroVisible = entry.isIntersecting;
          if (entry.target === footer) footerVisible = entry.isIntersecting;
        }
        update();
      },
      { threshold: 0.08 },
    );

    if (hero) observer.observe(hero);
    if (footer) observer.observe(footer);
    window.addEventListener('scroll', update, { passive: true });
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, []);

  const openWhatsApp = () => {
    window.open(
      'https://wa.me/919724326314?text=Hello%20Coggnisphere%20team',
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <div className="floating-theme-controls fixed bottom-5 right-4 z-[70] flex flex-col items-center gap-2 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        className="floating-control-button"
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      >
        {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
      </button>

      <button
        type="button"
        onClick={openWhatsApp}
        className="floating-control-button floating-whatsapp-button"
        aria-label="Chat with Coggnisphere on WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle size={19} />
      </button>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`floating-control-button transition-all duration-300 ${
          showBackToTop
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-2 scale-90 opacity-0'
        }`}
        aria-label="Back to top"
        title="Back to top"
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUp size={19} />
      </button>
    </div>
  );
};

export default FloatingThemeControls;
