import { Link } from "react-router";
import { mobileBar } from "../content/chrome";
import { clinic } from "../content/clinic";
import { CalendarIcon, PhoneIcon, PinIcon } from "./Icons";
import { icon } from "./ui";

const base = "flex h-15.5 flex-col items-center justify-center gap-1 leading-none tracking-10";
const item = `${base} text-11`;
const glyph = `${icon} size-5.5 stroke-current`;

export function MobileBar({ onHome }: { onHome: boolean }) {
  return (
    <nav
      data-bar
      className="hidden max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-35 max-md:grid max-md:grid-cols-bar max-md:border-t max-md:border-line max-md:bg-paper max-md:pb-safe"
      aria-label={mobileBar.label}
    >
      <a className={item} href={clinic.telHref}>
        <PhoneIcon className={glyph} />
        {mobileBar.tel}
      </a>
      <Link className={`${base} bg-ink text-12 font-medium text-white`} to={clinic.paths.reserve}>
        <CalendarIcon className={glyph} />
        {mobileBar.reserve}
      </Link>
      {onHome ? (
        <a className={item} href="#access">
          <PinIcon className={glyph} />
          {mobileBar.access}
        </a>
      ) : (
        <Link className={item} to={clinic.paths.section("access")}>
          <PinIcon className={glyph} />
          {mobileBar.access}
        </Link>
      )}
    </nav>
  );
}
