import { Fragment } from "react";
import { company } from "../../content/company";
import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Reveal } from "../Reveal";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { about } = home;

export function About() {
  return (
    <Section id={about.id}>
      <SectionHead label={about.label} title={company.legalName} />
      <SectionBody className="grid grid-cols-two gap-wide max-md:grid-cols-one">
        <Reveal>
          <dl className="grid grid-cols-info gap-x-4 text-12.5">
            {about.rows.map((row, i) => (
              <Fragment key={row.term}>
                <dt
                  className={cn("border-t border-line py-2.25 text-mute rise-in", `stagger-${i}`)}
                >
                  {row.term}
                </dt>
                <dd className={cn("border-t border-line py-2.25 rise-in", `stagger-${i}`)}>
                  {row.value}
                </dd>
              </Fragment>
            ))}
          </dl>
        </Reveal>
        <Reveal>
          <h3 className="mb-2 font-min text-15 font-bold rise-in">{about.newsTitle}</h3>
          <ul>
            {about.news.map((item, i) => (
              <li
                key={item.iso}
                className={cn(
                  "grid grid-cols-news gap-3 border-t border-line py-2.25 text-12.5 rise-in",
                  `stagger-${i + 1}`,
                )}
              >
                <time dateTime={item.iso} className="text-mute">
                  {item.date}
                </time>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </SectionBody>
    </Section>
  );
}
