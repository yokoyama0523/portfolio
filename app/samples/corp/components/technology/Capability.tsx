import { technologyPage } from "../../content/technology";
import { Img } from "../Img";
import { Reveal } from "../Reveal";
import { SpecList } from "../site/SpecList";

type Item = (typeof technologyPage.capabilities)[number];

export function Capability({ item }: { item: Item }) {
  return (
    <section id={item.id} aria-labelledby={`${item.id}-title`} className="scroll-mt-sticky">
      <Reveal>
        <div className="wipe-in aspect-16/10 overflow-hidden bg-steel">
          <Img
            image={item.image}
            alt={item.alt}
            className="grade zoom-settle size-full object-cover"
          />
        </div>
        <div className="mt-10 grid gap-10 xl:grid-cols-2">
          <div>
            <p className="text-13 tracking-8 text-mute">{item.name}</p>
            <h2
              id={`${item.id}-title`}
              className="mt-4 font-min text-sub leading-head font-medium tracking-2"
            >
              {item.title}
            </h2>
            <p className="mt-6 text-15 leading-body tracking-4 text-ink-2">{item.body}</p>
          </div>
          <div>
            <h3 className="sr-only">{technologyPage.specLabel}</h3>
            <SpecList rows={item.specs.map((spec) => ({ term: spec.label, detail: spec.value }))} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
