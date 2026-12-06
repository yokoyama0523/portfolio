import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { home } from "../../content/home";
import { revealChildren } from "../../ui";
import { eyebrow, sectionHead, sectionTitle } from "./ui";

const arrow =
  "absolute top-arrow z-2 grid size-11 place-items-center bg-w text-ink transition-opacity duration-400 ease-out-lux disabled:pointer-events-none disabled:opacity-0 max-md:hidden";
const chevron = {
  className: "size-3.5",
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const EDGE_PX = 2;

type Props = {
  id: string;
  kicker?: string;
  title: string;
  hint?: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function Rail({ id, kicker, title, hint, children, footer }: Props) {
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= EDGE_PX,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - EDGE_PX,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: dir * card.getBoundingClientRect().width,
      behavior: smooth ? "smooth" : "auto",
    });
  };

  return (
    <section className="pt-home" id={id} aria-labelledby={`${id}-title`}>
      <div className={sectionHead}>
        {kicker && <p className={`${eyebrow} text-mute`}>{kicker}</p>}
        <h2 id={`${id}-title`} className={sectionTitle}>
          {title}
        </h2>
        {hint && <p className="mt-1 text-11.5 tracking-8 text-mute">{hint}</p>}
      </div>
      <div className="relative">
        <button
          type="button"
          className={`${arrow} left-0`}
          aria-label={home.railPrev}
          disabled={edge.start}
          onClick={() => go(-1)}
        >
          <svg aria-hidden="true" {...chevron}>
            <path d="M10 3 5 8l5 5" />
          </svg>
        </button>
        <div
          className={`grid auto-cols-rail grid-flow-col gap-2 overflow-x-auto overscroll-x-contain scroll-px-2 px-2 scrollbar-none snap-x snap-mandatory stagger-4 *:snap-start ${revealChildren} webkit-scrollbar:hidden max-md:auto-cols-rail-md`}
          ref={rail}
          onScroll={measure}
        >
          {children}
        </div>
        <button
          type="button"
          className={`${arrow} right-0`}
          aria-label={home.railNext}
          disabled={edge.end}
          onClick={() => go(1)}
        >
          <svg aria-hidden="true" {...chevron}>
            <path d="m6 3 5 5-5 5" />
          </svg>
        </button>
      </div>
      {footer}
    </section>
  );
}
