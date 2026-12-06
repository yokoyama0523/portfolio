import { Link } from "react-router";
import { home } from "../../content/home";
import { store } from "../../content/store";
import { CartButton } from "../CartButton";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-start justify-between px-gut py-7 text-11.5 tracking-20 max-md:items-center max-md:bg-clay max-md:py-4.5">
      <Link
        className="font-min text-22 leading-none tracking-30 max-md:text-18"
        to={store.paths.home}
      >
        {store.name}
        <small className="mt-2 block font-got text-9 tracking-30 text-sumi-2 max-md:hidden">
          {store.latin}
        </small>
      </Link>
      <nav aria-label={home.navLabel} className="flex gap-6.5 pt-1.5 max-md:hidden">
        {home.nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <CartButton className="pt-1.5" />
    </header>
  );
}
