import type { ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "../../lib/utils";

const look =
  "inline-block border-b border-current pb-1 font-en text-10.5 tracking-20 uppercase transition-opacity duration-300 hover:opacity-60";

type Props = { to?: string; className?: string; children: ReactNode };

export function TextLink({ to, className, children }: Props) {
  if (!to) return <span className={cn(look, className)}>{children}</span>;
  return (
    <Link className={cn(look, className)} to={to}>
      {children}
    </Link>
  );
}
