import { Link, useLocation } from "react-router";
import { paths } from "../content/paths";
import { shell } from "../content/shell";

const text = shell.demoSwitch;

export function DemoSwitch() {
  const { pathname } = useLocation();
  const trim = (path: string) => path.replace(/\/$/, "");
  if (trim(pathname).startsWith(trim(paths.admin()))) return null;
  const items = [
    { to: paths.home, label: text.store, active: true },
    { to: paths.admin(), label: text.admin, active: false },
  ];
  return (
    <nav
      className="fixed right-5 bottom-5 z-45 flex items-center gap-0.5 rounded-pill border border-line bg-w p-1 text-11.5 leading-none tracking-8 shadow-float max-md:right-3 max-md:bottom-safe-12"
      aria-label={text.label}
    >
      {items.map((item) => (
        <Link
          key={item.label}
          to={item.to}
          aria-current={item.active ? "page" : undefined}
          className="rounded-pill px-4 py-2.25 whitespace-nowrap text-ink transition-colors duration-200 hover:bg-admin-bg current:bg-ink current:text-w"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
