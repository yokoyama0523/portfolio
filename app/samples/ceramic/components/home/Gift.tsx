import { Link } from "react-router";
import { Img } from "~/samples/shared/Img";
import { Lines } from "~/samples/shared/Lines";
import { Reveal } from "~/samples/shared/Reveal";
import { home } from "../../content/home";
import { store } from "../../content/store";
import { photo, reveal } from "../../ui";
import { h2, sec, textLink } from "./ui";

const { gift } = home;

export function Gift() {
  return (
    <section className={`${sec} bg-sumi text-ash`} id={gift.id}>
      <div className="grid grid-cols-two items-center gap-care max-md:grid-cols-one">
        <Reveal className={`${reveal} aspect-4/3 overflow-hidden`}>
          <Img image={gift.image} className={`${photo} opacity-90`} />
        </Reveal>
        <Reveal className={reveal}>
          <h2 className={`${h2} mb-4.5 leading-cozy tracking-20`}>
            <Lines lines={gift.title} />
          </h2>
          <p className="mb-para max-w-text text-on-dark">{gift.text}</p>
          <Link className={`${textLink} mt-4.5 inline-block border-ash`} to={store.paths.checkout}>
            {gift.button}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
