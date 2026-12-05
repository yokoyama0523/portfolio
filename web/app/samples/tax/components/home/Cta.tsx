import { Link } from "react-router";
import { home } from "../../content/home";
import { office } from "../../content/office";

const { cta } = home;

export function Cta() {
  return (
    <section className="bg-blue px-gut py-sec text-white" id={cta.id}>
      <h2 className="max-w-cta text-cta leading-tight font-black tracking-n2">{cta.title}</h2>
      <p className="mt-5 max-w-cta-text text-14 text-on-blue-mute">{cta.text}</p>
      <div className="mt-10 flex flex-wrap items-center gap-8">
        <Link
          className="inline-block bg-white px-9 py-4.5 text-14 font-bold tracking-4 text-blue max-sm:block max-sm:text-center"
          to={office.paths.consult}
        >
          {cta.button}
        </Link>
        <div className="text-12 text-on-blue-mute">
          {cta.telLabel}
          <b className="num block text-26 leading-figure font-light tracking-2 text-white">
            {office.tel}
          </b>
        </div>
      </div>
    </section>
  );
}
