import { Link } from "react-router";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "../../components/ui/sidebar";
import { type AdminSectionId, adminPage, adminSections } from "../../content/admin";
import { company } from "../../content/company";
import { paths } from "../../content/paths";
import { BrandMark } from "./BrandMark";
import { NavUser } from "./NavUser";
import { navIcons } from "./navIcons";
import { useNavCounts } from "./useNavCounts";

type Props = { current: AdminSectionId; onSignOut: () => void };

export function AdminSidebar({ current, onSignOut }: Props) {
  const counts = useNavCounts();
  const { setOpenMobile } = useSidebar();
  const close = () => setOpenMobile(false);
  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to={paths.admin()} onClick={close}>
                <BrandMark />
                <span className="grid flex-1 text-left leading-tight">
                  <span className="truncate font-min text-base font-bold tracking-12">
                    {company.name}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">{adminPage.brand}</span>
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu aria-label={adminPage.shell.navLabel}>
            {adminSections.map((section) => {
              const Icon = navIcons[section.icon];
              const active = section.id === current;
              const count = counts[section.id] ?? 0;
              return (
                <SidebarMenuItem key={section.id}>
                  <SidebarMenuButton asChild isActive={active} tooltip={section.label}>
                    <Link
                      to={paths.admin(section.id)}
                      aria-current={active ? "page" : undefined}
                      onClick={close}
                    >
                      <Icon />
                      <span>{section.label}</span>
                    </Link>
                  </SidebarMenuButton>
                  {count > 0 && (
                    <SidebarMenuBadge className="font-medium text-blue tabular-nums">
                      {count}
                    </SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser onSignOut={onSignOut} />
      </SidebarFooter>
    </Sidebar>
  );
}
