import { credit } from "../content/site";

export function Credit() {
  return (
    <aside
      aria-label={credit.label}
      className="relative z-5 border-t border-line bg-w pt-12 pb-24 text-11 leading-relaxed tracking-8 text-mute max-md:pb-safe-62"
    >
      <div className="mx-auto grid max-w-bar gap-10 px-gut">
        <nav aria-label={credit.works.label}>
          <a href={credit.works.href} className="text-ink underline-offset-4 hover:underline">
            {credit.works.label}
          </a>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5">
            {credit.works.items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors duration-200 hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid grid-cols-two gap-x-16 gap-y-6 max-md:grid-cols-one">
          <div className="grid gap-1">
            {credit.notes.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <nav aria-label={credit.navLabel}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
              {credit.links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener" : undefined}
                    className="transition-colors duration-200 hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <a
            href={credit.maker.href}
            aria-label={credit.maker.label}
            className="font-display text-18 tracking-2 text-ink"
          >
            {credit.maker.brand}
          </a>
          <span>{credit.maker.tagline}</span>
          <small className="ml-auto">{credit.maker.copyright}</small>
        </div>
      </div>
    </aside>
  );
}
