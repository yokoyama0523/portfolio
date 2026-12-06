import type { ReactNode } from "react";
import { SidebarInset, SidebarProvider } from "../../components/ui/sidebar";
import type { OfficeSection } from "../../content/office/nav";
import { AdminHeader, type Crumb } from "./AdminHeader";
import { AdminSidebar } from "./AdminSidebar";

type Props = { section: OfficeSection; page: string; crumbs: Crumb[]; children: ReactNode };

export function AdminShell({ section, page, crumbs, children }: Props) {
  return (
    <SidebarProvider className="font-f print-covered:hidden">
      <AdminSidebar section={section} page={page} />
      <SidebarInset className="min-w-0">
        <AdminHeader crumbs={crumbs} />
        <div className="mx-auto grid w-full max-w-admin grid-cols-one gap-6 px-6 py-6 max-md:px-4 max-md:py-4 print:max-w-none print:p-0">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
