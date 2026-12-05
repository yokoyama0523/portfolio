import { Img } from "~/samples/shared/Img";
import { Reveal } from "~/samples/shared/Reveal";
import { home } from "../../content/home";
import { photo, reveal } from "../../ui";
import { head, headText, headTitle, sec } from "./ui";

const { makers } = home;

export function Makers() {
  return (
    <section className={`${sec} bg-ash`} id={makers.id}>
      <Reveal className={head}>
        <h2 className={headTitle}>{makers.title}</h2>
        <p className={`${headText} mt-2.5 text-12`}>{makers.text}</p>
      </Reveal>
      <div className="grid grid-cols-three gap-makers max-md:grid-cols-two max-sm:grid-cols-one">
        {makers.items.map((maker) => (
          <Reveal key={maker.name} className={reveal}>
            <figure>
              <div className="aspect-4/5 overflow-hidden">
                <Img image={maker.image} className={`${photo} saturate-85`} />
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
    </section>
  );
}
