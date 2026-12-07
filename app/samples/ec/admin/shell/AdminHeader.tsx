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
import { adminPage as text } from "../../content/admin";
import { officeCommon, officeShell } from "../../content/office/nav";
import { paths } from "../../content/paths";
import { timeStamp } from "../stats";
import { useNow } from "../useNow";
import { AdminSearch } from "./AdminSearch";

export type Crumb = { label: string; to?: string };

export function AdminHeader({ crumbs }: { crumbs: Crumb[] }) {
  const now = useNow();
  return (
    <header className="flex h-12 shrink-0 items-center gap-2 border-b border-border/60 px-4 print:hidden">
      <div className="flex min-w-0 flex-1 items-center justify-start gap-2 overflow-hidden">
        <SidebarTrigger className="-ml-1 shrink-0" aria-label={officeCommon.toggleSidebar} />
        <Separator orientation="vertical" className="mr-2 shrink-0 vertical:h-4" />
        <Breadcrumb className="min-w-0">
          <BreadcrumbList className="flex-nowrap" aria-label={officeShell.breadcrumb}>
            {crumbs.map((crumb, i) => (
              <Fragment key={crumb.label}>
                {i > 0 && <BreadcrumbSeparator className="max-md:hidden" />}
                <BreadcrumbItem
                  className={i < crumbs.length - 1 ? "shrink-0 max-md:hidden" : "min-w-0"}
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
      </div>
      <div className="ms-auto flex shrink-0 items-center justify-end gap-2">
        <span className="text-xs text-muted-foreground tabular-nums max-xl:hidden">
          {now ? text.updated(timeStamp(now.toISOString())) : ""}
        </span>
        <AdminSearch />
        <Button variant="ghost" size="sm" asChild className="max-md:hidden">
          <a href={paths.home} target="_blank" rel="noopener">
            <ExternalLinkIcon />
            {text.openShop}
          </a>
        </Button>
      </div>
    </header>
  );
}
