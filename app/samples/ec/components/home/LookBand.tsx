import { Link } from "react-router";
import { image } from "../../assets";
import { looks } from "../../content/catalog";
import { home } from "../../content/home";
import { paths } from "../../content/paths";
import { productById } from "../../store/pricing";
import { Img } from "../Img";
import { Rail } from "./Rail";
import { zoom } from "./ui";

const { looksBand } = home;

export function LookBand() {
  return (
    <Rail
      id={home.looksId}
      kicker={looksBand.eyebrow}
      title={looksBand.title}
      hint={looksBand.hint}
    >
      {looks.map((look) => (
        <article key={look.image}>
          <Link className="group block" to={paths.item(look.items[0])}>
            <figure className="aspect-3/4 overflow-hidden bg-stone">
              <Img
                className={`size-full object-cover ${zoom}`}
                image={image(look.image)}
                alt={look.title}
              />
            </figure>
          </Link>
          <h3 className="mt-4 text-center font-en text-11 tracking-20">{look.title}</h3>
          <p className="mt-1 text-center font-en text-10 tracking-16 text-mute uppercase">
            {looksBand.items(look.items.length)}
          </p>
          <ul className="mt-3 grid justify-items-center gap-1">
            {look.items.map((id) => (
              <li key={id}>
                <Link
                  className="font-en text-11.5 tracking-4 text-body-soft transition-opacity duration-300 hover:opacity-60"
                  to={paths.item(id)}
                >
                  {productById[id].name}
                </Link>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </Rail>
  );
}
