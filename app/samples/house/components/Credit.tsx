import { credit } from "../content/site";

export function Credit() {
  return (
    <aside
      aria-label={credit.label}
      className="relative z-5 bg-forest px-gut pt-12 pb-14 text-11 leading-loose tracking-8 text-paper-mute"
    >
      <div className="grid gap-10">
        <nav aria-label={credit.works.label}>
          <a href={credit.works.href} className="text-paper underline-offset-4 hover:underline">
            {credit.works.label}
          </a>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5">
            {credit.works.items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors duration-200 hover:text-paper">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid grid-cols-two gap-x-16 gap-y-6 max-md:grid-cols-one">
          <div>
            {credit.notes.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <nav aria-label={credit.navLabel}>
            <ul className="flex flex-wrap gap-x-4.5 gap-y-1.5 md:justify-end">
              {credit.links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener" : undefined}
                    className="transition-colors duration-200 hover:text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-paper-line pt-6">
          <a
            href={credit.maker.href}
            aria-label={credit.maker.label}
            className="font-min text-18 tracking-4 text-paper"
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
