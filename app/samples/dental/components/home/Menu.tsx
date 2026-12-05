import { Link } from "react-router";
import { Lines } from "~/samples/shared/Lines";
import { clinic } from "../../content/clinic";
import { home } from "../../content/home";
import { treatments } from "../../content/treatments";
import { Sentences } from "../Sentences";
import { btn, prose, secHead, secTitle, section } from "../ui";

const text = home.menu;

export function Menu() {
  return (
    <section className={section} id={text.id} aria-labelledby="menu-title">
      <div className={secHead}>
        <h2 id="menu-title" className={secTitle}>
          {text.title}
        </h2>
        <p className={prose}>
          <Lines lines={text.lead} />
        </p>
      </div>
      <ul className="grid grid-cols-3 border-t border-l border-line max-md:grid-cols-2 max-xs:grid-cols-1">
        {treatments.map((item) => (
          <li key={item.id} className="border-r border-b border-line">
            <Link
              className="block h-full px-7.5 pt-7.5 pb-8.5 transition-bg hover:bg-mist max-md:px-5 max-md:pt-6 max-md:pb-7"
              to={`${clinic.paths.treatment}#${item.id}`}
            >
              <h3 className="mb-2.5 font-min text-19 font-semibold leading-relaxed tracking-12">
                {item.title}
              </h3>
              <p className="text-14 leading-body text-ink-2">
                <Sentences text={item.summary} />
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-9">
        <Link className={btn({ line: true })} to={clinic.paths.treatment}>
          {text.more}
        </Link>
      </p>
    </section>
  );
}
