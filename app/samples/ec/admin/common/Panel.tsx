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
  children: ReactNode;
  className?: string;
  flush?: boolean;
};

export function Panel({ title, description, action, children, className, flush = false }: Props) {
  return (
    <Card className={cn("gap-0 overflow-hidden py-0 shadow-xs", className)}>
      {(title || action) && (
        <div className="border-b">
          <CardHeader className="items-center px-5 py-3.5">
            {title && <CardTitle className="text-sm font-medium">{title}</CardTitle>}
            {description && <CardDescription>{description}</CardDescription>}
            {action && <CardAction className="self-center">{action}</CardAction>}
          </CardHeader>
        </div>
      )}
      {flush ? children : <CardContent className="px-5 py-4">{children}</CardContent>}
    </Card>
  );
}
