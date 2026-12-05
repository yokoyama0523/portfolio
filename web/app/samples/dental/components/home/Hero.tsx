import { hero } from "../../assets";
import { home } from "../../content/home";

const text = home.hero;
const copyAnimations = ["animate-copy-1", "animate-copy-2"];

export function Hero() {
  return (
    <section
      className="relative mx-6 h-hero overflow-hidden rounded-box bg-mist max-lg:h-hero-lg max-md:mx-3 max-md:h-hero-md"
      aria-label={text.lines.join("")}
    >
      <img
        className="size-full animate-hero object-cover object-hero motion-reduce:animate-none max-md:object-hero-md"
        src={hero.src}
        srcSet={hero.srcSet}
        sizes="(min-width: 1081px) calc(100vw - 48px), (min-width: 861px) 140vw, 260vw"
        width={hero.width}
        height={hero.height}
        alt={text.alt}
        fetchPriority="high"
        decoding="async"
      />
      <h1 className="vertical absolute top-hero-y left-hero-copy flex flex-col items-start gap-3.5 font-min text-hero font-semibold leading-none tracking-24 max-md:top-6 max-md:left-21 max-md:gap-2.5 max-md:text-21">
        {text.lines.map((line, i) => (
          <span
            key={line}
            className={`block bg-paper pr-copy-x pl-copy-x pt-copy-top pb-copy-bottom motion-reduce:animate-none ${copyAnimations[i]}`}
          >
            {line}
          </span>
        ))}
      </h1>
      <p className="vertical absolute bottom-hero-y left-hero-sub flex flex-col items-start gap-2 text-14 leading-none tracking-20 max-md:bottom-6 max-md:left-5 max-md:gap-1.5 max-md:text-12">
        {text.sub.map((line) => (
          <span
            key={line}
            className="block animate-copy-3 bg-paper pr-sub-x pl-sub-x pt-sub-top pb-sub-bottom motion-reduce:animate-none"
          >
            {line}
          </span>
        ))}
      </p>
    </section>
  );
}
