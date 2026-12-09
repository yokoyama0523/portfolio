import { Fragment } from "react";
import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";
import { Parallax } from "../Parallax";
import { Reveal } from "../Reveal";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { works } = home;
const specKeys = ["material", "tolerance", "quantity"] as const;
const layouts = [
  { place: "col-span-7", shape: "aspect-4/3" },
  { place: "col-span-4 col-start-9 mt-lift", shape: "aspect-4/5" },
  { place: "col-span-6 col-start-3 -mt-head", shape: "aspect-video" },
];

export function Works() {
  return (
    <Section id={works.id}>
      <SectionHead label={works.label} title={works.title} text={works.text} />
      <SectionBody className="grid grid-cols-12 gap-x-works gap-y-16 max-md:grid-cols-one max-md:gap-y-12">
        {works.items.map((item, i) => (
          <Reveal
            key={item.drawing}
            className={cn(layouts[i].place, "max-md:col-span-1 max-md:col-start-1 max-md:mt-0")}
          >
            <article className="group">
              <div className={cn("relative overflow-hidden bg-ink wipe-in", layouts[i].shape)}>
                <Parallax>
                  <Img
                    image={item.image}
                    className="size-full object-cover transition-transform duration-1200 ease-precise zoom-settle group-hover:scale-105"
                  />
                </Parallax>
              </div>
              <div className="mt-4 rise-in delay-500">
                <span className="block text-11 tracking-8 text-blue tnum">
                  {works.drawingPrefix} {item.drawing}
                </span>
                <h3 className="mt-1 font-min text-18 font-bold tracking-4 break-keep">
                  {item.name}
                </h3>
                <dl className="mt-3 grid grid-cols-spec gap-x-3 text-12">
                  {specKeys.map((key) => (
                    <Fragment key={key}>
                      <dt className="text-mute">{works.terms[key]}</dt>
                      <dd>{item[key]}</dd>
                    </Fragment>
                  ))}
                </dl>
              </div>
            </article>
          </Reveal>
        ))}
      </SectionBody>
    </Section>
  );
}
