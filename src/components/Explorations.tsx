import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { LightboxModal } from './LightboxModal';
import { DEPARTMENT_TRAINING } from '../data/content';

gsap.registerPlugin(ScrollTrigger);
type DepartmentCard = (typeof DEPARTMENT_TRAINING.cards)[number];

function CardContent({ card }: { card: DepartmentCard }) {
  return <><img src={card.imageUrl} alt={`${card.department} AI training`} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"/><div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent"/><div className="absolute inset-x-0 bottom-0 p-6"><span className="inline-flex text-[9px] uppercase tracking-wider rounded-full px-2.5 py-1 bg-white/10 border border-white/10 backdrop-blur-md text-white/70 mb-3">{card.metrics}</span><h3 className="text-2xl font-display italic text-white mb-3">{card.department}</h3><ul className="space-y-1.5 text-xs text-white/65">{card.skills.map((skill) => <li key={skill} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full accent-gradient"/>{skill}</li>)}</ul></div><span className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/20 bg-black/30 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">↗</span></>;
}

function Intro({ introRef, scrollRef, outroRef }: { introRef?: React.RefObject<HTMLDivElement | null>; scrollRef?: React.RefObject<HTMLDivElement | null>; outroRef?: React.RefObject<HTMLDivElement | null> }) {
  return <div ref={introRef} className="department-story-intro max-w-xl px-8 text-center pointer-events-auto"><div className="flex items-center justify-center gap-3 mb-3"><span className="w-8 h-px bg-stroke"/><span className="text-xs text-muted uppercase tracking-[.3em]">{DEPARTMENT_TRAINING.eyebrow}</span><span className="w-8 h-px bg-stroke"/></div><h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">{DEPARTMENT_TRAINING.headingLine1} <span className="font-display italic">{DEPARTMENT_TRAINING.headingLine2}</span></h2><p className="text-sm md:text-base text-muted mt-4 mx-auto max-w-md">{DEPARTMENT_TRAINING.subtext}</p><div className="relative mt-7 h-5"><div ref={scrollRef} className="absolute inset-x-0 text-xs uppercase tracking-[.2em] text-white/45">Scroll to explore <span className="inline-block ml-2">↓</span></div><div ref={outroRef} className="absolute inset-x-0 text-xs tracking-[.16em] text-cyan-200/70 opacity-0">AI training built around real work.</div></div></div>;
}

export const Explorations: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState<DepartmentCard | null>(null);
  const reduceMotion = useReducedMotion();
  const storyRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const outroRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rows = Math.ceil(DEPARTMENT_TRAINING.cards.length / 2);
  const storyHeight = useMemo(() => Math.max(400, 180 + DEPARTMENT_TRAINING.cards.length * 40), []);

  useEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(min-width: 900px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)', () => {
        const viewport = window.innerHeight;
        cardRefs.current.forEach((card, index) => {
          const row = Math.floor(index / 2);
          const right = index % 2 === 1;
          gsap.set(card, { y: viewport * (right ? 1.42 : 1.12) + row * 430, rotate: right ? 2.5 : -2, autoAlpha: 1 });
        });
        const timeline = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: storyRef.current, start: 'top top', end: 'bottom bottom', scrub: .65, invalidateOnRefresh: true } });
        timeline
          .to(introRef.current, { opacity: .25, scale: .97, duration: 13 }, 18)
          .to(scrollRef.current, { opacity: 0, y: -8, duration: 8 }, 14)
          .to(cardRefs.current, { y: (index) => { const row = Math.floor(index / 2); const right = index % 2 === 1; return -viewport * (right ? 1.58 : 1.42) - (rows - row - 1) * 390; }, rotate: (index) => index % 2 ? -.8 : .8, stagger: .6, duration: 60 }, 20)
          .to(introRef.current, { opacity: 1, scale: 1, duration: 12 }, 82)
          .to(outroRef.current, { opacity: 1, y: 0, duration: 9 }, 84);
        return () => timeline.scrollTrigger?.kill();
      });
      return () => media.revert();
    }, storyRef);
    return () => context.revert();
  }, [rows]);

  return <section id="department-training" className="relative bg-bg overflow-x-clip border-t border-stroke/40">
    <div ref={storyRef} className="department-parallax-story relative" style={{ height: `${storyHeight}vh` }}>
      <div className="sticky top-0 h-screen w-full flex items-center justify-center pointer-events-none z-10"><Intro introRef={introRef} scrollRef={scrollRef} outroRef={outroRef}/></div>
      <div className="sticky top-0 h-screen -mt-[100vh] z-20 max-w-[1200px] w-full mx-auto pointer-events-none">{DEPARTMENT_TRAINING.cards.map((card, index) => <button key={card.id} ref={(node) => { cardRefs.current[index] = node; }} type="button" onClick={() => setSelectedCard(card)} className={`group absolute top-0 ${index % 2 ? 'right-[8%]' : 'left-[8%]'} w-[30vw] max-w-[300px] aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-surface shadow-2xl shadow-black/60 cursor-pointer ${card.rotation} hover:rotate-0 hover:scale-[1.035] hover:border-cyan-200/25 transition-[border-color,box-shadow] duration-500 text-left pointer-events-auto`}><CardContent card={card}/></button>)}</div>
    </div>

    <div className="department-static-story max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24"><Intro/><div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6">{DEPARTMENT_TRAINING.cards.map((card, index) => <motion.button key={card.id} type="button" onClick={() => setSelectedCard(card)} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-35px' }} transition={{ duration: .5, delay: index * .04 }} className={`group relative w-full aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-surface shadow-2xl shadow-black/50 cursor-pointer ${card.rotation} hover:rotate-0 transition-transform text-left`}><CardContent card={card}/></motion.button>)}</div><p className="mt-16 md:mt-20 text-center text-sm tracking-[.12em] text-cyan-200/65">AI training built around real work.</p></div>

    <LightboxModal isOpen={!!selectedCard} onClose={() => setSelectedCard(null)} item={selectedCard ? { title: `${selectedCard.department} AI Training Modules`, imageUrl: selectedCard.imageUrl, tag: `${selectedCard.metrics || 'Practical AI Workflows'} • ${selectedCard.department}` } : null}/>
  </section>;
};
