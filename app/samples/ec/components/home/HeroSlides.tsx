import { useState } from "react";
import { Link } from "react-router";
import { Img } from "~/samples/shared/Img";
import { image } from "../../assets";
import { home } from "../../content/home";
import { hidden } from "../../ui";
import { eyebrow, photo, photoImage, textLink, tones } from "./ui";

const slideClass =
  "group/slide invisible absolute inset-0 opacity-0 slide-out data-on:visible data-on:z-1 data-on:opacity-100 data-on:slide-in motion-reduce:transition-none motion-reduce:data-on:transition-none";
const cap =
  "absolute inset-x-0 bottom-cap z-2 grid justify-items-center gap-3 px-gut text-center before:absolute before:-top-12 before:-bottom-10 before:inset-x-1/2 before:-z-1 before:w-glow before:-translate-x-1/2 before:glow max-md:bottom-cap-md max-md:before:hidden";
const bar =
  "relative block h-px overflow-hidden bg-dot after:absolute after:inset-0 after:origin-left after:scale-x-0 after:bg-ink group-data-on/dot:after:scale-x-100 motion-safe:group-data-on/dot:after:animate-progress motion-safe:group-data-hold/hero:after:paused";
const glyph = {
  className: "size-5.5",
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const { hero } = home;
const total = hero.slides.length;

export function HeroSlides() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setActive((i) => (i + 1) % total);

  return (
    <section
      className="group/hero relative -mt-17 h-hero min-h-140 overflow-hidden max-md:-mt-14.5 max-md:h-hero-md"
      data-hold={paused || undefined}
      aria-roledescription="carousel"
      aria-label={hero.label}
    >
      <h1 className={hidden}>{hero.heading}</h1>
      {hero.slides.map((slide, i) => (
        <section
          key={slide.id}
          className={slideClass}
          data-on={i === active || undefined}
          aria-roledescription="slide"
          aria-label={hero.slideLabel(i + 1, total)}
          aria-hidden={i !== active}
          inert={i !== active}
        >
          <div className="grid h-full grid-cols-two max-md:h-slide-md max-md:grid-cols-one">
            {slide.images.map((item, k) => (
              <figure
                key={item.name}
                className={`${photo} ${tones[item.tone]} h-full ${k > 0 ? "max-md:hidden" : ""}`}
              >
                <Img
                  className={`${photoImage} object-22 motion-safe:group-data-on/slide:animate-settle motion-safe:group-data-hold/hero:group-data-on/slide:paused`}
                  image={image(item.name)}
                  alt={item.alt}
                  priority={i === 0 && k === 0}
                />
              </figure>
            ))}
          </div>
          <div className={cap}>
            <p className={`${eyebrow} motion-safe:group-data-on/slide:animate-rise`}>
              {slide.eyebrow}
            </p>
            <p className="text-slide leading-snug font-light tracking-14 motion-safe:group-data-on/slide:animate-rise-2">
              {slide.title}
            </p>
            <Link
              className={`${textLink} text-13 motion-safe:group-data-on/slide:animate-rise-3`}
              to={slide.to}
            >
              {slide.link}
            </Link>
          </div>
        </section>
      ))}
      <div className="absolute bottom-ctl left-gut z-3 flex items-center gap-1.5 max-md:bottom-ctl-md">
        {hero.slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className="group/dot h-6 w-10 cursor-pointer border-0 bg-none p-0"
            data-on={i === active || undefined}
            aria-label={hero.tab(i + 1)}
            aria-current={i === active}
            onClick={() => setActive(i)}
          >
            <i className={bar} onAnimationEnd={i === active ? next : undefined} />
          </button>
        ))}
        <button
          type="button"
          className="ml-1.5 hidden size-7 cursor-pointer border-0 bg-none p-1.75 text-ink motion-safe:grid motion-safe:place-items-center"
          aria-pressed={paused}
          aria-label={paused ? hero.play : hero.pause}
          onClick={() => setPaused(!paused)}
        >
          {paused ? (
            <svg aria-hidden="true" {...glyph}>
              <path d="M5 3.5v9l7-4.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg aria-hidden="true" {...glyph}>
              <path d="M5.5 3.5v9M10.5 3.5v9" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
