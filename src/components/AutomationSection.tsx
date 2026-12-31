import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  {
    number: '01', label: 'Incoming Opportunity', title: 'Customer Submits Enquiry',
    description: 'A potential customer shares what they need through your website. Their details arrive clearly and securely.',
    image: '/automation-stack/automation-scene-01-enquiry-india.webp',
    alt: 'A business customer submitting an enquiry on a laptop in a contemporary workspace',
    details: ['New customer enquiry', 'Source · Website', 'Requirement · Consultation', 'Status · Received'],
  },
  {
    number: '02', label: 'Information Organized', title: 'AI Extracts the Important Details',
    description: 'The enquiry is reviewed automatically and the key information is organized for the team.',
    image: '/automation-stack/automation-scene-02-extraction-india.webp',
    alt: 'An operations professional reviewing organized customer information on a laptop',
    details: ['Contact identified', 'Requirement summarized', 'Priority detected', 'Status · Processed'],
  },
  {
    number: '03', label: 'Lead Ready', title: 'Lead Added to the CRM',
    description: 'Customer details, requirements, ownership, and follow-up tasks are recorded automatically.',
    image: '/automation-stack/automation-scene-03-crm-india.webp',
    alt: 'A sales professional and colleague working with a customer management workflow',
    details: ['Lead profile created', 'Salesperson assigned', 'Follow-up scheduled', 'Status · Qualified'],
  },
  {
    number: '04', label: 'Communication Prepared', title: 'Personalized Response Created',
    description: 'A professional reply is prepared using the customer’s requirements and your approved business context.',
    image: '/automation-stack/automation-scene-04-response-india.webp',
    alt: 'A professional reviewing and approving a customer email on a laptop',
    details: ['Recipient confirmed', 'Draft personalized', 'Human review retained', 'Status · Ready'],
  },
  {
    number: '05', label: 'Meeting Confirmed', title: 'Meeting Link Sent',
    description: 'Available calendar times are offered and the confirmed meeting is recorded automatically.',
    image: '/automation-stack/automation-scene-05-meeting-india.webp',
    alt: 'A business professional scheduling a consultation from a laptop and phone',
    details: ['Time slots offered', 'Customer selected', 'Calendar synchronized', 'Status · Confirmed'],
  },
  {
    number: '06', label: 'Progress Visible', title: 'Team Notified and Progress Updated',
    description: 'The sales team receives the complete context, while management can see the enquiry’s current status.',
    image: '/automation-stack/automation-scene-06-progress-india.webp',
    alt: 'A professional team reviewing the progress of a new business opportunity',
    details: ['Team notified', 'Next task created', 'Progress recorded', 'Status · Active'],
  },
] as const;

export const AutomationSection: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const [mobileScene, setMobileScene] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add('(min-width: 1100px) and (min-height: 700px)', () => {
        cards.current.forEach((card, index) => {
          if (!card) return;
          const image = card.querySelector('[data-stack-image]');
          const content = card.querySelector('[data-stack-content]');
          const detailItems = card.querySelectorAll('[data-stack-detail]');
          const progress = card.querySelector('[data-stack-progress]');

          gsap.fromTo(image, { scale: 1.055 }, {
            scale: 1, ease: 'none',
            scrollTrigger: { trigger: card, start: 'top 82%', end: 'top 112px', scrub: 0.7 },
          });
          gsap.fromTo(content, { autoAlpha: 0, y: 24 }, {
            autoAlpha: 1, y: 0, duration: 0.65, ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 74%', toggleActions: 'play none none reverse' },
          });
          gsap.fromTo(detailItems, { autoAlpha: 0, y: 12 }, {
            autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.07, ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 61%', toggleActions: 'play none none reverse' },
          });
          gsap.fromTo(progress, { scaleX: 0 }, {
            scaleX: 1, duration: 0.8, ease: 'power2.out', transformOrigin: 'left center',
            scrollTrigger: { trigger: card, start: 'top 65%', toggleActions: 'play none none reverse' },
          });

          const nextCard = cards.current[index + 1];
          if (nextCard) {
            gsap.to(card, {
              scale: Math.max(0.94, 0.985 - index * 0.006), opacity: 0.68, y: -10,
              ease: 'none',
              scrollTrigger: { trigger: nextCard, start: 'top 82%', end: 'top 112px', scrub: 0.65 },
            });
          }
        });
      });
    }, root);
    return () => { media.revert(); context.revert(); };
  }, [reduceMotion]);

  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });

  return (
    <section ref={root} id="automation" className="relative bg-bg py-16 md:py-24 border-t border-stroke/40 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <header className="max-w-3xl">
          <div className="flex items-center gap-3 mb-3"><span className="w-8 h-px bg-stroke"/><span className="text-xs text-muted uppercase tracking-[.3em]">Business Automation</span></div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-[1.04] mb-5">Stop Repeating Work <span className="font-display italic">Technology Can Handle</span></h2>
          <p className="text-sm md:text-base text-muted leading-relaxed mb-7">See how one customer enquiry can move through your business—from first contact to a confirmed meeting and visible progress—without repetitive administration.</p>
          <button onClick={scrollToContact} className="text-sm rounded-full px-7 py-3.5 bg-surface border border-stroke hover:border-white/30 focus-visible:outline-2 focus-visible:outline-cyan-200 cursor-pointer transition-colors">Discuss Your Automation Needs →</button>
        </header>

        <div className="automation-stack automation-desktop-stack mt-[42vh]">
          {scenes.map((scene, index) => (
            <article
              key={scene.number}
              ref={(node) => { cards.current[index] = node; }}
              className="automation-stack-card relative isolate overflow-hidden rounded-[26px] border border-white/12 bg-[#071019] shadow-[0_28px_90px_rgba(0,0,0,.48)]"
              style={{ '--stack-index': index } as React.CSSProperties}
            >
              <img data-stack-image src={scene.image} alt={scene.alt} width="1600" height="1000" loading={index === 0 ? 'eager' : 'lazy'} className="automation-stack-image absolute inset-0 h-full w-full object-cover will-change-transform"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/5"/>
              <div className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/20 to-transparent"/>

              <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7 md:p-10 lg:p-12">
                <div className="flex items-start justify-between gap-5">
                  <div className="flex items-center gap-3">
                    <span className="font-display italic text-5xl md:text-7xl text-white/35">{scene.number}</span>
                    <div><span className="block text-[9px] md:text-[10px] uppercase tracking-[.2em] text-cyan-100">{scene.label}</span><span className="mt-1 block text-[9px] text-white/45">Business operations film · Scene {scene.number}</span></div>
                  </div>
                  <span className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/20 backdrop-blur"><ArrowUpRight size={16}/></span>
                </div>

                <div className="grid items-end gap-7 lg:grid-cols-[1.25fr_.75fr]">
                  <div data-stack-content className="max-w-2xl">
                    <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-light leading-[1.02]">{scene.title}</h3>
                    <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-white/68">{scene.description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/12 bg-[#06101a]/72 p-3 backdrop-blur-xl md:p-4">
                    {scene.details.map((detail) => <div data-stack-detail key={detail} className="flex min-h-12 items-center gap-2 rounded-xl border border-white/8 bg-white/[.04] px-3 py-2 text-[10px] md:text-xs text-white/72"><Check size={12} className="shrink-0 text-cyan-200"/>{detail}</div>)}
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-1 bg-white/8"><span data-stack-progress className="block h-full bg-gradient-to-r from-cyan-300 to-cyan-100" style={{ width: `${((index + 1) / scenes.length) * 100}%` }}/></div>
              </div>
            </article>
          ))}
        </div>

        <div className="automation-mobile-slider mt-14 md:mt-20">
          <div className="overflow-hidden rounded-[26px]">
            <div className="flex transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ transform: `translateX(-${mobileScene * 100}%)` }}>
              {scenes.map((scene, index) => (
                <article key={scene.number} className="relative isolate aspect-[4/5] min-w-full overflow-hidden rounded-[26px] border border-white/12 bg-[#071019] shadow-[0_24px_70px_rgba(0,0,0,.42)] md:aspect-[5/4]">
                  <img src={scene.image} alt={scene.alt} width="1600" height="1000" loading={index === 0 ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full object-cover"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10"/>
                  <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7 md:p-9">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3"><span className="font-display text-5xl italic text-white/38 md:text-6xl">{scene.number}</span><div><span className="block text-[9px] uppercase tracking-[.2em] text-cyan-100">{scene.label}</span><span className="mt-1 block text-[9px] text-white/45">Business operations film · Scene {scene.number}</span></div></div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/20 backdrop-blur"><ArrowUpRight size={15}/></span>
                    </div>
                    <div>
                      <h3 className="max-w-2xl text-3xl font-light leading-[1.04] sm:text-4xl md:text-5xl">{scene.title}</h3>
                      <p className="mt-3 max-w-xl text-xs leading-relaxed text-white/70 sm:text-sm">{scene.description}</p>
                      <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-white/12 bg-[#06101a]/72 p-3 backdrop-blur-xl">
                        {scene.details.map((detail) => <div key={detail} className="flex min-h-11 items-center gap-2 rounded-xl border border-white/8 bg-white/[.04] px-2.5 py-2 text-[9px] text-white/72 sm:text-[10px]"><Check size={11} className="shrink-0 text-cyan-200"/>{detail}</div>)}
                      </div>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-white/8"><span className="block h-full bg-gradient-to-r from-cyan-300 to-cyan-100 transition-[width] duration-700" style={{ width: `${((index + 1) / scenes.length) * 100}%` }}/></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between">
            <div><span className="text-xs text-white/75">{String(mobileScene + 1).padStart(2, '0')}</span><span className="text-xs text-muted"> / {String(scenes.length).padStart(2, '0')}</span></div>
            <div className="flex gap-2" role="group" aria-label="Automation scenes">
              <button type="button" aria-label="Previous automation scene" disabled={mobileScene === 0} onClick={() => setMobileScene((current) => Math.max(0, current - 1))} className="flex h-11 w-11 items-center justify-center rounded-full border border-stroke bg-surface/70 transition-colors hover:border-cyan-200/40 disabled:cursor-not-allowed disabled:opacity-30"><ChevronLeft size={17}/></button>
              <button type="button" aria-label="Next automation scene" disabled={mobileScene === scenes.length - 1} onClick={() => setMobileScene((current) => Math.min(scenes.length - 1, current + 1))} className="flex h-11 w-11 items-center justify-center rounded-full border border-stroke bg-surface/70 transition-colors hover:border-cyan-200/40 disabled:cursor-not-allowed disabled:opacity-30"><ChevronRight size={17}/></button>
            </div>
          </div>
        </div>

        <div className="automation-stack-outro flex min-h-[45vh] items-center justify-center text-center">
          <p className="font-display italic text-3xl leading-tight md:text-5xl">One enquiry.<br/>One connected workflow.<br/><span className="text-cyan-100">No repetitive administration.</span></p>
        </div>
      </div>
    </section>
  );
};
