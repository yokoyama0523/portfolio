import type { Ref } from "react";
import { home } from "../../content/home";
import { lead, short, title, value } from "./ui";

const { brew } = home;

export function Brew({ sectionRef }: { sectionRef: Ref<HTMLElement> }) {
  return (
    <section ref={sectionRef} id={brew.id} className={short}>
      <div>
        <h3 className={title}>{brew.title}</h3>
        <div className={lead}>{brew.lead}</div>
        <div className="mb-4.5 flex flex-wrap gap-8 text-11.5 text-fg-2">
          {brew.recipe.map((item) => (
            <div key={item.label}>
              <b className={`${value} text-24`}>{item.value}</b>
              {item.label}
            </div>
          ))}
        </div>
        <ol>
          {brew.steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-step gap-3 border-t border-line py-3.5 text-12.5"
            >
              <span className="font-en text-18 text-fg-2">{i + 1}</span>
              <div className="text-fg-2">
                <b className="block font-bold text-fg">{step.title}</b>
                {step.text}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
