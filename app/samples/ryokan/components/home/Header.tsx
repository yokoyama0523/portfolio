import { Link } from "react-router";
import { home } from "../../content/home";
import { inn } from "../../content/inn";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-gut py-6 text-11.5 tracking-22 text-white mix-blend-difference max-sm:px-5 max-sm:py-4.5">
      <Link className="font-min text-20 tracking-30" to={inn.paths.home}>
        {inn.name}
        <small className="ml-3.5 font-got text-9 tracking-30 opacity-75 max-sm:hidden">
          {inn.latin}
        </small>
      </Link>
      <nav className="flex gap-6.5" aria-label={home.navLabel}>
        {home.nav.map((item) => (
          <a key={item.href} className="max-lg:hidden" href={item.href}>
            {item.label}
          </a>
        ))}
        <Link className="border border-current px-4.5 py-2" to={inn.paths.reserve}>
          {home.reserveLabel}
        </Link>
      </nav>
    </header>
  );
}
