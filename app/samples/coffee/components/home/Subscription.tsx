import { type Ref, useState } from "react";
import { Link } from "react-router";
import { home } from "../../content/home";
import { findPlan, perMonth, plans } from "../../content/plans";
import { store } from "../../content/store";
import { Lines } from "../Lines";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Panel } from "./Panel";
import { PillButton } from "./PillButton";

const text = home.subscription;

export function Subscription({ sectionRef }: { sectionRef: Ref<HTMLElement> }) {
  const [plan, setPlan] = useState(plans[0]);
  return (
    <Panel id={text.id} sectionRef={sectionRef} size="short">
      <div>
        <h2 className="mb-2.5 font-en text-sub leading-tight font-medium tracking-n2">
          <Lines lines={text.title} />
        </h2>
        <div className="mb-4 text-15 font-bold">{text.lead}</div>
        <p className="max-w-text text-fg-2">{text.text}</p>
        <RadioGroup
          name="plan"
          aria-label={text.plansLabel}
          value={plan.id}
          onValueChange={(id) => setPlan(findPlan(id) ?? plan)}
          className="my-6.5 grid-cols-three gap-2.5 max-md:grid-cols-one"
        >
          {plans.map((item, i) => {
            const id = `plan-${i}`;
            return (
              <Label
                key={item.id}
                htmlFor={id}
                className="relative block cursor-pointer border border-line p-4 text-13 leading-loose font-normal has-aria-checked:border-fg has-aria-checked:shadow-picked"
              >
                <RadioGroupItem id={id} value={item.id} className="sr-only" />
                <b className="block text-14 font-bold">{item.name}</b>
                <small className="mt-0.5 block text-11 text-fg-2">{item.homeNote}</small>
                <span className="mt-2.5 block font-en text-17">{perMonth(item.price)}</span>
              </Label>
            );
          })}
        </RadioGroup>
        <PillButton asChild>
          <Link to={store.paths.subscribe(plan.id)}>{text.start}</Link>
        </PillButton>
        <div className="mt-3.5 text-11.5 text-fg-2">{text.note}</div>
      </div>
    </Panel>
  );
}
