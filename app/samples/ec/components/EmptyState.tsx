import type { ReactNode } from "react";
import { cn } from "../lib/utils";
import { Empty, EmptyContent, EmptyDescription } from "./ui/empty";

type Props = { children: ReactNode; action?: ReactNode; className?: string };

export function EmptyState({ children, action, className }: Props) {
  return (
    <Empty className={cn("rounded-none border-0 py-15 text-mute", className)}>
      <EmptyDescription className="text-13 text-mute">{children}</EmptyDescription>
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  );
}
