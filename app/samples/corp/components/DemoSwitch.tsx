import { Link, useLocation } from "react-router";
import { demoSwitch as text } from "../content/admin";
import { paths } from "../content/paths";
import { cn } from "../lib/utils";

export function DemoSwitch() {
  const { pathname } = useLocation();
  const admin = pathname.startsWith(paths.admin().replace(/\/$/, ""));
  const items = [
    { to: paths.home, label: text.site, active: !admin },
    { to: paths.admin(), label: text.admin, active: admin },
  ];
  return (
    <nav
      aria-label={text.label}
      className="fixed right-5 bottom-5 z-50 flex border border-ink bg-white p-0.5 font-got text-12 leading-none tracking-6 text-ink shadow-lg max-md:right-3 max-md:bottom-3"
    >
      {items.map((item) => (
        <Link
          key={item.label}
          to={item.to}
          aria-current={item.active ? "page" : undefined}
          className={cn(
            "px-4 py-2.5 whitespace-nowrap transition-colors",
            item.active ? "bg-ink text-white" : "hover:bg-steel",
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
