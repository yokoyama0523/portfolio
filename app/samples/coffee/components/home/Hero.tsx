import type { Ref } from "react";
import { home } from "../../content/home";
import { Panel } from "./Panel";
import { Stat } from "./Stat";

const { hero } = home;

export function Hero({ sectionRef }: { sectionRef: Ref<HTMLElement> }) {
  return (
    <Panel sectionRef={sectionRef} size="hero">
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
          <Stat key={fact.label} value={fact.value} label={fact.label} size="fact" />
        ))}
      </div>
      <a
        className="mt-10 inline-block self-start border-b border-fg pb-0.75 text-12"
        href={`#${home.beansId}`}
      >
        {hero.more}
      </a>
    </Panel>
  );
}
