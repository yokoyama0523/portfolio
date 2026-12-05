import { Link } from "react-router";
import { Lines } from "~/samples/shared/Lines";
import { company } from "../../content/company";
import { home } from "../../content/home";
import { h2, inner, sec, wrap } from "./ui";

const { contact } = home;

const button = "block border border-white px-7 py-4 text-center text-13 tracking-8";

export function Contact() {
  return (
    <section className={`${sec} bg-ink text-white`} id={contact.id}>
      <div className={wrap}>
        <div className={`${inner} grid grid-cols-line items-center gap-wide max-md:grid-cols-one`}>
          <div>
            <h2 className={h2}>
              <Lines lines={contact.title} />
            </h2>
            <p className="mt-3.5 max-w-contact text-on-dark-2">{contact.text}</p>
            <div className="mt-3.5 text-11.5 text-on-dark-4">
              <b className="mr-2.5 font-medium text-white">{contact.formatsLabel}</b>
              {contact.formats}
            </div>
          </div>
          <div className="grid min-w-btns gap-2.5">
            <Link className={`${button} bg-white font-bold text-ink`} to={company.paths.quote}>
              {contact.quote}
            </Link>
            <Link className={button} to={`${company.paths.quote}?mode=visit`}>
              {contact.visit}
            </Link>
            <div className="mt-2 text-center text-11.5 text-on-dark-4">
              {contact.telLabel}
              <b className="block font-min text-22 font-medium text-white">{company.tel}</b>
              {company.hours}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
