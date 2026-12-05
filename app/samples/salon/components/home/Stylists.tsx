import { Img } from "~/samples/shared/Img";
import { home } from "../../content/home";
import { cover } from "../../ui";
import { h2, section } from "./ui";

const { stylists } = home;

export function Stylists() {
  return (
    <section className={section} id={stylists.id}>
      <h2 className={h2}>{stylists.title}</h2>
      <div className="mt-list grid grid-cols-four gap-4 max-md:grid-cols-two max-md:gap-3">
        {stylists.items.map((stylist) => (
          <figure key={stylist.name}>
            <div className="aspect-3/4 overflow-hidden">
              <Img
                className={`${cover} object-face`}
                image={stylist.image}
                style={stylist.focus ? { objectPosition: stylist.focus } : undefined}
              />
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
    </section>
  );
}
