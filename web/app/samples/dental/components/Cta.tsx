import { Link } from "react-router";
import { Lines } from "~/samples/shared/Lines";
import { clinic, reserveLabel } from "../content/clinic";
import { home } from "../content/home";
import { btn, h2, prose, telNote, telNumber } from "./ui";

type Props = { title: string; text: readonly string[] };

export function Cta({ title, text }: Props) {
  return (
    <section
      className="mx-6 mt-35 rounded-box bg-mist max-md:mx-3 max-md:mt-24"
      aria-labelledby="cta-title"
    >
      <div className="mx-auto grid max-w-content grid-cols-cta items-center gap-x-16 gap-y-8 px-gutter py-18 max-md:grid-cols-1 max-md:px-6 max-md:py-12">
        <div>
          <h2 id="cta-title" className={`${h2} mb-3.5`}>
            {title}
          </h2>
          <p className={prose}>
            <Lines lines={text} />
          </p>
        </div>
        <div className="flex items-center gap-9 max-md:flex-col max-md:items-stretch max-md:gap-5">
          <Link className={btn({ big: true })} to={clinic.paths.reserve}>
            {reserveLabel}
          </Link>
          <p>
            <small className={telNote}>{home.cta.telLabel}</small>
            <a className={`${telNumber} text-28 max-md:text-26`} href={clinic.telHref}>
              {clinic.tel}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
