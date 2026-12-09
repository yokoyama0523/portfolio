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
  solid: "bg-white font-bold text-ink before:bg-blue hover:text-white focus-visible:text-white",
  outline: "before:bg-white hover:text-ink focus-visible:text-ink",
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
        "relative isolate block overflow-hidden border border-white px-7 py-4 text-center text-13 tracking-8 transition-colors duration-500 ease-precise before:absolute before:inset-0 before:-z-1 before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-precise hover:before:scale-x-100 focus-visible:before:scale-x-100",
        tones[tone],
      )}
      to={to}
    >
      {children}
    </Link>
  );
}

function Marquee() {
  return (
    <div aria-hidden="true" className="-mx-gut mb-sec overflow-hidden select-none max-md:mb-16">
      <div className="flex w-max motion-safe:animate-marquee">
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className="flex-none pr-16 font-min text-marquee leading-tight font-bold tracking-6 text-outline"
          >
            {contact.marquee}
            <span className="pl-16">{contact.marquee}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <Section id={contact.id} tone="ink">
      <Marquee />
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
