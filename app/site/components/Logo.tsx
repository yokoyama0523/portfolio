import { site } from "~/config";
import { SakuraPetals } from "./SakuraMark";

export function Logo({
  className = "",
  adaptive = false,
}: {
  className?: string;
  adaptive?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-charcoal transition-colors duration-500 ${adaptive ? "mv-dark:text-white" : ""} ${className}`}
    >
      <svg viewBox="-12 -12 24 24" className="size-5.5" aria-hidden="true">
        <SakuraPetals
          centerClassName={`fill-white transition-colors duration-500 ${adaptive ? "mv-dark:fill-charcoal" : ""}`}
        />
      </svg>
      <span className="font-brand text-2xl font-medium leading-none tracking-1">
        {site.brandMark.base}
        <span className="relative -top-exponent-raise ml-exponent-nudge text-exponent font-exponent">
          {site.brandMark.exponent}
        </span>
      </span>
    </span>
  );
}
