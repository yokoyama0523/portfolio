import { cva } from "class-variance-authority";
import { wideImage } from "../../assets";
import { home } from "../../content/home";
import { Img } from "../Img";
import { Caption } from "./Caption";
import { Eyebrow } from "./Eyebrow";
import { TextLink } from "./TextLink";
import { Veil } from "./Veil";

const { hero } = home;

const photo = cva("absolute inset-0 size-full object-cover motion-safe:animate-settle", {
  variants: {
    focus: {
      center: "object-center",
      right: "object-focus-right",
    },
  },
  defaultVariants: { focus: "center" },
});

export function Hero() {
  return (
    <section className="relative -mt-17.25 h-hero min-h-140 overflow-hidden bg-ink text-w max-md:-mt-14.75 max-md:h-hero-md">
      <h1 className="sr-only">{home.meta.title}</h1>
      <Img
        className={photo({ focus: hero.focus })}
        image={wideImage(hero.image)}
        alt={hero.alt}
        priority
      />
      <Veil side="top" />
      <Veil />
      <Caption>
        <Eyebrow className="text-on-photo motion-safe:animate-rise">{hero.eyebrow}</Eyebrow>
        <h2 className="font-en text-slide leading-snug font-light tracking-20 uppercase motion-safe:animate-rise-2">
          {hero.title}
        </h2>
        <TextLink className="mt-1.5 motion-safe:animate-rise-3" to={hero.to}>
          {hero.link}
        </TextLink>
      </Caption>
    </section>
  );
}
