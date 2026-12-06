import { Link } from "react-router";
import { home } from "../../content/home";
import { salon } from "../../content/salon";

const pill = "rounded-pill px-4.5 py-3 text-11.5 tracking-8";

export function Header() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-gut py-4.5 text-white mix-blend-difference max-sm:px-5 max-sm:py-3.5">
        <Link
          className="font-en font-stretch-125% font-bold text-18 tracking-n3"
          to={salon.paths.home}
        >
          {salon.mark}
        </Link>
        <nav className="flex gap-5 text-11.5 max-sm:hidden" aria-label={home.navLabel}>
          {home.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>
      <div className="fixed right-4.5 bottom-4.5 z-30 flex gap-2 max-sm:right-3 max-sm:bottom-3">
        <a className={`${pill} border border-ink bg-white text-ink`} href={salon.telHref}>
          {salon.tel}
        </a>
        <Link className={`${pill} bg-ink text-white`} to={salon.paths.reserve}>
          {home.bookLabel}
        </Link>
      </div>
    </>
  );
}
