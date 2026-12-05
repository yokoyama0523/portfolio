import { Fragment } from "react";
import { company } from "../../content/company";
import { home } from "../../content/home";
import { SectionHead } from "./SectionHead";
import { inner, sec, wrap } from "./ui";

const { about } = home;

const cell = "border-t border-line py-2.25";

export function About() {
  return (
    <section className={sec} id={about.id}>
      <SectionHead label={about.label} title={company.legalName} />
      <div className={wrap}>
        <div className={`${inner} grid grid-cols-two gap-wide max-md:grid-cols-one`}>
          <div>
            <dl className="grid grid-cols-info gap-x-4 text-12.5">
              {about.rows.map((row) => (
                <Fragment key={row.term}>
                  <dt className={`${cell} text-mute`}>{row.term}</dt>
                  <dd className={cell}>{row.value}</dd>
                </Fragment>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="mb-2 font-min text-15 font-bold">{about.newsTitle}</h3>
            <ul>
              {about.news.map((item) => (
                <li key={item.iso} className={`${cell} grid grid-cols-news gap-3 text-12.5`}>
                  <time dateTime={item.iso} className="text-mute">
                    {item.date}
                  </time>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
