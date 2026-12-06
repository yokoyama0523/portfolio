import type { Ref } from "react";
import { home } from "../../content/home";
import { Panel } from "./Panel";
import { PanelHead } from "./PanelHead";
import { Stat } from "./Stat";

const { brew } = home;

export function Brew({ sectionRef }: { sectionRef: Ref<HTMLElement> }) {
  return (
    <Panel id={brew.id} sectionRef={sectionRef} size="short">
      <div>
        <PanelHead title={brew.title} lead={brew.lead} />
        <div className="mb-4.5 flex flex-wrap gap-8 text-11.5 text-fg-2">
          {brew.recipe.map((item) => (
            <Stat key={item.label} value={item.value} label={item.label} size="recipe" />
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
    </Panel>
  );
}
