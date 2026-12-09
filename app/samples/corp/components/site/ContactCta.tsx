import { Link } from "react-router";
import { company } from "../../content/company";
import { contact } from "../../content/contact";
import { nav } from "../../content/nav";
import { Reveal } from "../Reveal";
import { Phrases } from "./Phrases";

export function ContactCta() {
  const text = contact;
  return (
    <section aria-labelledby="contact-title" className="border-t border-rule px-gut py-sec">
      <Reveal className="grid gap-12 lg:grid-cols-12">
        <h2
          id="contact-title"
          className="font-min text-cta leading-title font-medium tracking-2 lg:col-span-7"
        >
          <Phrases lines={text.title} />
        </h2>
        <div className="grid content-end gap-10 lg:col-span-5">
          <p className="text-15 leading-body tracking-4 text-ink-2">{text.body}</p>
          <ul className="grid border-t border-ink">
            {[nav.quote, nav.visit].map((item) => (
              <li key={item.to} className="border-b border-ink">
                <Link
                  to={item.to}
                  className="group flex items-center justify-between py-6 font-min text-22 tracking-6 transition-colors duration-300 hover:text-blue"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-current transition-all duration-500 ease-precise group-hover:w-14"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-13 tracking-6 text-mute">
            {text.telLabel}
            <span className="ml-3 font-num text-18 tracking-4 text-ink">{company.tel}</span>
            <span className="ml-3">{company.hours}</span>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
