import { Fragment } from "react";
import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { works } = home;
const specKeys = ["material", "tolerance", "quantity"] as const;
const framing: Record<string, string> = { tip: "object-tip" };

export function Works() {
  return (
    <Section id={works.id}>
      <SectionHead label={works.label} title={works.title} text={works.text} />
      <SectionBody className="grid grid-cols-three gap-works max-md:grid-cols-one">
        {works.items.map((item) => (
          <article key={item.drawing}>
            <div className="relative aspect-4/3 overflow-hidden bg-ink" data-dwg={item.drawing}>
              <Img
                image={item.image}
                className={cn("size-full object-cover", item.focus && framing[item.focus])}
              />
            </div>
            <div>
              <span className="mt-3.5 block text-11 tracking-8 text-blue">
                {works.drawingPrefix} {item.drawing}
              </span>
              <h3 className="mt-0.5 mb-2 font-min text-17 font-bold">{item.name}</h3>
              <dl className="grid grid-cols-spec gap-x-3 text-12">
                {specKeys.map((key) => (
                  <Fragment key={key}>
                    <dt className="text-mute">{works.terms[key]}</dt>
                    <dd>{item[key]}</dd>
                  </Fragment>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </SectionBody>
    </Section>
  );
}
