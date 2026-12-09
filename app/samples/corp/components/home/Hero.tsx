import { type Ref, useRef } from "react";
import { home } from "../../content/home";
import { useScrub } from "../../hooks/useScrub";
import { Img } from "../Img";
import { Readout } from "../Readout";

const { hero } = home;

const lift: Keyframe[] = [
  { transform: "translateY(0)", opacity: 1 },
  { transform: "translateY(-18%)", opacity: 0, offset: 0.75 },
  { transform: "translateY(-24%)", opacity: 0 },
];

const drift: Keyframe[] = [{ transform: "translateY(0)" }, { transform: "translateY(22%)" }];

function Dimension() {
  return (
    <span
      aria-hidden="true"
      className="absolute top-full left-0 flex h-3 w-full -translate-y-1/2 items-center justify-between"
    >
      <span className="absolute inset-y-0 left-0 w-px bg-sky motion-safe:animate-draw-y lag-3300" />
      <span className="absolute inset-y-0 right-0 w-px bg-sky motion-safe:animate-draw-y lag-3300" />
      <span className="absolute inset-x-0 top-1/2 h-px bg-sky motion-safe:animate-draw-x lag-3450" />
      <span className="ml-0.5 size-1.5 rotate-45 border-b border-l border-sky motion-safe:animate-fade lag-3900" />
      <span className="mr-0.5 size-1.5 rotate-45 border-t border-r border-sky motion-safe:animate-fade lag-3900" />
      <span className="absolute left-full ml-3 font-got text-12 leading-none font-normal tracking-4 whitespace-nowrap text-sky motion-safe:animate-slide-x lag-4000">
        {hero.tolerance}
      </span>
    </span>
  );
}

type Props = { ref: Ref<HTMLElement> };

export function Hero({ ref }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  useScrub(copy, lift, { track: frame, start: "top" });
  useScrub(photo, drift, { track: frame, start: "top" });
  return (
    <section
      ref={ref}
      className="relative flex min-h-svh items-end overflow-hidden bg-ink text-white"
      aria-label={hero.label}
    >
      <div ref={frame} className="absolute inset-0">
        <div ref={photo} className="absolute inset-0">
          <Img
            image={hero.image}
            alt={hero.alt}
            priority
            className="size-full object-cover motion-safe:animate-push lag-900 max-md:object-hero"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-hero-veil max-md:bg-hero-veil-narrow" />
        <p className="absolute right-gut bottom-hero grid justify-items-end gap-1 text-11.5 tracking-6 text-on-dark-3 max-md:top-22 max-md:right-auto max-md:bottom-auto max-md:left-gut max-md:justify-items-start motion-safe:animate-fade lag-2600">
          <span className="text-sky">{hero.caption.place}</span>
          <span>{hero.caption.text}</span>
        </p>
      </div>
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 h-16 w-px overflow-hidden bg-track motion-safe:animate-fade lag-2600 max-md:hidden"
      >
        <span className="block size-full bg-white motion-safe:animate-cue" />
      </span>
      <div ref={copy} className="relative px-gut pb-hero">
        <h1 className="font-min text-hero leading-hero font-bold tracking-6">
          <span className="-mb-3 block overflow-hidden pb-3">
            <span className="block motion-safe:animate-rise lag-1500">
              <span className="relative inline-block">
                <Readout value={hero.figure} play="load" />
                <Dimension />
              </span>
              {hero.unit}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="block motion-safe:animate-rise lag-1650">{hero.second}</span>
          </span>
        </h1>
        <p className="mt-5.5 max-w-text text-13.5 text-on-dark motion-safe:animate-fade-up lag-2100">
          {hero.lead}
        </p>
        <div className="mt-4.5 flex flex-wrap gap-7 text-11.5 text-on-dark-3 motion-safe:animate-fade-up lag-2250">
          {hero.meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
