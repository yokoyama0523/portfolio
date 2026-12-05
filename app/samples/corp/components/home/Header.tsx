import { Link } from "react-router";
import { cx } from "~/samples/shared/cx";
import { company } from "../../content/company";
import { home } from "../../content/home";
import { Logo } from "./Logo";

export function Header({ solid }: { solid: boolean }) {
  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-30 flex items-center justify-between px-gut py-4.5 transition-header duration-300",
        solid
          ? "bg-veil text-ink text-shadow-none backdrop-blur-sm"
          : "text-white text-shadow-header",
      )}
    >
      <Link className="flex items-center gap-2.5" to={company.paths.home}>
        <Logo className="text-17" />
      </Link>
      <nav className="flex gap-5 text-12" aria-label={home.navLabel}>
        {home.nav.map((item) => (
          <a key={item.href} href={item.href} className="max-lg:hidden">
            {item.label}
          </a>
        ))}
        <Link className="ml-2 border border-current px-3.5 py-1.75" to={company.paths.quote}>
          {home.quoteLabel}
        </Link>
      </nav>
    </header>
  );
}
