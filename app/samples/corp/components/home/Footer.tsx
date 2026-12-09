import { company } from "../../content/company";
import { home } from "../../content/home";
import { Logo } from "../Logo";

export function Footer() {
  return (
    <footer className="overflow-hidden px-gut pt-10 text-11 text-mute">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <div className="text-ink">
          <Logo size="sm" />
        </div>
        <nav aria-label={home.footer.navLabel} className="flex flex-wrap gap-4.5">
          {home.footer.nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-ink focus-visible:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mt-5">{home.footer.copy}</div>
      <p
        aria-hidden="true"
        className="mt-12 pb-2 text-center font-min text-wordmark leading-wordmark font-bold tracking-4 whitespace-nowrap text-ink select-none max-md:mt-8"
      >
        {company.name}
      </p>
    </footer>
  );
}
