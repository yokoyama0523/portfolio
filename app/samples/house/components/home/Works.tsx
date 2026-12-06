import { Fragment } from "react";
import { home } from "../../content/home";
import { cx } from "../../lib/cx";
import { Img } from "../Img";
import { Head } from "./Head";
import { cover, section } from "./ui";

const { works } = home;
const framing: Record<string, string> = { eaves: "object-eaves" };

export function Works() {
  return (
    <section className={section} id={works.id}>
      <Head title={works.title} text={works.text} />
      {works.items.map((item, i) => {
        const flip = i % 2 === 1;
        return (
          <article
            key={item.no}
            className={cx(
              "grid items-end gap-col border-t border-line py-work max-md:grid-cols-one",
              flip ? "grid-cols-work-flip" : "grid-cols-work",
            )}
          >
            <div className={cx("aspect-3/2 overflow-hidden", flip && "order-2 max-md:order-0")}>
              <Img
                className={cx(cover, item.focus && framing[item.focus])}
                image={item.image}
                alt={item.alt}
              />
            </div>
            <div className="grid grid-cols-title items-end gap-6 max-md:grid-cols-one max-md:gap-2.5">
              <h3 className="vertical h-work-title font-min text-work leading-snug font-bold tracking-12 max-md:horizontal max-md:h-auto max-md:text-24">
                {item.title}
              </h3>
              <div>
                <div className="mb-2.5 font-min text-12 tracking-20 text-wood">{item.no}</div>
                <dl className="grid grid-cols-spec gap-x-3 gap-y-0.5 text-12">
                  {item.specs.map((spec) => (
                    <Fragment key={spec.term}>
                      <dt className="text-mute">{spec.term}</dt>
                      <dd>{spec.value}</dd>
                    </Fragment>
                  ))}
                </dl>
                <p className="mt-3.5 text-12.5">{item.text}</p>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
