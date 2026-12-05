import { Link } from "react-router";
import { home } from "../../content/home";
import { office } from "../../content/office";

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between bg-veil px-gut py-4 backdrop-blur-sm max-sm:px-5 max-sm:py-3">
      <Link className="text-14 font-bold tracking-4" to={office.paths.home}>
        {office.name}
      </Link>
      <nav aria-label={home.navLabel} className="flex items-center gap-5.5 text-12">
        {home.nav.map((item) => (
          <a key={item.href} href={item.href} className="relative py-0.5 max-sm:hidden">
            {item.label}
          </a>
        ))}
        <Link
          className="relative border-b-2 border-blue pt-0.5 font-bold text-blue"
          to={office.paths.consult}
        >
          {home.consultLabel}
        </Link>
      </nav>
    </header>
  );
}
