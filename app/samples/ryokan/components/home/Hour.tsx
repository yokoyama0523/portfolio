import type { Ref } from "react";
import type { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";
import { Lines } from "../Lines";
import { Reveal } from "../Reveal";

const framing: Record<string, string> = { door: "object-door", tub: "object-tub" };

type Props = {
  hour: (typeof home.hours)[number];
  flip: boolean;
  sectionRef: Ref<HTMLElement>;
};

export function Hour({ hour, flip, sectionRef }: Props) {
  return (
    <section
      ref={sectionRef}
      className="grid min-h-screen grid-cols-two items-center gap-split py-sec pr-gut pl-indent max-lg:min-h-0 max-lg:grid-cols-one max-lg:gap-7 max-lg:pl-gut"
      id={hour.id}
    >
      <Reveal
        className={cn(
          "aspect-4/5 max-h-pic overflow-hidden max-lg:aspect-4/3 max-lg:max-h-none",
          flip && "order-2 max-lg:order-0",
        )}
      >
        <Img
          className={cn(
            "size-full object-cover",
            "focus" in hour && hour.focus && framing[hour.focus],
          )}
          image={hour.image}
          alt={hour.alt}
        />
      </Reveal>
      <Reveal className="max-w-text">
        <div className="mb-4 font-min text-12 tracking-30 text-fg-2">{hour.when}</div>
        <h2 className="mb-5.5 font-min text-hour leading-relaxed font-normal tracking-14">
          <Lines lines={hour.title} />
        </h2>
        {hour.paragraphs.map((text) => (
          <p key={text} className="mb-para text-fg">
            {text}
          </p>
        ))}
        {"list" in hour && hour.list && (
          <ul className="mt-5 border-t border-line text-12.5">
            {hour.list.map((item) => (
              <li
                key={item.term}
                className="grid grid-cols-menu gap-3.5 border-b border-line py-2.25"
              >
                <span className="tracking-14 text-fg-2">{item.term}</span>
                <span>{item.value}</span>
              </li>
            ))}
          </ul>
        )}
        {"photos" in hour && hour.photos && (
          <div className="mt-5.5 grid grid-cols-two gap-3">
            {hour.photos.map((photo) => (
              <div key={photo.src} className="aspect-square overflow-hidden">
                <Img className="size-full object-cover" image={photo} />
              </div>
            ))}
          </div>
        )}
        {"note" in hour && hour.note && (
          <p className="mt-3.5 mb-para text-11.5 text-fg-2">{hour.note}</p>
        )}
      </Reveal>
    </section>
  );
}
