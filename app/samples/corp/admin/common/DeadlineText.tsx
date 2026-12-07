import { AlertCircleIcon } from "lucide-react";
import { adminPage } from "../../content/admin";
import { shortDateWithDay } from "../../lib/dates";
import { cn } from "../../lib/utils";
import type { Urgency } from "../../store/requests";

const text = adminPage.urgency;

const tones: Record<Urgency, string> = {
  overdue: "font-medium text-err",
  today: "font-medium text-err",
  soon: "font-medium text-ink",
  later: "text-muted-foreground",
  done: "text-muted-foreground",
};

type Props = { urgency: Urgency; deadline: Date; left: number };

export function DeadlineText({ urgency, deadline, left }: Props) {
  if (urgency === "done") return <span className={tones.done}>{adminPage.common.none}</span>;
  const label =
    urgency === "overdue"
      ? text.overdue(-left)
      : urgency === "today"
        ? text.today
        : urgency === "soon"
          ? text.soon
          : text.later(shortDateWithDay(deadline));
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap", tones[urgency])}>
      {(urgency === "overdue" || urgency === "today") && (
        <AlertCircleIcon className="size-3.5" aria-hidden="true" />
      )}
      {label}
    </span>
  );
}
