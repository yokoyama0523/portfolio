import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap } from "../animation";
import { studio } from "../content/studio";
import { jp } from "../ui";

export function Numbers({ animate }: { animate: boolean }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!animate) return;
      for (const element of gsap.utils.toArray<HTMLElement>("[data-n]")) {
        const to = Number(element.dataset.n);
        element.textContent = "0";
        const counter = { v: 0 };
        gsap.to(counter, {
          v: to,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 85%", once: true },
          onUpdate: () => {
            element.textContent = String(Math.round(counter.v));
          },
        });
      }
    },
    { scope: root, dependencies: [animate] },
  );

  return (
    <section
      ref={root}
      className="grid grid-cols-nums gap-gut border-y border-line bg-fog px-gut py-band backdrop-blur-sm max-md:grid-cols-one max-md:gap-7 max-md:py-band-md"
    >
      {studio.numbers.map((item) => (
        <div key={item.label} className="flex flex-col gap-1.5">
          <b
            className="text-num leading-num font-black tracking-n5 tabular-nums"
            data-n={item.value}
          >
            {item.value}
          </b>
          <span className={`${jp} text-13 text-ink-2`}>{item.label}</span>
        </div>
      ))}
    </section>
  );
}
