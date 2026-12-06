import { Fragment } from "react";
import { home } from "../../content/home";
import { Photo } from "../Photo";
import { Section } from "./Section";
import { Split } from "./Split";

const { shop } = home;
const cell = "border-t border-line py-2.5";

export function Shop() {
  return (
    <Section id={shop.id}>
      <Split>
        <div>
          <div className="font-en font-stretch-125% font-bold text-hours leading-none tracking-n3">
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
          <Photo image={shop.image} alt={shop.alt} />
        </div>
      </Split>
    </Section>
  );
}
