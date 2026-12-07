import type { Ref } from "react";
import { home } from "../../content/home";
import { Img } from "../Img";

const { hero } = home;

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
            <span className="relative inline-block">
              {hero.figure}
              <span
                aria-hidden="true"
                className="absolute top-full left-0 flex h-3 w-full -translate-y-1/2 items-center justify-between border-x border-sky"
              >
                <span className="absolute inset-x-0 top-1/2 h-px bg-sky" />
                <span className="ml-px size-1.5 rotate-45 border-b border-l border-sky" />
                <span className="mr-px size-1.5 rotate-45 border-t border-r border-sky" />
                <span className="absolute left-full ml-3 font-got text-12 leading-none font-normal tracking-4 whitespace-nowrap text-sky">
                  {hero.tolerance}
                </span>
              </span>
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
