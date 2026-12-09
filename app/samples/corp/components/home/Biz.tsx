import { useState } from "react";
import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";
import { Parallax } from "../Parallax";
import { Reveal } from "../Reveal";
import { HoverPreview } from "./HoverPreview";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { biz } = home;
const images = biz.items.map((item) => item.image);

export function Biz() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <Section id={biz.id}>
      <SectionHead label={biz.label} title={biz.title} text={biz.text} />
      <SectionBody>
        <Reveal>
          <ul className="border-t border-ink" onPointerLeave={() => setActive(null)}>
            {biz.items.map((item, i) => (
              <li
                key={item.name}
                onPointerEnter={() => setActive(i)}
                className={cn("group relative border-b border-line rise-in", `stagger-${i + 1}`)}
              >
                <div className="mt-6 aspect-video overflow-hidden md:hidden">
                  <Img image={item.image} alt={item.alt} className="size-full object-cover" />
                </div>
                <div className="grid grid-cols-biz items-baseline gap-cols py-9 max-lg:grid-cols-two max-md:grid-cols-one max-md:gap-3 max-md:py-6">
                  <h3 className="font-min text-biz leading-tight font-bold tracking-6 transition-transform duration-700 ease-precise group-hover:translate-x-3 max-lg:col-span-2 max-md:col-span-1">
                    {item.name}
                  </h3>
                  <p className="text-13 leading-body text-mute">{item.text}</p>
                  <p className="text-12.5 tracking-4 lg:text-right">{item.scope}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-blue transition-transform duration-700 ease-precise group-hover:scale-x-100"
                />
              </li>
            ))}
          </ul>
        </Reveal>
        <HoverPreview images={images} active={active} />
        <Reveal className="relative mt-20 aspect-21/9 overflow-hidden wipe-in max-md:mt-12 max-md:aspect-4/3">
          <Parallax>
            <Img image={biz.image} alt={biz.alt} className="size-full object-cover zoom-settle" />
          </Parallax>
          <span className="absolute bottom-0 left-0 bg-ink px-3.5 py-1.5 text-11 tracking-10 text-white show-in delay-1000">
            {biz.caption}
          </span>
        </Reveal>
      </SectionBody>
    </Section>
  );
}
