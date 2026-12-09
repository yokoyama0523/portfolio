import { type RefObject, useRef } from "react";
import { home } from "../../content/home";
import { useMarkScrub } from "../../hooks/useMarkScrub";
import { Img } from "../Img";
import { Readout } from "../Readout";
import { Reveal } from "../Reveal";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { tech } = home;

type Spec = (typeof tech.specs)[number];

const head = "fill-blue stroke-none";
const label = "fill-white stroke-none font-got text-22 tracking-6";
const line = "dash-unit";

function SpecBlock({ spec, drawing }: { spec: Spec; drawing: RefObject<SVGSVGElement | null> }) {
  const block = useRef<HTMLDivElement>(null);
  useMarkScrub(drawing, block, spec.mark);
  return (
    <div
      ref={block}
      className="flex min-h-spec flex-col justify-center border-t border-line py-10 first:border-t-0 last:min-h-0 last:pb-0 max-md:min-h-0 max-md:py-12"
    >
      <Reveal>
        <h3 className="font-got text-12.5 font-medium text-mute">
          <b className="mb-2 block font-min text-step leading-snug font-bold tracking-2 text-ink">
            <Readout value={spec.value} play="seen" />
            {"unit" in spec && <small className="ml-1.5 text-14 tracking-10">{spec.unit}</small>}
          </b>
          {spec.label}
        </h3>
        <p className="mt-3 max-w-text text-13 leading-body text-mute rise-in delay-200">
          {spec.text}
        </p>
      </Reveal>
    </div>
  );
}

export function Tech() {
  const drawing = useRef<SVGSVGElement>(null);
  return (
    <Section id={tech.id}>
      <SectionHead label={tech.label} title={tech.title} text={tech.text} textSize="small" />
      <SectionBody>
        <div className="grid grid-cols-tech gap-wide max-md:grid-cols-one max-md:gap-0">
          <div className="sticky top-sticky self-start max-md:top-0 max-md:z-10 max-md:-mx-gut">
            <Reveal className="relative aspect-video overflow-hidden bg-ink">
              <Img
                image={tech.image}
                alt={tech.alt}
                className="size-full object-cover scan-in delay-100"
              />
              <svg
                ref={drawing}
                className="absolute inset-0 size-full fill-none stroke-blue stroke-mark"
                viewBox="0 0 1280 720"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <g data-mark="length">
                  <line
                    data-line
                    x1="210"
                    y1="545"
                    x2="210"
                    y2="628"
                    pathLength="1"
                    className={line}
                  />
                  <line
                    data-line
                    x1="627"
                    y1="575"
                    x2="627"
                    y2="628"
                    pathLength="1"
                    className={line}
                  />
                  <line
                    data-line
                    x1="210"
                    y1="610"
                    x2="627"
                    y2="610"
                    pathLength="1"
                    className={line}
                  />
                  <path data-label className={head} d="M210 610 l12 -4 v8 z" />
                  <path data-label className={head} d="M627 610 l-12 -4 v8 z" />
                  <text data-label x="418" y="596" textAnchor="middle" className={label}>
                    {tech.marks.length}
                  </text>
                </g>
                <g data-mark="surface">
                  <path data-line d="M330 300 l60 -80 h120" pathLength="1" className={line} />
                  <text data-label x="516" y="226" className={label}>
                    {tech.marks.surface}
                  </text>
                </g>
                <g data-mark="bore">
                  <line
                    data-line
                    x1="640"
                    y1="276"
                    x2="716"
                    y2="276"
                    pathLength="1"
                    className={line}
                  />
                  <line
                    data-line
                    x1="640"
                    y1="562"
                    x2="716"
                    y2="562"
                    pathLength="1"
                    className={line}
                  />
                  <line
                    data-line
                    x1="700"
                    y1="276"
                    x2="700"
                    y2="562"
                    pathLength="1"
                    className={line}
                  />
                  <path data-label className={head} d="M700 276 l-4 12 h8 z" />
                  <path data-label className={head} d="M700 562 l-4 -12 h8 z" />
                  <text
                    data-label
                    x="722"
                    y="419"
                    writingMode="tb"
                    textAnchor="middle"
                    className={label}
                  >
                    {tech.marks.bore}
                  </text>
                </g>
              </svg>
            </Reveal>
          </div>
          <div className="max-md:pt-4">
            {tech.specs.map((spec) => (
              <SpecBlock key={spec.mark} spec={spec} drawing={drawing} />
            ))}
          </div>
        </div>
      </SectionBody>
    </Section>
  );
}
