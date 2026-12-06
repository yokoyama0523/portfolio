import { Link } from "react-router";
import { home } from "../../content/home";
import { store } from "../../content/store";
import { Img } from "../Img";
import { Lines } from "../Lines";
import { Reveal } from "../Reveal";
import { Section } from "./Section";
import { SectionTitle } from "./SectionTitle";

const { gift } = home;

export function Gift() {
  return (
    <Section id={gift.id} tone="dark">
      <div className="grid grid-cols-two items-center gap-care max-md:grid-cols-one">
        <Reveal className="aspect-4/3 overflow-hidden">
          <Img image={gift.image} className="size-full object-cover opacity-90" />
        </Reveal>
        <Reveal>
          <SectionTitle className="mb-4.5 leading-cozy tracking-20">
            <Lines lines={gift.title} />
          </SectionTitle>
          <p className="mb-para max-w-text text-on-dark">{gift.text}</p>
          <Link
            className="mt-4.5 inline-block border-b border-ash pb-0.75 text-11 tracking-24"
            to={store.paths.checkout}
          >
            {gift.button}
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
