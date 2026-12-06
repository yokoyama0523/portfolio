import { credit } from "../content/site";

export function Credit() {
  return (
    <aside
      aria-label={credit.label}
      className="relative z-5 bg-mist pt-14 pb-18 text-12 leading-loose tracking-6 text-ink-2 max-md:pb-safe-62 max-md:group-has-data-bar/root:pb-safe-124"
    >
      <div className="mx-auto grid max-w-content gap-10 px-gutter">
        <nav aria-label={credit.works.label}>
          <a href={credit.works.href} className="text-ink underline-offset-4 hover:underline">
            {credit.works.label}
          </a>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5">
            {credit.works.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="underline-offset-4 transition-colors duration-200 hover:text-ink hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid grid-cols-2 gap-x-16 gap-y-6 max-md:grid-cols-1">
          <div>
            {credit.notes.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <nav aria-label={credit.navLabel}>
            <ul className="flex flex-wrap gap-x-6 gap-y-1.5 md:justify-end">
              {credit.links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener" : undefined}
                    className="underline-offset-4 transition-colors duration-200 hover:text-ink hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-line pt-6">
          <a
            href={credit.maker.href}
            aria-label={credit.maker.label}
            className="font-min text-18 tracking-4 text-ink"
          >
            {credit.maker.brand}
          </a>
          <span>{credit.maker.tagline}</span>
          <small className="ml-auto text-11">{credit.maker.copyright}</small>
        </div>
      </div>
    </aside>
  );
}
