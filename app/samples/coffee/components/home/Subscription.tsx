import { type Ref, useState } from "react";
import { Link } from "react-router";
import { Lines } from "~/samples/shared/Lines";
import { home } from "../../content/home";
import { perMonth, plans } from "../../content/plans";
import { store } from "../../content/store";
import { btn, short } from "./ui";

const text = home.subscription;

export function Subscription({ sectionRef }: { sectionRef: Ref<HTMLElement> }) {
  const [plan, setPlan] = useState(plans[0].name);
  return (
    <section ref={sectionRef} id={text.id} className={short}>
      <div>
        <h2 className="mb-2.5 font-en text-sub leading-tight font-medium tracking-n2">
          <Lines lines={text.title} />
        </h2>
        <div className="mb-4 text-15 font-bold">{text.lead}</div>
        <p className="max-w-text text-fg-2">{text.text}</p>
        <fieldset
          className="my-6.5 grid min-w-0 grid-cols-three gap-2.5 max-md:grid-cols-one"
          aria-label={text.plansLabel}
        >
          {plans.map((item) => (
            <label
              key={item.name}
              className="relative block cursor-pointer border border-line p-4 has-checked:border-fg has-checked:shadow-picked"
            >
              <input
                type="radio"
                name="plan"
                value={item.name}
                checked={plan === item.name}
                onChange={() => setPlan(item.name)}
                className="absolute opacity-0"
              />
              <b className="block text-14 font-bold">{item.name}</b>
              <small className="mt-0.5 block text-11 text-fg-2">{item.homeNote}</small>
              <span className="mt-2.5 block font-en text-17">{perMonth(item.price)}</span>
            </label>
          ))}
        </fieldset>
        <Link className={btn} to={`${store.paths.checkout}?sub=1`}>
          {text.start}
        </Link>
        <div className="mt-3.5 text-11.5 text-fg-2">{text.note}</div>
      </div>
    </section>
  );
}
