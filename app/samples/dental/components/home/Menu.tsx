import { Link } from "react-router";
import { clinic } from "../../content/clinic";
import { home } from "../../content/home";
import { treatments } from "../../content/treatments";
import { Lines } from "../Lines";
import { PillButton } from "../PillButton";
import { Prose } from "../Prose";
import { Section } from "../Section";
import { SectionHead } from "../SectionHead";
import { SectionTitle } from "../SectionTitle";
import { Sentences } from "../Sentences";

const text = home.menu;

export function Menu() {
  return (
    <Section id={text.id} aria-labelledby="menu-title">
      <SectionHead>
        <SectionTitle id="menu-title">{text.title}</SectionTitle>
        <Prose>
          <Lines lines={text.lead} />
        </Prose>
      </SectionHead>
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
        <PillButton asChild tone="line">
          <Link to={clinic.paths.treatment}>{text.more}</Link>
        </PillButton>
      </p>
    </Section>
  );
}
