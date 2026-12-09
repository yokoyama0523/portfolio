import { Link } from "react-router";
import { company } from "../../content/company";
import { nav } from "../../content/nav";
import { Logo } from "../Logo";

export function SiteFooter() {
  return (
    <footer className="bg-graphite px-gut pt-sec pb-10 text-white">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link to={nav.home.to} aria-label={nav.home.label}>
            <Logo size="lg" />
          </Link>
          <address className="mt-8 grid gap-1 text-13.5 leading-loose tracking-6 text-on-dark-2 not-italic">
            <span>{company.legalName}</span>
            <span>
              {company.postal}　{company.address}
            </span>
            <span>{company.station}</span>
            <span>
              {company.tel}（{company.hours}）
            </span>
          </address>
        </div>
        <nav aria-label={nav.footer.pages} className="lg:col-span-3 lg:col-start-7">
          <ul className="grid gap-3 text-14 tracking-8">
            {nav.items.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors duration-300 hover:text-sky">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={nav.footer.contact} className="lg:col-span-3">
          <ul className="grid gap-3 text-14 tracking-8">
            {[nav.quote, nav.visit].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors duration-300 hover:text-sky">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mt-sec border-t border-white/15 pt-6 text-11.5 tracking-8 text-on-dark-4">
        {company.copyright}
      </p>
    </footer>
  );
}
