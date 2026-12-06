import { home } from "../../content/home";
import { Img } from "../Img";
import { Reveal } from "../Reveal";
import { Section } from "./Section";
import { SectionHead } from "./SectionHead";

const { makers } = home;

export function Makers() {
  return (
    <Section id={makers.id} tone="ash">
      <SectionHead title={makers.title} text={makers.text} size="small" />
      <div className="grid grid-cols-three gap-makers max-md:grid-cols-two max-sm:grid-cols-one">
        {makers.items.map((maker) => (
          <Reveal key={maker.name}>
            <figure>
              <div className="aspect-4/5 overflow-hidden">
                <Img image={maker.image} className="size-full object-cover saturate-85" />
              </div>
              <figcaption className="mt-4.5">
                <h3 className="font-min text-20 leading-normal font-normal tracking-20">
                  {maker.name}
                  <small className="mt-1 block font-got text-10.5 tracking-22 text-sumi-2">
                    {maker.place}
                  </small>
                </h3>
                <p className="mt-2.5 mb-para text-12 text-sumi-2">{maker.text}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
