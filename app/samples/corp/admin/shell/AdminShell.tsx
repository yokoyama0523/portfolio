import type { ReactNode } from "react";
import { SidebarInset, SidebarProvider } from "../../components/ui/sidebar";
import { Toaster } from "../../components/ui/sonner";
import type { AdminSectionId } from "../../content/admin";
import { AdminHeader, type Crumb } from "./AdminHeader";
import { AdminSidebar } from "./AdminSidebar";

type Props = {
  current: AdminSectionId;
  crumbs: Crumb[];
  onSignOut: () => void;
  children: ReactNode;
};

export function AdminShell({ current, crumbs, onSignOut, children }: Props) {
  return (
    <SidebarProvider className="palt-tnum bg-sidebar font-got text-sm leading-normal tracking-normal text-ink">
      <AdminSidebar current={current} onSignOut={onSignOut} />
      <SidebarInset className="min-w-0">
        <AdminHeader crumbs={crumbs} />
        <div className="@container/page mx-auto grid w-full max-w-admin gap-6 px-6 pt-6 pb-24 max-md:px-4 max-md:pt-4">
          {children}
        </div>
      </SidebarInset>
      <Toaster theme="light" position="bottom-center" richColors />
    </SidebarProvider>
  );
}
