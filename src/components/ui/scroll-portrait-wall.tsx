"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as React from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface Speaker {
  name: string;
  role: string;
  src: string;
}

export interface ScrollPortraitWallProps {
  /** Sticky centred title rendered with mix-blend-exclusion. Pass null to hide. */
  title?: React.ReactNode;
  /** Small line under the title. */
  date?: React.ReactNode;
  /** Scroll hint text. */
  hint?: React.ReactNode;
  speakers?: Speaker[];
  /** Columns on large screens (capped to 3 on sm, 2 on mobile). */
  columns?: number;
  showCaptions?: boolean;
  className?: string;
}

/* ── Deterministic scattered layout from 21st.dev ───────────────────────────
   one portrait per row, with every third row holding a second one,
   columns walked in a scattered pattern. Returns a grid of speaker
   indices (or -1 for an empty cell). */
function buildLayout(count: number, cols: number): number[][] {
  const rows: number[][] = [];
  let i = 0;
  let r = 0;
  while (i < count) {
    const row = new Array<number>(cols).fill(-1);
    const a = (r * 2 + (r % 2)) % cols;
    row[a] = i++;
    if (r % 3 === 0 && i < count) {
      let b = (a + 2) % cols;
      if (b === a) b = (a + 1) % cols;
      row[b] = i++;
    }
    rows.push(row);
    r++;
  }
  return rows;
}

/* ── Responsive column cap ──────────────────────────────────────────────── */
function useResponsiveColumns(desired: number): number {
  const [cols, setCols] = React.useState(desired);
  React.useEffect(() => {
    const sm = window.matchMedia("(min-width: 640px)");
    const lg = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      if (lg.matches) setCols(desired);
      else if (sm.matches) setCols(Math.min(desired, 3));
      else setCols(Math.min(desired, 2));
    };
    update();
    sm.addEventListener("change", update);
    lg.addEventListener("change", update);
    return () => {
      sm.removeEventListener("change", update);
      lg.removeEventListener("change", update);
    };
  }, [desired]);
  return cols;
}

export function ScrollPortraitWall({
  title,
  date,
  hint,
  speakers = [],
  columns = 4,
  showCaptions = true,
  className,
}: ScrollPortraitWallProps) {
  const root = React.useRef<HTMLElement | null>(null);
  const hintRef = React.useRef<HTMLDivElement | null>(null);
  const cols = useResponsiveColumns(Math.max(1, columns));
  const layout = React.useMemo(
    () => buildLayout(speakers.length, cols),
    [speakers.length, cols],
  );

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const items = gsap.utils.toArray<HTMLElement>(".spw-item");

      if (reduce) {
        gsap.set(items, { scale: 1, opacity: 1 });
        return;
      }

      /* ── Exact 21st.dev scroll animation ──────────────────────────────
         Each portrait scrubs scale 0 → 1 → 0 across its full pass
         through the viewport: it grows in from its transform-origin corner,
         peaks at centre, then shrinks away.                            */
      items.forEach((el) => {
        const ci = Number(el.dataset.col ?? 0);
        const totalCols = cols;
        const origin = ci < totalCols / 2 ? "right bottom" : "left bottom";
        (el as HTMLElement).style.transformOrigin = origin;

        gsap
          .timeline({
            scrollTrigger: {
              trigger: el,
              start: "top bottom",   // enters bottom of viewport
              end: "bottom top",     // exits top of viewport
              scrub: true,
            },
          })
          .fromTo(
            el,
            { scale: 0 },
            { scale: 1, ease: "power2.out", duration: 0.5 }
          )
          .to(el, { scale: 0, ease: "power2.in", duration: 0.5 });
      });
    },
    { scope: root, dependencies: [cols], revertOnUpdate: true },
  );

  return (
    <section
      ref={root}
      aria-label={typeof title === "string" ? title : undefined}
      className={`relative w-full ${className ?? ""}`}
    >
      {/* Scroll hint */}
      {hint && (
        <div
          ref={hintRef}
          className="pointer-events-none absolute left-1/2 top-[55vh] grid -translate-x-1/2 content-start justify-items-center gap-6 text-center z-10"
        >
          <span className="relative max-w-[14ch] text-xs uppercase leading-tight text-cyan-400/70 tracking-widest after:absolute after:left-1/2 after:top-full after:h-16 after:w-px after:bg-gradient-to-b after:from-transparent after:to-cyan-400/30 after:content-['']">
            {hint}
          </span>
        </div>
      )}

      {/* Sticky centred title (mix-blend-exclusion overlay) */}
      {title != null && (
        <div className="pointer-events-none sticky top-1/2 z-20 -translate-y-1/2 w-full flex justify-center">
          <div className="text-center text-white mix-blend-exclusion">
            {typeof title === "string" ? (
              <>
                <h2 className="text-5xl font-light tracking-tight sm:text-7xl md:text-8xl lg:text-9xl leading-none">
                  {title}
                </h2>
                {date && (
                  <p className="mt-2 text-xs uppercase tracking-widest text-white/60 sm:text-sm">
                    {date}
                  </p>
                )}
              </>
            ) : (
              /* JSX node — rendered as-is (badge + heading + description) */
              title
            )}
          </div>
        </div>
      )}

      {/* Scattered portrait grid — normal document flow so each element
          has a real scroll position for ScrollTrigger triggers          */}
      <div className="relative z-0 mt-[15vh] mb-[20vh]">
        {layout.map((row, ri) => (
          <div key={ri} className="flex w-full">
            {row.map((idx, ci) => {
              if (idx === -1)
                return <div key={ci} className="aspect-[4/5] flex-1" />;

              const s = speakers[idx];

              return (
                <div key={ci} className="aspect-[4/5] flex-1 p-1.5 sm:p-2">
                  {/* spw-item is what GSAP targets for scale 0→1→0 */}
                  <div
                    className="spw-item relative h-full w-full overflow-hidden rounded-[20px] border border-cyan-500/20 bg-[#071018] shadow-[0_8px_40px_rgba(0,0,0,0.6)] group cursor-pointer will-change-transform hover:border-cyan-400/50 hover:shadow-[0_0_40px_rgba(19,230,208,0.2)] transition-[border-color,box-shadow] duration-500"
                    data-col={ci}
                    style={{ transform: "scale(0)" }}
                  >
                    <img
                      src={s.src}
                      alt={s.name}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Gradient vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040d16]/95 via-[#040d16]/30 to-transparent" />
                    {/* Hover ring */}
                    <div className="absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/5 group-hover:ring-cyan-400/20 transition-all duration-500" />

                    {showCaptions && (
                      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex flex-col">
                        <span className="inline-block px-2 py-0.5 mb-1.5 rounded-full bg-cyan-950/80 border border-cyan-400/30 text-[9px] uppercase font-semibold tracking-wider text-cyan-300 backdrop-blur-sm w-fit">
                          {s.role}
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-white leading-tight truncate">
                          {s.name}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

export default ScrollPortraitWall;
