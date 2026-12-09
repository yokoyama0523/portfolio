import { useRef } from "react";
import { home } from "../../content/home";
import { useScrub } from "../../hooks/useScrub";
import { Reveal } from "../Reveal";
import { SectionLabel } from "./SectionLabel";

const { statement } = home;

const fill: Keyframe[] = [{ opacity: 0.14 }, { opacity: 1 }];

function Line({ phrases }: { phrases: readonly string[] }) {
  const line = useRef<HTMLSpanElement>(null);
  useScrub(line, fill, { track: line, start: "read" });
  return (
    <span ref={line} className="block">
      {phrases.map((phrase) => (
        <span key={phrase} className="inline-block">
          {phrase}
        </span>
      ))}
    </span>
  );
}

export function Statement() {
  return (
    <section className="px-gut pt-sec pb-lift">
      <Reveal className="grid grid-cols-head gap-6 max-md:grid-cols-one max-md:gap-4">
        <SectionLabel>{statement.label}</SectionLabel>
        <div>
          <p className="font-min text-statement leading-statement font-medium tracking-4">
            {statement.lines.map((phrases) => (
              <Line key={phrases.join("")} phrases={phrases} />
            ))}
          </p>
          <p className="mt-10 flex items-baseline gap-4 text-12 text-mute rise-in">
            <span>{statement.role}</span>
            <span className="font-min text-18 font-medium tracking-16 text-ink">
              {statement.name}
            </span>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
