import { Fragment } from "react";
import { cx } from "~/samples/shared/cx";
import { Reveal } from "~/samples/shared/Reveal";
import { home } from "../../content/home";
import { reveal } from "../../ui";
import { h2, sec } from "./ui";

const { care } = home;

export function Care() {
  return (
    <section className={sec} id={care.id}>
      <div className="grid grid-cols-info gap-care max-md:grid-cols-one">
        <Reveal className={reveal}>
          <h2 className={`${h2} vertical h-auto leading-normal tracking-30 max-md:horizontal`}>
            {care.title}
          </h2>
        </Reveal>
        <Reveal className={reveal}>
          <dl className="max-w-notes">
            {care.items.map((item, i) => (
              <Fragment key={item.term}>
                <dt
                  className={cx(
                    "font-min text-17 tracking-16",
                    i > 0 && "mt-5.5 border-t border-line pt-5.5",
                  )}
                >
                  {item.term}
                </dt>
                <dd className="mt-1.5 text-12.5 text-sumi-2">{item.text}</dd>
              </Fragment>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
