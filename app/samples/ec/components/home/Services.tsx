import { Link } from "react-router";
import { image } from "../../assets";
import { home } from "../../content/home";
import { reveal } from "../../ui";
import { Img } from "../Img";
import { sectionTitle } from "./ui";

const { services } = home;

export function Services() {
  return (
    <section
      className="mx-auto mt-home grid max-w-wrap grid-cols-two items-center gap-lay-wide px-gut max-md:grid-cols-one"
      aria-labelledby="services-title"
    >
      <figure className={`aspect-4/3 overflow-hidden bg-stone ${reveal}`}>
        <Img className="size-full object-cover" image={image(services.image)} alt={services.alt} />
      </figure>
      <div>
        <h2 id="services-title" className={`mb-8 ${sectionTitle}`}>
          {services.title}
        </h2>
        <ul className="border-t border-line">
          {services.items.map((item) => (
            <li key={item.title} className={`border-b border-line ${reveal}`}>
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
