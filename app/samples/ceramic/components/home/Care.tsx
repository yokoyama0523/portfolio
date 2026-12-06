import { Fragment } from "react";
import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Reveal } from "../Reveal";
import { Section } from "./Section";
import { SectionTitle } from "./SectionTitle";

const { care } = home;

export function Care() {
  return (
    <Section id={care.id}>
      <div className="grid grid-cols-info gap-care max-md:grid-cols-one">
        <Reveal>
          <SectionTitle className="vertical h-auto leading-normal tracking-30 max-md:horizontal">
            {care.title}
          </SectionTitle>
        </Reveal>
        <Reveal>
          <dl className="max-w-notes">
            {care.items.map((item, i) => (
              <Fragment key={item.term}>
                <dt
                  className={cn(
                    "font-min text-17 tracking-16",
                    i > 0 && "mt-5.5 border-t border-line pt-5.5",
                  )}
                >
                  {item.term}
                </dt>
                <dd className="mt-1.5 text-12.5 text-sumi-2">{item.text}</dd>
              </Fragment>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
