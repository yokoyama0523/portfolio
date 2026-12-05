import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap } from "../animation";
import { studio } from "../content/studio";
import { jp, serif } from "../ui";
import { Words } from "./Words";

const { hero } = studio;

export function Hero({ start }: { start: boolean }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!start) return;
      gsap.to("[data-word]", { y: 0, duration: 1.1, ease: "power4.out", stagger: 0.06 });
      gsap.to("[data-mark]", {
        opacity: 1,
        y: "22%",
        duration: 1.4,
        ease: "power3.out",
        delay: 0.3,
      });
      gsap.from("[data-intro]", {
        opacity: 0,
        y: 12,
        duration: 1,
        delay: 0.6,
        stagger: 0.1,
      });
    },
    { scope: root, dependencies: [start] },
  );

  return (
    <section
      ref={root}
      className="relative flex h-screen flex-col justify-between overflow-hidden px-gut pt-30"
      aria-label={hero.label}
    >
      <h1 className="max-w-title text-title leading-title font-bold tracking-n3">
        <Words words={hero.title} wrap italicClassName={`${serif} tracking-none`} />
      </h1>
      <p
        className={`${jp} absolute top-1/2 left-gut max-w-lead -translate-y-1/2 text-13 leading-loose text-ink-2 max-md:static max-md:mt-6 max-md:translate-none max-md:text-left`}
        data-intro
      >
        {hero.lead}
      </p>
      <div
        className="absolute top-1/2 right-gut -translate-y-1/2 text-right text-12 leading-side text-ink-2 max-md:static max-md:mt-6 max-md:translate-none max-md:text-left"
        data-intro
      >
        <b className="block font-bold text-ink">{hero.side.title}</b>
        {hero.side.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
        <span className={`${jp} block`}>{hero.side.award}</span>
      </div>
      <div
        className="-mx-bleed lift-mark text-mark leading-mark font-black tracking-n5 whitespace-nowrap opacity-0 motion-reduce:opacity-100"
        data-mark
      >
        {hero.mark.start}
        <i className={`${serif} tracking-n2`}>{hero.mark.slash}</i>
        {hero.mark.end}
      </div>
      <div className="absolute right-gut bottom-7 text-11 tracking-20 text-ink-2" data-intro>
        {hero.scroll}
      </div>
    </section>
  );
}
