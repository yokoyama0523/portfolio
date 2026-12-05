import type { Ref } from "react";
import { cx } from "~/samples/shared/cx";
import { Lines } from "~/samples/shared/Lines";
import { home } from "../../content/home";
import { products, store, yen } from "../../content/store";
import { block, btn, tall } from "./ui";

type Props = {
  bean: (typeof home.beans)[number];
  index: number;
  sectionRef: Ref<HTMLElement>;
  onAdd: () => void;
};

const steps = Array.from({ length: home.roastSteps }, (_, i) => i + 1);

export function Bean({ bean, index, sectionRef, onAdd }: Props) {
  return (
    <section
      ref={sectionRef}
      id={index === 0 ? home.beansId : undefined}
      className={`${block} ${tall}`}
    >
      <div>
        <div className="font-en text-13 text-fg-2">
          {index + 1}
          <i className="ml-0.5 not-italic">/{String(home.beans.length).padStart(2, "0")}</i>
        </div>
        <h2 className="mt-2.5 mb-3.5 font-en text-bean leading-tightest font-medium tracking-n3">
          <Lines lines={bean.title} />
        </h2>
        <div className="mb-4.5 text-15 font-bold">{bean.origin}</div>
        <div className="mb-4.5 flex items-center gap-3.5 text-11.5 text-fg-2">
          <span className="flex gap-1.25">
            {steps.map((n) => (
              <i
                key={n}
                className={cx(
                  "size-2.5 rounded-circle border",
                  n <= bean.roast ? "border-roast bg-roast" : "border-fg",
                )}
              />
            ))}
          </span>
          {bean.roastLabel}
        </div>
        <div className="mb-4.5 flex flex-wrap gap-x-4 gap-y-1.5 text-12">
          {bean.notes.map((note) => (
            <span
              key={note}
              className="before:mr-1.75 before:inline-block before:size-1.75 before:rounded-circle before:bg-roast before:align-middle"
            >
              {note}
            </span>
          ))}
        </div>
        <p className="max-w-text text-fg-2">{bean.text}</p>
        <div className="mt-6.5 flex flex-wrap items-center gap-5.5">
          <div className="font-en text-26 font-medium tracking-n1">
            {yen(products[bean.id].price)}
            <small className="ml-2 font-jp text-11 font-normal text-fg-2">{store.bagSize}</small>
          </div>
          <button type="button" className={`${btn} cursor-pointer`} onClick={onAdd}>
            {home.addLabel}
          </button>
          <span className="text-11.5 text-fg-2">{bean.stock}</span>
        </div>
      </div>
    </section>
  );
}
