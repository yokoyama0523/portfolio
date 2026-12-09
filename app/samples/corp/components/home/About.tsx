import { Fragment } from "react";
import { company } from "../../content/company";
import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";
import { Parallax } from "../Parallax";
import { Reveal } from "../Reveal";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { about } = home;

export function About() {
  return (
    <Section id={about.id}>
      <SectionHead label={about.label} title={company.legalName} />
      <SectionBody>
        <Reveal className="relative mb-16 aspect-21/9 overflow-hidden wipe-in max-md:mb-10 max-md:aspect-4/3">
          <Parallax>
            <Img
              image={about.image}
              alt={about.alt}
              className="size-full object-cover zoom-settle"
            />
          </Parallax>
          <span className="absolute bottom-0 left-0 bg-ink px-3.5 py-1.5 text-11 tracking-10 text-white show-in delay-1000">
            {about.caption}
          </span>
        </Reveal>
      </SectionBody>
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
