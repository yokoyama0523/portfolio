import { Link } from "react-router";
import { Img } from "~/samples/shared/Img";
import { image } from "../../assets";
import { looks } from "../../content/catalog";
import { home } from "../../content/home";
import { paths } from "../../content/paths";
import { reveal } from "../../ui";
import { eyebrow, photo, photoImage, sectionTitle, tones as toneClass } from "./ui";

const tones = home.lookTones;

export function LookBand() {
  return (
    <section
      className="group/band overflow-hidden pt-home"
      id={home.looksId}
      aria-labelledby="looks-title"
    >
      <div className={`mb-band grid justify-items-center gap-3 px-gut text-center ${reveal}`}>
        <p className={eyebrow}>{home.looksBand.eyebrow}</p>
        <h2 id="looks-title" className={sectionTitle}>
          {home.looksBand.title}
        </h2>
        <p className="text-12.5 tracking-8 text-mute">{home.looksBand.hint}</p>
      </div>
      <div className="flex w-max motion-safe:animate-band motion-safe:group-hover/band:paused motion-safe:group-focus-within/band:paused motion-reduce:w-auto motion-reduce:overflow-x-auto">
        {[0, 1].map((half) => (
          <ul
            key={half}
            className={`flex gap-4 pr-4 motion-reduce:pl-4 ${half === 1 ? "motion-reduce:hidden" : ""}`}
            aria-hidden={half === 1}
          >
            {looks.map((look, i) => (
              <li key={look.image}>
                <Link
                  to={paths.item(look.items[0])}
                  tabIndex={half === 1 ? -1 : undefined}
                  className="group block w-band-item"
                >
                  <figure className={`${photo} ${toneClass[tones[i % tones.length]]} aspect-3/4`}>
                    <Img
                      className={`${photoImage} object-18 transition-zoom duration-1600 ease-out-lux group-hover:scale-104`}
                      image={image(look.image)}
                      alt={half === 1 ? "" : look.title}
                    />
                  </figure>
                  <span className="mt-3.5 block text-center text-12.5 tracking-8">
                    {look.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
