import { Link } from "react-router";
import { image } from "../../assets";
import { home } from "../../content/home";
import { Img } from "../Img";
import { SectionTitle } from "./SectionTitle";

const { services } = home;

export function Services() {
  return (
    <section
      className="mx-auto mt-home grid max-w-wrap grid-cols-two items-center gap-lay-wide px-gut max-md:grid-cols-one"
      aria-labelledby="services-title"
    >
      <figure className="reveal aspect-4/3 overflow-hidden bg-stone">
        <Img className="size-full object-cover" image={image(services.image)} alt={services.alt} />
      </figure>
      <div>
        <SectionTitle id="services-title" className="mb-8">
          {services.title}
        </SectionTitle>
        <ul className="border-t border-line">
          {services.items.map((item) => (
            <li key={item.title} className="reveal border-b border-line">
              <Link className="group grid grid-cols-head items-center gap-6 py-5.5" to={item.to}>
                <span>
                  <b className="block font-en text-12 font-normal tracking-16 uppercase">
                    {item.title}
                  </b>
                  <span className="mt-2 block text-12 leading-cozy text-mute">{item.text}</span>
                </span>
                <span
                  className="font-en text-10 tracking-20 text-mute uppercase transition-text duration-300 group-hover:text-ink"
                  aria-hidden="true"
                >
                  {services.more}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
