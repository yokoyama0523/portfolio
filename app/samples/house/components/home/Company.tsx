import { Fragment } from "react";
import { home } from "../../content/home";
import { Head } from "./Head";
import { section } from "./ui";

const { company } = home;
const cell = "border-t border-line py-2.25";

export function Company() {
  return (
    <section className={section} id={company.id}>
      <Head title={company.title} />
      <div className="grid grid-cols-co gap-col-wide max-md:grid-cols-one">
        <div>
          <b className="mb-3 block font-min text-22 font-bold tracking-10">{company.storyTitle}</b>
          <p>{company.story}</p>
        </div>
        <dl className="grid grid-cols-profile gap-x-4 text-12.5">
          {company.rows.map((row) => (
            <Fragment key={row.term}>
              <dt className={`${cell} text-mute`}>{row.term}</dt>
              <dd className={cell}>{row.value}</dd>
            </Fragment>
          ))}
        </dl>
      </div>
    </section>
  );
}
