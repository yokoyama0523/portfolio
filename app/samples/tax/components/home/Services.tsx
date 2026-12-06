import { home } from "../../content/home";
import { Section } from "./Section";
import { SectionTitle } from "./SectionTitle";

const { services } = home;

export function Services() {
  return (
    <Section id={services.id} split>
      <SectionTitle sticky>{services.title}</SectionTitle>
      <div>
        {services.items.map((item) => (
          <div
            key={item.title}
            className="grid grid-cols-svc items-baseline gap-6 border-t border-line py-6 last:border-b max-sm:grid-cols-one max-sm:gap-1"
          >
            <h3 className="text-16 font-bold">{item.title}</h3>
            <p className="text-mute">{item.text}</p>
            <div className="num text-15 font-light tracking-n1 whitespace-nowrap">
              {item.price}
              <small className="ml-1 text-11 text-mute">{item.note}</small>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
