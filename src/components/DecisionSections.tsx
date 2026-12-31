import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, Bot, ChevronDown, Code2, Compass, Headphones, Network, ShieldCheck } from 'lucide-react';
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  { title: 'Business-First AI Strategy', description: 'Technology decisions begin with your goals, people, and operational priorities.', icon: Compass, detail: 'roadmap' },
  { title: 'Practical Employee Training', description: 'Non-technical teams learn through real tasks they already complete at work.', icon: BookOpen, detail: 'progress' },
  { title: 'Custom Automation Solutions', description: 'Every workflow is designed around how information moves through your business.', icon: Network, detail: 'nodes' },
  { title: 'Websites & Apps Around Your Workflow', description: 'Digital products support your operations instead of forcing generic processes.', icon: Code2, detail: 'devices' },
  { title: 'Long-Term Support', description: 'We help your team adopt, troubleshoot, measure, and improve after launch.', icon: Headphones, detail: 'loop' },
  { title: 'Responsible AI Adoption', description: 'Privacy, governance, review, and appropriate use are built into every engagement.', icon: ShieldCheck, detail: 'shield' },
];
const reasonSpans = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7', 'md:col-span-7', 'md:col-span-5'];

const industries = [
  { name: 'Construction', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=82', solutions: ['Site reporting','Proposal preparation','Document processing','Project communication'], context: 'Keep site information moving clearly between teams, clients, and projects.', outcome: 'Reduce reporting delays and improve project visibility.' },
  { name: 'Manufacturing', image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1400&q=82', solutions: ['SOP creation','Production reporting','Quality documentation','Workflow automation'], context: 'Standardize operational knowledge and simplify recurring production documentation.', outcome: 'Create more consistent processes across the production floor.' },
  { name: 'Healthcare', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=82', solutions: ['Administrative summaries','Staff training','Appointment communication','Document workflows'], context: 'Support administrative teams with clearer information and repeatable communication.', outcome: 'Give staff more time for high-value patient support.' },
  { name: 'Real Estate', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=82', solutions: ['Property descriptions','Lead qualification','Client follow-ups','Listing websites'], context: 'Connect property marketing, lead handling, and client communication.', outcome: 'Respond to opportunities faster and present properties more effectively.' },
  { name: 'Education', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=82', solutions: ['Lesson preparation','Administration','Student communication','Knowledge platforms'], context: 'Help educators organize content, communication, and institutional knowledge.', outcome: 'Reduce administrative load while improving access to information.' },
  { name: 'Retail', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=82', solutions: ['Product content','Customer support','Inventory workflows','E-commerce experiences'], context: 'Improve how products are presented, supported, and managed across channels.', outcome: 'Create more consistent customer and product experiences.' },
  { name: 'Hospitality', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=82', solutions: ['Guest communication','Booking workflows','Staff training','Review summaries'], context: 'Connect guest communication with smoother operational follow-through.', outcome: 'Deliver faster responses and more consistent guest service.' },
  { name: 'Logistics', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=82', solutions: ['Dispatch communication','Document processing','Tracking workflows','Management reporting'], context: 'Keep operational updates, documents, and exceptions moving between teams.', outcome: 'Improve visibility and reduce manual coordination.' },
  { name: 'Professional Services', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=82', solutions: ['Proposal drafting','Research','Client reporting','Knowledge systems'], context: 'Help teams prepare stronger client work, organize knowledge, and reduce repetitive reporting.', outcome: 'Turn internal expertise into consistent, reusable capability.' },
  { name: 'Finance', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=82', solutions: ['Report preparation','Document summaries','Client communication','Approval workflows'], context: 'Organize recurring documents, approvals, communication, and internal knowledge.', outcome: 'Improve consistency while keeping appropriate review controls.' },
];

const process = [
  { number:'01', title:'Discovery Call', description:'Understand your objectives, current challenges, and where your team needs support.', outcome:'ALIGNMENT' },
  { number:'02', title:'Business Assessment', description:'Map people, software, documents, bottlenecks, and practical opportunities.', outcome:'OPPORTUNITY MAP' },
  { number:'03', title:'AI Training Plan', description:'Prioritise the right tools, skills, roles, and learning outcomes for your employees.', outcome:'TEAM CAPABILITY' },
  { number:'04', title:'Automation Strategy', description:'Design connected workflows that reduce manual effort and improve consistency.', outcome:'AUTOMATION BLUEPRINT' },
  { number:'05', title:'Development & Implementation', description:'Build, test, launch, and integrate the agreed training and digital solutions.', outcome:'LIVE SOLUTION' },
  { number:'06', title:'Support & Continuous Improvement', description:'Measure adoption, solve issues, and improve the system as your business evolves.', outcome:'CONTINUOUS VALUE' },
];

const faqs = [
  ['Do employees need technical knowledge?', 'No. Training is designed for business users and starts with clear, practical foundations. We introduce technical detail only when it genuinely helps a role.'],
  ['Which AI tools will we learn?', 'The toolkit depends on your work. Common platforms include ChatGPT, Gemini, Claude, Microsoft Copilot, Canva AI, Firefly, Perplexity, NotebookLM, Gamma, and Notion AI.'],
  ['Can training be customized?', 'Yes. Examples, exercises, departments, policies, and learning outcomes can all be adapted to your organization.'],
  ['Can you automate our existing software?', 'Often, yes. We first assess your current systems, integrations, permissions, and data flow before recommending a safe and maintainable approach.'],
  ['Do you build websites and mobile apps?', 'Yes. We design and build business websites, web applications, dashboards, and mobile experiences around operational and customer needs.'],
  ['How long does a project take?', 'Timing depends on scope. Training can begin within weeks, while automation and development projects are estimated after the business assessment.'],
  ['Do you provide ongoing support?', 'Yes. Support can include employee guidance, workflow monitoring, improvements, maintenance, and additional implementation as your needs change.'],
];

const Header = ({ eyebrow, title, italic, description, compact = false }: { eyebrow:string; title:string; italic:string; description:string; compact?:boolean }) => <div className={`${compact ? 'mb-8' : 'mb-12 md:mb-16'} max-w-3xl`}><div className="flex items-center gap-3 mb-3"><span className="w-8 h-px bg-stroke"/><span className="text-xs text-muted uppercase tracking-[.3em]">{eyebrow}</span></div><h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">{title} <span className="font-display italic">{italic}</span></h2><p className="text-sm md:text-base text-muted leading-relaxed mt-4 max-w-2xl">{description}</p></div>;

function SpotlightCard({ reason, index }: { reason:(typeof reasons)[number]; index:number }) {
  const Icon = reason.icon;
  const onMove = (event: React.PointerEvent<HTMLElement>) => { if (window.matchMedia('(hover:hover)').matches) { const rect=event.currentTarget.getBoundingClientRect(); const x=event.clientX-rect.left, y=event.clientY-rect.top; event.currentTarget.style.setProperty('--spot-x',`${x}px`); event.currentTarget.style.setProperty('--spot-y',`${y}px`); event.currentTarget.style.setProperty('--tilt-x',`${((y/rect.height)-.5)*-3}deg`); event.currentTarget.style.setProperty('--tilt-y',`${((x/rect.width)-.5)*3}deg`); } };
  return <motion.article initial={{ opacity:0, x:index%2 ? 30:-30, clipPath:index%2 ? 'inset(0 0 0 8%)':'inset(0 8% 0 0)' }} whileInView={{ opacity:1,x:0,clipPath:'inset(0 0 0 0)' }} viewport={{once:true,margin:'-45px'}} transition={{duration:.7,delay:Math.floor(index/2)*.12,ease:[.22,1,.36,1]}} onPointerMove={onMove} onPointerLeave={(e)=>{e.currentTarget.style.setProperty('--tilt-x','0deg');e.currentTarget.style.setProperty('--tilt-y','0deg');}} className={`spotlight-card group relative min-h-[285px] rounded-3xl border border-white/10 bg-surface/65 p-6 md:p-8 overflow-hidden ${reasonSpans[index]}`}><div className="spotlight-card-light"/><div className="relative z-10 h-full flex flex-col"><div className="flex items-start justify-between"><span className="text-5xl font-display italic text-white/12">{String(index+1).padStart(2,'0')}</span><span className="w-11 h-11 rounded-2xl border border-cyan-200/15 bg-cyan-200/[.045] flex items-center justify-center"><Icon size={18} className="text-cyan-200/75"/></span></div><div className="mt-auto pt-12"><div className="h-8 mb-4 flex items-end gap-2 opacity-45">{[1,2,3,4].map((v)=><span key={v} className="h-px bg-cyan-200/60" style={{width:`${v*13}px`,transform:`translateY(${-v*2}px)`}}/>)}</div><h3 className="text-xl md:text-2xl mb-3">{reason.title}</h3><p className="text-sm text-muted leading-relaxed max-w-xl">{reason.description}</p><span className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[.17em] text-cyan-200/65">Built for useful change <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform"/></span></div></div></motion.article>;
}

export const WhyChooseSection = () => {
  const bentoReasons = [
    {
      name: "Business-First AI Strategy",
      description: "Technology decisions begin with your goals, people, and operational priorities—not abstract hype.",
      href: "#contact",
      cta: "Explore Strategy",
      Icon: Compass,
      className: "md:col-span-2 md:row-span-1",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-80" />
      ),
    },
    {
      name: "Practical Employee Training",
      description: "Non-technical teams learn through real tasks they already complete at work every single day.",
      href: "#services",
      cta: "View Training",
      Icon: BookOpen,
      className: "md:col-span-1 md:row-span-1",
      background: (
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl" />
      ),
    },
    {
      name: "Custom Automation Solutions",
      description: "Every workflow is custom-designed around how data and documents move through your business.",
      href: "#services",
      cta: "See Automations",
      Icon: Network,
      className: "md:col-span-1 md:row-span-1",
      background: (
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl" />
      ),
    },
    {
      name: "Websites & Apps Around Your Workflow",
      description: "Digital products built specifically to support your operations instead of forcing generic processes.",
      href: "#contact",
      cta: "Start Project",
      Icon: Code2,
      className: "md:col-span-2 md:row-span-1",
      background: (
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-slate-900/40 opacity-80" />
      ),
    },
    {
      name: "Long-Term Support",
      description: "We help your team adopt, troubleshoot, measure, and improve continuously long after launch.",
      href: "#contact",
      cta: "Get Support",
      Icon: Headphones,
      className: "md:col-span-2 md:row-span-1",
      background: (
        <div className="absolute right-0 bottom-0 w-48 h-48 bg-cyan-400/5 rounded-full blur-3xl" />
      ),
    },
    {
      name: "Responsible AI Adoption",
      description: "Privacy, governance, human review, and appropriate security built into every engagement.",
      href: "#faq",
      cta: "Learn Governance",
      Icon: ShieldCheck,
      className: "md:col-span-1 md:row-span-1",
      background: (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(19,230,208,0.08),transparent_70%)]" />
      ),
    },
  ];

  return (
    <section id="why-coggnisphere" className="relative bg-bg py-16 md:py-24 border-t border-stroke/40">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <Header
          eyebrow="A better way to adopt AI"
          title="Why Choose"
          italic="Coggnisphere?"
          description="We connect strategy, employee capability, automation, and development so your investment produces useful change—not another disconnected tool."
        />
        <BentoGrid className="md:grid-cols-3">
          {bentoReasons.map((feature) => (
            <BentoCard key={feature.name} {...feature} />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
};

export const IndustriesSection = () => {
  const [active,setActive]=useState(0); const [manual,setManual]=useState(false); const [open,setOpen]=useState(0); const root=useRef<HTMLElement>(null); const visible=useInView(root,{amount:.35});
  useEffect(()=>{if(!visible||manual)return;const timer=window.setInterval(()=>setActive(v=>(v+1)%industries.length),4500);return()=>window.clearInterval(timer)},[visible,manual]);
  const choose=(index:number)=>{setManual(true);setActive(index)};
  return <section ref={root} id="industries" className="relative bg-bg py-16 md:py-24 border-t border-stroke/40"><div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16"><Header eyebrow="Relevant to your work" title="Industries We" italic="Serve." description="We begin with the realities of your industry, then adapt training, automation, and digital solutions to the work your people actually do."/>
    <div className="hidden lg:grid grid-cols-[.62fr_1.38fr] gap-10"><div className="border-t border-stroke/70">{industries.map((item,index)=><button key={item.name} onClick={()=>choose(index)} className={`group w-full py-3.5 border-b border-stroke/60 flex items-center gap-4 text-left cursor-pointer transition-all ${active===index?'text-white':'text-white/35 hover:text-white/65'}`}><span className="font-mono text-[9px] text-cyan-200/50">{String(index+1).padStart(2,'0')}</span><span className={`transition-all ${active===index?'text-xl translate-x-2':'text-sm'}`}>{item.name}</span><span className={`ml-auto transition-all ${active===index?'text-cyan-200 translate-x-0':'opacity-0 -translate-x-2'}`}>→</span></button>)}</div><div className="min-w-0"><AnimatePresence mode="wait"><motion.article key={active} initial={{opacity:0,clipPath:'inset(0 0 12% 0)',y:12}} animate={{opacity:1,clipPath:'inset(0 0 0 0)',y:0}} exit={{opacity:0,clipPath:'inset(8% 0 0 0)',y:-8}} transition={{duration:.55}} className="relative min-h-[590px] rounded-3xl overflow-hidden border border-white/10"><img src={industries[active].image} alt={`${industries[active].name} working environment`} loading="lazy" className="absolute inset-0 w-full h-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/5"/><div className="absolute inset-x-0 bottom-0 p-8"><span className="text-[9px] uppercase tracking-[.2em] text-cyan-200/70">Solutions for {industries[active].name}</span><h3 className="text-4xl font-display italic mt-2 mb-3">{industries[active].name}</h3><p className="text-sm text-white/65 max-w-xl mb-5">{industries[active].context}</p><div className="flex flex-wrap gap-2 mb-5">{industries[active].solutions.map(s=><span key={s} className="rounded-full border border-white/15 bg-black/30 backdrop-blur px-3 py-1.5 text-[10px]">{s}</span>)}</div><p className="text-sm text-cyan-100">{industries[active].outcome}</p></div></motion.article></AnimatePresence><div className="flex justify-end gap-2 mt-4"><button onClick={()=>choose((active-1+industries.length)%industries.length)} aria-label="Previous industry" className="w-11 h-11 rounded-full border border-stroke bg-surface cursor-pointer">←</button><button onClick={()=>choose((active+1)%industries.length)} aria-label="Next industry" className="w-11 h-11 rounded-full border border-stroke bg-surface cursor-pointer">→</button></div></div></div>
    <div className="lg:hidden border-t border-stroke">{industries.map((item,index)=>{const expanded=open===index;return <div key={item.name} className="border-b border-stroke"><button onClick={()=>setOpen(expanded?-1:index)} aria-expanded={expanded} className="w-full py-5 flex items-center gap-3 text-left"><span className="text-[9px] font-mono text-cyan-200/50">{String(index+1).padStart(2,'0')}</span><span>{item.name}</span><ChevronDown size={16} className={`ml-auto transition-transform ${expanded?'rotate-180':''}`}/></button><AnimatePresence initial={false}>{expanded&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><div className="pb-6"><img src={item.image} alt={`${item.name} working environment`} loading="lazy" className="w-full aspect-[4/3] object-cover rounded-2xl mb-4"/><p className="text-sm text-muted mb-4">{item.context}</p><div className="flex flex-wrap gap-2">{item.solutions.map(s=><span key={s} className="text-[10px] rounded-full border border-stroke px-3 py-1.5">{s}</span>)}</div></div></motion.div>}</AnimatePresence></div>})}</div>
  </div></section>;
};

function ProcessOrbit({ progress, active, interactive, onSelect }:{progress:number;active:number;interactive:boolean;onSelect:(i:number)=>void}) {
  return <div className="relative h-[68vh] min-h-[590px] max-h-[720px] perspective-[1200px]"><div className="absolute left-1/2 top-1/2 w-[520px] h-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-[radial-gradient(circle,rgba(74,180,210,.1),transparent_62%)]"><svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90"><circle cx="100" cy="100" r="96" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1"/><circle cx="100" cy="100" r="96" fill="none" stroke="rgba(165,243,252,.55)" strokeWidth="1.5" pathLength="1" strokeDasharray={`${Math.min(1,(active+1)/process.length)} 1`} className="transition-all duration-500"/></svg><div className="absolute inset-[25%] rounded-full border border-cyan-200/15 bg-[#071019]/90 flex items-center justify-center text-center"><div><span className="text-sm tracking-[.15em]">COGGNISPHERE</span><p className="text-[8px] tracking-[.18em] text-cyan-200/55 mt-1">INTELLIGENCE, INSTALLED.</p><p className="text-xs text-muted mt-5">Current phase</p><strong className="font-display italic text-3xl font-normal">{process[active].number} / 06</strong></div></div></div>{process.map((step,index)=>{const angle=(index-progress)*60;const rad=angle*Math.PI/180;const x=Math.cos(rad)*340;const y=Math.sin(rad)*235;const depth=(Math.sin(rad)+1)/2;const focused=index===active;return <button key={step.number} disabled={!interactive} onClick={()=>onSelect(index)} className={`absolute left-1/2 top-1/2 w-[285px] min-h-[190px] rounded-3xl border bg-[#0a0e13]/95 p-5 text-left transition-[border-color,box-shadow] duration-300 ${focused?'border-cyan-200/35 shadow-[0_20px_60px_rgba(0,0,0,.5)]':'border-white/8'} ${interactive?'cursor-pointer':'cursor-default'}`} style={{transform:`translate3d(calc(-50% + ${x}px),calc(-50% + ${y}px),${depth*90}px) scale(${focused?1:.82+depth*.08})`,opacity:focused?1:.25+depth*.28,zIndex:focused?30:Math.round(depth*20)}}><div className="flex justify-between"><span className="font-display italic text-3xl text-cyan-200/55">{step.number}</span><Bot size={16} className="text-white/35"/></div><h3 className="text-lg mt-4 mb-2">{step.title}</h3><p className="text-[11px] text-muted leading-relaxed">{step.description}</p><span className="block mt-4 text-[8px] uppercase tracking-[.17em] text-cyan-200/55">{step.outcome}</span></button>})}</div>;
}

export const OurProcessSection = () => {
  const story=useRef<HTMLDivElement>(null);const [progress,setProgress]=useState(0);const [active,setActive]=useState(0);const [complete,setComplete]=useState(false);const [mobile,setMobile]=useState(0);const reduce=useReducedMotion();
  useEffect(()=>{const ctx=gsap.context(()=>{const mm=gsap.matchMedia();mm.add('(min-width:1024px) and (min-height:720px) and (prefers-reduced-motion:no-preference)',()=>ScrollTrigger.create({trigger:story.current,start:'top top',end:'bottom bottom',onUpdate:self=>{const p=Math.max(0,Math.min(5,(self.progress-.1)/.8*5));setProgress(p);setActive(Math.round(p));setComplete(self.progress>.92)}}));return()=>mm.revert()},story);return()=>ctx.revert()},[]);
  const replay=()=>story.current?.scrollIntoView({behavior:reduce?'auto':'smooth'});
  return <section id="process" className="relative bg-bg border-t border-stroke/40 overflow-x-clip"><div ref={story} className="process-orbit-story h-[430vh]"><div className="sticky top-0 h-screen"><div className="max-w-[1200px] h-full mx-auto px-6 md:px-10 lg:px-16 pt-10"><Header compact eyebrow="Clear from the beginning" title="Our Working" italic="Process." description="A transparent journey from the first conversation to implementation, adoption, and measurable improvement."/><ProcessOrbit progress={progress} active={active} interactive={complete} onSelect={i=>{setProgress(i);setActive(i)}}/><div className="absolute right-16 bottom-6 flex gap-2"><button onClick={()=>{const n=Math.max(0,active-1);setActive(n);setProgress(n)}} className="w-10 h-10 rounded-full border border-stroke bg-surface">←</button><button onClick={()=>{const n=Math.min(5,active+1);setActive(n);setProgress(n)}} className="w-10 h-10 rounded-full border border-stroke bg-surface">→</button><button onClick={replay} className="rounded-full border border-stroke bg-surface px-4 text-[9px] uppercase tracking-wider">Replay</button></div>{complete&&<p className="absolute inset-x-0 bottom-5 text-center text-xs tracking-[.16em] text-cyan-200/65">From first conversation to continuous improvement.</p>}</div></div></div>
    <div className="process-static-story max-w-[900px] mx-auto px-6 md:px-10 py-16 md:py-24"><Header eyebrow="Clear from the beginning" title="Our Working" italic="Process." description="A transparent journey from the first conversation to implementation, adoption, and measurable improvement."/><div className="overflow-hidden"><div className="flex transition-transform duration-500" style={{transform:`translateX(-${mobile*100}%)`}}>{process.map(step=><article key={step.number} className="min-w-full rounded-3xl border border-stroke bg-surface/75 p-6"><span className="font-display italic text-4xl text-cyan-200/55">{step.number}</span><h3 className="text-2xl mt-6 mb-3">{step.title}</h3><p className="text-sm text-muted leading-relaxed">{step.description}</p><span className="block mt-6 text-[9px] uppercase tracking-[.18em] text-cyan-200/60">{step.outcome}</span></article>)}</div></div><div className="flex justify-between mt-5"><span className="text-xs text-muted">{String(mobile+1).padStart(2,'0')} / 06</span><div className="flex gap-2"><button disabled={mobile===0} onClick={()=>setMobile(v=>Math.max(0,v-1))} className="w-11 h-11 rounded-full border border-stroke disabled:opacity-30">←</button><button disabled={mobile===5} onClick={()=>setMobile(v=>Math.min(5,v+1))} className="w-11 h-11 rounded-full border border-stroke disabled:opacity-30">→</button></div></div></div>
  </section>;
};

export const FAQSection = () => { const [open,setOpen]=useState(0);return <section id="faq" className="relative bg-bg py-16 md:py-24 border-t border-stroke/40"><div className="max-w-[1000px] mx-auto px-6 md:px-10 lg:px-16"><Header eyebrow="Questions before we begin" title="Frequently asked" italic="questions." description="Straight answers about training, implementation, customization, timing, and ongoing support."/><div className="border-t border-stroke">{faqs.map(([question,answer],index)=>{const expanded=open===index;return <div key={question} className="border-b border-stroke"><button onClick={()=>setOpen(expanded?-1:index)} aria-expanded={expanded} className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer"><span className="text-base md:text-lg">{question}</span><ChevronDown size={18} className={`shrink-0 text-muted transition-transform ${expanded?'rotate-180 text-white':''}`}/></button><AnimatePresence initial={false}>{expanded&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><p className="text-sm text-muted leading-relaxed max-w-3xl pb-6 pr-10">{answer}</p></motion.div>}</AnimatePresence></div>})}</div></div></section> };
