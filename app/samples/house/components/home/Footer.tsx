import { home } from "../../content/home";

export function Footer() {
  return (
    <footer className="flex flex-wrap justify-between gap-x-10 gap-y-2.5 border-t border-line px-gut pt-9 pb-12 text-11 text-mute">
      <div>{home.footer.note}</div>
      <nav className="flex flex-wrap gap-x-4.5 gap-y-1.5" aria-label={home.footer.navLabel}>
        {home.nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
