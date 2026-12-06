import { Link } from "react-router";
import { wideImage } from "../../assets";
import { home } from "../../content/home";
import { hidden } from "../../ui";
import { Img } from "../Img";
import { caption, eyebrow, textLink, veil, veilTop } from "./ui";

const { hero } = home;

export function Hero() {
  return (
    <section className="relative -mt-17.25 h-hero min-h-140 overflow-hidden bg-ink text-w max-md:-mt-14.75 max-md:h-hero-md">
      <h1 className={hidden}>{home.meta.title}</h1>
      <Img
        className="absolute inset-0 size-full object-cover motion-safe:animate-settle"
        image={wideImage(hero.image)}
        alt={hero.alt}
        priority
      />
      <div className={veilTop} aria-hidden="true" />
      <div className={veil} aria-hidden="true" />
      <div className={caption}>
        <p className={`${eyebrow} text-on-photo motion-safe:animate-rise`}>{hero.eyebrow}</p>
        <h2 className="font-en text-slide leading-snug font-light tracking-20 uppercase motion-safe:animate-rise-2">
          {hero.title}
        </h2>
        <Link className={`${textLink} mt-1.5 motion-safe:animate-rise-3`} to={hero.to}>
          {hero.link}
        </Link>
      </div>
    </section>
  );
}
