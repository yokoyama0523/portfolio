import { Fragment } from "react";
import { Link } from "react-router";
import { crumbs } from "../content/chrome";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";

type Crumb = { label: string; to?: string };

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <Breadcrumb aria-label={crumbs.label}>
      <BreadcrumbList className="gap-x-2.5 gap-y-0 text-12 leading-note text-ink-2 sm:gap-2.5">
        {items.map((item, i) => (
          <Fragment key={item.label}>
            {i > 0 && <BreadcrumbSeparator className="text-ink-2">/</BreadcrumbSeparator>}
            <BreadcrumbItem>
              {item.to ? (
                <BreadcrumbLink asChild className="underline underline-offset-4 hover:text-ink">
                  <Link to={item.to}>{item.label}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage className="text-ink-2">{item.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
