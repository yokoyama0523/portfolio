import { home } from "../../content/home";
import { Logo } from "../Logo";

export function Footer() {
  return (
    <footer className="px-gut pt-8 pb-11 text-11 text-mute">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <div className="text-ink">
          <Logo size="sm" />
        </div>
        <nav aria-label={home.footer.navLabel} className="flex flex-wrap gap-4.5">
          {home.footer.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mt-5">{home.footer.copy}</div>
    </footer>
  );
}
