import { home } from "../../content/home";
import { Photo } from "../Photo";
import { Section } from "./Section";
import { SectionTitle } from "./SectionTitle";

const { stylists } = home;

export function Stylists() {
  return (
    <Section id={stylists.id}>
      <SectionTitle>{stylists.title}</SectionTitle>
      <div className="mt-list grid grid-cols-four gap-4 max-md:grid-cols-two max-md:gap-3">
        {stylists.items.map((stylist) => (
          <figure key={stylist.name}>
            <div className="aspect-3/4 overflow-hidden">
              <Photo image={stylist.image} focus={stylist.focus ?? "face"} />
            </div>
            <figcaption>
              <div className="mt-3.5 text-14 font-medium">
                {stylist.name}
                <small className="block font-en text-11 font-normal tracking-none text-mute">
                  {stylist.latin}
                </small>
              </div>
              <p className="mt-1 text-11.5 text-mute">{stylist.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
