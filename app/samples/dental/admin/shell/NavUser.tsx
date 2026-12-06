import { ChevronsUpDownIcon, ExternalLinkIcon, LogOutIcon, UserRoundIcon } from "lucide-react";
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
import { adminPage as text } from "../../content/admin";
import { clinic } from "../../content/clinic";

type Props = { onSignOut: () => void };

function Who() {
  return (
    <>
      <span className="grid size-8 place-items-center rounded-lg bg-sidebar-accent">
        <UserRoundIcon className="size-4" />
      </span>
      <span className="grid flex-1 text-left text-sm leading-tight">
        <span className="truncate font-medium">{text.shell.staff}</span>
        <span className="truncate text-xs text-muted-foreground">{clinic.name}</span>
      </span>
    </>
  );
}

export function NavUser({ onSignOut }: Props) {
  const { isMobile } = useSidebar();
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="aria-expanded:bg-sidebar-accent"
              aria-label={text.shell.account}
            >
              <Who />
              <ChevronsUpDownIcon className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="flex items-center gap-2 p-1.5 font-normal">
              <Who />
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <a href={clinic.paths.home} target="_blank" rel="noopener">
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
