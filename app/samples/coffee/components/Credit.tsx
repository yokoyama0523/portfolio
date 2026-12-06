import { credit } from "../content/site";

export function Credit() {
  return (
    <aside
      aria-label={credit.label}
      className="relative z-5 bg-night px-gut pt-14 pb-12 font-jp text-11 leading-loose tracking-3 text-white/70"
    >
      <div className="grid gap-12">
        <nav aria-label={credit.works.label}>
          <a href={credit.works.href} className="text-white underline-offset-4 hover:underline">
            {credit.works.label}
          </a>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5">
            {credit.works.items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors duration-200 hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid grid-cols-2 gap-x-16 gap-y-8 max-md:grid-cols-1">
          <div>
            {credit.notes.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <nav aria-label={credit.navLabel}>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-1.5 justify-self-end max-md:justify-self-start">
              {credit.links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener" : undefined}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-t border-track pt-6">
          <a
            href={credit.maker.href}
            aria-label={credit.maker.label}
            className="font-en text-20 font-bold tracking-n1 text-white"
          >
            {credit.maker.brand}
          </a>
          <span>{credit.maker.tagline}</span>
          <small className="ml-auto font-en text-11">{credit.maker.copyright}</small>
        </div>
      </div>
    </aside>
  );
}
