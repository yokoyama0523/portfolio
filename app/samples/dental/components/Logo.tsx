import { Link } from "react-router";
import { header } from "../content/chrome";
import { clinic } from "../content/clinic";
import { cn } from "../lib/utils";
import { WindowMark } from "./WindowMark";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      className={cn("inline-flex items-center gap-3", className)}
      to={clinic.paths.home}
      aria-label={header.homeLabel}
    >
      <WindowMark />
      <span>
        <b className="block font-min text-21 font-semibold leading-tight tracking-16">
          {clinic.name}
        </b>
        <small className="block text-11 leading-normal tracking-12 text-ink-2">
          {clinic.tagline}
        </small>
      </span>
    </Link>
  );
}
