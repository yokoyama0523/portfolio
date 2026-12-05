import type { Ref } from "react";
import { home } from "../../content/home";
import { tall, value } from "./ui";

const { hero } = home;

export function Hero({ sectionRef }: { sectionRef: Ref<HTMLElement> }) {
  return (
    <section ref={sectionRef} className={`flex flex-col justify-center ${tall}`}>
      <div className="mb-4.5 font-en text-14 text-fg-2">{hero.en}</div>
      <h1 className="text-hero leading-hero font-bold tracking-2">
        {hero.title.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h1>
      <p className="mt-6.5 max-w-text text-14">{hero.lead}</p>
      <div className="mt-9 flex flex-wrap gap-x-8 gap-y-2 text-11.5 text-fg-2">
        {hero.facts.map((fact) => (
          <div key={fact.label}>
            <b className={`${value} text-fact tracking-n1`}>{fact.value}</b>
            {fact.label}
          </div>
        ))}
      </div>
      <a
        className="mt-10 inline-block border-b border-fg pb-0.75 text-12"
        href={`#${home.beansId}`}
      >
        {hero.more}
      </a>
    </section>
  );
}
