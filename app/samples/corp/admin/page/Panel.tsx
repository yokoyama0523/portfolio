import type { ReactNode } from "react";
import {
  Card,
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
  flush?: boolean;
  className?: string;
  children: ReactNode;
};

export function Panel({ title, description, action, flush = false, className, children }: Props) {
  return (
    <Card
      className={cn("@container/panel min-w-0 gap-0 overflow-hidden py-0 shadow-none", className)}
    >
      {(title || action) && (
        <div className="border-b">
          <CardHeader
            className={cn(
              "flex gap-3 px-5 py-4",
              description
                ? "flex-col @lg/panel:flex-row @lg/panel:items-center @lg/panel:justify-between"
                : "flex-row items-center justify-between",
            )}
          >
            <div className="grid min-w-0 gap-1">
              {title && (
                <CardTitle className="text-base leading-snug font-bold">
                  <h2>{title}</h2>
                </CardTitle>
              )}
              {description && <CardDescription>{description}</CardDescription>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </CardHeader>
        </div>
      )}
      {flush ? children : <CardContent className="px-5 py-4">{children}</CardContent>}
    </Card>
  );
}
