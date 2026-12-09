import { useRef } from "react";
import { home } from "../../content/home";
import { useScrub } from "../../hooks/useScrub";
import { Img } from "../Img";
import { Reveal } from "../Reveal";
import { Phrases } from "../site/Phrases";

const open: Keyframe[] = [
  { clipPath: "inset(0% var(--frame-x) var(--frame-b) var(--frame-x))" },
  { clipPath: "inset(0% 0% 0% 0%)" },
];

const settle: Keyframe[] = [{ scale: "1.18" }, { scale: "1" }];

const caption: Keyframe[] = [
  { opacity: 0, translate: "0 12px" },
  { opacity: 0, translate: "0 12px", offset: 0.75 },
  { opacity: 1, translate: "0 0" },
];

export function Hero() {
  const hero = home.hero;
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLParagraphElement>(null);
  useScrub(frame, open, { track, start: "pin" });
  useScrub(photo, settle, { track, start: "pin" });
  useScrub(note, caption, { track, start: "pin" });
  return (
    <section aria-labelledby="hero-title">
      <Reveal className="px-gut pt-hero pb-14">
        <h1
          id="hero-title"
          className="font-min text-display leading-display font-medium tracking-2"
        >
          <Phrases lines={hero.lines} />
        </h1>
        <div className="mt-12 grid lg:grid-cols-12">
          <p className="text-lede leading-body tracking-4 text-ink-2 rise-in delay-500 lg:col-span-5 lg:col-start-8">
            {hero.lead}
          </p>
        </div>
      </Reveal>
      <div ref={track} className="relative h-track">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div
            ref={frame}
            className="frame-narrow md:frame-wide absolute inset-0 motion-safe:clip-frame"
          >
            <div ref={photo} className="size-full motion-safe:scale-118">
              <Img
                image={hero.image}
                alt={hero.alt}
                priority
                className="grade size-full object-cover max-md:object-hero"
              />
            </div>
          </div>
          <p
            ref={note}
            className="absolute bottom-8 left-gut text-12 tracking-8 text-white motion-safe:opacity-0"
          >
            {hero.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
