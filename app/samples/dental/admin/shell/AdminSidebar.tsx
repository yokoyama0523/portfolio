import { Link } from "react-router";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "../../components/ui/sidebar";
import { WindowMark } from "../../components/WindowMark";
import { adminPage as text } from "../../content/admin";
import type { AdminViewId } from "../../content/adminViews";
import { clinic } from "../../content/clinic";
import { NavUser } from "./NavUser";
import { navIcons } from "./navIcons";

type Props = { current: AdminViewId; onSignOut: () => void };

export function AdminSidebar({ current, onSignOut }: Props) {
  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to={clinic.paths.adminView("day")}>
                <span className="grid aspect-square size-8 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <WindowMark className="size-5 flex-none fill-none stroke-current stroke-icon" />
                </span>
                <span className="grid flex-1 text-left leading-tight">
                  <span className="truncate font-min text-base font-semibold tracking-14">
                    {clinic.name}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">{text.brand}</span>
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu aria-label={text.navLabel}>
            {text.views.map((view) => {
              const Icon = navIcons[view.icon];
              return (
                <SidebarMenuItem key={view.id}>
                  <SidebarMenuButton asChild isActive={view.id === current} tooltip={view.label}>
                    <Link
                      to={clinic.paths.adminView(view.id)}
                      aria-current={view.id === current ? "page" : undefined}
                    >
                      <Icon />
                      <span>{view.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser onSignOut={onSignOut} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
