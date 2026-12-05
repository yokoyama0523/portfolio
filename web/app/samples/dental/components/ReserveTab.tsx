import { Link } from "react-router";
import { reserveTab } from "../content/chrome";
import { clinic } from "../content/clinic";
import { CalendarIcon } from "./Icons";
import { icon } from "./ui";

export function ReserveTab() {
  return (
    <Link
      className="fixed top-1/2 right-0 z-30 flex -translate-y-1/2 flex-col items-center gap-2.5 rounded-l-box border border-r-0 border-line bg-paper px-3.25 pt-4.5 pb-4 shadow-float transition-bg hover:bg-mist max-md:hidden"
      to={clinic.paths.reserve}
    >
      <CalendarIcon className={`${icon} size-5 stroke-ink`} />
      <span className="vertical upright font-min text-15 font-semibold leading-none tracking-22">
        {reserveTab.label}
      </span>
      <small className="vertical text-11 tracking-16 text-ink-2">
        <span className="tcy me-tcy tracking-none">{reserveTab.hours}</span>
        {reserveTab.note}
      </small>
    </Link>
  );
}
