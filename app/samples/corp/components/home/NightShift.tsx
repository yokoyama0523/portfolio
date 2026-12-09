import { useRef } from "react";
import { home } from "../../content/home";
import { useScrub } from "../../hooks/useScrub";
import { Img } from "../Img";
import { Reveal } from "../Reveal";
import { Phrases } from "../site/Phrases";
import { TextLink } from "../site/TextLink";

const drift: Keyframe[] = [{ translate: "0 -8%" }, { translate: "0 8%" }];

export function NightShift() {
  const text = home.night;
  const track = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  useScrub(layer, drift, { track, start: "enter" });
  return (
    <section
      ref={track}
      aria-labelledby="night-title"
      className="relative flex min-h-svh items-end overflow-hidden bg-graphite px-gut py-sec text-white"
    >
      <div ref={layer} className="absolute -inset-y-band inset-x-0">
        <Img image={text.image} alt={text.alt} className="grade size-full object-cover" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-night-veil max-md:bg-night-veil-narrow"
      />
      <Reveal className="relative grid gap-10 lg:w-1/2">
        <h2 id="night-title" className="font-min text-head leading-head font-medium tracking-2">
          <Phrases lines={text.title} />
        </h2>
        <p className="text-15 leading-body tracking-4 text-on-dark rise-in delay-300">
          {text.body}
        </p>
        <div className="rise-in delay-500">
          <TextLink to={text.link.to} tone="white">
            {text.link.label}
          </TextLink>
        </div>
      </Reveal>
    </section>
  );
}
