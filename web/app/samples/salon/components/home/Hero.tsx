import { Img } from "~/samples/shared/Img";
import { home } from "../../content/home";
import { salon } from "../../content/salon";
import { cover, wide } from "../../ui";

const { hero } = home;

export function Hero() {
  return (
    <section
      className="grid min-h-screen grid-cols-hero gap-col pl-gut max-md:min-h-0 max-md:grid-cols-one max-md:p-0"
      aria-label={hero.label}
    >
      <div className="@container flex flex-col justify-between pt-27.5 pb-10 max-md:gap-7 max-md:px-gut max-md:pt-9 max-md:pb-6">
        <h1 className="max-w-title text-lead leading-body font-medium tracking-6">{hero.title}</h1>
        <figure className="my-6 mr-thumb-x ml-auto aspect-3/4 w-thumb overflow-hidden max-md:hidden">
          <Img className={cover} image={hero.small} />
        </figure>
        <div>
          <div
            className={`${wide} mt-7 -ml-nudge animate-rise text-mark leading-mark tracking-n5 whitespace-nowrap motion-reduce:animate-none`}
            aria-hidden="true"
          >
            {salon.mark}
            <i className="ml-suffix align-baseline font-stretch-100% text-suffix font-normal tracking-none not-italic">
              {salon.markSuffix}
            </i>
          </div>
          <div className="mt-5.5 flex gap-7 text-11 text-mute">
            {hero.meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="sticky top-0 h-screen overflow-hidden max-md:static max-md:-order-1 max-md:h-hero-md">
        <Img className={`${cover} object-face`} image={hero.large} priority />
      </div>
    </section>
  );
}
