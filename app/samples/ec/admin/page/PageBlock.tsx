import type { ReactNode } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { cn } from "../../lib/utils";

type Props = {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  column?: "main" | "side" | "full";
  layout?: "card" | "bare";
  flush?: boolean;
  className?: string;
  children: ReactNode;
};

export function PageBlock({
  title,
  description,
  action,
  layout = "card",
  flush = false,
  className,
  children,
}: Props) {
  if (layout === "bare") {
    return (
      <section className={cn("@container w-full min-w-0", className)}>
        {(title || description) && (
          <div className="mb-4 grid gap-1">
            {title && <h2 className="text-base font-semibold leading-snug">{title}</h2>}
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
          </div>
        )}
        {children}
      </section>
    );
  }
  return (
    <Card className={cn("@container w-full min-w-0 border-border/60 shadow-none", className)}>
      {(title || description || action) && (
        <CardHeader className={cn(!description && "grid-rows-1")}>
          {title && (
            <CardTitle className="text-base leading-snug">
              <h2>{title}</h2>
            </CardTitle>
          )}
          {description && <CardDescription>{description}</CardDescription>}
          {action && <CardAction>{action}</CardAction>}
        </CardHeader>
      )}
      <CardContent className={cn(flush && "px-0")}>{children}</CardContent>
    </Card>
  );
}
