import { ExternalLinkIcon } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../components/ui/breadcrumb";
import { Button } from "../../components/ui/button";
import { Separator } from "../../components/ui/separator";
import { SidebarTrigger } from "../../components/ui/sidebar";
import { adminPage } from "../../content/admin";
import { paths } from "../../content/paths";
import { cn } from "../../lib/utils";

const text = adminPage.shell;

export type Crumb = { label: string; to?: string };

export function AdminHeader({ crumbs }: { crumbs: Crumb[] }) {
  const phoneFrom = Math.max(crumbs.length - 2, Math.min(1, crumbs.length - 1));
  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4 md:rounded-t-xl">
      <SidebarTrigger className="-ml-1" aria-label={text.toggleSidebar} />
      <Separator orientation="vertical" className="mr-2 vertical:h-4" />
      <Breadcrumb className="min-w-0 flex-1" aria-label={text.breadcrumb}>
        <BreadcrumbList className="flex-nowrap">
          {crumbs.map((crumb, i) => (
            <Fragment key={crumb.label}>
              {i > 0 && <BreadcrumbSeparator className={cn(i <= phoneFrom && "max-md:hidden")} />}
              <BreadcrumbItem
                className={cn(
                  i < crumbs.length - 1 ? "shrink-0" : "min-w-0",
                  i < phoneFrom && "max-md:hidden",
                )}
              >
                {crumb.to ? (
                  <BreadcrumbLink asChild>
                    <Link to={crumb.to}>{crumb.label}</Link>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage className="truncate">{crumb.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      <Button variant="ghost" size="sm" asChild className="max-md:hidden">
        <a href={paths.home} target="_blank" rel="noopener">
          <ExternalLinkIcon />
          {text.openSite}
        </a>
      </Button>
    </header>
  );
}
