import { EllipsisIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import { officeCommon } from "../../content/office/nav";

type Props = { children?: ReactNode; menu?: ReactNode };

export function PageActionBar({ children, menu }: Props) {
  return (
    <div className="flex min-w-0 flex-wrap items-center justify-end gap-2">
      {children}
      {menu && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" aria-label={officeCommon.more}>
              <EllipsisIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">{menu}</DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}
