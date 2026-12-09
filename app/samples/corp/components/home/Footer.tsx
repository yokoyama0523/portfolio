import { company } from "../../content/company";
import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Logo } from "../Logo";
import { Reveal } from "../Reveal";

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
      <Reveal className="mt-12 max-md:mt-8">
        <p
          aria-hidden="true"
          className="flex justify-center pb-2 font-min text-wordmark leading-wordmark font-bold tracking-4 whitespace-nowrap text-ink select-none"
        >
          {[...company.name].map((char, i) => (
            <span key={char} className="overflow-hidden">
              <span className={cn("mask-rise duration-1400", `stagger-${i}`)}>{char}</span>
            </span>
          ))}
        </p>
      </Reveal>
    </footer>
  );
}
