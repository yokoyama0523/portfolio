import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { Badge } from "../../components/ui/badge";

const statusBadge = cva("rounded-pill font-normal", {
  variants: {
    tone: {
      active: "border-sky bg-paper text-sat",
      done: "border-transparent bg-mist text-ink-2",
      alert: "border-sun bg-paper text-sun",
      live: "border-transparent bg-ink text-white",
    },
  },
  defaultVariants: { tone: "active" },
});

type Props = VariantProps<typeof statusBadge> & { children: ReactNode };

export function StatusBadge({ tone, children }: Props) {
  return (
    <Badge variant="outline" className={statusBadge({ tone })}>
      {children}
    </Badge>
  );
}
