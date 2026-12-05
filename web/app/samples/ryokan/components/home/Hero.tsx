import { Img } from "~/samples/shared/Img";
import { Lines } from "~/samples/shared/Lines";
import { home } from "../../content/home";
import { cover } from "../../ui";

const { hero } = home;

export function Hero() {
  return (
    <section
      className="relative h-screen overflow-hidden after:absolute after:inset-0 after:bg-veil"
      aria-label={hero.label}
    >
      <Img
        className={`${cover} animate-zoom motion-reduce:animate-none`}
        image={hero.image}
        alt={hero.alt}
        priority
      />
      <h1 className="vertical absolute top-27.5 right-gut z-2 animate-title font-min text-title leading-relaxed font-normal tracking-22 text-light text-shadow-title motion-reduce:animate-none max-sm:top-22.5 max-sm:right-5 max-sm:text-30">
        <Lines lines={hero.title} />
      </h1>
      <div className="absolute bottom-50 left-gut z-2 animate-sub text-12 tracking-24 text-light motion-reduce:animate-none max-sm:bottom-25 max-sm:left-5">
        <b className="mb-1.5 block font-min text-18 font-normal tracking-30">{hero.place}</b>
        {hero.text}
      </div>
    </section>
  );
}
