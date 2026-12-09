import { useRef } from "react";
import { home } from "../../content/home";
import { useScrub } from "../../hooks/useScrub";
import { Img } from "../Img";
import { Reveal } from "../Reveal";
import { SectionLabel } from "./SectionLabel";
import { SectionTitle } from "./SectionTitle";

const { flow } = home;

const slide: Keyframe[] = [
  { transform: "translateX(0)" },
  { transform: "translateX(calc(-100% + 100vw))" },
];
const grow: Keyframe[] = [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }];

export function Flow() {
  const pin = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  useScrub(track, slide, { track: pin, start: "pin" });
  useScrub(bar, grow, { track: pin, start: "pin" });
  return (
    <section
      ref={pin}
      id={flow.id}
      aria-label={flow.label}
      data-surface="dark"
      className="relative h-flow bg-ink text-white motion-reduce:h-auto"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:py-sec">
        <div
          ref={track}
          className="flex w-max items-start gap-panel-gap px-gut motion-reduce:w-auto motion-reduce:flex-wrap"
        >
          <Reveal className="w-intro flex-none self-center">
            <SectionLabel tone="dark">{flow.label}</SectionLabel>
            <div className="mt-6">
              <SectionTitle lines={flow.title} />
            </div>
            <p className="mt-5 text-13 leading-body text-on-dark-2 rise-in delay-400">
              {flow.text}
            </p>
          </Reveal>
          <ol className="flex gap-panel-gap motion-reduce:flex-wrap">
            {flow.steps.map((step) => (
              <li key={step.no} className="w-panel flex-none">
                <div className="aspect-4/3 overflow-hidden bg-steel">
                  <Img image={step.image} className="size-full object-cover" />
                </div>
                <div className="mt-6 flex items-baseline gap-4">
                  <span className="font-min text-step leading-none font-medium text-sky tnum">
                    {step.no}
                  </span>
                  <h3 className="font-min text-flow leading-tight font-bold tracking-6">
                    {step.name}
                  </h3>
                </div>
                <p className="mt-4 max-w-text text-13 leading-body text-on-dark-2">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-12 px-gut motion-reduce:hidden max-md:mt-8">
          <span className="block h-px bg-track">
            <span ref={bar} className="block h-full origin-left bg-sky" />
          </span>
        </div>
      </div>
    </section>
  );
}
