import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";
import { Readout } from "../Readout";
import { Reveal } from "../Reveal";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { tech } = home;

const mark = "fill-blue stroke-none show-in";
const label = "fill-white stroke-none font-got text-22 tracking-6 show-in";
const specDelays = ["", "md:delay-150", "md:delay-300"];

export function Tech() {
  return (
    <Section id={tech.id}>
      <SectionHead label={tech.label} title={tech.title} text={tech.text} textSize="small" />
      <SectionBody>
        <Reveal className="relative aspect-video overflow-hidden bg-ink">
          <Img
            image={tech.image}
            alt={tech.alt}
            className="size-full object-cover scan-in delay-100"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 -top-full h-full border-b border-sky bg-linear-to-t from-sky/30 to-transparent to-40% sweep-in"
          />
          <svg
            className="absolute inset-0 size-full fill-none stroke-blue stroke-mark"
            viewBox="0 0 1280 720"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              x1="210"
              y1="545"
              x2="210"
              y2="628"
              pathLength="1"
              className="stroke-in delay-1100"
            />
            <line
              x1="627"
              y1="575"
              x2="627"
              y2="628"
              pathLength="1"
              className="stroke-in delay-1100"
            />
            <line
              x1="210"
              y1="610"
              x2="627"
              y2="610"
              pathLength="1"
              className="stroke-in delay-1300"
            />
            <path className={cn(mark, "delay-2000")} d="M210 610 l12 -4 v8 z" />
            <path className={cn(mark, "delay-2000")} d="M627 610 l-12 -4 v8 z" />
            <text x="418" y="596" textAnchor="middle" className={cn(label, "delay-2100")}>
              {tech.marks.length}
            </text>
            <line
              x1="640"
              y1="276"
              x2="716"
              y2="276"
              pathLength="1"
              className="stroke-in delay-1500"
            />
            <line
              x1="640"
              y1="562"
              x2="716"
              y2="562"
              pathLength="1"
              className="stroke-in delay-1500"
            />
            <line
              x1="700"
              y1="276"
              x2="700"
              y2="562"
              pathLength="1"
              className="stroke-in delay-1700"
            />
            <path className={cn(mark, "delay-2300")} d="M700 276 l-4 12 h8 z" />
            <path className={cn(mark, "delay-2300")} d="M700 562 l-4 -12 h8 z" />
            <text
              x="722"
              y="419"
              writingMode="tb"
              textAnchor="middle"
              className={cn(label, "delay-2400")}
            >
              {tech.marks.bore}
            </text>
            <path d="M330 300 l60 -80 h120" pathLength="1" className="stroke-in delay-1900" />
            <text x="516" y="226" className={cn(label, "delay-2600")}>
              {tech.marks.surface}
            </text>
          </svg>
        </Reveal>
        <Reveal className="mt-10 grid grid-cols-three gap-cols max-md:grid-cols-one">
          {tech.specs.map((spec, i) => (
            <div key={spec.label} className={cn("rise-in", specDelays[i])}>
              <h3 className="font-got text-12.5 font-medium text-mute">
                <b className="mb-1.5 block font-min text-value leading-snug font-bold tracking-2 text-ink">
                  <Readout value={spec.value} play="seen" />
                  {spec.unit && <small className="ml-1.5 text-12 tracking-10">{spec.unit}</small>}
                </b>
                {spec.label}
              </h3>
              <p className="mt-2 text-12.5 text-mute">{spec.text}</p>
            </div>
          ))}
        </Reveal>
      </SectionBody>
    </Section>
  );
}
