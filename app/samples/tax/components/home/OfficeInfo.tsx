import { Fragment } from "react";
import { cx } from "~/samples/shared/cx";
import { Img } from "~/samples/shared/Img";
import { home } from "../../content/home";
import { sec } from "./ui";

const { officeInfo } = home;

const cell = "border-b border-line py-2.5";

export function OfficeInfo() {
  return (
    <section className={sec}>
      <div className="grid grid-cols-office items-center gap-office max-lg:grid-cols-one">
        <figure>
          <div className="aspect-4/3 overflow-hidden">
            <Img image={officeInfo.image} alt={officeInfo.alt} className="size-full object-cover" />
          </div>
          <figcaption className="mt-2 text-11 text-mute">{officeInfo.caption}</figcaption>
        </figure>
        <dl className="grid grid-cols-info gap-x-4">
          {officeInfo.rows.map((row) => (
            <Fragment key={row.term}>
              <dt className={`${cell} text-12 text-mute`}>{row.term}</dt>
              <dd className={cx(cell, row.numeric && "num")}>{row.value}</dd>
            </Fragment>
          ))}
        </dl>
      </div>
    </section>
  );
}
