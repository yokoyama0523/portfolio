import { ChevronsUpDownIcon, ExternalLinkIcon, LogOutIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "../../components/ui/sidebar";
import { adminPage } from "../../content/admin";
import { paths } from "../../content/paths";
import { signedInStaff } from "../../content/staff";

const text = adminPage.shell;

function Who() {
  return (
    <>
      <Avatar className="size-8">
        <AvatarFallback className="bg-sidebar-accent text-xs font-medium">
          {signedInStaff.name.charAt(0)}
        </AvatarFallback>
      </Avatar>
      <span className="grid flex-1 text-left text-sm leading-tight">
        <span className="truncate font-medium">{signedInStaff.name}</span>
        <span className="truncate text-xs text-muted-foreground">{signedInStaff.role}</span>
      </span>
    </>
  );
}

export function NavUser({ onSignOut }: { onSignOut: () => void }) {
  const { isMobile } = useSidebar();
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" className="state-open:bg-sidebar-accent">
              <Who />
              <ChevronsUpDownIcon className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-56"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="flex items-center gap-2 p-1.5 font-normal">
              <Who />
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <a href={paths.home} target="_blank" rel="noopener">
                <ExternalLinkIcon />
                {text.openSite}
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={onSignOut}>
              <LogOutIcon />
              {text.logout}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
