import { Link } from "react-router";
import { type Mode, quote } from "../content/quote";
import { cn } from "../lib/utils";

const modes: Mode[] = ["quote", "visit"];

export function ModeTabs({ mode }: { mode: Mode }) {
  return (
    <nav
      aria-label={quote.modesLabel}
      className="mb-8.5 flex max-w-tabs border border-ink bg-white"
    >
      {modes.map((item) => (
        <Link
          key={item}
          to={quote.modes[item].path}
          preventScrollReset
          aria-current={item === mode ? "page" : undefined}
          className={cn(
            "flex-1 p-3 text-center text-13 tracking-8",
            item === mode && "bg-ink text-white",
          )}
        >
          {quote.modes[item].tab}
        </Link>
      ))}
    </nav>
  );
}
