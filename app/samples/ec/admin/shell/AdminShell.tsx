import type { ReactNode } from "react";
import { useLocation } from "react-router";
import { SidebarInset, SidebarProvider } from "../../components/ui/sidebar";
import type { OfficeSection } from "../../content/office/nav";
import { AdminHeader, type Crumb } from "./AdminHeader";
import { AdminSidebar } from "./AdminSidebar";

type Props = { section: OfficeSection; page: string; crumbs: Crumb[]; children: ReactNode };

export function AdminShell({ section, page, crumbs, children }: Props) {
  const { pathname } = useLocation();
  return (
    <SidebarProvider className="h-svh font-f print:h-auto print-covered:hidden">
      <AdminSidebar section={section} page={page} />
      <SidebarInset className="min-w-0 overflow-hidden print:overflow-visible">
        <AdminHeader crumbs={crumbs} />
        <div
          key={pathname}
          id="main-content"
          tabIndex={-1}
          className="min-h-0 min-w-0 flex-1 overflow-auto outline-none print:overflow-visible"
        >
          <div className="container mx-auto print:max-w-none">{children}</div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
