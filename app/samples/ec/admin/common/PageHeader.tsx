import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { Button } from "../../components/ui/button";

type Props = {
  title: ReactNode;
  description?: ReactNode;
  back?: { to: string; label: string };
  meta?: ReactNode;
  actions?: ReactNode;
};

export function PageHeader({ title, description, back, meta, actions }: Props) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 print:hidden">
      <div className="flex min-w-0 items-start gap-2">
        {back && (
          <Button asChild variant="ghost" size="icon-sm" className="-ml-2">
            <Link to={back.to} aria-label={back.label}>
              <ArrowLeft />
            </Link>
          </Button>
        )}
        <div className="grid min-w-0 gap-1">
          <div className="flex min-h-8 flex-wrap items-center gap-x-3 gap-y-1">
            <h1 className="truncate text-xl font-semibold tracking-tight">{title}</h1>
            {meta}
          </div>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
