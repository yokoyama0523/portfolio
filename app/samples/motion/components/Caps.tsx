import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap } from "../animation";
import { studio } from "../content/studio";
import { Words } from "./Words";

const { caps } = studio;

export function Caps({ animate }: { animate: boolean }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!animate) return;
      gsap.to("li", {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: "ol", start: "top 75%" },
      });
    },
    { scope: root, dependencies: [animate] },
  );

  return (
    <section
      ref={root}
      className="grid grid-cols-caps gap-gut bg-ink px-gut py-section text-paper max-md:grid-cols-one"
      id={caps.id}
    >
      <h2 className="sticky top-30 self-start text-section leading-none font-bold tracking-n3 max-md:static">
        <Words words={caps.title} />
      </h2>
      <ol>
        {caps.items.map((item, i) => (
          <li
            key={item.title}
            className="grid grid-cols-cap gap-4 border-t border-fog-line py-6.5 opacity-0 lift-item motion-reduce:transform-none motion-reduce:opacity-100"
          >
            <span className="font-serif text-20 text-blue italic brightness-180">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <b className="mb-1.5 block text-22 tracking-n2">{item.title}</b>
              <p className="max-w-cap font-jp text-13 leading-cap text-fog-text">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
