import { Fragment } from "react";
import { company } from "../../content/company";
import { home } from "../../content/home";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { about } = home;

export function About() {
  return (
    <Section id={about.id}>
      <SectionHead label={about.label} title={company.legalName} />
      <SectionBody className="grid grid-cols-two gap-wide max-md:grid-cols-one">
        <div>
          <dl className="grid grid-cols-info gap-x-4 text-12.5">
            {about.rows.map((row) => (
              <Fragment key={row.term}>
                <dt className="border-t border-line py-2.25 text-mute">{row.term}</dt>
                <dd className="border-t border-line py-2.25">{row.value}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="mb-2 font-min text-15 font-bold">{about.newsTitle}</h3>
          <ul>
            {about.news.map((item) => (
              <li
                key={item.iso}
                className="grid grid-cols-news gap-3 border-t border-line py-2.25 text-12.5"
              >
                <time dateTime={item.iso} className="text-mute">
                  {item.date}
                </time>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionBody>
    </Section>
  );
}
