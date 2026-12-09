import { Link } from "react-router";
import { home } from "../../content/home";
import { paths } from "../../content/paths";
import { Img } from "../Img";
import { Reveal } from "../Reveal";
import { Phrases } from "../site/Phrases";
import { TextLink } from "../site/TextLink";

export function Capabilities() {
  const text = home.capabilities;
  return (
    <section aria-labelledby="capabilities-title" className="px-gut py-sec">
      <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <h2
          id="capabilities-title"
          className="font-min text-head leading-head font-medium tracking-2 lg:col-span-5"
        >
          <Phrases lines={text.title} />
        </h2>
        <p className="text-15 leading-body tracking-4 text-ink-2 rise-in delay-200 lg:col-span-5 lg:col-start-8">
          {text.lead}
        </p>
      </Reveal>
      <ul className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-3">
        {text.items.map((item, i) => (
          <li key={item.id}>
            <Reveal className="rise-in">
              <Link
                to={`${paths.technology}#${item.id}`}
                className={i === 1 ? "group block md:mt-24" : "group block"}
              >
                <span className="block aspect-4/5 overflow-hidden bg-steel">
                  <Img
                    image={item.image}
                    alt={item.alt}
                    className="grade size-full object-cover transition-transform duration-1000 ease-precise group-hover:scale-104"
                  />
                </span>
                <span className="mt-6 flex items-baseline justify-between gap-4">
                  <span className="font-min text-24 tracking-6 transition-colors duration-300 group-hover:text-blue">
                    {item.name}
                  </span>
                  <span className="font-num text-12 tracking-4 text-mute">{item.spec}</span>
                </span>
                <span className="mt-3 block text-14 leading-relaxed tracking-4 text-ink-2">
                  {item.body}
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-16 flex justify-end">
        <TextLink to={text.link.to}>{text.link.label}</TextLink>
      </div>
    </section>
  );
}
