import { home } from "../../content/home";
import { Section } from "./Section";
import { SectionTitle } from "./SectionTitle";

const { why } = home;

export function Why() {
  return (
    <Section id={why.id} split>
      <SectionTitle sticky>{why.title}</SectionTitle>
      <ul>
        {why.items.map((item) => (
          <li key={item.title} className="border-t border-line py-7.5 last:border-b">
            <b className="mb-2 block text-why leading-normal font-bold">{item.title}</b>
            <p className="max-w-lede text-mute">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
