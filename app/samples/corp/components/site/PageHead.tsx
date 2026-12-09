import { Fragment } from "react";
import { Link } from "react-router";
import { nav } from "../../content/nav";
import { cn } from "../../lib/utils";
import { Reveal } from "../Reveal";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";

type Crumb = { label: string; to: string };

type Props = {
  title: string;
  lead?: string;
  trail?: readonly Crumb[];
  size?: "page" | "article";
};

const titleSizes = {
  page: "text-title leading-title lg:col-span-7",
  article: "text-head leading-head lg:col-span-9",
};

export function PageHead({ title, lead, trail = [], size = "page" }: Props) {
  const crumbs = [nav.home, ...trail];
  return (
    <Reveal className="px-gut pt-page pb-head">
      <Breadcrumb aria-label={nav.breadcrumb}>
        <BreadcrumbList className="text-12 tracking-6 text-mute">
          {crumbs.map((crumb) => (
            <Fragment key={crumb.to}>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to={crumb.to}>{crumb.label}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage className="text-ink">{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
        <h1 className={cn("font-min font-medium tracking-2", titleSizes[size])}>
          <span className="block overflow-hidden pb-descend">
            <span className="mask-rise">{title}</span>
          </span>
        </h1>
        {lead && (
          <p className="text-15 leading-body tracking-4 text-ink-2 rise-in delay-200 lg:col-span-5">
            {lead}
          </p>
        )}
      </div>
    </Reveal>
  );
}
