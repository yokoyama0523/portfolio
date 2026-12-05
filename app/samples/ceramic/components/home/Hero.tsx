import { Img } from "~/samples/shared/Img";
import { Lines } from "~/samples/shared/Lines";
import { home } from "../../content/home";

const { hero } = home;

export function Hero() {
  return (
    <section
      className="grid h-screen grid-cols-hero items-stretch pr-gut max-md:h-auto max-md:grid-cols-one max-md:p-0"
      aria-label={hero.label}
    >
      <div className="relative mr-hero-gap overflow-hidden max-md:mt-16 max-md:mr-0 max-md:h-pic-md">
        <Img
          image={hero.image}
          alt={hero.alt}
          priority
          className="h-full w-full object-cover max-md:h-pic-md"
        />
      </div>
      <div className="flex flex-col items-end justify-between pt-27.5 pb-11 max-md:items-start max-md:gap-7 max-md:px-gut max-md:pt-9 max-md:pb-12">
        <div className="flex flex-row-reverse items-start gap-top max-md:w-full max-md:justify-end">
          <h1 className="vertical h-auto font-min text-hero leading-none font-normal tracking-30 max-md:text-34">
            <Lines lines={hero.title} />
            <small className="ml-latin-left block pt-latin font-got text-10 tracking-34 text-sumi-2">
              {hero.latin}
            </small>
          </h1>
          <p className="vertical h-copy font-min text-14 leading-copy tracking-18 max-md:h-copy-md max-md:text-13">
            {hero.copy}
          </p>
        </div>
        <p className="text-right text-11 leading-body tracking-20 text-sumi-2 max-md:text-left">
          <b className="font-normal text-sumi">{hero.exhibition}</b>　{hero.exhibitionDate}
        </p>
      </div>
    </section>
  );
}
