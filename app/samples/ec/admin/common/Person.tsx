import type { ReactNode } from "react";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { initialOf } from "../stats";

type Props = { name: string; sub?: ReactNode };

export function Person({ name, sub }: Props) {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap">
      <Avatar className="size-7">
        <AvatarFallback className="text-xs">{initialOf(name)}</AvatarFallback>
      </Avatar>
      <span className="grid">
        <span>{name}</span>
        {sub && <span className="text-xs text-muted-foreground">{sub}</span>}
      </span>
    </span>
  );
}
