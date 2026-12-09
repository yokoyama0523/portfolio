import { type Ref, useRef } from "react";
import { home } from "../../content/home";
import { useScrub } from "../../hooks/useScrub";
import { Img } from "../Img";
import { Readout } from "../Readout";

const { hero } = home;

const drift: Keyframe[] = [{ transform: "translateY(0)" }, { transform: "translateY(30%)" }];

const lift: Keyframe[] = [
  { transform: "translateY(0)", opacity: 1 },
  { transform: "translateY(-18%)", opacity: 0, offset: 0.75 },
  { transform: "translateY(-24%)", opacity: 0 },
];

function Dimension() {
  return (
    <span
      aria-hidden="true"
      className="absolute top-full left-0 flex h-3 w-full -translate-y-1/2 items-center justify-between"
    >
      <span className="absolute inset-y-0 left-0 w-px bg-sky motion-safe:animate-draw-y lag-2500" />
      <span className="absolute inset-y-0 right-0 w-px bg-sky motion-safe:animate-draw-y lag-2500" />
      <span className="absolute inset-x-0 top-1/2 h-px bg-sky motion-safe:animate-draw-x lag-2650" />
      <span className="ml-0.5 size-1.5 rotate-45 border-b border-l border-sky motion-safe:animate-fade lag-3100" />
      <span className="mr-0.5 size-1.5 rotate-45 border-t border-r border-sky motion-safe:animate-fade lag-3100" />
      <span className="absolute left-full ml-3 font-got text-12 leading-none font-normal tracking-4 whitespace-nowrap text-sky motion-safe:animate-slide-x lag-3200">
        {hero.tolerance}
      </span>
    </span>
  );
}

export function Hero({ ref }: { ref: Ref<HTMLElement> }) {
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  useScrub(photo, drift, { track: frame, start: "top" });
  useScrub(copy, lift, { track: frame, start: "top" });
  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-end overflow-hidden bg-ink text-white max-md:min-h-hero-md"
      aria-label={hero.label}
    >
      <div
        ref={frame}
        className="absolute inset-0 overflow-hidden after:absolute after:inset-0 after:bg-hero-fade motion-safe:animate-shutter lag-500"
      >
        <div ref={photo} className="size-full">
          <Img
            image={hero.image}
            priority
            className="size-full object-cover max-md:object-hero motion-safe:animate-settle lag-500"
          />
        </div>
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 h-px bg-sky opacity-0 motion-safe:animate-scan"
      />
      <div ref={copy} className="relative px-gut pb-hero">
        <h1 className="font-min text-hero leading-hero font-bold tracking-6">
          <span className="-mb-3 block overflow-hidden pb-3">
            <span className="block motion-safe:animate-rise lag-700">
              <span className="relative inline-block">
                <Readout value={hero.figure} play="load" />
                <Dimension />
              </span>
              {hero.unit}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="block motion-safe:animate-rise lag-850">{hero.second}</span>
          </span>
        </h1>
        <p className="mt-5.5 max-w-text text-13.5 text-on-dark motion-safe:animate-fade-up lag-1300">
          {hero.lead}
        </p>
        <div className="mt-4.5 flex flex-wrap gap-7 text-11.5 text-on-dark-3 motion-safe:animate-fade-up lag-1450">
          {hero.meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
      <a
        href={hero.scroll.href}
        className="absolute right-gut bottom-hero flex flex-col items-center gap-3 text-11 tracking-16 text-on-dark-3 max-md:hidden motion-safe:animate-fade lag-1800"
      >
        <span className="vertical">{hero.scroll.label}</span>
        <span aria-hidden="true" className="relative h-16 w-px overflow-hidden bg-on-dark-4">
          <span className="absolute inset-x-0 top-0 h-1/3 bg-sky motion-safe:animate-probe lag-2400" />
        </span>
      </a>
    </section>
  );
}
