import { Fragment } from "react";
import { Img } from "~/samples/shared/Img";
import { home } from "../../content/home";
import { cover, wide } from "../../ui";
import { section, split } from "./ui";

const { shop } = home;
const cell = "border-t border-line py-2.5";

export function Shop() {
  return (
    <section className={section} id={shop.id}>
      <div className={split}>
        <div>
          <div className={`${wide} text-hours leading-none tracking-n3`}>
            {shop.hours}
            <small className="mt-2.5 block font-jp text-11 font-normal tracking-10 text-mute">
              {shop.days}
            </small>
          </div>
          <dl className="mt-8 grid grid-cols-info gap-x-4">
            {shop.rows.map((row) => (
              <Fragment key={row.term}>
                <dt className={`${cell} text-mute`}>{row.term}</dt>
                <dd className={cell}>{row.value}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
        <div className="aspect-4/3 overflow-hidden">
          <Img className={cover} image={shop.image} alt={shop.alt} />
        </div>
      </div>
    </section>
  );
}
