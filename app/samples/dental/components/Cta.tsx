import { Link } from "react-router";
import { clinic, reserveLabel } from "../content/clinic";
import { home } from "../content/home";
import { Heading } from "./Heading";
import { Lines } from "./Lines";
import { PillButton } from "./PillButton";
import { Prose } from "./Prose";
import { TelLink } from "./TelLink";

type Props = { title: string; text: readonly string[] };

export function Cta({ title, text }: Props) {
  return (
    <section
      className="mx-6 mt-35 rounded-box bg-mist max-md:mx-3 max-md:mt-24"
      aria-labelledby="cta-title"
    >
      <div className="mx-auto grid max-w-content grid-cols-cta items-center gap-x-16 gap-y-8 px-gutter py-18 max-md:grid-cols-1 max-md:px-6 max-md:py-12">
        <div>
          <Heading id="cta-title" className="mb-3.5">
            {title}
          </Heading>
          <Prose>
            <Lines lines={text} />
          </Prose>
        </div>
        <div className="flex items-center gap-9 max-md:flex-col max-md:items-stretch max-md:gap-5">
          <PillButton asChild size="lg">
            <Link to={clinic.paths.reserve}>{reserveLabel}</Link>
          </PillButton>
          <p>
            <TelLink label={home.cta.telLabel} className="text-28 max-md:text-26" />
          </p>
        </div>
      </div>
    </section>
  );
}
