import { Fragment } from "react";
import { Link } from "react-router";
import { paths } from "../content/paths";
import { shell } from "../content/shell";

const link = "hover:text-ink";

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav
      className="flex flex-wrap gap-2 pt-4 font-en text-10.5 tracking-8 text-mute"
      aria-label={shell.crumbs.label}
    >
      <Link className={link} to={paths.home}>
        {shell.crumbs.home}
      </Link>
      {items.map((item) => (
        <Fragment key={item.label}>
          <span>{shell.crumbs.separator}</span>
          {item.to ? (
            <Link className={link} to={item.to}>
              {item.label}
            </Link>
          ) : (
            <span>{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
