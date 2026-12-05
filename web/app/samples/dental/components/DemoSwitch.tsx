import { Link, useLocation } from "react-router";
import { demoSwitch as text } from "../content/chrome";
import { clinic } from "../content/clinic";

export function DemoSwitch() {
  const { pathname } = useLocation();
  const trim = (path: string) => path.replace(/\/$/, "");
  const staff = trim(pathname).startsWith(trim(clinic.paths.admin));
  const items = [
    { to: clinic.paths.home, label: text.patient, active: !staff },
    { to: clinic.paths.admin, label: text.staff, active: staff },
  ];
  return (
    <nav
      className="fixed right-5 bottom-5 z-50 flex items-center gap-0.5 rounded-pill border border-line bg-paper p-1 font-got text-12 font-medium leading-none tracking-8 shadow-float max-md:right-3 max-md:bottom-safe-12 max-md:group-has-data-bar/root:bottom-safe-74"
      aria-label={text.label}
    >
      {items.map((item) => (
        <Link
          key={item.label}
          to={item.to}
          aria-current={item.active ? "page" : undefined}
          className={
            item.active
              ? "rounded-pill bg-ink px-4 py-2.25 whitespace-nowrap text-white transition-bg"
              : "rounded-pill px-4 py-2.25 whitespace-nowrap text-ink transition-bg hover:bg-mist"
          }
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
