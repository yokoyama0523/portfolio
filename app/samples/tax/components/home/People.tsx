import { home } from "../../content/home";
import { Img } from "../Img";
import { Section } from "./Section";
import { SectionTitle } from "./SectionTitle";

const { people } = home;

export function People() {
  return (
    <Section id={people.id}>
      <SectionTitle>{people.title}</SectionTitle>
      <div className="mt-10 grid grid-cols-two gap-people max-lg:grid-cols-one">
        {people.items.map((person) => (
          <figure key={person.name} className="group">
            <div className="aspect-4/5 overflow-hidden bg-ink">
              <Img
                image={person.image}
                className="mono size-full object-cover transition-filter duration-600 group-hover:filter-none"
              />
            </div>
            <figcaption>
              <h3 className="mt-4.5 flex items-center gap-2.5 text-20 font-bold before:size-2.5 before:flex-none before:rounded-circle before:bg-blue">
                {person.name}
                <small className="ml-1 text-11.5 font-normal text-mute">{person.role}</small>
              </h3>
              <blockquote className="mt-2.5 text-15 leading-cozy font-bold">
                {person.quote}
              </blockquote>
              <p className="mt-1.5 text-mute">{person.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
