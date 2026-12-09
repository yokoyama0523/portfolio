import type { ReactNode } from "react";
import { Link } from "react-router";
import { company } from "../../content/company";
import { home } from "../../content/home";
import { paths } from "../../content/paths";
import { cn } from "../../lib/utils";
import { Reveal } from "../Reveal";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionTitle } from "./SectionTitle";

const { contact } = home;

const tones = {
  solid: "bg-white font-bold text-ink",
  outline: "",
};

function ContactLink({
  to,
  tone,
  children,
}: {
  to: string;
  tone: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <Link
      className={cn(
        "block border border-white px-7 py-4 text-center text-13 tracking-8",
        tones[tone],
      )}
      to={to}
    >
      {children}
    </Link>
  );
}

export function Contact() {
  return (
    <Section id={contact.id} tone="ink">
      <SectionBody>
        <Reveal className="grid grid-cols-line items-center gap-wide max-md:grid-cols-one">
          <div>
            <SectionTitle lines={contact.title} />
            <p className="mt-3.5 max-w-contact text-on-dark-2 rise-in delay-400">{contact.text}</p>
            <div className="mt-3.5 text-11.5 text-on-dark-4 rise-in delay-500">
              <b className="mr-2.5 font-medium text-white">{contact.formatsLabel}</b>
              {contact.formats}
            </div>
          </div>
          <div className="grid min-w-btns gap-2.5 rise-in delay-600">
            <ContactLink tone="solid" to={paths.quote}>
              {contact.quote}
            </ContactLink>
            <ContactLink tone="outline" to={paths.visit}>
              {contact.visit}
            </ContactLink>
            <div className="mt-2 text-center text-11.5 text-on-dark-4">
              {contact.telLabel}
              <b className="block font-min text-22 font-medium text-white">{company.tel}</b>
              {company.hours}
            </div>
          </div>
        </Reveal>
      </SectionBody>
    </Section>
  );
}
