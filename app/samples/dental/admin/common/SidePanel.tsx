import { XIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../../components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../../components/ui/sheet";
import { adminPage } from "../../content/admin";

type Props = {
  open: boolean;
  title: ReactNode;
  description?: ReactNode;
  onClose: () => void;
  children: ReactNode;
};

export function SidePanel({ open, title, description, onClose, children }: Props) {
  return (
    <Sheet open={open} onOpenChange={(next) => next || onClose()}>
      <SheetContent showCloseButton={false} className="w-full gap-0 sm:max-w-drawer">
        <SheetHeader className="flex-row items-start justify-between gap-3 border-b px-6 py-4">
          <div className="grid gap-1">
            <SheetTitle className="font-min text-lg tracking-8">{title}</SheetTitle>
            <SheetDescription className={description ? undefined : "sr-only"}>
              {description ?? title}
            </SheetDescription>
          </div>
          <SheetClose asChild>
            <Button variant="ghost" size="icon-sm" aria-label={adminPage.common.close}>
              <XIcon />
            </Button>
          </SheetClose>
        </SheetHeader>
        <div className="grid flex-1 content-start gap-6 overflow-y-auto px-6 py-5">{children}</div>
      </SheetContent>
    </Sheet>
  );
}
