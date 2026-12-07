import type { Ref } from "react";
import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";

const { hero } = home;

const scaled = { vectorEffect: "non-scaling-stroke" } as const;
const mark = "fill-blue stroke-none";

export function Hero({ ref }: { ref: Ref<HTMLElement> }) {
  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-end overflow-hidden text-white max-md:min-h-hero-md"
      aria-label={hero.label}
    >
      <div className="absolute inset-0 after:absolute after:inset-0 after:bg-hero-fade">
        <Img image={hero.image} priority className="size-full object-cover max-md:object-hero" />
      </div>
      <div className="relative px-gut pb-hero">
        <h1 className="font-min text-hero leading-hero font-bold tracking-6">
          <span className="block">
            <span className="relative inline-block px-figure">
              {hero.figure}
              <svg
                className="absolute inset-x-0 -bottom-tick h-half overflow-visible fill-none stroke-blue stroke-thin"
                viewBox="0 0 100 20"
                preserveAspectRatio="none"
                aria-hidden="true"
                {...scaled}
              >
                <line x1="0" y1="14" x2="100" y2="14" {...scaled} />
                <line x1="0" y1="8" x2="0" y2="20" {...scaled} />
                <line x1="100" y1="8" x2="100" y2="20" {...scaled} />
                <path className={mark} d="M0 14 l7 -2.5 v5 z" />
                <path className={mark} d="M100 14 l-7 -2.5 v5 z" />
                <text
                  x="50"
                  y="6"
                  textAnchor="middle"
                  className={cn(mark, "font-got text-6 tracking-5")}
                >
                  {hero.tolerance}
                </text>
              </svg>
            </span>
            {hero.unit}
          </span>
          <span className="block">{hero.second}</span>
        </h1>
        <p className="mt-5.5 max-w-text text-13.5 text-on-dark">{hero.lead}</p>
        <div className="mt-4.5 flex flex-wrap gap-7 text-11.5 text-on-dark-3">
          {hero.meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
