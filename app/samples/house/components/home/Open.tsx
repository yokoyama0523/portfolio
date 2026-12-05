import { Fragment } from "react";
import { Link } from "react-router";
import { Img } from "~/samples/shared/Img";
import { builder } from "../../content/builder";
import { home } from "../../content/home";
import { cover, section, title } from "./ui";

const { open } = home;

export function Open() {
  return (
    <section className={section} id={open.id}>
      <div className="grid grid-cols-open items-center gap-col-wide max-md:grid-cols-one">
        <div className="aspect-4/3 overflow-hidden">
          <Img className={cover} image={open.image} alt={open.alt} />
        </div>
        <div>
          <div className="font-min text-date leading-none font-bold tracking-2">
            {open.dates.map((item) => (
              <Fragment key={item.date}>
                {item.date}
                <small className="mx-unit text-unit text-wood">{item.day}</small>
              </Fragment>
            ))}
          </div>
          <h3 className={`${title} mt-4.5 mb-2.5`}>{open.title}</h3>
          <p>{open.text}</p>
          <dl className="mt-4 mb-6 grid grid-cols-detail gap-x-3 gap-y-1 text-12.5">
            {open.details.map((detail) => (
              <Fragment key={detail.term}>
                <dt className="text-mute">{detail.term}</dt>
                <dd>{detail.value}</dd>
              </Fragment>
            ))}
          </dl>
          <Link
            className="inline-block bg-sumi px-7.5 py-3.5 text-13 tracking-10 text-white"
            to={builder.paths.openhouse}
          >
            {open.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
