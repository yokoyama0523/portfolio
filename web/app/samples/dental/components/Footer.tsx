import { Link } from "react-router";
import { footer } from "../content/chrome";
import { clinic, reserveLabel } from "../content/clinic";
import { Address } from "./Address";
import { HoursNotes, HoursTable } from "./HoursTable";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { btn, telNote, telNumber } from "./ui";

const aboutText = "mt-5 text-13 leading-body";

export function Footer({ onHome }: { onHome: boolean }) {
  return (
    <footer className="pt-28 pb-24 max-md:pt-20 max-md:pb-16">
      <div className="mx-auto grid max-w-content grid-cols-footer gap-14 px-gutter max-md:grid-cols-1 max-md:gap-11">
        <div>
          <Logo />
          <p className={`${aboutText} text-ink-2`}>
            <Address withZip />
            <br />
            {clinic.station}
          </p>
          <p className={`${aboutText} text-ink`}>
            <small className={telNote}>{footer.telLabel}</small>
            <a className={`${telNumber} text-22`} href={clinic.telHref}>
              {clinic.tel}
            </a>
          </p>
          <Link className={`${btn()} mt-5.5`} to={clinic.paths.reserve}>
            {reserveLabel}
          </Link>
        </div>
        <div>
          <HoursTable caption={footer.hoursTitle} className="text-13" />
          <HoursNotes />
        </div>
        <nav aria-label={footer.menuTitle}>
          <NavLinks
            onHome={onHome}
            className="grid gap-2.5 text-14"
            linkClassName="hover:underline hover:underline-offset-6"
          />
        </nav>
      </div>
    </footer>
  );
}
