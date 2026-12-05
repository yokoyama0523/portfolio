import { useEffect, useState } from "react";
import { Link } from "react-router";
import { header } from "../content/chrome";
import { clinic } from "../content/clinic";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { btn, telNote, telNumber } from "./ui";

const bar =
  "max-lg:block max-lg:h-hair max-lg:w-4.5 max-lg:bg-ink max-lg:transition-transform max-lg:duration-250";

export function Header({ onHome }: { onHome: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header
      data-open={open || undefined}
      className="group relative z-40 flex items-center justify-between gap-6 px-10 pt-5.5 pb-5 max-lg:px-5 max-lg:py-3.5"
    >
      <Logo className="max-lg:group-data-open:relative max-lg:group-data-open:z-2" />
      <button
        type="button"
        className="hidden max-lg:relative max-lg:z-2 max-lg:grid max-lg:size-12 max-lg:cursor-pointer max-lg:place-content-center max-lg:gap-1.75 max-lg:rounded-circle max-lg:border max-lg:border-line max-lg:bg-paper"
        aria-expanded={open}
        aria-controls="dental-nav"
        aria-label={open ? header.menuClose : header.menuOpen}
        onClick={() => setOpen((value) => !value)}
      >
        <span
          className={`${bar} max-lg:group-data-open:translate-y-bar-shift max-lg:group-data-open:rotate-45`}
        />
        <span
          className={`${bar} max-lg:group-data-open:-translate-y-bar-shift max-lg:group-data-open:-rotate-45`}
        />
      </button>
      <nav
        id="dental-nav"
        className="flex items-center gap-8 max-lg:fixed max-lg:inset-0 max-lg:z-1 max-lg:hidden max-lg:flex-col max-lg:items-stretch max-lg:gap-7 max-lg:overflow-y-auto max-lg:bg-paper max-lg:px-7 max-lg:pt-24 max-lg:pb-10 max-lg:group-data-open:flex"
        aria-label={header.menu}
      >
        <NavLinks
          onHome={onHome}
          onPick={() => setOpen(false)}
          className="flex gap-6.5 text-14 tracking-8 max-lg:grid max-lg:gap-0 max-lg:text-16"
          linkClassName="underline-offset-8 hover:underline hover:decoration-1 max-lg:block max-lg:border-b max-lg:border-line max-lg:py-4"
        />
        <div className="hidden max-lg:block xl:block">
          <small className={telNote}>{header.telLabel}</small>
          <a className={`${telNumber} text-20 max-lg:text-26`} href={clinic.telHref}>
            {clinic.tel}
          </a>
        </div>
        <Link className={`${btn()} max-lg:min-h-14`} to={clinic.paths.reserve}>
          {header.reserve}
        </Link>
      </nav>
    </header>
  );
}
