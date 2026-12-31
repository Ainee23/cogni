import { ReactNode } from "react";
import { ArrowRightIcon } from "@radix-ui/react-icons";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const BentoGrid = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[22rem] grid-cols-1 md:grid-cols-3 gap-4",
        className,
      )}
    >
      {children}
    </div>
  );
};

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
}: {
  name: string;
  className?: string;
  background: ReactNode;
  Icon: any;
  description: string;
  href: string;
  cta: string;
}) => (
  <div
    key={name}
    className={cn(
      "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#071018] shadow-lg transition-all duration-500 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-cyan-500/10",
      className,
    )}
  >
    <div className="absolute inset-0 z-0">{background}</div>

    <div className="pointer-events-none z-10 flex transform-gpu flex-col gap-2 p-6 transition-all duration-300 group-hover:-translate-y-8">
      <div className="p-3 w-fit rounded-xl bg-cyan-950/60 border border-cyan-400/25 text-cyan-400 shadow-md transition-all duration-300 group-hover:scale-105">
        <Icon className="h-7 w-7 origin-left transform-gpu text-cyan-400 transition-all duration-300 ease-in-out" />
      </div>
      <h3 className="text-xl font-semibold text-white tracking-tight mt-2">
        {name}
      </h3>
      <p className="max-w-lg text-sm text-slate-300/80 leading-relaxed">{description}</p>
    </div>

    <div
      className={cn(
        "pointer-events-none absolute bottom-0 z-20 flex w-full translate-y-10 transform-gpu flex-row items-center p-6 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100",
      )}
    >
      <Button variant="ghost" asChild size="sm" className="pointer-events-auto text-cyan-400 hover:text-white hover:bg-cyan-950/80 border border-cyan-400/30 rounded-lg backdrop-blur-sm">
        <a href={href}>
          {cta}
          <ArrowRightIcon className="ml-2 h-4 w-4 text-cyan-400" />
        </a>
      </Button>
    </div>
    <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-cyan-500/5" />
  </div>
);

export { BentoCard, BentoGrid };
