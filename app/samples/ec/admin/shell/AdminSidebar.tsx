import { ChevronRightIcon } from "lucide-react";
import { Link } from "react-router";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "../../components/ui/sidebar";
import { adminPage as text } from "../../content/admin";
import { shop } from "../../content/catalog";
import { type OfficeSection, officeSections, officeShell } from "../../content/office/nav";
import { paths } from "../../content/paths";
import { NavUser } from "./NavUser";
import { navIcons } from "./navIcons";
import { useNavCounts } from "./useNavCounts";

type Props = { section: OfficeSection; page: string };

export function AdminSidebar({ section, page }: Props) {
  const counts = useNavCounts();
  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to={paths.admin()}>
                <span className="grid aspect-square size-8 place-items-center rounded-lg bg-sidebar-primary font-display text-base text-sidebar-primary-foreground">
                  {shop.name.charAt(0)}
                </span>
                <span className="grid flex-1 text-left leading-tight">
                  <span className="truncate font-display text-base font-medium tracking-20">
                    {shop.name}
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
          <SidebarMenu aria-label={officeShell.navLabel}>
            {officeSections.map((item) => {
              const Icon = navIcons[item.icon];
              const current = item.id === section.id;
              const subs = item.pages.filter((sub) => !sub.hidden);
              const badge = counts[item.id] ?? 0;
              if (subs.length < 2)
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton asChild isActive={current} tooltip={item.label}>
                      <Link to={paths.admin(item.id)}>
                        <Icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              return (
                <Collapsible
                  key={item.id}
                  asChild
                  defaultOpen={current}
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton isActive={current} tooltip={item.label}>
                        <Icon />
                        <span>{item.label}</span>
                        {badge > 0 && (
                          <span className="ml-auto font-en text-xs tabular-nums">{badge}</span>
                        )}
                        <ChevronRightIcon className="ml-auto transition-transform duration-200 group-state-open/collapsible:rotate-90" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {subs.map((sub) => {
                          const subBadge = sub.id ? (counts[`${item.id}/${sub.id}`] ?? 0) : 0;
                          return (
                            <SidebarMenuSubItem key={sub.id}>
                              <SidebarMenuSubButton asChild isActive={current && sub.id === page}>
                                <Link to={paths.admin(item.id, sub.id)}>
                                  <span>{sub.label}</span>
                                  {subBadge > 0 && (
                                    <span className="ml-auto font-en text-xs tabular-nums">
                                      {subBadge}
                                    </span>
                                  )}
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          );
                        })}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
