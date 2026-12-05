import { Link } from "react-router";
import { builder } from "../../content/builder";
import { home } from "../../content/home";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-fade px-gut py-5">
      <Link className="font-min text-18 font-bold tracking-14" to={builder.paths.home}>
        {builder.name}
      </Link>
      <nav className="flex gap-5 text-12" aria-label={home.navLabel}>
        {home.nav.map((item) => (
          <a key={item.href} className="max-lg:hidden" href={item.href}>
            {item.label}
          </a>
        ))}
        <Link className="ml-2 border border-sumi px-4 py-2" to={builder.paths.openhouse}>
          {home.openhouseLabel}
        </Link>
      </nav>
    </header>
  );
}
