import type { ReactNode } from "react";
import { SidebarInset, SidebarProvider } from "../../components/ui/sidebar";
import { Toaster } from "../../components/ui/sonner";
import type { AdminViewId } from "../../content/adminViews";
import { AdminHeader, type Crumb } from "./AdminHeader";
import { AdminSidebar } from "./AdminSidebar";

type Props = {
  current: AdminViewId;
  crumbs: Crumb[];
  onSignOut: () => void;
  children: ReactNode;
};

export function AdminShell({ current, crumbs, onSignOut, children }: Props) {
  return (
    <SidebarProvider className="bg-sidebar text-sm leading-normal tracking-normal">
      <AdminSidebar current={current} onSignOut={onSignOut} />
      <SidebarInset className="min-w-0">
        <AdminHeader crumbs={crumbs} />
        <div className="mx-auto grid w-full max-w-admin gap-6 px-6 py-6 max-md:px-4 max-md:py-4">
          {children}
        </div>
      </SidebarInset>
      <Toaster theme="light" position="bottom-center" richColors />
    </SidebarProvider>
  );
}
