import { Link } from "react-router";
import { home } from "../../content/home";
import { paths } from "../../content/paths";
import { cn } from "../../lib/utils";
import { Logo } from "../Logo";

const tones = {
  clear: "border-transparent text-white text-shadow-header",
  day: "border-line bg-white text-ink text-shadow-none",
  night: "border-white/10 bg-ink text-white text-shadow-none",
};

const quoteTones = {
  clear: "before:bg-white hover:text-ink hover:text-shadow-none focus-visible:text-ink",
  day: "before:bg-ink hover:text-white focus-visible:text-white",
  night: "before:bg-white hover:text-ink focus-visible:text-ink",
};

type Props = { tone: keyof typeof tones; tucked: boolean };

export function Header({ tone, tucked }: Props) {
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-30 flex items-center justify-between border-b px-gut py-4.5 transition-header duration-500 ease-precise motion-safe:animate-drop lag-2000",
        tucked && "-translate-y-full focus-within:translate-y-0",
        tones[tone],
      )}
    >
      <Link to={paths.home}>
        <Logo />
      </Link>
      <nav className="flex items-center gap-5 text-12" aria-label={home.navLabel}>
        {home.nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="relative after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-precise hover:after:scale-x-100 focus-visible:after:scale-x-100 max-lg:hidden"
          >
            {item.label}
          </a>
        ))}
        <Link
          className={cn(
            "relative isolate ml-2 overflow-hidden border border-current px-3.5 py-1.75 transition-colors duration-500 ease-precise before:absolute before:inset-0 before:-z-1 before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-precise hover:before:scale-x-100 focus-visible:before:scale-x-100",
            quoteTones[tone],
          )}
          to={paths.quote}
        >
          {home.quoteLabel}
        </Link>
      </nav>
    </header>
  );
}
