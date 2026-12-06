import { Fragment } from "react";
import { Link } from "react-router";
import { paths } from "../content/paths";
import { shell } from "../content/shell";
import {
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  Breadcrumb as BreadcrumbRoot,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";

type Crumb = { label: string; to?: string };

const link = "text-mute hover:text-ink";

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <BreadcrumbRoot className="pt-4" aria-label={shell.crumbs.label}>
      <BreadcrumbList className="gap-2 font-en text-10.5 tracking-8 text-mute sm:gap-2">
        <BreadcrumbItem>
          <BreadcrumbLink asChild className={link}>
            <Link to={paths.home}>{shell.crumbs.home}</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {items.map((item) => (
          <Fragment key={item.label}>
            <BreadcrumbSeparator>{shell.crumbs.separator}</BreadcrumbSeparator>
            <BreadcrumbItem>
              {item.to ? (
                <BreadcrumbLink asChild className={link}>
                  <Link to={item.to}>{item.label}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage className="text-mute">{item.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </BreadcrumbRoot>
  );
}
