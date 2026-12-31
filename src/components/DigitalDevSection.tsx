import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { number: '01', short: 'Business Websites', title: 'Business Websites', description: 'Premium responsive websites that present the brand clearly, build trust, and generate enquiries.', outcome: 'Build trust and turn attention into enquiries.', image: '/digital-editorial/digital-business-websites-india.webp', alt: 'Indian designer reviewing a premium business website with a client in a modern architectural workspace', position: 'center' },
  { number: '02', short: 'E-Commerce', title: 'E-Commerce and Product Experiences', description: 'High-converting digital storefronts and product experiences designed for discovery, trust, and purchase.', outcome: 'Create product experiences designed to convert.', image: '/digital-editorial/digital-ecommerce-experience-india.webp', alt: 'Indian product team reviewing a refined e-commerce experience in a contemporary studio', position: 'center' },
  { number: '03', short: 'Mobile Applications', title: 'Mobile Applications', description: 'Useful mobile applications designed for customers, employees, field teams, or business owners.', outcome: 'Put useful business services directly into people’s hands.', image: '/digital-editorial/digital-mobile-applications-india.webp', alt: 'Indian professional naturally using a mobile application in a bright modern workplace', position: 'center' },
  { number: '04', short: 'Custom Platforms', title: 'Custom Digital Platforms', description: 'Purpose-built digital platforms that connect people, services, information, and business workflows.', outcome: 'Build digital systems around the way your organization works.', image: '/digital-editorial/digital-custom-platforms-india.webp', alt: 'Indian team collaborating across desktop, laptop, tablet, and mobile devices in a modern workspace', position: 'center' },
] as const;

const Intro = ({ active, onContact, showActive = true }: { active: number; onContact: () => void; showActive?: boolean }) => <div>
  <div className="flex items-center gap-3 mb-3"><span className="w-8 h-px bg-stroke"/><span className="text-xs text-muted uppercase tracking-[.3em]">Digital Development</span></div>
  <h2 className="text-4xl md:text-5xl lg:text-[3.35rem] font-light leading-[1.06] mb-5">Websites and Applications <span className="font-display italic">Built Around Your Business</span></h2>
  <p className="text-sm md:text-base text-muted leading-relaxed mb-3">We design and develop digital products that improve customer experience, support employees, and simplify everyday operations.</p>
  <p className="text-sm text-white/50 leading-relaxed mb-7">From professional websites to custom web and mobile applications, every solution is designed around the way your business actually works.</p>
  <button onClick={onContact} className="group text-sm rounded-full px-7 py-3.5 bg-surface border border-stroke hover:border-white/30 cursor-pointer transition-colors">Build Your Digital Solution <span className="inline-block ml-1 group-hover:translate-x-1 transition-transform">→</span></button>
  {showActive && <><div className="mt-8 pt-6 border-t border-stroke/70 grid grid-cols-[auto_1fr] gap-4"><span className="text-4xl font-display italic text-cyan-200/60">{services[active].number}</span><div><span className="text-[9px] uppercase tracking-[.2em] text-muted">Active service</span><h3 className="text-xl mt-1 mb-1">{services[active].title}</h3><p className="text-xs text-muted leading-relaxed">{services[active].description}</p></div></div><div className="mt-5 flex gap-2" aria-hidden="true">{services.map((service, index) => <span key={service.number} className={`h-1 rounded-full transition-all duration-500 ${index === active ? 'w-12 bg-cyan-200' : 'w-5 bg-white/10'}`}/>)}</div></>}
</div>;

export const DigitalDevSection: React.FC = () => {
  const storyRef = useRef<HTMLDivElement>(null);
  const visualRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [mobileActive, setMobileActive] = useState(0);
  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(min-width: 1024px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.set(visualRefs.current, { autoAlpha: 0, yPercent: 8, scale: .96, clipPath: 'inset(8% 0 0 0 round 24px)' });
        gsap.set(visualRefs.current[0], { autoAlpha: 1, yPercent: 0, scale: 1, clipPath: 'inset(0% 0 0 0 round 24px)' });
        ScrollTrigger.create({ trigger: storyRef.current, start: 'top top', end: 'bottom bottom', onUpdate: (self) => {
          const next = Math.min(services.length - 1, Math.floor(self.progress * services.length));
          if (next === activeRef.current) return;
          const previous = activeRef.current;
          activeRef.current = next;
          setActive(next);
          gsap.to(visualRefs.current[previous], { autoAlpha: 0, yPercent: -7, scale: .94, clipPath: 'inset(0 3% 10% 3% round 24px)', duration: .8, ease: 'power2.inOut' });
          gsap.fromTo(visualRefs.current[next], { autoAlpha: 0, yPercent: 13, scale: .965, clipPath: 'inset(12% 3% 0 3% round 24px)' }, { autoAlpha: 1, yPercent: 0, scale: 1, clipPath: 'inset(0% 0 0 0 round 24px)', duration: 1, delay: .06, ease: 'power3.out' });
        }});
      });
      return () => media.revert();
    }, storyRef);
    return () => context.revert();
  }, []);

  return <section id="development" className="relative bg-bg border-t border-stroke/40 overflow-x-clip">
    <div ref={storyRef} className="digital-desktop-story h-[300vh]">
      <div className="sticky top-0 h-screen flex items-center">
        <div className="max-w-[1200px] w-full mx-auto px-6 md:px-10 lg:px-16 grid grid-cols-[.78fr_1.22fr] gap-14 items-center">
          <Intro active={active} onContact={scrollToContact}/>
          <div className="relative h-[72vh] max-h-[740px] min-h-[540px]">
            <div className={`absolute -inset-10 rounded-full blur-3xl opacity-20 transition-colors duration-1000 ${active % 2 ? 'bg-orange-400/20' : 'bg-cyan-400/20'}`}/>
            {services.map((service, index) => <div key={service.number} ref={(node) => { visualRefs.current[index] = node; }} className={`absolute inset-0 rounded-3xl overflow-hidden border border-white/12 bg-surface shadow-[0_35px_90px_rgba(0,0,0,.55)] ${index ? 'opacity-0' : ''}`}>
              <img src={service.image} alt={service.alt} width="1536" height="1024" loading={index === 0 ? 'eager' : 'lazy'} className="w-full h-full object-cover" style={{ objectPosition: service.position }}/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/5"/>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex items-end justify-between gap-6"><div><span className="text-[9px] uppercase tracking-[.2em] text-white/60">{service.number} / {service.short}</span><p className="text-base md:text-lg mt-2 max-w-md">{service.outcome}</p></div><a href="#contact" className="w-10 h-10 rounded-full border border-white/20 bg-black/20 backdrop-blur-md flex items-center justify-center hover:bg-white hover:text-black transition-colors" aria-label={`Discuss ${service.title}`}>↗</a></div>
            </div>)}
          </div>
        </div>
      </div>
    </div>

    <div className="digital-static-story max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <div className="max-w-3xl mb-10"><Intro active={0} onContact={scrollToContact} showActive={false}/></div>
      <div className="overflow-hidden rounded-3xl" aria-roledescription="carousel" aria-label="Digital development services">
        <div className="flex will-change-transform transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ transform: `translateX(-${mobileActive * 100}%)` }}>
          {services.map((service, index) => <article key={service.number} className="w-full min-w-full shrink-0" aria-hidden={mobileActive !== index}>
            <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-surface">
              <img src={service.image} alt={service.alt} width="1536" height="1024" loading={index === 0 ? 'eager' : 'lazy'} className="w-full h-full object-cover" style={{ objectPosition: service.position }}/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/15 to-transparent"/>
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7"><span className="text-[10px] uppercase tracking-[.2em] text-cyan-200/75">{service.number} / {service.short}</span><h3 className="text-2xl md:text-3xl font-display italic mt-2 mb-2">{service.title}</h3><p className="text-xs md:text-sm text-white/65 leading-relaxed max-w-xl">{service.description}</p><p className="text-xs md:text-sm text-white mt-3">{service.outcome}</p></div>
            </div>
          </article>)}
        </div>
      </div>
      <div className="flex items-center justify-between gap-5 mt-5">
        <div className="flex gap-2" aria-hidden="true">{services.map((service, index) => <span key={service.number} className={`h-1 rounded-full transition-all duration-500 ${index === mobileActive ? 'w-10 bg-cyan-200' : 'w-5 bg-white/10'}`}/>)}</div>
        <div className="flex gap-2"><button type="button" onClick={() => setMobileActive((current) => Math.max(0, current - 1))} disabled={mobileActive === 0} aria-label="Previous digital service" className="w-11 h-11 rounded-full border border-stroke bg-surface hover:border-cyan-200/35 disabled:opacity-30 cursor-pointer transition-colors">←</button><button type="button" onClick={() => setMobileActive((current) => Math.min(services.length - 1, current + 1))} disabled={mobileActive === services.length - 1} aria-label="Next digital service" className="w-11 h-11 rounded-full border border-stroke bg-surface hover:border-cyan-200/35 disabled:opacity-30 cursor-pointer transition-colors">→</button></div>
      </div>
      <p className="sr-only" aria-live="polite">Showing {services[mobileActive].title}, slide {mobileActive + 1} of {services.length}</p>
    </div>
  </section>;
};
